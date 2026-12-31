import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
test('Distinct public page titles, language context and inspection entry point',async({page})=>{
 for(const lang of ['en','ro']){
  await page.setViewportSize({width:lang==='en'?1366:360,height:820});
  await open(page,'home',lang);
  await expect(page.locator('header nav a[aria-current=page]')).toHaveCount(1);
  await page.click('.home-hero .primary');
  await expect(page.locator('.mep-case')).toBeVisible();
  await expect(page.locator('main')).toHaveAttribute('data-state','READY');
  const title=await page.title();
  expect(title).toContain(await page.locator('main h1').innerText());
  await expect(page.locator('header nav a[aria-current=location]')).toBeVisible();
  await open(page,'about&record=contact',lang);
  expect(await page.title()).not.toEqual(title);
  await open(page,'library&record=tables',lang);
  expect(await page.title()).toContain(await page.locator('#library-title').innerText());
  for(const code of ['en','ro'])await expect(page.locator('#table-instruments td span[lang='+code+']')).toHaveCount(4);
  await expect(page.locator('#tables-results td a[aria-label]')).toHaveCount(28);
  const frame=page.locator('#table-units .table-scroll'),hint=page.locator('#table-units-hint');
  await page.setViewportSize({width:320,height:640});
  await expect(hint).toBeVisible();
  await expect(frame).toHaveAttribute('aria-describedby','table-units-hint');
  await page.setViewportSize({width:1366,height:820});
  await expect(hint).toBeHidden();
  await expect(frame).not.toHaveAttribute('aria-describedby','table-units-hint');
  await page.fill('#tables-query','absent-xyz-98765');
  await expect(page.locator('#technical-tables [role=status]')).toHaveText(lang==='ro'?'Rânduri găsite: 0':'Matching rows: 0');
  const titles=new Set();
  for(const module of ['safety','anatomy']){
   await open(page,'training&module='+module+'&lesson='+module+'-intro',lang);
   const tab=await page.title();
   expect(tab).toContain(await page.locator('main h1').innerText());
   expect(tab).toContain(await page.locator('.mep-breadcrumbs a').nth(-2).innerText());
   titles.add(tab);
   await healthy(page);
  }
  expect(titles.size).toBe(2);
 }
});
test('Outcome headings and lists require real lesson objectives',async({page})=>{
 for(const lang of ['en','ro']){
  for(const [module,id,hasObjectives] of [['drawings','drawings-03',false],['intro','intro-03',true]]){
   await open(page,'training&module='+module+'&lesson='+id+'#learning-outcomes',lang);
   const panel=page.locator('#lesson-section-panel[data-state=READY]');
   await expect(panel).toBeVisible();
   await expect(panel.locator('ul:empty')).toHaveCount(0);
   const heading=panel.getByRole('heading',{name:lang==='ro'?'Obiectivele lecției (nu realizări personale)':'Lesson objectives (not achievements)',exact:true});
   await expect(heading).toHaveCount(hasObjectives?1:0);
   if(hasObjectives)await expect(heading.locator('xpath=following-sibling::ul[1]/li').first()).toBeVisible();
   await expect(panel.getByRole('heading',{name:lang==='ro'?'Categorii de dovezi':'Evidence categories'})).toBeVisible();
   await healthy(page);
  }
 }
});
test('Portfolio evidence, inspection example and engineering feedback',async({page})=>{
 for(const lang of ['en','ro']){
  const ro=lang==='ro';
  await page.setViewportSize({width:ro?360:1366,height:850});
  await open(page,'about&record=portfolio',lang);
  const sample=page.locator('.mep-case');
  await expect(sample).toContainText(ro?'50,06 mm':'50.06 mm');
  await expect(sample).toContainText(ro?'date ipotetice':'hypothetical data');
  const links=await sample.locator('a').evaluateAll(as=>as.map(a=>a.href));
  expect(links).toHaveLength(3);
  for(const [i,selector] of ['#tolerance-calculator output','#lesson-section-panel[data-state=READY]','#DOC-ilac-g8[open]'].entries()){
   await page.goto(links[i]);
   await expect(page.locator(selector)).toBeVisible();
   if(!i)await expect(page.locator(selector)).toContainText(ro?'intersectează limita':'overlaps limit');
   if(i===1)expect(page.url()).toContain('lesson=metrology-03');
   await healthy(page);
  }
  await open(page,'library&record=controls',lang);
  const controls=page.locator('#control-systems-reference');
  const link=await controls.locator(':scope > a').boundingBox();
  const label=await controls.locator('label').first().boundingBox();
  expect(label.y).toBeGreaterThan(link.y+link.height);
  await open(page,'library&record=formulas',lang);
  await page.fill('#diameter-r','-2');
  await expect(page.locator('#diameter output')).toHaveText(ro?'Introdu numere pozitive.':'Enter positive numbers.');
  await page.fill('#milling-feed-z','1.5');
  await expect(page.locator('#milling-feed output')).toContainText(ro?'întreg':'integer');
  await page.fill('#radial-change-D2','41.8');
  await expect(page.locator('#radial-change output')).toHaveText(ro?'-6,1 mm · Modul: 6,1 mm':'-6.1 mm · Magnitude: 6.1 mm');
  await healthy(page);
 }
 // Fixture-only source approval. The shipped source allowlist stays empty.
 await page.route('**/portfolio/projection.mjs',async route=>{
  const response=await route.fetch();
  const body=(await response.text()).replace('approvedSourceIds=Object.freeze([])',"approvedSourceIds=Object.freeze(['qa'])");
  await route.fulfill({response,body});
 });
 await page.route('**/portfolio/projection.json',async route=>{
  const response=await route.fetch(),json=await response.json(),label={en:'Fixture',ro:'Probă'};
  json.skills=['theoretical-study','conceptual-exercise','conceptual-simulation','supervised-practical-training','verified-certification'].map(evidenceType=>({
   id:evidenceType,title:label,scope:label,limitations:label,statement:label,evidenceType,publicSourceIds:['qa']
  }));
  await route.fulfill({json});
 });
 for(const lang of ['ro','en']){
  await open(page,'about&record=skills',lang);
  const labels=page.locator('.mep-evidence-label');
  await expect(labels).toHaveCount(5);
  await expect(labels.first()).toHaveText(lang==='ro'?'Studiu teoretic':'Theoretical study');
  await expect(labels.last()).toHaveText(lang==='ro'?'Certificare verificată':'Verified certification');
  await healthy(page);
 }
});
const lesson='training&stage=STAGE-01&module=intro&lesson=intro-intro';
async function open(page,path,lang,state='READY'){
 await page.goto('/index.html?lang='+lang+'&view='+path);
 await expect(page.locator('main')).toHaveAttribute('data-state',state);
 await expect(page.locator('main h1')).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
}
test.beforeEach(async({page})=>{
 await page.addInitScript(()=>{
  window.metrics={violations:[],calls:[],errors:[]};
  const original=window.fetch;
  window.fetch=(url,opts)=>{metrics.calls.push(String(url));return original(url,opts)};
  window.addEventListener('securitypolicyviolation',e=>metrics.violations.push(e.violatedDirective));
  window.addEventListener('unhandledrejection',e=>metrics.errors.push(String(e.reason)));
  window.addEventListener('error',e=>metrics.errors.push(e.message));
 });
});
async function healthy(page){
 const x=await page.evaluate(()=>[metrics.errors,metrics.violations,localStorage.length,sessionStorage.length]);
 expect(x).toEqual([[],[],0,0]);
}
for(const lang of ['en','ro']){
 test('A01/05/08/10/11 Search, Related, responsive focus '+lang,async({page})=>{
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:width===390?485:860});
   await open(page,lesson,lang);
   const search=page.locator('#global-search');
   await page.locator('details.related-knowledge summary').click();
   await search.click();
   const input=page.locator('dialog input');await expect(input).toBeFocused();
   await input.fill(lang==='en'?'spindle':'arbore principal');
   await expect(page.locator('#search-results a[href*="TERM-001"]').first()).toBeAttached();
   await page.keyboard.press('Escape');await expect(search).toBeFocused();
   await expect(page.locator('.related-knowledge li').first()).toBeAttached();
   const counts=await page.evaluate(()=>({calls:metrics.calls.length,unique:new Set(metrics.calls).size,
    bytes:performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.json')).reduce((n,r)=>n+r.transferSize,0),elapsed:performance.now()}));
   console.log('KNOWLEDGE',lang,width,JSON.stringify(counts));
   expect(counts.calls).toBe(29);expect(counts.unique).toBe(29);
   await healthy(page);
  }
 });
 test('A08/09/12 labels, links, diagrams, source qualifications and local tables '+lang,async({page})=>{
  await page.setViewportSize({width:320,height:540});
  await open(page,'library&record=gm-code',lang);
  await expect(page.locator('#code-reference details')).toHaveCount(50);
  await expect(page.locator('#code-reference details p[lang]').first()).toContainText(lang==='ro'?'Nevalidat pentru execuție':'Not execution validated');
  await open(page,'library&record=glossary#TERM-001',lang);
  await expect(page.locator('#TERM-001[open]')).toHaveCount(1);
  await expect(page.locator('#technical-glossary details p[lang="'+(lang==='en'?'ro':'en')+'"]')).toHaveCount(408);
  await page.fill('#glossary-query','xyznoresults');await page.evaluate(()=>location.hash='TERM-002');
  await expect(page.locator('#TERM-002[open]')).toHaveCount(1);
  await open(page,'library&record=drawings',lang);
  const projection=await page.evaluate(async lang=>{
   const {projectVisual}=await import('/assets/v7-training/visuals.mjs');
   const {loadJSON}=await import('/assets/shared/json-loader.mjs');
   const lessons=await loadJSON(new URL('/assets/v7-training/content/drawings.json',location));
   const expected=Object.values(lessons).flatMap(x=>x.visuals).map(x=>projectVisual(x,lang));
   const figs=[...document.querySelectorAll('#engineering-drawings-results figure')];
   return [figs.length,expected.every((v,i)=>{
    const img=figs[i].querySelector('img');return img.alt===v.title&&figs[i].querySelector('figcaption').textContent===v.caption&&decodeURIComponent(img.src.split(',').slice(1).join(','))===v.svg;
   })];
  },lang);
  expect(projection).toEqual([2,true]);await healthy(page);
  await open(page,'library&record=tables',lang);
  const area=page.locator('.table-scroll').first();
  await expect(area).toHaveAttribute('tabindex','0');
  await expect(area.locator('th[scope=col]')).toHaveCount(3);
  await area.focus();await page.keyboard.press('ArrowRight');
  await expect.poll(()=>area.evaluate(x=>x.scrollLeft)).toBeGreaterThan(0);
  await healthy(page);
 });
 test('A10 CP01 geometry and complete curriculum '+lang,async({page})=>{
  await open(page,'training',lang);
  const catalog=await page.evaluate(async()=>(await import('/assets/v7-training/catalog.mjs')).default);
  let seen=0;
  for(const mod of catalog.modules){
   await open(page,'training&module='+mod.id,lang);
   const cards=page.locator('.training-grid>.card');
   await expect(cards).toHaveCount(mod.lessons.length);
   for(const width of [390,1440]){
    await page.setViewportSize({width,height:820});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const dims=await cards.evaluateAll(nodes=>nodes.map(a=>{
     const p=a.querySelector('p.mep-muted');
     return [new URL(a.href).searchParams.get('lesson'),a.clientWidth,a.clientHeight,p?.clientWidth,p?.scrollWidth,a.scrollWidth];
    }));
    console.log('CARDS',lang,width,JSON.stringify(dims));
    expect(dims.map(d=>d[0])).toEqual(mod.lessons.map(l=>l.id));
    for(const [id,w,h,p,scroll,outer] of dims){
     expect(p,id).toBeGreaterThan(70);expect(scroll,id).toBeLessThanOrEqual(p+1);expect(outer,id).toBeLessThanOrEqual(w+1);
    }
   }
   seen+=mod.lessons.length;
  }
  expect(seen).toBe(192);
 });
 test('CP08 axe on settled detail routes '+lang,async({page})=>{
  const axe='/__qa_axe.js';
  await page.route('**'+axe,r=>r.fulfill({contentType:'application/javascript',body:readFileSync(require.resolve('axe-core/axe.min.js'))}));
  for(const view of [lesson,'library&record=tables','library&record=drawings','training&module=intro']){
   await open(page,view,lang);
   await page.addScriptTag({url:axe});
   const issues=await page.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
   expect.soft(issues,view).toEqual([]);await healthy(page);
  }
 });
}
test('A06/07/14 missing mandatory source blocks Knowledge and protected anchors',async({page})=>{
 await page.route('**/v7-training/tools.json',r=>r.fulfill({json:{}}));
 await open(page,'library&record=glossary&untrusted=secret#TERM-001','en');
 expect(new URL(page.url()).hash).toBe('');expect(page.url()).not.toContain('secret');
 await page.click('#global-search');
 await expect(page.locator('dialog [role=status]')).toContainText('unavailable');
 await expect(page.locator('#search-results a')).toHaveCount(0);
 await healthy(page);
});
test('A15.18 controlled pagehide and persisted restore, sibling survival',async({page})=>{
 await page.route('**/v7-training/content/intro.json',r=>r.fulfill({status:503}));
 await open(page,lesson,'en','DEGRADED');
 await expect(page.locator('#lesson-section-panel')).toHaveAttribute('data-state','DEGRADED');
 await expect(page.locator('#technical-references')).toBeVisible();
 await page.unroute('**/v7-training/content/intro.json');
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));
 await expect(page.locator('main')).toHaveAttribute('data-state','CANCELLED');
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
 await expect(page.locator('main')).toHaveAttribute('data-state','READY');await healthy(page);
});

