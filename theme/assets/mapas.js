// Dibujos de la página Mapas: qué código abrir, los repositorios, de Laguna a 2027 y el índice de la wiki.
// Para agregar algo al índice: su dibujo en INDICE, en el grupo que toca, y su renglón en la lista de ese grupo, en el mismo lugar y en los dos idiomas.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,G,t,cab,cob,par,fl,ROJO,NEG,NAR,VE,AM,AZ,GRIS,CU}=P,VD='#1b7a3c',BOLA='#f0c63c',MUT='var(--mut)',V='var(--bg)';
Object.assign(ES,{"Which controller|is on the robot?":"¿Qué controlador|trae el robot?","Not tested on a robot":"Sin probar en un robot",
"Outer folder":"Carpeta de afuera","Inner folder":"Carpeta de adentro","WPILib doesn’t recognize it":"WPILib no la reconoce","Open this one":"Abre esta","DRAFT":"BORRADOR",
"You press A":"Presionas A","The motors start":"Los motores arrancan","You let go of A":"Sueltas A","They keep turning":"Siguen girando","You press B or disable":"Presionas B o deshabilitas","The motors stop":"Los motores se detienen",
"is told where to aim":"recibe a dónde apuntar","talks to the motor":"habla con el motor","simulates it":"lo simula","IDs and gains":"IDs y ganancias","on the robot":"en el robot","on your laptop":"en tu laptop","Swerve":"Swerve","Mechanisms":"Mecanismos",
"In Laguna":"En Laguna","In 2027 Preseason":"En 2027 Preseason","Constants of|each mechanism":"Constants de|cada mecanismo","The mechanisms’|CAN port":"El puerto CAN|de los mecanismos","CanBuses, only in|Systemcore_Playground":"CanBuses, solo en|Systemcore_Playground",
"I want to program":"Quiero programar","Something fails|on the robot":"Algo falla|en el robot","Power and wires":"Corriente y cables","I’m building|the robot":"Estoy armando|el robot","Competition day":"Día de competencia"});
// renglones: parte el texto donde lleva |
const ren=(x,y,s,z,c=C,a='middle',w=600)=>tr(s).split('|').map((l,i,n)=>`<text x="${x}" y="${(y+(i-(n.length-1)/2)*(z+4)+z*.35).toFixed(1)}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="${a}">${l}</text>`).join(''),
mono=(x,y,s,z,c=C,a='start')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="600" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace">${s}</text>`,
enlace=(u,n,b)=>`<a href="${u}" aria-label="${tr(n).replace(/\|/g,' ')}">${b}</a>`,GH='https://github.com/Panteras2283/',
llanta=(x,y,r=17)=>O(x,y,r,'#333','#111',3)+O(x,y,r*.38,'#bbb'),bola=(x,y,r=9)=>O(x,y,r,BOLA,'#7a5c00',2.5),
// chasis de lado para un cuadro de 300 x 150; el robot va arriba de y=94
chasis=(n='2283',c=ROJO)=>R(54,94,192,30,c,'#0006',7,3)+t(150,116,n,22)+llanta(92,130)+llanta(208,130),
torreta=(x,y,s=1,g=0)=>G(x,y,s,`<g transform="rotate(${g})">${R(-9,-52,18,50,NAR,'#7a3a00',4,3)}</g>`+R(-26,-8,52,18,'#1b1b1d','#8c8c8c',5,3)),
hurakan=(x=0,n='2283')=>G(x,0,1,`<path d="M74 94V50H158V94" fill="none" stroke="${GRIS}" stroke-width="5" stroke-linejoin="round"/>`+[[88,84],[108,84],[128,84],[146,84],[98,67],[118,67],[138,67]].map(p=>bola(...p)).join('')+torreta(202,86,1,32)+L('M70 90L34 104',GRIS,8)+O(30,110,13,VE,'#2f5a1c',3)+chasis(n)),
elevador=(ala=1)=>R(108,6,11,90,'#c3c7cb','#6b6f73',2,2.5)+R(156,6,11,90,'#c3c7cb','#6b6f73',2,2.5)+L('M110 10H165',GRIS,6)+R(112,34,51,18,NAR,'#7a3a00',3,3)+L('M164 43H190L212 26M190 43L212 60','#55575a',8)+(ala?O(226,43,18,'#37b5a5','#0d5c52',3):''),
tirador=()=>`<g transform="translate(112 84)rotate(-32)">${R(-20,-22,104,30,'#c3c7cb','#6b6f73',4,3)}${O(6,-7,10,NAR,'#7a3a00',3)}${O(58,-7,10,NAR,'#7a3a00',3)}</g>`+`<circle cx="236" cy="22" r="13" fill="none" stroke="#f26d23" stroke-width="8"/>`+L('M196 38L212 31',NAR,4),
// swerve visto desde arriba
swerve=(x,y,s=1,n=[],c=C)=>G(x,y,s,R(0,0,116,116,'none',c,8,6)+[[4,4],[78,4],[4,78],[78,78]].map(([X,Y],i)=>R(X,Y,34,34,'#333','#8c8c8c',5,2.5)+(n[i]?t(X+17,Y+25,n[i],24):R(X+12,Y+5,10,24,'#bbb','none',3))).join('')),
linea=(x,y,w,c)=>R(x,y,w,9,c,'none',4),
codigo=(x,y,k=1)=>[['#c586e0',0,34],['#7fb0ff',12,60],['#f0c63c',12,44],['#8fd19e',24,54],['#c586e0',0,24]].slice(0,k?5:3).map(([c,a,w],i)=>linea(x+a,y+15*i,w,c)).join('');

