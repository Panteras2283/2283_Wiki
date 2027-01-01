// Dibujos de la página Tu primer día. Los nombres de menús y botones son los reales; las pantallas son inventadas.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,G,fl,ROJO,GRIS,AZ}=P,AMA='#f0c63c',VER='#1b7a3c',BOT='#2f6fd6';
Object.assign(ES,{"Home":"Casa","Shop":"Taller","Hurakán":"Hurakán","2027 robot":"Robot 2027","Simulator":"Simulador","Real robot":"Robot real","Copy it for step 4":"Cópiala para el paso 4","Leave it as it comes":"Déjalo como viene","your-username":"tu-usuario",'"your-username"':'"tu-usuario"',"right-click":"clic derecho",
"The regular one":"El normal","Always this one":"Siempre este","What each button does|and which parts it has":"Qué hace cada botón|y qué partes tiene","One file per|mechanism":"Un archivo por|mecanismo","The shortest and|easiest to read":"El más corto y|fácil de leer","Actions that combine|one or more mechanisms":"Acciones que combinan|uno o más mecanismos","Motor IDs, positions|and other numbers":"IDs de los motores,|posiciones y números",
"Team|repo":"Repo del|equipo","Your copy":"Tu copia","outer folder":"carpeta de afuera","Keyboard":"Teclado","Xbox controller":"Control de Xbox","Moves":"Mueve","Turns":"Gira","top speed":"velocidad máxima","practice-your-username":"practice-tu-usuario","Closed, not merged":"Cerrado, sin unir",
"This is|normal":"Es|normal","A ; is missing":"Falta un ;","Do step 4 of the install":"Haz el paso 4 de instalar","Mentor":"Mentor","You":"Tú","Enabling!":"¡Voy a habilitar!","Not tried":"Sin probar","click":"clic"});
const mono=(x,y,s,z,f='#111',a='start',w=600)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" font-weight="${w}" xml:space="preserve">${tr(s)}</text>`,
varios=(x,y,s,z,f=C,a='start',w=600,h=z*1.2)=>tr(s).split('|').map((l,i)=>`<text x="${x}" y="${y+i*h}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="${w}">${l}</text>`).join(''),
aqui=(x,y,w,h,r=9)=>R(x-5,y-5,w+10,h+10,'none','#6d5205',r+3,8)+R(x-5,y-5,w+10,h+10,'none',AMA,r+3,5),
// ventana chica sin puntos de colores, para el simulador y los menús
vent=(x,y,w,h,n,b='',f='#fff')=>G(x,y,1,R(0,0,w,h,f,'#6b6f73',6,3)+`<path d="M1.5 27V7Q1.5 1.5 7 1.5H${w-7}Q${w-1.5} 1.5 ${w-1.5} 7V27z" fill="#3a3d41"/>`+t(10,20,n,n.length>14?14.5:16,'#fff','start')+G(0,27,1,b)),
fila=(x,y,w,s,on=0,z=17,h=28)=>R(x,y,w,h,on?AMA:'#fff',on?'#6d5205':'#c3c7cb',4,2)+t(x+9,y+h/2+z*.36,s,z,'#111','start'),
paleta=(x,y,w,ls,z=17)=>R(x,y,w,32+ls.length*24+8,'#2b2d31','#8c8c8c',8,3)+R(x+8,y+7,w-16,22,'#141414','#777',4,1.5)+t(x+15,y+23,'>',15,'#f4f4f4','start')+R(x+8,y+33,w-16,ls.length*24+2,AMA,'none',4)+ls.map((l,i)=>t(x+16,y+51+24*i,l,z,'#111','start')).join(''),
csp=(x,y)=>P.tecla(x,y,'Ctrl',54,36)+P.tecla(x+68,y,'Shift',62,36)+P.tecla(x+144,y,'P',40,36,1)+[61,137].map(d=>T(x+d,y+25,'+',20,C,'middle',600)).join(''),
persona=(x,y,s=1,c='#8c8c8c')=>G(x,y,s,O(0,0,15,c,'#333',3)+`<path d="M-26 58V44Q-26 20 0 20T26 44V58z" fill="${c}" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`),
palo=(x,y,s=1)=>L(`M${x-8*s} ${y}l${5.5*s} ${6*s}l${10*s}-${13*s}`,VER,5*s),tache=(x,y)=>L(`M${x-8} ${y-8}l16 16m0-16l-16 16`,'#b3261e',5),
caja=(x,y,s,on=1)=>R(x,y,20,20,on?BOT:'#fff','#333',4,2)+(on?L(`M${x+4} ${y+10}l4 5l8-10`,'#fff',3):'')+(s?t(x+28,y+16,s,17,'#111','start'):''),
// robot visto desde arriba, con el frente hacia la derecha
rob=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y})rotate(${r})scale(${s})">${R(-24,-20,48,40,ROJO,'#7d150d',6,3)}${t(0,6,'2283',16)}</g>`;