test('CP07 one corrupt illustration is isolated from valid siblings',async({page})=>{
 await page.route('**/content/drawings.json',async route=>{
  const data=await (await route.fetch()).json();
  Object.values(data).flatMap(x=>x.visuals)[0].svg='<svg><script>bad()</script></svg>';
  await route.fulfill({json:data});
 });
 await open(page,'library&record=drawings','ro','DEGRADED');
 await expect(page.locator('#engineering-drawings-results img')).toHaveCount(1);
 await expect(page.locator('#engineering-drawings-results')).toContainText('Diagramă indisponibilă');
 await expect(page.locator('#engineering-drawings-reference output')).toHaveCount(3);
 await page.click('#global-search');
 await expect(page.locator('dialog [role=status]')).toContainText('indisponibilă');
 await healthy(page);
});
for(const lang of ['en','ro'])test('CP04/08/09 all collections and profile routes '+lang,async({page})=>{
 await page.setViewportSize({width:390,height:780});
 await open(page,'library',lang);
 const routes=await page.evaluate(async()=>{
  const {libraryCards}=await import('/assets/v7-library/registry.mjs');
  const {aboutCards}=await import('/assets/about-registry.mjs');
  return [...libraryCards.map(x=>'library&record='+x.id),...aboutCards.map(x=>'about&record='+x.id)];
 });
 for(const path of [...routes,'training&stage=STAGE-01','training&module=intro&lesson=intro-02','training&module=intro&lesson=intro-03']){
  await open(page,path,lang);
  const check=await page.evaluate(()=>{
   const ids=[...document.querySelectorAll('[id]')].map(x=>x.id);
   const levels=[...document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)')].map(x=>+x.tagName[1]);
   return {duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),skips:levels.filter((level,i)=>i&&level>levels[i-1]+1)};
  });
  expect.soft(check,path).toEqual({duplicates:[],skips:[]});
  if(path.endsWith('formulas')){
   await page.fill('#diameter-r','8');
   await expect(page.locator('#diameter output')).toContainText('16');
  }
  await healthy(page);
 }
});

