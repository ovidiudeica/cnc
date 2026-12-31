import {publicRouteIds} from '../legacy-routes.mjs';
import {topicTarget} from '../v7-training/anchors.mjs';
import catalog from '../v7-training/catalog.mjs';
import {projectVisual} from '../v7-training/visuals.mjs';
import {resolveDocumentReference} from '../v7-library/document-identities.mjs';

// Independently reviewed identities. Sparse lessons outside these maps are intentional.
const lessonDetails = {
 "coordinates-02": [
  0,
  0,
  [],
  [
   "VIS-coordinates-02-positions"
  ]
 ],
 "coordinates-04": [
  0,
  0,
  [],
  [
   "VIS-coordinates-04-cartesian"
  ]
 ],
 "coordinates-08": [
  0,
  0,
  [],
  [
   "VIS-coordinates-08-geometry"
  ]
 ],
 "drawings-02": [
  0,
  0,
  [],
  [
   "VIS-drawings-02-orthographic"
  ]
 ],
 "drawings-03": [
  0,
  0,
  [],
  [
   "VIS-drawings-03-tolerance"
  ]
 ],
 "intro-intro": [
  3,
  2,
  [
   "theory-topic-intro-intro-input-transformation-output",
   "theory-topic-intro-intro-accuracy-precision-repeatability",
   "theory-topic-intro-intro-definition-objectives",
   "theory-topic-intro-intro-conventional-versus-cnc",
   "theory-topic-intro-intro-manufacturing-principle",
   "theory-topic-intro-intro-milling-turning",
   "theory-topic-intro-intro-professional-roles",
   "theory-topic-intro-intro-transferable-industrial-experience",
   "theory-topic-intro-intro-machine-control-feedback",
   "theory-topic-intro-intro-operator-boundaries"
  ],
  [
   "VIS-intro-intro-machine-types",
   "VIS-intro-intro-control-chain"
  ]
 ],
 "intro-02": [
  4,
  2,
  [
   "theory-topic-intro-02-information-flow-quality-gates",
   "theory-topic-intro-02-tolerance-calculation",
   "theory-topic-intro-02-manufacturing-workflow",
   "theory-topic-intro-02-planning-preparation",
   "theory-topic-intro-02-production-inspection",
   "theory-topic-intro-02-flange-example",
   "theory-topic-intro-02-cad-cam-cnc",
   "theory-topic-intro-02-production-documentation",
   "theory-topic-intro-02-nonconformity-traceability",
   "theory-topic-intro-02-quality-gates-disposition",
   "theory-topic-intro-02-revision-batch-control"
  ],
  [
   "VIS-intro-02-digital-chain",
   "VIS-intro-02-dimensional-limits"
  ]
 ],
 "intro-03": [
  3,
  4,
  [
   "theory-topic-intro-03-spindle-before-axes",
   "theory-topic-intro-03-turning-surface-motion",
   "theory-topic-intro-03-radius-versus-diameter",
   "theory-topic-intro-03-machine-types",
   "theory-topic-intro-03-cartesian-coordinates",
   "theory-topic-intro-03-rotary-axes",
   "theory-topic-intro-03-three-four-five-axes",
   "theory-topic-intro-03-turning-coordinates",
   "theory-topic-intro-03-machine-work-coordinates",
   "theory-topic-intro-03-remedial-axes-selection",
   "theory-topic-intro-03-remedial-intensive-practice",
   "theory-topic-intro-03-remedial-hmc",
   "theory-topic-intro-03-remedial-linear-rotary-turning",
   "theory-topic-intro-03-final-remedial-review"
  ],
  [
   "VIS-intro-03-machine-types",
   "VIS-intro-03-turning-axes",
   "VIS-intro-03-origins"
  ]
 ],
 "intro-06": [
  0,
  0,
  [],
  [
   "VIS-intro-06-digital-chain"
  ]
 ],
 "metrology-07": [
  0,
  0,
  [],
  [
   "VIS-metrology-07-uncertainty"
  ]
 ],
 "tools-05": [
  0,
  0,
  [],
  [
   "VIS-tools-05-overhang"
  ]
 ],
 "workholding-02": [
  0,
  0,
  [],
  [
   "VIS-workholding-02-location"
  ]
 ]
};
const references = {
 "intro-intro": [
  "https://jcgm.bipm.org/vim/en/2.13.html",
  "https://jcgm.bipm.org/vim/en/2.14.html",
  "https://jcgm.bipm.org/vim/en/2.15.html",
  "https://jcgm.bipm.org/vim/en/2.20.html",
  "https://jcgm.bipm.org/vim/en/2.21.html",
  "https://www.sandvik.coromant.com/en-gb/knowledge/milling",
  "https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning",
  "https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---basic-programming.html",
  "https://www.linuxcnc.org/docs/html/gcode/machining-center.html",
  "https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC1305",
  "https://www.hse.gov.uk/work-equipment-machinery/puwer-overview.htm",
  "https://www.hse.gov.uk/work-equipment-machinery/training-competence.htm"
 ],
 "intro-02": [
  "https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC1305",
  "https://www.hse.gov.uk/work-equipment-machinery/puwer-overview.htm",
  "https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---part-setup.html",
  "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-OVERVIEW-MILLING-WORKFLOW.htm",
  "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-POST-PROCESSING-OVERVIEW.htm",
  "https://iaqg.org/standard/9102-first-article-inspection-requirement/",
  "https://ilac.org/publications-and-resources/ilac-guidance-series/"
 ],
 "intro-03": [
  "https://www.polimill.polimi.it/en/digital-machining/l1-001/",
  "https://www.linuxcnc.org/docs/html/gcode/machining-center.html",
  "https://www.linuxcnc.org/docs/stable/html/gcode/g-code.html",
  "https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---basic-programming.html",
  "https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---part-setup.html",
  "https://haascnc.com/service/online-operator-s-manuals/lathe-operator-s-manual/lathe---part-setup.html",
  "https://www.sandvik.coromant.com/en-us/knowledge/general-turning/external-turning",
  "https://www.sandvik.coromant.com/en-gb/knowledge/boring",
  "https://www.autodesk.com/products/fusion-360/blog/3-axis-vs-5-axis-machining/"
 ]
};
const tools = {
 "intro-intro": {
  "id": "intro-intro",
  "interactiveTools": [
   "process-selector"
  ],
  "simulations": [
   "cutting-animation",
   "component-3d"
  ]
 },
 "intro-02": {
  "id": "intro-02",
  "interactiveTools": [
   "tolerance-calculator"
  ],
  "simulations": [
   "workflow-explorer"
  ]
 },
 "intro-03": {
  "id": "intro-03",
  "interactiveTools": [
   "radial-formula-explorer"
  ],
  "simulations": [
   "linear-axes",
   "rotary-axes",
   "remedial-compare",
   "remedial-hmc",
   "remedial-holes",
   "remedial-turn",
   "remedial-diameter"
  ]
 }
};
const manuals = ["https://haascnc.com/service/online-operator-s-manuals/mill-operator-s-manual/mill---g-codes.html","https://www.haascnc.com/ro/service/online-operator-s-manuals/mill-operator-s-manual/mill---m-codes.html"];
const programs = new Map([["HAAS-MILL-G00",["Haas Mill",[0]]],["HAAS-MILL-G01",["Haas Mill",[0]]],["HAAS-MILL-G02",["Haas Mill",[0]]],["HAAS-MILL-G03",["Haas Mill",[0]]],["HAAS-MILL-G04",["Haas Mill",[0]]],["HAAS-MILL-G09",["Haas Mill",[0]]],["HAAS-MILL-G10",["Haas Mill",[0]]],["HAAS-MILL-G17",["Haas Mill",[0]]],["HAAS-MILL-G18",["Haas Mill",[0]]],["HAAS-MILL-G19",["Haas Mill",[0]]],["HAAS-MILL-G20",["Haas Mill",[0]]],["HAAS-MILL-G21",["Haas Mill",[0]]],["HAAS-MILL-G28",["Haas Mill",[0]]],["HAAS-MILL-G40",["Haas Mill",[0]]],["HAAS-MILL-G41",["Haas Mill",[0]]],["HAAS-MILL-G42",["Haas Mill",[0]]],["HAAS-MILL-G43",["Haas Mill",[0]]],["HAAS-MILL-G49",["Haas Mill",[0]]],["HAAS-MILL-G53",["Haas Mill",[0]]],["HAAS-MILL-G54",["Haas Mill",[0]]],["HAAS-MILL-G55",["Haas Mill",[0]]],["HAAS-MILL-G56",["Haas Mill",[0]]],["HAAS-MILL-G57",["Haas Mill",[0]]],["HAAS-MILL-G58",["Haas Mill",[0]]],["HAAS-MILL-G59",["Haas Mill",[0]]],["HAAS-MILL-G73",["Haas Mill",[0]]],["HAAS-MILL-G80",["Haas Mill",[0]]],["HAAS-MILL-G81",["Haas Mill",[0]]],["HAAS-MILL-G82",["Haas Mill",[0]]],["HAAS-MILL-G83",["Haas Mill",[0]]],["HAAS-MILL-G84",["Haas Mill",[0]]],["HAAS-MILL-G90",["Haas Mill",[0]]],["HAAS-MILL-G91",["Haas Mill",[0]]],["HAAS-MILL-G94",["Haas Mill",[0]]],["HAAS-MILL-G95",["Haas Mill",[0]]],["HAAS-MILL-G98",["Haas Mill",[0]]],["HAAS-MILL-G99",["Haas Mill",[0]]],["HAAS-MILL-M00",["Haas Mill",[1]]],["HAAS-MILL-M01",["Haas Mill",[1]]],["HAAS-MILL-M02",["Haas Mill",[1]]],["HAAS-MILL-M03",["Haas Mill",[1]]],["HAAS-MILL-M04",["Haas Mill",[1]]],["HAAS-MILL-M05",["Haas Mill",[1]]],["HAAS-MILL-M06",["Haas Mill",[1]]],["HAAS-MILL-M08",["Haas Mill",[1]]],["HAAS-MILL-M09",["Haas Mill",[1]]],["HAAS-MILL-M19",["Haas Mill",[1]]],["HAAS-MILL-M30",["Haas Mill",[1]]],["HAAS-MILL-M98",["Haas Mill",[1]]],["HAAS-MILL-M99",["Haas Mill",[1]]]]);

