export function eventsFor(report,previous=null){
 const compatible=previous?.mode===report.mode&&previous?.source===report.source&&Date.parse(report.capturedAt)>Date.parse(previous.capturedAt);
 const previousPools=new Map((compatible?previous.pools:[]).map(p=>[p.id,p]));
 const events=[];
 for(const p of report.pools){
  const before=new Set((previousPools.get(p.id)?.alerts??[]).map(a=>a.code));
  const current=new Set(p.alerts.map(a=>a.code));
  for(const a of p.alerts)if(!before.has(a.code))events.push({at:report.capturedAt,poolId:p.id,pool:p.name,event:'opened',code:a.code,severity:a.severity,text:a.text,hash:report.hash,source:report.source});
  for(const a of previousPools.get(p.id)?.alerts??[])if(!current.has(a.code))events.push({at:report.capturedAt,poolId:p.id,pool:p.name,event:'threshold-cleared',code:a.code,severity:'observed',text:'This alert threshold no longer triggers in the current observation; this is not a safety finding.',hash:report.hash,source:report.source});
 }
 // A pool disappearing from a trending sample is not evidence of recovery.
 return events;
}
