import {loadJSON} from '../shared/json-loader.mjs';
import {educationalStatus,statusLabel} from './print-view.mjs';
import {projectVisual} from './visuals.mjs';
import {stableTopic} from './anchors.mjs';
// Presentation only: conservative minimum from the authored numeric SVG font sizes.
export function diagramSize(svg){
 const box=svg.match(/viewBox="0 0 (\d+) (\d+)"/),sizes=[...svg.matchAll(/font-size="(\d+)"/g)].map(m=>Number(m[1]));
 if(!box||!sizes.length||sizes.some(n=>n<=0))throw Error('Unsupported diagram dimensions');
 const width=Number(box[1]),font=Math.min(...sizes);if(width<=0||Number(box[2])<=0)throw Error('Invalid diagram dimensions');
 return {width,font,readable:Math.ceil(width*15/font)};
}
// Default is complete geometry; an explicit enlargement survives only within a narrow container.
export function diagramState(available,required,previousNarrow=null,expanded=false){
 if(!Number.isFinite(available)||!Number.isFinite(required)||available<0||required<=0)throw Error('Invalid diagram layout');
 const narrow=available<required;
 const enlarged=narrow&&previousNarrow===true&&expanded;
 return {narrow,expanded:enlarged,mode:narrow&&!enlarged?'fit':'readable'};
}
export async function renderContent(panel,section,moduleId,lessonId,lang,signal){
 if(!['theory','visual-lab'].includes(section))return;
 const ro=lang==='ro',tr=(a,b)=>ro?b:a,el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const target=el('div');panel.append(target);const placeholder=panel.querySelector('p');
 try{
 if(!/^[A-Za-z0-9_-]+$/.test(moduleId))throw Error('Invalid module');
 const source=await loadJSON(new URL('./content/'+moduleId+'.json',import.meta.url),signal);
 const data=source,l=data[lessonId];if(!l)throw Error('Unavailable');
 if(signal?.aborted||!target.isConnected)return;placeholder?.remove();
 if(section==='theory'){
 target.append(el('p',l.body[lang]));
 if(l.objectives.length){target.append(el('h3',tr('Lesson objectives — not personal outcomes','Obiectivele lecției — nu rezultate personale')));const ul=el('ul');for(const o of l.objectives)ul.append(el('li',o[lang]));target.append(ul);}
 for(const [i,b] of [...l.studySections,...l.examples].entries()){const article=el('article'),h=el('h3',b.title[lang]);if(i<l.studySections.length){const identity=stableTopic(b,lessonId);h.id=identity.id;h.dataset.legacyAnchor=identity.alias;h.tabIndex=-1;}article.append(h,el('p',b.body[lang]));target.append(article);}
 const status=el('p',statusLabel(l,lang));status.dataset.educationalStatus=educationalStatus(l);target.prepend(status);const headerNote=panel.closest('.lesson-redesign')?.querySelector('.lesson-header .lesson-educational-note');if(headerNote)headerNote.textContent=statusLabel(l,lang);const next=el('a',tr('Explore Visual Lab','Explorează laboratorul vizual'));next.href='#visual-lab';next.className='mep-cta';target.append(next);
 }else{
 const diagrams=[];
 for(const source of l.visuals){const v=projectVisual(source,lang),f=el('figure');f.dataset.visualId=v.id;f.id=v.id;f.tabIndex=-1;const img=el('img');img.alt=v.title;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(v.svg);
  const {width,readable}=diagramSize(v.svg);f.classList.add('diagram-viewer');f.dataset.diagramMode='fit';f.style.setProperty('--diagram-native-width',width+'px');f.style.setProperty('--diagram-readable-width',readable/16+'rem');
  const controls=el('div');controls.className='diagram-controls';controls.hidden=true;
  const toggle=el('button',tr('Readable view','Vizualizare lizibilă'));toggle.type='button';toggle.setAttribute('aria-controls','diagram-'+v.id);toggle.setAttribute('aria-expanded','false');controls.append(toggle);
  const viewport=el('div');viewport.id='diagram-'+v.id;viewport.className='diagram-viewport';viewport.tabIndex=-1;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',v.title);viewport.append(img);
  const hint=el('p',tr('Scroll horizontally inside the diagram to examine details.','Derulează orizontal în interiorul diagramei pentru a examina detaliile.'));hint.className='diagram-hint';hint.id='diagram-hint-'+v.id;hint.hidden=true;
  const probe=el('span');probe.className='diagram-rem-probe';probe.setAttribute('aria-hidden','true');
  let state={narrow:null,expanded:false,mode:'fit'};
  function update(request=state.expanded){
   if(signal?.aborted||!f.isConnected)return;
   const next=diagramState(viewport.getBoundingClientRect().width,probe.getBoundingClientRect().width*readable/16,state.narrow,request);
   if(next.mode!==state.mode||next.narrow!==state.narrow)viewport.scrollLeft=0;
   const active=document.activeElement;state=next;f.dataset.diagramMode=state.mode;f.dataset.diagramNarrow=String(state.narrow);
   const overflow=viewport.scrollWidth>viewport.clientWidth;
   hint.hidden=!overflow;viewport.tabIndex=overflow?0:-1;
   if(overflow)viewport.setAttribute('aria-describedby',hint.id);else viewport.removeAttribute('aria-describedby');
   const label=state.expanded?tr('Fit diagram','Diagramă completă'):tr('Readable view','Vizualizare lizibilă');if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-label',label+': '+v.title);toggle.setAttribute('aria-expanded',String(state.expanded));
   if(!state.narrow&&active===toggle)viewport.focus({preventScroll:true});
   controls.hidden=!state.narrow;
   if(!overflow&&active===viewport&&state.narrow)toggle.focus({preventScroll:true});
  }
  toggle.addEventListener('click',()=>update(!state.expanded),{signal});f.append(controls,hint,viewport,el('figcaption',v.caption),probe);target.append(f);diagrams.push({viewport,probe,update});
 }
 if(diagrams.length){
  let frame;const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!signal?.aborted&&target.isConnected)for(const d of diagrams)d.update();});});
  signal?.addEventListener('abort',()=>{observer.disconnect();cancelAnimationFrame(frame);},{once:true});
  for(const d of diagrams){d.update();observer.observe(d.viewport);observer.observe(d.probe);}
 }
 if(!l.visuals.length)target.append(el('p',tr('No static visuals available yet.','Nu există încă materiale vizuale statice.')));
 }
 }catch{if(!signal?.aborted&&target.isConnected)target.textContent=tr('Content could not be loaded.','Conținutul nu a putut fi încărcat.');return 'DEGRADED';}
}