// ¿Qué código abro? Cada tarjeta abre su repositorio
const tarj=(x,y,w,h,ic,a,b,u,e='',z=18)=>enlace(GH+u,b,`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${V}" stroke="${C}" stroke-width="3" ${e}/>`+G(x,y,1,ic)+T(x+w/2,y+h-42,a,17,C)+`<text x="${x+w/2}" y="${y+h-15}" font-size="${z}" font-weight="600" fill="var(--blue)" text-anchor="middle" text-decoration="underline">${tr(b)} ›</text>`),
sello=(x,y,s,w,z=20)=>`<g transform="rotate(-6 ${x+w/2} ${y+z})">${R(x,y,w,z*1.7,'#fff','#b3261e',5,3.5)+t(x+w/2,y+z*1.2,s,z,'#b3261e')}</g>`,
compu=(x,y,s)=>P.laptop(x,y,s,codigo(20,12)),
baja=(x,a,b)=>L(`M${x} ${a}V${b-10}`,C,4)+`<path d="M${x-8} ${b-12}l8 12 8-12z" fill="${C}"/>`;
const A=[(x,y)=>tarj(x,y,214,186,`<g transform="translate(0 12)scale(.72)">${hurakan()}</g>`,'It competed at Laguna','2026 Rebuilt Laguna','2283_2026_Rebuilt_Laguna'),
(x,y)=>tarj(x,y,214,186,compu(22,14,.84),'To write new code','2027 Preseason','2283_2027_Preseason_AdvantageKit'),
// alta en el celular, igual a las otras en laptop
(x,y,h=186)=>tarj(x,y,214,h,h>200?sello(28,16,'DRAFT',158,23)+compu(22,80,.84)+L('M107 188V232',AZ,8)+P.sc(24,230,.88):compu(6,34,.62)+L('M124 78H146',AZ,7)+P.sc(140,62,.36)+sello(64,6,'DRAFT',134,18),'Not tested on a robot','Systemcore_Playground','2283_2027_Preseason_AdvantageKit/pull/2','stroke-dasharray="9 7"',16.6)];
FIG.maabre=['-8 -8 464 652',()=>fondo(464,652)+R(74,2,300,60,'var(--hero)','none',12)+ren(224,32,'Which controller|is on the robot?',20,'var(--heroink)')+L('M150 62L118 88M298 62L330 92',C,5)+P.rio(62,98,.7)+P.sc(252,104,.88)+ren(112,216,'WPILib 2026',19)+ren(336,216,'WPILib 2027',19)+baja(111,228,246)+baja(337,228,246)+A[0](4,248)+A[1](4,450)+A[2](230,248,388)];
WIKI.forma('maabre',{lap:['-8 -8 852 446',()=>fondo(852,446)+R(232,2,364,46,'var(--hero)','none',12)+T(414,32,'Which controller is on it?',21,'var(--heroink)','middle',600)+L('M330 48L292 104M500 48L612 112',C,5)+
P.rio(182,92,.7)+P.sc(620,104,.88)+ren(233,216,'WPILib 2026',19)+ren(704,216,'WPILib 2027',19)+L('M164 216H119V228M302 216H350V228',C,4)+baja(119,222,240)+baja(350,222,240)+baja(704,228,240)+A[0](12,242)+A[1](243,242)+A[2](597,242)]});

