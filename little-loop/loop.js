'use strict';
const el=id=>document.getElementById(id);
const {notes,books,sets,craft,banners}=JSON.parse(el('payload').textContent);
const originImages='../assets/little-loop/', modal=el('large');
let angle=5, photos=[], photo=0, book=false;
function choose(i){
  angle=i;
  const [name,title,desc]=notes[i];
  el('question').textContent=title;
  el('answer').textContent=desc;
  el('day').src=originImages+'set-0-0-'+i+'.webp';
  el('night').src=originImages+'set-0-1-'+i+'.webp';
  document.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.angle)===i));
}
function draw(i){
  photo=(i+photos.length)%photos.length;
  const [src,title]=photos[photo];
  el('scene').src=src;el('scene').alt=title;
  el('lighttitle').textContent=title;
  el('position').textContent=(photo+1)+' / '+photos.length;
  el('space').classList.toggle('book',book);el('page').hidden=!book;
  if(book){
    const [cn,en,pages,desc,...toc]=books[photo];
    el('lighttitle').textContent=cn+'　·　英文 PDF '+pages+' 页';
    el('page').querySelector('h2').textContent=en;
    el('note').textContent=desc;
    el('page').querySelector('ul').replaceChildren(...toc.map(txt=>{const li=document.createElement('li');li.textContent=txt;return li}));
    el('pdf').href=originImages+'preview-'+(photo+1)+'.pdf';
  }
  modal.scrollTop=0;
}
function show(items,i,isBook=false){photos=items;book=isBook;draw(i);modal.showModal()}
el('ratio').oninput=e=>{e.target.parentElement.style.setProperty('--clip',e.target.value+'%');e.target.setAttribute('aria-valuetext','自然光占 '+e.target.value+'%')};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.to){
   const section=el(d.to);
   section.scrollIntoView({block:'start'});
   section.setAttribute('tabindex','-1');section.focus({preventScroll:true});
 }
 if(d.angle)choose(Number(d.angle));
 if(d.book)show(books.map(([cn],i)=>[originImages+'set-1-1-'+i+'.webp',cn]),Number(d.book),true);
 if(d.group){const [name,list]=sets[d.group];show(list.map(([src],i)=>[src,name+' · '+(i+1)]),0)}
 if(d.craft)show(craft.map(([src],i)=>[src,['起针','零件平铺','组装'][i]]),Number(d.craft));
 if(d.banner)show(banners.map(([src],i)=>[src,'店铺横幅 '+(i+1)]),Number(d.banner));
});
el('enlarge').onclick=()=>show([[el('day').src,'自然光 · '+notes[angle][0]],[el('night').src,'火山场景 · '+notes[angle][0]]],0);
el('before').onclick=()=>draw(photo-1);el('after').onclick=()=>draw(photo+1);
el('exit').onclick=()=>modal.close();
modal.addEventListener('keydown',e=>{if(e.key==='ArrowRight')draw(photo+1);if(e.key==='ArrowLeft')draw(photo-1)});
modal.onclick=e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
choose(5);
