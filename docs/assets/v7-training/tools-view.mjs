import {loadJSON} from '../shared/json-loader.mjs';
import {renderFormulaExplorer} from '../engines/formula-explorer.mjs';
let engines;
function loadEngines(){return engines??=Promise.all([import('../engines/interactive.js'),import('../engines/simulation.js')]).catch(error=>{engines=undefined;throw error;});}
export async function renderTools(panel,section,lessonId,lang,session=new Map(),signal){
 if(section!=='visual-lab')return;
 const target=document.createElement('div');target.className='legacy-tools';panel.append(target);
 try{const source=await loadJSON(new URL('./tools.json',import.meta.url),signal);const data=source;if(signal?.aborted||!target.isConnected)return;const lesson=data[lessonId];if(!lesson)return;
 await loadEngines();if(signal?.aborted||!target.isConnected)return;
 window.CNCInteractive.render(target,{id:lesson.id,interactiveTools:lesson.interactiveTools.filter(id=>id!=='radial-formula-explorer')},session);
 if(lesson.interactiveTools.includes('radial-formula-explorer'))renderFormulaExplorer(target,lesson,lang,session);
 window.CNCSimulation.render(target,{id:lesson.id,simulations:lesson.simulations});
 for(const part of target.querySelectorAll('[data-tool-id],[data-simulation-id]')){const id=part.dataset.toolId??part.dataset.simulationId;part.id='demo-'+lessonId+'-'+id;part.tabIndex=-1;
  const svg=part.querySelector('svg');if(!svg)continue;const tr=(a,b)=>lang==='ro'?b:a,el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const viewport=el('div');viewport.className='mep-demo-viewport';viewport.id='viewport-'+part.id;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',part.querySelector('h3')?.textContent??svg.getAttribute('aria-label')??tr('Technical illustration','Ilustrație tehnică'));svg.before(viewport);viewport.append(svg);
  const controls=el('div');controls.className='mep-demo-controls';const fit=el('button',tr('Fit','Complet')),readable=el('button',tr('Readable','Lizibil'));for(const b of [fit,readable]){b.type='button';b.setAttribute('aria-controls',viewport.id);}controls.append(fit,readable);viewport.after(controls);
  const refresh=()=>{viewport.tabIndex=viewport.scrollWidth>viewport.clientWidth?0:-1;};const choose=mode=>{viewport.dataset.mode=mode;fit.setAttribute('aria-pressed',String(mode==='fit'));readable.setAttribute('aria-pressed',String(mode==='readable'));if(mode==='fit')viewport.scrollLeft=0;refresh();};fit.onclick=()=>choose('fit');readable.onclick=()=>choose('readable');choose('fit');const observer=new ResizeObserver(refresh);observer.observe(viewport);signal?.addEventListener('abort',()=>observer.disconnect(),{once:true});
 }
 }catch{if(!signal?.aborted&&target.isConnected)target.textContent=lang==='ro'?'Instrumentele interactive nu au putut fi încărcate.':'Interactive tools could not be loaded.';return 'DEGRADED';}
}
