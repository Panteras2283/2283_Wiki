// Dibujos de la guía "Diseña el robot en equipo". El robot de lado es inventado: sirve para enseñar qué va en el layout, no es Hurakán.
{const {R,T,L,F,C,P,FIG,ES,tr,fondo,CAD:K}=WIKI,{G,O,t,fl,cab,ROJO,AZ,GRIS}=P;
Object.assign(ES,{"Whole robot":"Robot completo","with Derived":"con Derived","with a version":"con una versión","one document":"un documento","It loads fast":"Carga rápido","game piece path":"camino de la pieza","shooter":"tirador","intake swing":"giro del intake","frame":"chasis","bumper":"bumper","wheels":"llantas","height limit":"altura máxima","goal":"meta","From above":"Desde arriba","From the side":"De lado","floor":"piso","Front?":"¿Frente?","code":"código","You change the part":"Cambias la pieza","The robot keeps v2":"El robot sigue en v2","You make a version":"Haces una versión","You press Update":"Tocas Update","year":"año","mechanism":"mecanismo","number":"número","what it is":"qué es","Left plate":"Placa izquierda","Too heavy":"Muy pesado","review":"revisión","event":"evento","laser":"láser","v3 intake plates for laser":"v3 placas intake para láser","v2 before review":"v2 antes de revisión","AlSheetg14":"AlSheetg14","aluminum, 14 gauge":"aluminio, calibre 14","polycarbonate, 6 mm":"policarbonato, 6 mm","smallest bent flange":"ceja doblada mínima","bearing flange, hex":"pestaña del balero hex","ThunderHex shaft":"flecha ThunderHex","standoff":"separador (standoff)","simple motor":"motor sencillo","every part":"todas las piezas","2026 robots":"robots de 2026"});
const S=(o,dx=0,dy=0,dz=0)=>(x,y,z)=>o(x+dx,y+dy,z+dz),X0=1.25,
tornillo=(o,x,y,z)=>K.hoyo(o,'y',x,y,z,.19,'#2b2b2b','#111',1.5),
junto=(o,kp)=>{const q=S(o,X0);return K.tubo(o,0,0,0,6)+K.motor(q,2,2.375,-1.2,2)+K.placa(q,K.contorno(),K.agujeros(),2,.25,kp)+[...K.base,...K.tornillos()].map(([x,z])=>tornillo(q,x,2.25,z)).join('')},
sola=(x,y,s,k)=>K.placa(K.iso(x,y,s),K.contorno(),K.agujeros(),0,.25,k),
D=Math.PI/180,
llave=(x,y,g,s=1)=>`<g transform="translate(${x} ${y})rotate(${g})scale(${s})"><path d="M0 0H70V-30" fill="none" stroke="#111" stroke-width="13" stroke-linejoin="round"/><path d="M0 0H70V-30" fill="none" stroke="#8b9095" stroke-width="8" stroke-linejoin="round"/></g>`,
// robot de lado en 300 x 190. h: letras de lo que va en azul; todo lo demás se ve tenue. h vacío: todo normal
lado=(h='')=>{const g=(k,f)=>{const on=!h||h.includes(k);return`<g opacity="${on?1:.22}">${f(h&&on?AZ:'')}</g>`};
return L('M10 170H290','currentColor',3)+
g('m',c=>`<path d="M10 40H40V62L32 170H10Z" fill="#8b909533" stroke="${c||GRIS}" stroke-width="3"/>`)+
g('b',c=>R(98,126,132,14,'#c3c8cd',c||'#333',2,3))+g('p',c=>R(86,112,11,36,ROJO,c||'#7d150d',4,3)+R(231,112,11,36,ROJO,c||'#7d150d',4,3))+
g('r',c=>[122,206].map(x=>O(x,152,17,'#3a3d40',c||'#8b9095',c?5:3)+O(x,152,4,'#c3c8cd')).join(''))+
g('t',c=>`<path d="M104 84A32 32 0 0 1 152 44" fill="none" stroke="${c||'#55595e'}" stroke-width="6"/>`+O(132,72,17,'#c3c8cd',c||'#333',3)+R(126,88,12,38,'#c3c8cd',c||'#333',2,2.5))+
g('i',c=>`<path d="M${214+54*Math.cos(-95*D)} ${108+54*Math.sin(-95*D)}A54 54 0 0 1 ${214+54*Math.cos(28*D)} ${108+54*Math.sin(28*D)}" fill="none" stroke="${c||'#8b9095'}" stroke-width="3.5" stroke-dasharray="7 7"/>`+L('M214 108L258 130',c||'#55595e',9)+O(262,133,13,'#f3cb2e','#333',2.5)+L('M214 108L210 56',(c||'#55595e'),4,'stroke-dasharray="5 6"')+O(210,54,12,'none',c||'#8b9095',3)+O(214,108,7,'#333','#fff',2))+
g('l',c=>L('M50 14H280M280 14V104',c||'var(--red)',3.5,'stroke-dasharray="10 7"'))+
g('c',c=>L('M288 158Q250 162 238 104T160 104Q160 60 118 46T48 44',c||'#e0891b',3,'stroke-dasharray="2 8"')+F('M288 158Q250 162 238 104T160 104Q160 60 118 46T48 44',c||'#e0891b',5)+[[286,156],[186,95],[74,42]].map(([x,y])=>O(x,y,8,'#f0b429','#7a5a08',2.5)).join(''))},
// marca del origen: rojo y verde
org=(x,y,s=1)=>L(`M${x} ${y}h${44*s}`,'#cf2e22',5*s)+L(`M${x} ${y}v${-44*s}`,'#3f7fe0',5*s)+O(x,y,7*s,'#fff','#111',3),
arriba=(x,y,s)=>G(x,y,s,R(-70,-70,140,140,'none',ROJO,12,12)+R(-58,-58,116,116,'none','#8b9095',3,9)+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>R(a*44-8,b*44-15,16,30,'#3a3d40','#8b9095',4,2)).join('')),
ver=(x,y,l,c='#1f62c9',w=70)=>R(x,y-3,w,44,'#fbfbfb',c,22,3)+t(x+w/2,y+28,l,27,c);
// 1. documentos
FIG.equipodocs=['-8 -8 464 402',()=>{const w=136,x=i=>4+154*i;return fondo(464,402)+K.docu(156,4,'Layout','sketch','#8a5a00',w,80,20)+[0,1,2].map(i=>K.flecha([190,224,258][i],i==1?88:86,x(i)+w/2,148,'#e0891b')).join('')+T(448,52,'with Derived',17,'var(--mut)','end')+
[['Drivetrain'],['Intake'],['Shooter']].map(([l],i)=>K.docu(x(i),152,l,'ps',AZ,w,84,20)).join('')+[0,1,2].map(i=>K.flecha(x(i)+w/2,240,[176,224,272][i],298,AZ)).join('')+T(452,350,'with a version',17,'var(--mut)','end')+K.docu(134,302,'Whole robot','asm','#1c6b38',180,82,20)}];
WIKI.pasos('equipoporque',[
()=>K.docu(30,46,'Intake','ps',AZ,132,96,26)+`<path d="M222 34L186 104H216L202 158L254 82H222L240 34Z" fill="#f0c63c" stroke="#7a5a08" stroke-width="3" stroke-linejoin="round"/>`,
()=>K.docu(12,22,'Intake','ps','#cf2e22',128,82,26)+L('M116 14L148 46M148 14L116 46','var(--red)',9)+K.docu(160,22,'Shooter','ps','#1c6b38',128,82,26)+K.docu(86,112,'Robot','asm','#1c6b38',128,72,26)+P.bien(274,120)+P.bien(214,168),
()=>R(26,20,248,150,'#fbfbfb',AZ,10,3.5)+junto(K.iso(130,72,17))+R(28,134,244,34,'#d7dadd','none',0)+[['ps',34],['asm',112],['dwg',190]].map(([n,x],i)=>R(x,137,74,28,i?'#eceeef':'#fff','#8b9095',5,2.5)+K.ic(n,x+37,151,1,'#222')).join('')
],'');
// 2. layout
FIG.equipolayout=['-8 -8 464 322',()=>fondo(464,322)+G(4,24,1.48,lado())+T(448,30,'height limit',17,'var(--red)','end',600)+T(72,64,'game piece path',17,'#c06c00','start',600)+T(144,152,'shooter',17,C,'end',600)+T(408,72,'intake swing',17,'var(--mut)','end',600)+T(16,300,'goal',17,C,'start',600)+T(247,300,'wheels',17,C,'middle',600)+T(126,226,'bumper',17,C,'end',600)+T(247,252,'frame',17,C,'middle',600)];
WIKI.pasos('equiposiempre',['b','r','c','l','m'].map(k=>()=>lado(k)),'si');
const banda=()=>{const r=26,q=46;return L('M98 48L206 74M96 100L204 164','#333',0)+`<path d="M92 ${70-r}L212 ${96-q}A${q} ${q} 0 0 1 208 ${96+q}L92 ${70+r}A${r} ${r} 0 0 1 92 ${70-r}Z" fill="none" stroke="#111" stroke-width="10" stroke-linejoin="round"/><path d="M92 ${70-r}L212 ${96-q}A${q} ${q} 0 0 1 208 ${96+q}L92 ${70+r}A${r} ${r} 0 0 1 92 ${70-r}Z" fill="none" stroke="#8b9095" stroke-width="5" stroke-linejoin="round" stroke-dasharray="4 5"/>`+O(92,70,r-6,'#c3c8cd','#333',2.5)+O(210,96,q-6,'#c3c8cd','#333',2.5)+O(92,70,5,'#333')+O(210,96,7,'#333')};
WIKI.pasos('equipoaveces',[()=>banda()+L('M92 70L210 96','var(--red)',3.5,'stroke-dasharray="8 7"'),()=>O(150,95,72,'none',AZ,4)+O(150,95,58,'none',AZ,3).replace('/>',' stroke-dasharray="9 7"/>')+O(150,95,9,'none',AZ,3.5)+Array.from({length:6},(_,i)=>O(150+58*Math.cos((90+60*i)*D),95+58*Math.sin((90+60*i)*D),6,'none',AZ,3)).join('')],'');
WIKI.pasos('equiponunca',[
()=>K.frente(82,160,34,'azul',[]),
()=>`<path d="M60 26H112V112H240V164H60Z" fill="#c3c8cd" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+[[86,48],[86,88],[86,138],[136,138],[176,138],[216,138]].map(([x,y])=>O(x,y,8,'var(--bg)','#333',2.5)).join(''),
()=>R(28,66,244,58,'#c3c8cd','#333',3,3)+[56,88,120,152,184,216,248].map(x=>O(x,95,8,'var(--bg)','#333',2.5)).join('')+[88,216].map(x=>O(x,95,18,'none','var(--red)',4)).join('')
],'no');
// 3. origen
FIG.equipoorigen=['-8 -8 464 256',()=>fondo(464,256)+T(108,18,'From above',19,C,'middle',600)+arriba(108,126,1.2)+L('M108 40V212M22 126H194','var(--mut)',2,'stroke-dasharray="4 6"')+L('M108 126H156','#cf2e22',6)+L('M108 126V78','#39a35c',6)+O(108,126,9,'#fff','#111',3.5)+
T(338,18,'From the side',19,C,'middle',600)+L('M222 196H452','currentColor',3)+R(262,144,152,16,'#c3c8cd','#333',2,3)+R(246,126,14,44,ROJO,'#7d150d',4,3)+R(416,126,14,44,ROJO,'#7d150d',4,3)+[290,386].map(x=>O(x,175,20,'#3a3d40','#8b9095',3)+O(x,175,5,'#c3c8cd')).join('')+L('M338 196V60','var(--mut)',2,'stroke-dasharray="4 6"')+L('M338 196H384','#cf2e22',6)+L('M338 196V142','#3f7fe0',6)+O(338,196,9,'#fff','#111',3.5)+T(448,222,'floor',18,'var(--mut)','end')];
WIKI.pasos('equipocero',[
()=>K.lista(100,24,190,[['cubo','Origin Cube'],['sketch','Sketch 1'],['extrude','Extrude 1']],0,25)+K.cubo(50,104,1.05),
()=>arriba(84,96,.9)+O(84,96,8,'#fff','#111',3.5)+K.flecha(154,96,190,96)+R(194,40,98,112,'#1b1d1f','#8b9095',8,3)+[[208,60,40,'#f0c63c'],[218,78,56,'#7fa8e6'],[218,96,34,'#fbfbfb'],[218,114,50,'#39c463'],[208,132,24,'#f0c63c']].map(([x,y,w,c])=>R(x,y-4,w,8,c,'none',3)).join(''),
()=>arriba(92,104,.94)+K.flecha(92,104,92,18,'#e0891b')+T(172,64,'Front?',26,C,'start',600)+K.persona(200,136,AZ,'',1.35)+K.persona(256,136,'#2f9e55','',1.35)
],'');
// 4. orden
WIKI.pasos('equipoorden',[
()=>R(40,132,220,22,'#d9b27a','#7a5a2c',2,3)+R(62,40,20,92,'#d9b27a','#7a5a2c',2,3)+R(214,40,20,92,'#d9b27a','#7a5a2c',2,3)+O(148,66,26,'#3a3d40','#8b9095',4)+O(148,66,6,'#c3c8cd')+O(148,112,19,'#f0b429','#7a5a08',3)+L('M36 66H112M186 66H262','#8b9095',7)+K.cota(276,92,276,132,'',10),
()=>lado(),
()=>K.lista(56,28,218,[['cubo','Origin Cube'],['sketch','Derived'],['extrude','…']],-1,24),
()=>banda(),
()=>K.tubo(K.iso(98,70,20),0,0,0,5)+sola(208,86,20),
()=>{const o=K.iso(206,50,24);return K.motor(o,0,0,-1.6,6,.36,K.ALU)+K.motor(o,0,0,.2,1.4,.8,K.AZUL)+K.motor(o,0,0,3,4.2,.8,K.AZUL)},
()=>junto(K.iso(116,82,22)),
()=>K.persona(66,120,AZ,'',1.7)+K.persona(234,120,'#2f9e55','',1.7)+K.frente(110,130,20)+O(150,92,50,'none','#e0891b',5),
()=>{const m=p=>'M'+p.map(([a,b])=>(74+a*40).toFixed(1)+' '+(170-b*40).toFixed(1)).join('L')+'Z';return K.frente(74,170,40)+[[[.28,.9],[1.3,.9],[.74,1.85]],[[3.72,.9],[2.7,.9],[3.26,1.85]],[[1.62,.88],[2.38,.88],[2,1.12]]].map(p=>`<path d="${m(p)}" fill="var(--bg)" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`).join('')},
()=>ver(38,76,'v3',AZ,84)+K.flecha(130,95,176,95)+K.docu(180,46,'DXF','doc','#1c6b38',104,98,28)
],'n');
// 5. versiones
FIG.equipoversion=['-8 -8 464 420',()=>{const fila=(y,a,b,c,v,k,ok)=>T(8,y+20,a,19,C,'start',600)+T(448,y+20,b,19,k,'end',600)+K.docu(4,y+34,'Intake','ps',AZ,128,86,21)+K.docu(306,y+34,'Whole robot','asm',ok?'#1c6b38':'#cf2e22',142,86,18)+c;return fondo(464,420)+
fila(0,'You change the part','The robot keeps v2',L('M140 77H196M256 77H300',GRIS,4,'stroke-dasharray="8 8"')+L('M210 60L242 94M242 60L210 94','var(--red)',9),'v2','var(--red)',0)+
T(224,164,'',18)+L('M8 150H440','var(--line)',2)+
fila(164,'You make a version','You press Update',K.flecha(138,241,176,241)+ver(178,222,'v3',AZ,84)+K.flecha(266,241,302,241),'v3','var(--grn)',1)+
sola(76,346,20,K.AZUL)+K.flecha(196,340,256,340,'#2f9e55')+junto(K.iso(330,338,18),K.AZUL)}];
const hist=(x,y,w,ls,k)=>R(x,y,w,34*ls.length+10,'#f3f4f5','#8b9095',7,2)+L(`M${x+20} ${y+22}V${y+22+34*(ls.length-1)}`,'#1f62c9',3.5)+ls.map((l,i)=>(i==k?R(x+4,y+6+34*i,w-8,32,'#cfe0fb','none',5):'')+O(x+20,y+22+34*i,7,i==k?'#1f62c9':'#fff','#1f62c9',3.5)+t(x+38,y+29+34*i,l,18,'#111','start')).join('');
WIKI.pasos('equipoactualiza',[
()=>R(0,40,300,54,'#d7dadd','none',0)+t(128,75,'Intake',22,'#111')+R(196,46,44,42,'#fff',AZ,7,3.5)+K.ic('version',218,67,1.3,'#1f62c9')+K.cursor(222,72,1.1)+t(150,138,'Versions and history',21,'currentColor'),
()=>hist(50,60,200,['v2','v1','Start'],-1)+R(50,10,200,42,'#1f62c9','#123f86',7,2.5)+t(150,38,'Create version',21)+K.cursor(226,30,1.1),
()=>R(20,48,260,122,'#fbfbfb','#8b9095',9,2.5)+R(34,80,232,38,'#fff','#1f62c9',5,3)+t(44,105,'v3 intake plates for laser',17,'#111','start',500)+t(34,70,'Name',17,'#444','start')+R(190,126,76,34,'#1f62c9','none',6)+t(228,149,'Create',19),
()=>K.lista(70,26,210,[['asm','Drivetrain'],['asm','Intake'],['asm','Shooter']],-1,24)+R(74,79,28,38,'#1f62c9','none',6)+K.ic('asm',88,98,1,'#fff')+K.flecha(16,98,66,98),
()=>R(0,30,300,54,'#d7dadd','none',0)+K.boton(158,34,132,'Update all','',1,21,46)+t(76,64,'Robot',22,'#111')+K.cursor(276,66,1)+junto(K.iso(126,120,12),K.AZUL)+P.bien(236,140)
],'n',1);
WIKI.pasos('equipocuando',[
()=>ver(108,20,'v2',AZ,84)+K.persona(98,124,AZ,'',1.6)+K.persona(202,124,'#2f9e55','',1.6)+O(150,112,9,'#e0891b'),
()=>ver(108,14,'v3',AZ,84)+R(54,142,192,18,'#c3c8cd','#333',2,3)+`<path d="M130 66H170V92L156 116H144L130 92Z" fill="#55595e" stroke="#8b9095" stroke-width="3"/>`+L('M150 118V142','#ff3b2f',6)+`<g class="slow">${L('M136 134L128 124M164 134L172 124','#f0a12b',4)}</g>`,
()=>ver(108,14,'v4',AZ,84)+R(84,96,132,74,'#c3c8cd','#333',6,3)+R(70,120,14,40,ROJO,'#7d150d',4,3)+R(216,120,14,40,ROJO,'#7d150d',4,3)+t(150,142,'2283',30,'#111')+L('M150 96V66M150 68L186 78L150 88','#e0891b',5)
],'');
WIKI.pasos('equipoatras',[
()=>hist(14,12,150,['v3','…','…','v2'],3)+K.menu(104,128,184,['Restore to main'],0,22)+K.cursor(280,154,.9)+curva(),
()=>K.docu(18,22,'Intake','ps',AZ,112,78,24)+K.docu(170,22,'Robot','asm','#1c6b38',112,78,24)+K.ic('app',150,140,2.2,AZ)+K.flecha(104,140,82,106)+K.flecha(196,140,218,106)
],'',1);
function curva(){return fl('M206 112C236 90 230 44 182 34',178,33,190,AZ)}
// 6. medidas
FIG.equipomedidas=['-8 -8 464 452',()=>{const h=64,r=[['AlSheetg14','aluminum, 14 gauge','0.0641 in','1.63 mm'],['PcSheet6mm','polycarbonate, 6 mm','0.2362 in','6 mm'],['MinFlange','smallest bent flange','0.3937 in','10 mm'],['BearingFlangeDiaHex','bearing flange, hex','1.225 in','31.1 mm'],['ThunderHexDia','ThunderHex shaft','0.541 in','13.7 mm'],['StandoffDiameter','standoff','0.4375 in','11.1 mm']],
d=[y=>R(14,y+28,48,5,'#c3c8cd','#333',1,2),y=>R(14,y+24,48,14,'#a5c4f3cc','#1f62c9',1,2),y=>L(`M16 ${y+44}H56V${y+20}`,'#333',9)+L(`M16 ${y+44}H56V${y+20}`,'#c3c8cd',5)+L(`M66 ${y+20}V${y+46}`,'var(--red)',3),y=>O(38,y+31,22,'#c3c8cd','#333',2.5)+O(38,y+31,15,'#e6e9ec','#333',2)+hex(38,y+31,8),y=>hex(38,y+31,19,'#a2a8ae'),y=>R(14,y+20,48,22,'#c3c8cd','#333',3,2.5)+L(`M20 ${y+31}H56`,'#8b9095',3,'stroke-dasharray="4 4"')];
function hex(x,y,r,f='var(--bg)'){return`<path d="M${[0,1,2,3,4,5].map(i=>(x+r*Math.cos((30+60*i)*D)).toFixed(1)+' '+(y+r*Math.sin((30+60*i)*D)).toFixed(1)).join('L')}Z" fill="${f}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`}
return fondo(464,452)+K.ic('vars',18,16,1.2)+T(36,24,'Panteras Variables',21,C,'start',600)+r.map(([n,q,v,m],i)=>{const y=44+(h+2)*i;return R(0,y,448,h,i==2?'#3f7fe026':'var(--bg)',i==2?AZ:'var(--line)',6,2)+d[i](y)+T(78,y+27,n,20,C,'start',600)+T(78,y+50,q,17,'var(--mut)','start')+T(438,y+27,v,20,'var(--blue)','end',600)+T(438,y+50,m,17,'var(--mut)','end')}).join('')}];
WIKI.pasos('equipousala',[
()=>K.casilla(40,70,220,'Flange length','0.4 in',28)+P.mal(262,34),
()=>K.casilla(40,70,220,'Flange length','#MinFlange',28)+P.bien(262,34)
],'',0);
// 7. nombres
FIG.equiponombre=['-8 -8 464 206',()=>{const p=[['27',10,48,'year',34],['IN',92,48,'mechanism',116],['03',174,48,'number',206],['Left plate',248,196,'what it is',346]];return fondo(464,206)+R(0,24,448,66,'#fbfbfb','#8b9095',9,3)+p.map(([l,x,w,q,c],i)=>t(x+w/2,70,l,i==3?27:36,['#1f62c9','#c06c00','#1c6b38','#111'][i])+L(`M${x} ${104}v8h${w}v-8`,['var(--blue)','#c06c00','var(--grn)','currentColor'][i],4)+T([34,118,206,346][i],i==1?168:142,q,20,['var(--blue)','#c06c00','var(--grn)',C][i],'middle',600)).join('')+L('M116 114V148','#c06c00',3)+t(75,69,'-',34,'#777')+t(157,69,'-',34,'#777')}];
const eti=(l,c,z=26)=>R(20,118,260,50,'#fbfbfb',c,8,3.5)+t(150,152,l,z,'#111');
WIKI.pasos('equiponombresi',[()=>K.frente(106,106,22)+eti('27-IN-03','#1c6b38',30),()=>K.frente(106,106,22,'pieza',[...K.base,[2,2.375,.8],...K.tornillos()])+eti('27-IN-03-V2','#1c6b38',30)],'si');
WIKI.pasos('equiponombreno',[()=>K.frente(106,106,22)+eti('Part 14','#cf2e22',30),()=>K.frente(106,106,22)+R(20,118,260,50,'#fbfbfb','#cf2e22',8,3.5)+t(86,152,'03',30,'#111')+K.flecha(116,143,176,143,'#cf2e22')+t(212,152,'07',30,'#111')],'no');
// 8. que no se ponga lento
WIKI.pasos('equiporapido',[
()=>K.motor(K.iso(82,86,26),0,0,-1.4,1.4)+K.flecha(136,95,170,95)+R(192,50,76,92,'#3a3d40','#8b9095',4,4)+P.bien(274,40),
()=>ver(20,30,'v3',AZ,84)+K.flecha(112,49,160,66)+K.docu(164,50,'Robot','asm','#1c6b38',118,92,28),
()=>K.lista(66,14,216,[['sketch','Sketch 1'],['hole','Hole 1'],['app','Lighten']],2,27)+K.flecha(30,40,30,164)
],'');
const medidor=(n,ic)=>{const a=(l,c)=>{const p=(q)=>[150+78*Math.cos(q*D),128+78*Math.sin(q*D)],[u,v]=l;return`<path d="M${p(u).map(z=>z.toFixed(1)).join(' ')}A78 78 0 0 1 ${p(v).map(z=>z.toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="20"/>`};return a([-180,-62],'#2f9e55')+a([-58,0],'#cf2e22')+L(`M150 128L${150+62*Math.cos(-60*D)} ${128+62*Math.sin(-60*D)}`,'currentColor',7)+O(150,128,10,C)+T(150,176,n,34,C,'middle',600)};
WIKI.pasos('equipolimites',[()=>medidor('250'),()=>medidor('20'),()=>medidor('10 s')],'');
// 9. antes de mandar a cortar
WIKI.pasos('equiporevisa',[
()=>K.frente(80,164,35,'negro'),
()=>K.lista(100,38,192,[['cubo','Origin Cube'],['sketch','Sketch 1']],0,26)+K.cubo(50,92,1.05),
()=>`<g transform="translate(74 138)rotate(-8)" opacity=".35">${R(-14,-14,196,28,'#a5c4f3','#333',4,2.5)}</g><g transform="translate(74 138)rotate(-55)">${R(-14,-14,170,28,'#a5c4f3','#333',4,2.5)}</g>`+O(74,138,14,'#333','#8b9095',4)+P.bien(236,150),
()=>O(150,95,76,'#c3c8cd','#333',3)+O(150,95,50,'#e6e9ec','#333',3)+Array.from({length:9},(_,i)=>O(150+40*Math.cos(40*i*D),95+40*Math.sin(40*i*D),8,'#8b9095','#333',2)).join('')+O(150,95,29,'#e6e9ec','#333',3)+`<path d="M${[0,1,2,3,4,5].map(i=>(150+20*Math.cos((30+60*i)*D)).toFixed(1)+' '+(95+20*Math.sin((30+60*i)*D)).toFixed(1)).join('L')}Z" fill="#6f757b" stroke="#333" stroke-width="3"/>`,
()=>R(16,82,268,26,'#c7ccd1','#333',3,3)+[64,212].map(x=>R(x,24,24,142,'#a5c4f3','#333',3,3)+R(x-5,68,34,54,'#e6e9ec','#333',3,3)).join('')+[40,248].map(x=>R(x,72,12,46,'#3a3d40','#8b9095',2,2)).join(''),
()=>R(20,120,260,30,'#c3c8cd','#333',3,3)+R(96,96,44,24,'#2b2b2b','#8b9095',4,2.5)+llave(118,92,-90,1)+L('M196 24V120','var(--grn)',0)+P.bien(220,64),
()=>[0,1,2].map(i=>R(26,34+44*i,170,[6,12,20][i],'#c3c8cd','#333',2,3)).join('')+[[238,42,9],[238,90,13],[238,142,18]].map(([x,y,r])=>O(x,y,r,'none','currentColor',5)).join(''),
()=>sola(74,74,27,['#e6e9ec','#b9c3cc','#98a2aa'])+R(176,52,112,44,'#fbfbfb',AZ,8,3)+t(232,82,'6061',28,'#111')+K.flecha(174,86,142,100),
()=>K.persona(84,86,'#2f9e55','',2.1)+P.bien(136,42)+ver(170,72,'v3',AZ,100)+K.ic('version',220,146,1.6,AZ)
],'');
// 10. robots para copiar ideas
const cancha=(b)=>L('M20 164H280','currentColor',3)+R(80,116,140,22,'#c3c8cd','#333',3,3)+R(66,108,14,36,ROJO,'#7d150d',4,3)+R(220,108,14,36,ROJO,'#7d150d',4,3)+[106,194].map(x=>O(x,146,18,'#3a3d40','#8b9095',3)).join('')+b,
torre=(a=-35)=>R(116,86,68,30,'#a5c4f3','#333',4,3)+`<g transform="translate(150 86)rotate(${a})">${R(-12,-20,84,40,'#a5c4f3','#333',5,3)}</g>`+fl('M104 60A54 22 0 0 1 196 44',196,46,40,AZ);
WIKI.pasos('equiporobots',[
()=>cancha(torre(-24)),
()=>cancha(R(96,56,108,60,'#d9b27a','#7a5a2c',3,3)+O(150,86,20,'#f0b429','#7a5a08',3)),
()=>cancha(R(112,96,76,20,'#c3c8cd','#333',3,3)+R(126,70,48,26,'#a5c4f3','#333',4,3)+`<g transform="translate(150 70)rotate(-50)">${R(-10,-16,76,32,'#a5c4f3','#333',5,3)}</g>`),
()=>[['folder',30,0],['ps',66,1],['ps',102,1],['asm',138,1]].map(([n,y,i])=>K.ic(n,66+46*i,y+6,1.35,n=='folder'?'#e0891b':AZ)+R(94+46*i,y-2,[140,100,76,110][(y-30)/36],16,'#8b9095','none',4)).join('')+L('M66 52V144M66 72H92M66 108H92M66 144H92',GRIS,3.5),
()=>R(30,24,240,144,'#fbfbfb','#1c6b38',7,4)+R(30,24,240,28,'#2f9e55','#1c6b38',7,3)+L('M30 81H270M30 110H270M30 139H270M104 52V168M190 52V168','#9aa3ab',3)+T(150,132,'90',62,'#1c6b38','middle',600)
],'');
WIKI.pinta();
}
