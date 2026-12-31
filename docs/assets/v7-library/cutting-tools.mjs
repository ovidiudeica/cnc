import {loadJSON} from '../shared/json-loader.mjs';
import catalog from '../v7-training/catalog.mjs';
import {normalizeTerm} from './glossary.mjs';
export function toolReferences(data){const module=catalog.modules.find(m=>m.id==='tools');return module.lessons.map(l=>{const body=data[l.id]?.body;if(!body||typeof body.en!=='string'||typeof body.ro!=='string')throw Error('Missing reference');return {id:l.id,title:l.title,body};});}
export function filterTools(records,query){const q=normalizeTerm(query);return records.filter(x=>[x.id,...Object.values(x.title),...Object.values(x.body)].some(v=>normalizeTerm(v).includes(q)));}
export async function renderCuttingTools(parent,lang,signal){const ro=lang==='ro',tr=(a,b)=>ro?b:a,el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};const root=el('div');root.id='cutting-tools-reference';parent.append(root);root.append(el('p',tr('Educational reference. Verify tool selection and operating limits against manufacturer guidance and approved process documentation.','Referință didactică. Verifică selecția sculelor și limitele de utilizare conform producătorului și documentației de proces aprobate.')));
try{const source=await loadJSON(new URL('../v7-training/content/tools.json',import.meta.url),signal);const records=toolReferences(source);if(signal?.aborted||!root.isConnected)return;const label=el('label',tr('Search cutting tools','Caută scule așchietoare'));label.htmlFor='cutting-tools-query';const input=el('input');input.id=label.htmlFor;input.type='search';const status=el('p');status.setAttribute('role','status');const list=el('div');list.id='cutting-tools-results';root.append(label,input,status,list);
function reveal(){const d=document.getElementById(location.hash.slice(1));if(d&&list.contains(d)){d.open=true;d.scrollIntoView({block:'nearest'});}}
function draw(){const matches=filterTools(records,input.value);status.textContent=matches.length+' / '+records.length;list.replaceChildren();for(const x of matches){const d=el('details');d.id=x.id;d.append(el('summary',x.title[lang]),el('p',x.body[lang]));const a=el('a',tr('Source lesson','Lecția sursă'));a.href='?'+new URLSearchParams({view:'training',lang,stage:'STAGE-01',module:'tools',lesson:x.id})+'#theory';const direct=el('a',tr('Direct link','Link direct'));direct.href='#'+x.id;d.append(a,el('p'),direct);list.append(d);}reveal();}
input.addEventListener('input',draw);function follow(){
 const id=location.hash.slice(1);
 if(!document.getElementById(id)&&records.some(item=>item.id===id)){input.value='';draw();}
 else reveal();
}
window.addEventListener('hashchange',follow,{signal});draw();}catch{if(signal?.aborted||!root.isConnected)return 'CANCELLED';root.append(el('p',tr('Reference unavailable','Referință indisponibilă')));return 'DEGRADED';}}
