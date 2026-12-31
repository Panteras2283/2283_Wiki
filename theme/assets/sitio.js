// Tema, pausa, menú de secciones, animaciones en pantalla, copiar código, pestañas y búsqueda.
{
const $=i=>document.getElementById(i),H=document.documentElement,save=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
$('tema').onclick=()=>{const d=H.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');H.dataset.theme=d=='dark'?'light':'dark';save('tema',H.dataset.theme)};
const q=$('quieto'),lab=()=>q.textContent=H.classList.contains('quieto')?q.dataset.on:q.dataset.off;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)q.hidden=true;lab();q.onclick=()=>{save('quieto',H.classList.toggle('quieto')?'1':'');lab()};
// en el celular, la página actual queda a la vista en la barra de la sección
{const a=document.querySelector('.hermanas [aria-current]');if(a)a.parentNode.scrollLeft+=a.getBoundingClientRect().left-a.parentNode.getBoundingClientRect().left-60}
// lo que se recorre de lado se desvanece en el borde mientras falte algo por ver
{const cajas=[...document.querySelectorAll('.scroll,.hermanas,.secciones')],mira=e=>e.toggleAttribute('data-mas',e.scrollWidth-e.clientWidth-e.scrollLeft>6),ojo=new ResizeObserver(es=>es.forEach(e=>mira(e.target)));for(const e of cajas){ojo.observe(e);e.addEventListener('scroll',()=>mira(e),{passive:true})}}
// los nombres largos de repositorio se parten en los guiones bajos
document.querySelectorAll('main li>a:only-child,main li>a:first-child').forEach(a=>{if(!a.children.length&&/_\w+_/.test(a.textContent))a.innerHTML=a.innerHTML.replace(/_/g,'_<wbr>')});
// las animaciones solo corren cuando se ven
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)));
document.querySelectorAll('[data-vivo]').forEach(e=>io.observe(e));
const nav=document.querySelector('.secciones');
if(nav){const ls=[...nav.children],go=()=>{let c=null;for(const a of ls){const s=$(decodeURIComponent(a.hash.slice(1)));if(s&&s.getBoundingClientRect().top<140)c=a}
if(innerHeight+scrollY>=document.body.scrollHeight-4)c=ls.at(-1);
if(c!=nav._c){nav._c?.classList.remove('aqui');nav._c?.removeAttribute('aria-current');nav._c=c;if(c){c.classList.add('aqui');c.setAttribute('aria-current','true');nav.scrollTo({left:c.offsetLeft-nav.clientWidth/2+c.clientWidth/2})}}};addEventListener('scroll',go,{passive:true});go()}
// copiar un bloque de código con un toque
const ES=H.lang!='en',ico=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,HOJAS=ico('<rect x="9" y="9" width="11" height="12" rx="2"/><path d="M5 15H4V4a1 1 0 0 1 1-1h10v2"/>'),LISTO=ico('<path d="M5 13l5 5L20 7"/>');
const dicho=document.createElement('span');dicho.setAttribute('role','status');dicho.className='oculto';document.body.append(dicho);
document.querySelectorAll('main pre').forEach(p=>{const b=document.createElement('button'),c=document.createElement('div'),di=t=>{b.setAttribute('aria-label',t);b.title=t},normal=()=>{b.innerHTML=HOJAS;b.className='';di(ES?'Copiar':'Copy')};b.type='button';normal();c.className='cod';p.replaceWith(c);c.append(p,b);
b.onclick=async()=>{try{await navigator.clipboard.writeText(p.textContent.trimEnd());b.innerHTML=LISTO;b.className='listo';di(dicho.textContent=ES?'Copiado':'Copied')}catch{getSelection().selectAllChildren(p);di(dicho.textContent=ES?'Seleccionado: cópialo':'Selected: copy it')}clearTimeout(b._t);b._t=setTimeout(()=>{normal();dicho.textContent=''},2000)}});
// pestañas: Windows o Mac, roboRIO o Systemcore. La elección se recuerda y cambia toda la página
const grupos=[...document.querySelectorAll('.pestanas')],leer=k=>{try{return localStorage.getItem(k)}catch{}},elige=(g,v)=>grupos.filter(x=>x.dataset.grupo==g).forEach(x=>{const o=[...x.children].filter(e=>e.dataset.opcion),y=o.some(e=>e.dataset.opcion==v)?v:o[0].dataset.opcion;o.forEach(e=>e.hidden=e.dataset.opcion!=y);x.querySelectorAll('.elige button').forEach(b=>b.setAttribute('aria-pressed',b.value==y))});
grupos.forEach(x=>{const o=[...x.children];if(o.length<2)return;const f=document.createElement('div');f.className='elige';f.setAttribute('role','group');f.setAttribute('aria-label',x.dataset.grupo=='so'?(ES?'Sistema operativo':'Operating system'):(ES?'Controlador':'Controller'));for(const e of o){const p=e.querySelector(':scope>p'),b=document.createElement('button');b.type='button';b.value=e.dataset.opcion;b.textContent=p.textContent;p.hidden=true;b.onclick=()=>{const y=x.getBoundingClientRect().top;elige(x.dataset.grupo,b.value);save('ver-'+x.dataset.grupo,b.value);scrollBy(0,x.getBoundingClientRect().top-y)};f.append(b)}x.prepend(f)});
elige('so',leer('ver-so')||(/Mac OS X|Linux/.test(navigator.userAgent)&&!/iPhone|iPad|Android/.test(navigator.userAgent)?'mac':'win'));elige('robot',leer('ver-robot')||'rio');
const d=$('busca'),inp=d.querySelector('input'),res=$('res'),base=document.body.dataset.base+'/',en=H.lang=='en',norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);let docs;
const open=async()=>{d.showModal();inp.select();if(!docs)try{docs=(await(await fetch(base+'search/search_index.json')).json()).docs.filter(x=>x.location.startsWith('en/')==en&&x.text).map(x=>({...x,t:norm(x.title),b:norm(x.text),z:norm(x.text).replace(/\s+/g,'')}));find()}catch{}};
$('buscar').onclick=open;addEventListener('keydown',e=>{if(e.key=='/'&&!d.open&&!e.target.matches('input,textarea')){e.preventDefault();open()}});
d.addEventListener('click',e=>{if(e.target==d||e.target.closest('#res a'))d.close()});d.querySelector('form').onsubmit=e=>{if(e.submitter&&document.activeElement==inp){e.preventDefault();res.querySelector('a')?.click()}};
const find=()=>{const w=norm(inp.value).split(/\s+/).filter(Boolean);if(!w.length||!docs){res.innerHTML='';return}
const hit=docs.filter(x=>w.every(k=>x.t.includes(k)||x.b.includes(k)||/[^\p{L}\d]/u.test(k)&&x.z.includes(k))).map(x=>[w.reduce((s,k)=>s+(x.t.includes(k)?10:0),x.location.includes('#')?1:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,12);
res.innerHTML=hit.map(([,x])=>{const n=x.text.normalize('NFC'),i=Math.max(0,x.b.indexOf(w[0])),a=Math.max(0,i-50),c=n.slice(a,a+150);const m=x.b.includes(w[0])?i-a:-1;return`<a href="${esc(base+x.location)}"><b>${x.title}</b><span>${a?'…':''}${m<0?esc(c):esc(c.slice(0,m))+'<mark>'+esc(c.slice(m,m+w[0].length))+'</mark>'+esc(c.slice(m+w[0].length))}…</span></a>`}).join('')||esc(res.dataset.nada)};
inp.oninput=find;
}
