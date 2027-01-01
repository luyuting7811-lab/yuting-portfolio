'use strict';
const $=id=>document.getElementById(id);
const items=JSON.parse($('data').textContent);
const title=document.title, dialog=$('directory'), home=$('overview');
const buttons=[...document.querySelectorAll('[data-filter]')];
const cards=[...home.querySelectorAll('.piece')], links=[...$('index').querySelectorAll('[data-open]')];
let idx=-1,filter='',timer=0,scrollY0=0,opener=null,frame=null;
if ('scrollRestoration' in history) history.scrollRestoration='manual';

function filterList(category) {
  filter=category;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
  for(const section of home.querySelectorAll('.collection')){
    section.hidden=Boolean(category && section.getAttribute('aria-label')!==category);
  }
  if(idx>=0)go('');
  home.scrollTop=0;
}
buttons.forEach(b=>b.onclick=()=>filterList(b.dataset.filter));
$('top').onclick=()=>home.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
function search(){
  let n=0;
  const parts=$('query').value.toLowerCase().trim().split(/\s+/);
  links.forEach((a,i)=>{
    const x=items[i],pool=Object.values(x).join(' ') + (x.k==='18'?' Etsy 主图 生成 图解 钩织 亲子':'');
    a.hidden=!parts.every(t=>pool.toLowerCase().includes(t));
    if(!a.hidden)n++;
  });
  for (const group of $('index').children) group.hidden=!group.querySelector('a:not([hidden])');
  $('count').textContent=n;$('empty').hidden=n!==0;
  dialog.scrollTop=0;
}
function directory(focus){
  $('query').value='';search();
  if(focus)$('query').setAttribute('autofocus','');else $('query').removeAttribute('autofocus');
  dialog.showModal();
  if(focus)$('query').focus();else $('dismiss').focus();
}
$('find').onclick=()=>directory(true);
$('menu').onclick=()=>directory(false);
$('dismiss').onclick=()=>dialog.close();
$('query').oninput=search;
$('query').onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('index').querySelector('a:not([hidden])')?.click()}
};
$('clear').onclick=()=>{$('query').value='';search();$('query').focus()};
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
function clean(){
  clearTimeout(timer);
  if(frame){ frame.onload=null;frame.remove();frame=null; }
}
function fail(){
  $('progress').hidden=true;
  $('error').hidden=false;
}
function onKey(e){
  if(dialog.open||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'&&idx>=0){e.preventDefault();go('')}
  if(e.key==='/'&&idx===-1){e.preventDefault();directory(true)}
}
function display(i){
  const item=items[i],href=item.slug+'/index.html'+(['13','18'].includes(item.k)?'?v=3':'');
  $('name').textContent=item.n;$('launch').href=$('external').href=href;
  document.title=item.n+' · 卢雨婷';
  const cover=cards[i].cloneNode(true);
  cover.removeAttribute('href');cover.removeAttribute('data-open');cover.setAttribute('aria-hidden','true');
  for(const im of cover.querySelectorAll('img')) im.loading='eager';
  $('poster').replaceChildren(cover);
  $('wait').hidden=false;$('error').hidden=true;$('progress').hidden=false;
  clean();
  const f=document.createElement('iframe');frame=f;
  f.title=item.n+' · '+item.t;f.id='view';f.setAttribute('allow','fullscreen');
  f.style.opacity=0;f.inert=true;
  const ready=()=>{
    if(frame!==f)return;
    try{
      const doc=f.contentDocument;
      if(location.protocol!=='file:'&&(!doc||doc.URL==='about:blank'||!doc.body?.childElementCount||doc.title.includes('404')))return fail();
      doc?.addEventListener('keydown',e=>{
        if(e.key==='Escape'&&!doc.querySelector('dialog[open],[aria-modal=true]:not([hidden])')&&!doc.fullscreenElement&&!document.fullscreenElement)onKey(e);
      });
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(frame!==f)return;
        clearTimeout(timer);f.style.opacity=1;f.inert=false;
        $('wait').hidden=true;$('poster').replaceChildren();
      }));
    }catch{fail()}
  };
  f.onload=ready;f.onerror=()=>{if(f===frame)fail()};f.src=href;
  $('stage').appendChild(f);
  timer=setTimeout(fail,9000);
}
function render(){
  if(dialog.open)dialog.close();
  let hash=location.hash;
  if(['#making-of','#p19'].includes(hash))hash='#p18';
  if(['#sunscreen-study','#p20'].includes(hash))hash='#all';
  if(hash!==location.hash)history.replaceState(null,'',hash);
  const i=items.findIndex(x=>hash==='#p'+x.k||hash==='#'+x.slug);
  if(i===idx)return;
  if(idx===-1){scrollY0=home.scrollTop;opener=document.activeElement;}
  idx=i;
  for(const a of links) {
    if(items[i]?.k===a.dataset.open)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  document.body.classList.toggle('showing',i>=0);
  home.inert=i>=0;
  $('viewer').hidden=i===-1;
  if(i===-1){
    home.scrollTop=scrollY0;document.title=title;
    if(opener?.isConnected&&opener!==document.body&&!home.inert)opener.focus({preventScroll:true});
    clean();$('poster').replaceChildren();return;
  }
  display(i);
  if(!document.activeElement.closest('#tools'))$('home').focus({preventScroll:true});
}
function go(k){
  const hash=k?'#p'+k:'#all';
  if(location.hash!==hash)history.pushState(null,'',hash);
  render();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-open],a.identity');
  if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
  e.preventDefault();
  if(a.dataset.open)go(a.dataset.open);
  else if(idx>=0)go('');else filterList('');
});
$('home').onclick=()=>go('');
$('retry').onclick=()=>display(idx);
function step(d){
  let list=items.filter(x=>!filter||x.c===filter);
  if(!list.includes(items[idx])||list.length<2)list=items;
  go(list[(list.indexOf(items[idx])+d+list.length)%list.length].k);
}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
addEventListener('keydown',onKey);addEventListener('hashchange',render);addEventListener('popstate',render);render();