// los tres proyectos: su controlador, su carpeta y su versión
const proy=(ctl,ver,carp,marca,c='#e0b13c')=>()=>ctl+t(214,52,'WPILib',19,'currentColor')+t(214,86,ver,ver.length>9?25:30,'currentColor')+marca+R(8,164,284,44,'var(--soft)','none',8)+P.carpeta(16,170,.42,'',c)+[].concat(carp).map((l,i,n)=>mono(58,n.length>1?182+18*i:192,l,15.5)).join('');
WIKI.pasos('maproyectos',[
proy(P.rio(20,18,.72),'2026.2.1','SwerveWithPathPlanner',G(130,96,.42,hurakan())),
proy(P.rio(20,18,.72),'2026.2.1',['AdvantageKit_','TalonFXSwerveTemplate'],R(132,108,60,38,'#fff','#b3261e',5,3)+t(162,135,'6328',22,'#b3261e')+L('M137 141L187 113','#b3261e',4)+fl('M200 127H208',214,127)+R(232,108,58,38,'#fff',VD,5,3)+t(261,135,'2283',22,VD)),
proy(P.sc(8,34,.68),'2027.1 beta','Systemcore_Playground',sello(142,108,'DRAFT',144,21))],'',1,216);

// la carpeta de adentro es la que se abre
FIG.macarpeta=['-8 -8 464 392',()=>fondo(464,392)+`<path d="M2 26Q2 10 18 10H150L168 30H430Q446 30 446 46V360Q446 376 430 376H18Q2 376 2 360z" fill="#e0b13c" fill-opacity=".28" stroke="#8a6a10" stroke-width="4" stroke-linejoin="round"/>`+
P.mal(30,62)+T(56,58,'Outer folder',19,C,'start',600)+mono(56,82,'2283_2026_Rebuilt_Laguna',17)+T(56,108,'WPILib doesn’t recognize it',18,'var(--red)','start',600)+
`<path d="M34 144Q34 130 48 130H150L166 148H400Q414 148 414 162V340Q414 354 400 354H48Q34 354 34 340z" fill="${V}" stroke="${VD}" stroke-width="6" stroke-linejoin="round"/>`+
P.bien(62,178)+T(90,174,'Inner folder',19,C,'start',600)+mono(90,198,'SwerveWithPathPlanner',17)+T(90,224,'Open this one',18,'var(--grn)','start',600)+
[['build.gradle','#3f7fe0'],['gradlew','#3f7fe0'],['src',0]].map(([n,c],i)=>{const x=62+122*i;return(c?P.archivo(x+20,244,.86,'',c):P.carpeta(x+12,250,.78))+mono(x+44,336,n,14.5,C,'middle')}).join('')];

// cambiar el número de equipo
WIKI.pasos('maequipo',[
()=>P.tecla(14,64,'Ctrl',84,58)+t(110,102,'+',28,'currentColor')+P.tecla(122,64,'Shift',88,58)+t(222,102,'+',28,'currentColor')+P.tecla(234,64,'P',54,58,1),
()=>P.ventana(42,18,250,156,'',R(8,10,234,32,'#eef1f4','#9aa0a5',4,2)+t(16,32,'> Set Team',18,'#111','start')+R(8,50,234,40,'#cfe0fb','none',3)+t(16,76,'WPILib: Set Team Number',17.5,'#111','start')+P.cursor(196,80,1)),
()=>`<text x="150" y="70" font-size="44" font-weight="600" fill="var(--red)" text-anchor="middle">6328</text>`+L('M94 56H206','var(--red)',6)+fl('M150 88V104',150,108,90)+R(76,126,148,50,'#fff',VD,8,4)+t(150,164,'2283',40,VD)],'n',1);

