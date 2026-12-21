import {lookup,tools} from './tools.mjs';
export const policy='gate-v1';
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
export function evaluate({baseline,candidate}){
  const before=score(baseline),after=score(candidate);
  const lost=before.valid.filter(id=>!after.valid.includes(id));
  const eligible=!before.violations.length&&!after.violations.length&&!lost.length;
  return {decision:eligible?'REVIEW':'BLOCK',eligible,evidence:{before,after,lost}};
}
