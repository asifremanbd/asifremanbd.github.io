document.querySelectorAll('[data-tabs]').forEach(t=>{const b=[...t.querySelectorAll('.tablist button')],p=[...t.querySelectorAll('.panel')];
b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));p.forEach((y,j)=>y.classList.toggle('show',i===j))})});
