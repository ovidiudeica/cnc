// Optional HEAD-only reference check; no GET fallback, no unknown redirect followed.
export async function inspectReference(record,resolveReference,fetcher=fetch){
  const hops=[];const seen=new Set();let url=record.url;
  for(let i=0;i<6;i++){
    if(seen.has(url)||!resolveReference(url,record.id))return {id:record.id,result:'UNAPPROVED_OR_LOOP',hops};
    seen.add(url);
    try{
      const r=await fetcher(url,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(12000)});
      hops.push({url,status:r.status});
      // HEAD has no content body; never retrieve a source publication.
      if(r.body)await r.body.cancel();
      if(r.status>=200&&r.status<300)return {id:record.id,result:'METADATA_PASS',hops};
      if(![301,302,303,307,308].includes(r.status))return {id:record.id,result:'UNCONFIRMED_STATUS',hops};
      const location=r.headers.get('location');if(!location)return {id:record.id,result:'MISSING_LOCATION',hops};
      // Preserve absolute literal URLs for the exact registry policy; resolve relative locations only.
      let next;try{next=/^[A-Za-z][A-Za-z0-9+.-]*:/.test(location)?location:new URL(location,url).href;}catch{return {id:record.id,result:'INVALID_LOCATION',hops};}
      if(!resolveReference(next,record.id))return {id:record.id,result:'UNAPPROVED_DESTINATION',hops};
      url=next;
    }catch(e){return {id:record.id,result:'UNCONFIRMED_NETWORK',error:e.name,hops};}
  }
  return {id:record.id,result:'HOP_LIMIT',hops};
}
