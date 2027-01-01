// Dibujos de Onshape: tu primera pieza. La placa de motor de onshape.js, desde el plano hasta el peso.
// Peso: el área de K.contorno() menos sus agujeros da 9.61 in²; con 0.25 in de grosor y 2.70 g/cm³ son 106 g (0.23 lb).
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo,CAD:K}=WIKI,{G,O,t,fl,cab,ROJO,AZ,GRIS}=P,D2=Math.PI/180,MAL='#d2362b';
Object.assign(ES,{"4 holes, 0.196 in":"4 agujeros, 0.196 in","6 holes,":"6 agujeros,","circle of":"círculo de","2.5 in round top":"Arriba, círculo de 2.5 in","thickness: 0.25 in":"grosor: 0.25 in","no hole here":"aquí no hay agujero","all six match":"los seis coinciden","Motor plate":"Placa de motor","tangent":"tangente",
"It moves":"Se mueve","It is fixed":"Ya está fija","One rule too many":"Una regla de más","gap":"hueco","Closed":"Cerrada","Open":"Abierta","The mass is zero without a material":"Sin material, el peso es cero",
"Aluminum, 14 gauge":"Aluminio calibre 14","Polycarbonate, 6 mm":"Policarbonato de 6 mm","Shortest flange":"Doblez más corto","Standoff, outside":"Separador, por fuera","6 mm sheet":"Lámina de 6 mm","Their document":"Su documento","Yours":"El tuyo","Tick the box":"Marca la casilla","Gusset":"Escuadra","Alone":"Sin ver los pasos","Spacer":"Separador","No unit":"Sin unidad"});
const TX=[3.1375,2.8932],TZ=[.8625,2.8932],
// boceto en un panel: (x, y) es el origen y s los pixeles por pulgada; cada parte es una función
B=(x,y,s)=>{const p=(a,b)=>`${(x+a*s).toFixed(1)} ${(y-b*s).toFixed(1)}`,r=(1.25*s).toFixed(1);return{p,X:a=>x+a*s,Y:b=>y-b*s,
base:(c,arr=1,w=4)=>L(`M${p(0,1)}L${p(0,0)}L${p(4,0)}L${p(4,1)}`+(arr?'Z':''),c,w),tapa:(c,w=3)=>L(`M${p(0,1)}L${p(4,1)}`,c,w,'stroke-dasharray="3 8"'),
circ:(c,d,w=4,q='')=>`<circle cx="${x+2*s}" cy="${y-2.375*s}" r="${d/2*s}" fill="none" stroke="${c}" stroke-width="${w}" ${q}/>`,
lados:(c,w=4)=>L(`M${p(4,1)}L${p(...TX)}M${p(0,1)}L${p(...TZ)}`,c,w),arriba:(c,w=4)=>L(`M${p(...TX)}A${r} ${r} 0 0 0 ${p(...TZ)}`,c,w),abajo:(c,w=4)=>L(`M${p(...TZ)}A${r} ${r} 0 1 0 ${p(...TX)}`,c,w,'stroke-dasharray="3 9"'),
punto:(a,b,c=AZ,z=6)=>O(x+a*s,y-b*s,z,c,'#fff',2),origen:()=>O(x,y,6,'#f0a93c','#111',2)}},
sinM=[...K.base,K.centro],pl=(x,y,s,ag=K.agujeros(),e=.25,k)=>K.placa(K.iso(x,y,s),K.contorno(),ag,0,e,k),
broca=(x,y,s=1)=>G(x,y,s,R(-13,-50,26,34,'#3a3d40','#111',4,2)+`<path d="M-7-16H7V28L0 38L-7 28Z" fill="#c3c8cd" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`+L('M-6-4L6 4M-6 10L6 18','#555',2.5)),
lupa=(x,y,r,b)=>{const i='lu'+Math.random().toString(36).slice(2,7);return L(`M${x+r*.7} ${y+r*.7}l22 22`,'#55595e',11)+`<clipPath id="${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>`+O(x,y,r,'#fbfbfb')+`<g clip-path="url(#${i})">${b}</g>`+O(x,y,r,'none','#55595e',5)},
giro=(x,y,r)=>fl(`M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`,x+r,y+2,90,AZ);

