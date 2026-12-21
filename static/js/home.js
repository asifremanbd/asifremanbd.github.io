document.querySelectorAll('[data-tabs]').forEach(t=>{const b=[...t.querySelectorAll('.tablist button')],p=[...t.querySelectorAll('.panel')];
b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));p.forEach((y,j)=>y.classList.toggle('show',i===j))})});

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen=(el,fn,t)=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:t});o.observe(el)};
const reach=document.querySelector('.reach');
if(reach&&!still&&'IntersectionObserver' in window){
  const nums=[...reach.querySelectorAll('[data-count]')],fmt=(n,v)=>{const d=n.dataset.count.includes('.')?1:0;n.textContent=v.toFixed(d)+(n.dataset.suffix||'')};
  nums.forEach(n=>fmt(n,0));reach.classList.add('wait');
  seen(reach.querySelector('.counts'),()=>{const t0=performance.now();const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1600)),e=1-Math.pow(1-k,3);nums.forEach(n=>fmt(n,n.dataset.count*e));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},.4);
  seen(reach.querySelector('svg'),()=>reach.classList.add('go'),.35);
}
const flow=document.querySelector('.flow');
if(flow){
  flow.classList.add('live');
  const items=[...flow.querySelectorAll('ol>li')],shots=[...flow.querySelectorAll('.sheet a')],label=flow.querySelector('.sheet strong');let cur=-1,queued=false;
  const update=()=>{queued=false;let n=0;items.forEach((li,i)=>{if(li.getBoundingClientRect().top<innerHeight*.5)n=i});
    if(n===cur)return;cur=n;items.forEach((li,i)=>{li.classList.toggle('on',i===n);li.classList.toggle('past',i<n)});
    shots.forEach((a,i)=>a.classList.toggle('show',i===n));label.textContent=items[n].querySelector('h3').textContent};
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});update();
}
const lt=document.getElementById('localtime');
if(lt){
  const now=new Date(),at=h=>new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate(),h));
  if(now.getTimezoneOffset()!==-360){const f=d=>d.toLocaleTimeString('en',{hour:'numeric',minute:'2-digit'});lt.textContent=`${f(at(9))} to ${f(at(15))} your time`;lt.hidden=false}
}
