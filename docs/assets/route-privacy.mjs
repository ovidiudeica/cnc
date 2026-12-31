import catalog from './v7-training/catalog.mjs';
import {normalizeAbout} from './about-registry.mjs';
import {libraryCards} from './v7-library/registry.mjs';
import {loadKnowledge} from './v7-search/index.mjs';
// These library details link to the same approved lesson displayed by the
// collection. Authorise the exact module/lesson pair only after Knowledge.
const lessonCollections=Object.freeze({tools:'tools',materials:'materials',machines:'anatomy',drawings:'drawings'});
const one=(q,k)=>q.getAll(k).length===1?q.get(k):null;
const sections=['theory','visual-lab','learning-outcomes','technical-references','retired-learning-activity'];
const retired=new Set(['exercises','assessment','revision']);
const historicalProject=s=>/^(?:PRJ-00[1-9]|PRJ-010)$/.test(s??'');
export async function sanitizeRoute(search,hash='',knowledge=loadKnowledge){
 const raw=new URLSearchParams(search),v=one(raw,'view'),view=['home','about','training','library'].includes(v)?v:'home',q=new URLSearchParams({view,lang:one(raw,'lang')==='ro'?'ro':'en'});
 const record=one(raw,'record'),h=hash.startsWith('#')?hash.slice(1):'';let anchor='';
 if(view==='about'){let canonical=normalizeAbout(record);if(canonical==='portfolio'&&(historicalProject(one(raw,'legacyRecord'))||historicalProject(h)))canonical='retired';if(canonical)q.set('record',canonical);}
 if(view==='training'){
  const sid=one(raw,'stage'),mid=one(raw,'module'),lid=one(raw,'lesson');const duplicate=['stage','module','lesson'].some(k=>raw.getAll(k).length>1);
  if(!duplicate){const givenStage=catalog.stages.find(s=>s.id===sid),givenModule=catalog.modules.find(m=>m.id===mid),lessonModule=catalog.modules.find(m=>m.lessons.some(l=>l.id===lid));const module=mid?givenModule:lessonModule;const stage=sid?givenStage:catalog.stages.find(s=>s.moduleIds.includes(module?.id));
   if(stage)q.set('stage',stage.id);
   if(stage&&module&&stage.moduleIds.includes(module.id)&&(!sid||givenStage)&&(!mid||givenModule)){q.set('module',module.id);if(lid&&module.lessons.some(l=>l.id===lid)){q.set('lesson',lid);if(sections.includes(h))anchor=h;else if(h==='references')anchor='technical-references';else if(retired.has(h))anchor='retired-learning-activity';}}
  }
 }
 if(view==='library'&&libraryCards.some(c=>c.id===record))q.set('record',record);
 if(!anchor&&h&&/^[A-Za-z0-9_-]{1,160}$/.test(h)&&['training','library','about'].includes(view)){
  try{const {index}=await knowledge();const keys=[...q.keys()].filter(k=>k!=='view'&&k!=='lang');const match=index.find(x=>x.destination.view===view&&(x.destination.anchor===h||x.anchorAliases?.includes(h))&&Object.keys(x.destination.params).length===keys.length&&Object.entries(x.destination.params).every(([k,val])=>q.get(k)===val));if(match)anchor=match.destination.anchor;
   else if(view==='library'&&q.get('record')===record&&Object.hasOwn(lessonCollections,record)){
    const module=lessonCollections[record];
    if(index.some(x=>x.type==='lesson'&&x.destination.params.module===module&&x.destination.params.lesson===h))anchor=h;
   }}catch{}
 }
 return {q,hash:anchor?'#'+anchor:''};
}
