// Dibujos de la página Conectores. Largos de pelado: Anderson, West Mountain Radio, Wago, REV, WPILib y Molex. El cobre va a la misma escala: 5 unidades por milímetro.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,par,cincho,viga,fl,ojo,bien,mal,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,PL='#c9ccd0',PB='#55575a',ORO='#f0c63c';
Object.assign(ES,{"= your lug":"= tu terminal","2.5 to 3.2 mm":"2.5 a 3.2 mm","2.5 to 2.9 mm":"2.5 a 2.9 mm","click":"clic","gold":"oro","tin":"estaño","leaded":"con plomo","lead-free":"sin plomo","2 to 3 s":"2 a 3 s","It should hold at least":"Debe aguantar por lo menos"});
const der=(x,y,s,b)=>`<g transform="translate(${x} ${y})scale(${-s} ${-s})">${b}</g>`,
// carcasa Powerpole de lado, 96 x 32: el techo cubre la lengüeta. f=1 la deja ver por dentro
pp=(x,y,s,c,n='',f=0)=>G(x,y,s,ppi(c,n,f)),
ppi=(c,n='',f=0)=>`<path d="M0 0H96V11H60V24H90V32H0z" fill="${c==NEG?(f?'#1d1d1f99':NEG):f?c+'77':c}" stroke="${c==NEG?'#8c8c8c':'#7d150d'}" stroke-width="2.5" stroke-linejoin="round"/>`+(f?'':R(60,15,30,5,PL,'#333',1,1.2))+`<path d="M34 0a5 5 0 0 0 10 0M34 32a5 5 0 0 1 10 0" fill="var(--bg)" stroke="#0008" stroke-width="1.2"/>`+(n?t(27,23,n,19):''),
// contacto Powerpole de lado: barril y lengüeta con gancho. u=1 es la U abierta del de 45 A
con=(x,y,s,u=0,h=10,f=1)=>G(x,y,s,(u?`<path d="M0 ${-h}L7 ${-h-9}H41L34 ${-h}z" fill="#7f858b" stroke="${PB}" stroke-width="2" stroke-linejoin="round"/><path d="M34 ${-h}L41 ${-h-9}V${h-9}L34 ${h}z" fill="#a9aeb3" stroke="${PB}" stroke-width="2" stroke-linejoin="round"/>`+R(0,-h,34,2*h,PL,PB,1,2):R(0,-h,34,2*h,f?PL+'cc':PL,PB,2,2))+`<path d="M34 -3H46L52 1H84Q92 1 92 10H88Q88 6 83 6H50L44 3H34z" fill="${PL}" stroke="${PB}" stroke-width="1.8" stroke-linejoin="round"/>`),
// renglón de abajo: cuánto pelar, a escala
pela=(mm,c,g,n,x=78)=>L('M10 116H290','var(--line)',2)+cab(`M8 144H${x}`,c,g)+cob(`M${x} 144H${x+5*mm}`,Math.max(4,g*.62))+L(`M${x} 170H${x+5*mm}M${x} 163v14M${x+5*mm} 163v14`,'var(--red)',4)+T(x+5*mm+16,154,n||mm+' mm',n?26:32,C,'start',600),
torx=(x,y,r)=>O(x,y,r,'#d7dadd','#444',2)+[0,60,120].map(a=>`<rect x="${x-r*.5}" y="${y-r*.13}" width="${r}" height="${r*.26}" fill="#444" transform="rotate(${a} ${x} ${y})"/>`).join(''),
// terminal de ojo: barril y anillo centrado en x,y
lug=(x,y,s=1)=>G(x,y,s,R(-62,-11,36,22,PL,PB,3,2)+R(-28,-6,14,12,PL,'none')+O(0,0,17,PL,PB,2)+O(0,0,8,'var(--bg)',PB,2)),
// ponchadora de matraca: cabeza a la izquierda, tres huecos y mangos
poncha=(x,y,s,m='#cf2e22')=>G(x,y,s,L('M62 24C110 18 150 10 214 2',C,20)+L('M62 24C110 18 150 10 214 2',m,16)+L('M62 50C110 58 150 66 214 78',C,20)+L('M62 50C110 58 150 66 214 78',m,16)+`<path d="M4 0H56Q74 6 74 37T56 74H4Q0 74 0 70V40H8V34H0V4Q0 0 4 0z" fill="#3a3d40" stroke="#8c8c8c" stroke-width="3"/>`+L('M4 37H58','#111',3)+[[14,5],[30,6.5],[48,8]].map(([X,r])=>O(X,37,r,'var(--bg)','#111',2)).join('')+O(66,37,5,PL,'#333',2)),
// cable que sale hacia ti con su contacto en el hueco
punta=(x,y)=>O(x,y,11,PL,PB,2.5)+cab(`M4 ${y+62}C50 ${y+62} ${x-4} ${y+48} ${x} ${y}`,ROJO,13)+O(x,y,6.5,ROJO,'#0006',1.5),
pinzas=(x,y,s)=>G(x,y,s,L('M70 28C110 14 150 10 210 6','#2f6fd6',16)+L('M70 46C110 60 150 64 210 68','#2f6fd6',16)+`<path d="M0 30L52 14Q78 16 78 37T52 60L0 44z" fill="#9aa0a5" stroke="#444" stroke-width="3"/>`+L('M0 37H46','#222',3)+L('M6 33v8M13 32v10M20 31v12M27 31v12M34 31v12','#222',2)+O(60,37,7,PL,'#333',2)),
// conector SL de Molex: n cables que entran por la izquierda
sl=(x,y,cs,s=1,o=ORO)=>G(x,y,s,R(0,0,58,cs.length*16+4,'#1b1b1d','#8c8c8c',3,2.5)+R(16,-6,24,7,'#333','#8c8c8c',2,2)+cs.map((c,i)=>R(24,6+16*i,22,8,o,'#5c4a10',1,1)).join('')),
// chico, de botón (Weidmüller)
boton=(x,y,n=2)=>R(x,y,64,n*38+6,'#3f8f4f','#1c4a27',4,3)+Array.from({length:n},(_,i)=>R(x+34,y+10+38*i,20,24,'#f4f4f4','#555',2,2)+R(x+6,y+14+38*i,16,16,'#0f2a16','#1c4a27',2,1.5)).join(''),
placa=(y=132)=>R(20,y,260,20,'#1d6b3a','#0c3a1d',2,2)+R(120,y-6,60,7,CU,'#7a4a1c',1,1.5),
pin=(y=132,h=56)=>R(144,y-h,12,h+38,'#c79a1e','#5c4a10',2,2),
volcan=(y=132,c='#c9ccd0')=>`<path d="M118 ${y-5}Q140 ${y-9} 142 ${y-44}H158Q160 ${y-9} 182 ${y-5}z" fill="${c}" stroke="#444" stroke-width="2.5" stroke-linejoin="round"/>`,
// cautín con la punta en x,y; a es el giro
cautin=(x,y,a,s=1)=>`<g transform="translate(${x} ${y})rotate(${a})scale(${s})"><path d="M0 0L20-6V6z" fill="#e3b07a" stroke="#444" stroke-width="2" stroke-linejoin="round"/>${R(20,-7,52,14,'#aeb4ba','#444',2,2)}${R(70,-12,14,24,'#222','#8c8c8c',2,2)}${R(82,-10,84,20,'#2f6fd6','#1a3f80',9,2.5)}</g>`,
gota=(x,y,k='')=>`<path class="baja ${k}" d="M${x} ${y}q-9 14 0 20q9-6 0-20z" fill="#3f9be0"/>`,
llave=(x,y,s)=>G(x,y,s,L('M0 60V26Q0 8 18 8H58Q76 8 76 26V38',C,22)+L('M0 60V26Q0 8 18 8H58Q76 8 76 26V38','#b9c0c6',17)+R(24,-16,28,12,'#b9c0c6',C,4,2.5)+R(35,-6,6,8,'#b9c0c6',C,1,2)),
reloj=(x,y,r)=>O(x,y,r,'var(--bg)',C,5)+L(`M${x} ${y}V${y-r*.66}`,C,5)+L(`M${x} ${y}H${x+r*.5}`,'var(--red)',5),
persona=(x,y)=>O(x,y,13,'none',C,5)+L(`M${x} ${y+13}V${y+42}M${x-22} ${y+22}H${x+22}M${x} ${y+42}L${x-17} ${y+62}M${x} ${y+42}L${x+17} ${y+62}`,C,5),
pesa=(x,y,s,n)=>G(x,y,s,L('M-14 0V-12Q-14-24 0-24T14-12V0','#444',7)+`<path d="M-30 0H30L42 62H-42z" fill="#55575a" stroke="${GRIS}" stroke-width="3" stroke-linejoin="round"/>`+t(0,42,n,25)),
nota=(x,y,n)=>R(x,y,62,32,'#fff','#333',4,2.5)+t(x+31,y+24,n,23,'#111'),
par2=(y,c1,c2,g=13)=>cab(`M4 ${y+16}H84`,c1,g)+cab(`M4 ${y+52}H84`,c2,g),
pow=(n,g,u,h)=>()=>par2(18,ROJO,NEG,g)+pp(76,18,1.1,ROJO,n)+pp(76,53.5,1.1,NEG,n)+con(198,58,.98,u,h,0)+pela(9.5,ROJO,g);
// qué conector va en cada lugar
WIKI.pasos('cualva',[
()=>cab('M4 42H70',NEG,18)+cab('M4 82H70',ROJO,18)+R(166,33,18,16,CU,'#7a4a1c',2,2)+R(166,74,18,16,CU,'#7a4a1c',2,2)+R(66,22,104,80,ROJO,'#7d150d',6,3)+L('M72 62H92','#7d150d',2)+t(86,50,'−',28)+t(86,91,'+',28)+t(128,71,'SB50',24)+P.mk(206,28,.44)+pela(14,ROJO,18),
pow('45',14,1,9),pow('30',11,0,8),pow('15',8,0,6),
()=>cab('M4 60H24',ROJO,11)+cab('M114 60H132',ROJO,11)+P.linea(14,47,1)+[172,204,236].map(x=>cab(`M${x} 84V112`,ROJO,10)).join('')+P.wago(156,26,3,1.32)+pela(11,ROJO,12),
()=>O(240,59,52,'#1b1b1d','#8c8c8c',4)+cab('M4 36H152',NEG,14)+cab('M4 82H152',ROJO,14)+[36,82].map(y=>lug(212,y,1)+torx(212,y,12)).join('')+t(254,46,'−',30)+t(254,92,'+',30)+pela(9,ROJO,14,'= your lug').replace(/<path[^>]*stroke="var\(--red\)"[^>]*>/,'')+R(78,132,45,24,PL+'bb',PB,3,2.5),
()=>R(112,8,176,100,'#414042','#141414',7,3)+cab('M4 36H120',ROJO,15)+cab('M4 82H120',NEG,15)+R(116,22,58,28,NAR,'#8a3a0c',4,2)+R(116,68,58,28,NAR,'#8a3a0c',4,2)+R(196,38,48,42,NAR,'#0007',5,3)+t(220,67,'40',24)+t(266,30,'PDH',15)+pela(12,ROJO,15),
()=>par(4,33,92,8)+cab('M94 25H112',AM,5)+cab('M94 38H112',VE,5)+sl(110,12,[AM,VE])+[NEG,ROJO,'#f4f4f4'].map((c,i)=>cab(`M4 ${72+16*i}H112`,c,6)).join('')+sl(110,61,[NEG,ROJO,'#fff'])+P.sc(186,34,.56)+pela(2.9,VE,7,'2.5 to 3.2 mm'),
()=>cab('M4 40H126',VE,8)+cab('M4 82H126',ROJO,12)+cab('M174 40H296',AM,8)+cab('M174 82H296',NEG,12)+R(108,16,84,90,'#1b1b1d','#8c8c8c',6,3)+[[130,40,VE],[170,40,AM],[130,82,ROJO],[170,82,NEG]].map(([x,y,c])=>R(x-12,y-12,24,24,'#444','#999',3,2)+O(x,y,8,c,c==NEG?'#aaa':'#0006',1.5)).join('')+t(60,28,'L',25,C)+t(240,28,'H',25,C)+t(60,69,'+',27,C)+t(240,69,'−',27,C)+pela(2.7,VE,7,'2.5 to 2.9 mm'),
()=>cab('M4 38H86',ROJO,11)+cab('M4 78H86',NEG,11)+[38,78].map(y=>`<path d="M84 ${y-8}H102L110 ${y-5}V${y+5}L102 ${y+8}H84z" fill="#e8902a" stroke="#7a4310" stroke-width="2"/>`+R(110,y-4,42,8,PL,PB,1,1.5)).join('')+fl('M112 58H142',148,58)+boton(196,17)+pela(8,ROJO,11)],'');
// herramienta
WIKI.pasos('herramienta',[
()=>poncha(66,58,1)+punta(114,95)+bien(270,32),
()=>pinzas(66,58,1)+punta(90,95)+mal(270,32)],'');
// Powerpole, seis pasos
const hilos=(x,d)=>[-9,-4.5,0,4.5,9].map((y,i)=>L(`M${x} ${95+y*.8}C${x+30} ${95+y} ${x+50} ${95+y*(1+d)} ${x+88} ${95+y*(1+2*d)}`,'#8a4d1c',5.5)+L(`M${x} ${95+y*.8}C${x+30} ${95+y} ${x+50} ${95+y*(1+d)} ${x+88} ${95+y*(1+2*d)}`,CU,3.5)).join('');
WIKI.pasos('powerpole',[
()=>cab('M4 88H112',ROJO,30)+cob('M112 88H217',18)+L('M112 126H217M112 118v16M217 118v16','var(--red)',5)+T(165,168,'9.5 mm',36,C,'middle',600),
()=>cab('M4 95H112',ROJO,30)+hilos(112,.9)+fl('M222 56A44 44 0 0 1 222 134',216,136,168),
()=>cab('M4 95H118',ROJO,22)+cob('M118 95H176',13)+con(119,95,1.75,0,10)+fl('M20 58H78',86,58),
()=>poncha(64,56,1.02)+punta(113,94)+fl('M224 22V32',224,36,90)+fl('M224 170V160',224,154,-90)+fl('M160 30V38',160,42,90)+fl('M160 160V152',160,146,-90),
()=>pp(96,60,2,ROJO,'',1)+cab('M4 100H78',ROJO,17)+con(76,100,1.5,0,9,0)+fl('M12 66H54',62,66)+T(194,160,'click',36,C,'middle',600),
()=>pp(150,62,1.45,ROJO)+cab('M84 86H152',ROJO,17)+fl('M82 86H34',26,86,180)+bien(252,146)]);
// unir carcasas
const izqs=(c1,c2)=>cab('M4 66H40',c1,13)+cab('M4 98H40',c2,13)+pp(34,50,1,c1)+pp(34,82,1,c2),ders=(c1,c2)=>cab('M260 66H296',c1,13)+cab('M260 98H296',c2,13)+der(266,82,1,ppi(c1))+der(266,114,1,ppi(c2));
WIKI.pasos('unepp',[
()=>izqs(ROJO,NEG)+ders(ROJO,NEG)+bien(150,154),
()=>izqs(ROJO,NEG)+ders(NEG,ROJO)+mal(150,154)+ojo(150,82,38),
()=>pp(60,46,1.5,ROJO)+pp(116,94,1.5,NEG)+fl('M276 164H196',188,164,180)],'');
// Systemcore: cables hechos
WIKI.pasos('sccables',[
()=>poncha(16,20,.68)+R(182,24,110,44,'#ffe169','#111',6,3)+t(237,55,'US$496',26,'#111')+L('M10 104H290','var(--line)',2)+[NEG,ROJO,'#f4f4f4'].map((c,i)=>cab(`M66 ${130+13*i}H178`,c,6)).join('')+sl(176,120,[1,1,1],.8)+`<g transform="translate(68 162)scale(-.8 -.8)">${sl(0,0,[1,1,1]).replace('translate(0 0)','')}</g>`+bien(262,142),
()=>[[48,ORO,'gold',1],[134,PL,'tin',0]].map(([y,c,n,k])=>R(12,y-9,74,18,c,'#444',3,2.5)+L(`M16 ${y}H64`,'#0004',3)+R(98,y-26,66,52,'#1b1b1d','#8c8c8c',4,3)+R(108,y-8,50,16,ORO,'#5c4a10',2,1.5)+T(172,y+9,n,26,C,'start',600)+(k?bien(278,y):mal(278,y))).join(''),
()=>[NEG,ROJO,'#f4f4f4'].map((c,i)=>cob(`M44 ${36+24*i}H62`,5)+cab(`M60 ${36+24*i}H136`,c,9)).join('')+R(132,20,72,80,'#1b1b1d','#8c8c8c',4,3)+[0,1,2].map(i=>R(162,29+24*i,42,14,ORO,'#5c4a10',2,1.5)+t(147,43+24*i,i+1,19)).join('')+L('M204 36L236 48','#9a9a9a',12)+L('M236 48Q262 56 232 112','#9a9a9a',9)+L('M204 36L236 48','#1b1b1d',9)+L('M236 48Q262 56 232 112','#1b1b1d',6)+L('M46 36L22 56','#cf2e22',9)+L('M22 56Q4 140 116 142','#cf2e22',6)+R(112,110,152,66,'#1b1b1d','#8c8c8c',8,3)+R(126,120,124,44,'#b9c4a6','#333',3,2)+t(188,152,')))',32,'#111')],'');
// qué se suelda y qué se poncha
WIKI.pasos('sueldaono',[
()=>placa(124)+pin(124,50)+volcan(124)+cautin(166,96,-32,.9)+T(60,60,'LED',30,C,'middle',600)+P.tira(14,152,5,1)+bien(268,168),
()=>cab('M4 95H120',ROJO,24)+R(118,75,62,40,PL,PB,4,3)+L('M136 78v34M160 78v34','#6b6f73',7)+R(178,86,28,18,PL,'none')+O(228,95,30,PL,PB,3)+O(228,95,14,'var(--bg)',PB,3)+cautin(92,72,-60,.38)+mal(64,44)],'');
// soldar
const lentes=(x,y,s)=>G(x,y,s,`<path d="M40 74H260L252 118Q246 136 224 136H190Q170 136 160 116Q150 100 140 116Q130 136 110 136H76Q54 136 48 118z" fill="#bfe3ffaa" stroke="${C}" stroke-width="8" stroke-linejoin="round"/>`+L('M40 76L12 58M260 76L288 58',C,10)),
rollo=(x,y)=>O(x,y,20,'#8a8f94','#333',3)+O(x,y,12,'#d7dadd','#333',2)+O(x,y,4,'#333');
WIKI.pasos('soldar',[
()=>lentes(40,-4,.5)+O(238,66,40,'var(--soft)',C,4)+`<g class="gira" style="animation-duration:3s">${[0,90,180,270].map(a=>`<ellipse cx="238" cy="47" rx="9" ry="17" fill="${AZ}" transform="rotate(${a} 238 66)"/>`).join('')}</g>`+O(238,66,6,C)+O(92,142,24,'#cf2e22','#7d150d',3)+L('M92 120Q92 108 102 104','#4a2d12',5)+mal(128,120)+fl('M196 158H262',270,158),
()=>L('M14 172H104M30 172V136M92 172V96',C,6)+cautin(22,146,-52,.72)+[['leaded','350 °C',10],['lead-free','370 °C',98]].map(([a,b,y])=>T(207,y+22,a,26,C,'middle',600)+R(128,y+31,158,47,'#1b1b1d','#8c8c8c',8,3)+t(207,y+66,b,33,'#ffb03a')).join(''),
()=>R(40,112,150,48,'#f0d24a','#8a7410',8,3)+[62,90,120,150,170].map((x,i)=>O(x,128+(i%2)*14,4,'#b99a1a')).join('')+cautin(112,112,-48,.95)+rollo(64,62)+L('M82 66Q98 74 108 98','#aeb4ba',5),
()=>placa()+pin()+cautin(160,122,-34,.9)+`<g class="onda">${L('M122 96q-8-10 0-20t0-20','var(--red)',5)}</g>`+T(104,38,'2 to 3 s',32,C,'middle',600),
()=>placa()+pin()+`<path d="M130 127Q142 122 144 108H156Q158 122 170 127z" fill="#c9ccd0" stroke="#444" stroke-width="2"/>`+cautin(164,122,-34,.9)+rollo(62,60)+L('M80 66Q112 82 138 118','#aeb4ba',6),
()=>placa()+pin()+volcan()+reloj(82,68,34)+bien(248,64),
()=>llave(58,34,1)+gota(134,78)+gota(134,108)+`<path d="M84 150Q100 128 134 134Q172 126 196 146Q204 160 186 166H104Q82 166 84 150z" fill="#e2b48c" stroke="#7a4a2a" stroke-width="3"/>`+L('M112 148H168','#7a4a2a',3)+R(222,96,46,64,'#6fd08a','#1c4a27',8,3)+R(236,80,18,18,'#fff','#1c4a27',2,3)+L('M245 80V68H226','#1c4a27',6)+[[108,132,7],[160,126,9],[182,136,6],[90,142,5]].map(([x,y,q])=>O(x,y,q,'#ffffffcc','#3f9be0',2)).join('')]);
// temperatura y quemaduras
WIKI.pasos('calorquema',[
()=>L('M30 92H270',C,16)+L('M30 92H270','#ffb03a',10)+[[30,'315'],[270,'427']].map(([x,n])=>L(`M${x} 76v32`,C,5)+T(x+(x<99?-14:14),142,n,28,C,x<99?'start':'end',600)).join('')+[[105,'350'],[148,'370']].map(([x,n],i)=>L(`M${x} 70v44`,'var(--red)',6)+T(x+(i?2:-2),56,n,30,'var(--red)',i?'start':'end',600)).join('')+T(150,174,'°C',26,'var(--mut)','middle',600),
()=>llave(26,30,.95)+gota(98,74)+gota(98,102)+`<path d="M10 140Q40 122 90 130Q126 124 140 140Q148 156 130 160H10z" fill="#e2b48c" stroke="#7a4a2a" stroke-width="3"/>`+O(96,144,8,'#e0503a')+reloj(222,72,40)+T(222,154,'20 min',33,C,'middle',600)],'');
// prueba de jalón
WIKI.pasos('prueba',[
()=>cab('M10 95H150',ROJO,20)+con(148,95,1.45,1,9,0)+T(80,58,'12 AWG',30,C,'middle',600),
()=>viga(20,12,140,24)+cab('M90 30V66',ROJO,14)+R(80,62,20,28,PL,PB,3,2.5)+L('M90 90V104',PB,6)+pesa(90,126,.92,'32 kg')+R(196,34,84,62,'#1b1b1d','#8c8c8c',10,3)+R(206,44,64,30,'#b9c4a6','#333',3,2)+t(238,68,'32',26,'#111')+L('M238 34V14',C,6)+L('M238 96V112Q238 128 226 128T216 118',C,6)+t(238,90,'kg',14),
()=>viga(16,12,120,24)+cab('M76 30V60',ROJO,14)+R(66,56,20,26,PL,PB,3,2.5)+L('M76 82V96',PB,6)+pesa(76,120,.86,'kg')+persona(228,76)+bien(270,52)+L('M150 30V176','var(--line)',4,'stroke-dasharray="8 8"'),
()=>P.talon(20,60,1.1)+cab('M126 90H200',ROJO,12)+fl('M206 90H252',260,90)+bien(262,48)+pesa(166,128,.62,'')+mal(204,156)],'');
FIG.aguanta=['-8 -8 464 404',()=>fondo(464,404)+T(8,26,'It should hold at least',19,C,'start',600)+[['22',.64,3.6],['18',1.02,9],['14',1.63,23],['12',2.05,32],['10',2.59,36],['6',4.11,45]].map(([a,d,k],i)=>{const y=66+58*i;return O(24,y,d*6+4,ROJO)+O(24,y,d*6,CU,'#fff',1)+T(62,y+8,a+' AWG',21,C,'start',600)+R(166,y-15,k*4.1,30,'#55575a','none',4)+T(176+k*4.1,y+8,k+' kg',22,C,'start',600)}).join('')];
// sí
WIKI.pasos('confsi',[
()=>cab('M8 66H96',ROJO,17)+con(118,68,1.1,1,9,0)+poncha(226,54,.33)+['12','12','12'].map((n,i)=>nota(22+98*i,112,n)).join('')+T(102,136,'=',34,C,'middle',700)+T(200,136,'=',34,C,'middle',700),
()=>cab('M4 104H176',ROJO,15)+cob('M176 104H208',9)+R(60,86,78,36,'#1b1b1ddd','#8c8c8c',8,3)+con(226,104,.76,0,9,0)+fl('M66 66H124',132,66),
()=>cab('M36 112C96 30 204 190 266 78',ROJO,12)+nota(12,96,'27')+nota(226,54,'27'),
()=>`<path d="M40 84H260L246 176H54z" fill="#8a8f94" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>`+[[92,ROJO],[150,NEG],[208,ROJO]].map(([x,c])=>O(x,76,28,'none',c==NEG?'#9a9a9a':'#0006',11)+O(x,76,28,'none',c,8)).join('')+`<path d="M44 104H256L246 176H54z" fill="#8a8f94" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>`+bien(150,140)],'si');
// no
WIKI.pasos('confno',[
()=>cab('M4 112H120',ROJO,22)+R(120,100,86,24,'#d7dadd','#666',8,3)+L('M134 106H192','#fff',4)+cautin(176,98,-44,.72)+con(222,112,.76,0,11,0),
()=>R(140,30,150,136,'#414042','#141414',7,3)+cab('M4 78H156',ROJO,14)+cab('M4 112H156',ROJO,14)+R(150,78,62,34,NAR,'#8a3a0c',4,2.5)+t(252,60,'PDH',19)+ojo(144,95,36),
()=>cab('M4 74H86',ROJO,17)+R(84,58,52,32,PL,PB,3,2.5)+L('M96 58l8 32M112 58l-6 32M126 58l4 32','#6b6f73',4)+L('M136 74H170',PB,7)+O(186,74,17,PL,PB,3)+O(186,74,7,'var(--bg)',PB,2)+ojo(110,74,36)+L('M222 50L270 108M270 50L222 108',GRIS,9)+O(218,120,12,'none',ROJO,7)+O(274,120,12,'none',ROJO,7)+cab('M4 158H118',ROJO,17)+R(116,142,48,32,PL,PB,3,2.5)+L('M130 144v28M150 144v28','#6b6f73',5)+L('M164 158H184',PB,7)+O(200,158,17,PL,PB,3)+O(200,158,7,'var(--bg)',PB,2)+bien(258,160)],'no');
WIKI.pinta();
}