// tres tarjetas de Antes de empezar
WIKI.pasos('pdantes',[
()=>`<path d="M14 88L78 40L142 88V174H14z" fill="var(--soft)" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>`+T(78,30,'Home',21,C,'middle',600)+T(78,84,'2.4 GB',19,C,'middle',600)+P.laptop(29,98,.49,R(8,60,136,20,'#444','#999',4,2)+R(10,62,96,16,AMA,'none',3)+L('M76 8V40M60 26L76 44L92 26','#fff',9))+fl('M152 132H168',173,132)+R(194,48,96,126,'var(--soft)',C,4,4)+T(242,30,'Shop',21,C,'middle',600)+P.laptop(201,98,.41,L('M44 46l22 24l44-52','#39c463',13)),
()=>P.laptop(22,14,1.28,R(8,14,64,50,AMA,'#6d5205',6,3)+t(40,33,'WPILib',15,'#111')+t(40,55,'2026',20,'#111')+t(40,82,'Hurakán',14)+R(82,14,64,50,'#c3c7cb','#55575a',6,3)+t(114,33,'WPILib',15,'#111')+t(114,55,'2027',20,'#111')+t(114,82,'2027 robot',12.5)),
()=>P.laptop(6,44,.94,R(118,6,12,80,'#8b9095','none',2)+rob(88,46,1,-14)+`<path d="M116 20l5 12 13-6-6 13 12 5-12 5 6 13-13-6-5 12-5-12-13 6 6-13-12-5 12-5-6-13 13 6z" fill="${AMA}" stroke="#6d5205" stroke-width="2"/>`,'#e8e8e8')+T(100,30,'Simulator',20,C,'middle',600)+P.carro(206,84,.44)+T(249,60,'Real robot',17,C,'middle',600)+P.bien(249,142)],'',1);

// instalar
const org=(x,y,w,s,z=17,h=38)=>R(x,y,w,h,'var(--soft)',C,7,3)+T(x+w/2,y+h/2+z*.36,s,z,C,'middle',600);
WIKI.pasos('pdinstala',[
()=>P.ventana(50,10,240,92,'github.com',P.boton(64,13,'Sign up',112,VER,38))+aqui(114,50,112,38)+P.cursor(210,74,.9)+persona(30,126,.72,AZ)+fl('M62 150H130',136,150)+R(82,124,34,24,'#fff','#333',3,2.5)+L('M83 126l16 12l16-12','#333',2.5)+org(158,130,132,'Panteras2283'),
()=>P.ventana(46,8,246,138,'Settings, Emails',R(14,15,58,32,BOT,'#1a3f80',16,2)+O(56,31,12,'#fff')+varios(88,27,'Keep my email|addresses private',18,'#111')+R(8,68,230,32,'#f2f2f2','#777',5,2)+mono(14,89,'…@users.noreply.github.com',14))+aqui(60,50,58,32,16)+fl('M66 184V170',66,162,-90)+T(88,176,'Copy it for step 4',18.5,C,'start',600),
()=>P.ventana(50,12,240,122,'Git',[0,1].map(i=>caja(18,12+28*i,'')+L(`M50 ${23+28*i}H${[176,150][i]}`,'#9a9a9a',6)).join('')+P.boton(136,52,'Next',88,BOT,34))+aqui(186,91,88,34)+P.cursor(262,112,.9)+T(150,170,'Leave it as it comes',22,C,'middle',600),
()=>P.ventana(8,42,284,140,'PowerShell',mono(10,24,'git config --global',16,'#f4f4f4')+mono(10,46,'user.name',16,'#7fd89a')+mono(110,46,'"your-username"',16,AMA)+mono(10,76,'git config --global',16,'#f4f4f4')+mono(10,98,'user.email',14.5,'#7fd89a')+mono(103,98,'"…noreply.github.com"',14,AMA),'#141414'),
()=>T(40,62,'.iso',19,C,'middle',600)+P.archivo(12,70,.98)+T(8,176,'right-click',17,C,'start',600)+R(56,94,82,62,'#fff','#444',5,2.5)+fila(60,99,74,'Mount',1,19,28)+L('M68 141H118','#9a9a9a',5)+fl('M142 114H148',152,114)+vent(168,8,126,174,'WPILibInstaller',O(18,19,8,'#fff','#333',2.5)+t(32,25,'Tools Only',16,'#777','start')+R(5,36,116,32,AMA,'#6d5205',5,2)+O(18,52,8,'#fff','#333',2.5)+O(18,52,4,BOT)+t(32,58,'Everything',16.5,'#111','start')+R(12,84,102,48,BOT,'#1a3f80',6,2)+t(63,104,'Install for',17)+t(63,124,'this User',17))+aqui(180,119,102,48)],'n',1);

