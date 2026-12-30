// New CI adapter for F5; this is not an assessment of copyright or actual availability.
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]??'docs');
const read=async p=>JSON.parse(await readFile(resolve(root,p),'utf8'));
const {documentationIndex}=await import(pathToFileURL(resolve(root,'assets/v7-library/documentation.mjs')));
const {resolveDocumentReference}=await import(pathToFileURL(resolve(root,'assets/v7-library/document-identities.mjs')));
const refs=await read('assets/v7-training/references.json');
const programs=await read('assets/v7-library/programs.json');
const docs=documentationIndex(refs,programs);
assert.equal(docs.length,24);
assert.equal(docs.reduce((n,d)=>n+d.sources.length,0),78);
assert.equal(new Set(docs.map(d=>d.id)).size,24);
for(const d of docs){assert.equal(d.review.alternate,null);assert(resolveDocumentReference(d.url,d.id));}
console.log(JSON.stringify({status:'PASS_SCOPED_CI_REFERENCE_ADAPTER',canonical:docs.length,associations:78,externalRequests:0,redirects:'NOT_RUN'}));
if(process.argv[3]==='--metadata'){
  const {inspectReference}=await import('./reference-metadata.mjs');
  let unresolved=0;
  for(const d of docs){const r=await inspectReference(d,resolveDocumentReference);console.log(JSON.stringify(r));if(r.result!=='METADATA_PASS')unresolved++;}
  console.log(JSON.stringify({checked:docs.length,unresolved,scope:'HEAD metadata only; no rights clearance'}));
  if(unresolved)process.exitCode=1;
}else if(process.argv[3]!==undefined)throw Error('Unknown mode');
