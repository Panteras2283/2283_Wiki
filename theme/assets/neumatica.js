// Dibujos de la página Neumática. Presiones: reglas R802 a R814 de 2026. Pneumatic Hub: medidas y bornes de REV y WPILib, dibujo nuestro.
// Colores nuestros, no son regla: naranja = aire de los tanques, azul = aire de trabajo, gris = aire que sale.
{
const {EN,R,T,L,F,C,P,FIG,ES,tr,fondo,vista,cells}=WIKI,{G,O,t,cab,cob,par,cincho,viga,fl,ojo,bien,mal,luz,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,ALTA='#e2622a',LAT='#c9a04a',LATO='#7a5a1c';
Object.assign(ES,{"Tanks":"Tanques","Working":"Trabajo","120 psi max":"120 psi máx.","60 psi max":"60 psi máx.","rule R807":"regla R807","rule R808":"regla R808","Tank air: 120 psi max":"Aire de los tanques: 120 psi máx.","Working air: 60 psi max":"Aire de trabajo: 60 psi máx.","Compressor":"Compresor","makes the air":"hace el aire","Relief valve":"Válvula de alivio","opens at 125 psi":"abre a 125 psi","Pressure sensor":"Sensor de presión","tells the PH when to stop":"le avisa al PH cuándo parar","Tank gauge":"Manómetro de tanques","120 psi or less":"120 psi o menos","Vent valve":"Válvula de purga","you open it by hand":"la abres con la mano","Tank":"Tanque","stores the air":"guarda el aire","Regulator":"Regulador","drops it to 60 psi":"la baja a 60 psi","Working gauge":"Manómetro de trabajo","60 psi or less":"60 psi o menos","Solenoid valve":"Válvula solenoide","sends air to one side":"manda el aire a un lado","Cylinder":"Cilindro","pushes and pulls":"empuja y jala","Sensor":"Sensor","Voltage":"Voltaje","Valves 0 to 7":"Válvulas 0 a 7","Valves 8 to 15":"Válvulas 8 a 15","Power":"Corriente","or":"o","20 A":"20 A","outside":"de fuera","Spring":"Resorte","power off: goes back":"sin corriente: regresa","power off: stays":"sin corriente: se queda","2 positions":"2 posiciones","any position":"cualquier posición","4 water : 1 soap":"4 agua : 1 jabón","30 min":"30 min","hold 7 s":"7 segundos","Warn!":"¡Avisa!","first thread free":"la primera, libre","one layer":"una capa","not here":"no aquí","press":"aprieta","stops":"se para","starts":"arranca","max":"máx.","Solid green":"Verde fijo","Talking to the robot. Good":"Habla con el robot. Todo bien","Solid cyan":"Cian fijo","Connected to the laptop":"Conectado a la laptop","Magenta, blinks":"Magenta, parpadea","Hears no controller. Outputs off":"No oye al controlador. Salidas apagadas","Red and orange, take turns":"Rojo y naranja, se turnan","Fail-safe. Outputs off":"Protección. Salidas apagadas","Orange and yellow, take turns":"Naranja y amarillo, se turnan","CAN wiring fault":"Falla en el cable CAN","Orange and blue, take turns":"Naranja y azul, se turnan","Low battery":"Batería baja","Orange and cyan, take turns":"Naranja y cian, se turnan","Fault inside the hub":"Falla dentro del PH","Orange and magenta, take turns":"Naranja y magenta, se turnan","A valve draws too much":"Una válvula jala de más","Orange and green, take turns":"Naranja y verde, se turnan","The compressor draws too much":"El compresor jala de más","White and blue, take turns":"Blanco y azul, se turnan","Updating. Do not cut power":"Se actualiza. No cortes la corriente","Solid blue or white":"Azul o blanco fijo","Firmware stopped. Restart it":"Se trabó. Apágalo y préndelo","Off":"Apagada","No power, or + and − swapped":"Sin corriente, o + y − al revés","20 A fuse":"fusible de 20 A","psi":"psi"});
let nc=0;
// recorte: deja ver solo un rectángulo de una pieza grande
const rec=(x,y,w,h,b)=>`<clipPath id="nr${++nc}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#nr${nc})">${b}</g>`,
gir=(x,y,a,b)=>`<g transform="translate(${x} ${y})rotate(${a})">${b}</g>`,
tub=(d,c=AZ,w=13)=>L(d,'#0007',w+4,'style="stroke-linecap:butt"')+L(d,c,w,'style="stroke-linecap:butt"')+F(d,w*.32),
lat=(x,y,w,h)=>R(x,y,w,h,LAT,LATO,3,2.5),
te=(x,y,c=0)=>c?lat(x-15,y-15,30,30):R(x-15,y-15,30,30,'#2b2b2b',GRIS,5,2.5),
soplo=(x,y,a=0,s=1)=>gir(x,y,a,`<g class="onda">${L('M8-9q12-7 24 0t24 0M10 4q12-7 24 0t24 0','var(--mut)',4*s)}</g>`),
// manómetro de 0 a 160 psi: verde hasta el límite, rojo después
man=(x,y,r,v,lim,num=0,k='')=>{const p=(q,a)=>{const g=(a/160*270-225)*Math.PI/180;return`${(x+q*Math.cos(g)).toFixed(1)} ${(y+q*Math.sin(g)).toFixed(1)}`},arc=(a,b,c)=>`<path d="M${p(r*.8,a)}A${r*.8} ${r*.8} 0 ${b-a>106?1:0} 1 ${p(r*.8,b)}" fill="none" stroke="${c}" stroke-width="${r*.17}"/>`;
return O(x,y,r,'#fff','#444',r*.09)+arc(0,lim,'#1f9d4d')+arc(lim,160,'#d93025')+[0,20,40,60,80,100,120,140,160].map(a=>L(`M${p(r*.7,a)}L${p(r*.88,a)}`,'#111',r*.03)).join('')+(num?[0,60,120,160].map(a=>{const[X,Y]=p(r*.5,a).split(' ');return t(X,+Y+6,a,17,'#111')}).join(''):'')+`<g class="${k}">${L(`M${x} ${y}L${p(r*.74,v)}`,'#111',Math.max(3,r*.07))}</g>`+O(x,y,r*.12,'#111')},
comp=(x,y,s=1)=>G(x,y,s,R(12,92,30,9,'#555','#222',2,2)+R(116,92,30,9,'#555','#222',2,2)+R(66,30,104,62,'#a9adb1','#4a4d50',12,3)+R(152,34,14,54,'#6b6f73','none',6)+L('M84 32v58M96 32v58','#8b9095',3)+R(8,14,62,78,'#7b8085','#3a3c3e',5,3)+R(2,0,74,8,'#c7cacd','#4a4d50',2,2)+R(2,10,74,8,'#c7cacd','#4a4d50',2,2)+R(2,20,74,8,'#c7cacd','#4a4d50',2,2)+t(39,66,'12 V',18)),
alivio=(x,y,s=1,ab=1)=>G(x,y,s,lat(0,-13,30,26)+lat(30,-9,22,18)+O(62,0,9,'none',LATO,4)+(ab?soplo(20,-26,-20):'')),
sensor=(x,y,s=1)=>G(x,y,s,R(0,-15,20,30,'#c7cacd','#4a4d50',2,2.5)+R(20,-12,34,24,'#dfe2e4','#4a4d50',3,2.5)+R(54,-10,20,20,'#1b1b1b','#777',3,2)),
nason=(x,y,s=1)=>G(x,y,s,lat(0,-15,20,30)+R(20,-13,38,26,'#1b1b1b','#777',4,2.5)+O(64,-6,5,'#c7cacd','#444')+O(64,6,5,'#c7cacd','#444')),
// válvula de purga: ab=1 abierta
purga=(x,y,s=1,ab=0)=>G(x,y,s,R(0,-13,48,26,'#c62f22','#6d120b',4,2.5)+R(48,-8,14,16,'#8f1f15','#6d120b',2,2)+gir(24,-2,ab?0:-90,R(-7,-8,46,13,'#f3f3f3','#444',5,2.5))+(ab?soplo(62,2):'')),
tanque=(x,y,w,h,n=1)=>{const v=h>w;return R(x,y,w,h,'#d3d6d8','#55585b',Math.min(w,h)/2,3.5)+(v?L(`M${x+w*.24} ${y+w*.5}V${y+h-w*.5}`,'#fff',5):L(`M${x+h*.5} ${y+h*.24}H${x+w-h*.5}`,'#fff',5))+(n?v?gir(x+w/2+7,y+h/2,-90,t(0,0,'125 psi',19,'#111')):t(x+w/2,y+h/2+8,'125 psi',20,'#111'):'')},
// regulador: el aire entra por la izquierda; la perilla va arriba
regul=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y})rotate(${r})scale(${s})">${lat(-48,-10,18,20)+lat(30,-10,18,20)+R(-32,-22,64,44,'#b7bbbf','#4a4d50',5,3)+R(-19,-56,38,34,'#1b1b1b','#777',6,2.5)+L('M-9-52v26M0-52v26M9-52v26','#777',3)+L('M-19 0H12','#111',5)+'<path d="M8-10L23 0L8 10z" fill="#111"/>'}</g>`,
// válvula solenoide: d=2 doble (dos bobinas), d=1 sencilla (bobina y resorte). ab pone el puerto 1 abajo
valv=(x,y,s=1,d=2,num=1,ab=0)=>G(x,y,s,R(0,6,34,34,'#2b2b2b','#777',4,2.5)+(d==2?R(136,6,34,34,'#2b2b2b','#777',4,2.5):L('M138 30l5-14l6 14l6-14l6 14l5-14','#6b6f73',4))+R(34,0,102,46,'#e4d9bd','#7b704f',4,3)+(num?t(85,ab?40:19,'1',17,'#111')+t(56,ab?19:40,'4',17,'#111')+t(114,ab?19:40,'2',17,'#111'):'')),
// cilindro cortado: p de 0 (adentro) a 1 (afuera); a, lado con presión
cil=(x,y,s=1,p=1,w=150,a=p>.5)=>{const q=16+p*(w-44);return G(x,y,s,R(0,0,w,44,'var(--bg)','none',5)+R(3,3,q-3,38,a>0?AZ:GRIS,'none',4).replace('/>',' opacity=".6"/>')+R(q+12,3,w-q-15,38,a?GRIS:AZ,'none',4).replace('/>',' opacity=".6"/>')+R(q+12,17,w-q+4+p*70,10,'#dfe2e4','#4a4d50',2,2)+R(q,2,13,40,'#2b2b2b','#111',2,1.5)+R(0,0,w,44,'none','#6b6f73',5,4)+R(w+14+p*70,12,14,20,'#6b6f73','#333',3,2)+R(10,-8,18,9,'#6b6f73','#333',2,2)+R(w-28,-8,18,9,'#6b6f73','#333',2,2))},
lentes=(x,y,s=1)=>G(x,y,s,L('M8 26L-6 14M152 26L166 14','#555',7)+`<path d="M8 12H152V44Q152 74 118 74Q92 74 86 50H74Q68 74 42 74Q8 74 8 44z" fill="#bfe3f5cc" stroke="#2a4a5c" stroke-width="6" stroke-linejoin="round"/>`+L('M26 28L44 50M100 28L118 50','#fff',6)),
gota=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#bfe3f5aa" stroke="#3f7fe0" stroke-width="3"/>`+L(`M${x-r*.4} ${y-r*.35}l${r*.2}-${r*.2}`,'#fff',3),
// conexión rápida: el collarín azul se aprieta para soltar la manguera; la manguera entra por la izquierda
rapida=(x,y,s=1,hu=0)=>G(x,y,s,R(hu?-12:-18,-19,20,38,'#2f6fd6','#17386f',4,2.5)+R(6,-27,66,54,'#3a3d40','#8c8c8c',6,3)+lat(72,-17,14,34)+R(86,-13,30,26,LAT,LATO,2,2.5)+L('M94-13v26M102-13v26M110-13v26',LATO,2.5)),
// Pneumatic Hub, 420 x 180, igual orden de bornes que el real. o: {st, comp, ch:[canales prendidos], v24}
pal=(x,y,w,h,c)=>R(x,y,w,h,c,'#fff8',2,1.2),
hub=(x,y,s=1,o={})=>{const ch=o.ch||[],led=(X,Y,on)=>O(X,Y,3.4,on?'#3ee06f':'#1d3a26','#888',1),fila=(n,i,ar)=>{const X=150+24*i,a=ar?ROJO:'#0b0b0b',b=ar?'#0b0b0b':ROJO;return pal(X,ar?4:152,10.5,24,a)+pal(X+11.5,ar?4:152,10.5,24,b)+t(X+7,ar?44:146,n,11.5)+led(X+18,ar?40:142,ch.includes(n))};
return G(x,y,s,`<path d="M12 0H408L420 12V168L408 180H12L0 168V12z" fill="#4a4a4c" stroke="#8c8c8c" stroke-width="3"/>`+[[14,14],[406,14],[14,166],[406,166]].map(([a,b])=>O(a,b,5,'#fff','#222',1.5)).join('')+gir(34,90,-90,t(0,0,'PNEUMATIC HUB',14))+
pal(54,4,12,24,'#9a9a9a')+pal(68,4,12,24,'#0b0b0b')+t(67,41,'DIGITAL',9)+R(88,3,42,28,'#111','#fff',2,1.5)+[0,1].map(i=>[0,1,2].map(j=>R(97+17*i,6+8*j,6,5,'#d8b24a','none',0)).join('')).join('')+t(100,41,'1',11)+t(117,41,'0',11)+
[7,6,5,4,3,2,1,0].map((n,i)=>fila(n,i,1)).join('')+R(346,4,16,16,'#fff','#777',2,1)+R(366,4,16,16,'#fff','#777',2,1)+
pal(54,146,20,30,ROJO)+pal(76,146,20,30,'#0b0b0b')+t(75,140,'COMPRESSOR',9)+led(75,126,o.comp)+
R(108,134,18,38,'#ddd','#111',2,1.5)+R(110,o.v24?136:154,14,16,'#555','#111',2,1)+t(117,130,'24V',9)+t(129,166,'12V',9,'#fff','start')+
[8,9,10,11,12,13,14,15].map((n,i)=>fila(n,i,0)).join('')+R(350,160,28,13,'#0b0b0b','#c7c7c7',6,2)+
pal(392,34,26,14,'#0b0b0b')+pal(392,50,26,14,ROJO)+t(386,46,'−',14,'#fff','end')+t(386,62,'+',14,'#fff','end')+[VE,AM,VE,AM].map((c,i)=>pal(392,76+16*i,26,14,c)+t(386,87+16*i,'LHLH'[i],11,'#fff','end')).join('')+
O(356,62,7,o.st||'#39c463','#fff',1.5)+t(344,66,'STATUS',9,'#fff','end')+O(356,104,7,'#111','#c7c7c7',2)+t(344,108,'MODE',9,'#fff','end'))},
taladro=(x,y)=>G(x,y,1,R(-19,-70,38,50,'#f0c63c','#111',7,3)+R(17,-62,46,20,'#333','#111',6,3)+R(-10,-20,20,12,'#666','#111',2,2)+L('M0-8V12','#8b9095',7)+L('M-3-4l6 4M-3 4l6 4','#333',2)),
num=(x,y,n)=>O(x,y,15,'var(--hero)','var(--bg)',2)+T(x,y+6.5,n,19,'var(--heroink)','middle',700);