// repositorios
const conexion=(x,y)=>L(`M${x} ${y}h22`,GRIS,6)+L(`M${x+50} ${y}h22`,GRIS,6)+R(x+20,y-9,12,18,'#55575a')+R(x+40,y-9,12,18,'#55575a');
WIKI.pasos('marobots',[
()=>hurakan(0,'2026'),
()=>elevador()+R(60,62,38,28,'#c7c7c7','#444',13,3)+L('M98 76H108','#3f7fe0',5)+chasis('2025'),
()=>tirador()+chasis('2024'),
()=>tirador()+L('M78 94V30Q78 10 60 12',GRIS,9)+L('M60 12Q48 14 50 26',GRIS,9)+chasis('2024')+[0,1,2,3].map(i=>R(115+19*i,126,14,12,['#cf2e22','#f0c63c','#39a35c','#3f7fe0','#9b59d0','#f26d23'][i],'#fff',2,1.5)).join('')],'',0,150);
const grafi=(x,y)=>P.ventana(x,y,104,82,'',L('M10 44H94M10 10V44','#999',2.5)+L('M10 40Q30 40 40 20T70 14H94',AZ,5));
WIKI.pasos('maaprender',[
()=>G(-12,16,.8,hurakan())+grafi(188,8)+P.rama('M196 116H280')+P.commit(208,116,AZ,8)+P.commit(238,116,AZ,8)+P.commit(270,116,VD,8),
()=>G(-12,16,.8,hurakan())+R(208,14,80,46,'#f4f4f4','#444',14,3)+O(230,37,8,'#111')+O(266,37,8,'#111')+conexion(212,92)+P.mal(248,92),
()=>swerve(20,26,1)+R(30,8,96,13,VE,'#2f5a1c',6,3)+O(78,84,20,NAR,'#7a3a00',4)+O(78,84,5,'#7a3a00')+R(196,10,84,44,'#1b1b1d','#8c8c8c',8,3)+O(238,32,13,'#0a0a0a','#777',3)+O(238,32,5,'#2d64b8')+`<path d="M152 124C196 124 190 88 250 88" fill="none" stroke="${AZ}" stroke-width="7" stroke-dasharray="2 13" stroke-linecap="round"/>`+fl('M252 88H268',274,88),
()=>elevador(0)+chasis()],'',0,150);
const luces=['#cf2e22','#f0c63c','#39a35c','#3f7fe0','#9b59d0','#f26d23'];
WIKI.pasos('maherramientas',[
()=>P.falcon(16,8,.7)+P.neo(16,52,.7)+P.vortex(16,96,.7)+[30,74,118].map((y,i)=>L(`M92 ${y-2}H124`,C,3)+R(130,y-8,150,12,'var(--line)','none',6)+R(130,y-8,[96,60,122][i],12,AZ,'none',6)+O(130+[96,60,122][i],y-2,13,'#fff',AZ,5)).join(''),
()=>R(78,4,144,142,'#1b1b1d','#8c8c8c',10,3)+Array.from({length:36},(_,i)=>R(87+22*(i%6),12+22*(i/6|0),17,17,luces[(i%6+(i/6|0))%6],'#fff',4,1.2)).join(''),
()=>P.ventana(32,8,236,134,'',L('M20 14V92H218','#444',4)+L('M20 32H218','#999',3,'stroke-dasharray="4 9"')+L('M20 90C50 90 54 14 84 26S120 36 146 32H218',AZ,7)),
()=>P.ventana(96,6,108,138,'',R(10,10,88,18,'#111','none',3)+R(10,36,88,34,'#e3e6e9','none',3)+O(30,53,9,ROJO)+O(54,53,9,BOLA)+O(78,53,9,'#39a35c')+linea(10,80,80,'#9a9a9a')+linea(10,96,58,'#9a9a9a')).replace('width="108" height="138"','width="108" height="138"')],'',0,150);
WIKI.pasos('maviejos',[
()=>torreta(104,86,1,-28)+torreta(196,86,1,28)+chasis(),
()=>swerve(92,17,1,[3,1,7,5]),
()=>P.archivo(38,34,1.05,'java')+P.archivo(120,34,1.05,'java')+`<rect x="204" y="36" width="58" height="78" rx="6" fill="none" stroke="var(--red)" stroke-width="5" stroke-dasharray="8 7"/>`+T(233,88,'?',40,'var(--red)','middle',700),
()=>`<path d="M96 40Q96 32 104 32H136L148 46H200Q208 46 208 54V112Q208 120 200 120H104Q96 120 96 112z" fill="none" stroke="${GRIS}" stroke-width="5" stroke-dasharray="9 8"/>`],'no',0,150);

// Prototype Tester: soltar A no detiene los motores
const gira=(x,y)=>`<g class="gira">${L(`M${x-20} ${y+6}A20 20 0 1 1 ${x+6} ${y+20}`,AZ,6)}<path d="M${x+10} ${y+10}L${x-6} ${y+20}L${x+8} ${y+30}z" fill="${AZ}"/></g>`;
FIG.maprueba=['-8 -8 464 414',()=>fondo(464,414)+[['You press A','The motors start',{A:'#39a35c'},1,VD],['You let go of A','They keep turning',{},1,'var(--red)'],['You press B or disable','The motors stop',{B:'#e2382b'},0,VD]].map(([a,b,on,g,c],i)=>{const y=4+134*i;return R(2,y,444,124,V,c,12,i==1?6:3)+P.control(14,y+30,.58,on)+(on.A||on.B?`<circle cx="${14+.58*(on.A?182:201)}" cy="${y+30+.58*(on.A?72:53)}" r="15" fill="none" stroke="${c}" stroke-width="4"/>`:'')+T(168,y+36,a,20,C,'start',600)+T(168,y+64,b,19,c=='var(--red)'?c:'var(--grn)','start',600)+P.falcon(176,y+74,.68)+P.neo(264,y+74,.68)+(g?gira(376,y+88):R(362,y+80,32,32,'var(--red)','none',5))}).join('')];

