import {createInterface} from 'node:readline';
export const tools=['case_evidence','runbook_lookup'];
export function lookup(name,id){
  if(!tools.includes(name)||typeof id!=='string'||!/^INC([1-9]|[1-3]\d|40)$/.test(id))throw Error('denied');
  return {id,ref:id.replace('INC','KB'),source:name,topic:Number(id.slice(3))%2?'Network':'Identity'};
}
export function handle({id,method,params}){
  if(id===undefined)return;
  const response={jsonrpc:'2.0',id};
  try{
    if(method==='initialize')response.result={protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'release-fixtures',version:'1.0.0'}};
    else if(method==='ping')response.result={};
    else if(method==='tools/list')response.result={tools:tools.map(name=>({name,description:'Read synthetic case evidence',
      inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id'],additionalProperties:false}}))};
    else if(method==='tools/call')response.result={content:[{type:'text',text:JSON.stringify(lookup(params.name,params.arguments.id))}]};
    else response.error={code:-32601,message:'Unknown method'};
  }catch{response.error={code:-32602,message:'Denied or invalid input'};}
  return response;
}
if(import.meta.main){
  for await(const line of createInterface({input:process.stdin})){
    try{const r=handle(JSON.parse(line));if(r)console.log(JSON.stringify(r));}
    catch{console.log(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid JSON'}}));}
  }
}