// los dos límites
FIG.presiones=['-8 -8 464 308',()=>fondo(464,308)+[[108,'Tanks',120,ALTA,'120 psi max','rule R807'],[340,'Working',60,AZ,'60 psi max','rule R808']].map(([x,a,v,c,b,r])=>T(x,24,a,22,C,'middle',600)+R(x-34,32,68,7,c,'none',3)+man(x,140,90,v==120?95:38,v,1)+T(x,264,b,23,C,'middle',600)+T(x,287,r,16,'var(--mut)')).join('')];

// el camino completo del aire
const pz=(k,b)=>`<g class="pz" data-p="${k}">${b}</g>`,rot=(y,n,a,b)=>num(215,y-7,n)+T(240,y,a,19,C,'start',600)+T(240,y+22,b,15.5,'var(--mut)','start'),bl=(y,h)=>R(0,y,448,h,'#0000','none',8);
const tanques=()=>R(0,0,448,34,ALTA,'none',8)+t(224,23.5,'Tank air: 120 psi max',18,'#000')+tub('M90 212V520',ALTA)+
pz('compresor',bl(44,108)+lat(81,138,18,60)+comp(24,48)+rot(98,1,'Compressor','makes the air'))+
pz('alivio',bl(168,64)+te(90,206,1)+alivio(105,206,1)+rot(202,2,'Relief valve','opens at 125 psi'))+
pz('sensor',bl(240,70)+te(90,276)+cab('M177 276H190V306',NEG,5)+sensor(105,276)+rot(272,3,'Pressure sensor','tells the PH when to stop'))+
pz('manalto',bl(316,86)+te(90,358)+lat(105,350,14,16)+man(153,358,37,100,120)+rot(354,4,'Tank gauge','120 psi or less'))+
pz('purga',bl(408,82)+te(90,456)+purga(105,456,1.1)+rot(452,5,'Vent valve','you open it by hand')),
trabajo=()=>tub('M90 716V914',AZ)+tub('M61 956V992H37V1030',AZ)+tub('M119 956V992H163V1030',GRIS)+R(0,752,448,34,'#2f66c4','none',8)+t(224,775.5,'Working air: 60 psi max',18)+
pz('regulador',bl(664,82)+regul(90,706,1,90)+rot(702,7,'Regulator','drops it to 60 psi'))+
pz('manbajo',bl(794,88)+te(90,838)+lat(105,830,14,16)+man(153,838,37,45,60)+rot(834,8,'Working gauge','60 psi or less'))+
pz('valvula',bl(890,76)+valv(5,912,1,2,1)+rot(930,9,'Solenoid valve','sends air to one side'))+
pz('cilindro',bl(972,152)+cil(18,1038,1,.75,166)+fl('M288 1060H316',322,1060)+rot(1100,10,'Cylinder','pushes and pulls')),
elTanque=()=>pz('tanque',bl(498,160)+lat(81,508,18,18)+lat(81,634,18,18)+tanque(58,520,64,120)+rot(576,6,'Tank','stores the air'));
FIG.circuito=['-8 -8 464 1146',()=>fondo(464,1146)+tub('M90 640V694',ALTA)+tanques()+elTanque()+trabajo()];
// en laptop, el aire de los tanques a la izquierda y el de trabajo a la derecha
WIKI.forma('circuito',{lap:['-8 -8 980 704',()=>fondo(980,704)+tub('M90 640V676H482V14H606V130',ALTA)+tanques()+elTanque()+`<g transform="translate(516 -570)">${trabajo()}</g>`]});

