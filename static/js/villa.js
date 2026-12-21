(async()=>{
const base=document.currentScript.dataset.base,$=i=>document.getElementById(i),v=$('v'),track=$('track'),stage=$('stage'),FPS=24;
const D=await (await fetch(base+'villa/data.json')).json();
const file=base+'villa/'+(innerWidth<900||navigator.connection?.saveData?'villa-sm.mp4':'villa-hd.mp4');
try{const r=await fetch(file);if(!r.ok)throw 0;v.src=URL.createObjectURL(await r.blob())}catch{v.src=file}
v.addEventListener('loadeddata',()=>{$('load').hidden=true;v.play().then(()=>v.pause()).catch(()=>{})});
const lum=c=>.299*c[0]+.587*c[1]+.114*c[2];let cur=0,last=-1,mark=null;
(function tick(){
 const p=Math.min(1,Math.max(0,(62-track.getBoundingClientRect().top)/(track.offsetHeight-stage.offsetHeight)));
 cur+=(p-cur)*(matchMedia('(prefers-reduced-motion: reduce)').matches?1:.14);
 const f=Math.round(cur*(D.n-1));
 if(v.readyState>1&&!v.seeking&&f!==last){v.currentTime=(f+.5)/FPS;last=f}
 let c=D.bg[Math.min(D.bg.length-1,Math.floor(f/12))];
 // zoomed shots fill the edges with the house, so use the midday sky there
 let z=D.marks[0];for(const x of D.marks)if(f>=x[0])z=x;
 if(['Access control','Curtain control','Solar shading','Pool cover','Secured'].includes(z[1]))c=[[225,233,239],[233,237,240]];
 stage.style.background=`linear-gradient(rgb(${c[0]}),rgb(${c[1]}))`;stage.classList.toggle('dark',lum(c[0])<130);
 let m=D.marks[0];for(const x of D.marks)if(f>=x[0])m=x;
 if(m!==mark){mark=m;$('t').textContent=m[1];$('s').textContent=m[2];$('l').href=base+'topics/'+m[3]+'/';
  $('intro').style.opacity=['Access control','Curtain control','Solar shading','Pool cover','Secured'].includes(m[1])?0:1}
 $('bar').style.width=cur*100+'%';requestAnimationFrame(tick)})();
})();
