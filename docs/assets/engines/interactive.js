// Recreated transient teaching tools; no learner records, persistence or grading.
(()=>{
 const ro=()=>document.documentElement.lang==='ro';
 const msg=(e,r)=>ro()?r:e;
 function add(parent,tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;parent.append(n);return n;}
 function vector(parent,name,attrs={}){const n=document.createElementNS('http://www.w3.org/2000/svg',name);for(const k of Object.keys(attrs))n.setAttribute(k,String(attrs[k]));parent.append(n);return n;}
 function svg(parent,label,w=480,h=240){return vector(parent,'svg',{viewBox:`0 0 ${w} ${h}`,role:'img','aria-label':label});}
 function section(parent,id,title,desc){const el=add(parent,'section');el.className='section-record interactive-panel';el.dataset.toolId=id;add(el,'h3',title);add(el,'p',desc);return el;}
 function output(parent){const n=add(parent,'p');n.setAttribute('role','status');return n;}
 function number(parent,label,value){const l=add(parent,'label',label),n=add(l,'input');n.type='number';n.min='0';n.max='1000000000';n.step='any';n.value=String(value);return n;}
 function block(s,x,y,w,h,fill){vector(s,'rect',{x,y,width:w,height:h,rx:3,fill,stroke:'#20364a','stroke-width':2});}
 function path(s,d,color='#087b70'){vector(s,'path',{d,fill:'none',stroke:color,'stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'});}
 function units(raw,max){
  const s=String(raw).trim();if(s.length>80)return null;
  const m=/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(s);if(!m)return null;
  const fraction=m[3]??m[4]??'', exponent=Number(m[5]??0);if(!Number.isInteger(exponent)||Math.abs(exponent)>100)return null;
  let q=BigInt((m[2]??'0')+fraction), shift=9+exponent-fraction.length;
  if(shift>=0)q*=10n**BigInt(shift);else{const divisor=10n**BigInt(-shift);if(q%divisor!==0n)return null;q/=divisor;}
  if(m[1]==='-')q=-q;return q>=0n&&q<=max?q:null;
 }
 function decimal(q,places=9,min=0,locale=null){const sign=q<0n?'-':'';if(q<0n)q=-q;const base=10n**BigInt(places),whole=q/base;let fraction=(q%base).toString().padStart(places,'0').replace(/0+$/,'').padEnd(min,'0');return sign+(locale?whole.toLocaleString(locale):whole.toString())+(fraction?(locale==='ro-RO'?',':'.')+fraction:'');}
 function process(parent,lesson,session){
  const key=lesson.id+':process';
  const p=section(parent,'process-selector',msg('Milling or turning?','Frezare sau strunjire?'),msg('Choose a part and compare the rotating element.','Alege o piesă și compară elementul rotativ.'));
  const select=add(add(p,'label',msg('Component','Piesă')),'select');
  for(const [value,e,r] of [['plate','Mounting plate with pockets','Placă de montaj cu cavități'],['shaft','Stepped cylindrical shaft','Arbore cilindric în trepte']]){const o=add(select,'option',msg(e,r));o.value=value;}select.value=session.get(key)==='shaft'?'shaft':'plate';
  const s=svg(p,msg('Conceptual machining geometry','Geometrie conceptuală de prelucrare')),status=output(p);
  function draw(){s.replaceChildren();block(s,8,8,464,224,'#f8fafc');const mill=select.value==='plate';
   if(mill){block(s,85,155,310,48,'#64748b');block(s,215,46,50,100,'#08678d');path(s,'M205 95 C154 52 313 29 300 83 L288 70 M300 83 L310 67');}
   else{block(s,55,64,52,114,'#64748b');block(s,107,92,278,58,'#08678d');path(s,'M340 72 C427 40 444 171 354 172 L372 183 M354 172 L370 161');vector(s,'polygon',{points:'200,205 226,151 252,205',fill:'#d6a33b'});}
   const text=mill?msg('Typical process: milling. The cutting tool rotates.','Proces tipic: frezare. Scula se rotește.'):msg('Typical process: turning. The workpiece rotates.','Proces tipic: strunjire. Piesa se rotește.');status.textContent=text;s.setAttribute('aria-label',text);
  }select.addEventListener('change',()=>{session.set(key,select.value);draw();});draw();add(p,'p',msg('Conceptual illustration; not a machine simulator.','Ilustrație conceptuală; nu este simulator de mașină.'));
 }
 function tolerance(parent,lesson,session){
  const key=lesson.id+':tolerance';
  const p=section(parent,'tolerance-calculator',msg('Dimensional tolerance calculator','Calculator de toleranțe dimensionale'),msg('Compare a measurement against symmetric limits.','Compară o măsurare cu limite simetrice.'));
  const inputs=[number(p,msg('Nominal (mm)','Nominal (mm)'),100),number(p,msg('Symmetric tolerance ± (mm)','Toleranță simetrică ± (mm)'),.05),number(p,msg('Measured (mm)','Măsurat (mm)'),100.08)];
  const saved=session.get(key);if(Array.isArray(saved)&&saved.length===3)inputs.forEach((input,i)=>{input.value=saved[i];});
  const s=svg(p,msg('Dimensional interval','Interval dimensional'),480,160),status=output(p);
  add(p,'p',msg('Input range: 0–1,000,000,000 mm (nominal > 0); resolution 0.000000001 mm. Unsupported values are rejected.','Domeniu: 0–1.000.000.000 mm (nominal > 0); rezoluție 0,000000001 mm. Valorile neacceptate sunt respinse.'));
  const fmt=v=>decimal(v,9,2,ro()?'ro-RO':'en-GB');
  function update(){s.replaceChildren();const vals=inputs.map(i=>units(i.value,1000000000000000000n));const [n,t,m]=vals;
   if(vals.includes(null)||n<=0n||t>n){status.textContent=msg('Use the stated range and resolution, a positive nominal and a tolerance no greater than nominal.','Respectă domeniul și rezoluția indicate, cu nominal pozitiv și toleranță cel mult egală cu nominalul.');s.setAttribute('aria-label',status.textContent);return;}
   const lo=n-t,hi=n+t,d=m-n,inside=m>=lo&&m<=hi;
   const text=msg('Limits: ','Limite: ')+fmt(lo)+' – '+fmt(hi)+' mm. '+msg('Measured: ','Măsurat: ')+fmt(m)+' mm. '+msg('Deviation: ','Abatere: ')+fmt(d)+' mm. '+(inside?msg('Within dimensional limits.','În limitele dimensionale.'):msg('Outside dimensional limits.','În afara limitelor dimensionale.'));
   status.textContent=text;s.setAttribute('aria-label',text);const half=Math.max(Number(t),Math.abs(Number(d)),1000000)*1.15,X=v=>240+190*Number(v-n)/half;
   block(s,25,54,430,38,'#f0d4cf');block(s,X(lo),54,Math.max(1,X(hi)-X(lo)),38,'#b5e2d4');vector(s,'line',{x1:X(m),x2:X(m),y1:30,y2:110,stroke:'#08678d','stroke-width':4});
   const label=vector(s,'text',{x:240,y:140,'text-anchor':'middle','font-size':18,fill:'currentColor'});label.textContent=fmt(m)+' mm';
  }for(const i of inputs)i.addEventListener('input',()=>{session.set(key,inputs.map(input=>input.value));update();});update();add(p,'p',msg('Teaching model only. Actual acceptance requires the applicable inspection decision rule and measurement uncertainty.','Model didactic. Acceptarea reală necesită regula de decizie aplicabilă și incertitudinea de măsurare.'));
 }
 const factories=new Map([['process-selector',process],['tolerance-calculator',tolerance]]);
 window.CNCInteractive={render(parent,lesson,session=new Map()){ for(const id of lesson.interactiveTools??[]){const factory=factories.get(id);if(factory)factory(parent,lesson,session);}}};
})();
