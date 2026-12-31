export function topicAnchor(index){if(!Number.isSafeInteger(index)||index<0)throw Error('Invalid topic index');return 'theory-topic-'+index;}
export function isTopicAnchor(hash){return /^#theory-topic-(?:0|[1-9][0-9]{0,2}|[a-z][a-z0-9-]{0,100})$/.test(hash);}

// Explicit metadata, independent of array position.
export function stableTopic(section,lessonId){
 const id=section?.id,alias=section?.legacyAnchor;
 if(typeof id!=='string'||!id.startsWith('theory-topic-'+lessonId+'-')||!/^theory-topic-[a-z0-9-]{1,100}$/.test(id)||typeof alias!=='string'||!/^theory-topic-(0|[1-9][0-9]{0,2})$/.test(alias))throw Error('Invalid topic identity');
 return {id,alias};
}

// Legacy pages cannot fetch. Resolve only catalogued topics of this lesson.
const topicIds = {
 "intro-intro": [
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
 "intro-02": [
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
 "intro-03": [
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
 ]
};
export function topicTarget(lesson,anchor){
 const ids=Object.hasOwn(topicIds,lesson)?topicIds[lesson]:[];
 return ids.find((id,i)=>id===anchor||topicAnchor(i)===anchor)??null;
}
