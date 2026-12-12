(()=>{'use strict';
// Spotlight follows the pointer only over project cards; no global animation loop.
if(matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.project-deck .project-card').forEach(card=>{
  card.addEventListener('pointermove',event=>{
   const r=card.getBoundingClientRect();card.style.setProperty('--px',`${event.clientX-r.left}px`);card.style.setProperty('--py',`${event.clientY-r.top}px`);
  },{passive:true});
 });
}
})();