// seguridad
WIKI.pasos('seguro',[
()=>lentes(70,54),
()=>purga(24,112,1.25,1)+man(232,66,46,0,120)+T(232,150,'0 psi',30,C,'middle',600),
()=>cil(24,104,1.15,.6)+taladro(82,100)+mal(262,40),
()=>cil(14,72,1.1,.35,150,1)+R(214,46,72,98,'none','var(--red)',8,5).replace('/>',' stroke-dasharray="12 9"/>')+fl('M206 96H258',262,96,0,'var(--red)')],'');

// válvula sencilla o doble
WIKI.pasos('valvulas',[
()=>valv(20,30,1,1,0)+cil(46,104,1,.12,130,false)+fl('M276 126H242',238,126,180)+T(204,60,'Spring',20,C,'start',600)+T(150,178,'power off: goes back',19),
()=>valv(20,30,1,2,0)+cil(36,104,1,.95,130)+T(150,178,'power off: stays',19)],'',1);

// lo que pide el reglamento
const dosman=(a,b)=>man(82,88,56,a,120)+man(218,88,56,b,60);
WIKI.pasos('pide',[
()=>comp(62,42,1.05),
()=>comp(16,58,.95)+lat(88,20,16,42)+te(96,28,1)+alivio(110,28,1.1,0)+soplo(188,30)+T(228,104,'125',38,C,'middle',600)+T(228,134,'psi',24),
()=>sensor(24,50,1.3)+cab('M120 50H176',NEG,7)+nason(24,130,1.3)+cab('M112 124H176',GRIS,5)+cab('M112 136H176',GRIS,5)+R(176,28,104,132,'#4a4a4c',GRIS,8,3)+t(228,104,'PH',38)+T(66,98,'or',26),
()=>purga(24,112,2.1,1),
()=>dosman(115,55)+T(82,176,'120',28,C,'middle',600)+T(218,176,'60',28,C,'middle',600),
()=>tub('M0 116H90',ALTA,18)+tub('M210 116H300',AZ,18)+regul(150,116,1.5)+T(240,62,'60 psi',28,C,'middle',600),
()=>O(84,76,48,AZ,'#0007',3)+O(84,76,29,'var(--bg)','#0007',3)+L('M36 148H132M36 138v20M132 138v20','var(--red)',4)+T(218,88,'1/4 in',44,C,'middle',600)+T(218,122,'max',28),
()=>tanque(14,42,150,60,0)+cil(170,54,.62,.5,120)+T(89,150,'125 psi',30,C,'middle',600)+T(230,150,'70 psi',30,C,'middle',600)],'');
WIKI.pasos('prohibido',[
()=>cil(24,104,1.15,.6)+taladro(82,100),
()=>valv(56,30,.66,2,0)+valv(180,30,.66,2,0)+tub('M112 60V112H176V150',AZ)+tub('M236 60V112H176',AZ)+ojo(176,112,26),
()=>tanque(170,56,104,52,0)+comp(24,66,.68)+tub('M136 90H172',ALTA)+R(8,48,142,106,'none','var(--red)',8,4).replace('/>',' stroke-dasharray="12 9"/>')+T(82,180,'outside',26,'var(--red)','middle',600),
()=>R(52,58,200,72,'#fff','#55585b',36,4)+t(152,103,'AVT-PP-41',26,'#111')],'no');