// cuál VS Code
const icono=(x,y,c,y1='')=>R(x,y,84,84,c,'#333',14,4)+L(`M${x+30} ${y+26}L${x+14} ${y+42}L${x+30} ${y+58}M${x+54} ${y+26}L${x+70} ${y+42}L${x+54} ${y+58}`,'#fff',7)+(y1?R(x+38,y+58,62,28,AMA,'#6d5205',5,2.5)+t(x+69,y+79,y1,20,'#111'):'');
FIG.pdcual=['-8 -8 464 216',()=>fondo(464,216)+icono(50,34,'#7b8085')+P.mal(134,34)+T(92,150,'VS Code',20,C,'middle',600)+T(92,178,'The regular one',18,'var(--red)')+icono(284,34,'#1b1b1d','2026')+P.bien(368,34)+T(326,150,'2026 WPILib VS Code',20,C,'middle',600)+T(326,178,'Always this one',18,'var(--grn)')];

// en qué orden abrir los archivos; cada renglón abre su archivo
const RUTA='https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/',JAVA='SwerveWithPathPlanner/src/main/java/frc/robot/',
ren=(y,n,ic,s,d,u,pic,x=0,h=96)=>`<a href="${RUTA+u}" aria-label="${s}: ${tr(d).replace('|',' ')}">${R(x,y,448-x,h,'var(--bg)',C,12,3)}${n?O(x+24,y+24,16,'var(--hero)')+T(x+24,y+30.5,n,19,'var(--heroink)','middle',600):''}${ic(x+(n?46:14),y)}<text x="${x+(n?118:76)}" y="${y+32}" font-size="20" font-weight="600" fill="${C}" text-decoration="underline">${s}</text>${varios(x+(n?118:76),y+57,d,16.5,C,'start',500,21)}</a>${pic(y)}`,
baja=(y,h=22)=>L(`M66 ${y}V${y+h-8}`,AZ,6)+`<path d="M55 ${y+h-12}H77L66 ${y+h+2}z" fill="${AZ}"/>`;
const arch=(x,y)=>P.archivo(x+2,y+14,.86,'java'),carp=(x,y)=>P.carpeta(x-2,y+22,.72);
FIG.pdorden=['-8 -8 464 604',()=>fondo(464,604)+ren(4,1,arch,'RobotContainer','What each button does|and which parts it has','blob/main/'+JAVA+'RobotContainer.java',y=>P.control(334,y+27,.42,{abajo:AMA,A:AMA}))+baja(102)+
ren(128,2,carp,'subsystems','One file per|mechanism','tree/main/'+JAVA+'subsystems',y=>[0,1,2].map(i=>P.archivo(352+22*i,y+12+6*i,.8)).join(''))+L('M66 226V286H84',GRIS,5)+
ren(244,'',arch,'Kicker','The shortest and|easiest to read','blob/main/'+JAVA+'subsystems/Kicker.java',y=>P.talon(334,y+20,.9),90,90)+baja(336,28).replace('M66 336','M66 286')+
ren(368,3,carp,'commands','Actions that combine|one or more mechanisms','tree/main/'+JAVA+'commands',y=>P.talon(336,y+10,.6)+P.max(370,y+54,.62)+T(424,y+38,'+',30,C,'middle',600))+baja(466)+
ren(492,4,arch,'Constants','Motor IDs, positions|and other numbers','blob/main/'+JAVA+'Constants.java',y=>P.id(350,y+34,26)+P.id(396,y+34,32,1)+P.id(373,y+68,27))];