function check(ok) {
  if (!ok) throw new Error('Invalid or incomplete public source');
}
const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const text = x => typeof x === 'string' && x.trim().length > 0;
function pair(x) { check(record(x) && text(x.en) && text(x.ro)); }
function keys(x, expected) {
  check(record(x) && Object.keys(x).length === expected.length && expected.every(k=>Object.hasOwn(x,k)));
}
function sequence(x, expected, visit) {
  check(Array.isArray(x) && x.length === expected.length);
  x.forEach((item,i)=>visit(item,expected[i],i));
}
function link(x,url) {
  check(x.url===url && resolveDocumentReference(url));
  pair(x.title);
}
function resources(x, expected, visit) {
  keys(x,Object.keys(expected));
  for(const [id,value] of Object.entries(x)) visit(value,expected[id],id);
}
function unique(records, size) {
  check(Array.isArray(records) && records.length===size && new Set(records.map(x=>x.id)).size===size);
}
// The shared request rejects any malformed visual. Only the drawings renderer
// may recover individually validated records, never the original invalid object.
const partialDrawings=new WeakMap();
export async function loadDrawings(signal){
  try {
    return {data:await loadJSON(new URL('../v7-training/content/drawings.json',import.meta.url),signal),degraded:false};
  } catch(error){
    if(!partialDrawings.has(error)) throw error;
    return {data:partialDrawings.get(error),degraded:true};
  }
}
function moduleSource(module, data) {
  const rows={};
  let badVisual=false;
  keys(data,module.lessons.map(l=>l.id));
  for(const [key,x] of Object.entries(data)){
    const [objectives, examples, topics, visuals] = lessonDetails[key] ?? [0,0,[],[]];
    pair(x.body);
    check(Array.isArray(x.objectives) && x.objectives.length===objectives);
    x.objectives.forEach(pair);
    check(Array.isArray(x.examples) && x.examples.length===examples);
    for(const example of x.examples){ pair(example.title); pair(example.body); }
    sequence(x.studySections,topics,(section,id,i)=>{
      check(section.id===id && section.legacyAnchor==='theory-topic-'+i && topicTarget(key,section.legacyAnchor)===id);
      pair(section.title); pair(section.body);
    });
    const images=Array.isArray(x.visuals)?x.visuals:[];
    if(!Array.isArray(x.visuals)||images.length!==visuals.length)badVisual=true;
    const checked=visuals.map((id,i)=>{
      try{
        const visual=images[i];
        check(visual.id===id);
        projectVisual(visual,'en');
        projectVisual(visual,'ro');
        return visual;
      }catch{badVisual=true;return null;}
    });
    if(!visuals.length && x.visuals!=null && (!Array.isArray(x.visuals)||images.length))checked.push(null);
    rows[key]={body:x.body,visuals:checked};
  }
  if(badVisual){
    const error=Error('Invalid visual inventory');
    if(module.id==='drawings')partialDrawings.set(error,freezeTree(rows));
    throw error;
  }
}
const validators = new Map();
function allow(path, validate){ validators.set(new URL(path,import.meta.url).href,validate); }
for(const module of catalog.modules) allow('../v7-training/content/'+module.id+'.json',x=>moduleSource(module,x));
allow('../v7-training/references.json',x=>resources(x,references,(item,urls)=>sequence(item.references,urls,link)));
allow('../v7-training/tools.json',x=>resources(x,tools,(item,expected,id)=>{
  check(item.id===id);
  for(const name of ['interactiveTools','simulations']) sequence(item[name],expected[name],(a,b)=>check(a===b));
}));
allow('../v7-library/glossary.json',data=>{
  unique(data,204);
  for(const term of data) {
    check(publicRouteIds.terms.includes(term.id));
    pair(term.title); pair(term.definition); pair(term.category);
  }
});
allow('../v7-library/programs.json',data=>{
  unique(data,programs.size);
  for(const p of data) {
    const [control,links]=programs.get(p.id)??[];
    check(publicRouteIds.codes.includes(p.id) && control && control===p.control && text(p.sourceReview.scope) && /^\d{4}-\d\d-\d\d$/.test(p.sourceReview.date));
    pair(p.title); pair(p.mode); pair(p.body);
    sequence(p.links,links,(item,i)=>link(item,manuals[i]));
  }
});

