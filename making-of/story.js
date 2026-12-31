'use strict';
const byId=id=>document.getElementById(id);
const root='../assets/little-loop/';
const digitalCover='../assets/making-of/cover.webp';
const decisions=[
 ['俯视','碗里能放下什么？','俯视图先交代碗口和线团的关系。火山版本里两个碗相叠，下面那只的深度就不容易判断。比例只能作参考，具体尺寸要回到实物核对。'],
 ['侧面','线从哪儿出来？','我用侧面角度保留出线口。换成手持图时，手能帮助判断体积，也可能挡住线的走向，所以两种角度需要互相补充。'],
 ['远景','想象它放在自己家里','扶手椅边的线碗交代了人、工具和商品的相对位置。火山观景室更有戏剧感。我把这种远景放在后面，让它负责讲使用场景。'],
 ['近景','视线先落在手上还是碗上？','早餐角与黑曜石工作台用了不同的光。把图缩到手机尺寸后，先检查红色碗沿能否从背景里分出来，再看手里的钩针和线是否连贯。'],
 ['使用','顺着线走一遍','雨窗边和暮色露台都能看到操作中的双手。我会沿着毛线从碗口看到织物，检查出线方向和使用动作是否合理。'],
 ['封面','最吸睛的画面，也最容易让人误解','如果商品按单只出售，我会优先用自然光版本做首图。火山图里的双碗很抢眼，放进场景图时需要说清售卖数量。']
];
const steps=[
 ['先让买家看清收到什么','这份猫咪手机包商品交付的是英文钩织 PDF。封面保留成品样貌，同时写清 DIGITAL PDF PATTERN 和 NOT A FINISHED BAG，减少把教程看成成品的可能。'],
 ['把页面和最终文件逐一对上','这份原稿共 7 页。我会核对款式、材料、步骤与页序，主图中的内页预览必须来自同一个文件。这里只展示封面，完整教程留在交付目录。'],
 ['把购买前的问题排成一组图','封面讲款式，细节讲规格，内页预览讲阅读体验。再补充交付内容、常见问题和使用场景。图组张数按每次实际任务确认。']
];
let part=false;
const img=(set,i)=>root+'set-0-'+set+'-'+i+'.webp';
function select(i){
 const [tag,title,text]=decisions[i];
 byId('day').src=img(0,i);byId('night').src=img(1,i);
 byId('day').alt='自然光 · '+tag;byId('night').alt='火山场景 · '+tag;
 byId('folio').textContent='0'+(i+1)+' / 06　'+tag;
 byId('question').textContent=title;byId('answer').textContent=text;
 byId('intro').textContent=i===5?'拖开中间的分界线。左边是一只火焰线碗，右边叠了两只。换个场景，买家对到货数量的理解也可能跟着变。':'从两套各六张的主图中，挑出相同位置的照片。拖动分界线，比较自然光和火山场景里哪些信息变了。';
 byId('read').href=img(0,i);byId('read').textContent='自然光原图 ↗';
 Array.from(byId('strip').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 byId('split').value=52;byId('split').oninput();
}
byId('split').oninput=()=>byId('compare').style.setProperty('--cut',byId('split').value+'%');
decisions.forEach(([label],i)=>{
 const b=document.createElement('button'),pic=new Image();
 b.setAttribute('aria-label','对比第 '+(i+1)+' 张 · '+label);pic.src=img(0,i);pic.alt='';
 b.append(pic);b.onclick=()=>select(i);byId('strip').append(b);
});
const tabs=Array.from(byId('steps').children);
tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
 byId('check').textContent=steps[i][0];byId('detail').textContent=steps[i][1];
});
function mode(digital){
 part=digital;
 byId('paper').hidden=byId('digital').hidden=!part;
 byId('compare').hidden=byId('physical').hidden=part;
 byId('objects').setAttribute('aria-pressed',String(!part));byId('files').setAttribute('aria-pressed',String(part));
 byId('headline').innerHTML=part?'一张图，<br>买到的是包吗？':'一张图，<br>卖的是几只碗？';
 byId('swap').textContent=part?'回到线碗对比　→':'如果卖的是图解呢？　→';
 if(part){
  byId('intro').textContent='同样是钩织，展示实物时我会检查尺寸和使用方式。换成图解，我先确认买家知道自己需要动手做。';
  byId('read').href=digitalCover;byId('read').textContent='看封面 ↗';tabs[0].click();
 }else select(5);
 window.scrollTo(0,0);
}
byId('objects').onclick=()=>mode(false);byId('files').onclick=()=>mode(true);byId('swap').onclick=()=>mode(!part);
mode(false);
