// Página de entrada de Fabricación: tarjetas de las guías, selector "Busca tu medida" y piezas de prueba.
// El selector no trae números: los lee de las tablas marcadas con <!-- vista: fabrica -->, una por proceso, en el orden de PLANT.
{
const {EN,R,T,L,C,P,FIG,ES,fondo,vista,el,cells}=WIKI,{O,t,fl,bien,mal,mat,bar,cota,guia,MAT,ROJO,GRIS,NAR,AZ,NEG,cab,G}=P;
Object.assign(ES,{"hole":"barreno","bridge":"puente","to the edge":"a la orilla","slot":"ranura","center to edge":"centro a orilla","flange":"ceja","bend line":"línea de doblez","relief":"alivio","sheet":"lámina","seen from the side":"de lado","flat":"plana","Add to the hole":"Súmale al barreno","M3 screw":"Tornillo M3","#10 screw":"Tornillo #10","Slides":"Desliza","You ask for":"Pides","It arrives":"Llega","It still fits":"Todavía sirve","It doesn’t":"Ya no","Standard":"Estándar","Shop":"Taller","Forum":"Foro","Agreed by everyone":"Acordado por todos","Its own machines":"Sus máquinas","What worked for them":"Lo que les salió","Choose":"Escoge"});
const RO='#a3120b',N='#1b1b1b',B=600,n=s=>parseFloat(String(s).replace(',','.')),sin=s=>String(s).replace(/ ?mm.*/,''),
vent=(x,y,w,h)=>R(x,y,w,h,'var(--bg)',C,6,2.5),num=(x,y,s,a='middle',z=27)=>T(x,y,s,z,RO,a,700),sub=(x,y,s,a='middle')=>t(x,y,s,17,N,a,500);
// una plantilla por proceso: recibe la fila de la tabla y dibuja a escala (px por mm)
const PLANT=[
{vb:[464,392],f:([g,h,o,r,d])=>{const s=12,H=n(h)*s,E=n(o)*s,S=n(r)*s,D=n(d)*s;return mat('alu',0,0,448,376,4)+bar(E+H/2,92,H/2)+cota(0,92,E,92)+num(8,40,sin(o),'start')+sub(8,62,'to the edge','start')+guia(`M${E} 92V150M${E+H} 92V150`,N)+(H>50?cota(E,146,E+H,146):'')+num(E+H/2,178,sin(h))+sub(E+H/2,198,'hole')+
vent(262,36,87-H/2,92)+vent(349+H/2,36,87-H/2,92)+cota(349-H/2,82,349+H/2,82)+num(349,160,sin(h))+sub(349,180,'bridge')+
O(D,290,29.9,'#6d6d6d',N,2.5)+O(D,290,3,'#fff')+cota(0,290,D,290)+num(8,232,sin(d),'start')+sub(8,252,'center to edge','start')+T(D,348,'#10',22,N,'middle',700)+
R(270,276-S/2,150,S,'var(--bg)',C,S/2,2.5)+cota(345,276-S/2,345,276+S/2)+num(345,276+S/2+34,sin(r))+sub(345,276+S/2+54,'slot')}},
{vb:[464,372],f:([g,ce,li,an,fo])=>{const s=9,q=n(g)*s,F=n(ce)*s,K=n(li)*s,A=n(an)*s,Z=n(fo)*s,y=222;return fondo(464,372)+T(2,26,'seen from the side',19,C,'start',B)+T(318,26,'flat',19,C,'middle',B)+
`<path d="M58 ${y-F+q}V${y-q}Q58 ${y+q} ${58+2*q} ${y+q}H150" fill="none" stroke="${MAT.alu[1]}" stroke-width="${q+5}"/><path d="M58 ${y-F+q}V${y-q}Q58 ${y+q} ${58+2*q} ${y+q}H150" fill="none" stroke="${MAT.alu[0]}" stroke-width="${q}"/>`+
guia(`M${58-q/2} ${y-F+q}H18M${58+q} ${y+q*1.5}H18`)+cota(24,y-F+q,24,y+q*1.5)+T(4,y-F-30+q,sin(ce),30,'var(--red)','start',700)+T(4,y-F-11+q,'flange',17,C,'start',500)+T(104,y+q*1.5+30,'t '+sin(g),19,C,'middle',B)+
`<path d="M196 352V${y-14}H${248-A}V${y+Z}H248V48H400V${y+Z}H${400+A}V${y-14}H448V352z" fill="${MAT.alu[0]}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`+
L(`M248 ${y}H400`,'#1f4fb0',3.5,'stroke-dasharray="10 7"')+bar(292,y-K-22,22)+guia(`M292 ${y-K}H340`,N)+cota(330,y-K,330,y)+num(340,y-K/2+9,sin(li),'start')+t(342,y+19,'bend line',14,'#1f4fb0')+
guia(`M248 ${y+Z}H300`,N)+cota(266,y,266,y+Z)+num(266,y+Z+25,sin(fo),'middle',24)+sub(266,y+Z+43,'relief')+(A>20?cota(400,y+Z+14,400+A,y+Z+14):'')+guia(`M400 ${y+Z}v22M${400+A} ${y+Z}v22`,N)+num(400+A/2,y+Z+46,sin(an),'middle',24)+sub(400+A/2-4,y+Z+64,'relief')}},
{vb:[464,292],f:([g,pu,o,h])=>{const s=8,U=n(pu)*s,E=n(o)*s,H=n(h)*s;return mat('mdf',0,0,448,208,4)+bar(E+H/2,96,H/2)+cota(0,96,E,96)+num(8,40,sin(o),'start')+sub(8,62,'to the edge','start')+guia(`M${E} 96V160M${E+H} 96V160`,N)+(H>30?cota(E,156,E+H,156):'')+num(E+H/2+(H>30?0:0),186,sin(h))+T(E+H/2+34,186,'hole',17,N,'start',500)+
vent(438-U-88,40,44,86)+vent(394,40,44,86)+cota(394-U,82,394,82)+num(394-U/2,156,sin(pu))+sub(394-U/2,176,'bridge')+mat('mdf',0,224,200,n(g)*s>60?52:n(g)*s*.55+6,2)+T(214,254,'t '+sin(g),22,C,'start',B)}},
{vb:[464,322],f:([g,su,m3,d,de])=>[['Add to the hole',su,0],['M3 screw',m3,1],['#10 screw',d,2],['Slides',de,3]].map(([a,v,k],i)=>{const x=i%2*228,y=(i>>1)*156,r=[22,17,26,24][k];return R(x,y,220,148,'var(--bg)','var(--line)',10,2)+mat('pla',x+12,y+44,86,86,5)+(k==3?O(x+55,y+87,30,'#fff',C,2.5)+O(x+55,y+87,r,'#8fb0ea','#1f4fb0',2.5):bar(x+55,y+87,r+5)+(k?O(x+55,y+87,r,'#8f8f8f','#333',2):`<circle cx="${x+55}" cy="${y+87}" r="${r-1}" fill="none" stroke="#333" stroke-width="2.5" stroke-dasharray="5 5"/>`))+T(x+110,y+29,a,20,C,'middle',B)+T(x+160,y+98,(k?'':'+')+sin(v).replace('+',''),34,'var(--red)','middle',700)+T(x+160,y+120,'mm',16,'var(--mut)')}).join('')}];
const caja=(p,f)=>`<svg viewBox="-8 -8 ${p.vb.join(' ')}" aria-hidden="true">${p.f(f)}</svg>`;
// imagen para GitHub y para quien no tiene JavaScript: un ejemplo de cada proceso
const EJ=[['3.2','3.2','6.4','3.2','10'],['1.6','10','6.4','1.6','3.7'],['6','6','9','6'],['PLA','0.2','3.4','5.2','0.3']];
FIG.fbmedidas=['-8 -8 944 790',()=>{const q=[[0,0],[480,0],[0,420],[480,420]],W=[EN?'Laser, aluminum 3.2 mm':'Láser, aluminio de 3.2 mm',EN?'Bent 5052, 1.6 mm':'5052 doblado, 1.6 mm',EN?'MDF or acrylic, 6 mm':'MDF o acrílico, 6 mm',EN?'3D print in PLA':'Impresión en PLA'];return fondo(944,790)+PLANT.map((p,i)=>T(q[i][0]+4,q[i][1]+20,W[i],21,C,'start',700)+`<svg x="${q[i][0]-4}" y="${q[i][1]+28}" width="${p.vb[0]*.98}" height="${p.vb[1]*.9}" viewBox="-8 -8 ${p.vb.join(' ')}" preserveAspectRatio="xMinYMin">${p.f(EJ[i])}</svg>`).join('')}];

const foco=(x,y)=>R(x-16,y-34,32,26,'#3a3f45','#8c8c8c',4,2.5)+`<path d="M${x-10} ${y-8}H${x+10}L${x+4} ${y+6}H${x-4}z" fill="#555" stroke="#8c8c8c" stroke-width="2"/>`,
calib=(x,y,s)=>G(x,y,s,R(0,0,170,18,'#aeb6bd','#444',2,2.5)+`<path d="M12 18V86L30 62V18zM96 18V86L78 62V18z" fill="#aeb6bd" stroke="#444" stroke-width="2.5" stroke-linejoin="round"/>`+R(84,-8,72,34,'#8f979e','#444',4,2.5)+R(96,-2,48,20,'#dfe9d0','#444',2,1.5)+t(120,14,'3.3',16,'#111'));
WIKI.pasos('fbguias',[
()=>mat('alu',30,34,240,122)+bar(130,95,24)+cota(130,95,270,95)+t(202,82,'10 mm',28,RO,'middle',700),
()=>mat('alu',30,112,240,18)+foco(150,92)+L('M150 98V112','#ff2d1f',5)+`<path class="slow" d="M150 130l-10 26M150 130l2 30M150 130l14 24" stroke="#f0a51f" stroke-width="4" fill="none" stroke-linecap="round"/>`,
()=>`<path d="M62 36V116Q62 146 92 146H262" fill="none" stroke="${MAT.alu[1]}" stroke-width="25"/><path d="M62 37V116Q62 146 92 146H261" fill="none" stroke="${MAT.alu[0]}" stroke-width="20"/>`+cota(104,36,104,158)+T(120,92,'10 mm',32,'var(--red)','start',700),
()=>mat('mdf',20,112,160,20)+mat('mdf',84,40,20,92)+R(206,46,76,104,MAT.acr[0],MAT.acr[1],4,3)+L('M218 74L236 56M218 92L252 58','#fff',5)+fl('M94 14V24',94,28,90),
()=>R(70,140,160,10,'#333',GRIS,3,2)+[0,1,2,3,4,5,6].map(i=>R(106,130-10*i,88,10,MAT.pla[0],MAT.pla[1],3,2)).join('')+`<path d="M138 30H162V50L154 66H146L138 50z" fill="#d9b36a" stroke="#6a4a08" stroke-width="3" stroke-linejoin="round"/>`+R(132,14,36,18,'#999','#444',3,2),
()=>R(54,58,76,52,'#9fd0ee88',C,20,5)+R(170,58,76,52,'#9fd0ee88',C,20,5)+L('M130 78Q150 64 170 78',C,7)+L('M54 78L26 66M246 78L274 66',C,7)+T(150,156,'PVC',30,'var(--red)','middle',700)+L('M108 146H192','var(--red)',6)],'');

FIG.fbtol=['-8 -8 464 236',()=>fondo(464,236)+mat('alu',20,52,300,62)+cota(20,34,320,34)+T(170,22,'50 mm',26,C,'middle',700)+`<g>${R(296,52,48,62,'#3fa35c99','#14532a',0,2.5)}${L('M320 44V122','#14532a',3)}</g>`+T(360,80,'±0.3',32,'var(--grn)','start',700)+guia('M296 114V150M344 114V150')+cota(296,144,344,144,'',0,0,0,'var(--grn)')+T(292,176,'49.7',24,C,'end',B)+T(348,176,'50.3',24,C,'start',B)+T(320,206,'It arrives',19,'var(--grn)','middle',B)+T(20,144,'You ask for',19,'var(--mut)','start',B)+T(20,172,'50 ±0.3',26,C,'start',700)];
const hoja=(c,s,z)=>R(84,18,100,124,'#fff','#333',4,3)+R(84,18,100,30,c,'#333',4,3)+t(134,40,s,18)+L('M98 68H170M98 86H170M98 104H150','#9aa0a5',5)+z;
WIKI.pasos('fbfuentes',[
()=>hoja('#2b5fb8','ISO',O(196,120,27,'#1b7a3c','#fff',3)+L('M184 121l9 9l16-19','#fff',5))+T(150,176,'Agreed by everyone',21,C,'middle',B),
()=>R(64,70,172,72,'#8f979e','#444',3,3)+`<path d="M64 70V40L107 62V40L150 62V40L193 62V40L236 62V70z" fill="#aeb6bd" stroke="#444" stroke-width="3" stroke-linejoin="round"/>`+R(84,92,30,26,'#f0c63c','#444',2,2)+R(128,92,30,26,'#f0c63c','#444',2,2)+R(178,92,40,50,'#555','#333',2,2)+T(150,176,'Its own machines',21,C,'middle',B),
()=>`<path d="M44 28H176Q190 28 190 42V88Q190 102 176 102H92L66 126V102H44Q30 102 30 88V42Q30 28 44 28z" fill="#e8edf3" stroke="#444" stroke-width="3"/>`+t(110,76,'+0.003″',26,N)+`<path d="M164 70H256Q270 70 270 84V118Q270 132 256 132H250V150L230 132H164Q150 132 150 118V84Q150 70 164 70z" fill="#f6d9c6" stroke="#444" stroke-width="3"/>`+t(210,110,'OK!',26,N)+T(150,178,'What worked for them',21,C,'middle',B)],'',1);

// piezas de prueba: lo que trae cada archivo de prueba/
WIKI.pasos('fbprueba',[
()=>mat('mdf',16,40,268,112)+Array.from({length:11},(_,i)=>L(`M${40+22*i} 62V130`,RO,3)).join('')+L('M40 62H260M40 130H260',RO,3)+cota(40,20,260,20)+T(150,184,'kerf',28,C,'middle',B),
()=>mat('mdf',16,40,268,112)+O(38,96,8,'var(--bg)',C,2)+[2,3,4,5,6,7,8].map((w,i)=>R(72+32*i-w,60,w*2,72,'var(--bg)',C,1,2)).join('')+T(150,184,'slot',28,C,'middle',B),
()=>mat('alu',8,46,284,100)+[0,1,2,3].map(i=>bar(46+69*i,88,25)+Array.from({length:i+1},(_,k)=>O(46+69*i-i*6+12*k,130,3.6,'var(--bg)',C,1.5)).join('')).join('')+T(150,182,'28.45 … 28.60',26,C,'middle',B),
()=>mat('pla',8,56,206,96)+[0,1,2].map(i=>bar(44+66*i,100,20+i*2)+Array.from({length:i+1},(_,k)=>R(38+66*i-i*6+12*k,134,8,8,'#c46a1a',MAT.pla[1],1,1.5)).join('')).join('')+O(254,100,20,MAT.pla[0],MAT.pla[1],3)+R(234,100,40,46,MAT.pla[0],MAT.pla[1],2,3)+fl('M252 52Q196 20 128 62',124,68,128)],'');

// selector
const tbs=[...document.querySelectorAll('table[data-vista=fabrica]')];
if(tbs.length==PLANT.length){const D=tbs.map(b=>({b,caja:b.closest('.ancho'),h:[...b.tHead.rows[0].cells].map(c=>c.textContent.trim()),f:cells(b).map(r=>r.map(c=>c.textContent.trim()))})),tit=D.map(d=>d.caja.querySelector('h3').textContent);let p=0,i=[0,0,0,0];
const d=el('bat fab',`<p class="mut" style="margin:0" id="fab-p">${EN?'How will you make it?':'¿Cómo la vas a hacer?'}</p><div class="casos pr" role="group" aria-labelledby="fab-p">${tit.map((x,k)=>`<button type="button" data-p="${k}">${x}</button>`).join('')}</div><p class="mut" style="margin:0" id="fab-g"></p><div class="casos gr" role="group" aria-labelledby="fab-g"></div><div class="fdib" style="max-width:520px"></div><p class="oculto" role="status"></p>`),$=s=>d.querySelector(s),
pon=(nuevo)=>{const q=D[p],f=q.f[i[p]];if(nuevo){$('#fab-g').textContent=q.h[0];$('.gr').innerHTML=q.f.map((r,k)=>`<button type="button" data-i="${k}">${r[0]}</button>`).join('')}
d.querySelectorAll('.pr button').forEach((b,k)=>b.setAttribute('aria-pressed',k==p));d.querySelectorAll('.gr button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i[p]));$('.fdib').innerHTML=caja(PLANT[p],f);$('.oculto').textContent=q.h.map((h,k)=>h+': '+f[k]).join('. ')};
d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){p=+b.dataset.p;pon(1)}else{i[p]=+b.dataset.i;pon()}});
document.querySelector('svg[data-fig=fbmedidas]')?.closest('figure').remove();D[0].caja.before(d);const g=document.createElement('details');g.innerHTML=`<summary>${EN?'See all the numbers in tables':'Ver todos los números en tablas'}</summary>`;d.after(g);D.forEach(x=>g.append(x.caja));pon(1)}
WIKI.pinta();
}
