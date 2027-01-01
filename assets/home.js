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
  const compact=t=>t.normalize('NFKC').toLowerCase().replace(/[\s·/×-]/g,'');
  const parts=$('query').value.trim().split(/\s+/).map(compact);
  links.forEach((a,i)=>{
    const x=items[i],pool=Object.values(x).join(' ') + (x.k==='18'?' Etsy 主图 生成 图解 钩织 亲子':'');
    const terms=compact(pool+cards[i].querySelector('.summary').textContent);
    a.hidden=!parts.every(t=>terms.includes(t));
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
$('find').onclick=()=>directory(!matchMedia('(pointer:coarse)').matches);
home.addEventListener('scroll',()=>home.classList.toggle('has-scroll',home.scrollTop>2),{passive:true});
$('dismiss').onclick=()=>dialog.close();
$('query').oninput=search;
$('query').onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&!e.repeat){e.preventDefault();$('index').querySelector('a:not([hidden])')?.click()}
};
$('clear').onclick=()=>{$('query').value='';search();$('query').focus()};
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
const viewer=$('viewer');
let visibleFrame=null;
function dispose(f){
  if(!f)return;
  f.onload=f.onerror=null;
  f.remove();
}
function stopLoading(){
  document.documentElement.classList.remove('direct');
  clearTimeout(timer);
  $('progress').hidden=true;
  $('stage').removeAttribute('aria-busy');
}
function reveal(){
  stopLoading();
  updateSelection(idx);
  viewer.inert=false;
  viewer.classList.remove('pending');
  document.body.classList.add('showing');
  $('overview').inert=true;
  if(!document.activeElement?.closest('#tools')&&!dialog.open)$('home').focus({preventScroll:true});
}
function clean(){
  stopLoading();
  if(frame!==visibleFrame)dispose(frame);
  dispose(visibleFrame);
  visibleFrame=frame=null;
  $('wait').hidden=true;
  viewer.hidden=true;
  viewer.classList.remove('pending');
  document.body.classList.remove('showing');
}
function fail(){
  reveal();
  $('error').hidden=false;
}
function onKey(e){
  if(dialog.open||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'&&idx>=0){e.preventDefault();go('')}
  if(e.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return;
  if(e.key==='/'){e.preventDefault();directory(true)}
  if(idx>=0&&e.currentTarget===window&&e.target?.closest?.('#tools')&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
  }
}
function display(i){
  const item=items[i],href=item.slug+'/index.html'+(['13','18'].includes(item.k)?'?v=3':'');
  const list=sequence(),n=list.indexOf(item);
  $('position').textContent=(n+1)+' / '+list.length;
  for(const [control,delta,label] of [['prev',-1,'上一件'],['next',1,'下一件']]){
    const dest=list[(n+delta+list.length)%list.length];
    $(control).title=label+' · '+dest.n;
    $(control).setAttribute('aria-label',$(control).title);
  }
  $('name').textContent=item.n;$('launch').href=$('external').href=href;
  document.title=item.n+' · 卢雨婷';
  // Leave the last rendered page on screen until the new document can paint.
  clearTimeout(timer);
  if(frame!==visibleFrame)dispose(frame);
  if(visibleFrame){
    visibleFrame.id='outgoing';
    visibleFrame.inert=true;
    try{visibleFrame.contentDocument?.querySelectorAll('video,audio').forEach(el=>el.pause())}catch{}
  }
  const first=!document.body.classList.contains('showing');
  viewer.inert=first;
  viewer.classList.toggle('pending',first);
  viewer.hidden=false;
  $('wait').hidden=false;
  $('error').hidden=true;
  $('stage').setAttribute('aria-busy','true');
  $('progress').hidden=false;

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
      requestAnimationFrame(()=>{
        if(frame!==f)return;
        if(visibleFrame!==f)dispose(visibleFrame);
        visibleFrame=f;
        f.style.opacity=1;f.inert=false;
        $('wait').hidden=true;
        reveal();
      });
    }catch{fail()}
  };
  f.onload=ready;f.onerror=()=>{if(f===frame)fail()};f.src=href;
  $('stage').appendChild(f);
  timer=setTimeout(()=>{if(frame===f)fail()},9000);
}
function render(){
  if(dialog.open)dialog.close();
  let hash=location.hash;
  if(['#making-of','#p19'].includes(hash))hash='#p18';
  if(['#sunscreen-study','#p20'].includes(hash))hash='#all';
  if(hash!==location.hash)history.replaceState(null,'',hash);
  const i=items.findIndex(x=>hash==='#p'+x.k||hash==='#'+x.slug);
  if(i===idx){if(i<0)document.documentElement.classList.remove('direct');return;}
  if(!document.body.classList.contains('showing')){scrollY0=home.scrollTop;opener=document.activeElement;}
  idx=i;
  if(i===-1){
    updateSelection(i);
    clean();
    home.inert=false;
    home.scrollTop=scrollY0;document.title=title;
    if(opener?.closest?.('#directory'))opener=$('find');
    if(opener?.isConnected&&opener!==document.body&&!home.inert)opener.focus({preventScroll:true});
    return;
  }
  display(i);
}
function updateSelection(i){
  // A search can jump to a different category. Keep the gallery's filter for return.
  const active=i<0?filter:(items[i].c==='独立站'?'':items[i].c);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
  for(const a of links) {
    if(items[i]?.k===a.dataset.open)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
}
function go(k){
  const hash=k?'#p'+k:'#all';
  if(location.hash!==hash){
    if(idx<0)history.pushState(null,'',hash);
    else history.replaceState(null,'',hash);
  }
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
function sequence(){
  const current=items[idx];
  if(!filter||!current)return items;
  const group=items.filter(x=>x.c===current.c);
  return group.length>1?group:items;
}
function step(d){
  const list=sequence();
  go(list[(list.indexOf(items[idx])+d+list.length)%list.length].k);
}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
addEventListener('keydown',onKey);addEventListener('hashchange',render);addEventListener('popstate',render);render();
