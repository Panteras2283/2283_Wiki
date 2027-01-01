// Dibujos de la página Comandos útiles. Cada tarjeta lleva arriba una tira con lo que hace el comando.
// Los de Git se comprobaron corriendo los comandos en un repositorio de práctica y viendo git log --graph.
// Azul es tu rama, verde es main, gris es de otra persona y el aro amarillo es lo que acaba de aparecer.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,G,fl,ROJO,GRIS,AZ}=P,AMA='#f0c63c',VER='#1b7a3c',MAL='#b3261e',OTRO='#7b8085',MEDIO='#e0b13c';
Object.assign(ES,{"Only on your laptop":"Solo en tu laptop","yours":"lo tuyo","from main":"lo de main","only the right one":"solo lo correcto","Someone else":"Otra persona","You":"Tú","half-done":"a medias","In a conflict":"Si hay conflicto","your branch":"tu rama","your changes":"tus cambios","The opposite of 2":"Lo contrario de 2","Before the mistake":"Antes del error","Lost|forever":"Se pierde|para siempre","last commit":"último commit",
"Mentor":"Mentor","Everyone away":"Todos lejos","On blocks":"Sobre bloques","Do not cut the power":"No quites la energía","VS Code already does this":"VS Code ya lo hace así","only looks":"solo busca","automatic":"automático","restarts":"se reinicia",
"Through the radio":"Por el radio","Its own Wi-Fi":"Su propio Wi-Fi","Windows":"Windows","Mac or Linux":"Mac o Linux","The radio is":"El radio es",
"Does the radio|answer?":"¿Responde|el radio?","Does the robot|answer?":"¿Responde|el robot?","Is the code|running?":"¿Corre el|código?","yes":"sí","no":"no","Try it with USB.|If it connects, the|problem is the radio":"Prueba con USB.|Si conecta, el|problema es el radio","Check the network|cable between them":"Revisa el cable de|red entre los dos","Most likely, the|code did not start":"Lo más probable: el|código no arrancó","All good":"Todo bien","stop":"detener",
"In the browser":"En el navegador","In VS Code":"En VS Code","Keep the|password":"No cambies|la contraseña","free":"libre","used":"usado","your folder":"tu carpeta","It is normal":"Es normal","If not, mentor":"Si no, mentor",
"Connect to the robot":"Conectarme al robot","Connect to the simulator":"Conectarme al simulador","Download robot logs":"Descargar logs del robot","Open a log":"Abrir un log","Go to where it was enabled":"Ir a donde estuvo habilitado","Export to CSV":"Exportar a CSV","Windows and Linux":"Windows y Linux",
"With a USB drive":"Con memoria USB","Without it":"Sin memoria","there is a log":"hay log","no log":"no hay log","what happened":"lo que pasó","your code today":"tu código de hoy","Not in your|commit":"No va en tu|commit",
"Paste the address of your year":"Pega la dirección de tu año","Do not|update it":"No la|actualices","no version yet":"sin versión todavía",
"spins the motor":"gira el motor","Hands away":"Manos lejos","languages":"idiomas","repeated ID":"ID repetido",
"Simulate":"Simular","Find the robot":"Buscar al robot","Name on the network":"Nombre en la red","SSH user":"Usuario de SSH","The NI one":"La de NI","Enable, all three together":"Habilitar, las tres juntas","Disable":"Deshabilitar","Emergency stop":"Paro de emergencia","Clear the stop":"Quitar el paro","AdvantageKit logs":"Logs de AdvantageKit","Space":"Espacio","only if enabled":"solo si está habilitado","Reboot the roboRIO":"Reiniciar el roboRIO","1 second":"1 segundo",
"In an official match":"En un partido oficial","These keys do not work":"Estas teclas no funcionan","Press the red button":"Presiona el botón rojo","at your station":"de tu estación",
"Wrong Java version":"Otra versión de Java","same year":"mismo año","their commits":"sus commits","new files":"archivos nuevos","practice repositories":"repositorios de práctica",
"the name of your branch":"el nombre de tu rama","your own file":"el tuyo","PATH/FILE.java":"RUTA/ARCHIVO.java","Red: read the notice first":"Rojo: lee el aviso primero","code running":"código corriendo","did not start":"no arrancó"});
const mono=(x,y,s,z,f='#111',a='start',w=600)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" font-weight="${w}" xml:space="preserve">${tr(s)}</text>`,
varios=(x,y,s,z,f=C,a='start',w=600,h=z*1.2)=>tr(s).split('|').map((l,i)=>`<text x="${x}" y="${y+i*h}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="${w}">${l}</text>`).join(''),
aqui=(x,y,w,h,r=7)=>R(x-4,y-4,w+8,h+8,'none','#6d5205',r+3,7)+R(x-4,y-4,w+8,h+8,'none',AMA,r+3,4.5),
persona=(x,y,s=1,c='#8c8c8c')=>G(x,y,s,O(0,0,15,c,'#333',3)+`<path d="M-26 58V44Q-26 20 0 20T26 44V58z" fill="${c}" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`),
tache=(x,y,r=8)=>L(`M${x-r} ${y-r}l${2*r} ${2*r}m0-${2*r}l-${2*r} ${2*r}`,'#cf2e22',5),
bien=(x,y,s=.8)=>G(x,y,s,P.bien(0,0)),mal=(x,y,s=.8)=>G(x,y,s,P.mal(0,0)),
// commit normal, commit nuevo con aro, commit que ya no está
cm=(x,y,c=AZ,r=9)=>P.commit(x,y,c,r),nv=(x,y,c=AZ,n='',r=9)=>O(x,y,r+6,AMA,'#6d5205',2)+O(x,y,r,c,'#fff',2.5)+(n?t(x,y+5.5,n,16):''),
va=(x,y,r=9,c=AZ)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--bg)" stroke="${c}" stroke-width="3" stroke-dasharray="4 4"/>`,
bum=(x,y)=>O(x,y,13,MAL,'#fff',3)+t(x,y+7,'!',20),
nb=(x,y,s=.56,n='GitHub',z=16)=>P.nube(x,y,s,'')+(n?T(x+70*s,y+63*s,n,z,C,'middle',600):''),
rn=(d,c=AZ,w=6,e='')=>L(d,c,w,e),PUN='stroke-dasharray="2 10"',
luego=(y=62,x=140)=>fl(`M${x} ${y}H${x+12}`,x+17,y),
// cajón de stash: la hoja asoma por atrás del frente
cajon=(x,y,hoja=1)=>R(x+6,y-10,78,20,'#4a2f14','none',3)+(hoja?P.archivo(x+22,y-42,.8).replace(/#fff/,'#fff3bf'):'')+R(x,y,90,42,'#8a5a2b','#4a2f14',5,3)+R(x+14,y+8,62,22,'#fff','#4a2f14',3,2)+mono(x+45,y+24,'stash',15,'#111','middle')+R(x+33,y+33,24,5,'#e0b13c','#4a2f14',2,1),
// dos ramas que salen del mismo commit; x es el inicio
base=(x,o={})=>rn(`M${x} 94H${x+(o.l||118)}`,VER)+rn(`M${x+14} 94Q${x+28} 94 ${x+34} 72T${x+56} 50H${x+(o.b||62)}`)+cm(x+14,94,VER)+cm(x+(o.c||94),94,VER)+cm(x+62,50),
nogh=(x,y)=>P.nube(x,y,.32,'')+tache(x+22,y+17,7),
basura=(x,y,s=1)=>G(x,y,s,`<path d="M4 24H50L46 66H8z" fill="#8b9095" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+L('M0 24H54M20 17H34','#333',4.5)+L('M18 34V56M27 34V56M36 34V56','#55575a',3.5)+L('M10 9H40M16 2H46','#cf2e22',4.5)),
rama=(x,y,a='middle')=>T(x,y,'my-change',15.5,'var(--blue)',a,600),main=(x,y,a='middle',n='main')=>T(x,y,n,15.5,'var(--grn)',a,600);

// Tu cambio, de principio a fin
WIKI.pasos('cmddia',[
()=>nb(20,2,.6)+rn('M10 98H176',VER)+cm(30,98,VER)+cm(90,98,VER)+fl('M108 40Q150 44 153 66',154,68,86)+rn('M154 98Q178 98 186 72T218 46H252')+nv(154,98,VER)+va(258,46)+rama(248,25)+main(196,104,'start'),
()=>mono(8,17,'git status',15,C)+P.term(6,24,166,['modified:',[' Shooter.java',AMA],'Untracked files:',[' Feeder.java','#7fd89a']],14.5)+mono(184,17,'git diff',15,C)+P.term(182,24,112,[['- 3500','#ff8a80'],['+ 3000','#7fd89a']],19,99),
()=>P.archivo(8,12,.7)+P.archivo(26,34,.7)+fl('M74 54H84',88,54)+P.laptop(106,6,.56,rn('M16 46H132',AZ,9)+cm(28,46,AZ,15)+nv(110,46,AZ,'',15))+T(162,108,'Only on your laptop',17,C,'middle',600)+nb(222,14,.52,'',1)+tache(258,42,10),
()=>P.laptop(4,24,.52,rn('M20 46H132',AZ,9)+cm(32,46,AZ,15)+cm(116,46,AZ,15))+fl('M110 56H116',120,56)+P.nube(134,8,.66,'')+rn('M152 42H206',AZ,5)+cm(156,42,AZ,8)+cm(202,42,AZ,8)+T(180,86,'GitHub',16,C,'middle',600)+R(234,24,60,32,'#6b6f73','#333',16,2)+t(264,46,'Draft',17)+T(257,86,'pull request',15,C,'middle',600)],'',1,124);

// Git: cuando algo sale mal
WIKI.pasos('cmdgit',[
()=>base(6)+rama(66,28)+main(88,119,'middle','origin/main')+luego()+rn('M172 94H264',VER)+rn('M186 94Q198 94 203 72T222 50H272')+rn('M240 94Q256 94 260 74T270 54',VER)+cm(186,94,VER)+cm(226,50)+cm(240,94,VER)+nv(272,50)+rama(246,25)+main(246,119,'middle','origin/main'),
()=>rn('M100 94Q112 94 116 74T118 56',VER,5,PUN)+rn('M68 50H112',AZ,5,PUN)+base(6,{l:106})+bum(118,50)+rama(66,26)+luego(62,144)+base(174,{l:112})+rama(234,28)+main(248,119,'middle','origin/main')+bien(270,50),
()=>R(4,3,138,118,'#fff','#444',5,3)+mono(12,20,'&lt;&lt;&lt;&lt;&lt;&lt;&lt;',15,'#777')+R(8,27,130,22,'#cfe0fb','none',2)+t(14,44,'yours',17,'#0d3a86','start')+mono(12,66,'=======',15,'#777')+R(8,73,130,22,'#c5ebd0','none',2)+t(14,90,'from main',17,'#0a4a20','start')+mono(12,113,'&gt;&gt;&gt;&gt;&gt;&gt;&gt;',15,'#777')+fl('M150 46H156',161,46)+R(182,8,112,58,'#fff','#444',5,3)+L('M192 22H262M192 54H246','#c3c7cb',5)+R(186,29,104,17,'#c5ebd0','none',2)+L('M192 38H278','#0a4a20',5)+bien(286,14,.7)+T(236,88,'only the right one',14.5,C,'middle',600)+P.term(196,96,86,[['build ✓','#7fd89a']],15,26).replace(/y="[\d.]+" font-size/,'y="114" font-size'),
()=>rn('M8 62H24')+rn('M22 62Q36 62 42 48T62 36H76',OTRO)+rn('M22 62Q36 62 42 78T62 90H76')+cm(22,62)+cm(76,36,OTRO)+cm(76,90)+T(8,18,'Someone else',15.5,'var(--mut)','start',600)+T(76,117,'You',16,'var(--blue)','middle',600)+P.nube(94,18,.3,'')+fl('M94 90H106',106,90,0,'#cf2e22')+mal(116,64,.72)+luego(62,140)+rn('M184 62Q194 62 198 48T214 36H218Q234 36 240 50T254 62',OTRO)+rn('M184 62Q194 62 198 78T214 90H218Q234 90 240 76T254 62')+cm(184,62)+cm(217,36,OTRO)+cm(217,90)+nv(254,62)+P.nube(256,8,.28,'')+bien(276,38,.6),
()=>P.archivo(14,8,.8).replace(/#fff/,'#fff3bf')+T(39,88,'half-done',15.5,C,'middle',600)+cajon(86,76,0)+fl('M66 30Q112 22 126 44',129,49,68)+rn('M200 80H290',VER)+cm(216,80,VER)+cm(262,80,VER,11)+main(262,112)+`<path d="M262 62L250 44H274z" fill="${AMA}" stroke="#6d5205" stroke-width="2" stroke-linejoin="round"/>`,
()=>cajon(4,76,0)+fl('M44 58Q56 28 92 34',98,36,14)+rn('M100 88H150')+cm(110,88)+cm(142,88)+P.archivo(120,12,.76).replace(/#fff/,'#fff3bf')+rama(136,114)+T(236,16,'In a conflict',15,C,'middle',600)+R(180,24,114,96,'#fff','#444',5,3)+R(184,31,106,24,'#cfe0fb','none',2)+t(190,49,'your branch',16.5,'#0d3a86','start')+mono(190,76,'=======',15,'#777')+R(184,86,106,26,AMA,'none',2)+t(190,105,'half-done',17,'#111','start'),
()=>rn('M6 94H122',VER)+cm(22,94,VER)+cm(66,94)+cm(106,94)+main(106,119)+tache(86,64,9)+nogh(8,6)+luego(62,144)+rn('M172 94H262',VER)+rn('M186 94Q198 94 203 72T220 50H272')+cm(186,94,VER)+cm(248,94,VER)+cm(228,50)+cm(272,50)+rama(246,28)+main(270,119),
()=>rn('M6 46H106')+cm(24,46)+cm(100,46)+rama(62,24)+nogh(8,74)+luego(46,138)+rn('M176 46H192')+rn('M196 46H240',AZ,5,PUN)+cm(192,46)+va(250,46)+fl('M250 62V68',250,70,90)+R(176,84,118,30,'#cfe0fb','#1a3f80',5,2.5)+t(235,104,'your changes',17,'#0d3a86')+bien(290,82,.62),
()=>T(140,20,'The opposite of 2',17,C,'middle',600)+rn('M10 82H216')+[28,86,144].map((x,i)=>O(x,82,15,i==1?MAL:AZ,'#fff',3)+t(x,88,i+1,17)).join('')+nv(210,82,AZ,'−2',16)+L('M204 56C190 32 106 30 90 50',MAL,5,'stroke-dasharray="1 9"')+`<path d="M79 48L99 52L85 66z" fill="${MAL}" stroke="${MAL}" stroke-width="2" stroke-linejoin="round"/>`+P.nube(238,54,.42,'')+bien(267,76,.7),
()=>mono(8,17,'git reflog',15,C)+P.term(6,24,162,['4588085 reset',['c3454dc commit',AMA]],15.5)+T(10,112,'Before the mistake',15.5,C,'start',600)+fl('M150 106Q158 104 158 92',158,86,-90)+rn('M184 88H204')+rn('M204 88Q218 88 224 68T248 50',AZ,6)+cm(204,88)+nv(256,50)+T(256,26,'rescue',17,C,'middle',600)+rama(222,116),
()=>P.nube(4,4,.66,'')+T(50,44,'PR 2',19,C,'middle',600)+fl('M102 36H122',126,36)+rn('M12 96H290',VER)+rn('M112 96Q130 96 136 74T160 54H238',OTRO)+cm(40,96,VER)+cm(112,96,VER)+cm(180,54,OTRO)+nv(238,54,OTRO)+T(210,30,'pr-2',18,C,'middle',600)+main(272,118),
()=>P.carro(4,28,.42)+rn('M100 86H290',VER)+cm(114,86,VER)+nv(166,86,VER)+cm(222,86,VER)+cm(272,86,VER)+L('M166 68V14',C,4)+`<path d="M167 12H280L270 26L280 40H167z" fill="${AMA}" stroke="#6d5205" stroke-width="2.5" stroke-linejoin="round"/>`+mono(172,31,'leon-day-1',14.5)+fl('M92 60Q120 56 138 70',143,75,42),
()=>P.archivo(10,12,1).replace(/<path d="M10 30[^>]*>/,'')+L('M20 42H52M20 54H46','#cf2e22',5)+L('M20 30H44','#9a9a9a',4)+fl('M78 50H92',96,50)+P.archivo(118,12,1)+bien(174,16,.62)+T(146,110,'last commit',15,C,'middle',600)+basura(222,10)+varios(248,97,'Lost|forever',15,'var(--red)','middle',600,17)],'',1,124);
// Compila y simula
const wifi=(x,y,s=1,no=0)=>G(x,y,s,L('M4 18Q24 0 44 18M11 26Q24 14 37 26M18 34Q24 29 30 34',no?GRIS:C,5)+O(24,41,3.5,no?GRIS:C)+(no?L('M6 44L42 4','#cf2e22',6):'')),
chip=(x,y,k,s=1)=>k?P.sc(x,y,s*.75):P.rio(x,y,s*.7),
simu=(b='')=>R(0,0,152,92,'#dfe9df','none',3)+R(8,8,136,76,'none','#6b8f6b',2,3)+L('M76 8V84','#6b8f6b',3)+`<g transform="translate(48 50)rotate(-14)">${R(-22,-18,44,36,ROJO,'#7d150d',5,3)}${t(0,6,'2283',15)}</g>`+L('M80 44Q104 30 124 50',AZ,5,'stroke-dasharray="1 9"')+b,
lupa=k=>P.laptop(4,20,.5,`<circle cx="66" cy="40" r="24" fill="none" stroke="${AMA}" stroke-width="10"/>`+L('M84 58L106 80',AMA,13))+L('M112 52H142',AZ,5,PUN)+(k?P.sc(152,22,.68):P.rio(166,8,.56))+bien(k?290:262,20,.62)+T(150,106,'only looks',16,C,'middle',600),
cma=(x,y,s,z=16,f=C,a='start')=>mono(x,y,s,z,f,a),
casco=(x,y,on=1)=>R(x,y,22,22,on?'#2f6fd6':'#fff','#333',4,2)+(on?L(`M${x+5} ${y+11}l5 5l8-10`,'#fff',3.5):''),
csp=(x,y,w=42,h=32)=>P.tecla(x,y,'Ctrl',w,h)+P.tecla(x+w+14,y,'Shift',w+8,h)+P.tecla(x+2*w+36,y,'P',h+2,h,1)+[x+w+7,x+2*w+29].map(X=>T(X,y+h/2+6,'+',16,C,'middle',600)).join(''),
paleta=(x,y,w,s,z=16)=>R(x,y,w,30,'#2b2d31','#8c8c8c',6,3)+R(x+5,y+5,w-10,20,AMA,'none',3)+t(x+11,y+20.5,s,z,'#111','start');
const proy=(n,c)=>P.carpeta(8,18,.86,n)+T(c.length>8?50:44,96,c,17,C,'middle',600)+fl('M90 48H98',102,48)+P.laptop(118,6,.66,simu())+`<g opacity=".5">${P.carro(256,34,.2)}</g>`+tache(276,36,13),
pil=(x,y,s,c,w=136)=>R(x,y,w,28,c,'#0006',6,2)+t(x+w/2,y+19.5,s,15);
WIKI.pasos('cmdcompila',[
()=>P.archivo(10,22,.86,'java')+fl('M70 56H78',82,56)+P.laptop(100,32,.4,L('M50 52H102','#8c8c8c',14))+L('M184 56H222',C,5)+fl('M222 56V46',222,42,-90,VER)+fl('M222 56V66',222,70,90,'#cf2e22')+pil(142,4,'BUILD SUCCESSFUL',VER,154)+pil(142,80,'BUILD FAILED',MAL,154),
()=>proy('2026','roboRIO'),
()=>proy('2027','Systemcore'),
()=>P.term(6,30,82,[['FAILED','#ff8a80']],15.5,50)+fl('M92 55H100',104,55)+P.term(120,6,174,[['* What went wrong:','#ff8a80'],['* Exception is:',AMA],'    at …','    at …'],14.5,100),
()=>P.carpeta(10,18,.86,'src')+bien(80,18,.62)+P.carpeta(116,18,.86,'build')+fl('M196 48H208',212,48)+basura(236,14)+mono(263,104,'clean',16,C,'middle'),
()=>wifi(14,6,.8)+cma(33,66,'build',16,C,'middle')+bien(33,88,.62)+fl('M66 40H74',78,40)+wifi(118,6,.8,1)+cma(137,66,'build',16,C,'middle')+cma(137,88,'--offline',15.5,C,'middle')+fl('M178 40H186',190,40)+P.laptop(212,10,.4,L('M30 46l28 28l62-56','#39c463',17))+varios(252,84,'BUILD|SUCCESSFUL',15,'var(--grn)','middle',600,17),
()=>csp(8,6,42,30)+paleta(8,43,222,'WPILib: Simulate Robot Code',15)+R(8,77,222,28,'#fff','#444',4,2.5)+casco(16,80)+t(48,97,'Sim GUI',17,'#111','start')+aqui(16,80,22,22,4)+P.laptop(238,44,.29,simu())],'',1,112);

// Sube el código: la escena completa y una tira por comando
FIG.cmddeploy=['-8 -8 464 336',()=>fondo(464,336)+
T(46,26,'Mentor',18,C,'middle',600)+persona(46,56,1.1,'#9aa0a5')+persona(104,64,.96,AZ)+
R(8,134,150,34,'#26282b','#8c8c8c',7,3)+t(83,157,'Disabled',20,'#ff8a80')+aqui(8,134,150,34)+
P.laptop(32,184,.52,L('M76 78V22M50 44L76 18L102 44',AMA,13))+fl('M146 224H190',198,224)+mono(178,206,'deploy',16,C,'middle')+
P.carro(220,136,1.06,1)+T(326,252,'On blocks',18,C,'middle',600)+
persona(256,48,.72,OTRO)+persona(302,48,.72,OTRO)+fl('M334 66H386',396,66)+T(330,24,'Everyone away',18,C,'middle',600)+
R(0,268,448,52,'var(--bg)','var(--line)',10,2)+P.mk(18,277,.22)+T(76,301,'Do not cut the power',18.5,C,'start',600)+G(400,294,1,P.mal(0,0))];
WIKI.pasos('cmdsube',[
()=>P.laptop(4,14,.46,L('M76 78V22M50 44L76 18L102 44',AMA,13))+fl('M102 44H118',124,44)+P.carro(146,22,.6)+R(206,82,88,24,'#26282b','#8c8c8c',5,2)+t(250,100,'restarts',15)+P.tecla(18,82,'Shift',48,24)+T(76,100,'+',16,C,'middle',600)+P.tecla(86,82,'F5',36,24,1),
()=>wifi(6,4,.7,1)+P.laptop(46,14,.46,L('M76 78V22M50 44L76 18L102 44',AMA,13))+fl('M144 44H160',166,44)+P.carro(186,22,.54)+T(150,104,'VS Code already does this',16,C,'middle',600),
()=>P.carpeta(8,16,.98,'6328')+tache(84,20,9)+fl('M100 50H114',118,50)+R(138,22,54,54,AMA,'#6d5205',6,3)+t(165,56,'2283',20,'#111')+fl('M198 50H206',210,50)+P.carro(228,34,.34)+bien(262,82,.7),
()=>lupa(0),()=>lupa(1),
()=>mono(8,20,'event-leon',17,'var(--blue)')+rn('M8 52H92')+cm(26,52)+nv(76,52)+T(70,90,'automatic',16,C,'middle',600)+fl('M104 52H116',120,52)+P.carro(138,28,.42)+L('M232 10V100','var(--line)',3)+P.nube(240,20,.4,'')+tache(268,40,8)+mono(267,82,'push',16,C,'middle')],'',1,112);

// ¿La laptop ve al robot? Las direcciones de cada camino, un panel por controlador
const via=(y,ic,n,d,e='')=>L(`M92 ${y}H342`,AZ,5,e)+ic+T(142,y-9,n,16.5,C,'start',600)+d.map(([a,b],i)=>(b?T(142,y+22+22*i,b,14.5,'var(--mut)','start',500):'')+mono(b?334:142,y+22+22*i,a,b?17.5:18.5,C,b?'end':'start')).join(''),
red=(k,X=0,Y=0)=>G(X,Y,1,R(0,0,448,k?276:190,'var(--bg)','var(--line)',12,2.5)+T(14,27,k?'Systemcore, 2027':'roboRIO, 2026',18.5,C,'start',600)+mono(436,27,k?'robot.local':'roboRIO-2283-FRC.local',k?18.5:16.5,'var(--blue)','end')+L('M12 40H436','var(--line)',2.5)+P.laptop(8,k?126:100,.42)+(k?P.sc(350,130,.48):P.rio(354,92,.58))+
 L(k?'M92 80V228':'M92 80V148',AZ,5)+L(k?'M342 80V228':'M342 80V148',AZ,5)+via(80,P.vh(104,58,.36),'Through the radio',[['10.22.83.2']])+
 (k?via(146,R(104,132,26,26,'#c7c7c7','#444',3,2)+t(117,150,'USB',11,'#111'),'USB',[['172.26.0.1','Windows'],['172.27.0.1','Mac or Linux']])+via(228,R(100,212,34,32,'var(--bg)')+wifi(103,214,.6),'Its own Wi-Fi',[['172.30.0.1']],'stroke-dasharray="3 10"'):via(148,R(104,134,26,26,'#c7c7c7','#444',3,2)+t(117,152,'USB',11,'#111'),'USB',[['172.22.11.2']]))),
elradio=(x,y)=>P.vh(x,y,.36)+T(x+42,y+27,'The radio is',18,C,'start',600)+mono(x+148,y+27,'10.22.83.1',18.5,C);
FIG.cmdconecta=['-8 -8 464 542',()=>fondo(464,542)+red(0)+red(1,0,200)+elradio(70,482)];
WIKI.forma('cmdconecta',{lap:['-8 -8 926 292',()=>fondo(926,292)+red(0,0,0)+red(1,462,0)+elradio(90,216)]});

// tres preguntas en orden para saber dónde se corta
const preg=(x,y,n,ic,q,h)=>R(x,y,220,84,'var(--bg)',C,12,3.5)+ic+O(x+4,y+4,15,'var(--hero)')+T(x+4,y+10.5,n,18,'var(--heroink)','middle',600)+varios(x+(h?88:86),y+37,q,18,C,'start',600,22),
resp=(x,y,s)=>R(x,y,186,84,'var(--bg)','var(--red)',12,3.5)+varios(x+93,y+(tr(s).split('|').length>2?27:38),s,16.5,C,'middle',600,20.5),
code=(x,y,c='#39c463')=>R(x,y,54,40,'#141414','#8c8c8c',6,3)+L(`M${x+19} ${y+12}l-8 8l8 8M${x+35} ${y+12}l8 8l-8 8`,c,4.5),
flujo=(pos,ans,fin,h)=>[['Does the radio|answer?',(x,y)=>P.vh(x+28,y+16,.48),'Try it with USB.|If it connects, the|problem is the radio'],['Does the robot|answer?',(x,y)=>P.carro(x+14,y+26,.34),'Check the network|cable between them'],['Is the code|running?',(x,y)=>code(x+22,y+22),'Most likely, the|code did not start']].map(([q,ic,a],i)=>{const[x,y]=pos(i),[u,v]=ans(i);
 return preg(x,y,i+1,ic(x,y),q,h)+resp(u,v,a)+(h?fl(`M${x+220} ${y+42}H${x+262}`,x+268,y+42,0,VER)+T(x+248,y+28,'yes',18,'var(--grn)','middle',600)+fl(`M${x+110} ${y+84}V${v-20}`,x+110,v-16,90,'#cf2e22')+T(x+126,y+108,'no',18,'var(--red)','start',600):fl(`M${x+110} ${y+84}V${y+110}`,x+110,y+114,90,VER)+T(x+128,y+108,'yes',18,'var(--grn)','start',600)+fl(`M${x+220} ${y+42}H${u-20}`,u-16,y+42,0,'#cf2e22')+T(x+237,y+28,'no',18,'var(--red)','middle',600))}).join('')+P.bien(fin[0],fin[1])+T(fin[0]+26,fin[1]+7,'All good',20,'var(--grn)','start',600);
FIG.cmdflujo=['-8 -8 464 454',()=>fondo(464,454)+flujo(i=>[10,8+130*i],i=>[262,8+130*i],[72,420])];
WIKI.forma('cmdflujo',{lap:['-8 -8 1032 240',()=>fondo(1032,240)+flujo(i=>[10+286*i,10],i=>[27+286*i,138],[888,52],1)]});

WIKI.pasos('cmdve',[
()=>P.laptop(4,18,.5)+mono(26,48,'ping',18,'#fff')+fl('M116 34H152',158,34)+fl('M164 62H128',122,62,180,VER)+P.carro(180,18,.56)+bien(236,86,.72)+P.tecla(6,86,'Ctrl',38,22)+P.tecla(54,86,'C',26,22,1)+T(90,103,'stop',15,C,'start',600),
()=>P.laptop(4,30,.44)+fl('M98 54H112',118,54,0,VER)+P.vh(138,24,.62)+bien(190,26,.6)+L('M192 60H214M226 60H234','#cf2e22',6)+T(220,48,'?',24,'var(--red)','middle',600)+P.rio(238,20,.38)+mono(164,109,'10.22.83.1',15,C,'middle'),
()=>P.laptop(4,22,.5)+fl('M112 52H122',126,52)+R(148,30,146,44,'#fff','#444',6,3)+R(153,35,95,34,'#c5ebd0','none',3)+mono(157,59,'10.22.83',18.5,'#0a4a20')+mono(248,59,'.__',18.5)+T(220,97,'Through the radio',15.5,C,'middle',600),
()=>[0,1].map(i=>G(i*150,0,1,code(12,14,i?'#6b6f73':'#39c463')+(i?L('M20 48L58 20','#cf2e22',5):'')+L('M72 34H88',i?'#cf2e22':VER,5,i?PUN:'')+R(92,16,46,36,i?'#7d150d':VER,'#0006',5,2.5)+t(115,40,'5810',16)+(i?P.mal:P.bien)(75,78).replace(/^/,'<g transform="translate(15 16)scale(.8)">')+'</g>'+T(75,104,i?'did not start':'code running',15,i?'var(--red)':'var(--grn)','middle',600))).join('')+L('M150 10V102','var(--line)',3)],'',1,112);

// Entra al controlador
const term1=(x,y,w,s,c='#f4f4f4',z=16)=>R(x,y,w,30,'#141414','#8c8c8c',6,2.5)+mono(x+w/2,y+20.5,s,z,c,'middle'),
candado=(x,y,s=1)=>G(x,y,s,L('M8 20V12Q8 0 20 0T32 12V20',C,5)+R(0,18,40,30,AMA,'#6d5205',5,3)+O(20,32,4,'#111')),
menu=(x,y,w,s,on=1,z=17)=>R(x,y,w,30,on?AMA:'#fff',on?'#6d5205':'#c3c7cb',5,2.5)+t(x+12,y+21,s,z,'#111','start');
FIG.cmdlog=['-8 -8 464 336',()=>fondo(464,336)+T(4,20,'In the browser',19,C,'start',600)+mono(444,20,'2027',18,C,'end')+P.ventana(0,30,448,150,'http://robot.local',R(3,3,130,117,'#ececec')+menu(12,14,112,'System')+fl('M128 29H152',160,29)+menu(174,14,258,'Robot Program Log')+R(174,54,258,56,'#141414','#8c8c8c',4,2)+L('M188 70H380','#8c8c8c',5)+mono(188,98,'ERROR …',17,'#ff8a80'))+
T(4,214,'In VS Code',19,C,'start',600)+mono(444,214,'2026',18,C,'end')+R(0,224,448,96,'var(--bg)','var(--line)',10,2.5)+csp(14,238,48,36)+paleta(14,284,236,'WPILib: Start RioLog',17.5)+fl('M262 272H286',294,272)+R(312,236,124,72,'#141414','#8c8c8c',5,2.5)+L('M324 256H416','#8c8c8c',5)+mono(324,290,'ERROR …',17,'#ff8a80')];
WIKI.pasos('cmdentra',[
()=>P.laptop(4,20,.45,mono(12,58,'ssh …',34,'#fff'))+fl('M98 36H120',126,36)+fl('M130 62H108',102,62,180)+mono(118,86,'exit',15,C,'middle')+P.rio(144,22,.38)+L('M208 8V104','var(--line)',3)+candado(236,8,.8)+mal(268,44,.62)+varios(252,76,'Keep the|password',15,C,'middle',600,18),
()=>P.sc(8,20,.52)+fl('M114 46H124',130,46)+R(150,20,142,38,'var(--soft)',C,6,3)+R(152,22,92,34,'#3f7fe0','none',4)+T(196,82,'used',16,'var(--blue)','middle',600)+T(268,82,'free',16,'var(--grn)','middle',600)+R(246,22,44,34,VER,'none',4),
()=>P.rio(6,12,.44)+P.memoria(66,60,.6)+fl('M116 44H150',156,44)+mono(134,30,'/u/logs',15,C,'middle')+P.laptop(182,10,.55,P.carpeta(36,14,.9,'logs'))+T(236,102,'your folder',16,C,'middle',600),
()=>P.sc(6,8,.44)+P.sc(24,42,.44)+T(64,106,'It is normal',15.5,'var(--grn)','middle',600)+P.bien(118,28)+L('M146 8V104','var(--line)',3)+T(184,60,'?',46,'var(--red)','middle',600)+persona(244,30,.86,'#9aa0a5')+T(222,106,'If not, mentor',15.5,C,'middle',600)],'',1,112);

// AdvantageScope: qué quiero y qué teclas
const mas=(x,y)=>T(x,y,'+',18,C,'middle',600);
FIG.cmdteclas=['-8 -8 464 412',()=>fondo(464,412)+P.tecla(4,2,'Ctrl',56,34)+T(70,26,'Windows and Linux',18,C,'start',600)+P.tecla(268,2,'Cmd',56,34)+T(334,26,'Mac',18,C,'start',600)+
[['Connect to the robot','K',0,(x,y)=>P.carro(x-2,y+12,.21)],['Connect to the simulator','K',1,(x,y)=>P.laptop(x-2,y+8,.22,simu())],['Download robot logs','D',0,(x,y)=>P.archivo(x+8,y+4,.42)+fl(`M${x+20} ${y+20}V${y+30}`,x+20,y+32,90)],['Open a log','O',0,(x,y)=>P.carpeta(x+2,y+8,.42)],['Go to where it was enabled','\\',0,(x,y)=>R(x+1,y+16,38,12,'#8b9095','none',2)+R(x+14,y+16,14,12,'#39a35c','none')+L(`M${x+14} ${y+8}V${y+36}`,'#cf2e22',3.5)],['Export to CSV','E',0,(x,y)=>P.archivo(x+8,y+4,.46,'CSV')]].map(([n,k,sh,ic],i)=>{const y=50+58*i;return R(0,y,448,52,'var(--bg)','var(--line)',9,2)+ic(9,y+4)+T(56,y+32,n,17,C,'start',600)+(sh?P.tecla(270,y+10,'Ctrl',44,30)+mas(323,y+31)+P.tecla(332,y+10,'Shift',50,30):P.tecla(336,y+10,'Ctrl',46,30))+mas(392,y+31)+P.tecla(402,y+10,k,38,30,1)}).join('')];
FIG.cmdusb=['-8 -8 464 176',()=>fondo(464,176)+T(108,20,'With a USB drive',18,C,'middle',600)+P.memoria(12,34,.8)+P.carro(4,82,.56)+mono(60,146,'FAT32',17,C,'middle')+fl('M124 98H142',150,98)+P.archivo(166,64,.82,'log')+T(166,158,'there is a log',16,'var(--grn)','middle',600)+L('M228 8V152','var(--line)',4)+T(340,20,'Without it',18,C,'middle',600)+P.carro(240,82,.56)+fl('M360 98H378',386,98,0,'#cf2e22')+va(424,98,20,'#cf2e22')+tache(424,98,8)+T(398,146,'no log',16,'var(--red)','middle',600)];

// repetir un partido
WIKI.pasos('cmdreplay',[
()=>P.memoria(46,16,.9)+fl('M136 36H146',152,36)+P.laptop(176,8,.58,P.archivo(48,6,1,'log'))+mono(228,108,'AdvantageScope',15,C,'middle'),
()=>mono(46,22,'Constants.java',16,C)+R(8,34,284,84,'#141414','#8c8c8c',6,2.5)+mono(18,60,'simMode =',17,'#fff')+mono(116,60,'Mode.SIM',17,'#ff8a80')+L('M114 55H198','#ff8a80',3)+fl('M152 70V76',152,79,90,AMA)+mono(116,108,'Mode.REPLAY',18,'#7fd89a'),
()=>term1(46,8,190,'replayWatch',AMA,18)+P.tecla(26,62,'Ctrl',56,36)+mas(94,86)+P.tecla(106,62,'S',40,36,1)+fl('M160 80H182',188,80)+`<path d="M246 60A22 22 0 1 0 266 74" fill="none" stroke="${AZ}" stroke-width="7"/><path d="M240 46L262 56L244 72z" fill="${AZ}"/>`,
()=>P.grafica(46,10,110,84,'M4 70Q30 10 60 26T108 20',0,'#cf2e22')+`<path d="M50 80Q76 54 104 60T154 46" fill="none" stroke="var(--blue)" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>`+mono(170,30,'RealOutputs',15.5,'var(--red)')+T(170,50,'what happened',15.5,C,'start',500)+mono(170,82,'ReplayOutputs',15.5,'var(--blue)')+T(170,102,'your code today',15.5,C,'start',500),
()=>R(46,10,246,40,'#141414','#8c8c8c',6,2.5)+mono(58,36,'simMode =',17,'#fff')+mono(156,36,'Mode.SIM',18,'#7fd89a')+P.archivo(46,62,.66)+fl('M96 86H112',118,86,0,'#cf2e22')+cm(152,86,AZ,12)+tache(152,86,14)+varios(182,82,'Not in your|commit',16,C)],'n',1,124);

// Librerías: el menú, la dirección de tu año y lo que hace girar el motor
const url=(y,a,m,c,w=448)=>P.carpeta(4,y,.72,a)+fl(`M70 ${y+26}H78`,82,y+26)+R(100,y+4,w-100,42,'#fff','#444',6,2.5)+m,
paso=(y,n)=>O(20,y,16,'var(--hero)')+T(20,y+6.5,n,19,'var(--heroink)','middle',600);
FIG.cmdmenulib=['-8 -8 464 308',()=>fondo(464,308)+paso(20,1)+csp(48,2,54,36)+paso(72,2)+paleta(48,56,400,'WPILib: Manage Vendor Libraries',19)+paso(120,3)+menu(48,105,400,'Install new libraries (online)',1,19)+paso(168,4)+T(48,174,'Paste the address of your year',18,C,'start',600)+
url(190,'2026',mono(110,222,'Phoenix6-frc2026-latest.json',16.5),0)+url(246,'2027',mono(110,278,'Phoenix6-frc2027.1-1-latest.json',16.5),0)];
FIG.cmdmotor=['-8 -8 464 166',()=>fondo(464,166)+P.ventana(0,0,168,66,'REV',menu(10,4,60,'Run')+P.cursor(56,16,.8))+P.ventana(0,80,168,66,'Tuner X',R(10,6,146,24,'#ececec','#999',4,2)+R(80,2,18,32,AMA,'#6d5205',4,2.5))+fl('M178 74H198',206,74)+P.kraken(226,20,.9)+`<path d="M236 84A16 16 0 1 1 252 92" fill="none" stroke="#cf2e22" stroke-width="5"/><path d="M252 82V102L238 92z" fill="#cf2e22"/>`+T(276,134,'spins the motor',17,'var(--red)','middle',600)+P.carro(344,30,.5,1)+T(396,102,'On blocks',17,C,'middle',600)+T(396,134,'Hands away',17,C,'middle',600)];
const boz=(y,s)=>R(187,y,108,30,'#2f6fd6','#1a3f80',5,2)+t(241,y+20,s,13.6),
ano=(y,n)=>R(6,y,50,28,n=='2026'?'#6b6f73':'#141414','#8c8c8c',5,2)+t(31,y+20,n,17),
par=(a,b,w=292)=>ano(10,'2026')+ano(68,'2027')+L(`M8 53H${w}`,'var(--line)',2.5)+a+b;
WIKI.pasos('cmdlib',[
()=>par(mono(64,30,'frc2026',17,C)+boz(9,'Tuner X'),mono(64,88,'frc2027.1-1',16.5,C)+boz(67,'Tuner X Preview')),
()=>par(mono(62,30,'REVLib-2026',16,C),mono(62,88,'REVLib-2027',16,C),168)+L('M176 8V104','var(--line)',2.5)+T(236,24,'Hardware Client',14.5,C,'middle',600)+[2,1].map((n,i)=>R(191+50*i,36,40,40,i?'#c3c7cb':'#fff',i?'#777':VER,6,3)+t(211+50*i,64,n,24,i?'#666':'#111')+(i?mal:bien)(211+50*i,90,.7)).join(''),
()=>par(mono(68,31,'v26.0.2',20,C),mono(68,89,'v27.0.0-beta-1',20,C)),
()=>P.nube(4,18,.62,'')+t(47,56,'URL',18,'#777').replace('fill="#777"',`fill="${C}"`)+fl('M94 44L118 28',123,25,-32,'#cf2e22')+fl('M94 54L118 74',123,77,38,VER)+ano(10,'2026').replace(/^/,'<g transform="translate(130 0)">')+'</g>'+tache(206,24,10)+varios(222,20,'Do not|update it',15,'var(--red)','start',600,17)+ano(64,'2027').replace(/^/,'<g transform="translate(130 0)">')+'</g>'+bien(206,78,.72),
()=>par(bien(82,24,.8),va(82,82,13,'#cf2e22')+tache(82,82,6)+T(106,88,'no version yet',17,'var(--red)','start',600))+T(290,28,'PathPlanner',17,C,'end',600)],'',1,112);

// mapas
WIKI.pasos('cmdmapas',[
()=>P.carpeta(8,20,.86,'wiki')+fl('M90 48H104',110,48)+P.archivo(134,8,1,'MAP')+R(212,14,34,28,'#fff','#444',5,2.5)+t(229,34,'ES',17,'#111')+R(256,14,34,28,'#fff','#444',5,2.5)+t(273,34,'EN',17,'#111')+bien(229,58,.6)+T(273,67,'?',26,'var(--red)','middle',600)+T(251,92,'languages',16,C,'middle',600)+mono(44,102,'wiki_map',15,C,'middle'),
()=>P.carpeta(8,20,.86,'2027')+fl('M90 48H104',110,48)+P.archivo(134,8,1,'MAP')+P.id(230,28,30)+P.id(276,28,30)+bum(253,56)+T(248,92,'repeated ID',16,'var(--red)','middle',600)+mono(44,102,'repo_map',15,C,'middle'),
()=>P.carpeta(4,20,.86,'wiki')+fl('M84 48H94',100,48)+P.ventana(120,8,174,92,'127.0.0.1:8000',R(10,10,60,42,'#cfe0fb','#1a3f80',4,2)+L('M82 16H158M82 32H150M82 48H140','#9a9a9a',5))],'',1,112);

// 2026 contra 2027, renglón por renglón; los que son iguales ocupan los dos lados
const celda=(x,b,w=218)=>R(x,26,w,46,'var(--bg)','var(--line)',8,2.5)+b(x,x+w/2),
txt=(s,z=17,m=1)=>(x,c)=>m?mono(c,55,s,z,C,'middle'):T(c,55,s,z,C,'middle',600),
tec=(y,x,n,w,on=1)=>P.tecla(x,y,n,w,32,on),
ANOS=[['Simulate',txt('simulateJava'),txt('run')],['Find the robot',txt('discoverRoborio'),txt('discoverSystemcore')],['Name on the network',txt('roboRIO-2283-FRC.local',15.5),txt('robot.local')],['SSH user',txt('lvuser'),txt('systemcore')],['Driver Station',txt('The NI one',18,0),txt('FIRST Driver Station',18,0)],
['Enable, all three together',(x,c)=>tec(32,c-82,'[',44)+mas(c-30,55)+tec(32,c-22,']',44)+mas(c+31,55)+tec(32,c+40,'\\',44)],['Disable',(x,c)=>tec(32,c-40,'Enter',80,0)],
['Emergency stop',(x,c)=>tec(32,c-60,'Space',120),(x,c)=>tec(29,c-50,'Space',100).replace(/height="3\d"/g,'height="24"').replace(/y="5[12]"/,'y="47"').replace(/font-size="[\d.]+"/,'font-size="14.5"')+T(c,69,'only if enabled',14.5,C,'middle',600)],
['Clear the stop',txt('Reboot the roboRIO',17.5,0),(x,c)=>tec(32,x+10,'Esc',44)+mas(x+64,55)+tec(32,x+74,'I',34)+T(x+116,55,'1 second',17,C,'start',600)],
['AdvantageKit logs',(x,c)=>P.archivo(x+30,30,.5)+mono(x+72,55,'.wpilog',17,C),(x,c)=>P.archivo(x+22,30,.5)+mono(x+64,55,'.wpilogxz',17,C)]],
cab2=()=>R(0,0,218,34,'#6b6f73','#333',8,2)+t(109,23,'roboRIO, 2026',18)+R(230,0,218,34,'#141414','#8c8c8c',8,2)+t(339,23,'Systemcore, 2027',18),
ren2=([n,a,b])=>T(224,18,n,16.5,'var(--mut)','middle',600)+(b?celda(0,a)+celda(230,b):celda(0,a,448));
FIG.cmdanios=['-8 -8 464 830',()=>fondo(464,830)+cab2()+ANOS.map((o,i)=>G(0,40+77.5*i,1,ren2(o))).join('')];
WIKI.forma('cmdanios',{lap:['-8 -8 936 446',()=>fondo(936,446)+[0,1].map(k=>G(472*k,0,1,cab2()+ANOS.slice(5*k,5*k+5).map((o,i)=>G(0,40+77.5*i,1,ren2(o))).join(''))).join('')]});
FIG.cmdestop=['-8 -8 464 212',()=>fondo(464,212)+T(224,18,'In an official match',19,C,'middle',600)+
[['[',4],[']',50],['\\',96],['Enter',142]].map(([k,x])=>P.tecla(x,46,k,k.length>1?66:40,36)).join('')+P.tecla(28,94,'Space',150,34)+L('M4 40L204 132M204 40L4 132','#cf2e22',8)+T(104,168,'These keys do not work',17.5,'var(--red)','middle',600)+L('M226 34V188','var(--line)',4)+
R(262,92,156,50,AMA,'#6d5205',8,3)+R(306,78,68,16,'#444','#222',3,2)+`<path d="M288 78Q288 44 340 44T392 78z" fill="#cf2e22" stroke="#7d150d" stroke-width="4" stroke-linejoin="round"/>`+t(340,70,'E-Stop',18)+t(340,124,'2283',22,'#111')+fl('M424 30Q416 34 404 44',396,51,140)+P.bien(268,58)+T(340,168,'Press the red button',17.5,'var(--grn)','middle',600)+T(340,190,'at your station',17,'var(--grn)','middle',600)];

// si el comando falla: arriba lo que sale, abajo lo que haces
const sale=(a,b='',z=16.5)=>P.term(6,6,288,b?[a,b]:[a],z)+L(`M8 ${b?72:49}H292`,'var(--line)',2.5),okt=(y,s,x=8,w=250,z=18)=>term1(x,y,w,s,'#7fd89a',z);
WIKI.pasos('cmdfallas',[
()=>sale('./gradlew build',['Permission denied','#ff8a80'])+okt(86,'sh gradlew build')+bien(276,101),
()=>sale('gradlew build',['not recognized','#ff8a80'])+okt(86,'.\\gradlew build',8,186)+P.carpeta(206,78,.56)+bien(272,101),
()=>sale(['The simulateJava task','#ff8a80'],['has been removed','#ff8a80'])+ano(88,'2027').replace(/^/,'<g transform="translate(4 0)">')+'</g>'+okt(87,'run',76,120)+bien(276,101),
()=>sale(['Missing Target!','#ff8a80'],['Target discovery failed','#ff8a80'])+P.laptop(4,80,.32)+L('M70 102H104','#cf2e22',5,PUN)+T(87,94,'?',20,'var(--red)','middle',600)+P.carro(108,86,.32)+R(184,86,48,30,AMA,'#6d5205',5,2.5)+t(208,107,'2283',17,'#111')+P.sc(240,86,.28),
()=>sale(['Dependency Error!','#ff8a80'])+wifi(12,64,.95)+bien(64,84,.7)+P.carro(92,66,.3)+tache(122,82,13)+fl('M164 86H176',180,86)+okt(70,'build',198,94,17),
()=>sale(['Wrong Java version','#ff8a80'])+P.carpeta(10,62,.8,'2026')+T(100,98,'=',30,C,'middle',600)+R(122,62,166,34,'#1b1b1d','#8c8c8c',7,2.5)+t(205,84.5,'2026 WPILib VS Code',15)+T(205,117,'same year',17,'var(--grn)','middle',600),
()=>sale(['cannot create project','#ff8a80'],['inside OneDrive','#ff8a80'])+P.nube(8,76,.52,'')+T(44,105,'OneDrive',14,C,'middle',600)+fl('M92 100H116',122,100)+P.carpeta(146,80,.6)+bien(214,100),
()=>P.term(6,6,288,['~','~'],16.5)+R(34,12,10,18,'#f4f4f4','none',1)+L('M8 72H292','var(--line)',2.5)+P.tecla(8,82,'Esc',54,34)+P.tecla(88,82,':wq',64,34,1)+P.tecla(178,82,'Enter',78,34)+[75,165].map(x=>T(x,106,'·',24,C,'middle',600)).join('')],'',1,128);
WIKI.pasos('cmdnunca',[
()=>P.laptop(48,30,.4)+fl('M132 54H152',158,54,0,'#cf2e22')+P.nube(172,6,.86,'')+cm(200,54,OTRO,11)+cm(230,54,OTRO,11)+cm(260,54,OTRO,11)+tache(200,54,13)+tache(230,54,13)+tache(260,54,13)+T(232,104,'their commits',16.5,'var(--red)','middle',600)+mono(84,104,'--force',16,C,'middle'),
()=>P.archivo(66,10,1).replace(/#fff/,'#fff3bf')+T(94,108,'half-done',16.5,C,'middle',600)+fl('M138 48H170',178,48,0,'#cf2e22')+basura(202,12)+mono(229,104,'--hard',16,C,'middle'),
()=>[0,1].map(i=>P.archivo(56+42*i,12+8*i,.86)+t(80+42*i,60+8*i,'?',28,'#cf2e22')).join('')+T(100,112,'new files',16.5,C,'middle',600)+fl('M160 48H176',182,48,0,'#cf2e22')+basura(206,12)+mono(233,104,'-fd',16,C,'middle'),
()=>P.term(48,10,244,[['git add . && git push','#ff8a80']],16)+fl('M170 56V60',170,64,90)+okt(80,'git add .',10,130,16)+okt(80,'git push',158,130,16)],'no',1,124);
WIKI.pasos('cmdprobado',[
()=>P.laptop(12,12,.58,rn('M16 60H136',VER,8)+rn('M30 60Q50 60 58 40T86 24H110',AZ,8)+cm(30,60,VER,11)+cm(110,24,AZ,11))+bien(140,24)+T(212,40,'Linux',19,C,'middle',600)+mono(212,68,'git',19,C,'middle')+T(150,113,'practice repositories',16.5,C,'middle',600),
()=>P.laptop(6,24,.36,t(76,64,'?',60,AMA))+T(42,92,'Windows',16,C,'middle',600)+P.laptop(100,24,.36,t(76,64,'?',60,AMA))+T(136,92,'Mac',16,C,'middle',600)+P.carro(190,30,.5)+T(240,24,'?',26,'var(--red)','middle',600)+T(240,92,'robot',16,C,'middle',600)],'',1,124);

// dónde se pegan los comandos y qué se cambia
FIG.cmdterminal=['-8 -8 464 352',()=>fondo(464,352)+P.ventana(0,0,448,196,'WPILib VS Code',R(2,2,444,30,'#e4e5e7')+L('M16 17H60M76 17H120','#9a9a9a',5)+menu(150,2,104,'Terminal')+menu(150,38,156,'New Terminal')+P.cursor(286,56,.9)+L('M20 56H120M20 74H96','#c3c7cb',5)+R(2,92,444,75,'#141414','#8c8c8c',4,2)+mono(14,122,'git switch main',18,'#fff')+R(180,107,10,20,'#fff','none',1))+
mono(2,226,'git switch -c',17,C)+R(142,208,102,26,AMA,'#6d5205',4,2.5)+mono(193,226,'my-change',17,'#111','middle')+T(254,227,'the name of your branch',16.5,C,'start',600)+
mono(2,266,'git restore',17,C)+R(122,248,176,26,AMA,'#6d5205',4,2.5)+mono(210,266,'PATH/FILE.java',17,'#111','middle')+T(308,267,'your own file',16.5,C,'start',600)+
R(0,288,448,48,'#b3261e','#5c100a',8,2.5)+t(18,318,'Red: read the notice first',19,'#fff','start')];
WIKI.pinta();
}