// lo que vas a hacer
FIG.piezaidea=['-8 -8 464 330',()=>{const o=K.iso(176,166,37),v=(x,y,l,p,q,a='middle')=>T(x,y,l,21,C,a,600)+L(`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`,C,2.5)+O(q[0],q[1],4.5,C,'var(--bg)',1.5);return fondo(464,330)+K.tubo(o,-1.75,-2,0,7)+K.motor(o,2,2.375,-3,0)+K.placa(o,K.contorno(),K.agujeros(),0,.25)+v(8,290,'Motor plate',[84,268],[190,180],'start')+v(400,40,'Motor',[376,46],[330,66])+v(396,310,'Tube',[388,288],[360,244])}];
// el plano
FIG.piezaplano=['-8 -8 464 498',()=>{const s=68,b=B(92,372,s),RO='var(--red)';return fondo(464,498)+K.frente(92,372,s)+
L(`M${b.p(2,3.1)}L${b.p(2,3.95)}M${b.p(0,1.05)}L${b.p(0,3.95)}M${b.p(2.68,2.375)}L440 ${b.Y(2.375)}M${b.p(4.05,0)}L440 ${b.Y(0)}`,RO,2,'stroke-dasharray="6 6"')+K.cota(b.X(0),b.Y(3.95),b.X(2),b.Y(3.95),'2 in',21,RO,0,-9)+K.cota(440,b.Y(0),440,b.Y(2.375),'',20,RO)+T(432,b.Y(1.8),'2.375 in',20,RO,'end',600)+
K.cota(b.X(0),412,b.X(.5),412,'0.5',18,RO,0,-9)+[0,1,2].map(i=>K.cota(b.X(.5+i),412,b.X(1.5+i),412,'1',18,RO,0,-9)).join('')+K.cota(b.X(3.5),412,b.X(4),412,'0.5',18,RO,0,-9)+K.cota(b.X(0),434,b.X(4),434,'4 in',22,RO,0,24)+
K.cota(30,b.Y(0),30,b.Y(1),'',20,RO)+T(30,b.Y(1)-12,'1 in',20,RO,'middle',600)+K.cota(68,b.Y(0),68,b.Y(.5),'',18,RO)+T(66,b.Y(.5)-11,'0.5',18,RO,'middle',600)+
`<circle cx="${b.X(2)}" cy="${b.Y(2.375)}" r="${s}" fill="none" stroke="${AZ}" stroke-width="2.5" stroke-dasharray="7 6"/>`+t(b.X(2),b.Y(2.375)+7,'1.25 in',20,C)+T(b.X(2),b.Y(.8),'4 holes, 0.196 in',18,'#111','middle',600)+
T(318,30,'2.5 in round top',18,C,'middle',600)+L(`M322 38L${b.X(2.5)} ${b.Y(3.52)}`,C,2)+T(346,84,'6 holes,',18,C,'start',600)+t(346,106,'0.196 in',18,C,'start')+L(`M366 114L${b.X(2.9)} ${b.Y(2.9)}`,C,2)+O(b.X(2.87),b.Y(2.87),4,C)+
T(0,150,'circle of',18,'var(--blue)','start',600)+t(0,172,'2 in',18,'var(--blue)','start')+L(`M46 172L${b.X(1.02)} ${b.Y(2.6)}`,AZ,2.5)+T(228,482,'thickness: 0.25 in',19,C,'middle',600)}];
// los once agujeros del Kraken: falta el de 30°
const once=(x,g,ok)=>{const y=106,r=66;return O(x,y,92,'#26282b','#8c8c8c',4)+O(x,y,12,'#c7c7c7','#444',3)+Array.from({length:12},(_,i)=>{const a=(30*i-90)*D2,X=x+r*Math.cos(a),Y=y+r*Math.sin(a);return i==2?`<circle cx="${X}" cy="${Y}" r="9" fill="none" stroke="#8c8c8c" stroke-width="2" stroke-dasharray="3 3"/>`:O(X,Y,8,'#0a0a0a','#c7c7c7',2)}).join('')+[0,1,2,3,4,5].map(i=>{const a=(60*i-90+g)*D2;return O(x+r*Math.cos(a),y+r*Math.sin(a),13.5,'none',i==1&&!ok?'#ff6a5e':'#5cd08a',5)}).join('')};
FIG.piezakraken=['-8 -8 464 262',()=>fondo(464,262)+once(110,0,0)+once(338,30,1)+P.mal(26,26)+P.bien(254,26)+T(110,232,'no hole here',20,'var(--red)','middle',600)+T(338,232,'all six match',20,'var(--grn)','middle',600)];

