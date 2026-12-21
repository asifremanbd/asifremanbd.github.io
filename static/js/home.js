document.querySelectorAll('[data-tabs]').forEach(t=>{const b=[...t.querySelectorAll('.tablist button')],p=[...t.querySelectorAll('.panel')];
b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));p.forEach((y,j)=>y.classList.toggle('show',i===j))})});
const cc=document.getElementById('cc'),rv=[...document.querySelectorAll('#rv figure')],pins=[...document.querySelectorAll('.pin')];
function pick(c){cc.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));pins.forEach(p=>p.classList.toggle('sel',p.dataset.c===c));
let n=0;rv.forEach(f=>f.hidden=c?f.dataset.c!==c:++n>3)}
cc.onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.c)};pins.forEach(p=>p.onclick=()=>pick(p.dataset.c));
const order=['ch','us','np'];order.slice().reverse().forEach(c=>{const f=rv.find(x=>x.dataset.c===c);f.parentNode.prepend(f);rv.splice(rv.indexOf(f),1);rv.unshift(f)});pick('');