export function freezeTree(value) {
  if(value && typeof value==='object'){
    for(const child of Object.values(value)) freezeTree(child);
    Object.freeze(value);
  }
  return value;
}

// A generation owns the transport. Its consumers own only subscriptions.
export function sharedRequest(read, milliseconds, keepAlive=false) {
  let current;
  function start(){
    const controller=new AbortController();
    const job={controller, leases:new Set(), ready:false};
    current=job;
    const until=performance.now()+milliseconds;
    const timeout=()=>stop(job,new DOMException('Deadline exceeded','TimeoutError'));
    job.timer=setTimeout(timeout,milliseconds);
    Promise.resolve().then(()=>{
      controller.signal.throwIfAborted();
      return read(controller.signal);
    }).then(value=>{
      if(job!==current) return;
      if(performance.now()>=until) return timeout();
      clearTimeout(job.timer);
      job.ready=true;
      job.value=value;
      for(const lease of job.leases) lease.finish(true,value);
    },error=>stop(job,error));
    return job;
  }
  function stop(job,error){
    if(job!==current || job.ready) return;
    current=undefined;
    clearTimeout(job.timer);
    job.controller.abort(error);
    for(const lease of job.leases) lease.finish(false,error);
  }
  return signal=>new Promise((resolve,reject)=>{
    signal?.throwIfAborted();
    const job=current??start();
    if(job.ready) return resolve(job.value);
    const lease={finish(ok,result){
      if(!job.leases.delete(lease)) return;
      signal?.removeEventListener('abort',cancel);
      (ok?resolve:reject)(result);
    }};
    function cancel(){
      lease.finish(false,signal.reason);
      if(!job.leases.size && !keepAlive) stop(job,signal.reason);
    }
    job.leases.add(lease);
    signal?.addEventListener('abort',cancel,{once:true});
  });
}

const requests=new Map();
export async function loadJSON(url, signal){
  const href=new URL(url,import.meta.url).href;
  const validate=validators.get(href);
  if(!validate) throw Error('Unauthorized JSON URL');
  if(!requests.has(href)) requests.set(href,sharedRequest(async requestSignal=>{
    const response=await fetch(href,{signal:requestSignal,redirect:'error',mode:'same-origin'});
    if(!response.ok || response.redirected || (response.url && response.url!==href)) throw Error('Source unavailable');
    const data=await response.json();
    requestSignal.throwIfAborted();
    validate(data);
    return freezeTree(data);
  },10000));
  return requests.get(href)(signal);
}
