// Dibujos de la página Motores. Medidas y números: WCP, CTRE y REV. Luces: CTRE (Talon FX) y REV (SPARK MAX y Flex).
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,G,t,cab,cob,par,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P;
Object.assign(ES,{"Top torque, N·m":"Fuerza máxima, N·m","Turns per minute":"Vueltas por minuto","Talon FX inside":"Talon FX adentro","SPARK Flex, bolted on":"SPARK Flex, atornillado","SPARK MAX, separate":"SPARK MAX, aparte","4 screws":"4 tornillos","Back":"Atrás","Side":"De lado","Fixed wires":"Cables fijos","Narrower":"Más angosto","No wires":"Sin cables","screws":"tornillos","1.5 seconds":"1.5 segundos","4 seconds":"4 segundos",
"No power":"Sin corriente","No CAN":"Sin CAN","CAN yes, code no":"CAN sí, código no","Good, disabled":"Bien, deshabilitado","Enabled, stopped":"Habilitado, quieto","Forward":"Adelante","Reverse":"Reversa","At its limit":"En su límite","Too hot":"Muy caliente","Damaged":"Dañado","both off":"las dos apagadas","red, taking turns":"rojo, se turnan","orange, taking turns":"naranja, se turnan","orange, together":"naranja, juntas","orange, steady":"naranja fijo","green, together":"verde, juntas","red, together":"rojo, juntas","red, short flashes":"rojo, destellos cortos","orange, short flashes":"naranja, destellos cortos","red and orange":"rojo y naranja",
"Disabled":"Deshabilitado","magenta or cyan, slow":"magenta o cian, lento","magenta or cyan, steady":"magenta o cian, fijo","green, fast":"verde, rápido","red, fast":"rojo, rápido","white and green, or red":"blanco y verde, o rojo","It is in Brushed":"Está en Brushed","yellow or blue":"amarillo o azul","Only USB, no 12 V":"Solo USB, sin 12 V","blue and orange":"azul y naranja","CAN fault":"Falla de CAN","red and yellow":"rojo y amarillo","Encoder cable":"Cable del encoder","orange and magenta":"naranja y magenta","Short or too much current":"Corto o mucha corriente","orange and cyan":"naranja y cian",
"Swerve, drive":"Swerve, avance","Swerve, steering":"Swerve, giro","Intake, pivots":"Intake, pivotes","Intake, rollers":"Intake, rodillos","Turret":"Torreta","Kicker roller":"Rodillo del kicker","Not in the code":"No está en el código","factory":"de fábrica","What REV suggests":"Lo que recomienda REV","Jammed NEO 550":"NEO 550 atorado","burns in 2 s":"se quema en 2 s","burns in 5.5 s":"se quema en 5.5 s","burns in 27 s":"se quema en 27 s","220 s and still alive":"220 s y sigue vivo","Relay":"Relevador","Factory":"De fábrica"});
const N1='#1b1b1d',ma='#ff4fd8',ci='#31d7e8',ro='#ff3b2f',na='#ff8a1f',ye='#ffd92e',ve='#39c463',az='#4b86ff',bl='#ffffff',
bk=(d,w=9)=>cab(d,NEG,w),wh=(d,w=9)=>L(d,'#555',w+4,'style="stroke-linecap:butt"')+L(d,'#f4f4f4',w,'style="stroke-linecap:butt"'),
torx=(x,y,r,c='#c9c9c9')=>O(x,y,r,c,'#000',1.5)+L([0,60,120].map(a=>{const u=r*.5*Math.cos(a*Math.PI/180),v=r*.5*Math.sin(a*Math.PI/180);return`M${x-u} ${y-v}L${x+u} ${y+v}`}).join(''),'#333',Math.max(1.6,r*.18)),
// motores de lado, a escala: 1 unidad = 1 mm. El origen es el centro de la cara, la flecha sale a la izquierda
lado={
x60:(x,y,s,c=1)=>G(x,y,s,(c?cab('M74 -12H92',ROJO,5)+bk('M74 12H92',5):'')+R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-30,75,60,N1,GRIS,5,2)+R(0,-30,8,60,'#55575a','none',4)+R(62,-29,4,58,AZ,'none',0)+t(35,-2,'KRAKEN',11)+t(35,13,'X60',13)),
x44:(x,y,s,c=1)=>G(x,y,s,(c?cab('M74 -9H92',ROJO,5)+bk('M74 9H92',5):'')+R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-22,75,44,N1,GRIS,5,2)+R(0,-22,8,44,'#55575a','none',4)+R(62,-21,4,42,AZ,'none',0)+t(35,-1,'KRAKEN',11)+t(35,13,'X44',13)),
falcon:(x,y,s,c=1,w=106)=>G(x,y,s,(c?cab(`M88 -13H${w}`,ROJO,5)+bk(`M88 -4H${w}`,5)+L(`M88 6H${w}`,AM,3)+L(`M88 13H${w}`,VE,3):'')+R(60,-22,30,44,'#111',GRIS,3,2)+[67,73,79].map(X=>L(`M${X} -19V19`,'#555',1.5)).join('')+R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-30,64,60,'#26282b',GRIS,5,2)+R(0,-30,8,60,'#55575a','none',4)+t(36,-1,'FALCON',12,'#6fd08a')+t(36,14,'500',13,'#6fd08a')),
motorv:(x,y,s)=>G(x,y,s,R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-30,46,60,N1,GRIS,5,2)+R(0,-30,8,60,'#55575a','none',4)+t(26.5,3,'VORTEX',8)),
flex:(x,y,s,w=16)=>G(x,y,s,cab(`M32 -12H${34+w}`,ROJO,5)+bk(`M32 0H${34+w}`,5)+L(`M32 11H${34+w}`,AM,2.5)+L(`M32 16H${34+w}`,VE,2.5)+R(0,-30,34,60,'#2e2f31',GRIS,4,2)+R(6,-24,22,5,NAR,'none',1)+t(17,2,'SPARK',9)+t(17,13,'FLEX',9,NAR)),
neo:(x,y,s,w=16)=>G(x,y,s,cab(`M56 -14H${58+w}`,ROJO,5)+bk(`M56 -4H${58+w}`,5)+wh(`M56 6H${58+w}`,5)+L(`M56 17H${58+w}`,'#888',3)+R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-30,58,60,N1,GRIS,5,2)+R(0,-30,8,60,'#55575a','none',4)+t(33,6,'NEO',16,NAR)),
n550:(x,y,s,w=16)=>G(x,y,s,cab(`M42 -9H${44+w}`,ROJO,3.6)+bk(`M42 -2H${44+w}`,3.6)+wh(`M42 5H${44+w}`,3.6)+L(`M42 12H${44+w}`,'#888',2.2)+R(-7,-1.6,8,3.2,'#c7c7c7','#444',0,1)+R(0,-17.5,44,35,N1,GRIS,4,2)+R(0,-17.5,6,35,'#55575a','none',3)+t(26,-1,'NEO',10,NAR)+t(26,11,'550',11,NAR))},
vortex=(x,y,s,w)=>lado.motorv(x,y,s)+lado.flex(x+45*s,y,s,w),
// Kraken por atrás: −, CAN H, CAN L y +. o.p: energía, o.c: CAN, o.t: letras
atras=(x,y,r,o={})=>{const X=[-.62,-.2,.2,.62].map(v=>x+v*r),h=o.h??y+r+40,w=r*.17;return `<path d="M${x-r*.94} ${y+r*.34}A${r} ${r} 0 1 1 ${x+r*.94} ${y+r*.34}L${x+r*.6} ${y+r*.86}H${x-r*.6}z" fill="${N1}" stroke="${GRIS}" stroke-width="3" stroke-linejoin="round"/>`+[-.62,-.48,-.34].map(v=>L(`M${x-r*.5} ${y+v*r}H${x+r*.5}`,'#3a3a3d',3)).join('')+
(o.p??1?bk(`M${X[0]} ${y+r*.1}V${h}`,w)+cab(`M${X[3]} ${y+r*.1}V${h}`,ROJO,w)+O(X[0],y+r*.1,r*.18,CU,'#000',1.5)+O(X[3],y+r*.1,r*.18,CU,'#000',1.5):'')+(o.c??1?L(`M${X[1]} ${y+r*.1}V${h}`,'#0008',w*.5+3)+L(`M${X[1]} ${y+r*.1}V${h}`,AM,w*.5)+L(`M${X[2]} ${y+r*.1}V${h}`,'#0008',w*.5+3)+L(`M${X[2]} ${y+r*.1}V${h}`,VE,w*.5):'')+
torx(X[0],y+r*.1,r*.12)+torx(X[3],y+r*.1,r*.12)+torx(X[1],y+r*.1,r*.09)+torx(X[2],y+r*.1,r*.09)+(o.t??1?['−','H','L','+'].map((s,i)=>t(X[i],y-r*.12,s,r*(i%3?.22:.34))).join(''):'')},
// SPARK MAX: caja clara; V+ y V− de un lado, A B C y el encoder del otro
smax=(x,y,s,o={})=>G(x,y,s,(o.v??1?cab(`M-${o.i??26} 18H4`,ROJO,9)+bk(`M-${o.i??26} 42H4`,9):'')+(o.m??1?cab(`M106 21H${110+(o.d??26)}`,ROJO,7)+bk(`M106 34H${110+(o.d??26)}`,7)+wh(`M106 47H${110+(o.d??26)}`,7):'')+R(0,0,110,60,'#e6e7e8','#55575a',5,3)+R(26,9,52,42,'#161616','none',2)+t(52,28,'SPARK',14)+t(52,44,'MAX',14)+t(13,23,'V+',11,'#111')+t(13,47,'V−',11,'#111')+['A','B','C'].map((n,i)=>t(100,25+13*i,n,12,'#111')).join('')+R(82,28,8,20,'#111','#555',1,1)+R(104,3,14,10,'#111','#777',1,1.2)),
sb=(x,y,r=0)=>`<g transform="translate(${x} ${y})${r?'scale(-1 1)':''}">${bk('M-34 -10H2',11)+cab('M-34 10H2',ROJO,11)+R(0,-22,46,44,ROJO,'#7d150d',4,3)+L('M46 -10H54M46 10H54',CU,8)}</g>`,
neoder=()=>`<g transform="translate(284 86)scale(-1.2 1.2)">${R(-20,-4,21,8,'#c7c7c7','#444',1,1)+R(0,-30,58,60,N1,GRIS,5,2)+R(0,-30,8,60,'#55575a','none',4)}</g>`+t(246,93,'NEO',18,NAR),
usb=(x,y)=>L(`M${x-40} ${y}H${x}`,'#555',7)+R(x,y-9,24,18,'#333','#999',3,2)+R(x+24,y-6,13,12,'#c7c7c7','#555',1,1.5),
fuera=(u)=>P.principal(88,12,.92)+sb(48,u?122:140)+sb(252,u?122:140,1)+T(216,66,'OFF',28,'var(--red)','start',700)+(u?usb(94,170)+R(170,158,40,24,'#e6e7e8','#55575a',4,2.5)+R(170,164,9,12,'#111','none',1):''),
llave=(x,y,g=0,c=NAR)=>`<g transform="translate(${x} ${y})rotate(${g})">${R(0,-4,44,8,'#b9bcc0','#555',1,1.5)+R(42,-12,56,24,c,'#7a3a00',8,2.5)}</g>`;
// retrato de familia, a la misma escala
FIG.cual=['-8 -8 464 702',()=>fondo(464,702)+R(8,8,18,14,'var(--red)','none',3)+T(34,21,'Top torque, N·m',16,C,'start')+R(214,8,18,14,'var(--blue)','none',3)+T(240,21,'Turns per minute',16,C,'start')+[['Kraken X60','Talon FX inside',7.1,6000,lado.x60],['Kraken X44','Talon FX inside',4.1,7758,lado.x44],['Falcon 500','Talon FX inside',4.7,6380,lado.falcon],['NEO Vortex','SPARK Flex, bolted on',3.6,6784,(x,y,s)=>vortex(x,y,s,15)],['NEO','SPARK MAX, separate',3.0,5820,(x,y,s)=>lado.neo(x,y,s,24)],['NEO 550','SPARK MAX, separate',.97,11000,(x,y,s)=>lado.n550(x,y,s,24)]].map(([n,c,q,v,d],i)=>{const y=38+108*i;return R(0,y,448,102,'var(--bg)','none',8)+d(28,y+51,1.18)+T(174,y+26,n,20,C,'start',700)+T(174,y+46,c,16,'var(--mut)','start')+R(174,y+56,q*27,13,'var(--red)','none',3)+T(182+q*27,y+68,q==3?'3.0':q,17,C,'start',600)+R(174,y+77,v*.0174,13,'var(--blue)','none',3)+T(182+v*.0174,y+89,v,17,C,'start',600)}).join('')];
// Kraken o Falcon
WIKI.pasos('krakenofalcon',[
()=>lado.falcon(44,92,1.7,1,142)+fl('M172 158V146',172,136,-90,ROJO)+T(172,180,'Narrower',21,'var(--red)','middle',600)+fl('M238 38V48',238,56,90,ROJO)+T(230,28,'Fixed wires',21,'var(--red)','middle',600),
()=>lado.x60(34,92,1.3,0)+atras(218,80,58,{h:164})+T(76,160,'Side',18,'var(--mut)')+T(218,182,'4 screws',21,'var(--red)','middle',600)]
,'',1);
WIKI.pasos('neocual',[
()=>lado.neo(64,95,1.9,40)+L('M14 38V152M6 38h16M6 152h16',AZ,4)+T(150,30,'60 mm',28,AZ,'middle',700),
()=>lado.n550(74,95,1.9,64)+L('M50 62V128M42 62h16M42 128h16',AZ,4)+T(150,30,'35 mm',28,AZ,'middle',700),
()=>vortex(58,86,1.9,40)+T(150,176,'No wires',28,AZ,'middle',700)+fl('M144 152V148',144,142,-90)]
,'');
// conectar un Kraken
WIKI.pasos('conectakraken',[
()=>fuera(),
()=>atras(150,78,68,{c:0,h:190})+T(68,166,'−',44,C,'middle',700)+T(236,166,'+',44,'var(--red)','middle',700),
()=>G(20,0,1,O(66,96,44,CU,'#000',2)+torx(66,96,30))+llave(126,96)+T(196,46,'0.9 N·m',34,C,'middle',700)+T(196,164,'Torx T10',28),
()=>atras(94,78,68,{p:0,h:190})+T(230,64,'0.6 N·m',30,C,'middle',700)+T(230,100,'Torx T8',28)+R(182,122,26,12,AM,'#0006',2,1.5)+T(216,138,'H',26,C,'start',700)+R(182,150,26,12,VE,'#0006',2,1.5)+T(216,166,'L',26,C,'start',700),
()=>atras(150,66,60,{h:152})+fl('M112 152V166',112,172,90)+fl('M188 152V166',188,172,90),
()=>lado.x60(48,95,1.5,0)+G(178,58,1,R(0,0,104,74,'#fff','#333',6,3)+t(52,30,'ID',22,'#555')+t(52,64,'27',34,'#111'))]);
// conectar un SPARK MAX
WIKI.pasos('conectaspark',[
()=>fuera(1),
()=>smax(136,46,1.35,{i:92,m:0})+T(66,56,'V+',30,'var(--red)','middle',700)+T(66,146,'V−',30,C,'middle',700),
()=>smax(8,44,1.2,{v:0,d:60})+neoder()+[['A','var(--red)'],['B',C],['C','var(--mut)']].map(([n,c],i)=>T(96+54*i,172,n,36,c,'middle',700)).join(''),
()=>smax(8,44,1.2,{v:0,d:60})+neoder()+L('M148 53H182V30H232V44','#fff',9)+L('M148 53H182V30H232V44','#333',5.5)+ojo(146,53,17)+T(150,172,'encoder',32,C,'middle',600),
()=>[[ma,ci,'Brushless',1],[ye,az,'Brushed',0]].map(([a,b,n,ok],i)=>{const y=62+72*i;return O(56,y,19,'#222','#999',2)+O(56,y,15,a)+O(100,y,19,'#222','#999',2)+O(100,y,15,b)+T(126,y+9,n,25,C,'start',600)+(ok?P.bien(276,y):P.mal(276,y))}).join('')]);
// SPARK Flex y Vortex
WIKI.pasos('atornillaflex',[
()=>lado.motorv(50,95,1.7)+lado.flex(176,95,1.7,34)+fl('M164 38H152',146,38,180),
()=>vortex(46,86,1.7,46)+[44,128].map(y=>R(122,y-4,58,8,'#d5d7da','#444',1,1.5)+R(178,y-8,12,16,'#d5d7da','#444',2,1.5)).join('')+llave(192,128,0,AZ)+T(150,176,'2 × M3',28,C,'middle',600)]);
// luces: tira de tiempo a escala. seg: lista de [color, inicio, fin] en una vuelta de p ms
const tira=(x,y,w,ms,p,seg,h=13)=>R(x,y,w,h,'#2b2b2d','#777',3,1.5)+Array.from({length:Math.ceil(ms/p)},(_,i)=>seg.map(([c,a,b])=>{const u=(i*p+a)/ms*w,v=Math.min(w,(i*p+b)/ms*w);return u<w&&v>u?`<rect x="${(x+u).toFixed(1)}" y="${y+1}" width="${(v-u).toFixed(1)}" height="${h-2}" fill="${c}"/>`:''}).join('')).join(''),
foco=(x,y,cs,s,b='',r=12)=>O(x,y,r+3,'#222','#999',1.5)+(cs[1]?O(x,y,r,cs[1]):'')+(cs[0]?`<circle ${s?`class="mitad${b}" style="--t:${s}s"`:''} cx="${x}" cy="${y}" r="${r}" fill="${cs[0]}"/>`:''),
A=c=>[[c,0,300]],B=c=>[[c,300,600]];
FIG.lucestalon=['-8 -8 464 706',()=>fondo(464,706)+L('M88 16H222M88 10v12M222 10v12','var(--mut)',2.5)+T(155,10,'1.5 seconds',15,'var(--mut)')+[
['No power','both off',[],[],600,[],[]],['No CAN','red, taking turns',[ro],[ro],600,A(ro),B(ro),1],['CAN yes, code no','orange, taking turns',[na],[na],600,A(na),B(na),1],['Good, disabled','orange, together',[na],[na],600,A(na),A(na)],['Enabled, stopped','orange, steady',[na],[na],0,[[na,0,600]],[[na,0,600]]],['Forward','green, together',[ve],[ve],600,A(ve),A(ve)],['Reverse','red, together',[ro],[ro],600,A(ro),A(ro)],['At its limit','red, short flashes',[ro],[ro],500,[[ro,0,100]],[[ro,400,500]],1],['Too hot','orange, short flashes',[na],[na],500,[[na,400,500]],[[na,0,100]],1],['Damaged','red and orange',[ro,na],[na,ro],600,[[ro,0,300],[na,300,600]],[[na,0,300],[ro,300,600]]]
].map(([n,u,a,b,p,x,z,k],i)=>{const y=30+66*i;return R(0,y,448,60,'var(--bg)','none',8)+foco(24,y+30,a,p/1000)+foco(60,y+30,b,p/1000,k?' b':'')+tira(88,y+13,134,1500,p||600,x)+tira(88,y+34,134,1500,p||600,z)+T(236,y+27,n,18.5,C,'start',700)+T(236,y+48,u,16,'var(--mut)','start')}).join('')];
FIG.lucesspark=['-8 -8 464 640',()=>fondo(464,640)+L('M52 16H212M52 10v12M212 10v12','var(--mut)',2.5)+T(132,10,'4 seconds',15,'var(--mut)')+[
['Disabled','magenta or cyan, slow',[ma],2000,[[ma,0,1000]],[[ci,0,1000]]],['Enabled, stopped','magenta or cyan, steady',[ma],0,[[ma,0,4000]],[[ci,0,4000]]],['Forward','green, fast',[ve],160,[[ve,0,80]]],['Reverse','red, fast',[ro],160,[[ro,0,80]]],['At its limit','white and green, or red',[bl,ve],1000,[[bl,0,500],[ve,500,1000]],[[bl,0,500],[ro,500,1000]]],['It is in Brushed','yellow or blue',[ye],2000,[[ye,0,1000]],[[az,0,1000]]],['Only USB, no 12 V','blue and orange',[az,na],2000,[[az,0,1000],[na,1000,2000]]],['CAN fault','red and yellow',[ro,ye],2000,[[ro,0,1000],[ye,1000,2000]]],['Encoder cable','orange and magenta',[na,ma],2000,[[na,0,1000],[ma,1000,2000]]],['Short or too much current','orange and cyan',[na,ci],2000,[[na,0,1000],[ci,1000,2000]]]
].map(([n,u,a,p,x,z],i)=>{const y=30+60*i;return R(0,y,448,54,'var(--bg)','none',8)+foco(26,y+27,a,p==160?.3:p/1000)+(z?tira(52,y+9,160,4000,p||4000,x)+tira(52,y+31,160,4000,p||4000,z):tira(52,y+17,160,4000,p||4000,x,20))+T(224,y+24,n,18,C,'start',700)+T(224,y+44,u,16,'var(--mut)','start')}).join('')];
// límites de Hurakán
FIG.limites=['-8 -8 464 560',()=>fondo(464,560)+[['Swerve, drive','10, 13, 15, 16',120],['Swerve, steering','11, 12, 14, 17',60],['Intake, pivots','23, 30',60],['Intake, rollers','31, 33',150],['Turret','25',60],['Shooter','27, 29',150],['Kicker','26',0],['Kicker roller','32, NEO',80,1],['Spindexer','28, Vortex',80,1]].map(([n,id,a,f],i)=>{const y=2+60*i,w=a*1.28;return R(0,y,448,54,'var(--bg)','none',8)+T(12,y+24,n,18,C,'start',700)+T(12,y+44,'ID '+id,16,'var(--mut)','start')+(a?`<rect x="180" y="${y+13}" width="${w}" height="28" rx="4" fill="${f?'none':'var(--blue)'}" stroke="${f?'var(--red)':'var(--blue)'}" stroke-width="3" ${f?'stroke-dasharray="7 5"':''}/>`+T(188+w,y+34,a+' A',19,C,'start',700)+(f?T(246+w,y+34,'factory',16,'var(--red)','start',600):''):T(180,y+34,'Not in the code',18,'var(--red)','start',700))}).join('')];
// lo que recomienda REV y el motor atorado
const llama=(x,y,s=1)=>G(x,y,s,'<path d="M0 0C-16-2-18-20-8-30C-8-22-2-22-2-30C-3-40 4-46 8-50C6-38 18-30 16-14C15-5 9 0 0 0z" fill="#ff8a1f" stroke="#b3261e" stroke-width="2"/><path d="M1-3C-7-5-6-14 1-20C3-14 9-13 7-7C6-4 4-3 1-3z" fill="#ffd92e"/>');
FIG.neolimite=['-8 -8 464 466',()=>{const X=a=>112+a*3.2;return fondo(464,466)+T(8,22,'What REV suggests',20,C,'start',700)+[0,20,40,60,80].map(a=>L(`M${X(a)} 44V138`,'var(--line)',2)+T(X(a),160,a+' A',16)).join('')+T(8,72,'NEO 550',19,C,'start',600)+R(X(20),52,64,28,'var(--grn)','none',5)+T(8,118,'NEO',19,C,'start',600)+R(X(40),98,64,28,'var(--grn)','none',5)+L(`M${X(80)} 40V140`,'var(--red)',6)+T(X(80)+8,34,'Factory',17,'var(--red)','end',600)+
T(8,214,'Jammed NEO 550',20,C,'start',700)+[[80,2,'burns in 2 s'],[60,5.5,'burns in 5.5 s'],[40,27,'burns in 27 s'],[20,220,'220 s and still alive']].map(([a,s,n],i)=>{const y=232+54*i,k=a>20;return R(0,y,448,48,'var(--bg)','none',8)+T(14,y+31,a+' A',20,C,'start',700)+R(80,y+10,Math.max(5,s*1.55),28,k?'var(--red)':'var(--grn)','none',4)+(k?llama(104+s*1.55,y+42,.72)+T(128+s*1.55,y+31,n,18,C,'start',600):T(92,y+30,n,18,'var(--bg)','start',700))}).join('')}];
// 2027
const mini=(x,y,s=1)=>G(x,y,s,R(0,8,8,6,'#c7c7c7','#444',1,1)+R(7,0,28,23,N1,GRIS,3,2)+R(7,0,5,23,'#55575a','none',2));
WIKI.pasos('motores27',[
()=>Array.from({length:18},(_,i)=>mini(20+46*(i%6),18+36*(i/6|0))).join('')+T(76,172,'18',50,C,'middle',700)+mini(164,140,1.3)+P.mal(246,156),
()=>P.sc(20,30,.72)+P.bien(188,64)+P.rio(44,112,.5)+P.mal(188,146)+T(251,86,'firmware',20,C,'middle',600)+T(251,130,'27',46,C,'middle',700),
()=>G(0,14,1,[['Talon',26],['Victor SP',98]].map(([n,y])=>R(26,y-8,150,54,N1,GRIS,6,3)+t(101,y+28,n,26)).join('')+R(196,18,84,54,'#2d64b8','#16335e',5,3)+R(206,28,64,34,'#dfe6f2','none',2)+L('M214 52H232L246 38M250 52H262','#16335e',4)+T(238,104,'Relay',21,C,'middle',600)+L('M20 14L182 152M182 14L20 152','var(--red)',7)+L('M192 14L284 76M284 14L192 76','var(--red)',7))]
,'');
WIKI.pinta();
}
