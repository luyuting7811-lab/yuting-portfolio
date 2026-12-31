'use strict';
const $=id=>document.getElementById(id);
const items=JSON.parse($('data').textContent);
const buttons=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('.piece')];
const compact=matchMedia('(max-width:1020px)');
let idx=-1,filter='',lastY=0;
function filterList(){
 const q=$('query').value.toLowerCase().trim().split(/\s+/);
 $('grid').classList.toggle('filtered',Boolean(filter||$('query').value.trim()));
 let count=0;
 cards.forEach((card,i)=>{
   const x=items[i];
   const visible=(!filter||x.c===filter)&&q.every(t=>Object.values(x).join(' ').toLowerCase().includes(t));
   card.hidden=!visible;
   if(visible) count++;
 });
 $('count').textContent=count;$('empty').hidden=count!==0;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
}
buttons.forEach(b=>b.onclick=()=>{filter=b.dataset.filter;filterList()});
$('query').oninput=filterList;
$('clear').onclick=()=>{filter='';$('query').value='';filterList()};
function drawer(open){
 document.body.classList.toggle('open',open&&compact.matches);
 document.body.classList.toggle('closed',!open&&!compact.matches);
 $('backdrop').hidden=!compact.matches||!open;
 $('menu').setAttribute('aria-expanded',String(open));
 if(open)document.querySelector('nav [aria-current]')?.scrollIntoView({block:'nearest'});
}
function render(){
 const i=items.findIndex(x=>location.hash==='#p'+x.k||location.hash==='#'+x.slug);
 const item=items[i],v=$('view');
 if(idx===-1&&item)lastY=$('overview').scrollTop;
 idx=i;
 document.body.classList.toggle('showing',!!item);
 $('overview').hidden=!!item;$('viewer').hidden=!item;
 for(const a of document.querySelectorAll('nav a')){
  if(item&&item.k===a.dataset.open)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 if(!item){
  drawer(!compact.matches);v.removeAttribute('src');$('overview').scrollTop=lastY;
  document.title='卢雨婷 · UI / UX 作品集';return;
 }
 if(compact.matches)drawer(false);
 document.title=item.n+' · 卢雨婷';$('name').textContent=item.n;
 const href=item.slug+'/index.html';v.title=item.n+' · '+item.t;
 if(v.getAttribute('src')!==href)v.src=href;
 $('launch').href=href;
 document.querySelector('nav [aria-current]')?.scrollIntoView({block:'nearest'});
}
function go(k){
 if(location.hash==='#p'+k)return render();
 location.hash=k?'p'+k:'all';
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-open]');
 if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();go(a.dataset.open);
});
$('menu').onclick=()=>drawer($('menu').getAttribute('aria-expanded')!=='true');
$('backdrop').onclick=()=>drawer(false);
$('home').onclick=()=>go('');
$('prev').onclick=()=>go(items[(idx+items.length-1)%items.length].k);
$('next').onclick=()=>go(items[(idx+1)%items.length].k);
window.onhashchange=render;compact.onchange=()=>drawer(!compact.matches);
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(document.body.classList.contains('open'))drawer(false);else if(idx>=0)go('')}
 if(idx<0&&e.key==='/'&&document.activeElement!==$('query')){e.preventDefault();$('query').focus()}
});
drawer(!compact.matches);render();