// simular
WIKI.pasos('pdsimula',[
()=>P.ventana(48,8,244,86,'GitHub',varios(14,24,'Team|repo',19,'#111')+R(138,12,86,34,'#f2f2f2','#555',6,2)+t(181,35,'Fork',20,'#111'))+aqui(186,47,86,34)+P.cursor(262,68,.8)+fl('M96 102V112',96,116,90)+P.boton(8,134,'Create fork',156,VER,44)+fl('M172 156H184',188,156)+R(208,134,84,44,AZ,'#1a3f80',6,3)+t(250,162,'Your copy',16.5),
()=>P.boton(50,10,'Code ▾',94,VER,34)+R(154,10,136,34,'#fff','#555',5,2.5)+mono(162,32,'https://…',16)+R(262,17,15,18,'none','#333',2,2.5)+R(267,13,15,18,'#fff','#333',2,2.5)+aqui(259,14,24,26,4)+csp(58,58)+paleta(8,112,284,['Git: Clone'],20),
()=>T(48,30,'File, Open Folder',20,C,'start',600)+P.carpeta(10,46,.62)+mono(68,72,'2283_2026_Rebuilt_Laguna',15.5,C)+L('M34 92V146H58',GRIS,5)+R(62,108,230,72,AMA,'#6d5205',8,3)+P.carpeta(72,120,.5,'','#fff')+mono(72,172,'SwerveWithPathPlanner',16.5)+P.bien(268,128)+T(68,94,'outer folder',17,'var(--red)','start',600),
()=>csp(58,6)+paleta(8,49,284,['WPILib: Change Desktop','Support Enabled Setting'],20)+P.boton(24,148,'&#89;es',84,BOT,31)+aqui(24,148,84,31)+P.boton(126,148,'N&#111;',62,'#8b9095',31)+R(218,148,62,31,VER,'#0a3a1a',16,2)+O(264,163.5,12,'#fff'),
()=>csp(58,6)+paleta(8,49,284,['WPILib: Simulate Robot','Code'],20)+R(8,146,284,38,'#fff','#6b6f73',6,3)+caja(20,155,'')+t(50,172,'Sim GUI',20,'#111','start')+P.boton(214,150,'OK',66,BOT,30),
()=>R(48,8,60,30,'#3a3d41','#8c8c8c',5,2)+t(78,29,'DS',18,AMA)+T(118,29,'› System Joysticks',17,C,'start',600)+vent(6,50,134,126,'System Joysticks',fila(7,14,120,'Keyboard 0',1,18,32)+L('M18 68H96M18 86H84','#c3c7cb',6))+vent(174,50,120,126,'Joysticks',t(12,28,'Joystick[0]',18,'#111','start')+R(8,38,104,38,'#e3edfd',AZ,6,3).replace('/>',' stroke-dasharray="8 6"/>')+t(60,63,'Keyboard 0',17,'#111'))+fl('M130 124C146 142 158 140 164 138',172,136,-12)+P.cursor(104,112,.85),
()=>R(48,8,244,30,'#3a3d41','#8c8c8c',5,2)+R(52,11,126,24,AMA,'none',3)+t(115,29,'NetworkTables',17,'#111')+t(198,29,'DS',17)+t(244,29,'Plot',17)+R(52,40,140,62,'#fff','#555',4,2.5)+fila(56,44,132,'SmartDashboard',1,15,26)+L('M64 88H140','#c3c7cb',6)+R(194,40,86,34,'#fff','#555',4,2.5)+fila(198,44,78,'Field',1,18,26)+vent(110,110,182,74,'Field','','#dfe9df').replace(/<\/g>$/,'')+L('M91 27V74','#fff',3)+R(3,29,88,43,'none','none')+`<g transform="translate(46 50)scale(.62)">${rob(0,0,1)}</g></g>`+fl('M238 78V92',238,96,90),
()=>vent(8,44,132,138,'Robot State',['Disabled','Autonomous','Teleoperated'].map((s,i)=>fila(7,8+33*i,118,s,i==2,17,29)).join(''))+P.cursor(122,156,.75)+[['W',196,14],['A',148,64],['S',196,64],['D',244,64]].map(([k,x,y])=>P.tecla(x,y,k,44,44,1)).join('')+L('M150 178C172 180 170 152 188 152',AZ,5,'stroke-dasharray="1 10"')+rob(222,152,.92)+fl('M254 152H266',270,152)],'n',1);

