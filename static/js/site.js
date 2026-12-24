(()=>{
const h=document.querySelector('header.site'),nav=h.querySelector('nav'),pill=nav.querySelector('.pill'),bar=h.querySelector('.read'),burger=h.querySelector('.burger');
const links=[...nav.querySelectorAll(':scope>a:not(.btn),.has-sub>a')],here=()=>links.find(a=>a.getAttribute('aria-current'));
const move=a=>{if(!a){pill.style.opacity=0;return}const r=a.getBoundingClientRect(),n=nav.getBoundingClientRect();
  Object.assign(pill.style,{opacity:1,width:r.width+'px',transform:`translateX(${r.left-n.left}px)`})};
links.forEach(a=>{a.addEventListener('pointerenter',()=>move(a));a.addEventListener('focus',()=>move(a))});
nav.addEventListener('pointerleave',()=>move(here()));addEventListener('resize',()=>move(here()));document.fonts.ready.then(()=>move(here()));
const open=v=>{h.classList.toggle('open',v);burger.setAttribute('aria-expanded',v)};
burger.onclick=()=>open(!h.classList.contains('open'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);document.activeElement.blur()}});
let q=false;const read=()=>{q=false;const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;h.classList.toggle('scrolled',scrollY>8)};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(read)}},{passive:true});read();
const c=document.querySelector('footer .clock');
if(c){const tick=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka',weekday:'short',hour:'numeric',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const hr=+p.hour,on=!['Fri','Sat'].includes(p.weekday)&&hr>=15&&hr<21;
  c.classList.toggle('on',on);c.querySelector('span').textContent=`${(hr%12)||12}:${p.minute} ${hr<12?'AM':'PM'} in Dhaka · `+(on?'meeting hours are open now':'meetings Sunday to Thursday, 3 to 9 pm');c.hidden=false};
  tick();setInterval(tick,30000)}
})();
