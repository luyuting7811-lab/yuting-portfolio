
const el=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),fmt=v=>v.toLocaleString('en-US'),num=i=>String(i).padStart(2,'0')
if(self!==top)el('info').parentNode.querySelector('.solo').hidden=true
let toastTimer;function tell(t){let m=el('toast');m.textContent=t;m.className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>m.className='',2300)}
function store(x,k=ID){try{localStorage.setItem(k,JSON.stringify(x))}catch{tell('未保存，请导出')}}function read(x,k=ID){try{return JSON.parse(localStorage.getItem(k))??x}catch{return x}}
function download(s,n='项目记录.txt'){let b=document.createElement('a');b.href=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=UTF-8'}));b.download=n;b.click();setTimeout(()=>URL.revokeObjectURL(b.href),2500)}
async function copy(s){try{await navigator.clipboard.writeText(s);tell('已复制')}catch{prompt('请复制以下内容',s)}}
function group(id,items,cb,sel=0){let root=el(id);root.replaceChildren();items.forEach((t,i)=>{let b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',i==sel);b.onclick=()=>{for(let x of root.children)x.setAttribute('aria-pressed',x===b);cb(i)};root.append(b)})}
