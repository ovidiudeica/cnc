// New bilingual projection from record contract. Text-node substitution only;
// all geometry remains in the data and is unchanged by language selection.
const entity = Object.freeze({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"});
function decodeText(s){return s.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi,(_,key)=>key[0]==='#'?String.fromCodePoint(key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1))):entity[key]);}
function encodeText(s){return s.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));}
function translation(pair){if(!pair||typeof pair.en!=='string'||typeof pair.ro!=='string'||!pair.en.trim()||!pair.ro.trim())throw new Error('Incomplete bilingual text');return pair;}
export function projectVisual(record,lang){
 if(!['en','ro'].includes(lang)||!record||typeof record.id!=='string'||!/^VIS-[a-z0-9]+(?:-[a-z0-9]+)+$/.test(record.id))throw new Error('Invalid visual identity or language');
 const title=translation(record.title)[lang],caption=translation(record.caption)[lang];
 if(typeof record.svg!=='string'||!record.labels||Array.isArray(record.labels)||typeof record.labels!=='object')throw new Error('Incomplete visual');
 if(!/^\s*<svg\b[\s\S]*<\/svg>\s*$/.test(record.svg)||/<(?:script|foreignObject|image|use|style|a)\b|\bon\w+\s*=|(?:href|src)\s*=|<!|<\?/i.test(record.svg))throw new Error('Unsupported SVG content');
 const entries=Object.entries(record.labels),seen=new Set();if(entries.length===0)throw new Error('Empty visual label inventory');for(const [,pair] of entries){if(!pair||Object.keys(pair).sort().join(',')!=='en,ro')throw new Error('Invalid visual label pair');translation(pair);}
 const svg=record.svg.replace(/(<text\b[^>]*>)([^<]*)(<\/text>)/g,(_,start,body,end)=>{
  const key=decodeText(body);if(!Object.hasOwn(record.labels,key))throw new Error('Missing visual label');seen.add(key);return start+encodeText(record.labels[key][lang])+end;
 });
 if(seen.size!==entries.length||[...record.svg.matchAll(/<text\b/g)].length!==[...record.svg.matchAll(/<text\b[^>]*>[^<]*<\/text>/g)].length)throw new Error('Visual label mismatch');
 return {id:record.id,title,caption,svg};
}
