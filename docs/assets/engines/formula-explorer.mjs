// Radial geometry demonstration; state is scoped to the supplied session Map.
export function renderFormulaExplorer(parent,lesson,lang,session=new Map()){
 function units(raw,max){
  const s=String(raw).trim();if(s.length>80)return null;
  const m=/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(s);if(!m)return null;
  const fraction=m[3]??m[4]??'', exponent=Number(m[5]??0);if(!Number.isInteger(exponent)||Math.abs(exponent)>100)return null;
  let q=BigInt((m[2]??'0')+fraction), shift=9+exponent-fraction.length;
  if(shift>=0)q*=10n**BigInt(shift);else{const divisor=10n**BigInt(-shift);if(q%divisor!==0n)return null;q/=divisor;}
  if(m[1]==='-')q=-q;return q>=0n&&q<=max?q:null;
 }
 function decimal(q,places=9,min=0,locale=null){const sign=q<0n?'-':'';if(q<0n)q=-q;const base=10n**BigInt(places),whole=q/base;let fraction=(q%base).toString().padStart(places,'0').replace(/0+$/,'').padEnd(min,'0');return sign+(locale?whole.toLocaleString(locale):whole.toString())+(fraction?(locale==='ro-RO'?',':'.')+fraction:'');}
 const key=lesson.id+':formula';
 const say=(a,b)=>lang==='ro'?b:a;
 const html=(host,tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;host.append(e);return e;};
 const shape=(host,tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));host.append(e);return e;};
 const p=html(parent,'section');p.className='section-record interactive-panel';p.dataset.toolId='radial-formula-explorer';
 html(p,'h3',say('Formula explorer — radial change','Explorarea formulei — variație radială'));
 html(p,'p',say('Δr = (D₂ − D₁)/2. D₁ and D₂ are initial and final diameters in mm; Δr is signed radial change in mm.','Δr = (D₂ − D₁)/2. D₁ și D₂ sunt diametrele inițial și final în mm; Δr este variația radială cu semn în mm.'));
 function input(label,value){const e=html(html(p,'label',label),'input');e.type='number';e.min='0.001';e.max='10000000000000';e.step='any';e.value=String(value);return e;}
 const a=input(say('Initial diameter D₁ (mm)','Diametrul inițial D₁ (mm)'),24),b=input(say('Final diameter D₂ (mm)','Diametrul final D₂ (mm)'),38);
 const saved=session.get(key);if(Array.isArray(saved)&&saved.length===2){a.value=saved[0];b.value=saved[1];}
 html(p,'p',say('Input range: 0.001–10,000,000,000,000 mm; resolution 0.000000001 mm. Unsupported values are rejected.','Domeniu: 0,001–10.000.000.000.000 mm; rezoluție 0,000000001 mm. Valorile neacceptate sunt respinse.'));
 const out=html(p,'output');out.setAttribute('aria-live','polite');
 const s=shape(p,'svg',{viewBox:'0 0 320 220',role:'img','aria-label':say('Initial and final diameter circles','Cercuri pentru diametrele inițial și final')});
 function draw(){s.replaceChildren();const u=units(a.value,10000000000000000000000n),v=units(b.value,10000000000000000000000n);
  if([u,v].some(x=>x===null||x<1000000n)){out.textContent=say('Enter diameters within the stated range and resolution.','Introdu diametre în domeniul și la rezoluția indicate.');return;}
  const delta=(v-u)*5n;out.textContent=`Δr = (${decimal(v)} − ${decimal(u)}) / 2 = ${decimal(delta,10)} mm`;
  for(const [diameter,color] of [[u,'#94a3b8'],[v,'#38bdf8']])shape(s,'circle',{cx:160,cy:110,r:88*(Number(diameter)/Number(u>v?u:v)),fill:'none',stroke:color,'stroke-width':3});
 }
 const changed=()=>{session.set(key,[a.value,b.value]);draw();};a.addEventListener('input',changed);b.addEventListener('input',changed);draw();html(p,'p',say('Geometry only; not a machine setting or approved cutting instruction.','Doar geometrie; nu reprezintă reglaj sau instrucțiune aprobată de așchiere.'));return p;
}
