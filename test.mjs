import test from 'node:test';
import assert from 'node:assert/strict';
import {ledger,api} from './service.mjs';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {evaluate} from './policy.mjs';
import {runInNewContext} from 'node:vm';
const sample=JSON.parse(readFileSync('sample.json'));
const passing=sample.tenant?{tenant:'north',contract:'C1'}:sample.baseline?{...sample,candidate:sample.baseline}:sample;

test('durable replay, request conflict and one-shot approval',()=>{
  const dir=mkdtempSync(tmpdir()+'/runs-');
  const db=dir+'/db';
  let store=ledger(db);
  try{
    const result=store.submit('one',passing);
    store.close();
    store=ledger(db);
    assert.deepEqual(store.submit('one',passing),result);
    assert.equal(store.replay('one').changed,false);
    assert.throws(()=>store.submit('one',{}),/conflict/);
    const review={digest:result.digest,verdict:'accept'};
    assert.throws(()=>store.review('one',{...review,digest:'stale'}),/conflict/);
    assert.equal(store.review('one',review).queued,true);
    assert.throws(()=>store.review('one',review),/conflict/);
    if(!evaluate(sample,Date.now()).eligible){
      const blocked=store.submit('two',sample);
      assert.throws(()=>store.review('two',{digest:blocked.digest,verdict:'accept'}),/blocked/);
    }
  }finally{store.close();rmSync(dir,{recursive:true});}
});

test('ServiceNow dispatch holds by default and correlates response',()=>{
  const script=readFileSync('servicenow/src/server/dispatch.server.js','utf8');
  let enabled=false;
  const row={stage:'queued',payload:JSON.stringify(sample),getUniqueValue:()=> 'one',
    getValue:k=>row[k],get:()=>true,setValue:(k,v)=>row[k]=v,update(){}};
  const context={current:row,GlideRecord:function(){return row},gs:{getProperty:()=>String(enabled)},
    sn_ws:{RESTMessageV2:class{
      setRequestHeader(){} setHttpTimeout(){} setRequestBody(raw){assert.deepEqual(JSON.parse(raw),sample)}
      execute(){return {getHeader:()=> 'trace',getStatusCode:()=>200,
        getBody:()=>JSON.stringify({id:'one',...evaluate(sample,Date.now())})}}
    }}};
  runInNewContext(script,context);
  assert.equal(row.stage,'held');
  enabled=true;row.stage='queued';
  runInNewContext(script,context);
  assert.equal(row.stage,'complete');
});

test('separate submit and review credentials',async()=>{
  const writer=randomUUID(),reviewer=randomUUID();
  const db=ledger(':memory:');
  const server=api(db,writer,reviewer).listen(0,'127.0.0.1');
  await once(server,'listening');
  try{
    const url='http://127.0.0.1:'+server.address().port+'/v1/runs';
    const call=key=>fetch(url,{method:'POST',headers:{Authorization:'Bearer '+key,'Idempotency-Key':'one'},body:JSON.stringify(sample)});
    assert.equal((await call(reviewer)).status,403);
    assert.equal((await call(writer)).status,200);
    const replay=key=>fetch(url+'/one/replay',{headers:{Authorization:'Bearer '+key}});
    assert.equal((await replay(writer)).status,403);
    assert.equal((await replay(reviewer)).status,200);
  }finally{server.close();db.close();}
});
import {handle} from './tools.mjs';
test('40 tool traces, lost coverage, bad citations, duplicate and forbidden calls',()=>{
 const trace=Array.from({length:40},(_,i)=>({case:'INC'+(i+1),tool:'runbook_lookup',ref:'KB'+(i+1)}));
 assert.ok(evaluate({baseline:trace,candidate:trace}).eligible);
 for(const candidate of [trace.slice(1),[trace[0],trace[0]],[{...trace[0],ref:'unknown'}],sample.candidate]){
   assert.equal(evaluate({baseline:trace,candidate}).decision,'BLOCK');
 }
 const call=name=>handle({id:1,method:'tools/call',params:{name,arguments:{id:'INC1'}}});
 assert.ok(call('write_case').error);
 assert.match(call('case_evidence').result.content[0].text,/KB1/);
});
