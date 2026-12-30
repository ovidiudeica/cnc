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
const nav=el('nav');nav.setAttribute('aria-label',tr('Main navigation','Navigare principală'));for(const r of routes){const a=el('a',r[ro?2:1]);a.href=href(r[0]);if(r===current)a.setAttribute('aria-current','page');nav.append(a);}
const tools=el('div');tools.className='shell-tools';mountSearch(tools,lang);
const languages=el('div');languages.className='shell-languages';languages.setAttribute('role','group');languages.setAttribute('aria-label',tr('Language','Limbă'));
for(const l of ['en','ro']){const a=el('a',l.toUpperCase());a.lang=l;a.hreflang=l;a.setAttribute('aria-label',l==='en'?'English':'Română');a.dataset.language=l;if(l===lang)a.setAttribute('aria-current','true');languages.append(a);}const search=tools.firstElementChild;search.classList.add('shell-search');
const compactHeader=matchMedia('(max-width: 1023px)');function arrangeHeader(){const focused=document.activeElement;subtitle.textContent=compactHeader.matches?tr('Professional portfolio','Portofoliu profesional'):tr('Professional learning portfolio','Portofoliu profesional de formare');if(!header.contains(search))header.append(brand,nav,search,languages);if(compactHeader.matches){if(languages.nextElementSibling!==nav)header.insertBefore(languages,nav);}else if(header.lastElementChild!==languages)header.append(languages);search.querySelector('button').textContent=compactHeader.matches?tr('Global Search','Căutare globală'):tr('Search','Caută');if(focused&&header.contains(focused))focused.focus({preventScroll:true});}arrangeHeader();compactHeader.addEventListener('change',arrangeHeader);
function updateLanguage(){for(const a of languages.children){const p=new URLSearchParams(q);p.set('lang',a.dataset.language);a.href='./index.html?'+p+clean.hash;}}updateLanguage();
let epoch=0;async function reconcile(){const n=++epoch,search=location.search,hash=location.hash;const result=await sanitizeRoute(search,hash);if(n!==epoch||location.search!==search||location.hash!==hash)return;const next='?'+result.q+result.hash;if(search+hash!==next)history.replaceState(null,'',next);if(result.q.toString()!==q.toString()){location.reload();return;}clean=result;q=result.q;updateLanguage();if(hash!==result.hash)window.dispatchEvent(new Event('cnc-anchor-normalized'));}
window.addEventListener('hashchange',reconcile);window.addEventListener('popstate',reconcile);
const skip=document.querySelector('.skip');skip.textContent=tr('Skip to content','Sari la conținut');skip.onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'});};
document.title=current[ro?2:1]+' | CNC Machining & Programming';
if(current[0]==='home')await renderHome(main,lang);else if(current[0]==='about')await mountAbout(main,lang,{route:q});else if(current[0]==='training')renderTraining(main,q,lang);else {main.append(el('h1',current[ro?2:1]));renderLibrary(main,q,lang);}
document.querySelector('#footer').append(el('p',tr('CNC MACHINING · Professional learning portfolio','CNC MACHINING · Portofoliu profesional de formare')));