// la silueta
const S=B(76,172,37),ax=()=>S.origen(),k=(l,x=250,y=20)=>K.tecla(x,y,l,.9);
WIKI.pasos('piezaboceto',[
()=>K.boton(52,14,96,'Create','',1,20,40)+K.menu(52,58,128,['Document','Folder'],0,20)+K.casilla(134,142,158,'','Motor plate',20)+K.cursor(146,82,.9),
()=>K.menu(48,22,190,['Workspace units…','Rename…'],0,20)+K.casilla(84,134,150,'Length','Inch',22)+P.bien(262,155),
()=>{const o=K.iso(150,98,22);return K.poly([o(-2,-2,0),o(2,-2,0),o(2,2,0),o(-2,2,0)],'#8b909522',GRIS,2.5)+K.poly([o(0,-2,-2),o(0,2,-2),o(0,2,2),o(0,-2,2)],'#8b909522',GRIS,2.5)+K.poly([o(-2,0,-2),o(2,0,-2),o(2,0,2),o(-2,0,2)],'#3f7fe055',AZ,4)+t(150,104,'Front plane',19,C)+K.tecla(8,140,'Shift',.8)+K.tecla(86,140,'S',.8)+K.tecla(244,140,'N',.9)},
()=>`<path d="M${S.p(0,0)}H${S.X(4)}V${S.Y(1)}H${S.X(0)}Z" fill="#3f7fe022"/>`+S.base(AZ)+ax()+K.cursor(S.X(4),S.Y(1),1)+k('G')+k('D',250,66)+t(150,S.Y(1)-10,'4 in',20,'var(--red)')+t(46,S.Y(.4),'1 in',20,'var(--red)'),
()=>{const q='var(--red)';return S.base(GRIS)+S.circ(AZ,2.5)+S.punto(2,2.375)+k('C')+k('D',250,66)+T(104,26,'2.5 in',19,q,'end',600)+L(`M${S.p(2,2.375)}H244M${S.X(4)+4} ${S.Y(0)}H244`,q,2,'stroke-dasharray="5 5"')+K.cota(234,S.Y(0),234,S.Y(2.375),'',16,q)+t(240,142,'2.375',18,q,'start')+K.cota(S.X(0),S.Y(.5),S.X(2),S.Y(.5),'2',18,q,14,-4)+ax()},
()=>S.base(GRIS)+S.circ(GRIS,2.5)+S.lados(AZ,5)+[TX,TZ,[4,1],[0,1]].map(a=>S.punto(...a,AZ,7)).join('')+k('L',190)+K.tecla(236,20,'Esc',.86)+k('T',250,66)+T(10,S.Y(2.9)+5,'tangent',17,'var(--blue)','start',600)+ax(),
()=>`<path d="M${S.p(0,0)}H${S.X(4)}V${S.Y(1)}L${S.p(...TX)}A${1.25*37} ${1.25*37} 0 0 0 ${S.p(...TZ)}L${S.p(0,1)}Z" fill="#8b909522"/>`+S.base(GRIS,0)+S.lados(GRIS)+S.arriba(GRIS)+S.abajo(MAL)+S.tapa(AZ,4)+k('M')+k('Q',250,120)+K.cursor(S.X(2),S.Y(1.12),.9)+ax(),
()=>S.base(GRIS,0)+S.tapa(GRIS)+S.lados(GRIS)+S.arriba(GRIS)+S.circ(AZ,1.25,5)+S.punto(2,2.375)+k('C')+k('D',250,66)+t(262,136,'1.25 in',19,'var(--red)'),
()=>{const s=B(96,150,34),z=17,q='var(--red)';return`<path d="M${s.p(0,0)}H${s.X(4)}V${s.Y(1)}L${s.p(...TX)}A${1.25*34} ${1.25*34} 0 0 0 ${s.p(...TZ)}L${s.p(0,1)}Z" fill="#8b909530"/>`+s.base(C,0)+s.tapa(C,2.5)+s.lados(C)+s.arriba(C)+s.circ(C,1.25)+K.cota(s.X(0),166,s.X(4),166,'',z,q)+t(s.X(2),184,'4',18,q)+K.cota(78,s.Y(0),78,s.Y(1),'',z,q)+t(64,s.Y(.5)+6,'1',18,q)+L(`M${s.p(2.7,2.375)}L244 ${s.Y(2.375)}M${s.X(4)+4} 150H244`,q,2,'stroke-dasharray="5 5"')+K.cota(240,150,240,s.Y(2.375),'',z,q)+t(270,112,'2.375',17,q)+k('D')+t(s.X(2),s.Y(2.375)+6,'1.25',17,q)+L(`M${s.X(.95)} ${s.Y(3.15)}L58 52`,q,2)+t(44,56,'2.5',18,q)+K.cota(s.X(0),s.Y(1.2)+20,s.X(2),s.Y(1.2)+20,'2',18,q,-14,-4)}],'n',1);

