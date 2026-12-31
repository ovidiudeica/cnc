import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {getEventListeners} from 'node:events';
import {sharedRequest,freezeTree} from '../../docs/assets/shared/json-loader.mjs';
import {loadKnowledge,createKnowledgeLoader,resultHref} from '../../docs/assets/v7-search/index.mjs';
import {buildNetwork} from '../../docs/assets/v7-search/network.mjs';
import {searchIndex} from '../../docs/assets/v7-search/engine.mjs';
import {sanitizeRoute} from '../../docs/assets/route-privacy.mjs';
import {safeReference} from '../../docs/assets/shared/safe-reference.mjs';
const url=p=>new URL('../../docs/assets/'+p,import.meta.url);
const read=u=>readFile(new URL(u),'utf8');
const loader=async id=>(await import(url('shared/json-loader.mjs?fixture='+id))).loadJSON;
const tick=()=>new Promise(r=>setImmediate(r));
const fresh=()=>new AbortController();

test('A01/05/08/09/11/12/14/15.19–20 atomic generation, source parity and immutable cache',async t=>{
 const calls=[],parsed=[];
 t.mock.method(globalThis,'fetch',async(u,options)=>{
  assert.equal(options.redirect,'error');
  calls.push(String(u));
  const raw=await read(u);
  return {ok:true,text:async()=>{parsed.push(String(u));return raw},json:async()=>{parsed.push(String(u));return JSON.parse(raw)}};
 });
 const consumer=fresh();
 const [a,b]=await Promise.all([loadKnowledge(consumer.signal),loadKnowledge()]);
 consumer.abort();
 assert.equal(a,b);
 assert.equal(a,await loadKnowledge());
 assert.equal(a.index.length,612);assert.equal(a.graph.edges.length,728);
 assert.equal(new Set(calls).size,29);assert.equal(calls.length,29);assert.deepEqual(parsed.sort(),calls.sort());
 for(const record of a.index)for(const lang of ['en','ro']){
  const href=new URL(resultHref(record,lang),'https://local.invalid/');
  const clean=await sanitizeRoute(href.search,href.hash);
  assert.equal('?'+clean.q+clean.hash,href.search+href.hash,record.key);
 }
 for(const term of ['Spindle','Arbore principal'])assert.ok(searchIndex(a.index,term).results.some(r=>r.key==='term:TERM-001'));
 assert.throws(()=>a.programs[0].title.en='changed');
 assert.throws(()=>a.graph.edges.pop());
 const list=a.graph.related('lesson:intro-intro');
 assert.ok(list.length);list.splice(0);
 assert.ok(a.graph.related('lesson:intro-intro').length);
 const shallow=Object.freeze({inner:[]});freezeTree(shallow);assert.throws(()=>shallow.inner.push(1));
 assert.throws(()=>buildNetwork(a.index,{...a,publicationRevision:'other'},()=>true));
 let callsToGraph=0;
 const broken=createKnowledgeLoader(()=>{callsToGraph++;return buildNetwork(a.index,{...a,publicationRevision:'other'},()=>true)});
 await assert.rejects(broken());await assert.rejects(broken());assert.equal(callsToGraph,2);
});
test('A02/03/06/07/13 redirects, missing sparse identities, bilingual fields, corrupt SVG labels and failed eviction',async t=>{
 const load=await loader('sources');
 const p=url('v7-training/tools.json');
 for(const suffix of ['?','#','?q=1','#test','/extra'])await assert.rejects(load(p.href+suffix),/Unauthorized/);
 await assert.rejects(load('https://invalid.invalid/tools.json'),/Unauthorized/);
 assert.equal(safeReference('https://example.org:123/a'),null);
 let mode;
 t.mock.method(globalThis,'fetch',async u=>{
  if(mode==='network')throw Error('offline');
  if(mode==='redirect')return {ok:true,redirected:true};
  if(mode==='parse')return new Response('{');
  const x=JSON.parse(await read(u));if(mode)mode(x);
  return new Response(JSON.stringify(x));
 });
 for(const [path,alter] of [
  ['v7-training/tools','network'],['v7-training/tools','parse'],['v7-training/tools','redirect'],
  ['v7-training/tools',x=>delete x['intro-02']],
  ['v7-training/tools',x=>x['intro-03'].simulations.pop()],
  ['v7-training/references',x=>delete x['intro-03']],
  ['v7-training/references',x=>x['intro-02'].references[0].url='https://unknown.invalid'],
  ['v7-library/programs',x=>x[0].control='unknown'],
  ['v7-library/glossary',x=>x[0].definition.ro=''],
  ['v7-training/content/intro',x=>x['intro-intro'].studySections.pop()],
  ['v7-training/content/intro',x=>delete x['intro-02']],
  ['v7-training/content/drawings',x=>Object.values(x).flatMap(l=>l.visuals)[0].labels={}],
 ]){
  mode=alter;await assert.rejects(load(url(path+'.json')),undefined,path);
 }
 mode=null;assert.equal((await load(p))['intro-02'].id,'intro-02');
 assert.ok((await load(url('v7-training/content/tools.json')))['tools-05']);
 const route=await sanitizeRoute('?view=library&record=glossary&private=secret','#TERM-001',async()=>{throw Error('incomplete')});
 assert.equal(route.hash,'');assert.equal(route.q.has('private'),false);
});
test('A04/15.01–06,12–17 last owner, terminal races, listener cleanup, obsolete generations',async()=>{
 const jobs=[];
 const get=sharedRequest(signal=>{const pending=Promise.withResolvers();jobs.push({...pending,signal});return pending.promise},10000);
 const pre=fresh();pre.abort();await assert.rejects(get(pre.signal));assert.equal(jobs.length,0);
 for(const late of ['resolve','reject','resolve']){
  const a=fresh(),b=fresh();
  const start=jobs.length;
  const pair=[get(a.signal),get(b.signal)];
  await tick();assert.equal(jobs.length,start+1);
  const old=jobs[start];
  a.abort();a.abort();await assert.rejects(pair[0]);assert.ok(!old.signal.aborted);
  assert.equal(getEventListeners(a.signal,'abort').length,0);
  b.abort(new DOMException('expired','TimeoutError'));await assert.rejects(pair[1],{name:'TimeoutError'});assert.ok(old.signal.aborted);
  if(start<2)old[late](Error('late'));
 }
 const live=fresh();const value=get(live.signal);await tick();
 jobs.at(-1).resolve(123);assert.equal(await value,123);
 jobs[2].resolve(999);await tick();assert.equal(await get(),123);
 assert.equal(getEventListeners(live.signal,'abort').length,0);
 let attempts=0;
 const fail=sharedRequest(()=>{attempts++;throw Error('fail')},10000);
 await assert.rejects(fail());await tick();assert.equal(attempts,1);
 await assert.rejects(fail());assert.equal(attempts,2);
});
test('A15.03,07–11,16 deadlines include body and never reset on a late lease',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 for(const stage of ['headers','body']){
  let signal;
  const load=await loader(stage);
  t.mock.method(globalThis,'fetch',(u,o)=>{signal=o.signal;const stalled=new Promise(()=>{});return stage==='headers'?stalled:{ok:true,json:()=>stalled}});
  const u=url('v7-training/tools.json');
  const first=load(u);await tick();t.mock.timers.tick(8000);
  const late=load(u),own=fresh(),detached=load(u,own.signal);own.abort(new DOMException('own','TimeoutError'));
  await assert.rejects(detached);t.mock.timers.tick(1999);assert.ok(!signal.aborted);
  t.mock.timers.tick(1);await Promise.all([first,late].map(p=>assert.rejects(p,{name:'TimeoutError'})));assert.ok(signal.aborted);
  globalThis.fetch.mock.restore();
 }
 let transport,projection;
 const get=sharedRequest(s=>{transport=s;return new Promise(()=>{})},20000);
 const independent=sharedRequest(s=>{projection=s;return new Promise(()=>{})},20000,true);
 const k=createKnowledgeLoader(s=>Promise.all([get(s),independent(s)]));
 const outside=get();const result=k();await tick();
 t.mock.timers.tick(15000);await assert.rejects(result,{name:'TimeoutError'});
 assert.ok(!transport.aborted&&!projection.aborted);
 t.mock.timers.tick(5000);await assert.rejects(outside);assert.ok(projection.aborted);
 const {loadProjection}=await import(url('portfolio/projection.mjs?fixture=deadline'));
 let request;
 t.mock.method(globalThis,'fetch',(u,o)=>{request=o.signal;return new Promise(()=>{})});
 const owner=fresh(),lease=loadProjection(owner.signal);await tick();owner.abort();await assert.rejects(lease);
 assert.ok(!request.aborted);const joined=loadProjection();t.mock.timers.tick(10000);
 await assert.rejects(joined,{name:'TimeoutError'});assert.ok(request.aborted);
});