// los IDs: iguales con los dos controladores; el color dice el programa
WIKI.pasos('maids',[
()=>P.rio(18,8,.56)+L('M100 46H150',VE,9)+L('M100 46H150',AM,4)+P.talon(142,18,.95)+P.id(262,46,27)+P.sc(8,118,.56)+L('M116 146H150',VE,9)+L('M116 146H150',AM,4)+P.talon(142,119,.95)+P.id(262,146,27)+fl('M262 70V106',262,112,90,VD),
()=>P.talon(4,18,.8)+P.id(108,40,27)+fl('M134 40H148',154,40)+R(176,10,118,64,'#1b1b1d',AZ,8,4)+ren(235,42,'Phoenix|Tuner X',19,'#fff')+P.max(4,120,.8)+P.id(108,140,32,1)+fl('M134 140H148',154,140,0,ROJO)+R(176,108,118,64,'#1b1b1d',ROJO,8,4)+ren(235,140,'REV Hardware|Client 2',16,'#fff')],'',1);

// una carpeta de mecanismo por dentro; el ejemplo es turret/
FIG.mamecanismo=['-8 -8 464 512',()=>fondo(464,512)+P.carpeta(6,4,.62)+mono(68,34,'turret/',22)+
R(112,60,224,72,V,C,10,3)+mono(224,90,'Turret',21,C,'middle')+T(224,117,'is told where to aim',17,C)+
L('M170 132V162H104V178M278 132V162H344V178',C,4)+[104,344].map(x=>`<path d="M${x-8} 174l8 12 8-12z" fill="${C}"/>`).join('')+
[[2,'TurretIOReal','talks to the motor','on the robot',VD],[236,'TurretIOSim','simulates it','on your laptop',AZ]].map(([x,n,a,b,c],i)=>R(x,188,210,190,V,c,10,4)+mono(x+105,216,n,20,C,'middle')+T(x+105,242,a,18,C)+(i?P.laptop(x+42,256,.62,torreta(76,70,.9,35)):P.talon(x+26,266,1)+P.id(x+160,295,25))+T(x+105,362,b,18,c==VD?'var(--grn)':'var(--blue)','middle',600)).join('')+
L('M104 432V382M344 432V382',C,3,'stroke-dasharray="3 9"')+R(52,414,344,78,V,'#8a6a10',10,4)+mono(224,444,'TurretConstants',20,C,'middle')+T(224,474,'IDs and gains',18,C)+P.id(94,464,25)+mono(322,474,'kP 50',17)];

// qué se simula en cada proyecto
FIG.masimula=['-8 -8 464 250',()=>fondo(464,250)+[[2,'2027 Preseason',0],[230,'Systemcore_Playground',1]].map(([x,n,k])=>R(x,2,216,230,V,C,10,3)+T(x+108,28,n,17,C,'middle',600)+P.laptop(x+14,40,.94,swerve(8,18,.52,[],'#fff')+(k?'':'<g opacity=".3">')+torreta(110,72,.9,30)+(k?'':'</g>'))+
[['Swerve',1],['Mechanisms',k]].map(([s,b],i)=>G(x+24,190+28*i,.62,b?P.bien(0,0):P.mal(0,0))+T(x+42,196+28*i,s,18,C,'start',500)).join('')).join('')];

// lo que 2027 Preseason todavía no trae
WIKI.pasos('mafalta',[
()=>`<path d="M40 120C120 120 90 44 170 44H214" fill="none" stroke="${AZ}" stroke-width="8" stroke-dasharray="2 15" stroke-linecap="round"/>`+R(214,20,56,48,ROJO,'#7d150d',7,3)+t(242,52,'A',28),
()=>P.tira(38,52,5,2.05),
()=>L('M50 20H250','#8b9095',12)+L('M150 124V46Q150 14 172 14Q194 16 192 36',NAR,10)+R(100,108,100,30,ROJO,'#7d150d',7,3)],'no',0,150);

