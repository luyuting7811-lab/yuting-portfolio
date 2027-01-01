const all=q=>Array.from(document.querySelectorAll(q));
const ed=()=>document.querySelector('.edition:not([hidden])');
const article=()=>ed().querySelector('article:not([hidden])');
function go(el){
 document.querySelector('.reached')?.classList.remove('reached');
 el.scrollIntoView({block:'start'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true});
}
function selectLanguage(code){
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===code));
 all('[data-text]').forEach(el=>el.hidden=el.dataset.text!==code);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.to){go(document.getElementById(d.to));return}
 if(d.article){
   all('[data-article]').forEach(x=>x.setAttribute('aria-pressed',x===b));
   all('.edition').forEach((x,i)=>x.hidden=i!==Number(d.article));
   all('aside').forEach(el=>el.classList.remove('open'));
   document.getElementById('outline').setAttribute('aria-expanded','false');
   document.getElementById('choose').scrollIntoView({block:'start'});
 }
 if(d.lang)selectLanguage(d.lang);
 if(b.id==='outline'){
   let a=ed().querySelector('aside');
   b.setAttribute('aria-expanded',a.classList.toggle('open'));
 }
 if(d.part||d.term){
   if(d.term)selectLanguage('EN');
   const target=article().querySelectorAll(d.term?'.term':'h3')[Number(d.part||d.term)];
   go(target);target.classList.add('reached');
 }
});