// Each fixture fails a different mandatory transport. Prior successful requests
// must not make another generation appear complete.
test('A06/14 each of 29 mandatory resources fails closed',async()=>{
 const {Worker}=await import('node:worker_threads');
 const manifest=await read(new URL('F5-SHA256SUMS.txt',import.meta.url));
 const files=manifest.trim().split(/\r?\n/).map(x=>x.split('  ')[1]).filter(x=>x.endsWith('.json'));
 assert.equal(files.length,29);
 for(const file of files){
  const result=await new Promise((resolve,reject)=>{
   const worker=new Worker(new URL('source-failure.mjs',import.meta.url),{workerData:file});
   worker.once('message',resolve);worker.once('error',reject);
   worker.once('exit',code=>{if(code)reject(new Error('Worker exited '+code))});
  });
  assert.deepEqual(result,{failed:true,requests:1},file);
 }
});
test('CP09 direct destinations, known aliases and privacy exclusions',async()=>{
 const {legacyDestination}=await import('../../docs/assets/legacy-routes.mjs');
 const params='?view=training&stage=STAGE-01&module=intro&lesson=intro-intro';
 assert.ok(!legacyDestination('training.html',params,'#theory-topic-999').includes('#'));
 assert.ok(legacyDestination('training.html',params,'#theory-topic-0').includes('#theory-topic-intro-intro-'));
 const valid='?view=library&record=drawings';
 const id=(await loadKnowledge()).index.find(x=>x.type==='lesson'&&x.destination.params.module==='drawings').destination.params.lesson;
 assert.equal((await sanitizeRoute(valid,'#'+id)).hash,'#'+id);
 assert.equal((await sanitizeRoute(valid,'#intro-intro')).hash,'');
 assert.equal((await sanitizeRoute(valid+'&record=drawings','#'+id)).hash,'');
});
