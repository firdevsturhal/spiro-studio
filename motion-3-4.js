(()=>{'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // No perpetual animation loop: at most one particle every 55ms; each removes itself.
 if(!reduce&&matchMedia('(pointer:fine)').matches){let last=0;document.addEventListener('pointermove',e=>{
  const now=performance.now();if(now-last<55)return;last=now;
  const p=document.createElement('i');p.className='cursor-spark';
  p.style.setProperty('--sx',`${e.clientX+8}px`);p.style.setProperty('--sy',`${e.clientY+7}px`);
  p.style.setProperty('--dx',`${(Math.random()-.5)*22}px`);p.style.setProperty('--dy',`${-10-Math.random()*22}px`);
  document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove(),{once:true});
 },{passive:true});}
 // Services use CSS-only flip; remove old mouse-tracking inline transforms.
 document.querySelectorAll('.services .interactive-card').forEach(el=>{
  el.addEventListener('pointermove',()=>{el.style.removeProperty('transform')},{passive:true});
 });
 const proc=document.querySelector('.process');if(proc){if(reduce||!('IntersectionObserver'in window))proc.classList.add('process-awake');else{
  const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){proc.classList.add('process-awake');io.disconnect();}}},{threshold:.2});io.observe(proc);
 }}
})();
