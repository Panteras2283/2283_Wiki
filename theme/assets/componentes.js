// Dibujos de la página Componentes. Medidas y luces: REV (PDH, Through Bore Encoder), CTRE (CANcoder, Pigeon 2), WAGO (221), WLED.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,par,cincho,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,BL='#e9e9e9',
ro='#ff3b2f',na='#ff8a1f',ye='#ffd92e',ve='#39c463',az='#3f7fff',ci='#35d6e6',ma='#e83fd0',B4='#f39a1f',B3='#2e9e4f',B2='#f2c230',B1='#c8202f',F15='#3f7fe0';
Object.assign(ES,{"breakers-and-fuses":"breakers-y-fusibles","pdh-shares-out-the-current":"pdh-reparte-la-corriente","cancoder-the-angle-of-each-wheel":"cancoder-el-angulo-de-cada-llanta","pigeon-20-which-way-the-robot-points":"pigeon-20-hacia-donde-apunta-el-robot","through-bore-encoder-the-angle-of-a-shaft":"through-bore-encoder-el-angulo-de-un-eje","wago-221-joins-wires-with-levers":"wago-221-une-cables-con-palancas","leds-with-a-wled-board-or-systemcore":"leds-con-placa-wled-o-con-systemcore","network-switch":"switch-de-red",
"Breakers, fuses":"Breakers y fusibles","Network switch":"Switch de red","Channels 0 to 19":"Canales 0 a 19","one breaker each":"un breaker cada uno","Channels 20 to 22":"Canales 20 a 22","small fuse":"fusible chico","Channel 23":"Canal 23","code can turn it off":"el código lo apaga","Display":"Pantalla","battery voltage":"voltaje de la batería","yellow H, green L":"amarillo H, verde L","terminator, up is on":"terminador, arriba: sí","STATUS and MODE":"STATUS y MODE","light and button":"luz y botón","Battery":"Batería","strip 20 mm":"pela 20 mm",
"Pneumatics":"Neumática","up to 15 A":"hasta 15 A","with a PH":"con un PH","breaker, resets itself":"breaker, se rearma solo","fuse, works once":"fusible, sirve una vez","minimum wire":"cable mínimo","pneumatics":"neumática","Channels 20 to 23":"Canales 20 a 23","Off":"Apagado",
"+ of the PDH, 12 V":"+ del PDH, 12 V","− of the PDH":"− del PDH","CAN High":"CAN H","CAN Low":"CAN L","CAN, to the next device":"CAN, al que sigue","CAN, from the last device":"CAN, del anterior","Front of the robot":"Frente del robot","light":"luz","magnet behind":"imán atrás","what angle?":"¿qué ángulo?","turn":"giro","nose up":"cabeceo","lean":"de lado","0.75 to 1.5 mm":"0.75 a 1.5 mm","over 2.95 mm":"más de 2.95 mm","12 to 5 V":"12 a 5 V","off center":"no centrado","motor":"motor","magnet":"imán","loose":"flojo","dim":"tenue",
"Hex hole, 1/2 in":"Hueco hexagonal, 1/2″","Notch: the zero":"Muesca: el cero","Switch: on A":"Interruptor: en A","6 pin plug":"Conector de 6 pines","remembers":"se acuerda","starts at 0":"empieza en 0","on again":"prende otra vez","Smart I/O, 1 port":"Smart I/O, 1 puerto","Smart I/O, 2 ports":"Smart I/O, 2 puertos","part 3326":"pieza 3326","cable 2853":"cable 2853","In a line":"En línea","Side by side":"Lado a lado","Large":"Grande","strands 18 to 12 AWG":"de hilos, 18 a 12 AWG","24 to 12 AWG":"24 a 12 AWG","20 to 10 AWG":"20 a 10 AWG","strip 11 mm":"pela 11 mm","strip 12 to 14 mm":"pela 12 a 14 mm","Regulator":"Regulador","Radio":"Radio","WLED board":"Placa WLED","Signal":"Señal","negatives joined":"negativos unidos","5 V strip":"tira de 5 V","Ethernet, no Wi-Fi":"Ethernet, sin Wi-Fi","12 V in 5 V":"12 V en 5 V","not joined":"sin unir","camera":"cámara","always RIO":"siempre RIO"});
// el CANcoder con su cable negro también negro en tema oscuro
const cc4=(...a)=>P.cancoder(...a).replace(L('M12 60V72',C,3),L('M12 60V72',GRIS,4.4)+L('M12 60V72',NEG,3));
// ritmo de una luz: seis cuadros, o doce si va rápido
const ritmo=(cs,y=152,h=22)=>{const n=cs.length,w=222/n;return cs.map((c,i)=>R(40+w*i,y,w-3,h,c||'none',c?'#222':'var(--mut)',4,2)).join('')},r2=(c,d=0)=>[c,d,c,d,c,d,c,d,c,d,c,d],
led=(x,y,a,r=13,s=0,b='#3a3a3a')=>O(x,y,r+3.5,'#222','#ddd',2)+O(x,y,r,s?b:a)+(s?`<circle class="mitad" style="--t:${s}s" cx="${x}" cy="${y}" r="${r}" fill="${a}"/>`:''),
bien=(b)=>()=>b()+P.bien(24,24),mal=(b)=>()=>b()+P.mal(24,24),
// breaker ATO y fusible ATM, de lado
bk=(x,y,s,c,n,k='#fff')=>G(x,y,s,R(12,44,11,28,GRIS,'#444',1,2)+R(53,44,11,28,GRIS,'#444',1,2)+R(0,0,76,48,c,'#0008',7,3)+t(38,34,n,28,k)),
fu=(x,y,s,c,n,k='#fff')=>G(x,y,s,R(7,30,9,20,GRIS,'#444',1,2)+R(32,30,9,20,GRIS,'#444',1,2)+R(0,0,48,34,c+'d0','#0008',5,2.5)+L('M12 31V28Q24 20 36 28V31','#fff9',2.5)+t(24,21,n,20,k)),
num=(x,y,n)=>O(x,y,12,'var(--hero)','var(--bg)',2)+T(x,y+6,n,16,'var(--heroink)','middle',700),
tbe=(x,y,s=1)=>G(x,y,s,R(-14,34,28,28,'#2b2b2d','#8c8c8c',8,3)+R(82,34,28,28,'#2b2b2d','#8c8c8c',8,3)+O(-4,48,5,'#ddd')+O(100,48,5,'#ddd')+R(0,0,96,96,'#2b2b2d','#8c8c8c',22,3)+O(48,48,33,'#5b5d61','#111',2.5)+`<path d="M48 27L66.2 37.5V58.5L48 69L29.8 58.5V37.5z" fill="var(--bg)" stroke="#111" stroke-width="2.5"/>`+`<path d="M42-1.5h12l-6 10z" fill="#fff"/>`+R(32,88,32,14,'#f3f3f3','#555',2,2)+Array.from({length:6},(_,i)=>R(35+4.6*i,92,3,7,'#777','none',0)).join('')),
wifi=(x,y,s=1,on=0)=>G(x,y,s,L('M-9-3q9-9 18 0M-17-12q17-16 34 0',AZ,4.5)+O(0,6,4,AZ)+(on?'':L('M-17-22L17 12',ROJO,5))),
reg=(x,y,a='Regulator')=>R(x,y,104,64,'#2f3136','#8c8c8c',7,3)+t(x+52,y+27,a,17)+t(x+52,y+50,'12 to 5 V',18,ye);
// índice: tocar una pieza lleva a su sección
const IND=[['pdh-shares-out-the-current','PDH',()=>[24,54].map(y=>cab(`M18 ${y}H84`,NEG,5)+cab(`M18 ${y+9}H84`,ROJO,5)+cab(`M130 ${y}H196`,ROJO,5)+cab(`M130 ${y+9}H196`,NEG,5)).join('')+P.pdh(80,5,.225,{},0)],
['breakers-and-fuses','Breakers, fuses',()=>bk(28,26,1.15,B4,'40')+fu(136,42,1.1,B1,'10')],
['cancoder-the-angle-of-each-wheel','CANcoder',()=>cc4(66,8,1.55)+`<g transform="translate(168 62)rotate(28)">${R(-15,-36,30,72,'#3a3a3a','#8c8c8c',7,3)}${L('M-15-20H15M-15 0H15M-15 20H15','#8c8c8c',3)}</g>`],
['pigeon-20-which-way-the-robot-points','Pigeon 2.0',()=>P.pigeon(46,20,1.4)+fl('M152 66H180',186,66)],
['through-bore-encoder-the-angle-of-a-shaft','Through Bore',()=>tbe(62,12,1)],
['wago-221-joins-wires-with-levers','Wago 221',()=>cab('M10 34H60',ROJO,9)+cab('M150 34H206',ROJO,9)+P.linea(50,21,1)+P.wago(70,62,3,.95)],
['leds-with-a-wled-board-or-systemcore','LEDs',()=>P.wled(16,24,1.1)+P.tira(94,36,5,1)+P.tira(30,86,8,.95)],
['network-switch','Network switch',()=>P.red5(28,40,1.2)]];
const indice=c=>IND.map(([id,n,d],i)=>{const x=i%c*226,y=(i/c|0)*161;return`<a href="#${tr(id)}" aria-label="${tr(n)}">${R(x,y,220,152,'var(--bg)',C,11,2.5)}${G(x+3,y+3,1,d())}${T(x+110,y+142,n,20,C,'middle',600)}</a>`}).join('');
FIG.indicepiezas=['-8 -8 464 652',()=>fondo(464,652)+indice(2)];
WIKI.forma('indicepiezas',{lap:['-8 -8 916 330',()=>fondo(916,330)+indice(4)]});
// PDH con números
FIG.pdhpartes=['-8 -8 464 712',()=>{const X=101,Y=[.093,.159,.226,.293,.359,.438,.505,.572,.638,.704].map(v=>v*500+4);let b=fondo(464,712);
Y.forEach((c,i)=>{if(i%3==0)b+=cab(`M34 ${c-8.5}H${X}`,NEG,6)+cab(`M34 ${c+8.5}H${X}`,ROJO,6)+cab(`M${X+246} ${c-8.5}H414`,ROJO,6)+cab(`M${X+246} ${c+8.5}H414`,NEG,6)});
b+=P.pdh(X,4,1)+O(X+131,467,4,'#ddd','#555',1.5);
const g=(x,y,n,d)=>L(d,C,2.5)+num(x,y,n);
b+=g(16,205,1,'M16 50V356M16 50H26M16 356H26')+g(432,205,1,'M432 50V356M432 50H422M432 356H422')+g(60,400,2,'M72 400H100M88 385V417')+g(60,440,3,'M72 440H100')+g(X+178,404,4,`M${X+160} 404H${X+166}`)+g(X+74,526,5,`M${X+74} 514V494`)+g(X+106,526,6,`M${X+103} 514V500`)+g(X+131,435,7,`M${X+131} 446V452`)+g(X+182,526,8,`M${X+165} 511H${X+198}M${X+182} 511V516`);
[['Channels 0 to 19','one breaker each'],['Channels 20 to 22','small fuse'],['Channel 23','code can turn it off'],['Display','battery voltage'],['CAN','yellow H, green L'],['TERM','terminator, up is on'],['STATUS and MODE','light and button'],['Battery','strip 20 mm']].forEach(([a,c],i)=>{const x=i>3?234:6,y=560+38*(i%4);b+=num(x+10,y+5,i+1)+T(x+30,y+3,a,17,C,'start',600)+T(x+30,y+20,c,16,'var(--mut)','start')});return b}];
// canales de abajo
FIG.pdhbajos=['-8 -8 464 412',()=>{let b=fondo(464,412)+R(232,2,126,392,'#414042','#141414',9,4);
[[20,'roboRIO','10 A',B1,'10','','18 AWG',P.rio(12,26,.46)],[21,'Radio','10 A',B1,'10','','18 AWG',P.vh(26,20,.6)],[22,'Pneumatics','20 A',B2,'20','with a PH','18 AWG',G(10,18,1,R(0,6,82,58,'#26282b','#8c8c8c',6,3)+t(41,32,'PH',20)+[0,1,2,3].map(i=>R(8+17*i,42,12,12,'#39a35c','#222',2,1)).join(''))],[23,'LEDs','15 A',F15,'15','up to 15 A','',P.tira(4,38,4,1)]].forEach(([n,a,c,col,s,d,w,p],i)=>{const y=6+97*i;
b+=(i==3?R(238,y+4,114,86,'#ff5100','none',5):'')+G(0,y,1,p)+cab(`M96 ${y+42}H236`,NEG,7)+cab(`M96 ${y+58}H236`,ROJO,7)+T(166,y+28,a,17,C,'middle',600)+(w?T(166,y+82,w,16,'var(--mut)'):'')+R(226,y+36,30,12,NAR,'#8a3a0c',2,1.5)+R(226,y+52,30,12,NAR,'#8a3a0c',2,1.5)+t(280,y+57,n,20)+fu(302,y+24,1,col,s,col==B2?'#111':'#fff')+T(370,y+(d?46:56),i==3?'LEDs':c,20,C,'start',600)+(d?T(370,y+66,d,16,'var(--mut)','start'):'')});return b}];
// errores en el PDH
const bloque=(x,y,h=82)=>R(x,y,126,h,'#414042','#141414',6,3);
WIKI.pasos('pdherror',[
mal(()=>bloque(150,40,110)+R(160,50,106,90,'#ff5100','none',5)+t(216,106,'23',38)+cab('M96 84H156',NEG,8)+cab('M96 106H156',ROJO,8)+P.sc(8,66,.5)+ojo(54,92,52)+P.luz(262,162,'#e2382b','slow',9)),
mal(()=>bloque(164,40,110)+R(156,72,62,38,NAR,'#8a3a0c',4,3)+cab('M8 66C80 66 110 84 158 86',ROJO,13)+cab('M8 124C80 124 110 104 158 99',ROJO,13)+ojo(150,92,34)),
mal(()=>bk(176,22,1.25,B4,'40')+cab('M8 136H292',ROJO,7)+T(150,176,'18 AWG',28,C,'middle',600)+`<g class="onda">${L('M62 118q-7-9 0-18t0-18M100 118q-7-9 0-18t0-18M138 118q-7-9 0-18t0-18','var(--red)',5)}</g>`),
bien(()=>R(196,26,92,138,'#414042','#141414',6,3)+R(188,76,54,34,NAR,'#8a3a0c',4,3)+cab('M126 84V130Q126 146 142 146H166Q176 146 176 130V106Q176 93 190 93H194',ROJO,11)+cab('M102 84V182',ROJO,10)+cab('M78 84V182',ROJO,10)+P.wago(63,32,3,1))
],'');
// qué breaker o fusible es
FIG.tiposfusible=['-8 -8 464 392',()=>fondo(464,392)+T(6,20,'Channels 0 to 19',19,C,'start',600)+T(446,20,'breaker, resets itself',16,'var(--mut)','end')+[[B4,'40','12 AWG'],[B3,'30','14 AWG'],[B2,'20','18 AWG','#111'],[B1,'10','18 AWG']].map(([c,n,w,k],i)=>{const x=8+113*i;return bk(x+11,40,1.12,c,n,k)+cab(`M${x+4} 145H${x+104}`,ROJO,[12,9.6,6,6][i])+T(x+54,177,w,18,C,'middle',600)}).join('')+L('M0 202H448','var(--line)',2)+
T(6,232,'Channels 20 to 23',19,C,'start',600)+T(446,232,'fuse, works once',16,'var(--mut)','end')+[[B1,'10','22 AWG'],[F15,'15','18 AWG'],[B2,'20','18 AWG','#111']].map(([c,n,w,k],i)=>{const x=8+150*i;return fu(x+42,250,1.12,c,n,k)+cab(`M${x+18} 326H${x+120}`,ROJO,[4.5,6,6][i])+T(x+69,358,w,18,C,'middle',600)+(i==2?T(x+69,376,'pneumatics',15,'var(--mut)'):'')}).join('')];
const ranura=(b,c='')=>R(70,126,160,54,'#414042','#141414',6,3)+R(98,122,104,22,'#1b1b1d','#777',3,2)+b+c;
WIKI.pasos('meterbreaker',[
()=>P.principal(14,48,.95)+P.sb50(206,48,.95)+cab('M222 140V186',NEG,11)+cab('M258 140V186',ROJO,11)+P.fl('M168 150H150',142,150,180),
()=>ranura('')+bk(107,40,1.13,B4,'40')+fl('M250 50V92',250,98,90)+fl('M50 50V92',50,98,90),
()=>ranura(bk(107,74,1.13,B4,'40')+R(98,128,104,18,'#1b1b1d','#777',3,2))+L('M74 92H92M208 92H226','var(--red)',5)+L('M78 84L70 92L78 100M222 84L230 92L222 100','var(--red)',4)+L('M66 76L94 108M206 76L234 108','var(--red)',4)+P.bien(262,40),
()=>ranura('')+`<g transform="rotate(-11 150 120)">${bk(107,52,1.13,B4,'40')}</g>`+L('M92 44Q150 14 208 44',AZ,6)+`<path d="M88 34L78 54L102 52zM212 34L222 54L198 52z" fill="${AZ}"/>`+fl('M260 120V66',260,60,-90)]);
// luces de los canales
const canal=(a,s)=>R(20,22,260,106,'#414042','#141414',8,4)+R(12,40,70,24,NAR,'#8a3a0c',4,2)+R(12,86,70,24,NAR,'#8a3a0c',4,2)+R(96,48,84,54,B4,'#0008',6,3)+t(138,85,'40',30)+led(230,75,a,18,s);
WIKI.pasos('luzcanal',[()=>canal('#3a3a3a')+ritmo([0,0,0,0,0,0]),()=>canal(ro)+ritmo(Array(6).fill(ro)),()=>canal(ro,.3)+ritmo(r2(ro))],'');
const st=(a,s,b)=>R(40,18,220,114,'#414042','#141414',8,4)+t(98,82,'PDH',30)+t(196,52,'STATUS',21)+led(196,90,a,17,s,b);
WIKI.pasos('luzpdh',[()=>st(ve)+ritmo(Array(6).fill(ve)),()=>st(az)+ritmo(Array(6).fill(az)),()=>st(ci)+ritmo(Array(6).fill(ci)),()=>st(ma,.6)+ritmo([ma,0,ma,0,ma,0]),()=>st(na,.6,az)+ritmo([na,az,na,az,na,az]),()=>st(na,.6,ye)+ritmo([na,ye,na,ye,na,ye])],'');
// aparato con sus cables a la derecha: [color, texto, x de donde sale]
const sale=(ws,y0,y1,x1,dy)=>ws.map(([c,s,x],i)=>{const y=y1+dy*i;return cab(`M${x} ${y0}V${y-14}Q${x} ${y} ${x+14} ${y}H${x1}`,c,8)+T(x1+14,y+7,s,19,C,'start',600)}).join('');
FIG.cancodercable=['-8 -8 464 356',()=>fondo(464,356)+cc4(10,6,2.4)+L('M84 28H150',C,2.5)+T(158,34,'light',18,C,'start')+L('M94 92H150',C,2.5)+T(158,98,'magnet behind',18,C,'start')+sale([[ROJO,'+ of the PDH, 12 V',98.8],[AM,'CAN High',79.6],[VE,'CAN Low',58],[NEG,'− of the PDH',38.8]],152,206,226,40)+
`<path d="M362 116V20" stroke="var(--mut)" stroke-width="3" stroke-dasharray="6 7" fill="none"/><g transform="translate(362 76)rotate(32)">${R(-19,-46,38,92,'#3a3a3a','#8c8c8c',8,3)}${L('M-19-28H19M-19-9H19M-19 9H19M-19 28H19','#8c8c8c',3)}</g>`+L('M362 14Q386 14 402 30',AZ,5)+T(362,150,'what angle?',18,AZ,'middle',600)];
// imán: visto de lado, eje arriba y sensor abajo
const iman=(dx,g)=>R(132+dx,14,36,30,'#b9bcc0','#555',2,2.5)+R(138+dx,44,15,46,ROJO,'#5c100a',1,2)+R(153+dx,44,15,46,'#2f6fd6','#173a75',1,2)+R(84,90+g,132,34,'#8a8986','#333',9,3)+L(`M150 ${84+g}V${132+g}`,'var(--mut)',3,'stroke-dasharray="5 6"');
WIKI.pasos('iman',[bien(()=>iman(-3,14)+L('M232 90V104M224 90h16M224 104h16','var(--grn)',4)+T(150,174,'0.75 to 1.5 mm',28,C,'middle',600)),
mal(()=>G(0,-12,1,iman(-3,40)+L('M232 90V130M224 90h16M224 130h16','var(--red)',4))+T(150,180,'over 2.95 mm',26,C,'middle',600)),
mal(()=>iman(34,14)+T(150,174,'off center',28,C,'middle',600)),
mal(()=>cc4(30,30,1.5)+P.sc(150,58,.72)+cab('M85 138Q90 160 130 160H200V128',ROJO,7)+T(226,48,'3.3 V',28,'var(--red)','middle',600))],'');
// luces del CANcoder
const cc=(a,s,o=1)=>cc4(96,14,1.72).replace(/<circle cx="25" cy="9"[^>]*>/,'')+O(139,36,17,'#222','#ddd',2)+(a?`<g opacity="${o}"><circle class="${s?'mitad':''}" style="--t:${s}s" cx="139" cy="36" r="13" fill="${a}"/></g>`:O(139,36,13,'#3a3a3a')),cr=(c,o)=>o?`<g opacity="${o}">${ritmo(r2(c))}</g>`:ritmo(r2(c));
WIKI.pasos('luzcancoder',[()=>cc(0)+ritmo([0,0,0,0,0,0]),()=>cc(ro,1.6)+ritmo([ro,ro,0,0,ro,ro]),()=>cc(ve,.4)+cr(ve),()=>cc(na,.4)+cr(na),()=>cc(ro,.4)+cr(ro),()=>cc(ve,.4,.4)+cr(ve,.4)+T(236,44,'dim',26,C,'middle',600)],'');
// Pigeon
FIG.pigeoncable=['-8 -8 464 428',()=>fondo(464,428)+P.pigeon(8,8,2.3)+L('M34 142H56',ye,4)+`<path d="M54 134L68 142L54 150z" fill="${ye}"/>`+t(80,150,'X',22,ye)+fl('M166 62H218',224,62)+T(246,69,'Front of the robot',19,C,'start',600)+T(246,116,'light',18,C,'start')+L('M158 86L238 110',C,2.5)+
[[VE,134],[AM,120],[VE,102],[AM,88],[NEG,66],[ROJO,50]].map(([c,x],i)=>{const y=[208,224,268,284,336,382][i];return cab(`M${x} 160V${y-12}Q${x} ${y} ${x+12} ${y}H206`,c,7)}).join('')+[['CAN, to the next device',222],['CAN, from the last device',282],['− of the PDH',343],['+ of the PDH, 12 V',389]].map(([s,y])=>T(218,y,s,19,C,'start',600)).join('')];
const chasis=(b,r=0,s=1)=>`<g transform="translate(150 96)rotate(${r})scale(${s})">${R(-52,-52,104,104,'#c3c7cb','#6b6f73',8,4)}${[[-52,-52],[52,-52],[-52,52],[52,52]].map(([x,y])=>R(x-9,y-17,18,34,'#333','#8c8c8c',4,2)).join('')}${b}</g>`,
lado=(r)=>`<g transform="rotate(${r} 150 130)">${R(84,84,132,30,'#c3c7cb','#6b6f73',5,3)}${O(104,120,17,'#333','#8c8c8c',4)}${O(196,120,17,'#333','#8c8c8c',4)}${R(136,68,28,16,'#1c1c1c','#8c8c8c',3,2)}</g>`;
WIKI.pasos('pigeonmide',[()=>chasis(R(-17,-17,34,34,'#1c1c1c','#8c8c8c',5,3)+fl('M0-24V-34',0,-40,-90),-24,.86)+L('M176 22Q108 12 74 66',AZ,6)+fl('M76 62L72 70',69,78,112)+T(252,104,'yaw',28,C,'middle',600),
()=>L('M20 160H280','var(--mut)',4)+lado(-14)+L('M238 128Q250 92 232 62',AZ,6)+fl('M234 66L230 58',227,51,-112)+T(60,48,'pitch',28,C,'middle',600),
()=>L('M20 160H280','var(--mut)',4)+`<g transform="rotate(12 150 130)">${R(92,78,116,34,'#c3c7cb','#6b6f73',5,3)}${R(94,106,20,38,'#333','#8c8c8c',4,3)}${R(186,106,20,38,'#333','#8c8c8c',4,3)}${R(136,62,28,16,'#1c1c1c','#8c8c8c',3,2)}</g>`+L('M206 44Q240 54 250 84',AZ,6)+fl('M248 78L251 88',253,95,76)+T(60,48,'roll',28,C,'middle',600)],'');
const pg=(a,b,j,s=.8)=>P.pigeon(94,6,1.7)+[[87,a],[213,b]].map(([x,c],i)=>O(x,62,15,'#222','#ddd',2)+(c?`<circle class="mitad${i&&!j?' b':''}" style="--t:${s}s" cx="${x}" cy="62" r="12" fill="${c}"/>`:O(x,62,12,'#3a3a3a'))).join('')+(a?ritmo(j&&a==b?[a,0,a,0,a,0]:[a,0,a,0,a,0],136,19)+ritmo(j?[b,0,b,0,b,0]:[0,b,0,b,0,b],160,19):ritmo([0,0,0,0,0,0],136,19)+ritmo([0,0,0,0,0,0],160,19));
WIKI.pasos('luzpigeon',[()=>pg(0,0),()=>pg(ro,ro),()=>pg(na,na),()=>pg(na,na,1),()=>pg(ve,ve),()=>pg(ro,na)],'');
WIKI.pasos('pigeonlugar',[bien(()=>chasis(R(-22,-22,44,44,'#1c1c1c','#8c8c8c',6,3)+O(-14,-14,4,'#fff')+O(14,14,4,'#fff')+L('M-52 0H-30M52 0H30M0-52V-30M0 52V30','var(--blue)',3,'stroke-dasharray="4 5"'),0,1.25)),
mal(()=>viga(14,130,272,34)+P.pigeon(28,64,.98)+P.talon(118,34,1.65)+ojo(112,96,30)),
mal(()=>viga(14,130,272,34)+P.pigeon(44,64,.98)+R(176,60,30,68,ROJO,'#5c100a',2,2.5)+R(206,60,30,68,'#2f6fd6','#173a75',2,2.5)+`<g class="onda">${L('M164 74q-14 20 0 40M148 66q-20 28 0 56','var(--red)',5)}</g>`+T(206,44,'magnet',27,C,'middle',600)),
mal(()=>viga(14,130,272,34)+`<g transform="rotate(-13 116 128)">${P.pigeon(100,56,1.1)}</g>`+L('M84 60q-14 20-4 44M208 48q16 18 10 46','var(--red)',5)+T(246,40,'loose',27,C,'middle',600))],'');
// Through Bore Encoder
FIG.tbepartes=['-8 -8 464 356',()=>fondo(464,356)+tbe(34,24,1.75)+L('M118 26H224',C,2.5)+T(232,32,'Notch: the zero',19,C,'start',600)+L('M150 108H224',C,2.5)+T(232,114,'Hex hole, 1/2 in',19,C,'start',600)+R(194,132,14,30,'#f3f3f3','#444',2,2)+R(196,134,10,13,'#111','none',1)+L('M210 146H224',C,2.5)+T(232,152,'Switch: on A',19,C,'start',600)+L('M150 190H224',C,2.5)+T(232,196,'6 pin plug',19,C,'start',600)+
[[AZ,'ENC A',134],[AM,'ENC B',118],[BL,'ABS',102]].map(([c,s,x],i)=>{const y=240+40*i;return cab(`M${x} 202V${y-12}Q${x} ${y} ${x+12} ${y}H222`,c,8)+T(236,y+7,s,20,C,'start',600)}).join('')];
const dial=(x,y,a,r=40)=>O(x,y,r,'var(--soft)',C,3.5)+`<g transform="translate(${x} ${y})rotate(${a})">${L(`M0 0V${-r+9}`,ROJO,7)}</g>`+O(x,y,6,C),pan=(x,y,s)=>R(x-42,y,84,38,'#111','#8c8c8c',5,3)+t(x,y+28,s,25,ye);
WIKI.pasos('tbesenal',[()=>dial(76,70,60)+pan(76,120,'60°')+fl('M130 78H164',170,78)+dial(232,70,60)+pan(232,120,'60°')+T(150,182,'remembers',21,'var(--grn)','middle',600)+T(150,26,'ABS',22,C,'middle',700),
()=>dial(76,70,60)+pan(76,120,'60°')+fl('M130 78H164',170,78)+dial(232,70,60)+pan(232,120,'0°')+T(150,182,'starts at 0',21,'var(--red)','middle',600)+T(150,26,'A + B',22,C,'middle',700)],'',1);
const tres=(x,y,h,X,...cs)=>cs.map((c,i)=>cab(`M${x+8-8*i} ${y}V${h-12+8*i}H${X+8*i}V100`,c,5)).join(''),seis=(d)=>L(d,'#0006',15)+[[NEG,-4.5],[ROJO,-1.5],[AZ,1.5],[AM,4.5]].map(([c,o])=>G(0,o*1.1,1,L(d,c,3.4))).join('');
WIKI.pasos('tbeconecta',[()=>tbe(28,34,.72)+seis('M62 116V148H160')+R(156,130,56,36,'#1b7a3c','#fff',4,2.5)+t(184,154,'3326',19)+P.max(150,58,1.4)+L('M184 130V124',GRIS,12),
()=>tbe(28,34,.72)+seis('M62 116V148H180V112')+P.vortex(142,40,1.4)+T(116,182,'2853',26,C,'middle',600),
()=>tbe(28,14,.72)+tres(62,90,132,165,NEG,ROJO,BL)+P.sc(132,18,.86)+T(150,176,'ABS',28,C,'middle',700),
()=>tbe(28,14,.72)+tres(74,88,120,157,NEG,ROJO,AZ)+cab('M50 90V142H180V100',AM,6)+P.sc(132,18,.86)+T(150,180,'A + B',28,C,'middle',700)],'');
WIKI.pasos('tbeno',[()=>tbe(102,72,.95)+`<g transform="rotate(-20 100 60)">${R(100,34,92,20,'#2b2b2d','#8c8c8c',8,3)}</g>`+L('M214 40L246 72','#c7c7c7',8)+L('M246 72L272 98',NAR,15)+ojo(148,118,56),()=>R(60,56,180,86,'#2b2b2d','#8c8c8c',12,4)+R(106,76,88,46,'#f3f3f3','#444',6,3)+R(150,80,40,38,'#111','none',4)+t(84,110,'A',34)+t(216,110,'S',34,'#ff7466')+ojo(170,99,31)],'no');
// Wago
FIG.wagotipos=['-8 -8 464 388',()=>fondo(464,388)+[['221-2401, 221-2411','20 A','strands 18 to 12 AWG','strip 11 mm'],['221-412, 413, 415','20 A','24 to 12 AWG','strip 11 mm'],['221-612, 613, 615','30 A','20 to 10 AWG','strip 12 to 14 mm']].map(([n,a,w,p],i)=>{const y=126*i;return R(0,y,448,116,'var(--bg)','none',9)+T(196,y+27,n,19,C,'start',700)+T(196,y+53,w,18,C,'start')+T(196,y+77,p,18,C,'start')+T(196,y+103,'UL: '+a,19,'var(--red)','start',700)}).join('')+
cab('M4 58H52',ROJO,12)+cab('M132 58H182',ROJO,12)+P.linea(38,45,1)+[0,1,2].map(i=>cab(`M${68+24*i} 238V196`,ROJO,11)).join('')+P.wago(53,142,3,1)+[0,1,2].map(i=>cab(`M${64+31*i} 364V318`,ROJO,15)).join('')+P.wago(45,258,3,1.3)];
WIKI.pasos('wagousa',[()=>cab('M8 84H170',ROJO,26)+cob('M170 84H262',15)+L('M170 124H262M170 114v20M262 114v20','var(--red)',4)+T(196,170,'11 mm',32,C,'middle',600),
()=>P.linea(62,96,1.6,1,1)+fl('M60 92V62',60,56,-90)+fl('M244 92V62',244,56,-90),
()=>R(120,30,164,128,'#e4eaee','#6b6f73',12,4)+R(196,54,24,80,'#9aa0a5','#555',3,2.5)+cab('M8 96H124',ROJO,30)+cob('M124 96H262',17)+R(196,54,24,30,'#9aa0a5','#555',3,2.5)+P.bien(262,140)+fl('M20 56H62',68,56),
()=>cab('M44 108H100',ROJO,15)+cab('M200 108H256',ROJO,15)+P.linea(84,92,1.2)+fl('M52 66H26',20,66,180)+fl('M248 66H274',280,66)+fl('M120 44V68',120,74,90)+fl('M180 44V68',180,74,90)]);
WIKI.pasos('wagosi',[()=>cab('M8 62H92',ROJO,13)+cab('M208 62H292',ROJO,13)+P.linea(80,46,1.27)+cab('M8 132H92',NEG,13)+cab('M208 132H292',NEG,13)+P.linea(80,116,1.27),
()=>cab('M4 74H30Q46 74 46 90V118Q46 142 68 142T92 118V88',ROJO,10)+[0,1,2,3].map(i=>cab(`M${116+24*i} 88V110Q${116+24*i} 140 ${[112,152,200,250][i]} 188`,ROJO,7)).join('')+P.wago(77,36,5,1)],'si');
WIKI.pasos('wagono',[()=>cab('M118 184V94',ROJO,12)+cab('M192 184V94',NEG,12)+P.wago(93,22,3,1.5)+`<g class="slow"><path transform="translate(0 90)" d="M156 14l7 17 17-9-7 17 18 5-18 6 7 16-17-8-7 17-7-17-17 8 7-16-18-6 18-5-7-17 17 9z" fill="#f0c63c" stroke="#7a5a00" stroke-width="2.5"/></g>`,
()=>cab('M8 66Q70 66 100 92',ROJO,11)+cab('M8 128Q70 128 100 102',ROJO,11)+P.linea(94,76,1.6)+ojo(100,97,30),
()=>cab('M8 98H72',ROJO,14)+cob('M72 98H128',8)+cab('M252 98H292',ROJO,14)+P.linea(120,80,1.35)+ojo(96,98,30),
()=>cab('M8 84H116',AM,5)+cab('M212 84H292',AM,5)+P.linea(100,66,1.25)+T(150,158,'22 AWG',30,C,'middle',600)],'no');
// LEDs
const pdhm=(x,y,s=23)=>R(x,y,84,64,'#414042','#141414',7,4)+t(x+42,y+27,'PDH',19)+fu(x+24,y+34,.72,F15,'');
FIG.led2026=['-8 -8 464 346',()=>fondo(464,346)+cab('M88 30H140',ROJO,7)+cab('M88 50H140',NEG,7)+cab('M240 30H314',ROJO,7)+cab('M240 50H314',NEG,7)+pdhm(6,8)+reg(136,8)+P.wled(304,2,1.9)+T(328,102,'WLED board',17,C,'start',600)+
L('M88 164H320V80','#0006',10)+L('M88 164H320V80','#2d64b8',7)+P.vh(8,112,.95)+T(210,150,'Ethernet',19,C,'middle',600)+wifi(380,150,1.1)+
cab('M416 14H451V259H376',ROJO,6)+cab('M416 36H443V248H376',BL,6)+cab('M416 58H434V237H376',NEG,6)+G(8,230,1,P.tira(0,0,13,1.38))+fl('M330 286H262',256,286,180)+T(236,292,'5 V strip',18,C,'end',600)+T(8,326,'Ethernet, no Wi-Fi',18,'var(--red)','start',600)];
FIG.led2027=['-8 -8 464 356',()=>fondo(464,356)+cab('M88 30H172',ROJO,7)+cab('M88 50H172',NEG,7)+pdhm(6,8)+reg(168,8)+
cab('M196 70V262',NEG,7)+cab('M244 70V262',ROJO,7)+P.sc(6,122,.82)+cab('M42 200V262',BL,7)+cab('M62 200V222H196',NEG,7)+O(196,222,8,'#fff','#000',3)+T(262,150,'5 V',22,'var(--red)','start',700)+T(262,218,'negatives joined',18,C,'start',600)+L('M206 221L254 213',C,2.5)+T(56,252,'Signal',18,C,'start',600)+
R(24,262,416,38,'#ddd','#777',4,2.5)+Array.from({length:13},(_,i)=>`<g class="slow" style="animation-delay:${i*.15}s">${R(56+29*i,270,20,20,['#cf2e22','#f0c63c','#39a35c','#3f7fe0','#9b59d0'][i%5],'#fff',2,1.5)}</g>`).join('')+fl('M90 326H170',176,326)+T(204,332,'5 V strip',18,C,'start',600)];
WIKI.pasos('ledno',[()=>P.tira(26,88,12,1)+T(150,64,'12 V',36,'var(--red)','middle',700)+`<g class="onda">${L('M50 158q-7-9 0-18t0-18M106 158q-7-9 0-18t0-18M194 158q-7-9 0-18t0-18M250 158q-7-9 0-18t0-18','var(--red)',5)}</g>`+T(150,150,'5 V',28,C,'middle',600),
()=>P.wled(60,64,2)+wifi(238,100,1.9,1),
()=>P.sc(14,44,.86)+cab('M50 124V152H176',ROJO,8)+P.tira(172,142,5,1)+T(232,92,'3.3 V',30,'var(--red)','middle',700),
()=>P.sc(12,46,.66)+R(180,30,106,56,'#2f3136','#8c8c8c',6,3)+t(233,67,'5 V',26,ye)+cab('M34 108V146',NEG,8)+cab('M266 86V146',NEG,8)+P.tira(150,146,6,1)+L('M34 146H60M84 146H110','var(--red)',5,'stroke-dasharray="7 8"')+ojo(90,146,26)],'no');
// red
const vhp=(x,y)=>R(x,y,92,118,'#26282b','#8c8c8c',8,4)+['RIO','AUX1','AUX2'].map((s,i)=>t(x+36,y+34+34*i,s,17)+R(x+68,y+18+34*i,28,22,'#c7c7c7','#555',2,2)).join(''),eth=d=>L(d,'#0006',9)+L(d,'#2d64b8',6);
WIKI.pasos('redpuertos',[()=>eth('M112 63H176M112 97H190M112 131H176V152H200')+vhp(16,34)+P.sc(172,34,.6)+P.limelight(188,98,.68)+P.camara(200,138,.82),
()=>eth('M112 63H176M112 131H134V130H144')+eth('M168 146V170M206 146V170M244 146V170')+vhp(16,34)+P.sc(172,34,.6)+P.red5(140,108,1.05)],'',1);
WIKI.pinta();
}
