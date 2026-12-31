import catalog from '../v7-training/catalog.mjs';
import {normalizeTerm} from './glossary.mjs';
const row=(en,ro,value,module,lesson)=>({en,ro,value,module,lesson});
export const tables=[
{id:'units',en:'Unit conversions',ro:'Conversii de unități',rows:[row('Inch to millimetres','Țol în milimetri','1 in = 25.4 mm','drawings','drawings-02'),row('Metres to millimetres','Metri în milimetri','0.2 m = 200 mm','parameters','parameters-07')]},
{id:'parameters',en:'Machining parameters',ro:'Parametri de așchiere',rows:[row('Cutting speed','Viteză de așchiere','Vc · m/min','parameters','parameters-intro'),row('Diameter','Diametru','D · mm','parameters','parameters-intro'),row('Spindle speed','Turație','n · rpm','parameters','parameters-intro'),row('Feed per tooth','Avans pe dinte','fz · mm/tooth','parameters','parameters-02'),row('Feed per revolution','Avans pe rotație','f · mm/rev','parameters','parameters-04'),row('Feed velocity','Viteză de avans','Vf · mm/min','parameters','parameters-02'),row('Axial depth / radial width','Adâncime axială / lățime radială','ap / ae · mm','parameters','parameters-05')]},
{id:'formulas',en:'Engineering formulas',ro:'Formule inginerești',rows:[row('Spindle speed','Turație','n = 1000 Vc/(πD)','parameters','parameters-intro'),row('Milling feed','Avans la frezare','Vf = fz × z × n','parameters','parameters-02'),row('Turning feed','Avans la strunjire','Vf = f × n','parameters','parameters-04'),row('Ideal material removal rate','Debit ideal de material','Q = ap × ae × Vf (mm³/min)','parameters','parameters-05'),row('Thermal expansion','Dilatare termică','ΔL = αLΔT','metrology','metrology-05')]},
{id:'tolerances',en:'Dimensional tolerances',ro:'Toleranțe dimensionale',rows:[row('Symmetric tolerance','Toleranță simetrică','30 ± 0.02 → 29.98–30.02 mm','drawings','drawings-03'),row('Asymmetric tolerance','Toleranță asimetrică','12 +0.03/−0.01 → 11.99–12.03 mm','drawings','drawings-03'),row('Worst-case sum','Sumă în cazul defavorabil','20 ± 0.1 + 30 ± 0.2 → 50 ± 0.3 mm','drawings','drawings-07'),row('Actual diametral clearance','Joc diametral efectiv','10.02 − 10.00 = 0.02 mm','drawings','drawings-08')]},
{id:'instruments',en:'Measuring instruments',ro:'Instrumente de măsurare',rows:[row('Calipers','Șublere','Calipers / Șublere','metrology','metrology-02'),row('External micrometers','Micrometre de exterior','External size / Dimensiuni exterioare','metrology','metrology-02'),row('Gauge blocks','Cale plan-paralele','Reference lengths / Lungimi de referință','metrology','metrology-08'),row('CMM','Mașină de măsurat în coordonate','Spatial points / Puncte spațiale','metrology','metrology-09')]},
{id:'examples',en:'Worked examples',ro:'Exemple numerice',rows:[row('Theoretical spindle speed','Turație teoretică','D=20 mm, Vc=100 m/min → ≈1592 rpm','parameters','parameters-02'),row('Theoretical milling feed','Avans teoretic la frezare','fz=0.05, z=4, n≈1592 → ≈318 mm/min','parameters','parameters-02'),row('Theoretical turning feed','Avans teoretic la strunjire','0.12 × 800 = 96 mm/min','parameters','parameters-04'),row('Hypothetical thermal expansion','Dilatare termică ipotetică','12 × 0.1 × 5 = 6 µm','metrology','metrology-05'),row('Mean and range','Medie și amplitudine','15.01, 15.03, 15.02 → 15.02 / 0.02 mm','metrology','metrology-10'),row('Ideal travel time','Timp ideal de deplasare','120 mm / 60 mm/min = 2 min','parameters','parameters-09')]}];
export function filterTables(query){const q=normalizeTerm(query);return tables.map(t=>({...t,rows:t.rows.filter(r=>[t.en,t.ro,r.en,r.ro,r.value,r.lesson].some(v=>normalizeTerm(v).includes(q)))})).filter(t=>t.rows.length);}
// Preserve published table values and search aliases while marking language changes.
function valueCell(tableId,value){
 const cell=document.createElement('td');
 if(tableId==='instruments'){
  const [en,ro]=value.split(' / ');
  if(en&&ro){
   for(const [lang,text] of [['en',en],['ro',ro]]){
    const part=document.createElement('span');part.lang=lang;part.textContent=text;
    if(lang==='ro')cell.append(' / ');
    cell.append(part);
   }
   return cell;
  }
 }
 if(value.includes('mm/tooth')||value.includes('mm/rev'))cell.lang='en';
 cell.textContent=value;
 return cell;
}
export function renderTables(parent,lang,signal){const tr=(a,b)=>lang==='ro'?b:a,el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};const root=el('div');root.id='technical-tables';parent.append(root);root.append(el('p',tr('Educational examples only; not recommended machine settings or acceptance rules.','Doar exemple didactice; nu sunt setări recomandate sau reguli de acceptare.')));const label=el('label',tr('Search tables','Caută în tabele'));label.htmlFor='tables-query';const input=el('input');input.id=label.htmlFor;input.type='search';const status=el('p');status.setAttribute('role','status');const results=el('div');results.id='tables-results';root.append(label,input,status,results);
const sizes=new ResizeObserver(entries=>{
 for(const {target} of entries){
  const hint=target.previousElementSibling;
  const overflow=target.scrollWidth>target.clientWidth;
  hint.hidden=!overflow;
  if(overflow){
   target.tabIndex=0;
   target.setAttribute('aria-describedby',hint.id);
  }else{
   target.removeAttribute('tabindex');
   target.removeAttribute('aria-describedby');
  }
 }
});
signal?.addEventListener('abort',()=>sizes.disconnect(),{once:true});
function draw(){sizes.disconnect();const found=filterTables(input.value);status.textContent=tr('Matching rows: ','Rânduri găsite: ')+found.reduce((n,t)=>n+t.rows.length,0);results.replaceChildren();for(const t of found){const section=el('section');section.id='table-'+t.id;const table=el('table');table.append(el('caption',t[lang]));const head=el('thead'),hr=el('tr');for(const v of [tr('Quantity / topic','Mărime / temă'),tr('Value / relation','Valoare / relație'),tr('Source','Sursă')]){const th=el('th',v);th.scope='col';hr.append(th);}head.append(hr);table.append(head);const body=el('tbody');for(const r of t.rows){const line=el('tr'),th=el('th',r[lang]);th.scope='row';const td=el('td'),a=el('a',r.lesson);a.href='?'+new URLSearchParams({view:'training',lang,stage:r.module==='parameters'?'STAGE-02':'STAGE-01',module:r.module,lesson:r.lesson})+'#theory';const lesson=catalog.modules.find(m=>m.id===r.module)?.lessons.find(l=>l.id===r.lesson);
 if(lesson)a.setAttribute('aria-label',r.lesson+' · '+lesson.title[lang]);
 td.append(a);line.append(th,valueCell(t.id,r.value),td);body.append(line);}table.append(body);const frame=el('div');frame.className='table-scroll';
 frame.setAttribute('role','region');
 frame.setAttribute('aria-label',tr('Table: ','Tabel: ')+t[lang]);
 const hint=el('p',tr('Scroll sideways for all columns, including the source.','Derulează orizontal pentru toate coloanele, inclusiv sursa.'));
 hint.id=section.id+'-hint';hint.hidden=true;
 frame.append(table);section.append(hint,frame);results.append(section);sizes.observe(frame);}}input.addEventListener('input',draw);draw();function reveal(){if(tables.some(t=>'#table-'+t.id===location.hash)&&!document.getElementById(location.hash.slice(1))){input.value='';draw();}const target=document.getElementById(location.hash.slice(1));if(target&&results.contains(target))target.scrollIntoView({block:'nearest'});}window.addEventListener('hashchange',reveal,{signal});reveal();}
