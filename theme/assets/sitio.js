// Tema, pausa, menú de secciones, animaciones en pantalla y búsqueda.
{
const $=i=>document.getElementById(i),H=document.documentElement,save=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
$('tema').onclick=()=>{const d=H.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');H.dataset.theme=d=='dark'?'light':'dark';save('tema',H.dataset.theme)};
const q=$('quieto'),lab=()=>q.textContent=H.classList.contains('quieto')?q.dataset.on:q.dataset.off;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)q.hidden=true;lab();q.onclick=()=>{save('quieto',H.classList.toggle('quieto')?'1':'');lab()};
// las animaciones solo corren cuando se ven
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)));
document.querySelectorAll('[data-vivo]').forEach(e=>io.observe(e));
const nav=document.querySelector('.secciones');
if(nav){const ls=[...nav.children],go=()=>{let c=null;for(const a of ls){const s=$(decodeURIComponent(a.hash.slice(1)));if(s&&s.getBoundingClientRect().top<140)c=a}
if(innerHeight+scrollY>=document.body.scrollHeight-4)c=ls.at(-1);
if(c!=nav._c){nav._c?.classList.remove('aqui');nav._c?.removeAttribute('aria-current');nav._c=c;if(c){c.classList.add('aqui');c.setAttribute('aria-current','true');nav.scrollTo({left:c.offsetLeft-nav.clientWidth/2+c.clientWidth/2})}}};addEventListener('scroll',go,{passive:true});go()}
const d=$('busca'),inp=d.querySelector('input'),res=$('res'),base=document.body.dataset.base+'/',en=H.lang=='en',norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);let docs;
const open=async()=>{d.showModal();inp.select();if(!docs)try{docs=(await(await fetch(base+'search/search_index.json')).json()).docs.filter(x=>x.location.startsWith('en/')==en&&x.text).map(x=>({...x,t:norm(x.title),b:norm(x.text)}));find()}catch{}};
$('buscar').onclick=open;addEventListener('keydown',e=>{if(e.key=='/'&&!d.open&&!e.target.matches('input,textarea')){e.preventDefault();open()}});
d.addEventListener('click',e=>{if(e.target==d||e.target.closest('#res a'))d.close()});d.querySelector('form').onsubmit=e=>{if(e.submitter&&document.activeElement==inp){e.preventDefault();res.querySelector('a')?.click()}};
const find=()=>{const w=norm(inp.value).split(/\s+/).filter(Boolean);if(!w.length||!docs){res.innerHTML='';return}
const hit=docs.filter(x=>w.every(k=>x.t.includes(k)||x.b.includes(k))).map(x=>[w.reduce((s,k)=>s+(x.t.includes(k)?10:0),x.location.includes('#')?1:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,12);
res.innerHTML=hit.map(([,x])=>{const n=x.text.normalize('NFC'),i=Math.max(0,x.b.indexOf(w[0])),a=Math.max(0,i-50),c=n.slice(a,a+150);const m=x.b.includes(w[0])?i-a:-1;return`<a href="${esc(base+x.location)}"><b>${x.title}</b><span>${a?'…':''}${m<0?esc(c):esc(c.slice(0,m))+'<mark>'+esc(c.slice(m,m+w[0].length))+'</mark>'+esc(c.slice(m+w[0].length))}…</span></a>`}).join('')||esc(res.dataset.nada)};
inp.oninput=find;
}