// el Pneumatic Hub y sus bornes; los números son los pasos de abajo
FIG.hub=['-8 -8 464 398',()=>fondo(464,398)+hub(4,104,1)+
L('M71 100V68M121 100V34M236 100V68','var(--red)',3)+T(71,34,'Nason',17,C,'middle',600)+T(71,60,'DIGITAL',15,'var(--mut)')+num(121,20,3)+T(142,26,'Sensor',17,C,'start',600)+num(236,56,4)+T(258,62,'Valves 0 to 7',17,C,'start',600)+
L('M79 288V318M121 288V356M236 288V318','var(--red)',3)+num(79,330,2)+T(2,366,'Compressor',17,C,'start',600)+num(121,362,1)+T(142,368,'Voltage',17,C,'start',600)+num(236,330,4)+T(258,336,'Valves 8 to 15',17,C,'start',600)+
L('M432 68V156H424M432 352V212H424','var(--red)',3)+num(432,56,6)+T(446,32,'Power',17,C,'end',600)+num(432,362,5)+T(408,368,'CAN',17,C,'end',600)];
const zoom=(x,y,s,o)=>rec(0,0,300,190,hub(x,y,s,o));
WIKI.pasos('conectaph',[
()=>zoom(-192,-296,2.6)+R(68,24,122,134,'none','var(--red)',12,5),
()=>zoom(-42,-290,2.2)+cab('M99 88V170H186',ROJO,16)+cab('M147 88V146H186',NEG,16)+comp(178,104,.68),
()=>zoom(-190,60,2.4)+cab('M91 0V70',NEG,20)+R(72,54,36,44,'#1b1b1b','#fff',4,3)+ojo(91,96,40),
()=>zoom(-500,70,2.2)+cab('M211 0V92',ROJO,16)+cab('M236 0V92',NEG,16),
()=>zoom(-734,-120,2.2)+cab('M176 64H300',VE,16)+cab('M176 99H300',AM,16)+cab('M176 134H300',VE,16)+cab('M176 169H300',AM,16),
()=>rec(0,0,300,190,P.pdh(52,-682,1.86,{20:'#f0c63c'},1))+cab('M0 31.5H62',NEG,9)+cab('M0 45H62',ROJO,9)+R(214,12,80,56,'var(--bg)','var(--line)',10,3)+T(254,51,'20 A',33,C,'middle',600),
()=>cab('M0 95H140',ROJO,26)+cob('M140 95H206',15)+L('M140 132H206M140 122v20M206 122v20','var(--red)',4)+T(173,170,'9 mm',32,C,'middle',600)+fl('M120 58H76',72,58,180)]);

