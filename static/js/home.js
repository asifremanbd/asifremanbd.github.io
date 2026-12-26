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
const zoom=document.getElementById('zoom');
if(zoom&&zoom.showModal){
  document.querySelectorAll('.flow .shot').forEach(l=>l.addEventListener('click',e=>{e.preventDefault();const t=l.querySelector('img'),i=zoom.querySelector('img');i.src=l.href;i.alt=t.alt;zoom.showModal()}));
  zoom.addEventListener('click',e=>{if(e.target.tagName!=='IMG')zoom.close()});
}
const tl=document.querySelector('.flow');
if(tl){
  tl.classList.add('live');
  const li=[...tl.querySelectorAll('ol>li')];
  const lit=()=>{let n=0;li.forEach((x,i)=>{if(x.getBoundingClientRect().top<innerHeight*.6)n=i});li.forEach((x,i)=>{x.classList.toggle('on',i<=n);x.classList.toggle('past',i<n)})};
  addEventListener('scroll',lit,{passive:true});addEventListener('resize',lit);lit();
}
const meet=document.getElementById('meet');
if(meet)meet.addEventListener('submit',e=>{e.preventDefault();const h=meet.querySelector('.hint'),b=meet.querySelector('button');b.disabled=true;h.textContent='Sending...';
  fetch(meet.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',headers:{Accept:'application/json'},body:new FormData(meet)})
  .then(r=>{if(!r.ok)throw 0;meet.classList.add('sent');h.textContent='Thank you. I received your request and will reply within a day to confirm the time.';meet.querySelectorAll('input,textarea').forEach(x=>x.disabled=true)})
  .catch(()=>{b.disabled=false;h.textContent='Could not send. Please message me on WhatsApp instead (link in the footer).'})});
