// "Where I fit" slides: the loading bar is the timer. It waits off screen, on hover and on keyboard focus.
(()=>{const w=document.querySelector('.who');if(!w)return;
const b=[...w.querySelectorAll('.who-tabs button')],p=[...w.querySelectorAll('.who-p')];let seen=false,hover=false,focus=false;
const sync=()=>w.classList.toggle('wait',!seen||hover||focus);
const show=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));p.forEach((x,j)=>x.classList.toggle('show',i===j))};
b.forEach((x,i)=>x.onclick=()=>show(i));
w.addEventListener('animationend',e=>{if(e.animationName==='who-load')show((b.findIndex(x=>x.getAttribute('aria-pressed')==='true')+1)%b.length)});
const s=w.querySelector('.who-stage');
s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}});s.addEventListener('pointerleave',()=>{hover=false;sync()});
w.addEventListener('focusin',e=>{focus=e.target.matches(':focus-visible');sync()});w.addEventListener('focusout',()=>{focus=false;sync()});
if('IntersectionObserver' in window)new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()},{threshold:.35}).observe(s);else seen=true;
sync()})();
