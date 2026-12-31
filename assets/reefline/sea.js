(() => {
const layer=document.querySelector('#opening .motion-surface');
if(!layer)return;
const water=layer.closest('.water'), targets=[...layer.querySelectorAll('.hot')];
const artwork=layer.querySelector('img');
// Contours on the original 1024 by 576 composition. Keep the same underlying photograph at every zoom level.
const outlines=[
 [375,86,166,196,'M379 132 Q371 115 407 99 Q451 79 459 96 L476 129 Q481 130 485 138 L538 241 Q543 254 500 270 Q466 284 460 277 L398 165 L393 159 Z'],
 [572,28,151,230,'M573 56L662 29L665 39L712 205L712 210L721 235Q716 243 668 256L655 230L652 228L579 66Z'],
 [807,57,144,191,'M860 67Q865 54 911 69Q953 78 948 95L897 240Q895 252 848 236Q805 221 809 212Z'],
 [494,245,195,284,'M495 280L603 247L608 258L674 457L673 461L687 492Q692 502 655 516Q611 532 609 522L596 491L592 487L501 294Z'],
 [684,205,127,257,'M748 258L760 215Q762 203 783 210Q808 214 806 224L793 267Q811 280 808 296L769 454Q768 465 725 454Q683 445 686 434L720 283Q724 266 748 258Z'],
 [818,289,103,179,'M876 300Q880 287 903 296Q922 301 919 311L869 462Q866 469 839 460Q817 454 820 445Z']
];
const $=id=>document.getElementById(id),viewer=$('ocean-view'),zone=$('lens'), object=$('drifter');
let which=0,z=1,dx=0,dy=0,moving=null,pointerDist=0,zoom0=1,source=null;
const down=new Map(),limit=(a,b,v)=>Math.min(b,Math.max(a,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function mapSizes(){
 const w=water.clientWidth,h=water.clientHeight;
 if(!w||!h)return;
 const iw=Math.max(w,h*1024/576),ih=iw*576/1024;
 layer.style.cssText='position:absolute;width:'+iw+'px;height:'+ih+'px;left:'+((w-iw)*.70)+'px;top:'+((h-ih)*.5)+'px;inset-inline-end:auto';
}
new ResizeObserver(mapSizes).observe(water);mapSizes();
const op=()=>{const r=zone.getBoundingClientRect();return [r.width,r.height]};
function paint(){
 const [w,h]=op(),[, ,bw,bh]=outlines[which],unit=Math.min(w*.75/bw,h*.92/bh);
 object.style.width=bw*unit+'px';object.style.height=bh*unit+'px';
 const maxX=Math.max(0,(w+bw*unit*z)/2-Math.min(w*.37,bw*unit*.83)),maxY=Math.max(0,(h+bh*unit*z)/2-Math.min(h*.42,bh*unit*.8));
 dx=limit(-maxX,maxX,dx);dy=limit(-maxY,maxY,dy);
 object.style.transform='translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+z+')';
 $('magnify').disabled=z>=2.7;$('shrink').disabled=z<=.75;
 $('recentre').textContent=Math.round(z*100)+'%';
}
function size(v){z=limit(.75,2.7,v);paint()}
function orient(i){
 which=(i+6)%6;
 const [x,y,w,h,path]=outlines[which];
 const p=targets[which];
 $('glass-art').setAttribute('viewBox',[x,y,w,h].join(' '));
 $('bottle-cut').setAttribute('d',path);
 $('selected-product').textContent=p.getAttribute('aria-label');
 $('detail-link').href=p.href;
 $('sequence').textContent='0'+(which+1)+' / 06';
 dx=dy=0;z=1;paint();
 if(!reduced.matches)object.animate([{opacity:.3,filter:'blur(3px)'},{opacity:1,filter:'blur(0px)'}],{duration:230});
}
function reveal(i){
 source=targets[i];viewer.showModal();orient(i);$('exit-view').focus({preventScroll:true});
 if(!reduced.matches){
  const here=source.getBoundingClientRect(),there=object.getBoundingClientRect();
  const x=here.x+here.width/2-there.x-there.width/2,y=here.y+here.height/2-there.y-there.height/2;
  object.animate([{translate:x+'px '+y+'px',scale:String(Math.min(.91,here.height/there.height))},{translate:'0 0',scale:'1'}],{duration:310,easing:'cubic-bezier(.18,.8,.22,1)'});
 }
}
targets.forEach((a,i)=>{
 const [x,y,w,h]=outlines[i];
 Object.assign(a.style,{left:(x+w/2)/10.24+'%',top:(y+h/2)/5.76+'%',width:w/10.24+'%',height:h/5.76+'%'});
 a.setAttribute('aria-haspopup','dialog');a.draggable=false;
 a.addEventListener('click',ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();ev.stopImmediatePropagation();reveal(i)},true)
});
$('exit-view').onclick=()=>viewer.close();
$('prev-bottle').onclick=()=>orient(which-1);$('next-bottle').onclick=()=>orient(which+1);
$('recentre').onclick=()=>{dx=dy=0;size(1)};
$('magnify').onclick=()=>size(z+.25);$('shrink').onclick=()=>size(z-.25);
object.addEventListener('dblclick',()=>{dx=dy=0;size(z===1?1.65:1)});
zone.addEventListener('wheel',e=>{e.preventDefault();size(z*Math.exp(-e.deltaY*.0012))},{passive:false});
function dist(){const [p,q]=[...down.values()];return Math.hypot(q.x-p.x,q.y-p.y)}
zone.onpointerdown=e=>{
 if(e.button!==0)return;
 zone.setPointerCapture(e.pointerId);down.set(e.pointerId,{x:e.clientX,y:e.clientY});
 moving={x:e.clientX-dx,y:e.clientY-dy};zone.classList.add('held');
 if(down.size===2){pointerDist=Math.max(1,dist());zoom0=z}
};
zone.onpointermove=e=>{
 if(!down.has(e.pointerId))return;
 down.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(down.size>1)size(zoom0*dist()/pointerDist);
 else {dx=e.clientX-moving.x;dy=e.clientY-moving.y;paint()}
};
zone.onpointerup=zone.onpointercancel=zone.onlostpointercapture=e=>{
 down.delete(e.pointerId);if(!down.size)zone.classList.remove('held');
 else{const [pt]=down.values();moving={x:pt.x-dx,y:pt.y-dy}}
};
viewer.addEventListener('close',()=>{down.clear();zone.classList.remove('held');source?.focus({preventScroll:true})});
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')orient(which-1);else if(e.key==='ArrowRight')orient(which+1);
 else if(e.key==='+'||e.key==='=')size(z+.25);else if(e.key==='-')size(z-.25);else if(e.key==='0')$('recentre').click();
});
new ResizeObserver(()=>{if(viewer.open)paint()}).observe(zone);
})();
