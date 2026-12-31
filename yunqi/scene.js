/* Three independent visual planes. The source paintings remain intact; masks reveal their subjects. */
(() => {
  const images = {
    overview:'../assets/yunqi/night-meadow-hd.webp', routine:'../assets/yunqi/routine-scene.webp', finance:'../assets/yunqi/finance-scene.webp',
    learning:'../assets/yunqi/study-scene.webp', work:'../assets/yunqi/study-scene.webp', tutoring:'../assets/yunqi/tutoring-scene.webp',
    cognition:'../assets/yunqi/cognition-scene.webp', health:'../assets/yunqi/health-scene.webp', life:'../assets/yunqi/life-scene.webp'
  };
  const shell = document.querySelector('.app-shell');
  const stage = document.createElement('div');
  stage.className = 'scene-stage';
  stage.setAttribute('aria-hidden','true');
  stage.innerHTML = '<div class="scene-far"></div><div class="scene-mid"></div><div class="scene-near"></div><svg class="scene-thread" viewBox="0 0 1200 700" preserveAspectRatio="none"><path d="M-30 560 C 180 620, 280 400, 420 505 S 650 590, 785 440 S 960 390, 1230 465"/></svg><div class="scene-particles"></div>';
  shell.prepend(stage);
  const particles = stage.querySelector('.scene-particles');
  for (let i=0;i<18;i++) {
    const mote=document.createElement('i');
    mote.style.setProperty('--i',i);
    mote.style.setProperty('--x',`${(i*37+11)%100}%`);
    mote.style.setProperty('--y',`${(i*53+17)%100}%`);
    mote.style.setProperty('--delay',`${-(i*1.7)%15}s`);
    particles.appendChild(mote);
  }
  function sync(){
    const view=document.querySelector('.nav-item.active')?.dataset.view || 'overview';
    const scene=images[view]?view:'overview';
    stage.dataset.scene=scene;
    stage.style.setProperty('--scene-image',`url("${images[scene]}")`);
  }
  const priorRender=render;
  render=function(){priorRender();sync()};
  sync();
  let frame=0;
  window.addEventListener('pointermove',event=>{
    if(frame || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      stage.style.setProperty('--scene-x',`${(event.clientX/innerWidth-.5)*20}px`);
      stage.style.setProperty('--scene-y',`${(event.clientY/innerHeight-.5)*16}px`);
    });
  },{passive:true});
  document.addEventListener('click',event=>{
    if(!event.target.closest('.cloud-link')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const flight=document.createElement('div');flight.className='butterfly-flight';flight.setAttribute('aria-hidden','true');
    flight.style.setProperty('--origin-x',`${event.clientX}px`);flight.style.setProperty('--origin-y',`${event.clientY}px`);
    for(let i=0;i<9;i++){const butterfly=document.createElement('i');const angle=i*2.399;butterfly.style.setProperty('--flight-x',`${Math.cos(angle)*(innerWidth*.58+i*13)}px`);butterfly.style.setProperty('--flight-y',`${Math.sin(angle)*(innerHeight*.58+i*9)}px`);butterfly.style.setProperty('--curve-x',`${Math.cos(angle+.7)*Math.min(innerWidth*.18,210)}px`);butterfly.style.setProperty('--curve-y',`${Math.sin(angle+.7)*Math.min(innerHeight*.18,150)}px`);butterfly.style.setProperty('--flight-delay',`${i*22}ms`);flight.appendChild(butterfly)}
    document.body.appendChild(flight);window.setTimeout(()=>flight.remove(),1200);
  },true);
})();
