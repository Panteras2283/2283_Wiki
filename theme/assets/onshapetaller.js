// Dibujos de la página De Onshape al taller: la misma placa de motor y el archivo que pide cada máquina.
{
const {R,T,L,F,C,P,FIG,ES,EN,tr,fondo,CAD:K}=WIKI,{G,O,t,fl,ojo,bien,mal,ROJO,AZ,GRIS}=P,D2=Math.PI/180;
Object.assign(ES,{"Laser or router":"Láser o router","3D printer":"Impresora 3D","Machine shop":"Taller de máquinas","Shopping":"Compras","Programmers":"Programadores","Your design":"Tu diseño","11 holes":"11 agujeros","one is missing":"falta uno","tell the shop":"dile al taller","flat face":"cara plana",
"shortest flange":"pestaña mínima","bend line":"línea de doblez","flat":"extendida","ask the shop":"pregunta al taller","bent":"doblada","strong":"aguanta","splits here":"se abre aquí","Material: aluminum":"Material: aluminio","Quantity: 2":"Cantidad: 2","Thickness: 1/4 in":"Grosor: 1/4 in","100%, no scaling":"100%, sin ajustar","paper":"papel","real motor":"motor real","Qty":"Cant.","Motor plate":"Placa de motor","Screw":"Tornillo","expand":"ábrelos"});
const BL=K.AZUL,BLB='#7fa8e6',BLK='#1f4f9e',ORO=['#e9cf9c','#d3b47a','#b8965a'],
nf='style="stroke-linecap:butt"',
// hoja de archivo con su tipo
arch=(x,y,l,c='#1f62c9',s=1,z=23)=>G(x,y,s,`<path d="M0 6Q0 0 6 0H52L74 22V88Q74 94 68 94H6Q0 94 0 88Z" fill="#fbfbfb" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M52 0V22H74" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`+R(-6,46,86,32,c,'none',5)+t(37,70,l,z)),
// la placa como sale en el DXF: solo líneas
lineas=(x,y,s,ag=K.agujeros(),c='#111')=>K.frente(x,y,s,'pieza',ag).replace(/fill="[^"]*"/,'fill="none"').replace(/stroke="[^"]*"/,`stroke="${c}"`),
hojaB=(x,y,w,h)=>R(x,y,w,h,'#fdfdfd','#8b9095',4,2.5),
laser=(x,y,s=1)=>G(x,y,s,R(0,54,104,12,'#3a3d40','#8b9095',3,2)+R(8,44,88,10,K.ALU[1],'#333',2,2)+R(40,0,24,22,'#3a3d40','#8b9095',4,2)+`<path d="M44 22H60L54 32H50Z" fill="#a7adb2" stroke="#333" stroke-width="2"/>`+L('M52 33V50','#ff3b2e',4)+O(52,48,5,'#ffd34d')),
impre=(x,y,s=1)=>G(x,y,s,L('M12 64V4H92V64','#6b7075',7)+R(2,62,100,10,'#3a3d40','#8b9095',3,2)+R(40,8,22,18,ROJO,'#7d150d',3,2)+`<path d="M46 26H56L52 33H50Z" fill="#d8b24a" stroke="#333" stroke-width="1.5"/>`+R(30,36,42,26,BLB,'#333',2,2)+L('M31 43H71M31 49H71M31 55H71',BLK,1.5)),
fresa=(x,y,s=1)=>G(x,y,s,R(0,56,104,14,'#55595e','#8b9095',3,2)+R(22,38,60,18,K.ALU[1],'#333',2,2)+R(38,0,28,20,'#3a3d40','#8b9095',4,2)+R(47,20,10,22,'#d7dadd','#333',1,2)+L('M47 26l10 4M47 33l10 4','#555',2)),
carrito=(x,y,s=1)=>G(x,y,s,L('M2 10H18L30 50H82L94 20H22','#55595e',6)+R(38,2,20,18,'#f0c63c','#333',2,2)+R(60,6,18,14,BLB,'#333',2,2)+O(40,64,7,'#55595e')+O(74,64,7,'#55595e')),
lapt=(x,y,s=1)=>G(x,y,s,R(12,0,80,50,'#141414','#8b9095',5,3)+'<path d="M2 60H102L94 51H10Z" fill="#8b9095"/>'+R(34,26,36,12,ROJO,'none',3)+R(38,16,28,12,'#d7dadd','none',2)+O(42,40,4,'#d7dadd')+O(62,40,4,'#d7dadd'));
// de la placa a cada máquina
FIG.tallerarchivos=['-8 -8 464 636',()=>{const filas=[['Laser or router',laser,'DXF',''],['3D printer',impre,'STL','3MF'],['Machine shop',fresa,'STEP','PDF'],['Shopping',carrito,'CSV',''],['Programmers',lapt,'glb','']];return fondo(464,636)+R(6,6,436,96,'var(--bg)','var(--line)',10,2)+K.frente(24,94,21)+T(126,62,'Your design',23,C,'start',600)+L('M34 102V572','var(--blue)',6)+filas.map(([n,m,a,b],i)=>{const y=116+101*i;return K.flecha(34,y+46,66,y+46)+arch(76,y+4,a,'#1f62c9',.88)+(b?arch(158,y+4,b,'#1f62c9',.88):'')+m(326,y+(m==impre?2:6),.86)+T(371,y+86,n,17,C,'middle',600)+(i<4?L(`M70 ${y+94}H440`,'var(--line)',2):'')}).join('')}];
const DX=['Rename','Export as DXF/DWG…','Delete'],
campo=(x,y,w,l,v)=>t(x,y+21,l,17,C,'start',500)+R(x+112,y,w-112,30,'#fff','#8b9095',5,2)+t(x+122,y+21,v,17,'#111','start'),
paloma=(x,y,on)=>R(x,y,28,28,on?'#1f62c9':'#fff',on?'#123f86':'#8b9095',5,2.5)+(on?L(`M${x+7} ${y+14}l5 6l10-12`,'#fff',4):'');
WIKI.pasos('tallerlaser',[
()=>{const o=K.iso(118,114,28);return K.placa(o,K.contorno(),K.agujeros(),0,.5,BL)+K.cursor(142,98,1.1)+T(292,34,'flat face',19,'var(--blue)','end',600)},
()=>K.raton(66,112,1,'d')+K.menu(102,38,192,DX,1,16)+K.cursor(258,96),
()=>campo(50,34,242,'Format','DXF')+campo(50,80,242,'Version','Release 14')+campo(50,126,242,'Units','Inch'),
()=>paloma(48,40,0)+t(86,60,'Splines as polylines',17,C,'start')+paloma(48,94,1)+t(86,106,'Set z-height to zero',17,C,'start')+t(86,130,'and normals to positive',17,C,'start'),
()=>arch(56,46,'DXF')+K.flecha(144,94,176,94)+K.persona(224,98,'#8b9095','',1.6)+R(170,20,118,40,'#fbfbfb','#8b9095',9,2.5)+t(229,47,'in',22,'#111')+T(222,166,'tell the shop',18,C,'middle',600),
()=>hojaB(56,16,226,160)+lineas(105,144,32)+K.cota(105,157,233,157,'',1,'#cf2e22')+t(256,164,'4 in',18,'#cf2e22')+K.agujeros().map(([a,b,q])=>`<circle cx="${105+a*32}" cy="${144-b*32}" r="${q>.2?14:7}" fill="none" stroke="#cf2e22" stroke-width="2.5"/>`).join('')],undefined,1);
FIG.tallerdxf=['-8 -8 464 296',()=>fondo(464,296)+[[8,1],[230,0]].map(([x,ok])=>hojaB(x,8,212,226)+lineas(x+22,188,42,ok?K.agujeros():K.agujeros().filter((_,i)=>i!=6))+K.cota(x+22,206,x+190,206,'',1,'#cf2e22')+t(x+106,226,'4 in',17,'#cf2e22')+(ok?'':`<circle class="late" cx="${x+22+42*(2+Math.cos(150*D2))}" cy="${188-42*(2.375+Math.sin(150*D2))}" r="15" fill="none" stroke="#cf2e22" stroke-width="5"/>`)+(ok?bien:mal)(x+26,34)+T(x+106,264,ok?'11 holes':'one is missing',20,ok?'var(--grn)':'var(--red)','middle',600)).join('')];
// escuadra de lámina: a = base, b = pestaña, z = grosor
const escua=(o,b=1.3,k=BL)=>K.caja(o,0,0,0,3.4,2,.14,k)+K.caja(o,3.26,0,0,.14,2,b,k),
desdo=(x,y,s=1)=>G(x,y,s,R(0,0,190,92,'#fdfdfd','#111',2,3)+L('M124 2V90','#1f62c9',4,'stroke-dasharray="10 8"')+[[26,22],[26,70],[96,22],[96,70],[158,46]].map(([a,b])=>O(a,b,6,'none','#111',3)).join(''));
WIKI.pasos('tallerlamina',[
()=>K.boton(48,14,200,'Sheet metal model','',1,19,42)+['Convert','Extrude','Thicken'].map((l,i)=>R(48,66+38*i,130,32,'#fbfbfb','#8b9095',6,2)+t(113,88+38*i,l,18,'#111')).join('')+escua(K.iso(216,94,17),1.4),
()=>K.casilla(56,52,96,'Thickness','1/16 in',19)+K.casilla(176,52,108,'Bend radius','?',19)+K.casilla(56,120,96,'K Factor','?',19)+K.persona(210,140,'#8b9095','',1.3)+T(292,182,'ask the shop',17,C,'end',600),
()=>escua(K.iso(88,60,23),1.5)+K.flecha(152,106,184,106)+desdo(192,80,.54)+T(92,172,'bent',18)+T(243,172,'flat',18),
()=>desdo(52,20,.9)+T(150,131,'bend line',18,'var(--blue)','middle',600)+L('M164 106V113','var(--blue)',3)+arch(238,96,'DXF','#1f62c9',.72)+K.menu(20,142,206,['Export as DXF/DWG…'],0,17)],undefined,1);
FIG.tallerflange=['-8 -8 464 256',()=>{const g=16,x=40,y=190,X=300,h=96;return fondo(464,256)+`<path d="M${x} ${y}H${X-26}Q${X} ${y} ${X} ${y-26}V${y-h}H${X-g}V${y-26-4}Q${X-g} ${y-g} ${X-30} ${y-g}H${x}Z" fill="${BLB}" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+K.cota(X+34,y-h,X+34,y,'',1)+T(X+52,y-h/2-2,'10 mm',28,'var(--red)','start',600)+T(X+52,y-h/2+24,'0.394 in',18,'var(--red)','start')+T(X-g/2,y-h-22,'shortest flange',20,C,'middle',600)+t(x,y+36,'#MinFlange',22,'var(--blue)','start')}];
WIKI.pasos('tallerimprime',[
()=>K.raton(66,112,1,'d')+K.menu(108,46,176,['Rename','Export…','Delete'],1,20)+K.cursor(224,108),
()=>campo(50,34,242,'Format','STL')+campo(50,80,242,'Resolution','Fine')+campo(50,126,242,'Units','Millimeter'),
()=>R(46,150,246,12,'#3a3d40','#8b9095',3,2)+`<path d="M72 150L64 142V50H272V142L264 150Z" fill="${BLB}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`+L([0,1,2,3,4,5,6,7].map(i=>`M66 ${62+11*i}H270`).join(''),'#5f8bcf',1.5)+`<path d="M168 66L188 88A28 28 0 1 1 148 88Z" fill="var(--bg)" stroke="${BLK}" stroke-width="4" stroke-linejoin="round"/>`+L('M72 149L64 141M264 149L272 141',BLK,6),
()=>[[84,0],[222,1]].map(([x,v])=>{const w=v?96:44,h=v?44:104,X=x-w/2,Y=144-h;return R(X-14,144,w+28,9,'#3a3d40','#8b9095',3,2)+R(X,Y,w,h,BLB,'#333',2,2.5)+L(Array.from({length:Math.floor(h/9)},(_,i)=>`M${X+2} ${Y+9*(i+1)}H${X+w-2}`).join(''),BLK,1.5)+(v?'':L(`M${X-7} ${Y+36}l14 -4l12 6l14 -6l18 4`,'#cf2e22',5))}).join('')+T(84,180,'splits here',17,'var(--red)','middle',600)+T(222,180,'strong',17,'var(--grn)','middle',600)],undefined,1);
const plano=(b='',x=50,y=12,w=238,h=166)=>hojaB(x,y,w,h)+R(x+6,y+6,w-12,h-12,'none','#a7adb2',1,1.5)+b;
WIKI.pasos('tallerplano',[
()=>K.raton(66,112,1,'d')+K.menu(108,46,184,['Export…','Create drawing of…','Delete'],1,17)+K.cursor(244,100),
()=>plano(K.frente(66,130,30)+R(212,42,9,109*.8,K.ALU[1],'#333',1,2)+R(66,144,120,9,K.ALU[1],'#333',1,2)),
()=>plano(K.frente(88,134,29)+K.cota(88,147,204,147,'',1,'#cf2e22')+t(146,168,'4 in',18,'#cf2e22')+K.cota(222,29,222,134,'',1,'#cf2e22')+t(230,88,'3.625',17,'#cf2e22','start')),
()=>plano(['Material: aluminum','Thickness: 1/4 in','Quantity: 2'].map((l,i)=>T(68,56+38*i,l,20,'#111','start',600)+L(`M66 ${67+38*i}H270`,'#c4c9cd',2)).join('')),
()=>plano(K.frente(62,142,26),50,12,128,166)+K.flecha(186,94,218,94)+arch(226,54,'PDF','#cf2e22',.8)],undefined,1);
FIG.tallerpapel=['-8 -8 464 266',()=>{const x=30,y=222,s=56;return fondo(464,266)+hojaB(8,8,266,232)+lineas(x,y,s)+`<g opacity=".94">${O(x+2*s,y-2.375*s,62,'#2f3134','#8c8c8c',3)+K.tornillos().map(([a,b])=>O(x+a*s,y-b*s,6.5,'#c7c7c7','#111',2)).join('')+O(x+2*s,y-2.375*s,33,'#4a4c50','#8c8c8c',2)+O(x+2*s,y-2.375*s,10,'#c7c7c7','#444')}</g>`+bien(250,34)+T(292,84,'real motor',21,C,'start',600)+L('M286 78L212 84','var(--mut)',3)+T(292,186,'paper',21,C,'start',600)+T(292,214,'100%, no scaling',18,'var(--red)','start',600)}];
const tabla=(x,y,w,fs,k=-1)=>R(x,y,w,30*fs.length,'#fff','#8b9095',4,2)+fs.map(([a,b],i)=>(i==0?R(x,y,w,30,'#3a3d40','#8b9095',4,2):i==k?R(x+2,y+30*i,w-4,30,'#cfe0fb','none',0):'')+T(x+10,y+30*i+21,a,17,i?'#111':'#fff','start',i?500:600)+T(x+w-12,y+30*i+21,b,17,i?'#111':'#fff','end',600)+(i?L(`M${x} ${y+30*i}H${x+w}`,'#c4c9cd',1.5):'')).join('');
WIKI.pasos('tallercompras',[
()=>R(46,14,246,162,'var(--bg)','#8b9095',8,3)+K.frente(60,120,20)+R(150,14,142,162,'#eef0f1','#8b9095',8,2.5)+K.ic('bom',180,54,1.1,'#222')+t(200,61,'BOM',19,'#111','start')+[0,1,2].map(i=>R(162,108+22*i,90,12,'#c4c9cd','none',3)+R(262,108+22*i,18,12,'#8b9095','none',3)).join('')+ojo(207,54,43),
()=>[['Robot',0],['Intake',1],['Motor plate',2],['Tube',2],['Shooter',1]].map(([l,n],i)=>{const y=38+31*i,x=70+30*n;return(n<2?`<path d="${i==4?`M${x-14} ${y-13}l10 7l-10 7z`:`M${x-18} ${y-11}h15l-7.500 10z`}" fill="${i==4?ROJO:'#1f62c9'}"/>`:'')+T(x+4,y,l,18,C,'start',n<2?600:500)}).join('')+ojo(87,155,16)+T(292,184,'expand',18,'var(--red)','end',600),
()=>K.boton(46,16,118,'Structured','',0,18,36)+K.boton(172,16,118,'Flattened','',1,18,36)+tabla(56,68,224,[['Part','Qty'],['Motor plate','2'],['Screw','24']]).replace('>Part<','>'+(EN?'Part':'Pieza')+'<'),
()=>K.menu(46,24,166,['Export to CSV'],0,19)+K.cursor(192,40)+arch(66,86,'CSV','#2f9e57',.92)+K.flecha(150,130,180,130)+carrito(188,94,.98)],undefined,1);
const mini=(x,y,s=1,op=1)=>G(x,y,s,`<g opacity="${op}">`+R(0,46,120,26,ROJO,'#7d150d',5,3)+R(14,24,92,24,'#d7dadd','#55595e',3,2.5)+[24,96].map(a=>O(a,78,11,'#333','#8c8c8c',3)).join('')+'</g>');
WIKI.pasos('tallermodelo',[
()=>mini(50,66,.9)+K.flecha(166,110,194,110)+arch(204,62,'STEP'),
()=>K.ventana(48,14,240,162,'CAD Assistant',mini(98,68,1.15)),
()=>campo(50,24,242,'Format','glb')+paloma(48,86,1)+t(86,99,'Merge faces within',17,C,'start')+t(86,122,'the same part',17,C,'start')+arch(230,108,'glb','#1f62c9',.7),
()=>K.menu(48,20,236,['Show Assets Folder'],0,20)+K.ic('folder',96,124,3.2,'#d3942a')+t(150,132,'Robot_Name',20,C,'start'),
()=>K.ic('folder',74,96,3,'#d3942a')+R(118,26,170,136,'#fbfbfb','#8b9095',8,2.5)+K.ic('cubo',142,66,1.2,'#1f62c9')+t(164,73,'model.glb',20,'#111','start')+K.ic('doc',142,122,1.2,'#1f62c9')+t(164,129,'config.json',20,'#111','start'),
()=>mini(34,78,1)+R(66,60,56,42,BLB,BLK,5,3)+`<g class="jala">${R(148,112,54,14,'#f0c63c','#333',4,2.5)}</g>`+t(292,52,'model_0.glb',19,'var(--blue)','end')+L('M178 56L128 74','var(--blue)',3)+t(292,172,'model_1.glb',19,C,'end')+L('M214 156L186 132','var(--mut)',3)],undefined,1);
WIKI.pasos('tallerantes',[
()=>K.ic('version',150,95,6.4,AZ),
()=>K.frente(70,166,42,'negro'),
()=>R(52,60,196,30,K.ALU[1],'#333',2,3)+K.cota(276,60,276,90,'',1)+t(150,142,'1/4 in',34,C),
()=>R(40,54,220,34,'#f0c63c','#6b5410',4,3)+L(Array.from({length:11},(_,i)=>`M${58+18*i} 54v${i%2?12:20}`).join(''),'#6b5410',3)+t(150,142,'in',38,C),
()=>K.frente(70,166,42)+[...K.base,...K.tornillos()].map(([a,b])=>`<circle cx="${70+a*42}" cy="${166-b*42}" r="10" fill="none" stroke="var(--red)" stroke-width="4"/>`).join(''),
()=>K.frente(28,140,28)+K.frente(92,154,28)+t(250,112,'x 2',42,C),
()=>K.persona(82,84,AZ,'',2)+K.persona(206,84,'#2f9e57','',2)+bien(250,42)],'');
WIKI.pinta();
}