// colores
const b2=(x,y,s,c,rel)=>{const b=B(x,y,s);return(rel?`<path d="M${b.p(0,0)}H${b.X(4)}V${b.Y(1)}L${b.p(...TX)}A${1.25*s} ${1.25*s} 0 0 0 ${b.p(...TZ)}L${b.p(0,1)}Z" fill="${rel}"/>`:'')+b.base(c,0,5)+b.lados(c,5)+b.arriba(c,5)};
// siempre sobre blanco, para que el negro de Onshape se vea negro también con la wiki en oscuro
const hoja=b=>R(3,3,294,184,'#fff','none',9)+b,NG='#111';
WIKI.pasos('piezacolores',[
()=>hoja(b2(82,152,34,AZ,'#8b909530')+K.flecha(240,60,276,60)+K.flecha(60,60,24,60)+K.cursor(204,76,1)+T(150,179,'It moves',20,'#1f62c9','middle',600)),
()=>hoja(b2(82,152,34,NG,'#8b909530')+G(150,82,1.3,L('M-9-4V-13Q-9-23 0-23T9-13V-4',NG,5)+R(-15,-6,30,24,NG,'none',5)+O(0,5,4,'#fff'))+T(150,179,'It is fixed',20,NG,'middle',600)),
()=>hoja(b2(82,136,30,MAL,'#8b909530')+K.cota(82,148,202,148,'',16,MAL)+t(226,154,'4 in',19,MAL)+K.cota(82,20,202,20,'',16,MAL)+t(228,27,'5 in',19,MAL)+T(150,180,'One rule too many',20,'#b3261e','middle',600)),
()=>hoja(b2(16,140,27,NG,'#8b909555')+b2(176,140,27,NG)+R(236,131,18,16,'#fff')+P.ojo(245,140,17)+T(70,179,'Closed',20,'#1b7a3c','middle',600)+T(230,179,'Open',20,'#b3261e','middle',600))],'',1);

// grosor y agujeros
const marca=(b,a,z,c=AZ)=>L(`M${b.X(a)-7} ${b.Y(z)}h14M${b.X(a)} ${b.Y(z)-7}v14`,c,3.5);
WIKI.pasos('piezagrosor',[
()=>pl(48,112,28,[K.centro])+K.flecha(66,122,40,137)+K.boton(172,20,116,'Extrude','extrude',1,18,40)+K.boton(172,68,54,'Solid','',0,16,30)+K.boton(234,68,54,'New','',0,16,30)+K.casilla(180,134,104,'Depth','0.25 in',20),
()=>{const b=B(52,166,37);return K.frente(52,166,37,'pieza',[K.centro])+K.base.map(([x,z])=>marca(b,x,z)).join('')+marca(b,2,3.375,MAL)+L(`M${b.X(2)+10} ${b.Y(3.375)}H222M204 166H222`,MAL,2,'stroke-dasharray="5 5"')+K.cota(216,166,216,b.Y(3.375),'',16,MAL)+t(224,142,'3.375',19,'var(--red)','start')+K.cota(b.X(0),178,b.X(2),178,'',14,MAL)+t(134,185,'2',19,'var(--red)','start')+K.tecla(224,12,'Shift',.78)+K.tecla(238,56,'S',.78)},
()=>pl(24,108,27,[...K.base,K.centro])+R(154,14,138,164,'#fbfbfb','#8b9095',7,2)+t(166,37,'Hole 1',18,'#111','start')+['Simple','Clearance','Inch','#10'].map((l,i)=>R(164,46+25*i,118,22,'#e9edf2','none',4)+t(172,62+25*i,l,16,'#111','start')).join('')+t(166,168,'0.196 in',20,'#1b7a3c','start')+P.bien(268,161),
()=>pl(48,108,29,[...K.base,K.centro,K.tornillos()[0]])+(()=>{const o=K.iso(48,108,29),[x,y]=o(2,.25,3.375);return P.ojo(x,y,15)})()+K.boton(184,30,104,'Hole 2','hole',1,18,40)+t(236,102,'0.196 in',20,C),
()=>{const s=B(20,170,38);return K.frente(20,170,38)+K.tornillos().map(([x,z],i)=>O(s.X(x),s.Y(z),8.5,'none',i?AZ:MAL,4)).join('')+giro(s.X(2),s.Y(2.375),54)+K.ic('pattern',246,56,2.2)+t(246,122,'6',44,C)}],'n',1);

