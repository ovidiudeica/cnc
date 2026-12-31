import {loadJSON} from '../shared/json-loader.mjs';
import {normalizeTerm} from './glossary.mjs';
import {resolveDocumentReference} from './document-identities.mjs';
export function filterPrograms(records,query='',control=''){const q=normalizeTerm(query);const exact=/^[gm]\d+(?:\.\d+)?$/i.test(q);return records.filter(x=>(!control||x.control===control)&&(!q||(exact?normalizeTerm(x.title.en).split(/\s+/)[0]===q:[x.id,x.control,...Object.values(x.title),...Object.values(x.body)].some(v=>normalizeTerm(v).includes(q)))));}
export async function renderPrograms(parent,lang,signal){const ro=lang==='ro',tr=(a,b)=>ro?b:a,el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};const root=el('div');root.id='code-reference';parent.append(root);
try{const source=await loadJSON(new URL('./programs.json',import.meta.url),signal);const records=source;if(signal?.aborted||!root.isConnected)return;const notice=el('p',tr('Study reference only. Not execution validated. Consult the exact controller manual.','Doar referință didactică. Neverificat pentru execuție. Consultă manualul exact al comenzii.'));const label=el('label',tr('Search codes','Caută coduri'));label.htmlFor='code-query';const input=el('input');input.id='code-query';input.type='search';const cl=el('label',tr('Control system','Sistem de comandă'));cl.htmlFor='code-control';const select=el('select');select.id='code-control';const all=el('option',tr('All controls','Toate comenzile'));all.value='';select.append(all);for(const c of [...new Set(records.map(x=>x.control))].sort()){const o=el('option',c);o.value=c;select.append(o);}const status=el('p');status.setAttribute('role','status');const list=el('div');list.id='code-results';root.append(notice,label,input,cl,select,status,list);
function warning(scope){
 const known=scope==='Reference links supplied; independent source-by-source verification pending. Not execution validated.';
 const p=el('p',known&&ro?'Sunt furnizate linkuri către surse de referință; verificarea independentă a fiecărei surse este încă în așteptare. Nevalidat pentru execuție.':scope);
 if(known)p.lang=lang;
 return p;
}
function draw(){const matches=filterPrograms(records,input.value,select.value);status.textContent=matches.length+' / '+records.length;list.replaceChildren();for(const x of matches){const d=el('details');d.id=x.id;d.append(el('summary',x.title[lang]+' · '+x.control),el('p',x.mode[lang]),el('p',x.body[lang]),warning(x.sourceReview.scope),el('p',x.sourceReview.date));for(const link of x.links){const url=resolveDocumentReference(link.url)?.href;if(!url){d.append(el('p',tr('Technical reference unavailable.','Referință tehnică indisponibilă.')));continue;}const a=el('a',link.title[lang]);a.href=url;a.target='_blank';a.rel='noopener noreferrer';d.append(a,el('p'));}const a=el('a',tr('Direct link','Link direct'));a.href='#'+x.id;d.append(a);list.append(d);}}
input.addEventListener('input',draw);select.addEventListener('change',draw);draw();function reveal(){
 const key=location.hash.slice(1);
 if(!document.getElementById(key)&&records.some(x=>x.id===key)){input.value='';select.value='';draw();}
 const d=document.getElementById(location.hash.slice(1));if(d&&list.contains(d)){d.open=true;d.scrollIntoView({block:'nearest'});}}window.addEventListener('hashchange',reveal,{signal});reveal();
}catch{if(signal?.aborted||!root.isConnected)return 'CANCELLED';root.textContent=tr('Code reference could not be loaded.','Referința de coduri nu a putut fi încărcată.');return 'DEGRADED';}}