// llenar por primera vez
WIKI.pasos('llenar',[
()=>lentes(100,14,.8)+purga(56,146,1.3,0)+T(206,154,'Warn!',30,C,'middle',600),
()=>comp(24,46,1)+R(212,42,72,96,'#26282b','#8c8c8c',10,4)+O(248,72,17,'#1f9d4d','#fff',3)+R(230,102,36,16,'#555','#999',4,2)+T(110,182,'starts',26),
()=>man(104,98,74,118,120)+T(236,86,'120',46,C,'middle',600)+T(236,118,'stops',26),
()=>tub('M0 136H56',ALTA,18)+tub('M150 136H200',AZ,18)+regul(103,136,1.4)+man(238,84,48,58,60)+T(238,170,'60',34,C,'middle',600),
()=>zoom(-760,-130,2.4)+ojo(94,120,30)+R(148,36,146,118,'var(--bg)','var(--line)',8,2)+T(221,86,'125 psi',30,C,'middle',600)+T(221,128,'hold 7 s',25,C,'middle'),
()=>purga(24,112,1.25,1)+man(232,66,46,0,120)+T(232,150,'0 psi',30,C,'middle',600)]);

// vaciar
WIKI.pasos('vaciar',[
()=>viga(52,70,26,112)+`<g transform="rotate(-32 65 80)" opacity=".35">${viga(54,68,190,24)}</g>`+`<g transform="rotate(12 65 80)">${viga(54,68,190,24)}</g>`+O(65,80,9,'#333','#8c8c8c',3)+fl('M262 34Q276 60 264 84',262,92,100),
()=>R(54,54,192,92,'#26282b','#8c8c8c',12,4)+R(76,78,66,44,'#3a3d40','#999',6,3)+O(194,100,28,'#cf2e22','#fff',5)+t(109,107,'ON',22,'#999')+t(194,108,'OFF',22),
()=>P.principal(28,54,.95)+P.sb50(162,58,.72)+P.sb50(236,58,.72)+fl('M206 154H176',172,154,180)+fl('M242 154H272',276,154),
()=>purga(24,112,2.1,1),
()=>dosman(0,0)+T(82,178,'0',34,C,'middle',600)+T(218,178,'0',34,C,'middle',600)]);