// nombre, material y peso
WIKI.pasos('piezapeso',[
()=>K.tecla(52,20,'Shift',.95)+K.tecla(146,20,'N',.95)+R(46,84,208,44,'#fff','#1f62c9',5,3)+T(60,114,'Motor plate',23,'#111','start')+L('M188 95V118','#111',2.5,'class="slow"'),
()=>pl(18,112,25)+K.menu(116,30,176,['Rename…','Assign material…','Export…'],1,18.5)+t(204,164,'6061',26,C),
()=>pl(118,72,22)+`<path d="M62 128H238L248 176H52Z" fill="#8b9095" stroke="#55595e" stroke-width="3" stroke-linejoin="round"/>`+R(98,138,104,30,'#111','#fff',4,2)+t(150,160,'0.23 lb',21,'#5cd08a')],'n',1);

// variables
WIKI.pasos('piezavar',[
()=>K.lista(8,54,126,[['vars','#thickness'],['sketch','Sketch 1'],['extrude','Extrude 1']],0,17)+K.casilla(150,62,140,'Name','thickness',20)+K.casilla(150,132,140,'Value','0.25 in',20),
()=>pl(26,112,27,[K.centro])+K.boton(158,28,122,'Extrude','extrude',1,18,40)+K.casilla(158,116,130,'Depth','#thickness',20),
()=>pl(24,86,23)+K.flecha(130,84,164,84)+pl(184,86,23,K.agujeros(),.125)+t(70,176,'0.25 in',20,C)+t(230,176,'0.125 in',20,C)],'n',1);
// la tabla del equipo
FIG.piezatabla=['-8 -8 464 424',()=>fondo(464,424)+R(0,0,448,42,'#3a3d40','none',9)+K.ic('vars',22,20,1,'#fff')+t(42,28,'Panteras Variables',21,'#fff','start')+[
['#AlSheetg14','0.0641 in','Aluminum, 14 gauge',()=>{const o=K.iso(56,38,15);return K.caja(o,-1.5,-1.2,-.1,3,2.4,.14)}],['#PcSheet6mm','0.2362 in','Polycarbonate, 6 mm',()=>{const o=K.iso(56,38,15);return`<g opacity=".8">${K.caja(o,-1.5,-1.2,-.2,3,2.4,.5,['#dff1fb','#b9dff2','#97cbe5'])}</g>`}],
['#MinFlange','0.3937 in','Shortest flange',()=>L('M16 66H84V34',GRIS,9)+K.cota(100,66,100,30,'',10)],['#StandoffDiameter','0.4375 in','Standoff, outside',()=>`<rect x="16" y="26" width="74" height="30" fill="#c3c8cd" stroke="#333" stroke-width="2.5"/><ellipse cx="90" cy="41" rx="8" ry="15" fill="#e6e9ec" stroke="#333" stroke-width="2.5"/><ellipse cx="90" cy="41" rx="3" ry="6" fill="#3a3d40"/>`+K.cota(110,26,110,56,'',10)]].map(([n,v,d,f],i)=>`<g transform="translate(0 ${50+92*i})">${R(0,0,448,84,'var(--bg)','var(--line)',9,2)}${f()}${t(128,36,n,20,C,'start')}${T(128,64,d,18,'var(--mut)','start')}${t(436,64,v,20,'var(--red)','end')}</g>`).join('')];
WIKI.pasos('piezaestudio',[
()=>R(48,120,44,42,'#fbfbfb','#8b9095',6,2.5)+t(70,152,'+',34,'#111')+K.menu(46,36,242,['Create Part Studio','Create Variable Studio'],1,20)+K.cursor(76,140,.9),
()=>K.boton(46,14,244,'Insert Variable Studio','',1,19,40)+R(14,74,122,96,'none',GRIS,9,3)+T(75,100,'Their document',16,C,'middle',600)+K.ic('vars',75,138,2)+K.flecha(142,126,176,126)+R(182,74,104,96,'none',AZ,9,3)+T(234,100,'Yours',17,C,'middle',600)+K.ic('vars',234,138,2,AZ),
()=>R(18,48,264,84,'#fbfbfb','#8b9095',7,2.5)+[0,1,2].map(i=>R(30,58+17*i,150,10,'#d7dadd','none',4)+R(196,58+17*i,74,10,'#d7dadd','none',4)).join('')+R(22,140,30,30,'#fff','#1f62c9',5,3.5)+L('M29 155l6 7l12-14','#1f62c9',5)+T(64,162,'Tick the box',21,C,'start',600),
()=>pl(22,112,26,[K.centro],.0641)+K.boton(158,28,122,'Extrude','extrude',1,18,40)+K.casilla(152,116,140,'Depth','#AlSheetg14',19)],'n',1);

