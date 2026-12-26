/* Plans & pricing side panel. Prices: FEE = design + programming, single floor */
(()=>{
const FEE=1375,SHARE=.35;
const $=s=>document.querySelector(s),eur=n=>'€'+Math.round(n).toLocaleString('en-GB');
const P=[['Design',FEE*SHARE],['Design + Programming',FEE],['Complete',null]];
// [group, packages that include it (bit per column), items]
const G=[
['Scope definition',[1,1,1],['Kickoff call','Layout review','Room-by-room function list','Written scope document']],
['BOQ with brand options',[1,1,1],['Device list with quantities','2 brand options','Power supply and panel items','Cable requirements']],
['Layouts and design',[1,1,1],['Device layout per floor','Wiring topology',['Panel / DB schedule',[0,0,1]],['Riser drawings',[0,0,1]]]],
['Programming and commissioning',[0,1,1],['Group address list','Device programming (remote)','Scenes and schedules','Testing checklist','ETS project file handover','User guide']],
['Installer / electrician support',[0,0,1],['Wiring questions by chat','Site photo checks','Installer quotation review','As-built drawings']],
['Systems and integrations',[1,1,1],[['Lighting control',[1,1,1]],['Blinds and shading',[1,1,1]],['Air conditioning and heating',[1,1,1]],['Energy monitoring',[1,1,1]],['Water leak and smoke alerts',[1,1,1]],['Weather station',[1,1,1]],['Video intercom, gate and garage',[1,1,1]],['Intruder alarm',[1,1,1]],['CCTV cameras',[1,1,1]],['Access control and smart locks',[1,1,1]],['Voice control',[0,0,1]],['Multiroom audio and AV',[0,0,1]],['Solar, battery and EV charger',[0,0,1]],['Home Assistant dashboard',[0,0,1]],['Modbus, BACnet and Matter integration',[0,0,1]],['Other systems on request',[0,0,1]]]]];
const INFO=[['Delivery (working days)',['7–10','12–17','By project']],['Revisions',['1','2','3']],['Support after handover',['2 weeks','1 month','3 months']]];
const mark=v=>typeof v=='string'?v:v?'<span class="y" aria-label="Included">✓</span>':'<span class="n" aria-label="Not included">–</span>';
const narrow=innerWidth<=600;
if(narrow){P[1][0]='+ Program';}
$('#rp-table').innerHTML=`<table><thead><tr><th>What you get</th>${P.map(([n,p])=>`<th>${n}<b>${p?(narrow?'':'From ')+eur(p):(narrow?'Quote':'Custom quote')}</b></th>`).join('')}</tr></thead>`
+`<tbody>${INFO.map(([n,v])=>`<tr><td>${n}</td>${v.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody>`
+G.map(([n,inc,items],i)=>`<tbody><tr class="g"><td><button aria-expanded="false">▸ ${n}</button></td>${inc.map(v=>`<td>${mark(v)}</td>`).join('')}</tr>${items.map(it=>{const [x,own]=Array.isArray(it)?it:[it,inc];return `<tr class="i" hidden><td>${x}</td>${own.map(v=>`<td>${mark(v)}</td>`).join('')}</tr>`}).join('')}</tbody>`).join('')
+`</table>`;
$('#rp-two').onclick=()=>{const on=$('#rp-two').getAttribute('aria-pressed')!='true';$('#rp-two').setAttribute('aria-pressed',on);$('#rp-two').textContent=on?'Show single-floor prices':'Show two-floor prices';
 document.querySelectorAll('#rp thead b').forEach((b,i)=>{const p=P[i][1];if(p)b.textContent=(narrow?'':'From ')+eur(on?p*1.35:p)})};
document.querySelectorAll('#rp tr.g button').forEach(btn=>btn.onclick=()=>{const o=btn.getAttribute('aria-expanded')!='true';btn.setAttribute('aria-expanded',o);btn.textContent=(o?'▾':'▸')+btn.textContent.slice(1);btn.closest('tbody').querySelectorAll('tr.i').forEach(r=>r.hidden=!o)});
const panel=$('#rp'),tab=$('#rp-tab');
function open(o){if(!o)document.querySelectorAll('#rp tr.g button[aria-expanded=true]').forEach(b=>b.click());
 panel.classList.toggle('open',o);tab.classList.toggle('open',o);tab.setAttribute('aria-expanded',o)}
const shut=()=>{open(false);tab.focus()};
tab.onclick=()=>{const o=!panel.classList.contains('open');open(o);if(o)setTimeout(()=>$('#rp-x').focus(),50)};
$('#rp-x').onclick=shut;
document.querySelectorAll('[data-rp-open]').forEach(b=>b.onclick=()=>{open(true);setTimeout(()=>$('#rp-x').focus(),50)});
$('#rp .rp-cta').onclick=()=>open(false);
addEventListener('keydown',e=>{if(e.key=='Escape'&&panel.classList.contains('open'))shut()});
tab.hidden=false;
})();