// fugas
WIKI.pasos('fugas',[
()=>man(92,98,70,115,120)+P.sb50(178,58,.66)+P.sb50(238,58,.66)+fl('M212 154H188',184,154,180)+fl('M248 154H272',276,154),
()=>tub('M0 120H92',ALTA,18)+rapida(110,120,1)+R(218,96,90,48,'#b7bbbf','#4a4d50',4,3)+soplo(116,72,-75,1.2)+`<path d="M228 74c-6-46 48-50 46-12c-2 18-18 18-20 34c-2 14-20 12-20 0" fill="none" stroke="${C}" stroke-width="7" stroke-linecap="round"/>`,
()=>tub('M0 110H78',ALTA,18)+tub('M222 110H300',AZ,18)+`<g transform="translate(300 0)scale(-1 1)">${regul(150,110,1.5)}</g>`+mal(256,44),
()=>tub('M0 128H96',ALTA,18)+rapida(112,128,1)+gota(104,92,13)+gota(126,80,18)+gota(150,94,11)+gota(88,72,8)+T(166,40,'4 water : 1 soap',26,C,'middle',600),
()=>purga(20,84,1.15,1)+man(236,62,46,0,120)+`<g transform="translate(90 150)rotate(-8)">${R(0,-9,130,18,'#b7bbbf','#4a4d50',4,3)}<path d="M0-22a24 24 0 1 0 0 44l-14-14v-16z" fill="#b7bbbf" stroke="#4a4d50" stroke-width="3"/></g>`,
()=>man(82,84,62,106,120)+L('M82 84L125 68','#8c8c8c',4,'stroke-dasharray="6 5"')+O(222,84,54,'var(--bg)',C,6)+`<path d="M222 36a48 48 0 0 1 0 96z" fill="${AZ}"/>`+L('M222 84V44M222 84V124',C,6)+T(82,178,'&lt; 10 psi',28,C,'middle',600)+T(222,178,'30 min',28,C,'middle',600)]);

