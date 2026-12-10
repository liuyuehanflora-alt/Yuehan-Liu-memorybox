// A shared fixed-size artboard for the continuous portfolio preview.
if(new URLSearchParams(location.search).has('embedded')){
 window.portfolioPageVisible=false;
 window.addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='portfolio-visibility')return;const visible=e.data.visible===true;if(window.portfolioPageVisible===visible)return;window.portfolioPageVisible=visible;window.dispatchEvent(new Event('portfolio-visibilitychange'))});
 parent.postMessage({type:'portfolio-ready'},location.origin);
 document.documentElement.classList.add('embedded');
 const style=document.createElement('style');style.textContent=`
 html.embedded,html.embedded body{width:1280px!important;height:800px!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important}
 .embedded main,.embedded main.page,.embedded main.work-page,.embedded main.photo-page{width:1280px!important;height:800px!important;min-height:0!important;aspect-ratio:1.6!important;margin:0!important}
 .embedded .controls:not(main .controls),.embedded .font-picker,.embedded nav>a,.embedded header>a,.embedded .about-next,.embedded .note{display:none!important}
 .embedded body>main>header~.stage{transform:scale(.84);transform-origin:top center;margin-bottom:-104px}
 .embedded body>main:has(>header){padding:26px 30px 20px!important}
 .embedded header h1{font-size:96px!important}
 .embedded .sketch-frame,.embedded .border,.embedded .sketch{visibility:hidden!important}
 .embedded .preview,.embedded #root{height:800px!important;min-height:0!important}
 .embedded main.page{padding-top:60px!important;padding-bottom:50px!important}
 .embedded nav{justify-content:flex-end}.embedded .work-page{padding-top:44px!important}
 `;document.head.appendChild(style);
 const send=delta=>parent.postMessage({type:'portfolio-scroll',delta},'*');
 document.addEventListener('wheel',e=>{if(e.target.closest('dialog[open]'))return;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();e.stopImmediatePropagation();send(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?800:1))}},{passive:false,capture:true});
 let touch=null;document.addEventListener('touchstart',e=>{if(e.touches.length===1)touch={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
 document.addEventListener('touchmove',e=>{if(e.target.closest('dialog[open]'))return;if(!touch||e.touches.length!==1)return;const t=e.touches[0],dy=touch.y-t.clientY,dx=touch.x-t.clientX;if(Math.abs(dy)>Math.abs(dx)){e.preventDefault();send(dy)}touch={x:t.clientX,y:t.clientY}},{passive:false,capture:true});
 document.addEventListener('keydown',e=>{if(e.target.closest('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();send(e.key==='PageDown'?700:-700)}});
}
