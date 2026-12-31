export function columns(count,width,{min=220,gap=16,max=4}={}){
 if(!Number.isSafeInteger(count)||count<0||!Number.isFinite(width)||width<0||!Number.isFinite(min)||min<=0||!Number.isFinite(gap)||gap<0||!Number.isSafeInteger(max)||max<1)throw Error('Invalid grid input');
 if(!count)return 1;
 const capacity=Math.min(count,max,Math.max(1,Math.floor((width+gap)/(min+gap))));
 for(let n=capacity;n>=1;n--)if(count%n===0)return n;
}
export function attachGrid(el,options={}){
 const update=()=>{const count=Array.from(el.children).filter(x=>!x.hidden).length;const next=String(columns(count,el.clientWidth,options));if(el.style.getPropertyValue('--columns')!==next)el.style.setProperty('--columns',next);};
 let frame;
 const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);};
 const resize=new ResizeObserver(schedule),mutation=new MutationObserver(schedule);
 resize.observe(el);mutation.observe(el,{childList:true,attributes:true,subtree:true,attributeFilter:['hidden']});update();
 return ()=>{cancelAnimationFrame(frame);resize.disconnect();mutation.disconnect();};
}