// manguera
const cut=a=>`<g transform="translate(150 0)rotate(${a} 0 95)">${R(-4,18,8,104,'#c7cacd','#444',1,2)}${R(-20,2,40,26,'#f0c63c','#111',5,3)}</g>`;
WIKI.pasos('manguera',[
()=>tub('M0 116H146',AZ,34)+tub('M160 116H300',AZ,34)+cut(0)+L('M150 146V176','var(--grn)',5)+L('M150 146H172V168','var(--grn)',4),
()=>rapida(146,95,1.3)+tub('M0 95H124',AZ,30)+fl('M34 44H92',96,44)+T(224,40,'stops',26,C,'middle',600),
()=>rapida(146,95,1.3)+tub('M0 95H124',AZ,30)+fl('M118 46H66',62,46,180)+bien(240,34),
()=>rapida(144,110,1.3,1)+tub('M0 110H124',AZ,30)+fl('M74 66H112',116,66)+fl('M76 160H34',30,160,180)+T(56,42,'press',26,C,'start',600),
()=>tub('M0 104H108',AZ,34)+tub('M124 104H300',AZ,34)+L('M46 92l14 22M62 90l14 22M80 92l12 20','#111',4)+L('M116 128V160','var(--red)',5,'stroke-dasharray="9 8"')+`<g transform="translate(-34 -2)scale(1 .9)">${cut(0)}</g>`]);
// cinta de teflón en rosca NPT
const rosca=(x,y,s=1)=>G(x,y,s,R(0,-34,44,68,LAT,LATO,4,3)+`<path d="M44-24L150-17V17L44 24z" fill="${LAT}" stroke="${LATO}" stroke-width="3"/>`+Array.from({length:7},(_,i)=>L(`M${58+14*i} ${-23+i}V${23-i}`,LATO,4)).join(''));
WIKI.pasos('teflon',[
()=>rosca(36,95,1.45)+R(118,60,104,70,'#ffffffd0','#8c8c8c',3,2.5)+`<g transform="translate(236 95)">${ojo(0,0,26)}</g>`+T(150,178,'first thread free',26),
()=>rosca(20,112,1.3)+R(92,80,92,64,'#ffffffd0','#8c8c8c',3,2.5)+L('M112 80v64M134 80v64M156 80v64','#8c8c8c',2.5)+R(222,30,58,58,'#fff','#555',29,4)+O(251,59,11,'var(--bg)','#555',3)+L('M180 92L228 78','#fff',14)+L('M180 86L226 70M182 99L232 86','#8c8c8c',2.5)+T(150,178,'one layer',26),
()=>rapida(118,84,1.2)+tub('M0 84H92',AZ,26)+R(28,68,46,32,'#ffffffd0','#8c8c8c',3,2.5)+T(150,170,'not here',28,'var(--red)','middle',600)+mal(264,34)],'n');

// luces del PH: dos círculos quiere decir que la misma luz cambia entre los dos colores
const NA='#ff8a1f',MG='#e23bd0',CI='#25c4dc',VD='#39c463',AZU='#2f6bff',BL='#ffffff',LUC=[[[VD],0,'Solid green','Talking to the robot. Good'],[[CI],0,'Solid cyan','Connected to the laptop'],[[MG],1,'Magenta, blinks','Hears no controller. Outputs off'],[[ROJO,NA],1,'Red and orange, take turns','Fail-safe. Outputs off'],[[NA,'#f3cb2e'],1,'Orange and yellow, take turns','CAN wiring fault'],[[NA,AZU],1,'Orange and blue, take turns','Low battery'],[[NA,CI],1,'Orange and cyan, take turns','Fault inside the hub'],[[NA,MG],1,'Orange and magenta, take turns','A valve draws too much'],[[NA,VD],1,'Orange and green, take turns','The compressor draws too much'],[[BL,AZU],1,'White and blue, take turns','Updating. Do not cut power'],[[AZU,BL],0,'Solid blue or white','Firmware stopped. Restart it'],[['#3a3a3a'],0,'Off','No power, or + and − swapped']];
FIG.lucesph=['-8 -8 464 734',()=>fondo(464,734)+LUC.map(([c,k,a,b],i)=>{const y=34+60*i;return(i?L(`M0 ${y-30}H448`,'var(--line)',1.5):'')+c.map((q,j)=>luz(c.length>1?28+44*j:50,y,q,k?'fast':'',12).replace('class="fast"',`class="fast" style="animation-delay:${j?-.25:0}s"`)).join('')+T(108,y-3,a,19,C,'start',600)+T(108,y+19,b,16.5,'var(--mut)','start')}).join('')];

WIKI.pasos('fallasph',[
()=>rec(0,0,300,82,hub(-630,-44,2.5,{ch:[0]}))+valv(30,102,1.35,2,0)+T(276,148,'?',52,'var(--red)','middle',700),
()=>man(70,82,54,0,60)+T(70,168,'0',34,C,'middle',600)+cil(146,60,.9,.02,120,-1)+mal(262,140),
()=>rec(0,0,300,190,hub(-190,60,2.4))+cab('M50 0V70',NEG,20)+R(31,54,36,44,'#1b1b1b','#fff',4,3)+mal(50,120)],'');

