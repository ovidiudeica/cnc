// MEP public destinations; historical identifiers resolve to safe compatibility routes.
export const aboutCards=Object.freeze([
 ['background','Professional Background','Experiență profesională',0],['journey','Personal Learning Journey','Parcurs personal de formare',1],['skills','Skills & Learning Outcomes','Competențe și rezultate ale învățării',7],['portfolio','Technical Case Studies','Studii de caz tehnice',4],['courses','Courses & Certificates','Cursuri și certificate',7],['contact','Professional Contact','Contact profesional',0]
].map(([id,en,ro,family])=>Object.freeze({id,en,ro,family})));
export const aboutSections=aboutCards;
const aliases=Object.freeze({dashboard:'journey',progress:'journey',roadmap:'journey',certificates:'courses',assessments:'retired',exercises:'retired',revision:'retired',retention:'retired',journal:'retired'});
export function normalizeAbout(record){return aboutCards.some(c=>c.id===record)||record==='retired'?record:Object.hasOwn(aliases,record)?aliases[record]:null;}
export function aboutHref(record,lang='en'){const id=normalizeAbout(record);if(!id||!['en','ro'].includes(lang))throw Error('Invalid destination');return '?'+new URLSearchParams({view:'about',lang,record:id});}
export function aboutDestination(id){return aboutCards.find(c=>c.id===id)??null;}
export const aboutSectionFor=aboutDestination;
