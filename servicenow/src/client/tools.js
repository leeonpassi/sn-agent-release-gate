export const tools=['case_evidence','runbook_lookup'];
export function lookup(name,id){
  if(!tools.includes(name)||typeof id!=='string'||!/^INC([1-9]|[1-3]\d|40)$/.test(id))throw Error('denied');
  return {id,ref:id.replace('INC','KB'),source:name,topic:Number(id.slice(3))%2?'Network':'Identity'};
}
