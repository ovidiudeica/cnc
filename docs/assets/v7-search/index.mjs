import {loadJSON,sharedRequest,freezeTree} from '../shared/json-loader.mjs';
import {buildNetwork} from './network.mjs';
import {stableTopic} from '../v7-training/anchors.mjs';
import catalog from '../v7-training/catalog.mjs';
import {libraryCards} from '../v7-library/registry.mjs';
import {formulas} from '../v7-library/formulas.mjs';
import {tables} from '../v7-library/tables.mjs';
import {documentationIndex} from '../v7-library/documentation.mjs';
import {documentIdentity} from '../v7-library/document-identities.mjs';
import {loadProjection,validateProjection} from '../portfolio/projection.mjs';
const pair=x=>{if(typeof x?.en!=='string'||typeof x?.ro!=='string')throw Error('Invalid bilingual field');return {en:x.en,ro:x.ro};};
const target=(view,params={},anchor='')=>({view,params,anchor});
const demoTitles=Object.freeze(Object.fromEntries([
 ['process-selector','Milling or turning?','Frezare sau strunjire?'],['tolerance-calculator','Dimensional tolerance calculator','Calculator de toleranțe dimensionale'],['cutting-animation','Animated cutting principles','Principii de așchiere animate'],['component-3d','Rotatable 3D component','Componentă 3D rotativă'],['workflow-explorer','Manufacturing workflow explorer','Exploratorul fluxului de fabricație'],['linear-axes','Linear axes X Y Z','Axe liniare X Y Z'],['rotary-axes','Rotary axes A B C','Axe rotative A B C'],['remedial-compare','Universal axis comparison','Comparație universală a axelor'],['remedial-hmc','HMC axis explorer','Exploratorul axelor HMC'],['remedial-holes','Hole positioning','Poziționarea găurilor'],['remedial-turn','Turning operations','Operații de strunjire'],['remedial-diameter','Diameter explorer','Exploratorul diametrelor'],['radial-formula-explorer','Radial change formula explorer','Explorarea formulei variației radiale']
].map(([id,en,ro])=>[id,{en,ro}])));
export const categoryTypes=Object.freeze({theory:Object.freeze(['stage','module','lesson','topic']),visual:Object.freeze(['visual']),outcome:Object.freeze(['outcome']),case:Object.freeze(['case']),references:Object.freeze(['collection','term','code','formula','table','document','reference'])});
const allTypes=new Set(Object.values(categoryTypes).flat());
const lessonMap=new Map(catalog.modules.flatMap(m=>m.lessons.map(l=>[l.id,{stage:catalog.stages.find(s=>s.moduleIds.includes(m.id)).id,module:m.id,lesson:l.id}])));
export function buildIndex({contents,glossary,programs,references,tools,projection}){projection=validateProjection(projection);const records=[],ids=new Set();function add(type,id,title,body,destination,aliases=[]){const key=type+':'+id;if(ids.has(key))throw Error('Duplicate index ID');ids.add(key);records.push({key,type,title:pair(title),body:pair(body),destination,publicationRevision:projection.revision,...(aliases.length?{anchorAliases:aliases}: {})});}const empty={en:'',ro:''};
for(const s of catalog.stages){add('stage',s.id,s.title,empty,target('training',{stage:s.id}));for(const mid of s.moduleIds){const m=catalog.modules.find(m=>m.id===mid);add('module',mid,m.title,empty,target('training',{stage:s.id,module:mid}));for(const l of m.lessons){const c=contents[mid]?.[l.id];if(!c)throw Error('Missing lesson '+l.id);const p={stage:s.id,module:mid,lesson:l.id};add('lesson',l.id,l.title,c.body,target('training',p,'theory'));for(const section of c.studySections??[]){const identity=stableTopic(section,l.id);add('topic',identity.id,section.title,section.body,target('training',p,identity.id),[identity.alias]);}for(const v of c.visuals??[])add('visual',v.id,v.title,v.caption,target('training',p,v.id));for(const id of [...(tools[l.id]?.interactiveTools??[]),...(tools[l.id]?.simulations??[])]){const title=demoTitles[id];if(!title)throw Error('Unknown technical demonstration');add('visual',l.id+':'+id,title,empty,target('training',p,'demo-'+l.id+'-'+id));}for(const r of references[l.id]?.references??[]){const doc=documentIdentity(r.url);add('reference',l.id+':'+doc.id,r.title,empty,target('training',p,'reference-'+doc.id));}}}}
for(const c of libraryCards)add('collection',c.id,c,empty,target('library',{record:c.id}));
for(const g of glossary)add('term',g.id,g.title,g.definition,target('library',{record:'glossary'},g.id));
for(const p of programs)add('code',p.id,p.title,p.body,target('library',{record:'gm-code'},p.id));
for(const f of formulas)add('formula',f.id,f,{en:f.expression,ro:f.expression},target('library',{record:'formulas'},f.id));
for(const t of tables)add('table',t.id,t,{en:t.rows.map(r=>r.en+' '+r.value).join(' · '),ro:t.rows.map(r=>r.ro+' '+r.value).join(' · ')},target('library',{record:'tables'},'table-'+t.id));
for(const d of documentationIndex(references,programs))add('document',d.id,d.title,{en:d.legacyId+' · '+d.aliases.map(t=>t.en).join(' · '),ro:d.legacyId+' · '+d.aliases.map(t=>t.ro).join(' · ')},target('library',{record:'documentation'},d.id),[d.legacyId]);
for(const x of projection.outcomes)add('outcome',x.id,x.title,x.statement,target('training',lessonMap.get(x.lessonId),'outcome-'+x.id));
for(const x of projection.caseStudies)add('case',x.id,x.title,x.problem,target('about',{record:'portfolio'},'case-'+x.id));
validateIndex(records);return records;}
const validId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(v);
function validDestination(r){const d=r.destination,p=d?.params;if(!d||!p||Object.keys(d).sort().join(',')!=='anchor,params,view'||!Object.values(p).every(validId)||typeof d.anchor!=='string'||(d.anchor&&!/^[A-Za-z0-9_-]{1,160}$/.test(d.anchor)))return false;
 if(d.view==='about')return r.type==='case'&&Object.keys(p).join(',')==='record'&&p.record==='portfolio'&&d.anchor==='case-'+r.key.slice(5);
 if(d.view==='library'){if(Object.keys(p).join(',')!=='record'||!libraryCards.some(c=>c.id===p.record))return false;const mapping={term:'glossary',code:'gm-code',formula:'formulas',table:'tables',document:'documentation'};if(r.type==='collection')return r.key==='collection:'+p.record&&d.anchor==='';return mapping[r.type]===p.record&&d.anchor===(r.type==='table'?'table-':'')+r.key.slice(r.type.length+1);}
 if(d.view!=='training'||!Object.keys(p).every(k=>['stage','module','lesson'].includes(k)))return false;
 const stage=catalog.stages.find(s=>s.id===p.stage),module=catalog.modules.find(m=>m.id===p.module);if(!stage)return false;
 if(r.type==='stage')return Object.keys(p).length===1&&r.key==='stage:'+p.stage&&!d.anchor;
 if(!module||!stage.moduleIds.includes(module.id))return false;
 if(r.type==='module')return Object.keys(p).length===2&&r.key==='module:'+p.module&&!d.anchor;
 if(Object.keys(p).length!==3||!module.lessons.some(l=>l.id===p.lesson))return false;
 const id=r.key.slice(r.type.length+1);switch(r.type){case 'lesson':return id===p.lesson&&d.anchor==='theory';case 'topic':return d.anchor===id&&id.startsWith('theory-topic-'+p.lesson+'-');case 'visual':return (id.startsWith('VIS-'+p.lesson+'-')&&d.anchor===id)||(id.startsWith(p.lesson+':')&&Object.hasOwn(demoTitles,id.split(':')[1])&&d.anchor==='demo-'+id.replace(':','-'));case 'outcome':return d.anchor==='outcome-'+id;case 'reference':return id.startsWith(p.lesson+':DOC-')&&d.anchor==='reference-'+id.slice(p.lesson.length+1);default:return false;}}
