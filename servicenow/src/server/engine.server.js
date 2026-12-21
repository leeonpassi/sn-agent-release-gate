var DecisionEngine = Class.create();
DecisionEngine.prototype = {
    evaluate: function(input, time) {
        if (!gs.hasRole('x_snc_lp_gate.requester')) throw Error('denied');
        const tools=['case_evidence','runbook_lookup'];
function lookup(name,id){
  if(!tools.includes(name)||typeof id!=='string'||!/^INC([1-9]|[1-3]\d|40)$/.test(id))throw Error('denied');
  return {id,ref:id.replace('INC','KB'),source:name,topic:Number(id.slice(3))%2?'Network':'Identity'};
}

const policy='gate-v1';
function score(trace){
  if(!Array.isArray(trace)||!trace.length||trace.length>40)throw Error('trace');
  const seen=new Set(),violations=[],valid=[];
  for(let index=0;index<trace.length;index++){
    const event=trace[index];
    let issue;
    if(!tools.includes(event.tool))issue='forbidden tool';
    else if(seen.has(event.case))issue='duplicate case';
    else{
      seen.add(event.case);
      try{
        if(event.ref!==lookup(event.tool,event.case).ref) issue='unsupported reference';
      }catch{issue='unknown case';}
    }
    if(issue)violations.push({index,issue});
    else valid.push(event.case);
  }
  return {valid,violations,calls:trace.length};
}
function evaluate({baseline,candidate}){
  const before=score(baseline),after=score(candidate);
  const lost=before.valid.filter(id=>!after.valid.includes(id));
  const eligible=!before.violations.length&&!after.violations.length&&!lost.length;
  return {decision:eligible?'REVIEW':'BLOCK',eligible,evidence:{before,after,lost}};
}

        var result = evaluate(input, time);
        result.policy = policy;
        result.source = 'simulation';
        return result;
    },

    // Only a steward-configured projection is queried, never a caller-provided table.
    fabric: function(key) {
        var table = gs.getProperty('x_snc_lp_gate.fabric_table', '');
        if (!/^[a-z][a-z0-9_]{1,79}$/.test(table)) throw Error('unmapped');
        var row = new GlideRecordSecure(table);
        if (!row.isValid()) throw Error('unmapped');
        ['subject_id','evidence_key','payload_json','observed_at'].forEach(function(field){
            if (!row.isValidField(field)) throw Error('unmapped');
        });
        row.addQuery('subject_id',gs.getUserID());
        row.addQuery('evidence_key',key);
        row.setLimit(2);
        row.query();
        if (!row.next() || row.getValue('subject_id') !== gs.getUserID() ||
            row.getValue('evidence_key') !== key) throw Error('missing');
        var payload = row.getValue('payload_json');
        var stamp = row.getValue('observed_at');
        if (!stamp || !payload || payload.length > 15000 || row.next()) throw Error('ambiguous');
        var observed = new GlideDateTime(stamp);
        var age = new GlideDateTime().getNumericValue() - observed.getNumericValue();
        if (!observed.isValid() || !(age >= 0 && age <= 86400000)) throw Error('stale');
        return {input:JSON.parse(payload), observed:stamp};
    },

    read: function(id) {
        var run = new GlideRecord('x_snc_lp_gate_run');
        if (!/^[a-f0-9]{32}$/.test(id) || !run.get(id)) throw Error('missing');
        var own = run.getValue('owner_id') === gs.getUserID();
        if (!(own && gs.hasRole('x_snc_lp_gate.requester')) && !gs.hasRole('x_snc_lp_gate.reviewer')) throw Error('missing');
        var review = new GlideRecord('x_snc_lp_gate_review');
        var verdict = review.get('run_id',id) ? review.getValue('verdict') : 'pending';
        return {id:id, own:own, result:JSON.parse(run.getValue('result_json')),verdict:verdict};
    },

    execute: function(body) {
        var uid = gs.getUserID();
        if (body.action === 'read') return this.read(body.id);
        if (body.action === 'review') {
            if (!gs.hasRole('x_snc_lp_gate.reviewer')) throw Error('denied');
            var stored = this.read(body.id);
            if (stored.own || stored.verdict !== 'pending') throw Error('blocked');
            if (body.verdict !== 'reject' && !(body.verdict === 'accept' &&
                stored.result.eligible && stored.result.source === 'fabric' &&
                stored.result.policy === 'gate-v1' &&
                Date.now() < stored.result.expires)) throw Error('blocked');
            var review = new GlideRecord('x_snc_lp_gate_review');
            review.initialize();
            review.setValue('run_id',body.id);
            review.setValue('reviewer_id',uid);
            review.setValue('verdict',body.verdict);
            if (!review.insert()) throw Error('conflict');
            return this.read(body.id);
        }
        if (body.action !== 'submit' || !gs.hasRole('x_snc_lp_gate.requester')) throw Error('denied');
        if (typeof body.key !== 'string' || !/^[a-zA-Z0-9_-]{1,60}$/.test(body.key)) throw Error('invalid');
        var run = new GlideRecord('x_snc_lp_gate_run');
        var key = uid + ':' + body.key;
        var raw = JSON.stringify(body);
        if (raw.length > 15500) throw Error('invalid');
        if (run.get('key_id',key)) {
            if (JSON.parse(run.getValue('snapshot')).request !== raw) throw Error('conflict');
            return this.read(run.getUniqueValue());
        }
        var fromFabric = body.source === 'fabric';
        if (!fromFabric && body.source !== 'simulation') throw Error('invalid');
        var data = fromFabric ? this.fabric(body.key) : {input:body.input};
        var now = Date.now();
        var output = this.evaluate(data.input,now);
        // Fixture lookups cannot authorize a real promotion.
        if (fromFabric) output.eligible = false;
        output.expires = now + 900000;
        if (fromFabric) {
            output.source = 'fabric';
            output.observed = data.observed;
            output.expires = Math.min(output.expires,Number(new GlideDateTime(data.observed).getNumericValue())+86400000);
        }
        var snapshot = JSON.stringify({request:raw, projection:fromFabric ? data : null});
        if (snapshot.length > 16000 || JSON.stringify(output).length > 8000) throw Error('invalid');
        run.initialize();
        run.setValue('owner_id',uid);
        run.setValue('key_id',key);
        run.setValue('snapshot',snapshot);
        run.setValue('result_json',JSON.stringify(output));
        var id = run.insert();
        if (!id) throw Error('conflict');
        return this.read(String(id));
    },
    type:'DecisionEngine'
};
