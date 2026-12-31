// Dibujos de la página Cables. Largos de pelado: PDH, REV; Wago 221, Wago; CAN, WPILib.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,cab,cob,par,cincho,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P;
Object.assign(ES,{"PDH, motor channel":"PDH, canal de motor","PDH, battery input":"PDH, entrada de la batería","Wago 221":"Wago 221","CAN on the roboRIO":"CAN en el roboRIO","CAN on the PDH":"CAN en el PDH","Example: motor channel of the PDH, 12 mm":"Ejemplo: canal de motor del PDH, 12 mm","Good":"Bien","Too much":"De más","Too little":"De menos","12 mm of copper, all inside":"12 mm de cobre, todo adentro","Copper shows outside":"Queda cobre afuera","It clamps the plastic":"Aprieta el plástico",
"Wrong":"Mal","Right":"Bien","Every pull reaches the connector":"Cada jalón llega al conector","The zip tie takes the pull":"El cincho recibe el jalón","Our battery":"Nuestra batería","Battery and main breaker":"Batería e interruptor","minimum":"mínimo","Motors":"Motores","breaker of 31 to 40 A":"breaker de 31 a 40 A","Breaker of 21 to 30 A":"Breaker de 21 a 30 A","Radio, controller":"Radio, controlador","breaker of 6 to 20 A":"breaker de 6 a 20 A","CAN and signals":"CAN y señales","breaker of 5 A or less":"breaker de 5 A o menos","wire thickness":"grueso del cable","Lever":"Palanca","Crimped":"Ponchado","Anderson":"Anderson","Lost over 1 m at 200 A":"Se pierde en 1 m a 200 A","Positive":"Positivo","Negative":"Negativo","Black with a stripe":"Negro con raya","string":"hilo","Off":"Apagado","Pit list":"Lista del pit","CAN repair":"Reparar CAN","tape":"cinta"});
// conector a escala: 9 unidades por milímetro
const largo=(y,n,mm,c,cu,g,k)=>{const x=150,w=mm*9;return T(8,y+20,n,19,C,'start',600)+cab(`M8 ${y+58}H${x}`,c,g)+cob(`M${x} ${y+58}H${x+w}`,g*.62)+
(k=='pdh'?R(x-8,y+34,w+24,48,'#414042aa','#141414',5,3)+R(x+10,y+28,Math.min(60,w-10),16,NAR,'#8a3a0c',3,2):k=='wago'?R(x-8,y+34,w+24,48,'#e4eaeeaa','#6b6f73',6,3)+R(x+10,y+30,60,14,NAR,'#8a3a0c',3,2):R(x-8,y+34,w+24,48,k=='rio'?'#d9dadbaa':'#414042aa','#333',4,3)+R(x+18,y+30,22,12,'#e8e8e8','#555',2,2))+
L(`M${x} ${y+93}H${x+w}M${x} ${y+86}v14M${x+w} ${y+86}v14`,'var(--red)',4)+T(x+w+30,y+66,mm+' mm',26,C,'start',600)};
FIG.largos=['-8 -8 464 566',()=>fondo(464,566)+largo(0,'PDH, motor channel',12,ROJO,1,22,'pdh')+largo(110,'PDH, battery input',20,ROJO,1,34,'pdh')+largo(220,'Wago 221',11,ROJO,1,20,'wago')+largo(330,'CAN on the roboRIO',8,AM,1,12,'rio')+largo(440,'CAN on the PDH',9,VE,1,12,'pdhc')];
const pela=(k,a,b)=>()=>{const x=k==1?92:k==2?206:150;return R(150,52,122,82,'#414042','#141414',6,3)+R(162,42,62,18,NAR,'#8a3a0c',3,2)+T(212,126,'PDH',15,'#fff','middle',600)+R(142,80,96,28,'#1b1b1b','none',2)+cab(`M8 94H${x}`,ROJO,22)+cob(`M${x} 94H${k==2?222:234}`,13)+(k==1?ojo(120,94,26):k==2?ojo(182,94,26):'')+T(150,30,a,21,k?'var(--red)':'var(--grn)','middle',600)+T(150,168,b,18)};
WIKI.pasos('pelado',[pela(0,'Good','12 mm of copper, all inside'),pela(1,'Too much','Copper shows outside'),pela(2,'Too little','It clamps the plastic')],'',1);
// alivio de tensión
WIKI.pasos('jalon',[
()=>R(210,58,80,74,'#414042','#8c8c8c',5,3)+R(190,80,30,30,'#e8e8e8','#555',3,2.5)+cab('M8 95H192',ROJO,12)+fl('M130 62H70',64,62,180,'#cf2e22')+ojo(200,95,30)+T(150,28,'Wrong',21,'var(--red)','middle',600)+T(150,168,'Every pull reaches the connector',17),
()=>R(210,58,80,74,'#414042','#8c8c8c',5,3)+R(190,80,30,30,'#e8e8e8','#555',3,2.5)+viga(8,106,96,28)+cab('M8 95H84C116 95 110 54 138 58S160 95 192 95',ROJO,12)+cincho(66,104,54)+fl('M52 62H22',16,62,180,'#cf2e22')+T(150,28,'Right',21,'var(--grn)','middle',600)+T(150,168,'The zip tie takes the pull',17)],'',1);
// grosor: cobre a escala, 6 unidades por milímetro
FIG.grosor=['-8 -8 464 486',()=>fondo(464,486)+[['4 AWG',5.19,'Our battery',''],['6 AWG',4.11,'Battery and main breaker','minimum'],['12 AWG',2.05,'Motors','breaker of 31 to 40 A'],['14 AWG',1.63,'Breaker of 21 to 30 A',''],['18 AWG',1.02,'Radio, controller','breaker of 6 to 20 A'],['22 AWG',.64,'CAN and signals','breaker of 5 A or less']].map(([n,d,a,b],i)=>{const y=42+78*i;return O(44,y,d*6+7,i==5?AM:ROJO)+O(44,y,d*6,CU,'#fff',1.5)+T(98,y+8,n,23,C,'start',600)+T(196,y+(b?-1:7),a,19,C,'start',600)+(b?T(196,y+22,b,16,'var(--mut)','start'):'')}).join('')];
// partes que se mueven: van en los tres ### de la sección
WIKI.pasos('mueve',[
()=>viga(24,20,24,156)+`<g class="sube1" style="animation-name:none">${R(48,44,88,40,'#c3c7cb','#6b6f73',4,3)}</g>`+L('M136 64H196Q240 64 240 108T196 152H48','#8c8c8c',30)+L('M136 64H196Q240 64 240 108T196 152H48','#333',25)+L('M136 64H196Q240 64 240 108T196 152H48','#8c8c8c',23,'style="stroke-linecap:butt" stroke-dasharray="3 12"')+cab('M120 64H196Q240 64 240 108T196 152H36',ROJO,6)+fl('M92 34V22',92,14,-90)+fl('M92 96V106',92,114,90),
()=>`<g transform="translate(110 128)rotate(-40)">${viga(0,-14,170,28)}</g>`+viga(8,136,104,28)+O(112,128,17,'#55575a','#222',3)+cab('M8 124H88Q112 124 124 112L232 22',ROJO,9)+P.bien(150,150),
()=>cab('M40 176V120Q40 50 110 50H280',ROJO,12)+L('M110 120L62 70','var(--blue)',4)+O(110,120,6,AZ)+T(120,112,'10 ×',34,C,'start',600)+T(120,142,'wire thickness',18,C,'start')],'',1);
// planear la ruta
const brazo=(g,o=1)=>`<g transform="translate(90 140)rotate(${g})" opacity="${o}">${viga(0,-13,150,26)}</g>`,sh=(x,y,s,n)=>P.G(x,y,s,R(0,0,64,34,'#fff','#333',4,2.5)+t(32,24,n,20,'#111'));
WIKI.pasos('planea',[
()=>R(30,48,240,118,'none','#8b9095',6,12)+P.pdh(62,62,.17)+P.talon(136,62,.6)+P.talon(136,116,.6)+P.max(204,64,.5)+P.cancoder(220,104,.7),
()=>brazo(-8,.35)+brazo(-52)+O(90,140,15,'#55575a','#222',3)+fl('M232 116Q222 62 190 40',184,36,212)+viga(40,150,100,24),
()=>viga(30,40,26,130)+viga(30,144,240,26)+cab('M44 34V156H262',ROJO,9)+O(196,82,34,'none',GRIS,10)+O(196,82,10,GRIS)+Array.from({length:8},(_,i)=>`<rect x="190" y="36" width="12" height="12" fill="${GRIS}" transform="rotate(${45*i} 196 82)"/>`).join('')+P.mal(238,48)+P.bien(74,118),
()=>viga(44,44,26,126)+viga(44,144,220,26)+L('M57 40V157H258',AZ,5,'stroke-dasharray="3 9"')+R(166,62,86,50,'#f0c63c','#111',8,3)+t(209,94,'cm',24,'#111')+L('M166 104H112','#f0c63c',12)+L('M112 98v12M126 98v7M140 98v7M154 98v7','#111',2)+T(150,30,'string',18,AZ,'middle',600),
()=>cab('M20 128C90 40 210 190 280 78',ROJO,11)+sh(16,92,1,'27')+sh(216,48,1,'27'),
()=>viga(20,96,260,34)+cab('M10 112H290',ROJO,11)+cincho(80,112,44)+cincho(150,112,44)+cincho(220,112,44)+P.luz(150,48,'#39c463','',11)]);
// 4 AWG contra 6 AWG: cobre a escala y voltaje que se pierde
FIG.cuatro=['-8 -8 464 246',()=>fondo(464,246)+[['4 AWG',5.19,.16,'0.16 V','var(--grn)',0],['6 AWG',4.11,.26,'0.26 V','var(--red)',112]].map(([n,d,v,s,c,y])=>O(56,56+y,d*7+8,ROJO)+O(56,56+y,d*7,CU,'#fff',1.5)+T(116,36+y,n,22,C,'start',600)+R(116,48+y,v*900,30,c,'none',4)+T(126+v*900,71+y,s,22,C,'start',600)).join('')+T(116,222,'Lost over 1 m at 200 A',17,'var(--mut)','start')];
// colores: regla R624
FIG.colores=['-8 -8 464 236',()=>fondo(464,236)+T(8,24,'Positive',19,C,'start',600)+[[ROJO],['#e6ca3a'],['#f4f4f4'],['#7a4a26'],[NEG,1]].map(([c,r],i)=>cab(`M${20+88*i} 52V104`,c,20)+(r?L(`M${20+88*i} 52V104`,'#fff',4):'')).join('')+T(8,150,'Negative',19,C,'start',600)+cab('M20 176V208',NEG,20)+cab('M108 176V208','#2f6fd6',20)+T(448,134,'Black with a stripe',15,'var(--mut)','end')];
// con qué sujetar
WIKI.pasos('sujetar',[
()=>viga(16,76,268,36)+cab('M8 94H292',ROJO,14)+cincho(110,94,54)+cincho(190,94,54),
()=>cab('M8 82H292',ROJO,12)+cab('M8 98H292',NEG,12)+cab('M8 114H292',ROJO,12)+R(120,64,60,68,'#2b2b2b','#8c8c8c',5,3)+R(150,64,36,68,'#444','#8c8c8c',3,2),
()=>cab('M8 84H292',ROJO,10)+cab('M8 98H292',AM,8)+cab('M8 111H292',VE,8)+R(60,68,180,58,'#333','#8c8c8c',8,3)+L(Array.from({length:8},(_,i)=>`M${70+20*i} 70l20 54M${90+20*i} 70l-20 54`).join(''),'#999',2.5),
()=>L('M36 150H178Q236 150 236 96T178 42H120','#8c8c8c',38)+L('M36 150H178Q236 150 236 96T178 42H120','#333',32)+L('M36 150H178Q236 150 236 96T178 42H120','#8c8c8c',30,'style="stroke-linecap:butt" stroke-dasharray="3 15"')+cab('M36 150H178Q236 150 236 96T178 42H100',ROJO,7),
()=>R(130,16,40,158,'#c3c7cb','#6b6f73',2,3)+R(118,68,64,54,'#111','#8c8c8c',12,3)+cab('M10 95H290',ROJO,14)]
,'');
WIKI.pasos('sujetasi',[
()=>R(214,66,70,58,'#414042','#8c8c8c',5,3)+viga(10,104,190,30)+cab('M10 95H150C178 95 170 60 194 74S200 95 216 95',ROJO,11)+cincho(120,100,50),
()=>cab('M8 95H92',ROJO,11)+cab('M176 95H292',ROJO,11)+`<g fill="none">${[34,27,20].map(r=>O(134,95,r,'none','#0006',11)+O(134,95,r,'none',ROJO,6)).join('')}</g>`+cincho(134,62,26)+cincho(134,128,26),
()=>cab('M4 84H70',NEG,12)+cab('M4 108H70',ROJO,12)+cab('M230 84H296',NEG,12)+cab('M230 108H296',ROJO,12)+R(64,64,86,64,ROJO,'#7d150d',6,3)+R(152,64,86,64,ROJO,'#7d150d',6,3)+t(104,102,'SB50',18)+t(196,102,'SB50',18)+R(58,52,186,88,'none','#111',10,8)+R(136,42,28,18,'#111','#c9c9c9',3,2),
()=>P.talon(60,56,1.7)+P.luz(196,60,'#39c463','slow',9)+P.luz(196,150,'#39c463','slow',9)]
,'si');
WIKI.pasos('sujetano',[
()=>`<path d="M8 84H120Q150 100 180 84H292V108H180Q150 94 120 108H8z" fill="${ROJO}" stroke="#0006" stroke-width="2"/>`+R(144,70,12,52,'#111','#c9c9c9',2,2)+ojo(150,96,36),
()=>viga(10,78,280,36)+cab('M8 96H292',ROJO,12)+Array.from({length:12},(_,i)=>cincho(30+22*i,96,50)).join(''),
()=>`<g class="gira" style="animation-duration:5s">${O(190,95,58,'#8f8f8f','#444',4)}${L('M190 50V140M145 95H235','#444',5)}</g>`+cab('M8 95H120Q150 95 168 70',ROJO,11)+cincho(164,74,28)+fl('M250 40Q284 70 276 120',274,126,104)]
,'no');
// reparar un cable
const roto='M150 84l-10 10 12 6-10 10';
WIKI.pasos('repara',[
()=>`<path d="M150 190V116L168 88L186 116V190z" fill="#9aa0a5" stroke="#444" stroke-width="3"/>`+cab('M8 82H140',ROJO,14)+cab('M196 82H292',ROJO,14)+cob('M140 82H158M178 82H196',7)+ojo(168,84,34),
()=>cab('M8 95H92',ROJO,14)+cab('M208 95H292',ROJO,14)+cob('M92 95H122M178 95H208',8)+L('M136 40V150M164 40V150','var(--red)',4,'stroke-dasharray="8 8"')+L('M134 150l32-32M166 150l-32-32',GRIS,9)+O(130,158,12,'none',ROJO,7)+O(170,158,12,'none',ROJO,7),
()=>cab('M8 95H74',ROJO,14)+cob('M74 95H92',8)+cab('M124 95H176',ROJO,14)+cob('M106 95H124M176 95H194',8)+cab('M226 95H292',ROJO,14)+cob('M208 95H226',8)+T(150,60,'12 AWG',30,C,'middle',600),
()=>[['Lever',52],['Crimped',104],['Anderson',156]].map(([n,y],i)=>T(8,y+(i?9:12),n,25,C,'start',600)+cab(`M142 ${y}H165`,ROJO,12)+cab(`M260 ${y}H296`,ROJO,12)+(i==0?P.linea(158,y-13,1):i==1?R(166,y-12,94,24,'#2f6fd6','#1a3f80',10,2)+L(`M190 ${y-9}v18M236 ${y-9}v18`,'#1a3f80',5):R(162,y-17,49,34,ROJO,'#7d150d',4,3)+R(214,y-17,49,34,ROJO,'#7d150d',4,3))).join(''),
()=>cab('M30 104H270',ROJO,14)+R(82,86,136,36,'#1b1b1bdd','#8c8c8c',10,3)+fl('M66 58H32',26,58,180)+fl('M234 58H268',274,58)+T(150,158,'',16),
()=>viga(10,112,280,30)+cab('M8 95H292',ROJO,13)+R(100,80,100,30,'#1b1b1b','#8c8c8c',9,3)+cincho(56,106,60)+cincho(244,106,60)]);
// entre rondas
WIKI.pasos('rapida',[
()=>P.principal(18,44,.9)+cab('M150 95H214',ROJO,16)+cob('M214 95H262',9)+L('M214 124H262M214 117v14M262 117v14','var(--red)',4)+T(232,162,'11 mm',30,C,'middle',600),
()=>cab('M4 118H92',ROJO,12)+cab('M208 118H296',ROJO,12)+P.linea(72,98,1.42,1,1)+fl('M20 78H52',58,78)+fl('M280 78H248',242,78,180),
()=>cab('M4 95H100',ROJO,12)+cab('M200 95H296',ROJO,12)+P.linea(84,78,1.2)+cincho(50,95,34)+cincho(250,95,34)+R(110,130,80,50,'#fff','#333',4,2.5)+L('M122 144H178M122 156H178M122 168H158','#555',3)]);
// cable de CAN
WIKI.pasos('cansi',[
()=>par(8,95,82)+par(212,95,82)+cab('M90 86H112',AM,5)+cab('M190 86H212',AM,5)+cab('M90 104H112',VE,5)+cab('M190 104H212',VE,5)+R(108,58,84,32,'#e4eaeecc','#6b6f73',5,2.5)+R(108,100,84,32,'#e4eaeecc','#6b6f73',5,2.5)+L('M108 74H192',AM,5)+L('M108 116H192',VE,5)+L('M90 86L108 74M192 74L212 86',AM,5)+L('M90 104L108 116M192 116L212 104',VE,5)]
,'si');
WIKI.pasos('canno',[
()=>par(8,95,82)+par(212,95,82)+L('M90 86L212 104',AM,6)+L('M90 104L212 86',VE,6)+ojo(151,95,30),
()=>cab('M8 95H104',ROJO,13)+cab('M196 95H292',ROJO,13)+L('M104 92C124 78 132 112 150 95S178 78 196 95M104 98C124 112 132 78 150 95S178 112 196 98',CU,6)+R(118,72,58,46,'#2b2b2bbb','#8c8c8c',3,2.5)+`<path d="M176 74L206 58L196 100L176 116z" fill="#2b2b2bbb" stroke="#8c8c8c" stroke-width="2.5"/>`+T(150,158,'tape',28)]
,'no');
// qué te dice la falla
WIKI.pasos('fallacable',[
()=>viga(20,128,120,26)+`<g transform="translate(130 140)rotate(-38)">${viga(0,-13,150,26)}</g>`+O(132,140,14,'#55575a','#222',3)+cab('M10 112H96Q126 112 142 96L240 22',ROJO,9)+ojo(134,104,26),
()=>P.sb50(60,48,.95)+P.sb50(262,140,.95).replace('translate(262 140)','translate(262 140) rotate(180)')+ojo(160,94,34),
()=>cab('M8 95H120',ROJO,16)+`<path d="M120 84Q150 78 162 88L158 106Q140 114 120 106z" fill="#5a3010"/>`+cob('M158 96H196',9)+O(222,96,26,'#d98b4a','#7a4a1c',4)+O(222,96,11,'var(--bg)','#7a4a1c',3)+`<g class="onda">${L('M132 66q-8-10 0-20t0-20M156 66q-8-10 0-20t0-20','var(--red)',5)}</g>`,
()=>[[34,NAR,'40'],[186,'#1f8a4c','60']].map(([x,c,n])=>R(x,50,80,64,c,'#0007',8,3)+t(x+40,93,n,34)+R(x+10,114,12,32,GRIS,'#444',1,2)+R(x+58,114,12,32,GRIS,'#444',1,2)).join('')+fl('M126 82H158',164,82)+P.mal(268,48),
()=>P.mk(18,76,.6)+P.principal(172,82,.85)+L('M112 72V44H182V121',ROJO,11)+ojo(112,72,20)+ojo(186,121,20)]
,'');
// antes de cada partido
WIKI.pasos('antes',[
()=>brazo(-8,.35)+brazo(-46)+O(90,140,15,'#55575a','#222',3)+cab('M20 170Q70 172 92 142T196 44',ROJO,8)+fl('M244 118Q236 70 208 46',202,42,214),
()=>R(20,62,92,66,'#1b1b1d','#8c8c8c',8,3)+t(66,102,'27',26)+R(108,78,30,34,'#e8e8e8','#555',3,2.5)+par(140,95,76)+fl('M226 95H272',278,95),
()=>P.mk(58,58,.75)+fl('M44 48Q50 16 90 24',98,27,22)+P.mal(180,40)+T(236,48,'',16),
()=>viga(10,34,280,28)+cab('M8 48H70C110 48 90 150 150 150S196 48 230 48H292',ROJO,11)+cincho(50,48,42)+cincho(250,48,42)+L('M146 34v14M154 62v-12','#111',8)+ojo(150,150,30)]
,'');
WIKI.pinta();
}
