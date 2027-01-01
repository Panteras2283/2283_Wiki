// Dibujos de la página Lámina doblada. t es el grueso, r el radio por dentro. Las medidas salen de las tablas de docs/fabricacion/lamina.
// Donde dice "a escala" en el código, cambia el número y la escala juntos.
{
const {R,T,L,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,fl,bien,mal,ojo,cota,guia,G,MAT}=P;
Object.assign(ES,{"at least":"mínimo","Our minimum flange":"Nuestra ceja mínima","Measure on the outside":"Mide por fuera","14 gauge aluminum":"Aluminio calibre 14","Right":"Bien","Wrong":"Mal","It rests on both sides":"Se apoya en los dos lados","It falls into the V":"Se cae dentro de la V","sheet":"lámina","Sheet":"Lámina","our 10 mm":"nuestros 10 mm","Shop asks (mm)":"Pide el taller (mm)","Hand brake":"Dobladora de mano","It bends evenly":"Dobla parejo","It cracks on the outside":"Se agrieta por fuera",
"1.6 sheet":"lámina 1.6","2.3 sheet":"lámina 2.3","3.2 sheet":"lámina 3.2","4.8 sheet":"lámina 4.8","6.35 sheet":"lámina 6.35","Mild steel":"Acero suave","Stainless":"Inoxidable","Same 1.6 mm sheet":"La misma lámina de 1.6 mm","Flat":"Plana","Bent":"Doblada","bend line":"línea de doblez","It ends up inside the curve":"Queda dentro de la curva","hole":"barreno","It stays round":"Queda redondo","It turns into an egg":"Queda como huevo","slot":"ranura","curve":"curva","inside face":"cara de adentro",
"1.6 mm with R 1.6: 8 mm":"1.6 mm con R 1.6: 8 mm","flange":"ceja","base":"base","min 1.5 mm":"mín. 1.5 mm","1.6 mm sheet: 3.7 mm deep":"lámina de 1.6 mm: fondo de 3.7 mm","Clean corner":"Esquina limpia","It tears":"Se rasga","It clears the punch":"Libra el punzón","It hits the punch":"Choca con el punzón","punch":"punzón","Hem":"Dobladillo","1.6 mm sheet":"lámina de 1.6 mm","never in 6061":"nunca en 6061","As exact as the laser":"Exactos como el láser","It moves ± 0.8 mm":"Se mueve ± 0.8 mm",
"Across the grain":"Cruza la fibra","Along the grain: it cracks":"A lo largo: se agrieta","opens 1.5° to 2.5°":"se abre 1.5° a 2.5°","exaggerated":"exagerado","The sheet, flat":"La lámina, plana","your shop’s R":"el R de tu taller","your shop’s, or 0.42":"el de tu taller, o 0.42","or more":"o más","it starts at 0.45: change it":"trae 0.45: cámbialo","ask for it":"pregúntalo","1.63 mm, our sheet":"1.63 mm, nuestra lámina","10 mm, on the outside":"10 mm, por fuera","in 5052 aluminum":"en aluminio 5052"});
const NEGRO='#15171a',RO='#b3261e',AZF='#1f4fae',ACE='#6f767d',S=Math.SQRT1_2,B=600,f1=x=>+x.toFixed(1),
// L doblada vista de canto: esquina de AFUERA en (x,y), lados de largo a (en x) y b (en y) medidos por fuera, hacia sx y sy
ele=(x,y,a,b,g,r,sx=1,sy=-1,m='alu',k=2.5)=>{const o=r+g,w=sx*sy>0?0:1,X=v=>f1(x+sx*v),Y=v=>f1(y+sy*v);return`<path d="M${X(a)} ${y}H${X(o)}A${o} ${o} 0 0 ${w} ${x} ${Y(o)}V${Y(b)}H${X(g)}V${Y(o)}A${r} ${r} 0 0 ${1-w} ${X(o)} ${Y(g)}H${X(a)}z" fill="${MAT[m]?MAT[m][0]:m}" stroke="${MAT[m]?MAT[m][1]:'#55595e'}" stroke-width="${k}" stroke-linejoin="round"/>`},
// tira de lámina de canto que sigue una línea central; e cierra las dos puntas
tira=(d,g,e='',m='alu')=>`<path d="${d}" fill="none" stroke="${MAT[m][1]}" stroke-width="${g+2.5}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${MAT[m][0]}" stroke-width="${g-2.5}" stroke-linejoin="round"/>`+L(e,MAT[m][1],2.5),
punta=(x1,y1,x2,y2,c='var(--red)')=>{const g=Math.atan2(y2-y1,x2-x1)*180/Math.PI;return L(`M${x1} ${y1}L${f1(x2-5*Math.cos(g*Math.PI/180))} ${f1(y2-5*Math.sin(g*Math.PI/180))}`,c,3.5,'style="stroke-linecap:butt"')+`<path d="M0 0L-12 -6.5V6.5z" fill="${c}" transform="translate(${x2} ${y2})rotate(${f1(g)})"/>`},
raya=(d,c='var(--blue)')=>L(d,c,3.5,'stroke-dasharray="11 7"'),
grieta=(d,k=3.5)=>L(d,'#7d150d',k),
bueno=(s)=>bien(24,24)+T(50,31,s,19,'var(--grn)','start',B),malo=(s)=>mal(24,24)+T(50,31,s,19,'var(--red)','start',B),
// dado en V y punzón: v es la mitad de la abertura
dado=(x,y,v,f=188)=>`<path d="M${x-v-46} ${y}H${x-v}L${x} ${f1(y+v*1.09)}L${x+v} ${y}H${x+v+46}V${f}H${x-v-46}z" fill="${ACE}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>`,
punzon=(x,y,w,y0=42)=>`<path d="M${x-w} ${y0}H${x+w}V${f1(y-w*1.6)}L${x+4} ${y-5}Q${x} ${y} ${x-4} ${y-5}L${x-w} ${f1(y-w*1.6)}z" fill="${ACE}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>`;

// 10 mm a escala: 14 unidades por milímetro, lámina de 1.63
FIG.doceja=['-8 -8 464 318',()=>fondo(464,318)+T(8,28,'Our minimum flange',23,C,'start',B)+ele(206,246,234,140,22.8,20)+guia('M200 106H150M200 246H150')+cota(164,106,164,246)+T(146,158,'at least',21,'var(--red)','end',B)+T(148,204,'10 mm',46,'var(--red)','end',700)+
T(206,286,'Measure on the outside',21,C,'middle',B)+punta(400,188,400,219,C)+punta(400,270,400,249,C)+T(446,150,'1.63 mm',26,C,'end',B)+T(446,176,'14 gauge aluminum',18,C,'end')+T(242,122,'flange',21,C,'start',B)];

// dado en V de 12 mm a escala, 11 unidades por milímetro
WIKI.pasos('dodado',[
()=>dado(150,104,66)+punzon(150,138,24)+`<g transform="translate(150 170)rotate(-45)">${ele(0,0,165,110,18,14)}</g>`+bueno('It rests on both sides')+T(6,82,'10 mm',21,'var(--red)','start',700)+O(84,104,5,'#1b7a3c','#fff',2)+O(216,104,5,'#1b7a3c','#fff',2),
()=>dado(150,104,66)+punzon(150,122,24)+(()=>{const a=33.7*Math.PI/180,b=28.6*Math.PI/180,x=150,y=148,q=(l,g,s,n)=>`${f1(x+s*l*Math.cos(g)-s*n*Math.sin(g))} ${f1(y-l*Math.sin(g)-n*Math.cos(g))}`;return`<path d="M${q(150,a,1,0)}L${q(16,a,1,0)}Q${x} ${y} ${q(16,b,-1,0)}L${q(55,b,-1,0)}L${q(55,b,-1,18)}L${q(20,b,-1,18)}Q${x} ${y-21} ${q(20,a,1,18)}L${q(150,a,1,18)}z" fill="${MAT.alu[0]}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`})()+ojo(103,116,22)+malo('It falls into the V')],'',1);

// a escala, 8 unidades por milímetro: largo de la ceja y grueso de la lámina
FIG.dobarras=['-8 -8 464 412',()=>{const X=110,s=8;let y=62;return fondo(464,412)+T(2,22,'Sheet',18,'var(--mut)','start',B)+T(448,22,'Shop asks (mm)',18,'var(--mut)','end',B)+[[1.6,8.5],[2.3,12],[3.2,14],[4.8,22],[6.35,35],[1.6,25,1]].map(([g,l,m])=>{const h=g*s,c=y+(m?22:0)+h/2,e=Math.max(l,10)*s+X,r=(m?T(X+92,y+10,'Hand brake',19,C,'start',B):T(38,c+8,g,23,C,'start',B))+P[l<=10?'bien':'mal'](15,c)+R(X,c-h/2,l*s,h,MAT.alu[0],MAT.alu[1],1,2.5)+(l>10?R(X+10*s,c-h/2,(l-10)*s,h,'#e0483d',MAT.alu[1],1,2.5):'')+T(e+10,c+9,l,26,C,'start',700);y+=h+(m?0:28);return r}).join('')+L(`M${X+80} 44V396`,'var(--grn)',4)+T(X+80,38,'our 10 mm',18,'var(--grn)','middle',700)}];

WIKI.pasos('domat',[
()=>ele(96,164,190,112,36,34)+t(200,155,'5052-H32',26,NEGRO,'middle',700)+bueno('It bends evenly'),
()=>ele(96,164,190,112,36,34)+t(218,155,'6061-T6',26,NEGRO,'middle',700)+[118,135,152].map(a=>{const q=(r,g)=>`${f1(166+r*Math.cos(g*Math.PI/180))} ${f1(94+r*Math.sin(g*Math.PI/180))}`;return`<path d="M${q(71.5,a-4)}L${q(60,a-3)}L${q(44,a+1)}L${q(58,a+2)}L${q(71.5,a+4)}" fill="var(--bg)" stroke="#7d150d" stroke-width="3" stroke-linejoin="round"/>`}).join('')+ojo(122,139,32)+malo('It cracks on the outside')],'',1);

// radios a escala, 6 unidades por milímetro. El círculo es el que cabe adentro
const radio=(x,y,s,g,r,a,n,m='alu',v=0)=>{const q=(g+r)*s,R0=r*s;return ele(x,y,a,a,g*s,R0,1,-1,m)+`<circle cx="${f1(x+q)}" cy="${f1(y-q)}" r="${f1(R0)}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="5 4"/>`+(v?punta(f1(x+q),f1(y-q),f1(x+q-R0*S),f1(y-q+R0*S)):'')+n};
FIG.doradio=['-8 -8 464 400',()=>fondo(464,400)+[[4,150,1.6,1.6,66],[154,150,2.3,2.3,76],[308,150,3.2,3.2,88],[4,350,4.8,7.1,124],[222,350,6.35,9.5,150]].map(([x,y,g,r,a],i)=>radio(x,y,6,g,r,a,T(x,y+28,g+' sheet',18,C,'start',B)+T(x+(g+2*r)*6+8,y-(g+r)*6+(i<3?2:8),'R '+r,i<3?23:25,'var(--red)','start',700),'alu',i>2)).join('')+T(0,24,'in 5052 aluminum',20,C,'start',B)+T(448,24,'mm',18,'var(--mut)','end')];
FIG.doradmat=['-8 -8 464 272',()=>fondo(464,272)+T(0,24,'Same 1.6 mm sheet',20,C,'start',B)+[['5052','1.6','1 × t',1.6,'alu'],['Mild steel','1.6','1 × t',1.6,'ace'],['Stainless','2.4','1.5 × t',2.4,'#dfe3e6'],['6061-T6','5.6','3.5 × t',5.6,'alu']].map(([n,v,k,r,m],i)=>{const x=4+114*i;return radio(x,182,8,1.6,r,84,'',m)+T(x,60,n,18,i>2?'var(--red)':C,'start',B)+T(x,216,'R '+v,24,'var(--red)','start',700)+T(x,242,k,18,C,'start')+(i>2?mal(x+86,222):'')}).join('')];

// plana y doblada a la misma altura, 14 unidades por milímetro en lámina de 1.6. De la línea de doblez a la cara de afuera hay medio descuento: 1.22 mm
FIG.dolinea=['-8 -8 464 344',()=>{const y=255,h=165,yb=272;return fondo(464,344)+T(98,28,'Flat',21,C,'middle',B)+T(350,28,'Bent',21,C,'middle',B)+R(10,48,186,272,...MAT.alu,2,2.5)+P.bar(72,130,35)+raya(`M10 ${y}H196`,AZF)+t(104,282,'bend line',19,AZF)+cota(72,h,72,y,'≥ 4 × t',88,220,27,RO,'start')+
ele(262,yb,186,yb-48,22,20)+R(259,95,28,70,'var(--soft)','none',0)+L('M262 95H284M262 165H284',MAT.alu[1],2.5)+guia(`M200 ${h}H256M200 95H256`)+T(298,136,'hole',19,C,'start')+L(`M264 270L284 250`,AZF,5)+L('M286 247L318 214','var(--blue)',2.5)+T(300,204,'bend line',19,'var(--blue)','start',B)+T(448,310,'It ends up inside the curve',17,C,'end')}];

const cara=(b)=>()=>R(56,48,188,126,...MAT.alu,2,2.5)+`<rect x="57" y="144" width="186" height="29" fill="#0002"/>`+raya('M44 158H256',AZF)+(b?`<path d="M150 88C172 88 178 104 178 118C178 142 166 160 150 160S122 142 122 118C122 104 128 88 150 88z" fill="var(--bg)" stroke="${C}" stroke-width="2.5"/>`+punta(150,126,150,152)+malo('It turns into an egg'):P.bar(150,84,26)+cota(150,110,150,158,'≥ 4 × t',164,137,21,RO,'start')+bueno('It stays round'));
WIKI.pasos('dohuevo',[cara(0),cara(1)],'',1);

// ranura vista de frente, por dentro: 22 unidades son el grueso y también el radio
FIG.doranura=['-8 -8 464 346',()=>fondo(464,346)+R(20,20,330,230,...MAT.alu,2,2.5)+R(21,228,328,22,'#0002','none',0)+R(20,250,330,22,'#aeb3b8',MAT.alu[1],2,2.5)+R(110,84,206,44,'var(--soft)',C,22,2.5)+T(213,113,'slot',20)+`<text x="30" y="246" font-size="17" fill="${NEGRO}" font-weight="600">${tr('curve')}</text>`+t(185,267,'base',16,NEGRO)+cota(140,140-12,140,228,'4 × t',154,186,24,RO,'start')+guia('M316 128H396M350 250H396')+cota(384,128,384,250)+T(396,182,'4 × t',23,'var(--red)','start',700)+T(396,208,'+ R',23,'var(--red)','start',700)+T(346,293,'inside face',18,C,'end',B)+punta(362,288,362,254,C)+T(20,326,'1.6 mm with R 1.6: 8 mm',20,C,'start',B)];

// alivio en plano, a escala: 14 unidades por milímetro en lámina de 1.6 con R de 1.6
FIG.doalivio=['-8 -8 464 340',()=>fondo(464,340)+`<path d="M4 186H86V255H108V16H316V255H338V186H444V312H4z" fill="${MAT.alu[0]}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`+t(212,80,'flange',22,NEGRO)+raya('M108 203H316',AZF)+t(212,194,'bend line',18,AZF)+guia('M108 255H180',NEGRO)+cota(132,203,132,255,'t + R + 0.5 mm',146,238,22,RO,'start')+t(224,296,'1.6 mm sheet: 3.7 mm deep',19,NEGRO)+guia('M316 180V130M338 180V130')+cota(316,146,338,146)+T(348,142,'≥ t',26,'var(--red)','start',700)+T(348,166,'min 1.5 mm',17,'var(--red)','start',B)];

// base acostada y ceja de pie, en perspectiva: x a lo largo, y hacia el fondo, z hacia arriba
const iso=(x,y,z)=>`${f1(24+x*.98+y*.62)} ${f1(168-y*.5-z)}`,pl=(a,f=MAT.alu[0])=>`<path d="M${a.map(p=>iso(...p)).join('L')}z" fill="${f}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`;
const pieza=b=>()=>pl([[0,0,0],[190,0,0],[190,0,-9],[0,0,-9]],'#9aa0a6')+pl([[190,0,0],[190,96,0],[190,96,-9],[190,0,-9]],'#868c92')+
(b?pl([[0,0,0],[190,0,0],[190,96,0],[0,96,0]]):pl([[0,0,0],[190,0,0],[190,96,0],[152,96,0],[152,62,0],[142,62,0],[142,82,0],[48,82,0],[48,62,0],[38,62,0],[38,96,0],[0,96,0]]))+
pl([[142,82,0],[142,82,62],[148,90,62],[148,90,0]],'#868c92')+pl([[48,82,62],[142,82,62],[148,90,62],[54,90,62]],'#d9dcdf')+pl([[48,82,0],[142,82,0],[142,82,62],[48,82,62]],'#b4b9be')+
(b?grieta(`M${iso(48,82,12)}L${iso(44,80,2)}L${iso(47,70,0)}L${iso(38,64,0)}L${iso(40,54,0)}M${iso(142,82,12)}L${iso(147,80,2)}L${iso(143,70,0)}L${iso(152,64,0)}L${iso(149,54,0)}`,4.5)+ojo(...iso(43,68,2).split(' '),22)+ojo(...iso(147,68,2).split(' '),22)+malo('It tears'):bueno('Clean corner'));
WIKI.pasos('dorasga',[pieza(0),pieza(1)],'',1);

// canal U a escala: por dentro 2 a 1
const U=(x,y,b,h,g)=>`M${x-g/2} ${y-h}V${y-g/2-10}Q${x-g/2} ${y-g/2} ${x-g/2+10} ${y-g/2}H${x+b+g/2-10}Q${x+b+g/2} ${y-g/2} ${x+b+g/2} ${y-g/2-10}V${y-h}`;
FIG.docanal=['-8 -8 464 178',()=>fondo(464,178)+tira(U(142,136,220,110,16),16,'M126 26h16M362 26h16')+cota(142,78,362,78,'≥ 2 × h',252,64,32)+guia('M120 26H84M120 136H84')+cota(98,26,98,136,'h',78,92,32)+T(252,160,'base',19,C,'middle',B)+T(388,90,'flange',19,C,'start',B)];
const choca=(b,h,m)=>()=>{const x=150-b*S,y=168-b*S;const q=10,p=tira(`M${f1(x+h*S)} ${f1(y-h*S)}L${f1(x+q*S)} ${f1(y-q*S)}Q${f1(x)} ${f1(y)} ${f1(x+q*S)} ${f1(y+q*S)}L${150-8} 160Q150 168 158 160L${f1(150+62*S)} ${f1(168-62*S)}`,10,`M${f1(x+h*S-3.5)} ${f1(y-h*S-3.5)}l7 7M${f1(146.5+62*S)} ${f1(164.5-62*S)}l7 7`);return dado(150,139,36)+punzon(150,157,18,42)+p+(m?ojo(136,66,24)+malo('It hits the punch'):bueno('It clears the punch'))};
WIKI.pasos('dochoca',[choca(112,56,0),choca(88,86,1)],'',1);

// dobladillo con t de 20; la Z a escala, 9 unidades por milímetro en lámina de 1.6
FIG.dopliega=['-8 -8 464 262',()=>fondo(464,262)+T(4,24,'Hem',21,C,'start',B)+tira('M4 176H172A20 20 0 0 0 172 136H122',20,'M4 166v20M122 126v20')+guia('M122 120V84M202 150V84')+cota(122,96,202,96,'≥ 4 × t',150,76,25)+guia('M118 146H84M118 166H84')+cota(92,146,92,166,'≥ t',80,140,25,'var(--red)','end')+T(4,220,'never in 6061',18,'var(--red)','start',B)+
L('M226 4V240','var(--line)',2)+T(242,24,'Z',21,C,'start',B)+tira('M242 183H326Q336 183 336 173V103Q336 93 346 93H444',14.4,'M242 175.8v14.4M444 85.8v14.4')+guia('M330 85.8H282')+cota(296,85.8,296,175.8)+T(296,72,'≥ 10 mm',25,'var(--red)','middle',700)+T(242,220,'1.6 mm sheet',18,C,'start',B)];

WIKI.pasos('doexacto',[
()=>`<g opacity=".4">${[-7,7].map(g=>`<g transform="rotate(${g} 82 146)">${R(74,34,16,104,'#c3c7cb','#6b6f73',2,2)}</g>`).join('')}</g>`+ele(74,154,150,120,16,14)+T(112,96,'90° ± 1°',34,'var(--red)','start',700),
()=>ele(60,130,190,86,16,14)+guia('M60 134V172M250 134V172')+cota(60,162,250,162)+T(166,92,'± 0.4 mm',34,'var(--red)','middle',700),
()=>tira(U(66,130,168,84,16),16,'M50 46h16M234 46h16')+guia('M50 134V172M250 134V172')+cota(50,162,250,162)+T(150,92,'± 0.8 mm',32,'var(--red)','middle',700)],'');
WIKI.pasos('doagrupa',[
()=>`<path d="M20 146L52 96H280L248 146z" fill="${MAT.alu[0]}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`+R(20,146,228,10,'#9aa0a6',MAT.alu[1],1,2.5)+[96,196].map(x=>`<ellipse cx="${x}" cy="121" rx="17" ry="10" fill="var(--bg)" stroke="${C}" stroke-width="2.5"/>`+guia(`M${x} 108V66`)).join('')+cota(96,76,196,76)+bueno('As exact as the laser'),
()=>tira('M12 158H132Q142 158 142 148V106Q142 96 152 96H288',12,'M12 152v12M288 90v12')+[[60,158],[226,96]].map(([x,y])=>R(x-13,y-8,26,16,'var(--bg)','none',0)+L(`M${x-13} ${y-6}v12M${x+13} ${y-6}v12`,MAT.alu[1],2.5)+guia(`M${x} ${y-10}V62`)).join('')+cota(60,72,226,72)+ojo(142,127,38)+malo('It moves ± 0.8 mm')],'',1);

const fibra=(b)=>()=>R(40,48,220,126,...MAT.alu,2,2.5)+L([64,80,96,112,128,144,160].map((y,i)=>`M${50+i%3*8} ${y}H${250-i%2*10}`).join(''),'#8b9197',2)+(b?raya('M28 111H272',AZF)+grieta('M66 111l12-5 9 8 13-6 10 5M150 112l11-6 10 9 14-7 9 4',4)+ojo(170,111,30)+malo('Along the grain: it cracks'):raya('M150 40V184',AZF)+bueno('Across the grain'));
WIKI.pasos('dofibra',[fibra(0),fibra(1)],'',1);
// la ceja se dibuja en 90 y luego abierta, 12 grados para que se note
FIG.doregresa=['-8 -8 464 230',()=>fondo(464,230)+`<path d="M130 26H152V170H130z" fill="none" stroke="var(--mut)" stroke-width="3" stroke-dasharray="8 6"/><path d="M330 192H160Q134.5 192 129.4 169.6L100.5 33.7L122 29.2L149 156.3Q152 170 166 170H330z" fill="${MAT.alu[0]}" stroke="${MAT.alu[1]}" stroke-width="2.5" stroke-linejoin="round"/>`+T(166,40,'90°',24,'var(--mut)','start',B)+fl('M148 14Q124 6 104 16',96,20,155,'#cf2e22')+T(178,92,'opens 1.5° to 2.5°',25,'var(--red)','start',700)+T(178,120,'exaggerated',18,'var(--mut)','start')];

// ejemplo a escala: 5 unidades por milímetro, lámina de 1.6
FIG.doplana=['-8 -8 464 452',()=>fondo(464,452)+ele(170,164,250,150,8,5)+guia('M166 14H128M166 164H128M170 168V206M420 168V206')+cota(142,14,142,164,'30',126,100,34,'var(--red)','end')+cota(170,194,420,194,'50',295,226,34)+T(300,78,'50 + 30 − 2.44',27,C,'middle',B)+T(300,110,'= 77.6 mm',27,'var(--red)','middle',700)+
L('M0 246H448','var(--line)',2)+R(32,324,388,44,...MAT.alu,2,2.5)+raya('M176 310V376',AZF)+T(4,274,'The sheet, flat',19,C,'start',B)+guia('M176 306V288M420 320V288')+cota(176,308,420,308,'48.8',298,296,28)+t(166,352,'bend line',17,AZF,'end')+guia('M32 372V410M420 372V410')+cota(32,398,420,398,'77.6',226,430,32)];

FIG.doonshape=['-8 -8 464 372',()=>fondo(464,372)+R(6,2,436,346,'var(--bg)',C,10,3)+[['Thickness','#AlSheetg14','1.63 mm, our sheet'],['Bend radius','your shop’s R','ask for it'],['K Factor','your shop’s, or 0.42','it starts at 0.45: change it'],['Flange, distance','#MinFlange','10 mm, on the outside',1]].map(([a,b,c,m],i)=>{const y=14+83*i;return(i?L(`M20 ${y-2}H428`,'var(--line)',2):'')+T(22,y+26,a,20,C,'start',B)+R(200,y+4,230,34,'var(--soft)','var(--mut)',5,2)+T(212,y+27,b,19,'var(--blue)','start',B)+T(200,y+62,c,18,i==2?'var(--red)':'var(--mut)','start',i==2?B:500)}).join('')];
WIKI.pinta();
}