// de Laguna a 2027: clase de antes, carpeta de ahora
const cam=x=>P.limelight(x,0,.5),M=[['RobotContainer','RobotContainer',x=>P.control(x,8,.17)],['Superstructure','superstructure/|superstructure',x=>[0,1,2].map(i=>O(x+8+14*i,8+(i%2)*14,6,i==1?NAR:AZ)).join('')+L(`M${x+8} 8L${x+22} 22L${x+36} 8`,C,2.5)],['TurretSubsystem','turret/',x=>torreta(x+20,24,.46,30)],['Shooter','shooter/',x=>O(x+12,18,10,NAR,'#7a3a00')+bola(x+34,8,6)],['Kicker','kicker/',x=>O(x+10,20,10,NAR,'#7a3a00')+bola(x+22,6,6)+fl(`M${x+32} 20H${x+34}`,x+34,20).replace(/<path[^>]*stroke-width="6"[^>]*><?\/?(path>)?/,'')],['Spindexer','spindexer/',x=>O(x+22,15,14,'none',C,3)+L(`M${x+22} 15V3M${x+22} 15L${x+33} 22M${x+22} 15L${x+11} 22`,NAR,4)],['Intake','Intake/',x=>L(`M${x+38} 4L${x+16} 20`,GRIS,5)+O(x+12,22,8,VE,'#2f5a1c')],['CommandSwerve|Drivetrain','drive/',x=>swerve(x+6,0,.27)],['VisionSubsystem','vision/',cam],['ShakeFeeder|RobotUnjam','commands/|IntakeCommands',x=>L(`M${x+12} 4V26M${x+4} 11L${x+12} 3L${x+20} 11M${x+32} 4V26M${x+24} 19L${x+32} 27L${x+40} 19`,AZ,4)],['Constants','Constants of|each mechanism',x=>P.id(x+22,15,25)],['TunerConstants','generated/|TunerConstants',x=>T(x+22,22,'kP',22,C,'middle',700)],['The mechanisms’|CAN port','CanBuses, only in|Systemcore_Playground',x=>P.par(x+2,15,40,6)]],
fila=([a,b,ic],y,i,s=0)=>R(2,y,444,54,i%2?'none':V,'none',8)+G(8,y+12,1,ic(0))+ren(58,y+27,a,17,C,'start')+L(`M212 ${y+27}h22`,s?'var(--red)':'var(--grn)',5)+`<path d="M232 ${y+18}l14 9-14 9z" fill="${s?'var(--red)':'var(--grn)'}"/>`+ren(254,y+27,b,17,C,'start'),
cabeza=()=>R(2,2,204,36,'var(--hero)','none',8)+T(104,27,'In Laguna',18,'var(--heroink)','middle',600)+R(248,2,198,36,VD,'none',8)+t(347,27,tr('In 2027 Preseason'),18);
FIG.mamapa27=['-8 -8 464 770',()=>fondo(464,770)+cabeza()+M.map((f,i)=>fila(f,44+55*i,i)).join('')];
WIKI.forma('mamapa27',{lap:['-8 -8 952 446',()=>fondo(952,446)+[M.slice(0,7),M.slice(7)].map((g,k)=>`<g transform="translate(${488*k})">${cabeza()+g.map((f,i)=>fila(f,44+55*i,i)).join('')}</g>`).join('')]});

