// Dibujos de la página CAN. Luces: REV (SPARK MAX, PDH) y WPILib (Talon FX, CANcoder).
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,cab,cob,par,cincho,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,BIEN='#39c463',FALTA='#777';
Object.assign(ES,{"Controller":"Controlador","It’s for me":"Es para mí","Not for me":"No es para mí","The break is here":"El corte está aquí","Answers":"Responde","Missing":"Falta","Tool":"Programa","Code":"Código","Rhythm":"Ritmo","red":"rojo","orange":"naranja","yellow":"amarillo","off":"apagado","one second each":"un segundo cada uno","one side, then the other":"un lado y luego el otro","both together":"las dos juntas","slow and bright":"lento y brillante","about 3 changes a second":"unos 3 cambios por segundo","spare":"repuesto"});
const caja=(x,y,w,h,s,z=24,c='#1b1b1d',b='#8c8c8c')=>R(x,y,w,h,c,b,7,3)+t(x+w/2,y+h/2+z*.35,s,z),
// bus corto para un cuadro de 300: control, aparatos con luz y terminador. e: 1 responde, 0 falta
con=(x,y)=>R(x,y,54,46,'#141414','#8c8c8c',6,3)+[0,1,2].map(i=>R(x+8+14*i,y+8,9,10,i==1?AM:'#555','#222',1,1)).join('')+R(x+8,y+25,38,12,'#333','#777',2,1),
ap=(x,y,n,e=1)=>R(x,y,46,46,'#1b1b1d',e?'#8c8c8c':'#b3261e',6,3)+t(x+23,y+32,n,22,e?'#fff':'#aaa')+O(x+38,y+9,5,e?BIEN:'#444','#111',1.5),
ter=(x,y,o=1)=>o?R(x,y+4,44,38,'#1b7a3c','#fff',6,2)+t(x+22,y+30,'120',19):`<rect x="${x}" y="${y+4}" width="44" height="38" rx="6" fill="none" stroke="var(--red)" stroke-width="3.5" stroke-dasharray="6 5"/>`,
bus=(y,ds,o={})=>par(60,y+23,o.a??196,7)+(o.b?par(o.b,y+23,256-o.b,7):'')+con(6,y)+ds.map((d,i)=>ap(76+58*i,y,d[0],d[1])).join('')+ter(250,y,o.t??1),
met=(x,y,s,c='#fff')=>R(x,y,112,64,'#f0c63c','#111',9,3)+R(x+10,y+10,92,44,'#dfe8d8','#333',4,2)+T(x+56,y+42,s,28,'#111','middle',700);
// todos escuchan, uno responde
FIG.escuchan=['-8 -8 464 372',()=>fondo(464,372)+caja(8,8,150,56,'Controller',21)+L('M83 64V330','#0006',13)+L('M83 64V330',VE,9)+L('M83 64V330',AM,4)+F('M83 64V330',3)+[[23,'Intake'],[27,'Shooter'],[28,'Spindexer'],[32,'Kicker']].map(([n,s],i)=>{const y=92+68*i,m=n==27;return L(`M83 ${y+24}H140`,VE,9)+L(`M83 ${y+24}H140`,AM,4)+caja(140,y,140,48,'ID '+n,22,'#1b1b1d',m?BIEN:'#8c8c8c')+T(294,y+20,s,18,C,'start',600)+T(294,y+42,m?'It’s for me':'Not for me',18,m?'var(--grn)':'var(--mut)','start',m?600:500)}).join('')+R(190,14,190,44,ROJO,'#fff',7,2)+t(285,43,'27: 50 rps',22)];
// dónde se cortó
FIG.corte=['-8 -8 464 416',()=>fondo(464,416)+caja(8,8,150,50,'Controller',21)+[['M83 58V226',1],['M83 262V396',0]].map(([d])=>L(d,'#0006',13)+L(d,VE,9)+L(d,AM,4)).join('')+[[1,1],[2,1],[3,1],[4,0],[5,0]].map(([n,e],i)=>{const y=74+54*i+(i>2?38:0);return L(`M83 ${y+22}H140`,VE,9)+L(`M83 ${y+22}H140`,AM,4)+caja(140,y,120,44,'ID '+n,22,'#1b1b1d',e?BIEN:'#e2382b')+T(278,y+29,e?'Answers':'Missing',19,e?'var(--grn)':'var(--red)','start',600)}).join('')+`<g class="late">${L('M69 230L97 258M97 230L69 258','var(--red)',8)}</g>`+T(114,251,'The break is here',20,'var(--red)','start',600)];
WIKI.pasos('cablea',[
()=>R(40,24,220,146,'none','#8b9095',6,11)+L('M70 60H150V130H226V60','var(--blue)',7,'stroke-dasharray="3 11"')+[[70,60],[150,60],[150,130],[226,130],[226,60]].map(([x,y],i)=>O(x,y,14,i?'#1b1b1d':BIEN,'#fff',2.5)).join(''),
()=>P.talon(30,48,1.5)+P.G(200,66,1,R(0,0,84,46,'#fff','#333',5,3)+t(42,33,'27',28,'#111'))+fl('M196 90H184',178,90,180),
()=>par(8,95,150,9)+L('M158 86H190','#0006',8)+L('M158 86H190',AM,5.5)+L('M158 104H190','#0006',8)+L('M158 104H190',VE,5.5)+R(188,70,56,50,'#1b1b1d','#8c8c8c',5,3)+fl('M150 48H100',94,48,180),
()=>bus(72,[[1,1],[2,1],[3,1]]),
()=>bus(72,[[1,1],[2,1],[3,1]])+ojo(272,95,36),
()=>met(94,26,'60 Ω')+L('M120 90V130','#111',6)+L('M120 90V130','#777',2)+L('M180 90V130',ROJO,6)+par(20,146,260,9)]);
WIKI.pasos('terminador',[
()=>P.sc(66,48,.9)+R(94,142,112,36,'#1b7a3c','#fff',7,2)+t(150,169,'120 Ω',26),
()=>P.rio(98,14,.8)+R(94,142,112,36,'#1b7a3c','#fff',7,2)+t(150,169,'120 Ω',26),
()=>R(28,30,244,96,'#414042','#141414',8,4)+[AM,VE,AM,VE].map((c,i)=>R(50+22*i,58,16,44,c,'#222',2,2)).join('')+R(170,48,30,64,'#1b1b1b','#fff',4,3)+R(175,52,20,26,'#fff','none',2)+t(238,74,'ON',24)+T(150,164,'PDH',26,C,'middle',600),
()=>P.canivore(76,40,1.35)+R(94,142,112,36,'#1b7a3c','#fff',7,2)+t(150,169,'120 Ω',26),
()=>par(8,95,150,9)+L('M158 86H196V80M158 104H196V110','#0006',7)+L('M158 86H196V80',AM,5)+L('M158 104H196V110',VE,5)+R(182,72,28,46,'#d9b98a','#6b4a1c',9,3)+L('M184 84H208M184 94H208M184 104H208','#7a3a00',3)+T(254,104,'120 Ω',26,C,'middle',600)]
,'');
// el multímetro dice
const mide=(s,b,c)=>()=>met(94,14,s)+b;
WIKI.pasos('ohms',[mide('60 Ω',bus(108,[[1,1],[2,1],[3,1]])),mide('120 Ω',bus(108,[[1,1],[2,1],[3,1]],{t:0})+ojo(272,131,34)),mide('40 Ω',bus(108,[[1,1],['',1],[3,1]])+ter(135,108)+ojo(157,131,34)),
mide('0 Ω',L('M20 112H120L180 148H280',AM,8)+L('M20 148H120L180 112H280',VE,8)+ojo(150,130,32)),mide('OL',bus(108,[[1,1],[2,1],[3,1]],{a:10,b:226,t:0}))],'');
WIKI.pasos('busqueda',[
()=>P.talon(58,34,1.9)+P.luz(210,44,'#e2382b','slow',11)+P.luz(210,134,'#e2382b','slow b',11),
()=>R(72,16,156,158,'#fff','#333',9,4)+[[1,1],[2,1],[3,0],[4,1]].map(([n,e],i)=>t(104,50+36*i,n,26,'#111')+(e?L(`M150 ${42+36*i}l9 9 18-20`,'#1b7a3c',6):L(`M152 ${32+36*i}l20 20m0-20l-20 20`,'#b3261e',6))).join(''),
()=>R(40,46,80,64,NAR,'#7a3a00',8,3)+t(80,89,'40',34)+R(50,110,12,30,GRIS,'#444',1,2)+R(98,110,12,30,GRIS,'#444',1,2)+cab('M150 74H290',ROJO,14)+cab('M150 116H290',NEG,14)+fl('M130 150H200',206,150),
()=>met(94,50,'60 Ω'),
()=>par(14,60,110)+par(176,60,110)+L('M150 34V88','var(--red)',5,'stroke-dasharray="8 7"')+met(14,98,'120 Ω')+met(174,98,'120 Ω'),
()=>P.talon(20,50,1.5)+par(166,95,124,9)+fl('M228 60V40',228,32,-90)+fl('M228 130V150',228,158,90)]);
// qué ves y qué significa
WIKI.pasos('sintomascan',[
()=>bus(72,[[1,0],[2,0],[3,0]],{a:10,b:78})+ojo(68,95,24),
()=>bus(72,[[1,1],[2,0],[3,0]],{a:66,b:146})+ojo(128,95,24),
()=>bus(72,[[1,1],[2,0],[3,1]]),
()=>bus(72,[[1,1],[7,1],[7,0]])+ojo(215,95,40),
()=>P.talon(8,50,1.4)+R(170,72,36,46,'#e8e8e8','#555',4,3)+par(206,95,86,9)+`<path d="M156 14l7 17 17-9-7 17 18 5-18 6 7 16-17-8-7 17-7-17-17 8 7-16-18-6 18-5-7-17 17 9z" fill="#f0c63c" stroke="#7a5a00" stroke-width="2.5"/>`+ojo(156,97,22),
()=>R(14,40,122,120,'#fff','#333',9,4)+R(164,40,122,120,'#1b1b1d','#8c8c8c',9,4)+t(75,122,'27',46,'#111')+t(225,122,'26',46)+T(75,28,'Tool',24,C,'middle',600)+T(225,28,'Code',24,C,'middle',600),
()=>bus(72,[[1,1],[2,1],[3,1]],{t:0})+`<g class="slow">${[99,157,215].map(x=>`<path d="M${x-15} 58L${x} 30L${x+15} 58z" fill="#f0c63c" stroke="#7a5a00" stroke-width="2.5"/>`+t(x,55,'!',20,'#000')).join('')}</g>`+ojo(272,95,34)]
,'');
// luces: a y b son los colores; el renglón de abajo es el ritmo, para que se entienda sin movimiento
const ritmo=(cs,y=152,h=22)=>cs.map((c,i)=>R(40+37*i,y,34,h,c||'none',c?'#222':'var(--mut)',4,2)).join(''),dosl=(c,j)=>ritmo([c,0,c,0,c,0],138,18)+ritmo(j?[c,0,c,0,c,0]:[0,c,0,c,0,c],160,18),
dos=(x,y,a,b,s,r=13)=>O(x,y,r+3,'#222','#ddd',2)+O(x,y,r,b)+`<circle class="mitad" style="--t:${s}s" cx="${x}" cy="${y}" r="${r}" fill="${a}"/>`,
ro='#ff3b2f',na='#ff8a1f',ye='#ffd92e',tal=(c,j)=>P.talon(68,18,1.6)+[32,100].map((y,i)=>O(196,y,16,'#222','#ddd',2)+`<circle class="mitad${i&&!j?' b':''}" style="--t:.8s" cx="196" cy="${y}" r="13" fill="${c}"/>`).join('');
WIKI.pasos('lucescan',[
()=>tal(ro)+dosl(ro),()=>tal(na)+dosl(na),()=>tal(na,1)+dosl(na,1),
()=>P.cancoder(104,10,1.75)+O(148,26,13,'#222','#ddd',2)+`<circle class="mitad" style="--t:1.6s" cx="148" cy="26" r="10" fill="${ro}"/>`+ritmo([ro,ro,0,0,ro,ro]),
()=>P.max(60,40,1.8)+dos(206,112,ro,ye,2)+ritmo([ro,ro,ye,ye,ro,ro]),
()=>R(40,20,220,112,'#414042','#141414',8,4)+t(98,64,'PDH',28)+[AM,VE,AM,VE].map((c,i)=>R(62+16*i,86,12,32,c,'#222',1,1.5)).join('')+t(196,58,'STATUS',19)+dos(196,92,na,ye,.6)+ritmo([na,ye,na,ye,na,ye])],'');
// para que no falle en competencia
WIKI.pasos('compsi',[
()=>P.talon(14,46,1.5)+P.G(172,64,1,R(0,0,118,58,'#fff','#333',5,3)+t(59,41,'27 · S3',28,'#111')),
()=>R(14,58,76,74,'#1b1b1d','#8c8c8c',6,3)+R(88,76,30,38,'#e8e8e8','#555',3,2.5)+viga(150,110,140,28)+par(118,95,172,8)+cincho(206,106,54),
()=>met(16,56,'60 Ω')+R(168,20,112,150,'#fff','#333',8,4)+[0,1,2,3].map(i=>L(`M184 ${46+34*i}l7 7 13-15`,'#1b7a3c',5)+L(`M216 ${46+34*i}H262`,'#555',5)).join(''),
()=>R(18,50,264,118,'#c98a3d','#5a3a10',10,4)+R(30,62,240,94,'#8a5a20','none',6)+par(50,90,120,8)+par(50,130,120,8)+R(188,80,66,56,'#1b7a3c','#fff',7,3)+t(221,116,'120',26)],'si');
WIKI.pasos('compno',[
()=>R(80,44,140,102,'#1b1b1d','#8c8c8c',9,4)+t(150,112,'ID 0',42),
()=>cab('M8 66H292',ROJO,24)+cab('M8 94H292',NEG,24)+par(8,122,284,8)+`<g class="onda">${L('M60 150q8-10 0-20M150 150q8-10 0-20M240 150q8-10 0-20','var(--red)',5)}</g>`,
()=>par(8,120,284,9)+L('M66 114V96M150 114V96M234 114V96',AM,5)+[[22,'FD'],[106,'FD']].map(([x,s])=>caja(x,48,88,48,s,26)).join('')+caja(190,48,88,48,'SPARK',21,'#1b1b1d','#e2382b')+ojo(234,72,46)],'no');
WIKI.pinta();
}