// 2027: S0 con el PH en medio y el PDH en la punta
FIG.sceros=['-8 -8 464 490',()=>{const can=d=>L(d,'var(--soft)',15)+L(d,'#61a244',9)+L(d,'#e6ca3a',4);
return fondo(464,490)+rec(100,290,283,164,P.pdh(100,-124,1.15,{20:'#f0c63c'}))+cab('M108 317.5H10V132H418V171H392',NEG,5)+cab('M108 326H20V142H408V180H392',ROJO,5)+
P.sc(116,34,.95)+can('M203 42V14H426V194H392')+R(214,1,46,26,'#1b7a3c','#fff',5,2)+t(237,20,'S0',18)+hub(160,148,.55)+can('M392 211H440V466H186V424')+
T(150,196,'REV PH',19,C,'end',600)+T(150,218,'ID 1',18,'var(--mut)','end')+T(32,274,'20 A fuse',18,C,'start',600)+T(92,392,'PDH',19,C,'end',600)+T(92,414,'ID 1',18,'var(--mut)','end')+R(208,403,20,45,'none','var(--red)',4,4)}];
// neumática o motor
WIKI.pasos('airemotor',[
()=>cil(20,34,1,.02,130)+cil(20,106,1,1,130)+T(150,178,'2 positions',21,C,'middle',600),
()=>`<g transform="translate(122 118)">${[-140,-95,-50].map((a,i)=>`<g transform="rotate(${a})" opacity="${i==1?1:.3}">${viga(0,-11,104,22)}</g>`).join('')}</g>`+P.neo(122,89,1)+O(122,118,13,'#55575a','#222',3)+T(150,178,'any position',21,C,'middle',600)],'',1);
// inspección
WIKI.pasos('inspecciona',[
()=>dosman(115,55),
()=>purga(76,116,2.4,0),
()=>comp(16,66,.95)+lat(88,28,16,42)+te(96,34,1)+alivio(110,34,1.1,0)+bien(262,130),
()=>tub('M0 60H300',AZ,24)+R(60,100,180,66,'#fff','#444',5,3)+L('M80 122H220M80 142H190','#555',4),
()=>comp(24,60,1)+R(212,52,72,96,'#26282b','#8c8c8c',10,4)+O(248,82,17,'#1f9d4d','#fff',3)+R(230,112,36,16,'#555','#999',4,2),
()=>man(104,98,74,118,120)+T(236,108,'120',46,C,'middle',600),
()=>man(104,98,74,58,60)+T(236,108,'60',46,C,'middle',600),
()=>dosman(0,0)+T(82,178,'0',34,C,'middle',600)+T(218,178,'0',34,C,'middle',600)],'');
WIKI.pinta();

// vista "circuito": al tocar una pieza del dibujo sale su renglón de la tabla, en el mismo orden
const ORDEN=['compresor','alivio','sensor','manalto','purga','tanque','regulador','manbajo','valvula','cilindro'];
vista('circuito',tb=>{const svg=tb.closest('section').querySelector('svg[data-fig=circuito]'),filas=cells(tb),hint=`<p class="mut">${EN?'Tap a part of the drawing.':'Toca una pieza del dibujo.'}</p>`,ficha=document.createElement('div');ficha.className='ficha';ficha.setAttribute('role','status');ficha.innerHTML=hint;svg.closest('figure').after(ficha);svg.setAttribute('role','group');
const marca=k=>{for(const g of svg.querySelectorAll('.pz')){const s=g.dataset.p==k;g.classList.toggle('esta',s);g.setAttribute('aria-pressed',s)}};
const prepara=()=>{for(const g of svg.querySelectorAll('.pz')){const k=g.dataset.p,f=filas[ORDEN.indexOf(k)];if(!f)continue;g.setAttribute('role','button');g.tabIndex=0;g.setAttribute('aria-label',f[0].textContent);g.setAttribute('aria-pressed','false');
g.onclick=()=>{marca(k);ficha.classList.add('abre');ficha.innerHTML=`<button type="button" class="cierra" aria-label="${EN?'Close':'Cerrar'}">✕</button><h3>${f[0].textContent}</h3><p>${f[1].innerHTML}</p><p>${EN?'Rule':'Regla'}: ${f[2].innerHTML}</p>`};
g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();g.onclick()}}}};prepara();svg.addEventListener('dibujado',()=>{prepara();ficha.classList.remove('abre');ficha.innerHTML=hint});
ficha.onclick=e=>{if(!e.target.closest('.cierra'))return;const g=svg.querySelector('.esta');marca('');ficha.classList.remove('abre');ficha.innerHTML=hint;g?.focus({preventScroll:true})};
const caja=document.createElement('details');caja.innerHTML=`<summary>${EN?'See everything in a table':'Ver todo en una tabla'}</summary><div class="scroll tabla"></div>`;tb.before(caja);caja.lastChild.append(tb)});
}
