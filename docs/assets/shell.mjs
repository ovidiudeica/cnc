import {sanitizeRoute} from './route-privacy.mjs';
import {mountSearch} from './v7-search/ui.mjs';
import {renderLibrary} from './v7-library/library.mjs';
import {renderTraining} from './v7-training/training.mjs';
import {mountAbout} from './about.mjs';
import {renderHome} from './portfolio/views.mjs';
const routes=[['home','Home','Acasă'],['about','About Me','Despre mine'],['training','CNC Training','Formare CNC'],['library','Technical Library','Bibliotecă tehnică']];
let clean=await sanitizeRoute(location.search,location.hash),q=clean.q;
const canonical='?'+q+clean.hash;if(location.search+location.hash!==canonical)history.replaceState(null,'',canonical);
const lang=q.get('lang'),ro=lang==='ro',tr=(en,r)=>ro?r:en,el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
const current=routes.find(r=>r[0]===q.get('view'))??routes[0];document.documentElement.lang=lang;
const href=(view,l=lang)=>'./index.html?'+new URLSearchParams({view,lang:l});
const header=document.querySelector('#header'),main=document.querySelector('#main');
const brand=el('a');brand.className='shell-brand';brand.href=href('home');const identity=el('div');identity.className='shell-identity';const subtitle=el('span');identity.append(el('strong','CNC MACHINING'),subtitle);brand.append(identity);
const nav=el('nav');nav.setAttribute('aria-label',tr('Main navigation','Navigare principală'));for(const r of routes){const a=el('a',r[ro?2:1]);a.href=href(r[0]);if(r===current)a.setAttribute('aria-current',q.has('stage')||q.has('module')||q.has('lesson')||q.has('record')?'location':'page');nav.append(a);}
const tools=el('div');tools.className='shell-tools';mountSearch(tools,lang);
const languages=el('div');languages.className='shell-languages';languages.setAttribute('role','group');languages.setAttribute('aria-label',tr('Language','Limbă'));
for(const l of ['en','ro']){const a=el('a',l.toUpperCase());a.lang=l;a.hreflang=l;a.setAttribute('aria-label',l==='en'?'English':'Română');a.dataset.language=l;if(l===lang)a.setAttribute('aria-current','true');languages.append(a);}const search=tools.firstElementChild;search.classList.add('shell-search');
const compactHeader=matchMedia('(max-width: 1023px)');function arrangeHeader(){const focused=document.activeElement;subtitle.textContent=compactHeader.matches?tr('Professional portfolio','Portofoliu profesional'):tr('Professional learning portfolio','Portofoliu profesional de formare');if(!header.contains(search))header.append(brand,nav,search,languages);if(compactHeader.matches){if(languages.nextElementSibling!==nav)header.insertBefore(languages,nav);}else if(header.lastElementChild!==languages)header.append(languages);search.querySelector('button').textContent=compactHeader.matches?tr('Global Search','Căutare globală'):tr('Search','Caută');if(focused&&header.contains(focused))focused.focus({preventScroll:true});}arrangeHeader();compactHeader.addEventListener('change',arrangeHeader);
function updateLanguage(){for(const a of languages.children){const p=new URLSearchParams(q);p.set('lang',a.dataset.language);a.href='./index.html?'+p+clean.hash;}}updateLanguage();
let epoch=0;async function reconcile(){const n=++epoch,search=location.search,hash=location.hash;const result=await sanitizeRoute(search,hash);if(n!==epoch||location.search!==search||location.hash!==hash)return;const next='?'+result.q+result.hash;if(search+hash!==next)history.replaceState(null,'',next);if(result.q.toString()!==q.toString()){location.reload();return;}clean=result;q=result.q;updateLanguage();if(hash!==result.hash)window.dispatchEvent(new Event('cnc-anchor-normalized'));}
window.addEventListener('hashchange',reconcile);window.addEventListener('popstate',reconcile);
const skip=document.querySelector('.skip');skip.textContent=tr('Skip to content','Sari la conținut');skip.onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'});};
const pageTitle=current[ro?2:1];
function updatePageTitle(){
 // Only use rendered, approved navigation labels. Never include raw parameters or search text.
 const detail=current[0]==='library'&&q.has('record')?main.querySelector('#library-title')
  :current[0]==='home'?null:main.querySelector('h1');
 const parts=[detail?.textContent];
 if(current[0]==='training'&&q.has('lesson')){
  const trail=main.querySelectorAll('.mep-breadcrumbs a');
  parts.push(trail[trail.length-2]?.textContent);
 }
 parts.push(pageTitle,'CNC Machining & Programming');
 document.title=[...new Set(parts.filter(Boolean))].join(' | ');
}
updatePageTitle();
const notice=el('p');
notice.className='route-status visually-hidden';
notice.setAttribute('role','status');
main.before(notice);
let active;
async function renderRoute(){
 const owner=active=new AbortController(),signal=owner.signal;
 main.dataset.state='PENDING';
 delete main.dataset.ready;
 main.setAttribute('aria-busy','true');
 notice.textContent=tr('Loading…','Se încarcă…');
 let state;
 try{
  if(current[0]==='home')state=await renderHome(main,lang,signal);
  else if(current[0]==='about')state=await mountAbout(main,lang,{route:q,signal});
  else if(current[0]==='training')state=await renderTraining(main,q,lang,signal);
  else {main.append(el('h1',current[ro?2:1]));state=await renderLibrary(main,q,lang,signal);}
 }catch(error){
  if(signal.aborted)return;
  console.error(error);
  state='DEGRADED';
 }
 if(signal.aborted||owner!==active||!main.isConnected)return;
 updatePageTitle();
 main.dataset.state=state==='DEGRADED'?'DEGRADED':'READY';
 main.dataset.ready='true';
 main.removeAttribute('aria-busy');
 notice.textContent=state==='DEGRADED'?tr('Some content is unavailable.','O parte din conținut este indisponibilă.'):tr('Page ready.','Pagina este pregătită.');
 notice.classList.toggle('visually-hidden',state!=='DEGRADED');
}
window.addEventListener('pagehide',()=>{
 ++epoch;
 if(main.dataset.state==='PENDING'||q.has('lesson')){
  active.abort();
  main.dataset.state='CANCELLED';
  main.removeAttribute('aria-busy');
  delete main.dataset.ready;
  main.replaceChildren();
 }
});
window.addEventListener('pageshow',event=>{
 if(event.persisted&&active.signal.aborted)renderRoute();
});
await renderRoute();
document.querySelector('#footer').append(el('p',tr('CNC MACHINING · Professional learning portfolio','CNC MACHINING · Portofoliu profesional de formare')));