// si algo no sale
WIKI.pasos('piezaerrores',[
()=>b2(26,150,33,C)+R(126,142,16,16,'var(--bg)')+L('M136 134L186 104','#55595e',2,'stroke-dasharray="5 5"')+lupa(222,82,54,L('M160 82H208M238 82H290','#111',9))+T(222,58,'gap',20,'#b3261e','middle',600),
()=>`<g opacity=".35">${b2(48,150,33,AZ)}</g>`+b2(84,150,33,AZ,'#3f7fe022')+K.cursor(196,92,1.1)+K.flecha(216,60,262,60),
()=>b2(70,146,33,MAL)+K.cota(70,164,202,164,'',14,MAL)+t(222,170,'4 in',19,MAL)+t(246,56,'5 in',22,MAL)+L('M218 66L274 34','var(--red)',5)+K.cota(70,22,202,22,'',14,MAL),
()=>pl(52,106,30,[])+(()=>{const[x,y]=K.iso(52,106,30)(2,.25,2.2);return P.ojo(x,y,20)})()+R(156,112,136,62,'#fbfbfb','#8b9095',7,2)+t(224,136,'Merge scope',19,'#111')+K.ic('ps',184,155,.9,'#111')+T(200,162,'Part 1',18,'#111','start'),
()=>K.frente(118,148,37)+K.frente(48,148,6)+t(192,178,'4 in',22,'var(--grn)')+t(60,178,'4 mm',22,'var(--red)')],'',1);

// practica
WIKI.pasos('piezapractica',[
()=>{const q=(x,y,w,h)=>R(x,y,w,h,'#e6e9ec','#333',3,2.5),h=(x,y)=>O(x,y,5,'#4b4f53');return q(64,14,42,162)+q(106,134,170,42)+Array.from({length:3},(_,i)=>h(85,30+22*i)).join('')+Array.from({length:3},(_,i)=>h(212+22*i,155)).join('')+'<path d="M68 66H102L198 138V172H68Z" fill="#a5c4f3dd" stroke="#1f4f9c" stroke-width="3.5" stroke-linejoin="round"/>'+[[85,84],[85,120],[85,155],[126,155],[170,155]].map(([x,y])=>O(x,y,6.5,'var(--bg)','#1f4f9c',3)).join('')},
()=>`<g opacity=".3">${K.frente(70,166,40)}</g>`+t(150,126,'?',96,C),
()=>{const e=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="#333" stroke-width="3"/>`;return O(70,96,44,'#c3c8cd','#333',3)+O(70,96,20,'var(--bg)','#333',3)+K.flecha(124,96,164,96)+'<path d="M184 52H262A17 44 0 0 1 262 140H184A17 44 0 0 1 184 52Z" fill="#c3c8cd" stroke="#333" stroke-width="3"/>'+e(262,96,17,44,'#e6e9ec')+e(262,96,8,20,'#3a3d40')}],'',1);
WIKI.pinta();
}