test('CP05/06/07 frozen engine boundaries, search categories and direct links',async({page})=>{
 const seen=new Set();
 for(const id of ['intro-intro','intro-02','intro-03']){
  await open(page,'training&module=intro&lesson='+id,'ro');
  const ids=await page.evaluate(async()=>{
   const {loadJSON}=await import('/assets/shared/json-loader.mjs');
   const data=await loadJSON(new URL('/assets/v7-training/tools.json',location));
   const before=JSON.stringify(data);
   const panels=[...document.querySelectorAll('[data-tool-id],[data-simulation-id]')];
   for(const p of panels){
    const control=p.querySelector('select,input,button');
    if(control?.tagName==='SELECT'){control.selectedIndex=1;control.dispatchEvent(new Event('change',{bubbles:true}));}
    else if(control?.tagName==='INPUT'){control.dispatchEvent(new Event('input',{bubbles:true}));}
    else control?.click();
   }
   if(before!==JSON.stringify(data)||!Object.isFrozen(data['intro-03'].simulations))throw Error('Mutation');
   return panels.map(n=>n.dataset.toolId??n.dataset.simulationId);
  });
  for(const id of ids)seen.add(id);
  await healthy(page);
 }
 expect(seen.size).toBe(13);
 await page.click('#global-search');
 const query=page.locator('dialog input'),matches=page.locator('#search-results a');
 for(const [term,target] of [['process planning','intro-04'],['planificarea procesului','intro-04'],['tolerante','table-tolerances'],['G00','HAAS-MILL-G00'],['M03','HAAS-MILL-M03']]){
  await query.fill(term);await expect(matches.first()).toHaveAttribute('href',new RegExp(target));
 }
 await page.selectOption('#search-type','theory');await expect(matches).toHaveCount(0);
 await page.selectOption('#search-type','all');await query.fill('spindle');await expect(matches).toHaveCount(25);
 await query.fill('unlisted_private_sentinel');await expect(matches).toHaveCount(0);
 await query.fill('');await expect(matches).toHaveCount(0);await page.keyboard.press('Escape');
 await open(page,'library&record=drawings#drawings-intro','ro');
 await expect(page.locator('#drawings-intro[open]')).toHaveCount(1);
 await page.fill('#engineering-drawings-query','unknown');
 await page.evaluate(()=>location.hash='drawings-02');
 await expect(page.locator('#drawings-02[open]')).toHaveCount(1);
 await healthy(page);
});
test('CP04/A15 abandon slow search, reopen without stale publication',async({page})=>{
 await open(page,'home','en');
 const pending=Promise.withResolvers();
 await page.route('**/v7-library/glossary.json',route=>pending.resolve(route),{times:1});
 await page.click('#global-search');
 const request=await pending.promise;
 await page.keyboard.press('Escape');
 await expect(page.locator('dialog')).toHaveAttribute('data-state','CANCELLED');
 await page.click('#global-search');
 await page.fill('dialog input','spindle');
 await expect(page.locator('dialog')).toHaveAttribute('data-state','READY');
 await request.fulfill({json:[]});
 await expect(page.locator('#search-results a')).toHaveCount(25);
 await healthy(page);
});
