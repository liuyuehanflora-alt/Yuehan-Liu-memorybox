(()=>{
const stage=document.querySelector('.ending'),note=document.querySelector('.contact-note'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let ready=false,elapsed=0,last=0,raf=0,finished=false;
const visible=()=>!document.hidden&&window.portfolioPageVisible!==false;
function tick(now){raf=0;if(!visible()){last=0;return}if(last)elapsed+=Math.min(now-last,100);last=now;if(reduce.matches||elapsed>=500)stage.classList.add('closing');if(reduce.matches||elapsed>=1950){stage.classList.add('finished');note.inert=false;finished=true;last=0;return}raf=requestAnimationFrame(tick)}
function sync(){if(!ready||finished||!visible()){if(raf)cancelAnimationFrame(raf);raf=0;last=0;return}if(!raf)raf=requestAnimationFrame(tick)}
window.addEventListener('portfolio-visibilitychange',sync);document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))).then(()=>{ready=true;sync()});
})();
