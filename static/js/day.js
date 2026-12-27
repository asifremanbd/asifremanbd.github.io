(()=>{
const day=document.getElementById('day');if(!day)return;
const D=JSON.parse(document.getElementById('day-data').textContent),q=s=>day.querySelector(s),
stage=q('.day-stage'),frame=q('.day-frame'),shots=[...day.querySelectorAll('.day-shot')],steps=[...day.querySelectorAll('.day-steps div')],
links=[...day.querySelectorAll('.day-line a')],lines=q('.day-lines'),tags=q('.day-tags'),hint=q('.day-hint'),
header=document.querySelector('header.site'),IW=1344,IH=756,START=+day.dataset.start||0;
let jumping=false,leaving=false,cur=-1,box={x:0,y:0,k:1},wait=false;
const load=i=>{const e=shots[i];if(e&&e.dataset.src){e.sizes='100vw';e.srcset=e.dataset.srcset;e.src=e.dataset.src;delete e.dataset.src}};
function layout(){
 document.documentElement.style.setProperty('--hh',header.offsetHeight+'px');
 const W=stage.clientWidth,H=stage.clientHeight,narrow=matchMedia('(max-width:900px),(max-aspect-ratio:5/4)').matches;
 let w,x,y;
 if(narrow){
  // fit the picture into the free band between the title card and the action list
  const card=q('.day-card'),acts=q('.day-acts'),top=card.offsetTop+card.offsetHeight,bottom=acts.offsetTop||H-260,band=bottom-top;
  w=Math.max(W,Math.min(W*1.5,(band+30)*16/9));x=Math.min(0,Math.max(W-w,W/2-w*.49));y=top+(band-w*9/16)/2}
 else{w=Math.max(W,H*16/9);x=(W-w)/2;y=(H-w*9/16)*.6}
 frame.style.cssText=`width:${w}px;height:${w*9/16}px;left:${x}px;top:${y}px`;
 box={x,y,k:w/IW,W,H};marks();
}
function marks(){
 if(cur<0)return;
 let svg='',html='';
 const c1=q('.day-card'),c2=q('.day-acts'),under=(e,l,r)=>r>e.offsetLeft&&l<e.offsetLeft+e.offsetWidth?e.offsetTop+e.offsetHeight+22:40;
 for(const c of D[cur].calls){
  const ax=box.x+c.x*box.k,ay=box.y+c.y*box.k,half=c.t.length*3.8+16;
  const lx=Math.min(box.W-half-8,Math.max(half+8,box.x+c.lx*box.k));
  let ly=box.y+c.ly*box.k;
  ly=Math.min(box.H-135,Math.max(ly,under(c1,lx-half,lx+half),under(c2,lx-half,lx+half)));
  svg+=`<line x1="${lx}" y1="${ly}" x2="${ax}" y2="${ay}"/><circle cx="${ax}" cy="${ay}" r="5"/>`;
  html+=`<span style="left:${lx}px;top:${ly}px">${c.t}</span>`;
 }
 lines.innerHTML=svg;tags.innerHTML=html;
}
function show(i){
 if(i===cur)return;cur=i;const s=D[i];
 load(i);load(i+1);load(i-1);
 shots.forEach((e,n)=>e.classList.toggle('show',n===i));
 q('.day-time').textContent=s.time;q('.day-card h2').textContent=s.name;q('.day-trig span').textContent=s.trigger;
 q('.day-acts').innerHTML=s.actions.map(a=>`<li>${a}</li>`).join('');
 links.forEach((a,n)=>n===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 stage.classList.toggle('alert',s.alert);
 const end=i===D.length-1;
 hint.querySelector('span').textContent=end?'Scroll for details':'Scroll';
 hint.href=end?'#services':'#day-'+(i+2);
 layout();
 for(const e of [lines,tags]){e.style.animation='none';e.offsetWidth;e.style.animation=''}
}
function draw(){
 wait=false;
 const top=header.offsetHeight,h=steps[0].offsetHeight,p=(top-day.getBoundingClientRect().top)/h;
 show(Math.min(D.length-1,Math.max(0,Math.round(p))));
 // one scene per scroll inside the story; normal scrolling from the details onwards
 if(p<D.length-1-.01)leaving=false;
 document.documentElement.classList.toggle('day-snap',!jumping&&!leaving&&p<D.length-1+.02);
}
const on=()=>{if(!wait){wait=true;requestAnimationFrame(draw)}};
addEventListener('scroll',on,{passive:true});
// mouse wheel and trackpad: one gesture moves exactly one scene (touch uses the CSS snap)
let locked=false,lastWheel=0,lastSize=0,since=0;
addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
 const h=steps[0].offsetHeight,p=(header.offsetHeight-day.getBoundingClientRect().top)/h,dir=Math.sign(e.deltaY),end=D.length;
 // below the story, or leaving it: ordinary scrolling
 if(dir>0&&p>=end-1-.01){leaving=true;document.documentElement.classList.remove('day-snap');return}
 if(p>end+.01||(p<=.01&&dir<0))return;
 e.preventDefault();
 const now=performance.now(),size=Math.abs(e.deltaY),fresh=now-lastWheel>220||(now-since>900&&size>lastSize*1.5);
 lastWheel=now;lastSize=size;
 if(locked||!fresh||size<4)return;
 const n=Math.min(end,Math.max(0,dir>0?Math.floor(p+.05)+1:Math.ceil(p-.05)-1));
 locked=true;since=now;setTimeout(()=>locked=false,750);
 scrollTo({top:scrollY+(n-p)*h,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
},{passive:false});
addEventListener('resize',()=>{layout();on()});
// links to a section below the story (Book a meeting, Services) go straight there; snapping would pull them back
const target=h=>h&&!h.startsWith('#day')&&document.getElementById(h.slice(1));
function jump(el){
 jumping=true;document.documentElement.classList.remove('day-snap');
 el.scrollIntoView({behavior:'instant',block:'start'});
 setTimeout(()=>{el.scrollIntoView({behavior:'instant',block:'start'});jumping=false;on()},400);
}
addEventListener('click',e=>{
 const a=e.target.closest('a[href*="#"]');
 if(!a||a.pathname!==location.pathname||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
 const el=target(a.hash);if(!el)return;
 e.preventDefault();history.pushState(null,'',a.hash);jump(el);
});
const first=target(location.hash);
if(first){jumping=true;if(document.readyState==='complete')jump(first);else addEventListener('load',()=>jump(first))}
layout();
// every visit lands on scene START (Sunset): scrolling down goes on to the later scenes, scrolling up
// goes back through the earlier ones. A link to a scene (#day-N) lands on that scene, a link to a
// section is kept, and so is a reload or back/forward to a position below the story.
if(START&&!first){
 const m=/^#day-(\d+)$/.exec(location.hash),to=m&&D[m[1]-1]?m[1]-1:START;
 // the browser would put an old position inside the story back, so restoring is done here instead
 history.scrollRestoration='manual';
 const KEY='reman-y',h=steps[0].offsetHeight,top=()=>scrollY+day.getBoundingClientRect().top-header.offsetHeight,
 nav=(performance.getEntriesByType('navigation')[0]||{}).type;
 let saved=NaN;try{saved=parseFloat(sessionStorage.getItem(KEY))}catch(e){}
 const below=(nav==='reload'||nav==='back_forward')&&saved>top()+(D.length-1+.02)*h;
 const land=()=>{document.documentElement.classList.remove('day-snap');scrollTo({top:below?saved:top()+to*h,behavior:'instant'})};
 land();
 if(below){let moved=false;for(const t of ['wheel','touchstart','keydown','pointerdown'])addEventListener(t,()=>moved=true,{once:true,passive:true});
  addEventListener('load',()=>{if(!moved){land();on()}})}
 addEventListener('pagehide',()=>{try{sessionStorage.setItem(KEY,scrollY)}catch(e){}});
}
draw();
addEventListener('load',()=>setTimeout(()=>shots.forEach((_,i)=>load(i)),600));
})();