export function resultHref(record,lang){if(!['en','ro'].includes(lang)||!record||!allTypes.has(record.type)||!validDestination(record))throw Error('Invalid destination');const d=record.destination;return '?'+new URLSearchParams({view:d.view,lang,...d.params})+(d.anchor?'#'+encodeURIComponent(d.anchor):'');}
export function validateIndex(index){if(!Array.isArray(index))throw Error('Invalid index');const keys=new Set(),destinations=new Set(),revisions=new Set();for(const r of index){if(!allTypes.has(r.type)||!r.key?.startsWith(r.type+':')||! /^[a-z]+:[A-Za-z0-9_:-]+$/.test(r.key)||keys.has(r.key)||!validId(r.publicationRevision))throw Error('Invalid index key or revision');keys.add(r.key);revisions.add(r.publicationRevision);const href=resultHref(r,'en');const aliases=r.anchorAliases??[];if(!Array.isArray(aliases)||aliases.some(a=>typeof a!=='string'||!(r.type==='topic'?/^theory-topic-(0|[1-9][0-9]{0,2})$/.test(a):r.type==='document'&&/^DOC-[0-9]{3}$/.test(a))))throw Error('Invalid anchor alias');for(const uri of [href,...aliases.map(a=>href.slice(0,href.indexOf('#')+1)+a)]){if(destinations.has(uri))throw Error('Duplicate destination or alias');destinations.add(uri);}if(!pair(r.title).en.trim()||!r.title.ro.trim())throw Error('Empty title');pair(r.body);}if(revisions.size>1)throw Error('Mixed publication revision');return true;}
export async function readKnowledge(signal){
 const read=p=>loadJSON(new URL(p,import.meta.url),signal);
 const [entries,glossary,programs,references,tools,projection]=await Promise.all([
  Promise.all(catalog.modules.map(async m=>[m.id,await read('../v7-training/content/'+m.id+'.json')])),
  read('../v7-library/glossary.json'),read('../v7-library/programs.json'),
  read('../v7-training/references.json'),read('../v7-training/tools.json'),loadProjection(signal)
 ]);
 signal.throwIfAborted();
 const index=buildIndex({contents:Object.fromEntries(entries),glossary,programs,references,tools,projection});
 const sources={references,programs,projection,publicationRevision:projection.revision};
 const graph=buildNetwork(index,sources,validateIndex);
 return freezeTree({index,graph,...sources});
}
export function createKnowledgeLoader(read=readKnowledge){return sharedRequest(read,15000);}
export const loadKnowledge=createKnowledgeLoader();
export async function loadIndex(signal){return (await loadKnowledge(signal)).index;}
