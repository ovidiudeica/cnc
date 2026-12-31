import catalog from '../v7-training/catalog.mjs';
import {trainingHref} from '../v7-training/curriculum.mjs';
import {aboutHref} from '../about-registry.mjs';
import {loadProjection,studyStatus} from './projection.mjs';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const t=(lang,a,b)=>lang==='ro'?b:a;
const link=(href,label,cls)=>{const a=el('a',label,cls);a.href=href;return a;};
const internal=(view,lang)=>'?'+new URLSearchParams({view,lang});
// Decorative axonometric study. No dimensions or process parameters.
function geometryView(lang){
 const fig=el('figure',undefined,'mep-geometry');
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 400 248');svg.setAttribute('aria-hidden','true');
 function add(tag,attrs){
  const n=document.createElementNS(svg.namespaceURI,tag);
  for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);
  svg.append(n);
 }
 const path=(d,fill='none',stroke='#b7e5ff')=>add('path',{d,fill,stroke});
 const oval=(cx,cy,rx,ry,fill,stroke='#b7e5ff')=>add('ellipse',{cx,cy,rx,ry,fill,stroke});
 // Flange, bolt circle, shoulder and central bore.
 path('M64 113v34a136 68 0 0 0 272 0v-34Z','#15447d');
 for(let i=0;i<30;i++){
  const a=i*Math.PI/30;
  path('M'+(200+136*Math.cos(a))+' '+(113+68*Math.sin(a))+'v34','none','#27639c');
 }
 oval(200,113,136,68,'#22538e');
 oval(200,113,131,65,'none','#6fafeb');
 for(let i=0;i<8;i++){
  const a=(i+0.5)*Math.PI/4,x=200+110*Math.cos(a),y=113+55*Math.sin(a);
  oval(x,y,12,6,'#0c2546');
  path('M'+(x-10)+' '+(y+2)+'a10 4 0 0 1 20 0','none','#4a8cc8');
 }
 path('M129 72v41a71 35.5 0 0 0 142 0V72Z','#163c6b');
 oval(200,72,71,35.5,'#3976ac');
 oval(200,72,44,22,'#0c2546');
 path('M161 82a39 15 0 0 1 78 0','none','#588fc0');
 add('path',{d:'M200 12V232M33 113H367M104 24L305 225',stroke:'#8ce3ff','stroke-dasharray':'9 4 2 4',opacity:'.8'});
 path('M268 61L310 24H366M295 165l41 44h35M81 161l-40 39H20','none','#66ead7');
 fig.append(svg,el('figcaption',t(lang,'Flange · conceptual drawing','Flanșă · desen conceptual')));
 return fig;
}
function section(parent,title,subtitle){const s=el('section',undefined,'mep-section');s.append(el('h2',title));if(subtitle)s.append(el('p',subtitle,'mep-muted'));parent.append(s);return s;}
function card(href,n,title,body,cta){const a=link(href,undefined,'mep-card');a.append(el('span',n,'mep-eyebrow'),el('h3',title),el('p',body),el('span',cta+' →','mep-eyebrow'));return a;}
export async function renderProfileOverview(parent,lang,signal){const tr=(a,b)=>t(lang,a,b),a=el('section',undefined,'mep-panel mep-profile-intro');let p=null;try{p=await loadProjection(signal);signal?.throwIfAborted();}catch{if(signal?.aborted)return;}a.append(el('h2',p?.profile?.displayName??tr('My goal is a career in CNC machining in the UK','Obiectivul meu este o carieră în prelucrarea CNC în Regatul Unit')));if(p?.profile){a.append(el('p',p.profile.targetRole[lang]));if(p.profile.background)a.append(el('p',p.profile.background[lang]));}a.append(el('p',tr('Technical self-study is distinct from supervised practice on metal-cutting CNC machines.','Studiul tehnic individual este distinct de practica supravegheată pe mașini CNC pentru prelucrarea metalelor.')));parent.append(a);if(!p)return 'DEGRADED';}
export function renderJourney(parent,lang,p=null,{compact=false}={}){const tr=(a,b)=>t(lang,a,b),s=section(parent,tr('Personal learning journey','Parcurs personal de formare'),tr('Planned curriculum · 4 stages / 24 modules / 192 lessons','Curriculum planificat · 4 etape / 24 module / 192 lecții'));const stages=el('ol',undefined,'mep-stage-list');for(const [i,st] of catalog.stages.entries()){const lessons=st.moduleIds.flatMap(mid=>catalog.modules.find(m=>m.id===mid).lessons),a=link(trainingHref(lang,st.id),undefined,'mep-stage');a.append(el('span',String(i+1).padStart(2,'0'),'mep-eyebrow'),el('h3',st.title[lang]),el('p',st.moduleIds.length+tr(' modules · ',' module · ')+lessons.length+tr(' planned lessons',' lecții planificate')));if(!compact){const n=p?lessons.filter(l=>studyStatus(p,l.id)==='completed').length:0;a.append(el('p',n?String(n)+tr(' lessons with published completion',' lecții cu finalizare publicată'):tr('Personal completion records not published','Finalizări personale nepublicate')));}const li=el('li');li.append(a);stages.append(li);}s.append(stages);if(!compact){const record=el('section',undefined,'mep-panel mep-subtle');record.append(el('h2',tr('Documented study record','Evidență documentată a studiului')),el('h3',p?.studyRecords?.length?tr('Approved study records','Înregistrări de studiu aprobate'):tr('Personal progress not published','Progres personal nepublicat')),el('p',tr('No completion count, study date or assessment outcome is inferred from the catalogue.','Niciun număr de finalizări, dată de studiu sau rezultat de evaluare nu este dedus din catalog.')));s.append(record);const g=el('div',undefined,'mep-grid mep-journey-evidence');g.append(card(aboutHref('skills',lang),'01',tr('Learning outcomes','Rezultatele învățării'),tr('How study aims and assessed skills differ.','Diferența dintre obiectivele de studiu și competențele evaluate.'),tr('Review scope','Vezi domeniul')),card(aboutHref('portfolio',lang),'02',tr('Checking a dimension','Verificarea unei dimensiuni'),tr('A worked example with hypothetical data.','Un exemplu rezolvat cu date ipotetice.'),tr('View cases','Vezi studiile')),card(aboutHref('courses',lang),'03',tr('Practical training','Instruire practică'),tr('A separate evidence category, never inferred from self-study.','Categorie distinctă de dovezi, niciodată dedusă din studiul individual.'),tr('View credentials','Vezi calificările')));s.append(g);s.append(el('p',tr('Curriculum order is not personal mastery or certification.','Ordinea curriculumului nu reprezintă competență personală sau certificare.')));}return s;}
export async function renderHome(main,lang,signal){const tr=(a,b)=>t(lang,a,b);let p=null;try{p=await loadProjection(signal);signal?.throwIfAborted();}catch{if(signal?.aborted)return;}const hero=el('section',undefined,'home-hero'),text=el('div');text.append(el('p',tr('PERSONAL LEARNING PORTFOLIO','PORTOFOLIU PERSONAL DE FORMARE'),'mep-eyebrow'),el('h1',p?.profile?.displayName??tr('CNC Machining & Programming','Prelucrare și programare CNC')));if(p?.profile){text.append(el('h2',tr('CNC Machining & Programming','Prelucrare și programare CNC')),el('p',tr('Career goal: ','Obiectiv profesional: ')+p.profile.targetRole[lang]));}else{text.append(el('p',tr('My goal is a career in CNC machining in the UK.','Obiectivul meu este o carieră în prelucrarea CNC în Regatul Unit.'),'mep-muted'));}text.append(el('p',tr('Start with a worked inspection example, then explore drawings, tool selection and CNC programming. The examples use study data.','Începe cu un exemplu de control dimensional, apoi explorează desenele, alegerea sculelor și programarea CNC. Exemplele folosesc date didactice.'),'mep-muted'));const actions=el('div',undefined,'mep-actions');actions.append(link(aboutHref('portfolio',lang),p?.caseStudies?.length?tr('View case studies','Vezi studiile de caz'):tr('View inspection example','Vezi exemplul de control'),'mep-cta primary'),link(internal('about',lang),tr('About me','Despre mine'),'mep-cta'));text.append(actions);hero.append(text,geometryView(lang));main.append(hero);
 const s=section(main,tr('Inside the portfolio','În portofoliu'),tr('These examples illustrate technical study. They do not demonstrate supervised machine operation.','Exemplele ilustrează studiul tehnic. Ele nu atestă operarea utilajelor sub supraveghere.')),grid=el('div',undefined,'mep-grid');grid.append(card(internal('training',lang),'01',tr('Theory & Visual Lab','Teorie și laborator vizual'),tr('Explore coordinate systems, cutting tools and measurement with diagrams and simulations.','Explorează sistemele de coordonate, sculele și măsurarea prin diagrame și simulări.'),tr('Explore lessons','Explorează lecțiile')),card(aboutHref('portfolio',lang),'02',tr('Checking a dimension','Verificarea unei dimensiuni'),tr('Would a reading of 50.04 mm be enough to accept a part? Explore the effect of measurement uncertainty.','Este suficientă o indicație de 50,04 mm pentru a accepta piesa? Explorează efectul incertitudinii de măsurare.'),tr('See worked example','Vezi exemplul rezolvat')),card(aboutHref('skills',lang),'03',tr('Learning outcomes','Rezultatele învățării'),tr('See how study objectives differ from verified qualifications.','Vezi diferența dintre obiectivele de studiu și calificările verificate.'),tr('View evidence scope','Vezi domeniul dovezilor')));s.append(grid);renderJourney(main,lang,p,{compact:true});const library=link(internal('library',lang),undefined,'mep-card mep-subtle');library.append(el('h2',tr('Technical Library','Bibliotecă tehnică')),el('p',tr('12 reference collections · terminology, G/M codes, formulas, metrology and documentation.','12 colecții de referință · terminologie, coduri G/M, formule, metrologie și documentație.')));main.append(library);if(!p)return 'DEGRADED';
}
const evidenceTypes={
 'theoretical-study':['Theoretical study','Studiu teoretic'],
 'conceptual-exercise':['Conceptual exercise','Exercițiu conceptual'],
 'conceptual-simulation':['Conceptual simulation','Simulare conceptuală'],
 'supervised-practical-training':['Supervised practical training','Instruire practică supravegheată'],
 'verified-certification':['Verified certification','Certificare verificată']
};
function renderEvidence(parent,x,lang,type){const tr=(a,b)=>t(lang,a,b),a=el('article',undefined,'mep-panel');a.id=type+'-'+x.id;a.tabIndex=-1;a.append(el('h3',x.title[lang]),el('p',evidenceTypes[x.evidenceType][lang==='ro'?1:0],'mep-evidence-label'));if(x.statement)a.append(el('p',x.statement[lang]));a.append(el('p',tr('Approved source IDs: ','Identificatori surse aprobate: ')+x.publicSourceIds.join(' · '),'mep-muted'));a.append(el('h4',tr('Scope','Domeniu')),el('p',x.scope[lang]),el('h4',tr('Limitations','Limitări')),el('p',x.limitations[lang]));parent.append(a);return a;}
export function renderEvidenceBoundary(parent,lang){const s=el('div',undefined,'mep-panel mep-subtle');s.append(el('h2',t(lang,'Evidence boundary','Limita dovezilor')),el('p',t(lang,'Theoretical study and conceptual simulations are not proof of practical metal CNC machining, machine authorization or certification. Lesson objectives are not personal achievements.','Studiul teoretic și simulările conceptuale nu dovedesc experiență practică în prelucrarea CNC a metalelor, autorizare de operare sau certificare. Obiectivele lecției nu sunt rezultate personale.')));parent.append(s);}
export async function renderOutcomes(parent,lessonId,lang,signal){const tr=(a,b)=>t(lang,a,b);try{const p=await loadProjection(signal);signal?.throwIfAborted();if(signal?.aborted||!parent.isConnected)return;const rows=p.outcomes.filter(x=>x.lessonId===lessonId);if(!rows.length)parent.append(el('p',tr('No personal learning outcomes have been published for this lesson.','Nu au fost publicate rezultate personale ale învățării pentru această lecție.')));for(const x of rows)renderEvidence(parent,x,lang,'outcome');}catch{if(!signal?.aborted&&parent.isConnected)parent.append(el('p',tr('Learning evidence unavailable.','Dovezile învățării sunt indisponibile.')));return 'DEGRADED';}}
export async function renderAboutDetail(parent,id,lang,signal){const tr=(a,b)=>t(lang,a,b);let p;try{p=await loadProjection(signal);signal?.throwIfAborted();}catch{if(signal?.aborted)return;parent.append(el('p',tr('Portfolio evidence unavailable.','Dovezile portofoliului sunt indisponibile.')));return 'DEGRADED';}const empty=()=>{
  const notes={
   background:['My goal is a career in CNC machining in the UK. This portfolio covers drawing interpretation, process planning and inspection. Employment history is private.','Obiectivul meu este o carieră în prelucrarea CNC în Regatul Unit. Portofoliul acoperă interpretarea desenelor, planificarea procesului și controlul dimensional. Istoricul profesional este confidențial.'],
   skills:['Study objective: compare a drawing tolerance with a hypothetical reading and explain the effect of uncertainty. No assessed skills are listed.','Obiectiv de studiu: compararea toleranței din desen cu o indicație ipotetică și explicarea efectului incertitudinii. Nu sunt enumerate competențe evaluate.'],
   courses:['No certificates are published here. The learning plan shows the topics covered by the curriculum.','Nu sunt publicate certificate. Planul de studiu prezintă temele din programă.'],
   contact:['If you received this portfolio with an application, please reply through that channel. No contact details are published here.','Dacă ai primit portofoliul împreună cu o candidatură, te rog să răspunzi prin același canal. Datele de contact nu sunt publicate aici.']
  };
  const plan=id==='courses'||id==='background';
  parent.append(el('p',tr(...notes[id])),link(aboutHref(plan?'journey':'portfolio',lang),plan?tr('Explore the learning plan','Explorează planul de studiu'):tr('See a worked example','Vezi un exemplu rezolvat'),'mep-cta'));
 };
 if(id==='background'){if(!p.profile){empty();return;}parent.append(el('h2',p.profile.displayName),el('p',p.profile.targetRole[lang]));if(p.profile.background)parent.append(el('p',p.profile.background[lang]));}
 if(id==='journey')renderJourney(parent,lang,p);
 if(id==='skills'){if(!p.skills.length&&!p.outcomes.length)empty();for(const x of p.skills)renderEvidence(parent,x,lang,'skill');for(const x of p.outcomes)renderEvidence(parent,x,lang,'outcome');renderEvidenceBoundary(parent,lang);}
 if(id==='courses'){if(!p.credentials.length)empty();for(const x of p.credentials){const a=renderEvidence(parent,x,lang,'credential');a.append(el('p',x.credentialTitle[lang]+' · '+x.issuer+' · '+x.verifiedDate));}}
 if(id==='portfolio'){if(!p.caseStudies.length){
  const a=el('article',undefined,'mep-panel mep-case');
  a.append(el('p',tr('Study example · hypothetical data','Exemplu de studiu · date ipotetice'),'mep-eyebrow'),
   el('h2',tr('Is a reading inside tolerance enough?','Este suficient ca indicația să fie în toleranță?')),
   el('p',tr('Consider a drawing dimension of 50 ± 0.05 mm. The values below illustrate a calculation. No part was made or measured for this example.','Considerăm o cotă de 50 ± 0,05 mm pe desen. Valorile de mai jos ilustrează un calcul. Pentru acest exemplu nu s-a fabricat și nu s-a măsurat nicio piesă.')));
  const grid=el('div',undefined,'mep-grid mep-case-grid');
  const steps=[
   ['Specification','Specificație','Subtract and add 0.05 mm to find the limits of 49.95 mm and 50.05 mm.','Scădem și adunăm 0,05 mm pentru a obține limitele de 49,95 mm și 50,05 mm.'],
   ['Reading','Indicație','50.04 mm is inside the limits, just 0.01 mm below the upper limit.','50,04 mm se află în interval, cu doar 0,01 mm sub limita superioară.'],
   ['Uncertainty','Incertitudine','With an assumed expanded uncertainty U of 0.02 mm, the interval extends from 50.02 mm to 50.06 mm.','Pentru o incertitudine extinsă U presupusă de 0,02 mm, intervalul este de la 50,02 mm la 50,06 mm.']
  ];
  for(const [i,[en,ro,body,corp]] of steps.entries()){
   const cell=el('section',undefined,'mep-panel');
   cell.append(el('span','0'+(i+1),'mep-eyebrow'),el('h3',tr(en,ro)),el('p',tr(body,corp)));grid.append(cell);
  }
  const actions=el('div',undefined,'mep-actions');
  actions.append(link(internal('library',lang)+'&record=metrology',tr('Check the calculation','Verifică rezultatul'),'mep-cta primary'),
   link(trainingHref(lang,'STAGE-01','metrology','metrology-03')+'#theory',tr('Read the lesson','Citește lecția'),'mep-cta'),
   link(internal('library',lang)+'&record=documentation#DOC-ilac-g8',tr('Decision rules · ILAC G8','Reguli de decizie · ILAC G8'),'mep-cta'));
  a.append(grid,el('h3',tr('Inspection decision','Decizia de control')),el('p',tr('The interval crosses the upper limit by 0.01 mm. A statement of conformity requires an agreed decision rule. This example makes no acceptance or rejection decision.','Intervalul depășește limita superioară cu 0,01 mm. O declarație de conformitate necesită o regulă de decizie convenită. Exemplul nu stabilește acceptarea sau respingerea piesei.')),actions);
  parent.append(a);
 }
 for(const x of p.caseStudies){const a=renderEvidence(parent,x,lang,'case');for(const [key,en,ro] of [['problem','Technical problem','Problema tehnică'],['analysis','Engineering analysis','Analiza inginerească'],['strategy','Manufacturing strategy','Strategia de fabricație'],['calculationsAndVisuals','Calculations & visual evidence','Calcule și dovezi vizuale'],['verification','Verification','Verificare']])a.append(el('h4',tr(en,ro)),el('p',x[key][lang]));for(const id of x.references){const r=p.references.find(v=>v.id===id);if(r?.url){const b=link(r.url,r.title[lang]);b.target='_blank';b.rel='noopener noreferrer';a.append(b);}}}}
 if(id==='contact'){if(!p.profile?.publicContactLinks?.length)empty();for(const x of p.profile?.publicContactLinks??[]){const a=link(x.url,x.label[lang],'mep-cta');a.rel='noopener noreferrer';parent.append(a);}}
}
export async function appendStudyStatus(parent,lessonId,lang,signal){try{const p=await loadProjection(signal);signal?.throwIfAborted();if(!parent.isConnected)return;const v=studyStatus(p,lessonId);const labels={'not-published':['Personal study status not published','Stadiul studiului personal nepublicat'],'not-started':['Documented: not started','Documentat: neînceput'],'in-progress':['Documented: in progress','Documentat: în curs'],'completed':['Published completion record','Finalizare publicată']};parent.append(el('p',labels[v][lang==='ro'?1:0],'mep-muted'));}catch{if(!signal?.aborted&&parent.isConnected)parent.append(el('p',t(lang,'Study status unavailable','Stadiul studiului indisponibil'),'mep-muted'));return 'DEGRADED';}}