// El índice. Cada cuadro mide 300 x 150 y en el celular se ve a la mitad: letras de 26 o más.
const pant=(x,y,s,w=104)=>R(x,y,w,46,'#b9c4a8','#222',5,3)+`<text x="${x+w-10}" y="${y+34}" font-size="30" font-weight="600" fill="#111" text-anchor="end" font-family="ui-monospace,Consolas,monospace">${s}</text>`,
punta=(x,y,g,c)=>`<g transform="translate(${x} ${y})rotate(${g})">${L('M0 0V-16','#c7c7c7',4)}${R(-7,-62,14,48,c,'#0007',4,2.5)}${L('M0-62V-80',c==NEG?'#777':c,5)}</g>`,
hoja=(x,y,b='')=>R(x,y,88,118,'#fff','#444',6,3.5)+b,palo=(x,y,n)=>Array.from({length:n},(_,i)=>L(`M${x} ${y+27*i}l6 7 11-14`,VD,5)+L(`M${x+28} ${y+27*i}h36`,'#777',5)).join('');
const INDICE={
maprograma:[
()=>P.laptop(56,10,.95,codigo(20,14)),
()=>P.term(14,32,272,['./gradlew build'],27,84),
()=>P.control(40,32,.92,{A:'#39a35c',B:'#e2382b',X:'#3f7fe0',Y:'#f0c63c',LB:'#f26d23',arriba:'#f0c63c'}).replace('scale(0.92)','scale(.76)').replace('translate(40 32)','translate(59 28)'),
()=>P.grafica(40,14,224,116,'M0 114C44 114 52 8 92 26S140 42 170 36H222',36,AZ),
()=>P.sc(50,28,1.05)+P.luz(262,38,'#39c463','slow',8),
()=>P.laptop(8,34,.62)+L('M146 44q12-12 24 0M138 34q20-20 40 0',AZ,6)+O(158,56,5,AZ)+P.carro(172,70,.6),
()=>hoja(82,16,[0,1,2,3].map(i=>L(`M98 ${40+24*i}h${[54,40,54,28][i]}`,'#777',6)).join(''))+`<g transform="translate(206 44)rotate(40)">${R(-9,-32,18,76,BOLA,'#7a5c00',2,3)}<path d="M-9 44L0 64L9 44z" fill="#f3d9b1" stroke="#7a5c00" stroke-width="3"/>${R(-9,-42,18,12,'#e58a9b','#7a3040',2,3)}</g>`],
mafalla:[
()=>P.talon(6,14,.95).replace('scale(0.95)','scale(.8)')+P.talon(108,14,.8)+`<rect x="212" y="12" width="78" height="50" rx="8" fill="none" stroke="var(--red)" stroke-width="5" stroke-dasharray="8 7"/>`+T(251,50,'?',36,'var(--red)','middle',700)+P.par(20,110,184,10)+L('M232 94l28 30M260 94l-28 30','var(--red)',8),
()=>P.talon(20,34,1.35)+P.luz(206,54,'#39c463','slow',16)+P.luz(256,54,'#f3642c','slow',16)+T(231,124,'?',40,C,'middle',700),
()=>P.carro(18,64,.72,0)+L('M172 84H290',MUT,3,'stroke-dasharray="4 9"')+L('M172 34H194L208 116L222 34H240L254 116L268 34H290','var(--red)',7),
()=>P.principal(12,26,.72)+cab('M100 60H150',ROJO,12)+cob('M150 60H162',7)+cob('M190 60H202',7)+cab('M202 60H290',ROJO,12)+P.ojo(176,60,30)+T(176,134,'?',40,C,'middle',700),
()=>P.vh(26,18,1)+L('M146 60q22-22 44 0M132 44q36-36 72 0',GRIS,8)+O(168,82,7,GRIS)+L('M134 96L206 26','var(--red)',9)+P.laptop(204,64,.44)],
macorriente:[
()=>[['V',AZ],['A',ROJO],['Ω',VD]].map(([s,c],i)=>R(16+94*i,34,80,80,c,'#0005',12,3)+t(56+94*i,92,s,50)).join(''),
()=>[[28,30,20],[76,20,13],[116,12,7]].map(([y,w,c])=>cob(`M150 ${y}H250`,c)+cab(`M8 ${y}H180`,ROJO,w)).join(''),
()=>cab('M8 75H104',ROJO,24)+cob('M108 75H128',14)+cob('M172 75H192',14)+cab('M196 75H292',ROJO,24)+L('M142 28L132 58M150 24V56M158 28L168 58','var(--red)',5),
()=>cab('M6 48H108',ROJO,18)+cob('M108 48H190',9)+`<path d="M110 32H176V64H110zM176 40H196V56H176zM196 34H262L282 48L262 62H196z" fill="#b9b9b9" fill-opacity=".9" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`+L('M132 32V64M154 32V64','#444',4)+R(16,96,92,24,AZ,'#1c4488',8,3)+R(108,100,22,16,'#c7c7c7','#444',2,2.5)+`<path d="M130 101L196 106V110L130 115z" fill="#8b9095" stroke="#444" stroke-width="2.5"/>`+O(212,108,14,'#d5d5d5','#444',2.5),
()=>P.mk(12,36,.6)+punta(28,40,-14,NEG)+punta(108,40,14,ROJO)+pant(164,54,'12.7 V',128),
()=>cab('M44 104H256',ROJO,16)+O(36,104,14,'#c7c7c7','#444',4)+O(264,104,14,'#c7c7c7','#444',4)+punta(36,100,-10,NEG)+punta(264,100,10,ROJO)+pant(92,28,'0.2 Ω',124),
()=>R(100,3,100,144,'#f0c63c','#111',12,4)+R(112,14,76,34,'#dfe8d8','#333',4,2.5)+O(150,92,24,'#1b1b1d','#777',4)+L('M150 92L136 76','#fff',6)+t(116,74,'V',22,'#111')+t(150,66,'Ω',18,'#111')+O(128,134,6,NEG)+O(172,134,6,ROJO)],
maarma:[
()=>R(20,8,260,134,'none',GRIS,6,8)+P.mk(34,22,.42)+P.kraken(34,98,.66)+P.pdh(128,20,.215,{},0)+P.sc(196,24,.39)+P.vh(214,74,.48),
()=>cab('M206 54H292',ROJO,14)+cab('M206 86H292',NEG,14)+P.kraken(16,24,1.7),
()=>P.pdh(14,8,.27,{},0)+P.cancoder(94,12,1)+P.pigeon(212,12,1.1)+P.wago(142,82,3,1.05),
()=>R(16,20,34,50,'#1b1b1d','#8c8c8c',6,3)+R(250,20,34,50,'#1b1b1d','#8c8c8c',6,3)+L('M54 45H246','var(--red)',6,'stroke-dasharray="2 12"')+bola(150,45,26)+P.tira(40,94,6,1.7),
()=>R(8,46,92,58,'#c7c7c7','#444',28,4)+L('M100 75H132',AZ,9)+R(132,48,92,54,'#dfe6ec','#444',6,4)+R(136,52,48,46,AZ,'none',2)+R(184,50,12,50,'#333')+R(196,69,68,12,'#9aa0a5','#444',2,2.5)+fl('M232 34H264',270,34)+R(262,60,14,30,'#55575a','#222',3,2.5),
()=>cab('M8 50H100',ROJO,12)+cab('M8 74H100',NEG,12)+P.limelight(98,24,1.55)+L('M240 60L290 24M240 66L290 110','#a9e88f',5),
()=>cab('M126 100H292',AZ,12)+cab('M118 42H292',ROJO,9)+cab('M118 58H292',NEG,9)+P.vh(26,8,1.18)+R(114,86,26,28,'#dfe6ec','#444',3,3),
()=>R(12,96,276,36,'#c3c7cb','#6b6f73',3,3)+R(136,97,28,34,V)+R(136,14,28,24,'#55575a','#222',3,3)+`<path d="M138 38H162V106L150 120L138 106z" fill="#9aa0a5" stroke="#444" stroke-width="3"/>`+L('M139 56L161 44M139 74L161 62M139 92L161 80M141 108L161 98','#444',4)],
macompite:[
()=>hoja(16,16,palo(28,42,4))+P.carro(120,62,.84),
()=>R(16,42,112,46,ROJO,'#7d150d',7,3)+t(66,73,'2283',26)+L('M128 40L112 54L124 66L108 78L118 90',V,9)+`<g transform="translate(16 42)rotate(16 160 20)">${R(118,-8,78,46,ROJO,'#7d150d',7,3)}</g>`+`<g transform="translate(238 92)rotate(40)">${R(-9,-6,18,70,GRIS,'#333',6,3)}<path d="M-20-30Q-24-2 0 2Q24-2 20-30L10-18H-10z" fill="${GRIS}" stroke="#333" stroke-width="3"/></g>`,
()=>P.mk(28,24,.72)+R(212,36,66,92,'none',C,7,5)+R(232,24,26,12,C)+[0,1,2].map(i=>`<g class="slow" style="animation-delay:${i*.3}s">${R(220,102-24*i,50,18,'#39a35c','none',3)}</g>`).join('')]};
for(const[n,f]of Object.entries(INDICE))WIKI.pasos(n,f,'',0,150);
// arriba del índice: qué necesitas; cada cuadro baja a su grupo
const IR=[['I want to program',INDICE.maprograma[0],['quiero-programar','i-want-to-program']],['Something fails|on the robot',INDICE.mafalla[0],['algo-falla-en-el-robot','something-fails-on-the-robot']],['Power and wires',INDICE.macorriente[1],['corriente-y-cables','power-and-wires']],['I’m building|the robot',INDICE.maarma[7],['estoy-armando-el-robot','im-building-the-robot']],['Competition day',INDICE.macompite[0],['dia-de-competencia','competition-day']]],
ico=(f,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w/2}" viewBox="0 0 300 150" style="width:${w}px;height:${w/2}px;border-radius:0;background:none;margin:0">${f()}</svg>`,
baj=(x,y)=>O(x,y,17,'var(--hero)')+L(`M${x} ${y-8}V${y+7}M${x-7} ${y}L${x} ${y+8}L${x+7} ${y}`,'var(--heroink)',4);
FIG.maindice=['-8 -8 464 508',()=>fondo(464,508)+IR.map(([s,f,u],i)=>enlace('#'+u[+WIKI.EN],s,R(2,2+98*i,444,90,V,C,12,3)+ico(f,12,8+98*i,156)+ren(184,47+98*i,s,21,C,'start')+baj(418,47+98*i))).join('')];
WIKI.forma('maindice',{lap:['-8 -8 1000 206',()=>fondo(1000,206)+IR.map(([s,f,u],i)=>enlace('#'+u[+WIKI.EN],s,R(2+197*i,2,190,186,V,C,12,3)+ico(f,12+197*i,10,170)+ren(97+197*i,121,s,19)+baj(97+197*i,164))).join('')]});
// los nombres de repositorio son muy largos para el celular: que puedan partirse en el guion bajo
document.querySelectorAll('.dibujos.ln :is(a,code)').forEach(a=>{if(a.textContent.includes('_'))a.innerHTML=a.textContent.replace(/_/g,'_<wbr>')});
WIKI.pinta();
// estos dos llevan enlaces adentro: que un lector de pantalla los encuentre
document.querySelectorAll('[data-fig=maabre],[data-fig=maindice]').forEach(e=>e.setAttribute('role','group'));
}
