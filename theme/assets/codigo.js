// Dibujos de la página Código: los tres robots, dónde está cada clase, los cuatro controles, lo que se mueve solo y cómo abrir el proyecto.
// Los botones salen de RobotContainer: 2026 en el commit de Laguna y 2025 en el de León. Si cambian allá, cambian aquí y en las tablas.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,G,t,fl,ROJO,NEG,NAR,VE,AM,AZ,GRIS}=P,PL='#c3c7cb',BR='#6b6f73',AMA='#f0c63c',VER='#1b7a3c';
Object.assign(ES,{"rank 9":"lugar 9","rank 16":"lugar 16","rank 5":"lugar 5","rank 26":"lugar 26","rank 34":"lugar 34","finalists":"finalistas",
"Sign in":"Inicia sesión","Turret|and shooter":"Torreta|y shooter","Shooting on|the move":"Disparar en|movimiento","Intake":"Intake","Spindexer|and jams":"Spindexer|y atascos","Vision":"Visión",
"Buttons":"Botones","When it|shoots":"Cuándo|dispara","Drive to|a position":"Ir solo a|una posición","Numbers":"Números","Autos":"Autónomos","Explained":"Explicación","On the robot":"En el robot","Only in the code":"Solo en el código",
"Elevator|and claw":"Elevador|y garra","Scoring|coral":"Anotar|coral","Algae":"Algas","Lining up":"Alinearse","Climber|and funnel":"Climber|y embudo","Swerve":"Swerve",
"Driver":"Piloto","Operator":"Operador","port":"puerto","Moves the robot":"Mueve el robot","Turns the robot":"Gira el robot","Resets which way|is forward":"Reinicia el frente|del robot","Brakes with the|wheels in an X":"Frena con las|llantas en X","Points the wheels|with the stick":"Apunta las llantas|hacia el stick","Fast to a|saved position":"Rápido a|una posición|guardada","Precisely to a|saved position":"Con precisión|a una posición|guardada","Fast to another|saved position":"Rápido a otra|posición guardada",
"Idle: aims but|doesn’t shoot":"Espera: apunta|sin disparar","Shooting":"Disparo","Stays on!":"¡Sigue activo!","Shoots without|the checks":"Dispara sin|los seguros","Spindexer|backwards":"Spindexer|al revés","Shakes the|intake":"Sacude el|intake","Spindexer backwards,|shooter and kicker go on":"Spindexer al revés,|shooter y kicker siguen","Aims up to 10°|to each side|while shooting":"Apunta hasta 10°|a cada lado|mientras dispara","Collects":"Recoge","Spits out":"Escupe","Raises the intake":"Sube el intake",
"Resets the gyro":"Reinicia el|giroscopio","Hold: uses the|front of the robot":"Mantén: usa el|frente del robot","Reef, left":"Arrecife,|izquierda","Reef, center":"Arrecife,|centro","Reef, right":"Arrecife,|derecha","Climber:|climbs":"Climber:|sube","Climber:|reverse":"Climber:|reversa",
"Coral on L1":"Coral en L1","Coral on L2":"Coral en L2","Coral on L3":"Coral en L3","Coral on L4":"Coral en L4","Removes|low algae":"Quita|alga baja","Removes|high algae":"Quita|alga alta","Takes in coral":"Recibe coral","Releases coral":"Suelta coral","Picks up algae":"Recoge alga","Releases algae":"Suelta alga","Scores in|the net":"Anota|en la red","Grips with|the claw":"Aprieta|la garra","Press: lowers|the elevator":"Presiona: baja|el elevador","Press: zeroes|the encoders":"Presiona:|encoders en cero",
"Enabled":"Habilitado","Disabled":"Deshabilitado","Enabled|again":"Habilitado|otra vez","LB and RB|on":"LB y RB|prendidos","they are|still on":"siguen|prendidos","it moves|by itself":"se mueve|solo","Turret moves":"La torreta se mueve","Shooter spins":"El shooter gira","It can shoot":"Puede disparar","Intake|drops":"El intake|baja","Hands|off":"Manos|fuera","Turn off LB and RB before you disable,|or restart the code":"Quita LB y RB antes de deshabilitar,|o reinicia el código",
"less than 2°":"menos de 2°","reached its speed":"llegó a su velocidad","Turret":"Torreta","Shooter":"Shooter","Waits":"Espera","It goes!":"¡Sale!",
"backwards":"al revés","does not shake":"no se sacude","at Laguna":"en Laguna","off":"apagado","None":"None","no auto":"sin autónomo","always the same":"siempre el mismo","To change it:":"Para cambiarlo:","Edit the name":"Cambia el nombre","Deploy again":"Vuelve a subirlo",
"Feb 28":"28 feb","October":"Octubre","Laguna, Bayou: missing":"Laguna y Bayou: faltan","study it":"estudia esta","climber":"climber","lights":"luces","long shots":"tiros largos",
"template":"plantilla","generated":"generado","1 to aim":"1 para apuntar","2 to line up":"2 para alinearse","knows where|it is":"sabe dónde|está","1 button,|1 command":"1 botón,|1 comando","1 brain for|everything":"1 cerebro|para todo","Logic":"Lógica","fixed in|the code":"fijo en|el código","chosen on|dashboard":"se elige en|el dashboard",
"draft":"borrador","Hurakán, AdvantageKit":"Hurakán con AdvantageKit","Sim":"Simulador","not tested on a robot":"sin probar en un robot","QuestNav: not connected":"QuestNav: sin conectar","Elevator, claw, new swerve":"Elevador, garra y swerve","Base, vision, tests":"Base, visión, pruebas","Tests motors":"Prueba motores"});
const ren=(x,y,s,z=17,c=C,a='start',w=500,h=1.18)=>tr(s).split('|').map((l,i)=>`<text x="${x}" y="${y+i*z*h}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}">${l}</text>`).join(''),nl=s=>tr(s).split('|').length,
num=(x,y,n,r=15)=>O(x,y,r,'var(--hero)','var(--bg)',3)+T(x,y+r*.42,n,r*1.2,'var(--heroink)','middle',600),
rueda=(x,y,r=15)=>O(x,y,r,'#333','#111',3)+O(x,y,r*.35,'#999'),bola=(x,y,r=8)=>O(x,y,r,'#f0c000','#6d5205',2),
tri=(x,y,r,c='#111',k=8)=>`<path d="M${-k*.7} ${-k}L${k} 0L${-k*.7} ${k}z" fill="${c}" transform="translate(${x} ${y})rotate(${r})"/>`;
// ---- robots de lado, 240 x 156 con el piso en 150. El frente queda a la izquierda
const base=(n='2283',c=ROJO)=>rueda(56,133)+rueda(186,133)+R(18,98,206,32,c,'#7d150d',6,3)+t(121,121,n,21);
// Hurakán: tolva negra, spindexer, caja de aluminio con la torreta y la Arducam atrás
const hura=(x,y,s=1,m=0)=>G(x,y,s,L('M44 96L12 122',m?ROJO:PL,8)+L('M44 96L12 122',m?ROJO:'#8b9095',4)+O(10,124,10,'#333',C,3)+
R(34,34,112,64,'#26282b','#8c8c8c',4,3)+R(44,78,92,14,PL,BR,3,2)+L('M58 78V92M76 78V92M94 78V92M112 78V92',BR,2)+bola(60,68)+bola(80,70)+bola(101,68)+bola(121,69)+bola(72,54)+bola(95,54)+
R(152,64,58,34,PL,BR,3,3)+R(146,54,70,10,'#4a4d51','#111',3,2)+`<path d="M156 54L160 26L176 14H198L214 34L206 54z" fill="${PL}" stroke="${BR}" stroke-width="3" stroke-linejoin="round"/>`+O(190,34,11,'#2f6d73','#111',3)+O(166,42,5,'#333','#111',2)+
R(218,40,7,58,PL,BR,2,2)+R(217,28,18,14,'#234f2e',GRIS,2,2)+O(235,35,4,'#2d64b8','#111',1)+R(124,18,26,15,NEG,GRIS,3,2)+O(137,25.5,4.5,'#2d64b8')+base()),
// Reefscape: elevador con garra, embudo, climber y dos Limelight al frente
reef=(x,y,s=1,h=22)=>G(x,y,s,R(66,-28,9,128,PL,BR,2,2.5)+R(108,-28,9,128,PL,BR,2,2.5)+R(62,-32,59,9,PL,BR,2,2.5)+R(76,h-6,31,40,'#8b9095','#444',3,2.5)+`<path d="M78 ${h+4}H50L36 ${h-2}M78 ${h+24}H52L38 ${h+30}" fill="none" stroke="#333" stroke-width="7" stroke-linejoin="round"/>`+R(14,h+4,42,17,'#fff','#666',5,2.5)+O(18,h+12.5,4,'#aaa')+
`<path d="M122 40L172 14V34L140 62H122z" fill="#d9dadb" stroke="${BR}" stroke-width="3" stroke-linejoin="round"/>`+L('M196 98V46Q196 34 210 34V44',NEG,9)+L('M196 98V46Q196 34 210 34V44',GRIS,3)+
R(22,80,28,15,NEG,GRIS,3,2)+O(36,87.5,4.5,'#2d64b8')+R(126,80,28,15,NEG,GRIS,3,2)+O(140,87.5,4.5,'#2d64b8')+base()),
// Ocelote: feeder, shooter que pivota, una Limelight y un aro naranja
ocel=(x,y,s=1)=>G(x,y,s,R(142,56,14,44,PL,BR,2,2.5)+`<g transform="rotate(22 149 66)">${R(12,59,40,14,'#f28a1c','#8a4a00',7,2.5)}${R(60,50,108,32,'#26282b','#8c8c8c',5,3)}${O(78,66,10,'#333','#aaa',3)}${O(104,66,10,'#333','#aaa',3)}</g>`+O(149,66,7,PL,'#333',2.5)+
R(60,76,46,22,'#4a4d51','#8c8c8c',4,2.5)+O(74,87,6,'#333','#aaa',2)+O(92,87,6,'#333','#aaa',2)+R(182,58,30,17,NEG,GRIS,3,2)+O(197,66.5,5,'#2d64b8')+[188,206].map(X=>O(X,66.5,2.5,'#a9e88f')).join('')+R(192,76,8,22,PL,BR,1,2)+base());
// ---- las tres temporadas
const res=(y,n,r,w,f)=>R(12,y,276,32,'var(--soft)','none',6)+T(22,y+22,n,17,C,'start',600)+T(f?76:116,y+22,r,17,C,'start')+T(f?182:278,y+22,w,18,C,f?'end':'end',600)+(f?R(199,y+4,84,24,AMA,'none',5)+T(241,y+21.5,f,15.5,'#111','middle',600):'');
WIKI.pasos('cotemporadas',[
()=>T(16,36,'2026',28,C,'start',600)+hura(40,20,.98)+L('M20 172H280',C,3.5)+res(200,'Laguna','rank 9','9-6'),
()=>T(16,36,'2025',28,C,'start',600)+reef(56,44,.82)+L('M20 172H280',C,3.5)+res(182,'Monterrey','rank 16','6-6')+res(218,'León','rank 5','10-8','finalists'),
()=>T(16,36,'2024',28,C,'start',600)+ocel(76,36,.87)+L('M20 172H280',C,3.5)+res(182,'Laguna','rank 26','7-8')+res(218,'Bayou','rank 34','4-7')],'',1,258);
FIG.coeditor=['-8 -8 464 216',()=>fondo(464,216)+P.ventana(0,0,448,200,'github.dev',
R(0,0,52,172,'#e4e6e8','none',0)+R(14,14,24,28,'none','#444',3,3)+L('M20 24H32M20 32H32','#444',2.5)+R(5,54,42,40,AMA,'none',6)+O(24,71,9,'none','#111',3.5)+L('M31 78L38 86','#111',4)+
R(52,0,148,172,'#f4f4f4','none',0)+R(62,12,128,30,'#fff','#3f7fe0',5,3)+`<text x="71" y="33" font-size="17" fill="#111" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace">kicker</text>`+
['Constants','Superstructure','Kicker'].map((n,i)=>R(60,56+36*i,15,18,'#fff',AZ,2,2.5)+t(82,71+36*i,n,15.5,'#111','start',500)).join('')+
[0,1,2,3,4,5].map(i=>L(`M${216+(i%3)*14} ${22+25*i}H${[330,300,380,350,310,370][i]}`,'#b9babc',6)).join('')+R(230,64,70,17,'#ffe27a','none',3)+t(265,78,'kicker',15,'#111')+R(272,124,166,38,VER,'none',7)+ren(355,149,'Sign in',18,'#fff','middle',600))];
// ---- dónde está cada cosa: cada número abre la primera clase de su renglón en la lista que sigue
const liga=(f,i,b)=>{const h=document.querySelector(`svg[data-fig="${f}"]`)?.closest('figure')?.parentNode.querySelectorAll('ol>li')[i-1]?.querySelector('a')?.href;return h?`<a href="${h}" aria-label="${i}">${b}</a>`:b},
marca=(f,i,x,y,s,a='start',z=17)=>liga(f,i,num(x,y,i)+(a=='middle'?ren(x,y+33,s,z,C,a,600):ren(x+22,y+6-(nl(s)-1)*10,s,z,C,a,600))),
ficha=(f,i,x,y,s,b)=>liga(f,i,R(x,y,142,124,'var(--bg)',C,10,2.5)+G(x,y,1,b)+num(x+18,y+18,i,13)+ren(x+71,y+(nl(s)>1?97:108),s,16.5,C,'middle',600,1.1)),
ruta=(d,x,y)=>L(d,AZ,5,'stroke-dasharray="1 10"')+O(x,y,6,VER,'#fff',2),
sinLetras=b=>b.replace(/<text[\s\S]*?<\/text>/g,''),iCtrl=on=>sinLetras(P.control(35,22,.31,on)),
iNum=[['kP',.7],['kI',.25],['kD',.5]].map(([k,v],i)=>t(50,34+19*i,k,15,C,'middle')+L(`M66 ${29+19*i}H128`,GRIS,4)+O(66+62*v,29+19*i,6.5,AZ,'#fff',2)).join(''),
iAuto=R(34,18,76,58,'none',GRIS,4,3)+L('M72 18V76',GRIS,2)+ruta('M46 64C50 34 66 32 74 46S92 60 98 32',98,32);
const D26='codonde26',D25='codonde25';
FIG[D26]=['-8 -8 464 660',()=>fondo(464,660)+T(2,22,'On the robot',19,C,'start',600)+
L('M338 112Q372 66 432 74','#f0c000',7,'class="pelotas" stroke-dasharray="1 17"')+bola(434,74,10)+L('M24 302H424',C,4)+hura(44,92,1.4)+fl('M196 326H128',118,326,180)+
marca(D26,1,212,84,'Turret|and shooter')+marca(D26,2,314,34,'Shooting on|the move')+marca(D26,3,12,212,'Intake')+marca(D26,4,94,112,'Spindexer|and jams')+marca(D26,5,416,152,'Vision','middle')+
T(2,372,'Only in the code',19,C,'start',600)+
ficha(D26,6,0,386,'Buttons',iCtrl({A:AMA,B:AMA,LB:AMA}))+
ficha(D26,7,153,386,'When it|shoots',R(36,14,86,22,'#d9dadb',BR,4,2)+t(79,30,'IDLE',15,'#111')+tri(79,45,90,C,7)+R(36,54,86,22,VER,'none',4)+t(79,70,'SHOOTING',14.5))+
ficha(D26,8,306,386,'Drive to|a position',ruta('M44 64C60 20 84 74 104 40',112,30)+R(28,56,24,18,ROJO,'#7d150d',3,2)+L('M112 30V12',C,3)+`<path d="M112 12l18 7-18 7z" fill="${VER}"/>`)+
ficha(D26,9,0,520,'Numbers',iNum)+ficha(D26,10,153,520,'Autos',iAuto)+
ficha(D26,11,306,520,'Explained',`<path d="M71 26Q54 14 34 20V70Q54 64 71 76Q88 64 108 70V20Q88 14 71 26z" fill="#fff" stroke="#444" stroke-width="3" stroke-linejoin="round"/>`+L('M71 26V76','#444',3)+L('M44 34L60 38M44 46L60 50M98 34L82 38M98 46L82 50',GRIS,3.5))];
FIG[D25]=['-8 -8 464 540',()=>fondo(464,540)+T(2,22,'On the robot',19,C,'start',600)+L('M4 314H440',C,4)+
R(16,140,15,174,'#8c6bb1','#4b3468',3,2.5)+L('M24 206L62 188M24 270L62 252','#8c6bb1',9)+O(56,222,20,'#3fb8a3','#1f6b5e',3)+R(6,272,38,38,'#fff','#333',3,2.5)+R(13,279,24,24,'#111','none',1)+R(19,285,6,6,'#fff','none',0)+R(27,293,6,6,'#fff','none',0)+
reef(110,112,1.35,14)+L('M156 230L52 290',VER,4,'stroke-dasharray="2 9"')+L('M276 70L288 58',C,3)+
marca(D25,1,300,50,'Elevator|and claw')+marca(D25,2,16,104,'Scoring|coral')+marca(D25,3,84,196,'Algae')+marca(D25,4,20,340,'Lining up')+marca(D25,5,340,112,'Climber|and funnel')+marca(D25,6,338,340,'Swerve')+
T(2,384,'Only in the code',19,C,'start',600)+ficha(D25,7,0,398,'Buttons',iCtrl({A:AMA,X:AMA,RB:AMA}))+ficha(D25,8,153,398,'Numbers',iNum)+ficha(D25,9,306,398,'Autos',iAuto)];
// ---- controles. Cada renglón: [botón, texto]. n:1 es el que se queda prendido
const DIR={arriba:-90,abajo:90,izq:180,der:0},
icono=(k,x,y)=>k in DIR?R(x-15,y-15,30,30,AMA,'#111',6,2)+tri(x,y,DIR[k],'#111',9):/^[LR]B$/.test(k)?R(x-20,y-14,40,28,AMA,'#111',8,2)+t(x,y+6.5,k,18,'#111'):/start|back/.test(k)?R(x-24,y-14,48,28,AMA,'#111',14,2)+t(x,y+6,k=='start'?'Start':'Back',16.5,'#111'):/^[lr]$/i.test(k)?O(x,y,17,'#111','#777',2)+O(x,y,10,AMA,'#111',1.5)+(k=='l'||k=='r'?L(`M${x} ${y-34}V${y-22}`,'var(--blue)',4)+tri(x,y-17,90,'var(--blue)',7):''):O(x,y,16,AMA,'#111',2)+t(x,y+7,k,20,'#111'),
alto=f=>f.reduce((a,[k,s,n])=>a+Math.max(42,(nl(s)+(n?1:0))*21+12+(/^[lr]$/.test(k)?6:0)),6),
cuadro=(x,y,w,f,z=17)=>{let q=y+3,b=R(x,y,w,alto(f),'var(--bg)',C,10,2.5);f.forEach(([k,s,n],i)=>{const m=nl(s)+(n?1:0),h=Math.max(42,m*21+12+(/^[lr]$/.test(k)?6:0)),c=q+h/2;if(i)b+=L(`M${x+8} ${q}H${x+w-8}`,'var(--line)',2);b+=icono(k,x+30,c+(/^[lr]$/.test(k)?8:0))+ren(x+(/start|back/.test(k)?63:58),c-(m-1)*10.5+6,s,z,C,'start',500,21/z)+(n?ren(x+58,c+(m-1)*10.5+6,'Stays on!',z,'var(--red)','start',600):'');q+=h});return b},
guia=(d,x,y)=>L(d,'var(--bg)',8)+L(d,AZ,4)+O(x,y,5.5,AZ,'#fff',2),
prende=c=>Object.fromEntries([...(c.top||[]),...(c.cruz||[]),...(c.letras||[]),...['LB','RB','L','R'].filter(k=>c[k]).map(k=>[k=='L'||k=='R'?k:k])].map(([k])=>[k,AMA])),
xb=(x,y,s,on)=>P.control(x,y,s,on)+['LB','RB'].map((k,i)=>on[k]==AMA?t(x+(i?174:66)*s,y+8*s,k,16*s,'#111'):'').join(''),
aro=(x,y,r)=>O(x,y,r,'none',AZ,4);
const mando=(n,c)=>{const on=prende(c),tit=(x)=>`<text x="${x}" y="25" font-size="25" font-weight="600" fill="${C}">${c.ano} · ${tr(c.quien)}</text>`,
stick=k=>[[c[k+'p']?k.toLowerCase():k,c[k]]],pto=(x)=>`<text x="${x}" y="24" font-size="17" fill="var(--mut)" text-anchor="end" font-weight="500">USB, ${tr('port')} ${c.puerto}</text>`;
on.L=c.L?AMA:0;on.R=c.R?AMA:0;for(const k in on)if(!on[k])delete on[k];
const cel=()=>{const s=1.5,X=v=>44+v*s;let y=42,b='',g='';const top=c.top,n=top.length,hT=Math.max(...top.map(f=>alto([f]))),hB=Math.max(alto([['LB',...c.LB]]),alto([['RB',...c.RB]])),yT=y,yB=y+hT+14,yc=yB+hB+62,Y=v=>yc+v*s;
if(n==1){b+=cuadro(94,yT,260,[top[0]]);const bx=X(top[0][0]=='start'?136:104);g+=guia(`M${bx} ${yT+hT}V${Y(50)}`,bx,Y(50))}else top.forEach(([k],i)=>{b+=cuadro(i*230,yT,218,[top[i]]);const bx=X(k=='start'?136:104);g+=guia(`M${bx} ${yT+alto([top[i]])}V${Y(50)}`,bx,Y(50))});
b+=cuadro(0,yB,190,[['LB',...c.LB]])+cuadro(258,yB,190,[['RB',...c.RB]]);g+=guia(`M62 ${yB+alto([['LB',...c.LB]])}V${Y(5)}H${X(38)}`,X(39),Y(5))+guia(`M386 ${yB+alto([['RB',...c.RB]])}V${Y(5)}H${X(202)}`,X(201),Y(5));
let yi=yc+246,yd=yi;
if(c.cruz){b+=cuadro(16,yi,204,c.cruz);g+=aro(X(88),Y(92),47)+guia(`M${X(88)} ${Y(92)+47}V${yi}`,X(88),Y(92)+47);yi+=alto(c.cruz)+12}
if(c.L){const f=stick('L'),h=alto(f);b+=cuadro(16,yi,204,f);g+=guia(`M${X(52)} ${Y(54)}H4V${yi+h/2}H16`,X(52),Y(54))}
if(c.R){const f=stick('R');b+=cuadro(228,yd,204,f);g+=guia(`M${X(150)} ${Y(98)}V${yd}`,X(150),Y(98));yd+=alto(f)+12}
if(c.letras){const h=alto(c.letras);b+=cuadro(228,yd,204,c.letras);g+=aro(X(182),Y(53),52)+guia(`M${X(182)+52} ${Y(53)}H444V${yd+h/2}H432`,X(182)+52,Y(53))}
return tit(2)+pto(446)+xb(44,yc,s,on)+g+b};
const H=()=>{const hT=Math.max(...c.top.map(f=>alto([f]))),hB=Math.max(alto([['LB',...c.LB]]),alto([['RB',...c.RB]])),yc=42+hT+14+hB+62+246;return 16+yc+Math.max((c.cruz?alto(c.cruz)+12:0)+(c.L?alto(stick('L')):0),(c.R?alto(stick('R'))+12:0)+(c.letras?alto(c.letras):0))};
const lap=()=>{const s=1.5,X=v=>312+v*s,hT=Math.max(...c.top.map(f=>alto([f]))),yc=hT+76,Y=v=>yc+v*s;let b='',g='';
c.top.forEach(([k],i)=>{const m=c.top.length==1,x=m?372:304+i*194;b+=cuadro(x,0,m?240:182,[c.top[i]],16);const bx=X(k=='start'?136:104);g+=guia(`M${bx} ${alto([c.top[i]])}V${Y(50)}`,bx,Y(50))});
const col=(fs,x,lado)=>{let y=46;fs.filter(Boolean).forEach(([f,bx,by,r])=>{const h=alto(f);b+=cuadro(x,y,262,f,18);g+=guia(`M${lado?x:x+262} ${y+h/2}H${lado?x-14:x+276}L${bx} ${by}`,bx,by)+(r?aro(...r):'');y+=h+16});return y};
const a=col([[[['LB',...c.LB]],X(38),Y(5)],c.L&&[stick('L'),X(52),Y(54)],c.cruz&&[c.cruz,X(88)-47,Y(92),[X(88),Y(92),47]]],0,0),d=col([[[['RB',...c.RB]],X(202),Y(5)],c.letras&&[c.letras,X(182)+52,Y(53),[X(182),Y(53),52]],c.R&&[stick('R'),X(156),Y(94)]],722,1);
return[tit(2)+pto(984)+xb(312,yc,s,on)+g+b,Math.max(a,d,yc+240)]};
Object.defineProperty(FIG,n,{enumerable:true,configurable:true,get:()=>[`-8 -8 464 ${H()}`,()=>fondo(464,H())+cel()]});
const hl=lap()[1]+8;WIKI.forma(n,{lap:[`-8 -8 1000 ${hl}`,()=>fondo(1000,hl)+lap()[0]]})};
mando('copiloto26',{ano:2026,quien:'Driver',puerto:0,top:[['start','Resets which way|is forward']],LB:['Fast to a|saved position'],RB:['Precisely to a|saved position'],L:'Moves the robot',R:'Turns the robot',cruz:[['arriba','Fast to another|saved position']],letras:[['A','Brakes with the|wheels in an X'],['B','Points the wheels|with the stick']]});
mando('cooperador26',{ano:2026,quien:'Operator',puerto:1,top:[['start','Spindexer backwards,|shooter and kicker go on']],LB:['Idle: aims but|doesn’t shoot',1],RB:['Shooting',1],L:'Aims up to 10°|to each side|while shooting',cruz:[['arriba','Spits out'],['izq','Raises the intake'],['abajo','Collects']],letras:[['Y','Shoots without|the checks'],['X','Spindexer|backwards'],['A','Shakes the|intake']]});
mando('copiloto25',{ano:2025,quien:'Driver',puerto:0,top:[['back','Resets the gyro'],['start','Hold: uses the|front of the robot']],LB:['Climber:|climbs'],RB:['Climber:|reverse'],L:'Moves the robot',R:'Turns the robot',letras:[['X','Reef, left'],['Y','Reef, center'],['B','Reef, right']]});
mando('cooperador25',{ano:2025,quien:'Operator',puerto:1,top:[['back','Grips with|the claw'],['start','Scores in|the net']],LB:['Removes|high algae'],RB:['Removes|low algae'],L:'Press: zeroes|the encoders',Lp:1,R:'Press: lowers|the elevator',Rp:1,cruz:[['arriba','Picks up algae'],['izq','Releases coral'],['der','Takes in coral'],['abajo','Releases algae']],letras:[['A','Coral on L1'],['B','Coral on L2'],['Y','Coral on L3'],['X','Coral on L4']]});
const mono=(x,y,s,z,c)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" font-weight="500" xml:space="preserve">${s}</text>`;
// ---- se puede mover solo: LB y RB quedan prendidos aunque se deshabilite
const estado=(x,n,e,c,d)=>R(x,0,140,190,'var(--bg)',C,10,2.5)+R(x+8,8,124,42,c,'none',7)+ren(x+70,nl(e)>1?26:35,e,17,'#fff','middle',600,1.05)+sinLetras(P.control(x+26,92,.37,{LB:ROJO,RB:ROJO}))+[x+50.5,x+90.4].map(X=>`<circle class="slow" cx="${X}" cy="93.5" r="17" fill="none" stroke="var(--red)" stroke-width="4"/>`).join('')+ren(x+70,164,d,16.5,'var(--red)','middle',600,1.1),
gira=(d,x,y,r)=>L(d,'var(--red)',6)+tri(x,y,r,'var(--red)',13);
FIG.comueve=['-8 -8 464 566',()=>fondo(464,566)+estado(0,1,'Enabled',VER,'LB and RB|on')+estado(154,2,'Disabled','#55575a','they are|still on')+estado(308,3,'Enabled|again',ROJO,'it moves|by itself')+tri(147,96,0,C,9)+tri(301,96,0,C,9)+
L('M30 456H380',C,4)+hura(62,246,1.4,1)+L('M160 212H290L316 268','var(--red)',2.5)+L('M328 269A25 25 0 1 1 303 296','#fff',9)+gira('M328 269A25 25 0 1 1 303 296',303,292,-90)+L('M196 240H222L262 318','var(--red)',2.5)+L('M264 322Q314 344 362 322','#fff',9)+gira('M264 322Q314 344 362 322',366,319,-30)+L('M352 262Q388 218 430 230','#f0c000',7,'class="pelotas" stroke-dasharray="1 17"')+bola(432,232,10)+gira('M52 366V396',52,402,90)+
ren(4,218,'Shooter spins',18,'var(--red)','start',700)+ren(4,246,'Turret moves',18,'var(--red)','start',700)+ren(446,214,'It can shoot',18,'var(--red)','end',700)+ren(4,330,'Intake|drops',18,'var(--red)','start',700)+P.mal(414,384)+ren(414,424,'Hands|off',20,'var(--red)','middle',700)+
R(0,474,448,74,'#e3f3e6',VER,10,3)+P.bien(28,511)+ren(56,505,'Turn off LB and RB before you disable,|or restart the code',18.5,'#111','start',600,1.3)];
// ---- la compuerta: las dos condiciones y las tres combinaciones
const torr=(x,y,ok,s=1)=>G(x,y,s,O(0,0,24,'#4a4d51','#111',3)+`<g transform="rotate(${ok?0:-34})">${R(-8,-40,16,44,PL,BR,3,2.5)}</g>`+O(0,0,8,'#2f6d73','#111',2)),
reloj=(x,y,ok,s=1)=>G(x,y,s,L('M-34 8A35 35 0 1 1 34 8',GRIS,9)+L('M22-26A35 35 0 0 1 34 8',VER,9)+L(ok?'M0 0L27-9':'M0 0L-22-18',C,5)+O(0,0,6,C)),
fila=(y,a,b)=>{const ok=a&&b;return R(0,y,448,86,'var(--bg)',ok?VER:'var(--line)',10,ok?4:2.5)+torr(44,y+52,a,.8)+(a?P.bien(92,y+43):P.mal(92,y+43))+ren(124,y+51,'+',26,C,'middle',600)+reloj(168,y+52,b,.8)+(b?P.bien(225,y+43):P.mal(225,y+43))+tri(258,y+43,0,C,9)+
(ok?bola(284,y+56,11)+L(`M300 ${y+48}Q320 ${y+34} 340 ${y+32}`,'#f0c000',6,'class="pelotas" stroke-dasharray="1 13"')+R(308,y+8,9,16,VER,'none',2)+R(308,y+68,9,12,VER,'none',2):bola(284,y+44,11)+R(306,y+8,11,70,'#b3261e','none',2))+ren(ok?352:332,y+50,ok?'It goes!':'Waits',ok?22:20,ok?'var(--grn)':C,'start',600)};
FIG.copuerta=['-8 -8 464 512',()=>fondo(464,512)+
R(0,0,216,206,'var(--bg)',C,10,2.5)+ren(108,28,'Turret',20,C,'middle',600)+`<path d="M108 152L92 52H124z" fill="#1b7a3c" opacity=".3"/>`+L('M108 152L92 52M108 152L124 52',VER,3,'stroke-dasharray="7 6"')+O(108,48,9,AMA,'#111',2.5)+torr(108,152,1,1)+ren(108,196,'less than 2°',18,'var(--grn)','middle',600)+
R(232,0,216,206,'var(--bg)',C,10,2.5)+ren(340,28,'Shooter',20,C,'middle',600)+reloj(340,128,1,1.75)+ren(340,190,'reached its speed',18,'var(--grn)','middle',600)+O(224,104,17,'var(--hero)','var(--bg)',4)+T(224,112,'+',26,'var(--heroink)','middle',600)+
fila(220,0,1)+fila(314,1,0)+fila(408,1,1)];
// ---- tres notas del código de Laguna
WIKI.pasos('conotas',[
()=>R(14,20,72,42,AMA,'#111',20,2.5)+t(50,48,'Start',24,'#111')+
O(78,124,40,PL,BR,3)+[0,60,120].map(a=>`<path d="M42 124H114" stroke="${BR}" stroke-width="3" transform="rotate(${a} 78 124)"/>`).join('')+fl('M116 88A54 54 0 0 0 40 86',36,92,130)+ren(78,182,'backwards',18,C,'middle',600)+
L('M286 92L204 140',PL,12)+O(200,142,14,'#333',C,3)+L('M196 84Q184 98 188 114M224 160Q240 166 254 158','var(--mut)',4,'stroke-dasharray="3 8"')+P.mal(232,60)+ren(222,182,'does not shake',18,'var(--red)','middle',600),
()=>`<g opacity=".5">${L('M132 78V34Q132 18 148 18V30',NEG,13)+L('M132 78V34Q132 18 148 18V30','#aaa',6)}</g>`+R(26,68,136,36,ROJO,'#7d150d',6,3)+t(84,93,'2283',21)+rueda(54,108,14)+rueda(134,108,14)+P.mal(170,44)+ren(228,72,'off',22,'var(--red)','middle',700)+ren(228,96,'at Laguna',19,C,'middle',500)+R(20,136,260,40,'#141414','#8c8c8c',7,2.5)+mono(34,162,'//s_Climber = …',18,'#7fd18f'),
()=>P.ventana(14,10,272,172,'Dashboard',ren(14,30,'Auto Mode',19,'#111','start',600)+R(12,40,248,34,'#fff',AMA,6,4)+t(24,63,'None',18,'#111','start')+ren(214,63,'no auto',16,'#b3261e','end',600)+tri(240,57,90,'#111',8)+R(12,78,248,62,'#f4f4f4','#999',4,2)+R(14,80,244,29,'#ffe9a3','none',2)+t(24,101,'AUTO 2',18,'#111','start')+t(24,131,'AUTO 3',18,'#111','start'))+P.cursor(206,118,1)],'',1);
// ---- 2025: siempre AUTO 2
FIG.coauto2=['-8 -8 464 292',()=>fondo(464,292)+R(0,0,448,72,'#141414','#8c8c8c',8,3)+mono(14,27,'RobotContainer.java',15.5,'#b5b5b5')+mono(14,55,'new PathPlannerAuto(',17.5,'#f4f4f4')+R(229,37,92,27,AMA,'none',4)+mono(234,56,'"AUTO 2"',17.5,'#111')+mono(326,55,');',17.5,'#f4f4f4')+
L('M275 72V96',C,4)+tri(275,98,90,C,9)+R(120,110,310,52,'var(--bg)',C,10,2.5)+t(138,143,'AUTO 2',21,C,'start')+ren(226,142,'always the same',18,'var(--red)','start',600)+reef(4,102,.44)+
ren(2,196,'To change it:',19,C,'start',600)+
[['Edit the name',0],['Deploy again',232]].map(([s,x],i)=>R(x,208,216,58,'var(--bg)',C,10,2.5)+num(x+24,237,i+1,14)+ren(x+46,243,s,17.5,C,'start',500)).join('')+tri(224,237,0,C,9)];
// ---- 2024: qué hay en cada repositorio
WIKI.pasos('coocelote',[
()=>ocel(-6,4,.82)+P.commit(240,46,VER,17)+ren(240,92,'Feb 28',22,C,'middle',600)+L('M262 46H292','var(--mut)',5,'stroke-dasharray="1 10"')+R(12,140,276,42,'var(--soft)','none',7)+P.mal(34,161)+ren(60,168,'Laguna, Bayou: missing',19,C,'start',600),
()=>ocel(-6,4,.82)+P.commit(240,46,VER,17)+ren(240,92,'October',22,C,'middle',600)+ren(240,116,'study it',19,'var(--grn)','middle',600)+[['climber',10,86],['lights',104,68],['long shots',180,110]].map(([n,x,w])=>R(x,140,w,40,AMA,'#6d5205',7,2)+ren(x+w/2,166,n,n=='long shots'?16.5:18,'#111','middle',600)).join('')],'',1);
// ---- qué cambió: una columna por año
const col=(i,y,b)=>G(152*i,y,1,R(0,0,144,118,'var(--bg)','var(--line)',8,2.5)+b),
tit2=(y,s)=>ren(2,y,s,19,C,'start',600),
llanta=(x,y,r)=>`<g transform="translate(${x} ${y})rotate(${r})">${R(-6,-13,12,26,'#333','#999',4,2)}</g>`,
sw=c=>R(44,14,56,56,'none',c,6,4)+[[44,14],[100,14],[44,70],[100,70]].map(([x,y],i)=>llanta(x,y,[-30,-30,-30,-30][i])).join('')+tri(72,42,-90,c,9),
pie=(s,z=15.5)=>ren(72,nl(s)>1?92:104,s,z,C,'middle',500,1.1);
FIG.cocambio=['-8 -8 464 750',()=>fondo(464,750)+['2024','2025','2026'].map((a,i)=>R(152*i,0,144,34,'var(--hero)','none',8)+T(152*i+72,24,a,21,'var(--heroink)','middle',600)).join('')+
tit2(60,'Swerve')+[GRIS,GRIS,VER].map((c,i)=>col(i,70,G(12,1,.84,sw(c))+(i<2?ren(72,92,'template',15.5,C,'middle')+T(72,109,'BaseTalonFXSwerve',15,C):ren(72,92,'generated',15.5,C,'middle')+T(72,109,'Phoenix Tuner X',15,C)))).join('')+
tit2(214,'Vision')+col(0,224,P.limelight(38,24,.78)+pie('1 to aim'))+col(1,224,P.limelight(8,24,.72)+P.limelight(74,24,.72)+pie('2 to line up'))+col(2,224,P.limelight(8,20,.72)+P.camara(88,18,.8)+pie('knows where|it is'))+
tit2(368,'Logic')+[0,1].map(i=>col(i,378,[0,1,2].map(k=>O(34,18+24*k,9,AMA,'#111',2)+L(`M46 ${18+24*k}H84`,C,3)+R(88,9+24*k,26,18,AZ,'none',4)).join('')+pie('1 button,|1 command'))).join('')+col(2,378,R(46,24,52,34,VER,'#0e4a23',8,3)+[[20,18],[20,64],[124,18],[124,64]].map(([x,y])=>L(`M72 41L${x} ${y}`,C,3)+O(x,y,9,AMA,'#111',2)).join('')+R(46,24,52,34,VER,'#0e4a23',8,3)+[60,72,84].map(x=>O(x,41,4,'#fff')).join('')+pie('1 brain for|everything'))+
tit2(522,'Autos')+col(0,532,G(6,-8,.92,iAuto)+T(72,106,'PathPlanner',15.5,C))+col(1,532,G(6,-8,.92,iAuto)+R(92,36,34,28,ROJO,'#7d150d',4,2.5)+L('M99 36V28Q109 14 119 28V36',C,4)+pie('fixed in|the code'))+col(2,532,G(-14,-8,.92,iAuto)+R(92,18,46,16,'#fff','#444',3,2)+R(92,34,46,16,AMA,'#444',3,2)+R(92,50,46,16,'#fff','#444',3,2)+pie('chosen on|dashboard'))+
tit2(676,'WPILib')+['2024.1.1','2025.2.1','2026.2.1'].map((v,i)=>R(152*i,686,144,48,'var(--bg)',i==2?VER:'var(--line)',8,i==2?4:2.5)+T(152*i+72,717,v,20,C,'middle',600)).join('')];
// ---- ábrelo en tu laptop
const mas=(x,y)=>ren(x,y,'+',22,C,'middle',600);
WIKI.pasos('coabrir',[
()=>P.ventana(14,40,272,166,'GitHub',P.boton(150,12,'Code',108,VER,34)+tri(242,29,90,'#fff',6)+R(24,56,234,72,'#fff','#999',7,2.5)+t(38,80,'HTTPS',16,'#111','start')+L('M38 88H92',NAR,4)+R(36,96,176,26,'#f4f4f4','#999',4,2)+mono(43,114,'https://github…',15.5,'#111')+R(218,94,30,30,AMA,'#111',5,2)+R(225,101,11,13,'none','#111',2,2)+R(230,106,11,13,AMA,'#111',2,2))+P.cursor(250,156,1),
()=>P.tecla(50,28,'Ctrl',62,46,1)+mas(124,58)+P.tecla(136,28,'Shift',72,46,1)+mas(220,58)+P.tecla(232,28,'P',46,46,1)+P.ventana(14,92,272,112,'WPILib VS Code',R(10,8,252,31,'#fff',AZ,4,3)+mono(20,29,'>Git: Clone',17,'#111')+R(10,44,252,31,'#ffe9a3','none',3)+mono(20,65,'https://github.com/…',15.5,'#111')),
()=>`<g transform="translate(83 22)scale(.75)">${P.mal(0,0)}</g><g transform="translate(208 22)scale(.75)">${P.bien(0,0)}</g>`+[['2026','SwerveWithPathPlanner'],['2025','Panteras FRC 2025'],['2024','Bobot2024']].map(([a,n],i)=>{const y=40+58*i;return t(30,y+32,a,18,C)+P.carpeta(60,y+7,.55,'','#b9babc')+tri(113,y+25,0,C,6)+`<path d="M122 ${y+4}q0-4 4-4h30l8 8h124q6 0 6 6v32q0 6-6 6H128q-6 0-6-6z" fill="#fbeab0" stroke="#a98000" stroke-width="3" stroke-linejoin="round"/>`+t(208,y+35,n,n.length>18?15:17,'#111')}).join(''),
()=>[2024,2025,2026].map((a,i)=>R(18+92*i,46,80,66,i==2?VER:'#55575a',i==2?'#fff':'#8c8c8c',9,3)+t(58+92*i,72,'WPILib',17)+t(58+92*i,98,a,20)).join('')+L('M242 118V136',VER,5)+tri(242,137,90,VER,9)+R(112,148,176,48,'#fff',VER,8,3.5)+ren(200,178,'Hurakán 2026',20,'#111','middle',600)+P.bien(88,172)],'n',1,216);
// ---- pretemporada y pruebas: qué trae cada repositorio y qué le falta
const chasis=(x,y,s=1)=>G(x,y,s,R(0,0,64,64,'none',ROJO,6,6)+[[0,0],[64,0],[0,64],[64,64]].map(([a,b])=>`<g transform="translate(${a} ${b})rotate(-30)">${R(-7,-14,14,28,'#333','#aaa',4,2)}</g>`).join('')+tri(32,30,-90,AZ,11)),
abajo=(s,c=C,z=19)=>ren(150,182,s,z,c,'middle',600);
WIKI.pasos('coextra',[
()=>P.ventana(12,10,164,132,'Sim',chasis(26,22,.72)+P.bien(50,88)+`<g opacity=".4">${R(104,20,38,18,'#777','#333',3,2)+R(116,38,12,28,'#777','#333',2,2)}</g>`+P.mal(123,88))+R(188,22,100,38,'#fff','#444',6,2.5)+t(238,49,'6328',25,'#b3261e')+L('M200 41H276','#b3261e',4)+fl('M238 66V82',238,90,90)+R(188,106,100,38,VER,'#fff',6,2.5)+t(238,133,'2283',25)+abajo('Hurakán, AdvantageKit'),
()=>P.sc(14,24,.78)+P.laptop(176,16,.56,G(48,22,.8,chasis(0,0,.7)))+R(14,114,150,32,'#55575a','none',16)+ren(89,136,'draft',18,'#fff','middle',600)+P.mal(206,122)+`<g transform="translate(230 96)scale(.32)">${P.carro(0,30,1)}</g>`+abajo('not tested on a robot','var(--red)'),
()=>hura(8,30,.72)+R(196,34,84,48,'#e8eaec','#444',18,3)+R(204,44,68,24,'#26282b','#111',9,2)+O(220,56,5,'#2d64b8')+O(256,56,5,'#2d64b8')+L('M238 84V126H182',C,5)+P.mal(238,111)+abajo('QuestNav: not connected'),
()=>reef(24,40,.72)+chasis(212,60,.7)+abajo('Elevator, claw, new swerve'),
()=>chasis(26,62,.72)+L('M84 76C120 20 150 130 186 64',AZ,5,'stroke-dasharray="1 11"')+O(188,60,7,VER,'#fff',2)+P.limelight(204,24,.86)+O(232,112,16,'#2f6d73','#111',3)+O(232,112,5,'#ddd')+O(264,112,16,'#333','#111',3)+O(264,112,5,'#ddd')+abajo('Base, vision, tests'),
()=>P.control(12,36,.6,{A:AMA})+fl('M162 84H174',178,84)+P.talon(200,56,.92)+L('M208 46A40 24 0 0 1 268 40',AZ,5)+tri(272,42,35,AZ,9)+abajo('Tests motors')],'',1);
WIKI.pinta();
}
