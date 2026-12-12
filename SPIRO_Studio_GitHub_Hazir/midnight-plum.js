(()=>{'use strict';const art=document.querySelector('.ambient-spiral #spiral');if(!art||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let tx=0,ty=0,scroll=0,queued=false;
 function update(){queued=false;art.style.setProperty('--spiral-x',`${tx.toFixed(1)}px`);art.style.setProperty('--spiral-y',`${ty.toFixed(1)}px`);art.style.setProperty('--spiral-rotation',`${(scroll*.018+tx*.014).toFixed(2)}deg`);art.style.setProperty('--spiral-scale',`${(1+Math.min(scroll/20000,.08)).toFixed(3)}`)}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 if(matchMedia('(pointer:fine)').matches)window.addEventListener('pointermove',e=>{tx=(e.clientX-innerWidth/2)*.045;ty=(e.clientY-innerHeight/2)*.045;schedule()},{passive:true});
 window.addEventListener('scroll',()=>{scroll=scrollY;schedule()},{passive:true});schedule();
})();