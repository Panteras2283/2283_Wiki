// Dibujos de Diagnóstico y los pasos de Brownout que usan las mismas piezas (descarta, statusluz, tirones). PREG y FIN van por paso: la clave es la de la tabla (A1), y en FIN la respuesta (A2n es No, A3s es Sí). Un paso sin dibujo sale solo con texto.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,par,cincho,viga,fl,ojo,bien,mal,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,bg='var(--bg)',FI='#f0c63c',RO='#ff3b2f',VD='#39c463',NO='#444';
Object.assign(ES,{"Very fast: brownout":"Muy rápido: brownout","Fast: CAN fault":"Rápido: falla de CAN","Swerve":"Swerve","Shooter":"Shooter","Turn it off":"Apaga","Unplug it":"Desconecta","Step back":"Aléjate","red to red":"rojo a rojo","Red":"Roja","Off":"Apagada","your limit":"tu límite","Code":"Código"});
// luces de Systemcore de cerca; k: color de PWR, MODE y STATUS; q: cuál se pregunta
const luces=(k,q=-1,cl=['','',''])=>R(52,16,196,158,'#141414','#8c8c8c',12,4)+['PWR','MODE','STATUS'].map((n,i)=>{const y=34+44*i;return t(148,y+23,n,25,i==q||q<0?'#fff':'#8a8a8a','end')+R(166,y,58,30,'#2a2a2a','#999',5,2.5)+`<g class="${cl[i]}">${R(166,y,58,30,k[i],'none',5)}</g>`}).join('')+(q<0?'':R(158,27+44*q,74,44,'none',AZ,10,5)),
canal=(x,y,c,s=1,k='',m=0)=>G(x,y,s,R(0,0,130,88,'#141414','#8c8c8c',8,3)+R(m?-26:14,14,62,60,NAR,'#000',6,2.5)+t(m?5:45,53,'40',25,'#111')+O(102,44,15,'#333','#fff',3)+`<g class="${k}">${O(102,44,12,c)}</g>`),
llave=(x,y,r)=>`<g transform="translate(${x} ${y})rotate(${r})">${R(-8,20,16,84,GRIS,'#333',6,3)}<path d="M-20-6Q-26 24 0 30Q26 24 20-6L9 6H-9z" fill="${GRIS}" stroke="#333" stroke-width="3"/></g>`,
sbs=(x,y,s=1)=>G(x,y,s,R(0,0,44,56,ROJO,'#7d150d',5,3)+R(48,0,44,56,ROJO,'#7d150d',5,3)+t(22,34,'SB',16)+t(70,34,'50',16)),
apart=(x,y,s=1)=>G(x,y,s,cab('M-40 18H2',NEG,11)+cab('M-40 38H2',ROJO,11)+cab('M138 18H180',NEG,11)+cab('M138 38H180',ROJO,11)+R(0,0,44,56,ROJO,'#7d150d',5,3)+R(96,0,44,56,ROJO,'#7d150d',5,3)+fl('M66 28H66',62,28,180)+fl('M74 28H74',78,28)),
laptop=(x,y,b,s=1)=>G(x,y,s,R(0,0,150,98,'#1b1b1d','#8c8c8c',8,4)+b+R(-14,98,178,12,'#8c8c8c','#444',4,2)),
// Driver Station: luces de Robot Ping y Robot Code; q: la que se pregunta
ds=(p,c,q=-1)=>R(24,18,252,154,'#1b1b1d','#8c8c8c',10,4)+[['Robot Ping',p],['Robot Code',c]].map(([n,k],i)=>{const y=34+62*i;return R(44,y+6,44,40,k,'#fff',6,2.5)+t(104,y+35,n,29,'#fff','start')+(i==q?R(34,y-2,232,56,'none',AZ,10,5):'')}).join(''),
web=()=>R(20,14,260,162,'#fff','#333',9,4)+R(20,14,260,28,'#333','#333',9,2)+[36,52,68].map((x,i)=>O(x,28,5,[RO,FI,VD][i])).join('')+R(32,54,82,30,'#2f6fd6','none',5)+t(73,76,'System',20)+t(200,76,'Robot Program Log',15,'#111')+[0,1,2,3].map(i=>L(`M34 ${104+18*i}H${[250,206,262,180][i]}`,i==2?RO:'#999',7)).join(''),
ciclo=(x,y,r)=>L(`M${x-r*.8} ${y-r*.6}A${r} ${r} 0 1 1 ${x-r} ${y+r*.25}`,AZ,8)+`<path d="M-14-10L14 0L-14 12z" fill="${AZ}" transform="translate(${x-r} ${y+r*.2})rotate(-98)"/>`,
prende=(x,y,r,c)=>L(`M${x} ${y-r}V${y-r*.1}M${x-r*.6} ${y-r*.7}A${r*.92} ${r*.92} 0 1 0 ${x+r*.6} ${y-r*.7}`,c,8),
engrane=(x,y,r,k='',g=0)=>`<g transform="translate(${x} ${y})"><g class="${k}">${Array.from({length:10},(_,i)=>`<rect x="-7" y="${-r-9}" width="14" height="18" fill="${GRIS}" stroke="#333" stroke-width="2" transform="rotate(${36*i+g})"/>`).join('')+O(0,0,r,GRIS,'#333',3)+O(0,0,r*.3,bg,'#333',3)}</g></g>`,
brazo=(g,o=1)=>`<g transform="translate(80 146)rotate(${g})" opacity="${o}">${viga(0,-14,160,28)}</g>`,
mueve=()=>brazo(-6,.35)+brazo(-44)+O(80,146,16,'#55575a','#222',3)+viga(20,162,140,22)+fl('M232 126Q226 76 194 46',188,41,220)+apart(196,142,.5),
kr=(a,b,ca='',cb='',x=20,s=1.6)=>P.talon(x,46,s)+[[62,a,ca],[126,b,cb]].map(([y,c,k])=>O(x+168,y,18,'#222','#ddd',2.5)+`<g class="${k}">${O(x+168,y,15,c)}</g>`).join(''),
robot=(c=ROJO,a=1)=>`<g opacity="${a}">${R(84,46,132,62,'#8f8f8f','#444',6,4)+P.sc(104,58,.46)}</g>`+R(56,104,188,42,c,'#fff',8,4)+t(150,134,'2283',26)+[92,208].map(x=>O(x,156,18,'#333','#111',4)).join(''),
corto=()=>viga(14,124,272,34)+cab('M8 60H92Q124 60 136 98L142 118',ROJO,13)+cob('M140 106L150 126',7)+cab('M168 100Q180 60 212 60H292',ROJO,13)+cob('M166 106L152 126',7)+`<path class="late" d="M150 78l8 20 20-10-10 20 22 6-22 7 11 20-20-10-9 20-8-20-21 10 11-20-22-7 22-6-10-20 20 10z" fill="${FI}" stroke="#7a5a00" stroke-width="2.5"/>`,
terminal=(q='#c7c7c7')=>cab('M8 120H112',ROJO,20)+R(104,109,34,22,q,'#333',3,3)+O(164,120,28,q,'#333',4)+O(164,120,12,'#8f8f8f','#333',3),
limite=()=>L('M40 16V166H284',C,5)+L('M46 152L84 90L112 36H280','var(--mut)',5,'stroke-dasharray="4 12"')+L('M46 152L84 90H280','var(--red)',10)+L('M46 90H280',AZ,4,'stroke-dasharray="12 9"')+fl('M200 44V62',200,68,90)+T(176,128,'your limit',28,'var(--blue)','middle',600),
empuja=()=>R(24,36,140,116,'#414042','#141414',8,4)+t(94,140,'PDH',22)+R(74,62,96,50,NAR,'#8a3a0c',5,3)+t(122,97,'40',28,'#111')+fl('M250 87H204',196,87,180),
caja=(x,y,w,h,s,z,c='#1b1b1d',f='#fff')=>R(x,y,w,h,c,'#8c8c8c',7,3)+t(x+w/2,y+h/2+z*.35,s,z,f),
bus=(o)=>par(66,114,o?74:170,8)+(o?par(166,114,70,8):'')+caja(8,92,58,44,'S1',22)+R(236,96,54,36,'#1b7a3c','#fff',6,2)+t(263,121,'120',22)+[96,178].map((x,i)=>L(`M${x+18} 78V108`,'#0006',7)+L(`M${x+18} 78V108`,VE,4)+caja(x-4,34,44,44,i+1,24)+O(x+32,43,5,o&&i?NO:VD,'#111',1.5)).join('')+(o?L('M142 100l22 28M164 100l-22 28','var(--red)',7):''),
lcd=(x,y,s,w=100,z=32)=>R(x,y,w,z*1.5,'#b9c4a8','#333',6,3)+`<text x="${x+w-8}" y="${y+z*1.1}" font-size="${z}" fill="#000" text-anchor="end" font-weight="600" font-family="ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace">${s}</text>`,
estop=(x,y)=>R(x-46,y-10,92,60,FI,'#333',8,4)+`<ellipse cx="${x}" cy="${y-14}" rx="42" ry="20" fill="#cf2e22" stroke="#5c100a" stroke-width="4"/>`+R(x-14,y-8,28,14,'#8f1a12','none',2),
rit=(cs,y)=>cs.map((c,i)=>R(56+34*i,y,31,16,c||'none',c?'#222':'var(--mut)',3,2)).join('');
// lo que se ve al empezar
const SINT=[()=>robot('#777',.35)+G(244,36,.62,prende(0,0,34,'var(--red)')),
()=>robot()+ciclo(258,44,24),
()=>robot()+L('M14 84h24M6 108h30M14 132h24',AZ,7)+R(230,22,52,30,'none',C,4,4)+R(283,30,7,14,C)+R(235,27,12,20,RO),
()=>P.talon(60,34,1.7)+mal(228,128),
()=>P.talon(14,14,1)+P.talon(106,70,1)+P.talon(190,14,1)+[[62,96],[156,152],[240,96]].map(([x,y])=>mal(x,y)).join(''),
()=>laptop(20,34,t(75,60,'DS',36))+R(206,96,84,38,ROJO,'#fff',5,3)+[224,272].map(x=>O(x,140,13,'#333','#111',3)).join('')+L('M196 60q18-16 36 0M184 44q30-26 60 0',C,6)+L('M190 30L238 78','var(--red)',7),
()=>canal(92,42,RO,1.3,'',1)+fl('M52 140H30',22,140,180)];
WIKI.pasos('sintomas',SINT,'');
const PREG={
A1:()=>R(30,24,240,142,'#414042','#141414',10,5)+t(78,56,'PDH',24)+R(96,72,128,64,'#000','#999',5,3)+`<g class="slow">${t(160,120,'12.6',46,'#ff4d3d')}</g>`,
A2:()=>P.mk(20,60,.66)+lcd(168,34,'12.6',116,38)+T(226,136,'> 12.5 V',30,C,'middle',600),
A3:()=>P.principal(12,12,.72)+cab('M170 34H292',ROJO,12)+sbs(182,8,.96)+cab('M20 144H150',ROJO,17)+R(146,134,26,20,'#c7c7c7','#333',3,3)+O(192,144,24,'#c7c7c7','#333',4)+O(192,144,10,'#8f8f8f','#333',3)+L('M226 128q16 16 0 34',AZ,6)+L('M160 116Q192 96 222 116',AZ,6),
A4:()=>luces([VD,'#2a2a2a','#2a2a2a'],0),
A5:()=>luces([VD,'#f3cb2e','#2a2a2a'],1),
B1:()=>R(16,50,268,90,'#141414','#8c8c8c',12,4)+t(94,106,'PWR',30,'#fff','end')+[[110,VD],[212,'#2a2a2a']].map(([x,c])=>R(x,74,56,42,c,'#fff',6,3)).join('')+fl('M174 95H186',192,95),
B2:()=>`<g opacity=".38">${P.pdh(20,18,.31,{},0)+P.sc(112,24,.9)+P.vh(134,122,.5)}</g>`+ciclo(238,148,24),
B3:()=>ds(VD,NO)+R(36,92,228,64,'#b3261e','#fff',8,3)+t(150,134,'No Robot Code',29),
B4:()=>P.vh(66,30,1.2)+ciclo(226,96,40),
C1:()=>R(20,20,260,108,'#b3261e','#8c8c8c',10,4)+t(150,66,'\u200bVoltage',34)+t(150,106,'Brownout',34)+R(98,142,92,34,'none',C,5,4)+R(192,151,8,16,C)+R(103,147,20,24,RO),
C2:()=>P.mk(8,70,.54)+P.mk(194,70,.54)+fl('M122 104H164',172,104)+mal(56,44)+L('M243 66V14',C,5)+`<path d="M245 14h44l-12 13 12 13h-44z" fill="#39a35c" stroke="#0a4a20" stroke-width="2.5"/>`,
C3:()=>terminal('#7a4a22')+`<g class="onda">${L('M138 78q-9-12 0-24t0-20M168 74q-9-12 0-24t0-18M198 78q-9-12 0-24t0-20','var(--red)',6)}</g>`+L('M212 100q22 22 0 44',AZ,6)+apart(216,150,.42),
C4:mueve,
D1:()=>canal(52,28,'#e2382b',1.5),
D2:()=>kr('#ff8a1f','#ff8a1f','slow','slow')+T(256,110,'?',64,C,'middle',600),
D3:()=>G(18,8,1,P.talon(0,4,.95)+[[14,''],[50,' b']].map(([y,k])=>O(112,y,13,'#222','#ddd',2)+`<circle class="mitad${k}" style="--t:.8s" cx="112" cy="${y}" r="10" fill="${RO}"/>`).join(''))+rit([RO,0,RO,0,RO,0],74)+G(18,102,1,P.max(6,2,1)+O(126,26,14,'#222','#ddd',2)+O(126,26,11,'#ffd92e')+`<circle class="mitad" style="--t:2s" cx="126" cy="26" r="11" fill="${RO}"/>`)+rit([RO,RO,'#ffd92e','#ffd92e',RO,RO],160)+T(166,42,'Kraken',23,C,'start',600)+T(166,136,'SPARK',23,C,'start',600),
D4:()=>R(20,60,116,34,ROJO,'#fff',6,3)+[44,112].map(x=>O(x,104,14,'#333','#111',4)).join('')+R(62,96,32,64,'#a87644','#5a3a10',3,3)+L('M8 164H148',C,5)+G(150,30,1,P.talon(0,8,1)+[[14],[52]].map(([y])=>O(122,y+6,14,'#222','#ddd',2)+`<g class="slow">${O(122,y+6,11,VD)}</g>`).join(''))+G(150,104,1,P.talon(0,8,1)+[[14],[52]].map(([y])=>O(122,y+6,14,'#222','#ddd',2)+`<g class="slow">${O(122,y+6,11,RO)}</g>`).join('')),
E1:()=>[[14,18],[150,18],[82,104]].map(([x,y])=>P.talon(x,y,1.1)+O(x+122,y+18,11,'#222','#ddd',2)+`<g class="slow">${O(x+122,y+18,8,'#ff8a1f')}</g>`).join(''),
E2:()=>caja(8,70,64,54,'S1',28)+par(72,97,212,9)+[94,164,234].map(x=>caja(x,20,48,46,'',22)+mal(x+24,43)+L(`M${x+24} 66V88`,'#0006',7)+L(`M${x+24} 66V88`,VE,4)).join('')+caja(8,132,64,44,'S3',24)+par(72,154,212,8)+bien(180,154),
E3:()=>par(8,136,166,10)+[[AM,'M174 126L200 110H226'],[VE,'M174 146L200 162H226']].map(([c,d])=>L(d,'#0006',11)+L(d,c,8)).join('')+lcd(66,24,'60',130,44)+T(226,74,'Ω',42,C,'middle',600)+[[110,ROJO],[162,NEG]].map(([y,c])=>L(`M230 ${y}H250`,'#333',8)+L(`M230 ${y}H250`,'#e4e4e4',4)+R(248,y-9,50,18,c,c==NEG?'#a9a9a9':'#7d1710',5,2.5)).join(''),
F1:()=>ds(VD,NO,0),F2:()=>ds(VD,VD,1),
F3:()=>laptop(18,20,t(75,60,'DS',36),.86)+L('M80 116V150H196V122',C,8)+R(150,60,140,62,'#141414','#8c8c8c',8,4)+R(176,98,42,18,'#0a0a0a',AZ,8,4)+t(240,90,'LINK',25)+T(114,176,'USB-C',24,C,'middle',600),
G1:()=>canal(60,20,'#e2382b',1.1,'',1)+P.talon(36,122,.95)+mal(174,148)+O(246,80,34,bg,C,5)+L('M246 80V54',C,5)+T(246,150,'0 s',30,C,'middle',600),
G2:()=>engrane(106,86,44)+engrane(206,86,38,'',18)+fl('M58 24Q92 4 132 22',138,26,26)+apart(116,142,.55)};
const FIN={
A2n:()=>P.mk(74,56,.78)+L('M232 156V68',C,6)+`<path d="M235 68h54l-15 17 15 17h-54z" fill="#39a35c" stroke="#0a4a20" stroke-width="3"/>`,
A3s:()=>R(20,60,64,58,ROJO,'#7d150d',6,3)+t(36,96,'−',26)+t(66,96,'+',26)+cab('M52 118V146H214V120',ROJO,10)+P.principal(100,116,.6)+R(190,40,92,80,'#414042','#141414',6,4)+t(236,66,'PDH',20)+t(214,104,'+',28,'#ff8a7e')+t(258,104,'−',28)+L('M66 56V22H214V38','#777',4,'stroke-dasharray="8 7"')+`<g class="onda">${L('M124 8q12 14 0 28M140 2q18 20 0 40',AZ,6)}</g>`+T(137,92,'red to red',17,C,'middle',600),
A3n:()=>terminal()+llave(164,112,-128)+apart(34,20,.9),
A4n:()=>[['Red',RO,8],['Off','#333',156]].map(([n,c,x])=>canal(x,12,c,1.04)+T(x+68,130,n,23,C,'middle',600)).join('')+R(18,144,48,34,NAR,'#8a3a0c',5,3)+fl('M126 161H94',88,161,180)+cab('M160 152H250',ROJO,11)+cab('M160 174H250',NEG,11)+T(272,160,'+',27,C,'middle',700)+T(272,184,'−',27,C,'middle',700),
A5n:()=>G(-44,0,1,luces([VD,'#2a2a2a','#2a2a2a'],1))+ciclo(248,48,26)+O(248,132,34,bg,C,5)+L('M248 132V108',C,5)+L('M248 132H264','var(--red)',5),
B2s:()=>P.mk(8,86,.5)+cab('M91 84V46H124',ROJO,11)+sbs(116,20,.8)+cab('M190 44H216V96',ROJO,11)+P.principal(192,84,.8)+ojo(92,80,18)+ojo(152,42,40)+ojo(206,122,20),
B2n:()=>R(20,24,96,72,'#414042','#141414',6,4)+R(56,38,66,36,NAR,'#8a3a0c',4,3)+fl('M190 56H150',142,56,180)+R(14,122,60,52,'#2b2b2b','#a9a9a9',5,3)+t(44,142,'+',22)+t(44,166,'−',22)+cab('M74 136H200',ROJO,12)+cab('M74 160H200',NEG,12)+fl('M218 148H262',270,148),
B3s:web,F2n:web,
B4s:()=>R(12,20,86,150,'#414042','#141414',6,4)+t(55,46,'PDH',22)+R(26,78,56,34,ROJO,'#fff',4,3)+t(54,102,'10',22)+cab('M84 88H196',ROJO,10)+cab('M84 104H196',NEG,10)+P.vh(194,46,1)+cab('M216 158V172H170',AZ,9)+R(128,156,44,28,'#c7c7c7','#333',3,3)+L('M136 154L160 142','#333',6)+ojo(148,152,28),
C1n:()=>P.talon(20,54,1.5)+`<g class="onda">${L('M74 44q-9-12 0-24M104 44q-9-12 0-24M134 44q-9-12 0-24','var(--red)',6)}</g>`+O(236,96,42,'#333','#111',5)+O(236,96,16,'#8f8f8f','#111',3)+L('M286 70q12 26 0 52',AZ,6),
C2s:()=>P.mk(20,48,.8,'?')+R(196,34,76,126,'#1b1d1c','#8c8c8c',8,4)+R(208,46,52,30,'#000','#4fae4f',2,3)+L('M216 56H250M216 66H240','#e8d21d',4)+O(234,102,12,'#46a546')+R(210,160,48,18,ROJO,'#7d150d',3,2),
C3s:()=>terminal()+llave(164,112,-128)+apart(34,20,.9),
C4s:()=>engrane(96,96,48)+engrane(214,96,48,'',18)+`<g transform="translate(155 96)rotate(24)">${R(-9,-40,18,72,CU,'#7a4a1c',2,3)+R(-17,-52,34,15,CU,'#7a4a1c',3,3)}</g>`+ojo(155,94,42),
C4n:limite,D1s:empuja,
D2n:()=>R(8,58,64,76,'#414042','#141414',6,4)+t(40,102,'PDH',20)+cab('M72 80H132M168 80H208',ROJO,12)+cab('M72 112H208',NEG,12)+cob('M132 80H142M158 80H168',6)+ojo(150,80,26)+P.talon(190,64,1.05)+lcd(100,10,'OL',88,28),
D4s:()=>engrane(70,96,40)+R(150,24,22,92,CU,'#7a4a1c',2,3)+R(138,14,46,18,CU,'#7a4a1c',4,3)+[44,62,80,98].map(y=>L(`M150 ${y}l22-8`,'#7a4a1c',3)).join('')+L('M224 52A22 22 0 1 1 262 52L254 142A14 14 0 1 1 232 142Z','#333',10)+O(243,42,10,GRIS,'#333',3)+O(243,146,7,GRIS,'#333',3),
D4n:()=>R(16,30,122,112,'#fff','#333',9,4)+R(162,30,122,112,'#1b1b1d','#8c8c8c',9,4)+t(77,82,'ID 27',34,'#111')+t(223,82,'ID 26',34)+t(77,120,'S3',30,'#111')+t(223,120,'S3',30)+`<path d="M138 86H162" stroke="var(--red)" stroke-width="6" stroke-dasharray="5 5"/>`+R(168,48,110,44,'none','var(--red)',10,5)+T(77,170,'Tuner X',22,C,'middle',600)+T(223,170,'Code',22,C,'middle',600),
E1n:()=>canal(18,50,'#e2382b',.98)+canal(154,50,'#e2382b',.98),
E2n:()=>bus(1),E3n:()=>bus(0)+ojo(263,114,34),
E3s:()=>par(8,38,90,8)+par(202,38,90,8)+L('M98 30L202 46',AM,6)+L('M98 46L202 30',VE,6)+mal(150,38)+caja(24,88,100,62,'ID 7',32)+caja(176,88,100,62,'ID 7',32)+mal(150,119),
F2s:()=>estop(80,72)+R(156,28,128,122,'#1b1b1d','#8c8c8c',8,4)+[0,1,2,3].map(i=>L(`M172 ${52+24*i}H${[262,238,268,226][i]}`,i==1?RO:'#ccc',7)).join(''),
F3s:()=>P.vh(20,36,1.05)+O(162,60,32,bg,C,5)+L('M162 60V36',C,5)+`<g transform="translate(162 60)"><g class="manecilla">${L('M0 0H20','var(--red)',5)}</g></g>`+T(162,126,'1 min',26,C,'middle',600)+L('M220 160Q296 150 270 104T236 44',AZ,10)+R(222,16,30,34,'#c7c7c7','#333',4,3)+R(206,144,34,30,'#c7c7c7','#333',4,3),
F3n:()=>P.sc(14,46,.86)+R(196,20,90,150,'#fff','#333',8,4)+[0,1,2,3].map(i=>O(214,46+32*i,8,'#fff','#333',3)+L(`M232 ${46+32*i}H270`,'#777',6)).join(''),
G1s:corto,G2s:limite};
FIN.G2n=FIN.C4s;
FIG.humo=['-8 -8 464 206',()=>fondo(464,206)+[['Turn it off',()=>P.principal(12,22,.96)+fl('M69 142V122',69,112,-90)],['Unplug it',()=>apart(31,58,.58)],['Step back',()=>`<path d="M20 30q14-14 0-28M40 34q14-14 0-28" transform="translate(-2 24)" stroke="var(--mut)" stroke-width="7" fill="none" stroke-linecap="round"/>`+R(6,72,46,26,ROJO,'#fff',4,2)+O(104,44,12,C)+L('M104 60V94M104 94L92 124M104 94L118 124M104 68L90 82M104 68L118 80',C,8)+fl('M64 140H112',120,140)]].map(([n,g],i)=>R(152*i,0,144,190,bg,'var(--line)',10,2)+G(152*i+4,6,1,g())+T(152*i+72,178,n,20,C,'middle',600)).join('')];
WIKI.pasos('arreglado',[
()=>R(56,48,150,44,ROJO,'#fff',7,4)+t(131,79,'2283',25)+[86,176].map(x=>`<g class="gira">${O(x,104,19,'#333','#bbb',4)}${L(`M${x-13} 104h26M${x} 91v26`,'#bbb',4)}</g>`).join('')+R(108,92,46,76,'#a87644','#5a3a10',3,3)+L('M20 170H280',C,5)+bien(246,70),
()=>cab('M8 110Q80 60 150 110T292 110',ROJO,14)+fl('M150 84V64',150,54,-90)+fl('M150 134V148',150,158,90)+P.luz(250,48,VD,'',13),
()=>`<g transform="rotate(-4 120 100)">${R(40,20,150,152,'#fff','#333',7,4)+[0,1,2].map(i=>L(`M62 ${56+36*i}H${[166,146,158][i]}`,'#555',7)).join('')}</g><g transform="translate(236 40)rotate(28)">${R(-9,0,18,88,FI,'#333',2,3)}<path d="M-9 88h18l-9 22z" fill="#eacb9c" stroke="#333" stroke-width="3"/></g>`,
()=>laptop(62,26,L('M14 72L42 40L66 58L96 22L134 36',FI,6)+L('M14 84H134','#777',3),1.16)]);
// ---- Brownout: descartar la batería, la luz STATUS y qué revisar
WIKI.pasos('descarta',[
()=>P.mk(18,62,.62)+lcd(156,66,'12.8',126,42),
()=>P.mk(18,62,.62)+R(174,22,88,132,'#1b1d1c','#8c8c8c',8,4)+R(186,36,64,38,'#000','#4fae4f',2,3)+t(218,62,'mΩ',24,'#e8d21d')+O(218,106,14,'#46a546')+R(190,154,56,22,ROJO,'#7d150d',3,2),
()=>P.mk(14,72,.6)+R(172,56,112,92,'#2f6fd6','#1a3f80',9,4)+t(228,112,'5.4 A',34)+cab('M98 78V36H190V56',ROJO,8)+cab('M33 78V22H214V56',NEG,8)],'');
FIG.statusluz=['-8 -8 464 226',()=>fondo(464,226)+[['Very fast: brownout',12,0,'fast'],['Fast: CAN fault',6,108,'slow']].map(([n,c,y,k])=>R(0,y,448,98,bg,'var(--line)',10,2)+R(12,y+16,112,64,'#141414','#8c8c8c',8,3)+t(68,y+38,'STATUS',19)+R(42,y+48,52,20,'#2a2a2a','#999',4,2)+`<g class="${k}">${R(42,y+48,52,20,RO,'none',4)}</g>`+T(142,y+38,n,20,C,'start',600)+Array.from({length:c*2-1},(_,i)=>i%2?'':R((142+i*294/(c*2-1)).toFixed(1),y+54,(294/(c*2-1)).toFixed(1),22,RO,'#222',2,1.5)).join('')).join('')];
WIKI.pasos('tirones',[PREG.C2,
()=>terminal('#c7c7c7')+L('M212 100q22 22 0 44M140 88Q164 70 188 88',AZ,7)+apart(126,14,.8),
mueve,limite,
()=>[[44,24],[100,24],[44,80],[100,80]].map(([x,y])=>R(x,y,48,48,'#26282b','#8c8c8c',6,3)+R(x+17,y+7,14,34,'#777','#ddd',4,2)).join('')+O(236,78,44,'#333','#111',5)+`<g class="gira" style="animation-duration:2.4s">${O(236,78,30,NAR,'#7a3a00',4)}${L('M236 56V100M214 78H258','#7a3a00',5)}</g>`+T(96,164,'Swerve',26,C,'middle',600)+T(236,164,'Shooter',26,C,'middle',600)+mal(166,78)]);
// en el sitio el dibujo de cada síntoma va en su botón, y el de cada pregunta o respuesta en la ficha
const d=document.querySelector('.bat.diag');
if(d){const svg=(f,k)=>`<svg class="paso ${k}" viewBox="0 0 300 190" aria-hidden="true">${f()}</svg>`;
document.querySelector('svg[data-fig=sintomas]')?.closest('figure').remove();
WIKI.diag=()=>{d.querySelectorAll('.ops button').forEach((b,i)=>SINT[i]&&b.insertAdjacentHTML('afterbegin',svg(SINT[i],'icono')));const p=d.querySelector('[data-paso]'),f=p&&(PREG[p.dataset.paso]||FIN[p.dataset.paso]);if(f)p.insertAdjacentHTML('beforebegin',svg(f,'grande'))};WIKI.diag()}
WIKI.dibujosDiag=[SINT,PREG,FIN];
WIKI.pinta();
}
