const productsData=[{"name": "Surf Mineral", "img": "../assets/reefline/images/products/surf-mineral-spf50.png", "options": [["28", "Standard Size · 50 ml"], ["18", "Travel Tube · 30 ml"]], "full": "Surf Mineral SPF 50 Sunscreen"}, {"name": "Tinted Mineral", "img": "../assets/reefline/images/products/reef-safe-tinted.png", "options": [["26", "Standard Size · 40 ml"], ["16", "Travel Tube · 20 ml"]], "full": "Tinted Mineral Sunscreen"}, {"name": "Sport Stick", "img": "../assets/reefline/images/products/waterproof-sport-stick.png", "options": [["18", "Standard Stick · 20 g"], ["12", "Travel Stick · 12 g"]], "full": "Mineral Sport Sunscreen Stick"}, {"name": "Kids Mineral", "img": "../assets/reefline/images/products/sensitive-kids-mineral.png", "options": [["24", "Family Size · 50 ml"], ["17", "Travel Tube · 30 ml"]], "full": "Mineral Sunscreen for Kids"}, {"name": "After-Sun Gel", "img": "../assets/reefline/images/products/after-sun-soothing-gel.png", "options": [["20", "Standard Bottle · 100 ml"], ["13", "Travel Bottle · 50 ml"]], "full": "After-Sun Soothing Gel for Surfers"}, {"name": "Lip Balm", "img": "../assets/reefline/images/products/reef-safe-lip-balm.png", "options": [["8", "Standard Balm · 4.5 g"], ["5", "Travel Balm · 2.5 g"]], "full": "Reef-Conscious SPF Lip Balm for Surfers"}];
const Q=id=>document.getElementById(id);
Q('menu').onclick=()=>{let on=Q('pages').classList.toggle('show');Q('menu').setAttribute('aria-expanded',on);Q('menu').textContent=on?'Close':'Menu'}
Q('pages').onclick=()=>{if(Q('pages').classList.contains('show'))Q('menu').click()}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&Q('pages').classList.contains('show'))Q('menu').click()})
if(Q('progress'))window.addEventListener('scroll',()=>Q('progress').style.width=(100*scrollY/(document.documentElement.scrollHeight-innerHeight))+'%',{passive:true})
if(Q('pocket')){
 let preset=0,travel=0,chosen=[0,2,5],sets=[[0,2,5],[1,4,5],[0,3,4],[]],cartKit=[]
 try{const saved=JSON.parse(sessionStorage.getItem('reef-a-kit-v2'));if(saved&&Array.isArray(saved.ids)&&saved.ids.every(x=>Number.isInteger(x)&&x>=0&&x<6)){chosen=[...new Set(saved.ids)];travel=saved.travel===1?1:0;preset=saved.preset}}catch{}
 const draw=()=>{
  try{sessionStorage.setItem('reef-a-kit-v2',JSON.stringify({ids:chosen,travel,preset}))}catch{}
  document.querySelectorAll('.item small').forEach((b,i)=>b.textContent=(travel?'Travel':'Standard')+' · $'+productsData[i].options[travel][0])

  document.querySelectorAll('#sets button').forEach((b,i)=>b.setAttribute('aria-pressed',i===preset))
  Q('size').textContent=(travel?'Travel':'Standard')+' ⇄'
  document.querySelectorAll('.add-kit').forEach((b,i)=>{let on=chosen.includes(i);b.setAttribute('aria-pressed',on);b.textContent=on?'✓':'+'})
  cartKit=chosen.map(i=>{const p=productsData[i];return {title:p.full,variant:p.options[travel][1],usd:+p.options[travel][0]}})
  Q('subtotal').textContent='$'+cartKit.reduce((a,b)=>a+b.usd,0)+'.00'
  Q('stash').disabled=Q('packingList').disabled=!chosen.length
  Q('pocket').innerHTML=chosen.map(i=>{const p=productsData[i];return '<div class="kitrow"><img src="'+p.img+'" alt=""><div>'+p.name+'<small>'+p.options[travel][1]+'</small></div><span>$'+p.options[travel][0]+'</span><button aria-label="Remove '+p.name+'" data-n="'+i+'">×</button></div>'}).join('')||'<p>Choose + on a product to pack it.</p>'
 }
 function toggle(i){chosen=chosen.includes(i)?chosen.filter(k=>k!==i):[...chosen,i];preset=-1;draw()}
 document.querySelectorAll('.add-kit').forEach((b,i)=>b.onclick=()=>toggle(i))
 document.querySelectorAll('#sets button').forEach((b,i)=>b.onclick=()=>{chosen=sets[i].slice();preset=i;travel=+(i===1);draw()})
 Q('size').onclick=()=>{travel=1-travel;draw()}
 Q('pocket').onclick=e=>{if(e.target.tagName==='BUTTON')toggle(+e.target.dataset.n)}
 Q('stash').insertAdjacentHTML('afterend','<button id="packingList" style="padding:12px 8px;text-decoration:underline;font:inherit;color:inherit;background:none;border:none">Save packing list ↓</button>')
 Q('packingList').onclick=()=>{if(!cartKit.length)return;let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['REEFLINE   /   Packing list\n\n'+cartKit.map(p=>'[ ] '+p.title+'   '+p.variant+'   $'+p.usd).join('\n')+'\n\nTotal   '+Q('subtotal').textContent+'\nPreview only. No purchase made.']));a.download='Reefline-packing-list.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 Q('stash').onclick=()=>{if(chosen.length)document.dispatchEvent(new CustomEvent('packitems',{detail:cartKit}))}
 draw()
}