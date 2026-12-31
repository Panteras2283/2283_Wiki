// Dibujos de la página Tornillos y su ficha de referencia rápida.
// La ficha no trae números: los lee de las tres tablas de la página, en orden (brocas, llaves, "se confunden"). Si cambias una tabla, vuelve a exportar img/ficha-*.png.
{
const {R,T,L,C,P,FIG,ES,tr,fondo,vista,el,cells,EN}=WIKI,{O,t,fl,viga,ojo,bien,mal,cab,ROJO,GRIS,NAR,AZ,G}=P;
Object.assign(ES,{"Which drill":"Qué broca","Which key":"Qué llave","Don’t mix it up with":"No lo confundas con","and":"y","10 mm":"10 mm","Diameter":"Diámetro","32 threads per inch":"32 hilos por pulgada","Length: 1 inch":"Largo: 1 pulgada","Length: 20 mm":"Largo: 20 mm","0.8 mm between threads":"0.8 mm entre hilos","Good":"Bien","Wrong":"Mal","Tap":"Machuelear","Clearance":"De paso","The threads grab":"La rosca agarra","It slides through":"Pasa sin agarrar","1/8″ key":"Llave de 1/8″","3 mm key":"Llave de 3 mm","in a 1/8″ screw":"en un tornillo de 1/8″",
"M5 is thicker: it jams":"El M5 es más grueso: se atora","The other way: loose":"Al revés: flojo","One turn and it jams":"Una vuelta y se atora","It jams":"Se atora","It damages the thread":"Daña la rosca","Too short":"Muy corto","Too long":"Muy largo","Doesn’t reach the nylon":"No llega al nylon","The head doesn’t clamp":"La cabeza no aprieta","Two threads past the nut":"Dos hilos fuera de la tuerca","aluminum":"aluminio","steel":"acero","plate":"placa","screw":"tornillo","nylon":"nylon","old":"usada","new":"nueva","blue":"azul","red":"rojo","heat":"calor","Bumper":"Bumper"});
const ACERO='#8f8f8f',OSC='#6d6d6d',ALU='#c3c7cb',ALUB='#6b6f73',PIEL='#d9a17c',
rosca=(x,y,d,p,l,f=ACERO,b=C)=>{const a=p*.55,r=d/2,n=Math.floor(l/p+1e-6);let u=`M${x} ${y-r+a}`,q='';for(let i=0;i<n;i++){u+=`L${(x+p*(i+.5)).toFixed(1)} ${y-r}L${(x+p*(i+1)).toFixed(1)} ${y-r+a}`;q=`L${(x+p*(i+.5)).toFixed(1)} ${y+r}L${(x+p*i).toFixed(1)} ${y+r-a}`+q}return`<path d="${u}L${x+l} ${y-r+a}V${y+r-a}L${(x+p*n).toFixed(1)} ${y+r-a}${q}z" fill="${f}" stroke="${b}" stroke-width="1.5" stroke-linejoin="round"/>`},
cap=(x,y,d,k)=>{const f=`fill="${OSC}" stroke="${C}" stroke-width="2"`,h=d*.8;return k=='flat'?`<path d="M${x} ${y-h*1.15}L${x+d*.6} ${y-d/2}V${y+d/2}L${x} ${y+h*1.15}z" ${f}/>`:k=='button'?`<path d="M${x} ${y-h*1.15}Q${x-d*.55} ${y-h*.8} ${x-d*.55} ${y}T${x} ${y+h*1.15}z" ${f}/>`:`<rect x="${x-(k=='hex'?d*.62:d)}" y="${y-h}" width="${k=='hex'?d*.62:d}" height="${h*2}" rx="3" ${f}/>`+(k=='hex'?L(`M${x-d*.62} ${y-h*.35}H${x}M${x-d*.62} ${y+h*.35}H${x}`,C,2):'')},
tor=(x,y,d,p,l,k='cap')=>(k=='flat'?rosca(x+d*.55,y,d,p,l-d*.55):rosca(x,y,d,p,l))+cap(x,y,d,k),
hoyo=(x,y,d,p,l)=>rosca(x,y,d,p,l,'var(--bg)','#444'),
cota=(a,b,y,c)=>L(`M${a} ${y}H${b}M${a} ${y-9}v18M${b} ${y-9}v18`,c,4),
alu=(x,y,w,h)=>R(x,y,w,h,ALU,ALUB,3,2.5),
hexa=(x,y,s,f,b='#222',k=2)=>`<path d="${[0,1,2,3,4,5].map(i=>{const a=(30+60*i)*Math.PI/180,r=s/Math.sqrt(3);return(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('')}z" fill="${f}" stroke="${b}" stroke-width="${k}" stroke-linejoin="round"/>`,
tuerca=(x,y,w=26,h=58)=>R(x,y-h/2,w,h,OSC,C,3,2)+R(x+w,y-h*.42,12,h*.84,AZ,C,3,2),
tubo=(x,y,c)=>`<path d="M${x-7} ${y}L${x} ${y+22}L${x+7} ${y}z" fill="#eee" stroke="#333" stroke-width="2"/>`+R(x-20,y-66,40,66,c,'#222',7,3)+R(x-13,y-50,26,30,'#ffffffcc','none',3),
gota=(x,y,c,s=1)=>`<path class="baja" d="M${x} ${y-13*s}Q${x+11*s} ${y+3*s} ${x} ${y+9*s}Q${x-11*s} ${y+3*s} ${x} ${y-13*s}z" fill="${c}" stroke="#222" stroke-width="1.5"/>`,
taladro=(x,y)=>G(x,y,1,`<path d="M36 26H64L54 88H22z" fill="#2b2b2b" stroke="${GRIS}" stroke-width="3" stroke-linejoin="round"/>`+R(12,84,56,20,NAR,'#8a3a0c',4,3)+R(0,-16,92,44,NAR,'#8a3a0c',9,3)+R(90,-9,26,30,'#333',GRIS,4,3)+L('M116 6H140',GRIS,7)),
giro=(x,y,r,c=AZ)=>fl(`M${x-r} ${y}A${r} ${r} 0 1 1 ${x} ${y+r}`,x-3,y+r,176,c),
cabeza=(x,y,r,s)=>O(x,y,r,OSC,C,3)+hexa(x,y,s,'#1b1b1b','#000',2);

// ficha: 9 unidades por milímetro, siempre, para que un 1/4-20 se vea más grueso que un M3
const mm=s=>{const m=s.match(/(?:(\d+)\/)?(\d+(?:\.\d+)?)/);return(m[1]?m[1]/m[2]:+m[2])*(/["″]/.test(s)?25.4:1)},
deNombre=n=>{const a=n.match(/^#(\d+)-(\d+)/);return a?{d:(.06+.013*a[1])*25.4,p:25.4/a[2]}:null}, // #n mide 0.060 + 0.013 n pulgadas
FAV=['#10-32','1/4-20','M3'],s0=x=>x.textContent.trim(),
leer=()=>{const T3=[...document.querySelectorAll('main table')].slice(0,3),[a,b,c]=T3.map(x=>cells(x).map(r=>r.map(s0))),h=x=>[...x.tHead.rows[0].cells].map(s0),m=c.map(r=>r[0].split(/ (?:y|and) /));
const o=a.map(r=>({n:r[0],broca:r.slice(1,4),d:r[4],p:r[5],llave:(b.find(x=>x[0]==r[0])||[]).slice(1),mez:m.filter(x=>x.includes(r[0])).map(x=>x.find(y=>y!=r[0]))}));
return{h1:h(T3[0]),h2:h(T3[1]),o:[...FAV.map(n=>o.find(x=>x.n==n)).filter(Boolean),...o.filter(x=>!FAV.includes(x.n))]}},
lineas=s=>s.includes(', ')?s.split(', '):s.length>12?[s.slice(0,s.indexOf(' ')),s.slice(s.indexOf(' ')+1)]:[s],
teja=(x,y,s,v,b)=>{const q=lineas(s),m=v.match(/^(\S+) \((.+)\)$/);return R(x,y,106,112,'var(--soft)','none',8)+q.map((z,i)=>T(x+53,y+(q.length>1?16+15*i:24),z,15)).join('')+b+(m?`<text x="${x+53}" y="${y+102}" text-anchor="middle" font-size="23" font-weight="600" fill="currentColor">${m[1]}<tspan font-size="15" font-weight="500" dx="6">${m[2]}</tspan></text>`:T(x+53,y+102,v,23,C,'middle',600))};
const alto=o=>210+112+(o.llave.length?146:0)+(o.mez.length?92:0)+12;
const ficha=(D,o)=>{const S=9,d=mm(o.d),p=mm(o.p),y=112,dib=n=>{const x=D.o.find(z=>z.n==n);return x?{d:mm(x.d),p:mm(x.p)}:deNombre(n)},X=[14,127,240];let v=210,s=R(2,2,356,alto(o)-4,'var(--bg)',C,10,3)+T(18,48,o.n,40,C,'start',600)+T(342,32,D.h1[4]+' '+o.d,16,C,'end')+T(342,53,D.h1[5]+' '+o.p,16,C,'end')+
tor(84,y,d*S,p*S,16*S)+cota(84,174,172,'var(--mut)')+T(188,177,'10 mm',15,'var(--mut)','start')+
O(296,y,d*S/2,ACERO,C,2.5)+['1/4-20','M3'].map(n=>n==o.n?'':`<circle cx="296" cy="${y}" r="${dib(n).d*S/2}" fill="none" stroke="var(--${n=='M3'?'bg':'mut'})" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('')+T(296,177,[`M3`,'1/4-20'].filter(n=>n!=o.n).join(' '+tr('and')+' '),15,'var(--mut)');
const tit=(q,c=C)=>T(18,v-9,q,17,c,'start',600);
s+=tit('Which drill')+[0,1,2].map(i=>{const x=X[i]+53,Y=v+59;return teja(X[i],v,D.h1[i+1],o.broca[i],R(x-38,Y-21,76,43,ALU,ALUB,3,2)+(i?O(x,Y,i==1?17.5:20.5,'#fff','#333',2)+O(x,Y,15,ACERO,'#333',1.5):O(x,Y,12,'#fff','#333',2)+`<circle cx="${x}" cy="${Y}" r="16" fill="none" stroke="#333" stroke-width="2.5" stroke-dasharray="4 3.2"/>`))}).join('');v+=112+34;
if(o.llave.length){const q=3.6;s+=tit('Which key')+[0,1,2].map(i=>{const x=X[i]+53,Y=v+59,k=mm(o.llave[i])*q;return teja(X[i],v,D.h2[i+1],o.llave[i],i<2?O(x,Y,d*q*(i?.94:.82),OSC,C,2)+hexa(x,Y,k,AZ,'#111',1.5):hexa(x,Y,k,OSC,AZ,3.5)+O(x,Y,d*q/2,'var(--soft)',C,1.5))}).join('');v+=112+34}
if(o.mez.length)s+=tit('Don’t mix it up with','var(--red)')+o.mez.map((n,i)=>{const z=dib(n);return rosca(18+172*i,v+29,z.d*S,z.p*S,7*S)+T(92+172*i,v+37,n,24,C,'start',600)}).join('');
return s};
const dice=(D,o)=>`${o.n}. ${D.h1[4]}: ${o.d}. ${D.h1[5]}: ${o.p}. ${o.broca.map((x,i)=>D.h1[i+1]+': '+x).join('. ')}.${o.llave.map((x,i)=>` ${D.h2[i+1]}: ${x}.`).join('')}${o.mez.length?` ${tr('Don’t mix it up with')}: ${o.mez.join(` ${tr('and')} `)}.`:''}`;
// para exportar img/ficha-*.png; en el sitio la reemplaza el selector
FIG.ficha=['0 0 360 572',()=>{if(!document.querySelector('main table'))return'';const D=leer();FIG.ficha[0]='0 0 360 '+alto(D.o[0]);return ficha(D,D.o[0])}];

// medida en pulgadas y en métrico: 11.4 unidades por milímetro
const medir=(a,b,c,d,p,l,x1,x2,x3,dd,pp,ll)=>()=>{const s=11.4,y=176,x=70,w=l*s,g=(i,z)=>`<g class="turno" style="--i:${i}">${z}</g>`;return fondo(464,306)+tor(x,y,d*s,p*s,w)+
g(0,T(x1,56,a,46,'var(--red)','start',600)+L(`M${x+w+16} ${y-d*s/2}v${d*s}M${x+w+8} ${y-d*s/2}h16M${x+w+8} ${y+d*s/2}h16`,'var(--red)',4)+T(Math.min(448,x+w+48),y+d*s/2+28,dd,18,'var(--red)','end',600))+
g(1,T(x2,56,b,46,'var(--blue)','start',600)+L(`M${x+60} ${y-d*s/2-8}v-18H${x+84}`,'var(--blue)',4)+T(x+94,y-d*s/2-20,pp,18,'var(--blue)','start',600))+
g(2,T(x3,56,c,46,'var(--grn)','start',600)+cota(x,x+w,y+78,'var(--grn)')+T(x+w/2,y+108,ll,18,'var(--grn)','middle',600))};
FIG.medir=['-8 -8 464 306',medir('#10','-32','× 1″',4.826,.794,25.4,40,125,206,'4.83 mm','32 threads per inch','Length: 1 inch')];
FIG.metrico=['-8 -8 464 306',medir('M5','× 0.8','× 20',5,.8,20,40,118,244,'5 mm','0.8 mm between threads','Length: 20 mm')];

WIKI.pasos('usos',[
()=>P.kraken(82,42,1.9)+alu(98,20,20,154)+tor(98,64,17,2.8,44)+tor(98,132,17,2.8,44),
()=>R(150,16,112,158,ROJO,'#7d150d',10,4)+t(206,154,'2283',34)+alu(104,16,28,158)+tor(104,78,40,8,126,'hex'),
()=>alu(116,30,12,130)+P.neo550(96,51,2.4)+tor(116,68,9,1.5,26)+tor(116,122,9,1.5,26)],'');

WIKI.pasos('barreno',[
()=>alu(96,46,184,98)+hoyo(94,95,56,9,120)+tor(96,95,56,9,92)+T(150,24,'Tap',20,C,'middle',600)+T(150,176,'The threads grab',18),
()=>alu(96,40,64,110)+R(93,59,70,72,'var(--bg)','none',0)+L('M96 59H160M96 131H160','#444',2.5)+tor(92,95,56,9,150)+T(150,24,'Clearance',20,C,'middle',600)+T(150,176,'It slides through',18)],'',1);

// llave en milímetros en un tornillo en pulgadas: 34 unidades por milímetro
FIG.llavefloja=['-8 -8 464 266',()=>{const c=(x,k,g,a,b,ok)=>O(x,102,86,OSC,C,3)+hexa(x,102,3.175*34,'#f4f4f4','#111',2)+`<g transform="rotate(${g} ${x} 102)">${hexa(x,102,k*34,AZ,'#123a80',2)}</g>`+T(x,214,a,19,C,'middle',600)+(b?T(x,238,b,17):'')+(ok?bien:mal)(x-78,30);return fondo(464,266)+c(110,3.14,0,'1/8″ key','',1)+c(338,3,3.6,'3 mm key','in a 1/8″ screw',0)}];

FIG.roscas=['-8 -8 464 376',()=>fondo(464,376)+[['#10-24',4.826,1.058],['#10-32',4.826,.794],['M5',5,.8],['1/4-20',6.35,1.27]].map(([n,d,p],i)=>{const x=20+i%2*226,y=(i>>1)*180;return T(x+90,y+22,n,23,C,'middle',600)+rosca(x,y+92,d*18,p*18,180)+T(x+90,y+170,p.toFixed(2)+' mm',18)}).join('')];

// dentro: tornillo que entra hasta donde llega; atrás se ve la rosca del barreno
const choque=(ns,nh,ds,dh,ps,ph,ent,y=88,w=150)=>alu(130,y-dh/2-18,w,dh+36)+hoyo(128,y,dh,ph,w-14)+tor(ds+10,y,ds,ps,120+ent-ds)+t(130+w-32,y-dh/2-3,nh,15,'#111')+T(8,y-ds*.8-8,ns,19,C,'start',600);
WIKI.pasos('confunde',[
()=>choque('M5','#10-32',42,35,7,7,14,66)+ojo(136,66,28)+T(150,122,'M5 is thicker: it jams',17,C,'middle',600)+L('M8 131H292','var(--line)',2)+T(8,166,'The other way: loose',17,C,'start',600)+alu(212,136,80,48)+hoyo(210,160,34,5,66)+tor(206,160,22,5,46),
()=>choque('#10-24','#10-32',70,70,16,11.4,18)+ojo(140,88,40)+T(150,174,'One turn and it jams',18,C,'middle',600),
()=>choque('M4','#8-32',68,72,11.6,13.6,26)+ojo(144,88,40)+T(150,174,'It jams',18,C,'middle',600),
()=>choque('M6','1/4-20',68,74,11.6,15.2,58)+L('M150 52l10 8M168 51l9 9M186 52l8 8M150 124l10-8M168 125l9-9M186 124l8-8','var(--red)',4)+ojo(168,88,48)+T(150,174,'It damages the thread',18,C,'middle',600)],'',1);
const dedo=(x,y,g)=>`<g transform="translate(${x} ${y})rotate(${g})">${R(-17,-38,34,48,PIEL,'#7a4a2c',17,3)}<path d="M-10 0Q0 -12 10 0V6Q0 14 -10 6z" fill="#f3d3bf" stroke="#7a4a2c" stroke-width="2"/></g>`;
WIKI.pasos('dedos',[
()=>alu(180,50,104,90)+hoyo(178,95,44,8,90)+tor(112,95,44,8,118)+dedo(90,50,0)+dedo(90,140,180)+fl('M150 44Q168 26 150 14',146,12,200)+bien(270,28),
()=>alu(206,56,80,80)+hoyo(204,96,40,8,66)+G(20,90,.86,taladro(0,0))+tor(180,96,40,6.4,52)+ojo(212,96,34)+mal(270,28)],'');

WIKI.pasos('cabezas',[
()=>tor(118,84,48,8,140)+L('M14 40V84H84',GRIS,17)+L('M14 40V84H84','#444',11)+cota(118,258,152,'var(--red)'),
()=>R(30,14,38,150,NAR,'#8a3a0c',6,3)+fl('M49 116V52',49,46,-90,'#fff')+tor(104,84,48,8,140,'button')+cota(104,244,152,'var(--red)'),
()=>alu(80,20,92,122)+`<path d="M78 42L111 59V109L78 126z" fill="var(--bg)"/>`+tor(80,84,48,8,170,'flat')+cota(80,250,164,'var(--red)')+T(235,40,'82° / 90°',27,C,'middle',600),
()=>R(6,82,40,28,GRIS,'#444',3,3)+R(40,40,70,112,'#9aa0a5','#444',8,3)+R(80,54,32,84,'#55575a','none',2)+tor(110,96,48,8,142,'hex')+cota(110,252,166,'var(--red)')],'');

const placas=(x,y,h=92)=>R(x,y-h/2,26,h,ALU,ALUB,2,2.5)+R(x+26,y-h/2,26,h,ALU,ALUB,2,2.5);
WIKI.pasos('largo',[
()=>placas(84,94)+tuerca(136,94)+tor(84,94,30,6,110)+T(150,28,'Good',21,'var(--grn)','middle',600)+T(150,172,'Two threads past the nut',18),
()=>placas(84,94)+tuerca(136,94)+tor(84,94,30,6,72)+T(150,28,'Too short',21,'var(--red)','middle',600)+T(150,172,'Doesn’t reach the nylon',18),
()=>R(104,48,24,92,ALU,ALUB,2,2.5)+R(128,40,116,108,ALU,ALUB,3,2.5)+hoyo(128,94,30,6,62)+tor(88,94,30,6,102)+`<g class="slow">${L('M96 42V68M96 120v26','var(--red)',5)}</g>`+T(150,28,'Too long',21,'var(--red)','middle',600)+T(150,172,'The head doesn’t clamp',18)],'',1);
WIKI.pasos('suma',[
()=>[48,100].map(x=>R(x,60,52,80,ALU,ALUB,2,2.5)).join('')+R(152,68,52,64,OSC,C,3,2)+R(204,72,20,56,AZ,C,3,2)+tor(48,100,38,7,202)+T(98,170,'1/4',25,C,'middle',600)+T(182,170,'11/64',25,C,'middle',600)+T(262,170,'1/16',25,C,'middle',600)+cota(48,250,44,'var(--red)')+T(149,28,'1/2″',28,'var(--red)','middle',600),
()=>[[10,'aluminum','1.5×',60],[158,'steel','1×',40]].map(([x,n,k,h])=>R(x,66,132,84,n=='steel'?'#a2a7ad':ALU,ALUB,3,2.5)+`<g transform="rotate(90 ${x+34} 66)">${hoyo(x+34,66,40,6.6,h+5)}${tor(x+16,66,40,6.6,h+18)}</g>`+L(`M${x+68} 66v${h}M${x+60} 66h16M${x+60} ${66+h}h16`,'#b3261e',4)+t(x+80,66+h/2+9,k,25,'#111','start')+T(x+66,180,n,26,C,'middle',600)).join(''),
()=>T(36,24,'plate',22,'var(--mut)')+T(252,24,'screw',22,'var(--red)')+[['1/16″',16,'1/4″',65],['1/8″',32,'3/8″',97],['1/4″',65,'1/2″',130]].map(([a,p,b,l],i)=>{const y=58+51*i;return R(162,y-23,76,46,'#1b1b1d',GRIS,3,2)+R(162,y-15,65,30,'#f4f4f4','#777',1,1)+R(162-p,y-23,p,46,ALU,ALUB,1,2)+tor(162-p,y,26,5,l-1)+T(6,y+9,a,23,C,'start',600)+T(244,y+9,b,23,'var(--red)','start',600)}).join('')],'');

const flama=(x,y,s=1)=>`<g transform="translate(${x} ${y})scale(${s})"><path class="onda" style="animation-duration:2.4s" d="M0 0C-26-8-22-36-6-52C-6-38 4-36 4-60C22-44 26-10 0 0z" fill="#f26d23" stroke="#8a3a0c" stroke-width="2"/><path d="M0-3C-11-8-8-22 0-28C8-20 11-8 0-3z" fill="#f0c63c"/></g>`,
marcaT=(x,g)=>cabeza(x,95,38,30)+`<g transform="rotate(${g} ${x} 95)">${L(`M${x} 80V58`,'#f0c63c',9)}</g>`+L(`M${x} 56V34`,'#f0c63c',9);
WIKI.pasos('aprietasi',[
()=>placas(96,100)+tuerca(148,100)+tor(96,100,34,7,118)+T(196,44,'nylon',30,'var(--blue)','middle',600)+L('M190 52L182 70','var(--blue)',4),
()=>[[84,'old'],[222,'new']].map(([x,n],i)=>hexa(x,88,78,OSC,C,3)+O(x,88,i?22:28,AZ,'#123a80',2)+O(x,88,i?15:24,'var(--bg)',C,2)+T(x,176,n,28,C,'middle',600)).join('')+L('M38 42L130 134','#cf2e22',9)+L('M130 42L38 134','#cf2e22',9),
()=>alu(180,84,104,80)+hoyo(178,124,40,7,84)+tor(60,124,40,7,112)+tubo(120,74,AZ)+gota(120,106,AZ,1.1)+T(212,56,'blue',30,'var(--blue)','middle',600),
()=>alu(8,28,284,134)+marcaT(84,0)+marcaT(216,58)+ojo(216,95,52)],'si');
WIKI.pasos('aprietano',[
()=>tubo(76,132,ROJO)+cabeza(208,96,38,30)+flama(208,186,.85)+T(208,40,'heat',30,'var(--red)','middle',600),
()=>R(100,76,184,96,'#9fd0ee66','#5d9cc2',4,3)+cabeza(192,124,24,20)+L('M216 116L240 104L246 88M212 138L236 152L262 150M172 138L148 146L138 164M174 112L150 104L128 110','var(--red)',4)+tubo(64,96,AZ)+gota(64,132,AZ),
()=>alu(214,40,60,120)+tor(190,96,34,6,70)+G(36,92,.86,taladro(0,0))+giro(196,96,42,'#cf2e22')],'no');

const estrella=(x,y,r,f)=>`<path d="${Array.from({length:49},(_,i)=>{const a=i/48*2*Math.PI,q=r*(1+.16*Math.cos(6*a));return(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('')}z" fill="${f}" stroke="#111" stroke-width="2"/>`;
WIKI.pasos('salemal',[
()=>O(84,82,54,OSC,C,3)+O(84,82,25,'#1b1b1b')+estrella(84,82,23,AZ)+O(220,82,54,OSC,C,3)+O(220,82,22,'#1b1b1b')+R(166,75,108,14,'#1b1b1b')+R(172,77,96,10,AZ,'#123a80',2,1.5)+T(84,172,'Torx',28,C,'middle',600),
()=>alu(112,30,62,130)+R(110,74,66,42,'var(--bg)','none',0)+L('M112 74H174M112 116H174','#444',2.5)+tuerca(174,95)+tor(112,95,34,7,122),
()=>placas(116,92)+tuerca(168,92)+tor(116,92,30,6,104)+`<path d="M170 62H202V24Q202 12 186 12T170 24zM170 122H202V178H170z" fill="${GRIS}" stroke="#444" stroke-width="3"/>`+L('M20 130V92H86','#444',15)+L('M20 130V92H86',GRIS,9)+fl('M34 52Q12 66 14 104',14,40,-90).replace('translate(14 40)rotate(-90)','translate(40 48)rotate(-24)')+bien(272,30),
()=>alu(150,40,136,110)+hoyo(148,95,44,8,110)+rosca(104,95,44,8,120)+`<path d="M8 34Q60 26 128 62L122 76H96Q60 58 8 58z" fill="${ROJO}" stroke="#7d150d" stroke-width="3"/><path d="M8 156Q60 164 128 128L122 114H96Q60 132 8 132z" fill="${ROJO}" stroke="#7d150d" stroke-width="3"/>`+giro(222,95,30),
()=>alu(8,52,190,86)+alu(102,40,190,110)+[[132,70],[132,120],[176,70],[176,120]].map(([x,y])=>cabeza(x,y,17,14)).join('')+hexa(246,95,54,OSC,C,3)+O(246,95,20,AZ,'#123a80',2)+O(246,95,14,'#f4f4f4',C,2)],'');

// selector: botones con cada rosca a escala, ficha y hoja para imprimir
vista('tornillo',f=>{const D=leer(),svg=o=>`<svg viewBox="0 0 360 ${alto(o)}" aria-hidden="true">${ficha(D,o)}</svg>`,d=el('torn',`<div class="cuales" role="group" aria-label="${EN?'Screw size':'Medida del tornillo'}">${D.o.map((o,i)=>`<button type="button" aria-pressed="${!i}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="${(mm(o.d)*1.75).toFixed(1)}"/></svg>${o.n}</button>`).join('')}</div><div class="carta"></div><p class="oculto" role="status"></p><button type="button" class="imprime">${EN?'Print all nine':'Imprimir las nueve'}</button><div class="hoja" aria-hidden="true"></div>`),bs=[...d.querySelectorAll('.cuales button')],
pon=i=>{bs.forEach((b,k)=>b.setAttribute('aria-pressed',k==i));d.querySelector('.carta').innerHTML=svg(D.o[i]);d.querySelector('.oculto').textContent=dice(D,D.o[i])};
bs.forEach((b,i)=>b.onclick=()=>pon(i));f.querySelector('.scroll').replaceWith(d);pon(0);
const H=document.documentElement;d.querySelector('.imprime').onclick=()=>{d.querySelector('.hoja').innerHTML=D.o.map(svg).join('');H.classList.add('solohoja');print()};
// en iPhone la hoja se arma después de print(), así que se quita hasta que vuelves a tocar la página
for(const e of['pointerdown','keydown'])addEventListener(e,()=>H.classList.remove('solohoja'),true)});
WIKI.pinta();
}
