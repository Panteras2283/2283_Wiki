// Dibujos de la página Sensores y LEDs. Voltajes: hoja de datos de cada fabricante. Puerto Smart I/O: hoja de datos de Systemcore.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,G,t,cab,cob,par,cincho,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P;
Object.assign(ES,{"less than 10 cm":"menos de 10 cm","Off and on":"Apagar y prender","Limit switch":"Limit switch","needs nothing":"no pide nada","Magnetic, REV":"Magnético, REV","3.3 to 5 V":"3.3 a 5 V","Beam, Adafruit 5 mm":"Barrera, Adafruit 5 mm","3.3 to 5.5 V":"3.3 a 5.5 V","Through Bore, REV":"Through Bore, REV","Color V3, REV":"Color V3, REV","3.3 V, on I2C":"3.3 V, en I2C","Infrared E18-D80NK":"Infrarrojo E18-D80NK","5 V":"5 V","Banner QS18":"Banner QS18","10 to 30 V":"10 a 30 V","CANcoder, CANrange, Pigeon 2":"CANcoder, CANrange, Pigeon 2","12 V, on CAN":"12 V, por CAN","Systemcore gives 3.3 V":"Systemcore da 3.3 V",
"5 or 12 V sensor":"Sensor de 5 o 12 V","powers and reads":"alimenta y lee","sends it by CAN":"lo manda por CAN","empty":"libre","touched":"tocado","// true = touched":"// true = tocado","Distribution":"Distribución","12 V":"12 V","Regulator":"Regulador","LED strip, WS2812B":"Tira de LEDs, WS2812B","Join the −":"El − va unido","Data":"Datos","Power":"Energía","Normal":"Normal","All white, at full":"Todo blanco, al máximo","LEDs":"LEDs","All of Systemcore’s 3.3 V: 0.85 A":"Todo el 3.3 V de Systemcore: 0.85 A","5 V, more amps":"5 V, más amperes","level":"nivel","Level shifter":"Adaptador","roboRIO":"roboRIO"});
const N1='#1b1b1d',wh=(d,w)=>L(d,'#555',w+4,'style="stroke-linecap:butt"')+L(d,'#f4f4f4',w,'style="stroke-linecap:butt"'),led=['#ff3b2f','#ffd92e','#39c463','#4b86ff','#b56be0'],
// micro switch: C, NO y NC de izquierda a derecha. p=1: apretado
sw=(x,y,s,p=0,k=1)=>G(x,y,s,L(p?'M14 0L82 -8':'M14 0L80 -26',GRIS,5)+O(p?86:84,p?-13:-32,8,'#e8e8e8','#444',2)+R(48,-8,9,10,ROJO,'#7d150d',2,1.5)+R(0,0,96,42,N1,GRIS,5,2.5)+[14,48,82].map(X=>R(X-5,42,10,16,'#c9c9c9','#555',1,1.5)).join('')+(k?['C','NO','NC'].map((n,i)=>t(14+34*i,32,n,17)).join(''):'')),
// puerto Smart I/O: S arriba, 3.3 V en medio, − abajo
sio=(x,y,s=1,l=1)=>G(x,y,s,R(0,0,40,96,N1,GRIS,5,3)+[['#fff',''],[ROJO,''],['#000','']].map(([c],i)=>R(10,9+30*i,20,18,c,c=='#000'?'#999':'none',2,1.5)).join('')+(l?['S','+','−'].map((n,i)=>T(56,26+30*i,n,24,C,'middle',700)).join(''):'')),
ir=(x,y,s=1)=>R(x,y,26*s,44*s,N1,GRIS,4,2.5),bola=(x,y,r)=>O(x,y,r,'#f0c63c','#000',2.5),haz=(x,y,X)=>L(`M${x} ${y}H${X}`,'#e2382b',5,'stroke-dasharray="3 9"'),
ima=(x,y,s=1)=>G(x,y,s,R(0,0,20,14,ROJO,'#333',2,1.5)+R(20,0,20,14,'#2f6fd6','#333',2,1.5)),
tbe=(x,y,s=1)=>G(x,y,s,R(-30,-28,60,56,'#2b2b2d',GRIS,8,2.5)+O(0,0,19,'#55575a','#888',2)+'<path d="M-11 0L-5.5-9.5H5.5L11 0L5.5 9.5H-5.5z" fill="var(--bg)" stroke="#111" stroke-width="2"/>'+R(26,-10,10,20,'#eee','#555',2,1.5)),
colr=(x,y,s=1)=>G(x,y,s,R(0,0,52,40,'#26282b',GRIS,5,2.5)+O(26,18,10,'#dfe8ff','#777',2)+O(26,18,4,'#111')),
e18=(x,y,s=1)=>G(x,y,s,L('M0 14H-14','#333',6)+R(0,0,56,28,'#e8752a','#7a3a00',3,2)+[12,20,28,36,44].map(X=>L(`M${X} 1V27`,'#7a3a00',1.5)).join('')+R(56,5,6,18,'#7a1010','#333',2,1.5)),
qs=(x,y,s=1)=>G(x,y,s,R(0,0,30,46,'#f0c63c','#5a4500',4,2.5)+O(15,17,9,'#5a1010','#333',2)+L('M15 46V56','#333',6)),
rango=(x,y,s=1)=>G(x,y,s,R(0,0,44,56,N1,GRIS,6,2.5)+O(22,18,8,'#5a1a5a','#777',2)+O(22,38,5,'#333','#777',2)),
sb=(x,y,r=0)=>`<g transform="translate(${x} ${y})${r?'scale(-1 1)':''}">${cab('M-34 -10H2',NEG,11)+cab('M-34 10H2',ROJO,11)+R(0,-22,46,44,ROJO,'#7d150d',4,3)+L('M46 -10H54M46 10H54',CU,8)}</g>`,
fuera=()=>P.principal(88,12,.92)+sb(48,140)+sb(252,140,1)+T(216,66,'OFF',28,'var(--red)','start',700),
strip=(x,y,n,h=34,c)=>R(x,y,n*h+8,h,'#efefef','#777',3,2.5)+Array.from({length:n},(_,i)=>R(x+8+h*i,y+h*.18,h*.64,h*.64,c||led[i%5],'#555',3,1.5)).join(''),
reg=(x,y,w=84,h=62)=>R(x,y,w,h,'#1f5a35',GRIS,6,3)+t(x+w/2,y+h/2+9,'5 V',26),
yema=(x,y)=>`<path d="M${x-13} ${y-52}V${y-12}Q${x} ${y+8} ${x+13} ${y-12}V${y-52}" fill="#e0a878" stroke="#5a3010" stroke-width="3"/>`,
brazo=(x,y,g,w=130)=>`<g transform="translate(${x} ${y})rotate(${g})">${viga(0,-13,w,26)}</g>`;
// qué quieres saber
WIKI.pasos('cualsensor',[
()=>viga(14,49,175,30)+fl('M76 110H146',152,110)+`<g transform="translate(212 150)rotate(-90)">${sw(0,0,1,1,0)}</g>`,
()=>ir(30,68,1.2)+ir(238,68,1.2)+haz(66,95,112)+bola(150,95,36)+L('M190 95H234','var(--line)',4,'stroke-dasharray="3 9"'),
()=>rango(22,62,1.2)+R(244,30,22,130,'#c3c7cb','#6b6f73',3,3)+haz(80,84,240)+fl('M160 126H224',230,126)+fl('M160 126H96',90,126,180)+T(160,168,'cm',34,C,'middle',700),
()=>L('M92 140H262','var(--line)',5,'stroke-dasharray="4 9"')+brazo(92,140,-40,150)+O(92,140,22,'#55575a','#222',3)+O(92,140,8,'#c7c7c7','#333',2)+L('M190 140A98 98 0 0 0 167 77',AZ,6)+T(232,112,'40°',36,AZ,'middle',700),
()=>`<g transform="translate(112 98)rotate(-24)">${R(-62,-56,124,112,ROJO,'#7d150d',14,3)+R(-50,-44,100,88,N1,GRIS,5,3)}</g>`+P.pigeon(79,65)+fl('M178 66L226 44',233,41,-24),
()=>colr(112,18,1.5)+L('M150 82L112 146M150 82L188 146','#ffffffaa',4)+L('M150 82L112 146M150 82L188 146','#999',2,'stroke-dasharray="5 6"')+['#ff3b2f','#4b86ff'].map((c,i)=>R(60+90*i,146,90,32,c,'#333',3,2)).join('')+L('M232 78V146M224 78h16M224 146h16',AZ,4)+T(248,112,'10',26,AZ,'start',700)+T(248,138,'cm',22,AZ,'start',600)]
,'');
// quién se acuerda al prender
const mira=(s,ok)=>brazo(52,136,-40,112)+O(52,136,18,'#55575a','#222',3)+(ok?O(52,136,8,'#c7c7c7','#333',2):'')+R(158,50,122,72,'#111','#999',8,3)+t(219,100,s,42,ok?'#62e08a':'#ff7466');
WIKI.pasos('olvida',[()=>mira('0°',0)+P.mal(219,152),()=>mira('40°',1)+P.bien(219,152)],'');
// ¿le alcanza con 3.3 V? 1 V = 15 unidades
FIG.volts=['-8 -8 464 636',()=>{const X=v=>112+v*15;return fondo(464,636)+T(X(3.3)-50,18,'Systemcore gives 3.3 V',18,'var(--grn)','start',700)+[
['Limit switch','needs nothing',0,0,1,y=>sw(18,y+28,.6,0,0)],['Magnetic, REV','3.3 to 5 V',3.3,5,1,y=>R(16,y+20,34,34,'#26282b',GRIS,4,2.5)+ima(56,y+30,.85)],['Beam, Adafruit 5 mm','3.3 to 5.5 V',3.3,5.5,1,y=>ir(12,y+16,.9)+ir(66,y+16,.9)+haz(38,y+36,64)],['Through Bore, REV','3.3 to 5 V',3.3,5,1,y=>tbe(48,y+36,.95)],['Color V3, REV','3.3 V, on I2C',3.05,3.55,1,y=>colr(24,y+18,.92)],['Infrared E18-D80NK','5 V',4.75,5.25,0,y=>e18(24,y+22,.95)],['Banner QS18','10 to 30 V',10,18.6,0,y=>qs(34,y+10,.95)],['CANcoder, CANrange, Pigeon 2','12 V, on CAN',6,16,2,y=>P.cancoder(8,y+16,.62)+P.pigeon(46,y+16,.72)]
].map(([n,v,a,b,k,d],i)=>{const y=30+74*i,c=k==1?'var(--grn)':k?'var(--blue)':'var(--red)';return R(0,y,448,68,'var(--bg)','none',8)+d(y)+T(112,y+23,n,i==7?17:19,C,'start',700)+(b?R(X(a),y+34,(b-a)*15,16,c,'none',4)+(i==6?`<path d="M${X(18.6)-2} ${y+30}l12 12-12 12z" fill="${c}"/>`:''):'')+L(`M${X(3.3)} ${y+30}V${y+54}`,'var(--grn)',4)+T(k==1&&b?X(b)+12:!b?X(3.3)+12:a>9?X(a)+10:X(b)+10,y+(a>9?48:49),i==7?'12 V':v,17,a>9?'var(--bg)':C,'start',600)+(k==1?P.bien(426,y+40):k?R(406,y+27,38,26,'var(--blue)','none',5)+T(425,y+46,'CAN',16,'var(--bg)','middle',700):P.mal(426,y+40))}).join('')}];
FIG.candi=['-8 -8 464 206',()=>fondo(464,206)+qs(38,50,1.3)+cab('M76 74H176',ROJO,7)+cab('M76 90H176',NEG,7)+wh('M76 106H176',7)+R(176,52,104,74,N1,GRIS,8,3)+t(228,97,'CANdi',26)+par(280,90,90,7)+R(370,46,70,88,'#141414',GRIS,7,3)+t(405,86,'SYSTEM',14)+t(405,104,'CORE',14)+T(58,160,'5 or 12 V sensor',17,C,'middle',600).replace('x="58"','x="4"').replace('text-anchor="middle"','text-anchor="start"')+T(228,28,'powers and reads',17,C,'middle',600)+T(330,160,'sends it by CAN',17,C,'middle',600)];
// conectar un limit switch
WIKI.pasos('conectalimit',[
()=>fuera(),
()=>sw(16,60,1.2,0)+cab('M33 130V174H212V132H240',NEG,8)+wh('M114 130V152H192V72H240',8)+sio(228,54,1,1),
()=>sw(14,48,1,0)+wh('M96 106V130H128',9)+wh('M164 130H196',9)+ojo(146,130,24)+`<path d="M222 62h34l24 24v34l-24 24h-34l-24-24v-34z" fill="${ROJO}" stroke="#fff" stroke-width="4"/>`+t(239,113,'STOP',25),
()=>sw(24,104,1.2,1)+yema(127,78)+R(170,58,116,74,'#111','#999',8,3)+t(228,106,'true',34,'#62e08a'),
()=>R(14,46,272,98,'#141414',GRIS,8,3)+[26,40,54].map((x,i)=>O(x+4,62,5,led[i])).join('')+T(28,96,'limit.get();',26,'#dcdcdc','start',600)+T(28,128,'// true = touched',26,'#62e08a','start',600)]);
// letras: qué le hace cada una a la señal
const senal=(d,c)=>L('M170 44V150H288','var(--mut)',3)+L(d,c,8),cont=(y,cerr,dedo)=>L(`M28 ${y}H100`,C,6)+L(`M196 ${y}H272`,C,6)+O(104,y,8,C)+O(192,y,8,C)+L(cerr?`M104 ${y}H192`:`M104 ${y}L184 ${y-34}`,cerr?'var(--grn)':'var(--red)',8)+(dedo?yema(148,y-(cerr?10:34)).replace(/V[\d.-]+Q/,m=>m):'');
WIKI.pasos('letras',[
()=>R(22,58,104,72,N1,GRIS,7,3)+t(74,104,'NPN',34)+fl('M146 72V116',146,122,90)+senal('M176 62H222V138H284','var(--grn)')+P.bien(266,40),
()=>R(22,58,104,72,N1,GRIS,7,3)+t(74,104,'PNP',34)+fl('M146 122V78',146,72,-90)+senal('M176 62H284','var(--red)')+P.mal(266,116),
()=>cont(60,0,0)+cont(156,1,1),
()=>cont(56,1,0)+cont(160,0,1)]
,'');
// LEDs: los datos de un lado, la energía de otro
FIG.ledcable=['-8 -8 464 386',()=>fondo(464,386)+R(8,20,104,74,'#414042','#141414',8,4)+t(60,67,'PDH',26)+T(60,118,'12 V',18,C,'middle',600)+cab('M112 44H184',ROJO,9)+cab('M112 70H184',NEG,9)+F('M112 44H184',4)+R(184,20,104,74,'#1f5a35',GRIS,8,3)+t(236,67,'5 V',30)+T(236,118,'Regulator',18,C,'middle',600)+cab('M288 44H402V282',ROJO,9)+cab('M288 70H366V282',NEG,9)+F('M288 44H402V282',4)+T(418,170,'5 V',19,'var(--red)','start',700)+
R(8,164,190,100,'#141414',GRIS,8,4)+t(76,210,'SYSTEM',21)+t(76,234,'CORE',21)+R(150,172,36,84,'#0a0a0a','#777',4,2)+[['#fff',184],[ROJO,206],['#000',228]].map(([c,y])=>R(160,y,16,16,c,c=='#000'?'#999':'none',2,1.5)).join('')+wh('M176 192H330V282',9)+F('M176 192H330V282',4,0).replace('#fff','#3f7fe0')+cab('M176 236H366',NEG,9)+O(366,236,9,NEG,'#fff',3)+T(212,182,'Data',18,C,'start',700)+T(212,264,'Join the −',18,C,'start',700)+
strip(96,286,10,34)+T(100,350,'LED strip, WS2812B',18,C,'start',700)+fl('M440 344H396',390,344,180)];
FIG.cuantosleds=['-8 -8 464 356',()=>fondo(464,356)+[[30,.6,1.8,'0.6 A','1.8 A'],[60,1.2,3.6,'1.2 A','3.6 A'],[144,2.9,8.6,'2.9 A','8.6 A']].map(([n,a,b,p,q],i)=>{const y=38+86*i;return R(0,y,448,78,'var(--bg)','none',8)+T(50,y+42,n,30,C,'middle',700)+T(50,y+63,'LEDs',16)+R(104,y+11,a*33,24,'var(--blue)','none',4)+T(Math.max(143,112+a*33),y+30,p,19,C,'start',600)+R(104,y+43,b*33,24,'#f0c63c','#8a6d00',4,1.5)+T(b>8?96+b*33:112+b*33,y+62,q,19,b>8?'#111':C,b>8?'end':'start',600)}).join('')+R(6,8,18,16,'var(--blue)','none',3)+T(32,22,'Normal',17,C,'start')+R(130,8,18,16,'#f0c63c','#8a6d00',3,1.5)+T(156,22,'All white, at full',17,C,'start')+L(`M${104+.85*33} 32V304`,'var(--red)',4,'stroke-dasharray="7 6"')+T(8,328,'All of Systemcore’s 3.3 V: 0.85 A',18,'var(--red)','start',700)];
WIKI.pasos('tiraled',[
()=>cab('M2 82H50',ROJO,9)+cab('M2 108H50',NEG,9)+reg(50,64,86,62)+cab('M136 82H172',ROJO,9)+cab('M136 108H172',NEG,9)+strip(168,78,3,34)+T(34,154,'12 V',28,C,'middle',700)+T(222,154,'5 V',30,'var(--red)','middle',700),
()=>reg(48,40,86,56)+sio(222,30,1,0)+cab('M91 96V152H242V108',NEG,12)+O(166,152,11,NEG,'#fff',3)+t(242,118,'−',22)+T(166,132,'−',44,C,'middle',700),
()=>sio(18,46,1,0)+wh('M38 64H150V95H172',10)+strip(168,78,3,34)+T(96,48,'S',34,C,'middle',700)+T(222,152,'WS2812B',24,C,'middle',600),
()=>T(38,78,'3.3 V',26,C,'middle',700)+wh('M4 95H84',9)+R(84,68,64,54,'#2f6fd6','#16335e',6,3)+L('M100 106H116V84H134','#fff',5)+wh('M148 95H178',9)+strip(174,78,3,34)+T(166,54,'5 V',26,C,'middle',700)]);
// antes de comprar o montar
WIKI.pasos('sensorsi',[
()=>[0,1,2,3,4,5].map(i=>R(36+40*i,66,32,76,'#0a0a0a',GRIS,4,2.5)+R(46+40*i,74,12,14,'#fff','none',2)+R(46+40*i,96,12,14,ROJO,'none',2)+R(46+40*i,118,12,14,'#000','#999',2,1.5)+T(52+40*i,56,i,28,C,'middle',700)).join('')+L('M40 156V166H104V156',AZ,5)+T(118,174,'A + B',26,AZ,'start',700),
()=>viga(14,116,272,34)+R(104,76,70,42,N1,GRIS,5,3)+P.luz(140,60,'#39c463','slow',11)+L('M60 116V34H222V116','#6b6f73',9),
()=>R(214,66,70,58,N1,GRIS,5,3)+R(196,82,26,28,'#e8e8e8','#555',3,2.5)+viga(8,106,96,28)+cab('M8 95H84C116 95 110 50 138 56S160 95 198 95',ROJO,11)+cincho(66,104,54)],'si');
WIKI.pasos('sensorno',[
()=>sio(20,46,1,0)+cab('M50 94H150',ROJO,9)+R(150,60,106,74,'#2b2b2d',GRIS,6,3)+O(226,74,20,'#e8e8e8','#444',3)+R(218,34,16,44,'#e8e8e8','#444',6,2.5)+t(196,120,'SERVO',20),
()=>R(8,50,54,102,'#d9dadb','#55575a',5,3)+R(238,50,54,102,'#141414',GRIS,5,3)+[['−','−',NEG],['+','+',ROJO],['C','D',AM],['D','C',AZ]].map(([a,b,c],i)=>cab(`M62 ${66+23*i}H238`,c,8)+t(36,74+23*i,a,22,'#111')+t(265,74+23*i,b,22)).join('')+T(150,38,'I2C',32,C,'middle',700)+`<rect class="late" x="232" y="98" width="64" height="50" rx="8" fill="none" stroke="var(--red)" stroke-width="5"/>`,
()=>R(84,56,132,82,N1,GRIS,8,4)+t(150,112,'SPI',46),
()=>sio(66,46,1,0)+['S','+','−'].map((n,i)=>T(44,72+30*i,n,28,C,'middle',700)).join('')+cab('M92 94H160V124H92',ROJO,10)+`<path d="M206 40l-26 44h22l-14 48 44-58h-24l20-34z" fill="#f0c63c" stroke="#7a5a00" stroke-width="3" stroke-linejoin="round"/>`],'no');
WIKI.pinta();
}