// el teclado mueve pero no gira
const accion=(x,y,s,ok)=>T(x,y,s,20,C,'start',600)+(ok?P.bien(x+92,y-7):P.mal(x+92,y-7));
FIG.pdgira=['-8 -8 464 286',()=>fondo(464,286)+T(96,24,'Keyboard',21,C,'middle',600)+[['W',74,44],['A',24,94],['S',74,94],['D',124,94]].map(([k,x,y])=>P.tecla(x,y,k,46,46,1)).join('')+accion(30,212,'Moves',1)+accion(30,254,'Turns',0)+L('M206 12V262','var(--line)',4)+T(332,24,'Xbox controller',21,C,'middle',600)+P.control(248,68,.7,{L:AMA,R:AZ})+O(262,212-7,9,AMA,'#6d5205',2)+accion(282,212,'Moves',1)+O(262,254-7,9,AZ,'#1a3f80',2)+accion(282,254,'Turns',1)];

// el cambio de una línea
const reloj=(x,y,v,c,s)=>{const a=Math.PI*(1-v/6),r=62;return L(`M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`,'var(--line)',14,'style="stroke-linecap:butt"')+L(`M${x-r} ${y}A${r} ${r} 0 0 1 ${(x+r*Math.cos(a)).toFixed(1)} ${(y-r*Math.sin(a)).toFixed(1)}`,c,14,'style="stroke-linecap:butt"')+L(`M${x} ${y}L${(x+40*Math.cos(a)).toFixed(1)} ${(y-40*Math.sin(a)).toFixed(1)}`,C,6)+O(x,y,8,C)+T(x,y+34,s,23,C,'middle',600)};
FIG.pdlinea=['-8 -8 464 356',()=>fondo(464,356)+P.ventana(0,0,448,182,'RobotContainer.java',R(3,12,442,76,'#5c1a16','none',2)+mono(12,33,'−',19,'#ffb3ab')+mono(32,33,'private double MaxSpeed =',17,'#fff')+mono(64,56,'TunerConstants',17,'#fff')+mono(64,79,'.kSpeedAt12Volts.in(MetersPerSecond);',15.5,'#fff')+R(3,100,442,38,'#155a2c','none',2)+mono(12,125,'+',19,'#9af0b5')+mono(32,125,'private double MaxSpeed = 1.0;',17,'#fff')+R(293,106,49,27,'none',AMA,5,3.5),'#141414')+reloj(84,282,5.51,'#cf2e22','5.51 m/s')+fl('M202 262H238',246,262)+reloj(364,282,1,'#39a35c','1.0 m/s')+T(224,222,'top speed',18,'var(--mut)')];
WIKI.pasos('pdotra',[
()=>vent(48,20,204,140,'Robot Simulation',rob(100,56,1.1),'#dfe9df')+R(212,22,36,24,'#b3261e','none',4)+L('M224 28l12 12m0-12l-12 12','#fff',4)+aqui(212,22,36,24,4)+P.cursor(234,40,1),
()=>P.tecla(50,60,'Ctrl',86,66)+T(158,104,'+',32,C,'middle',600)+P.tecla(180,60,'S',70,66,1),
()=>csp(58,26)+paleta(8,86,284,['WPILib: Simulate Robot','Code'],20)],'n',1);

