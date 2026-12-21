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
const picker=document.querySelector('.picker');
if(picker){
  picker.hidden=false;
  const days=picker.querySelector('.days'),slot=picker.querySelector('#slot'),out=picker.querySelectorAll('.readout span');
  const dhakaNow=new Date(Date.now()+6*36e5),list=[];
  for(let i=1;list.length<5;i++){const d=new Date(Date.UTC(dhakaNow.getUTCFullYear(),dhakaNow.getUTCMonth(),dhakaNow.getUTCDate()+i));if(d.getUTCDay()<5)list.push(d)}
  let day=list[0];
  const part=(d,o,tz)=>d.toLocaleString('en-GB',{...o,timeZone:tz}),time=(d,tz)=>d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:tz});
  const show=()=>{const at=new Date(day.getTime()+(9*60+30*slot.value)*6e4);
    [['Asia/Dhaka',out[0]],[undefined,out[1]]].forEach(([tz,el])=>{el.querySelector('b').textContent=time(at,tz);el.querySelector('em').textContent=part(at,{weekday:'long',day:'numeric',month:'short'},tz)});
    slot.setAttribute('aria-valuetext',time(at,'Asia/Dhaka')+' in Dhaka')};
  list.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',i===0);
    b.innerHTML=`<span>${part(d,{weekday:'short'},'UTC')}</span><b>${d.getUTCDate()}</b>`;
    b.onclick=()=>{day=d;[...days.children].forEach(c=>c.setAttribute('aria-pressed',c===b));show()};days.append(b)});
  slot.oninput=show;show();
}
const ready=[...document.querySelectorAll('.ready button')];
ready.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const n=ready.filter(x=>x.getAttribute('aria-pressed')==='true').length;
  b.closest('.plan').querySelector('.hint').textContent=n?'Good, that is enough to start the call.':'Any one of these is enough to start.'});
