import {workerData,parentPort} from 'node:worker_threads';
import {readFile} from 'node:fs/promises';
import {loadKnowledge} from '../../docs/assets/v7-search/index.mjs';
let requests=0;
globalThis.fetch=async url=>{
 if(new URL(url).pathname.endsWith('/'+workerData)){
  requests++;
  return new Response(null,{status:503});
 }
 return new Response(await readFile(new URL(url)));
};
let failed=false;
try { await loadKnowledge(); }
catch(error) {
 if(!/unavailable/.test(error.message))throw error;
 failed=true;
}
parentPort.postMessage({failed,requests});