// mandar el cambio
const ramaIc=(x,y,c)=>O(x,y,5,'none',c,3)+O(x,y+22,5,'none',c,3)+O(x+16,y+4,5,'none',c,3)+L(`M${x} ${y+5}V${y+17}M${x+16} ${y+9}Q${x+16} ${y+16} ${x} ${y+16}`,c,3);
WIKI.pasos('pdenvia',[
()=>R(48,10,244,36,'#fff','#444',5,3)+mono(57,34,'practice-your-username',17)+fl('M170 68V64',170,60,-90)+R(48,80,244,36,'#2b2d31','#8c8c8c',6,3)+R(53,85,234,26,AMA,'none',3)+t(62,104,'+ Create new branch',19,'#111','start')+fl('M60 136V132',60,128,-90)+`<path d="M2.5 148H297.5V180Q297.5 187 290 187H10Q2.5 187 2.5 180z" fill="#3a3d41"/>`+ramaIc(22,157,'#fff')+t(50,175,'main',21,'#fff','start')+L('M170 168H240','#777',5)+aqui(13,153,86,29,5)+P.cursor(98,160,.8),
()=>R(8,48,46,134,'#2b2d31','#8c8c8c',6,3)+P.archivo(20,58,.4).replace(/#fff/,'#9a9a9a')+ramaIc(23,110,'#fff')+aqui(15,102,32,40,5)+T(62,30,'Source Control',20,C,'start',600)+R(62,48,230,36,'#fff','#444',5,2.5)+mono(68,71,'RobotContainer.java',14.5)+R(246,51,40,30,AMA,'#6d5205',5,2.5)+t(266,75,'+',28,'#111')+R(62,90,230,32,'#fff','#c3c7cb',5,2.5)+mono(68,111,'build.gradle',14.5,'#777')+tache(268,106)+R(62,130,230,24,'#f7c9c4','none',3)+mono(68,147,'− kSpeedAt12Volts',15,'#7d150d')+R(62,158,230,24,'#c5ebd0','none',3)+mono(68,175,'+ 1.0',15,'#0a4a20')+P.cursor(278,68,.8),
()=>T(48,30,'Source Control',19,C,'start',600)+R(14,46,272,50,'#fff','#444',6,3)+t(26,77,'Slow mode for practice',21,'#111','start')+P.boton(14,116,'✓ Commit',272,BOT,46)+aqui(14,116,272,46)+P.cursor(236,142,1),
()=>P.boton(56,14,'Publish Branch',228,BOT,44)+aqui(56,14,228,44)+P.laptop(8,96,.56,O(40,46,12,AZ,'#fff',4)+O(112,46,12,AZ,'#fff',4)+L('M54 46H98',AZ,8))+fl('M126 132H158',164,132)+P.nube(184,88,.78)+T(238,176,'Your copy',18,'var(--blue)','middle',600),
()=>R(48,8,244,46,'#fff3bf','#b08a10',6,3)+P.boton(58,14,'Compare & pull request',224,VER,34).replace('Compare & pull','Compare &amp; pull').replace('font-size="20"','font-size="19"')+fl('M170 60V70',170,72,90)+R(8,92,232,34,VER,'#0005',6,2)+t(124,115,'Create pull request',19)+R(244,92,42,34,VER,'#0005',6,2)+`<path d="M257 105H273L265 115z" fill="#fff"/>`+aqui(244,92,42,34,5)+R(8,138,284,42,'#fff','#444',6,2.5)+fila(13,143,274,'Create draft pull request',1,20,32),
()=>P.rama('M8 172H292',VER)+[30,150,270].map(x=>P.commit(x,172,VER,9)).join('')+P.rama('M30 172Q46 172 56 140T96 116H170',AZ)+P.commit(110,116,AZ,10)+P.commit(170,116,AZ,10)+tache(204,116)+T(286,152,'main',18,'var(--grn)','end',600)+persona(248,42,.72,'#9aa0a5')+`<path d="M56 18H196Q206 18 206 28V38L218 46L206 52V66Q206 76 196 76H56Q46 76 46 66V28Q46 18 56 18z" fill="#fff" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+varios(126,43,'Closed, not merged',18,'#111','middle').replace(/, /,',</text><text x="126" y="65" font-size="18" fill="#111" text-anchor="middle" font-weight="600">')],'n',1);

// si algo no funciona: arriba lo que ves, abajo qué hacer
const corte=y=>L(`M10 ${y}H290`,'var(--line)',3);
WIKI.pasos('pdfallas',[
()=>R(8,8,284,60,'#2b2d31','#8c8c8c',8,3)+R(16,15,268,22,'#141414','#777',4,1.5)+t(24,32,'> WPILib',17,'#f4f4f4','start')+t(24,58,'No matching commands',17,'#ffb3ab','start')+corte(80)+icono(10,94,'#1b1b1d','2026').replace(/^/,'<g transform="translate(6 46)scale(.5)">')+'</g>'+T(66,118,'2026 WPILib VS Code',18.5,C,'start',600)+P.carpeta(12,146,.48)+mono(62,170,'SwerveWithPathPlanner',15.5,C)+P.bien(276,112).replace(/^/,'<g transform="translate(69 28)scale(.75)">')+'</g>'+`<g transform="translate(69 41)scale(.75)">${P.bien(276,166)}</g>`,
()=>rob(40,38,1)+T(80,50,'?',40,'var(--red)','middle',600)+fila(128,20,164,'Teleoperated',1,20,34)+corte(76)+fila(10,92,118,'Keyboard 0',1,18,32)+fl('M138 108H156',162,108)+fila(182,92,110,'Joystick[0]',0,18,32)+vent(10,136,152,48,'Robot Simulation')+P.cursor(124,158,.8)+T(176,167,'click',19,C,'start',600)+P.tecla(240,138,'W',42,40,1),
()=>P.term(8,8,284,['Joystick axis 0 on','port 1 not available'],18)+corte(88)+T(18,120,'0',23,C,'middle',600)+P.control(30,122,.36)+P.bien(150,122)+varios(150,158,'This is|normal',18,'var(--grn)','middle')+`<g opacity=".45">${P.control(204,122,.36)}</g>`+R(196,102,96,82,'none',GRIS,8,3).replace('/>',' stroke-dasharray="8 7"/>')+T(182,120,'1',23,C,'middle',600),
()=>P.term(8,8,284,["RobotContainer.java:40:","error: ';' expected",['BUILD FAILED','#ff8a80']],17)+R(223,18,24,23,'none',AMA,4,2.5)+corte(112)+R(8,124,284,34,'#fff','#444',5,2.5)+mono(16,147,'MaxSpeed = 1.0',18)+R(172,128,24,26,'#f7c9c4','#b3261e',4,3)+mono(178,147,';',20,'#b3261e')+T(150,180,'A ; is missing',18,C,'middle',600),
()=>P.term(8,8,284,['Please tell me','who you are.'],20)+corte(90)+O(32,124,19,'var(--hero)')+T(32,132,'4',24,'var(--heroink)','middle',600)+mono(64,120,'git config --global',17,C)+mono(64,144,'user.name',17,'var(--grn)')+mono(170,144,'user.email',17,'var(--grn)')+T(150,177,'Do step 4 of the install',18,C,'middle',600)],'',1);

// robot de verdad
WIKI.pasos('pdsi',[
()=>persona(76,78,1,AZ)+T(70,48,'You',26,C,'middle',600)+persona(142,70,1.15,'#9aa0a5')+T(166,40,'Mentor',28,C,'middle',600)+P.laptop(44,132,.42,L('M76 76V24M52 44L76 20L100 44',AMA,13))+fl('M142 158H164',170,158)+P.carro(186,136,.56),
()=>P.carro(28,56,1.22,1),
()=>persona(46,116,1.15,AZ)+`<path d="M62 8H286Q296 8 296 18V52Q296 62 286 62H92L72 86V62H62Q52 62 52 52V18Q52 8 62 8z" fill="#fff" stroke="#333" stroke-width="4" stroke-linejoin="round"/>`+t(174,45,'Enabling!',28,'#111')+persona(262,96,1.05,'#9aa0a5')+R(86,120,126,52,'#b3261e','#fff',7,3)+t(146,155,'Disable',29)+L('M240 140L206 150','#333',16)+L('M240 140L206 150','#9aa0a5',11)],'si');
WIKI.pasos('pdno',[
()=>R(14,48,272,126,'#141414','#8c8c8c',8,3)+[['password',62,'#f4f4f4'],['email',118,'#f4f4f4']].map(([n,y,c])=>mono(26,y+30,n,26,c)+R(164,y,110,42,'none','#ff8a80',5,4)+[0,1,2,3].map(i=>O(183+24*i,y+21,7,'#ff8a80')).join('')).join(''),
()=>P.rama('M20 128H280',VER)+[60,150].map(x=>P.commit(x,128,VER,15)).join('')+P.commit(236,128,ROJO,19)+L('M227 119l18 18m0-18l-18 18','#fff',5)+fl('M236 66V92',236,98,90,'#cf2e22')+T(60,178,'main',30,'var(--grn)','middle',600)+persona(236,22,.62,AZ),
()=>P.laptop(12,46,.72,t(76,68,'?',64,'#ff8a80'))+T(86,174,'Not tried',28,'var(--red)','middle',600)+fl('M164 100H176',182,100,0,'#cf2e22')+P.carro(200,86,.47)+P.mal(172,58)],'no');
WIKI.pinta();
}
