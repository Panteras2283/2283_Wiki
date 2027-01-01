// Dibujos de la página Seguridad al fabricar. Son esquemas: ninguno está a escala.
// Cada aviso de la lista tiene su dibujo, en el mismo orden. Las etiquetas de la esquina dicen qué hace el material: gas venenoso, fuego o rebote.
{
const {R,T,L,C,P,ES,tr}=WIKI,{O,t,fl,bien,mal,mat,cota,guia,G,ROJO,GRIS,NAR,AZ}=P;
Object.assign(ES,{"SDS":"HDS","Lid closed":"Tapa cerrada","Laser":"Láser","Fake leather":"Piel sintética","Colored leather":"Piel de color","Teflon":"Teflón","Neoprene, halogens":"Neopreno, halógenos","Nylon, urethane":"Nylon, uretano","Fiberglass, circuits":"Fibra de vidrio","Carbon fiber":"Fibra de carbono","Epoxy, garolite":"Epóxico, garolita","PVB film":"Película PVB","Beryllium":"Berilio","Treated wood":"Madera tratada","Galvanized":"Galvanizada",
"Foam, foamboard":"Unicel, foamboard","EPP foam":"Espuma EPP","Polycarbonate":"Policarbonato","Bare metal":"Metal","Powder, liquid, food":"Polvo, líquido, comida","Wet stone, ceramic":"Piedra, cerámica mojada","Batteries, sealed cans":"Pilas y latas cerradas","No name":"Sin nombre","Name and maker":"Nombre y marca","Data sheet":"Hoja de datos","UNKNOWN":"DESCONOCIDO","NO LASER":"NO LÁSER","Acrylic":"Acrílico","Not by eye":"No a ojo",
"Plywood":"Triplay","no pine":"sin pino","Cardboard":"Cartón","Ask first":"Pregunta antes","Mentor decides":"Decide el mentor","outdoors":"a la calle","Clean tray":"Charola limpia","within 4.6 m":"a 4.6 m o menos","Never tape it":"Nunca con cinta","3 to 5 min":"3 a 5 min","It smells: stop":"Huele: para","Hands out":"Manos fuera","It is hot":"Está caliente","Someone watching":"Alguien viendo","Fan on":"Extracción","Air blowing":"Aire soplando",
"STOP":"PARO","Beam off":"Rayo apagado","Air and fan off":"Aire y ventilador","off":"apagados","Shout: mentor!":"¡Mentor!","Mentor only":"Solo el mentor","Exit behind you":"Salida a tu espalda","Out and 911":"Afuera y 911","EXIT":"SALIDA","DO NOT USE":"NO USAR",
"Closed: Class 1":"Cerrado: Clase 1","Open: Class 4":"Abierto: Clase 4","the bounce blinds you":"el rebote te ciega","1064 nm · OD":"1064 nm · OD","printed on the glasses":"impreso en los lentes","beam inside":"rayo adentro","Carry: yes":"Cargar: sí","Drill: never":"Taladro: nunca","Both sides":"Los dos lados","Two boards":"Dos tablas","Softly":"Suave","Wait":"Espera","aluminum":"aluminio","steel":"acero","Glasses on":"Lentes puestos",
"100 mm or more":"100 mm o más","punch":"punzón","die":"dado","It traps you":"Te atrapa","front of the machine":"frente de la máquina","A stray step":"Un pisotón","fires it":"la dispara","Under 18: no":"Menor de 18: no","suction":"aspiración","It seals":"Que selle","paper":"papel","Vacuum":"Aspira","Air and distance":"Aire y distancia","Closed for ABS":"Cerrada para ABS","It burns":"Quema","Not alone":"Nunca sola","smoke":"humo","Round":"Redonda","Sharp":"Filosa","Class 1":"Clase 1","at most":"como máximo","sheet going up":"la lámina sube"});
const PIEL='#d9a17c',PIELB='#7a4a2c',AMA='#f0c63c',N='#1b1b1d',OSC='#4a5058',MAD='#d8b075',MADB='#7a5326',B='#f4f5f6',
flama=(x,y,s=1)=>G(x,y,s,`<path class="onda" style="animation-duration:2.4s" d="M0 0C-26-8-22-36-6-52C-6-38 4-36 4-60C22-44 26-10 0 0z" fill="#f26d23" stroke="#8a3a0c" stroke-width="2"/><path d="M0-3C-11-8-8-22 0-28C8-20 11-8 0-3z" fill="#f0c63c"/>`),
// nube con calavera: gas venenoso
gas=(x,y,s=1)=>G(x,y,s,`<path d="M-30 26Q-50 24-46 4Q-44-12-28-12Q-22-36 2-34Q22-34 28-16Q48-16 48 6Q48 26 28 26z" fill="#c3d94e" stroke="#4d5c10" stroke-width="3" stroke-linejoin="round"/><path d="M0-22C-18-22-20 0-10 6V15H10V6C20 0 18-22 0-22z" fill="#fff" stroke="#222" stroke-width="2.5"/>`+O(-6.5,-5,4,'#222')+O(6.5,-5,4,'#222')+L('M-3.5 9V14M3.5 9V14','#222',2)),
nom=(s,z=26)=>T(150,178,s,z,C,'middle',600),
humo=(x,y,s=1,c='var(--mut)')=>G(x,y,s,L('M0 0q-12-12 0-24t0-24',c,6,'class="onda"')+L('M20 4q-12-12 0-24t0-24',c,6,'class="onda o2"')),
ray=(x,a,b)=>L(`M${x} ${a}V${b}`,'#ff2d1f',5),
// cabezal del láser: la boquilla apunta hacia abajo y su punta queda en (x,y)
cabz=(x,y,s=1)=>G(x,y,s,R(-20,-46,40,28,OSC,GRIS,4,3)+`<path d="M-14-18H14L5 0H-5z" fill="#9aa0a5" stroke="${GRIS}" stroke-width="3" stroke-linejoin="round"/>`),
// máquina láser de CO2 vista de frente, 150 x 104. ab: tapa abierta
maq=(x,y,s=1,ad='',ab=0)=>G(x,y,s,R(8,96,14,14,'#333')+R(128,96,14,14,'#333')+R(0,42,150,58,OSC,GRIS,6,3)+(ab?R(4,-34,142,34,'#f4b26a99','#8a5a20',5,3)+L('M12 0V42M138 0V42',GRIS,4)+R(8,14,134,30,N,'none',2):R(4,2,142,44,N,GRIS,5,3)+R(14,9,122,31,'#f4b26a55','#8a5a20',3,2))+ad+O(132,72,8,ROJO,'#fff',2)+R(12,62,34,20,'#cfe3d0','#222',3,2)),
gente=(x,y,s=1,c=ROJO,o={})=>G(x,y,s,`<path d="M-32 66Q-32 28 0 28T32 66z" fill="${c}" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`+O(0,4,20,PIEL,PIELB,3)+`<path d="M-20 0Q-20-20 0-20T20 0Q10-8 0-8T-20 0z" fill="#3a2a20"/>`+(o.len?R(-17,-1,34,12,'#bfe4ffcc','#20405a',5,2.5):O(-7,5,2.6,'#222')+O(7,5,2.6,'#222'))+(o.grita?O(0,14,5,'#5a1a14','#222',1.5):L('M-5 14Q0 17 5 14','#5a2a14',2))+(o.m?t(0,56,'M',22,'#fff'):'')),
ojoh=(x,y,s=1)=>G(x,y,s,`<path d="M-30 0Q0-28 30 0Q0 28-30 0z" fill="#fff" stroke="#222" stroke-width="4"/>`+O(0,0,11,AZ,'#123a80',2)+O(0,0,5,'#111')),
// mano que apunta a la derecha; la punta de los dedos queda en (x,y)
mano=(x,y,g=0,s=1,c=PIEL,b=PIELB)=>`<g transform="translate(${x} ${y})rotate(${g})scale(${s})">`+R(-112,-15,42,32,c==PIEL?AZ:c,c==PIEL?'#123a80':b,4,3)+R(-78,-21,46,44,c,b,12,3)+[0,1,2,3].map(i=>R(-42,-21+11*i,[36,42,40,32][i],11,c,b,5.5,2.5)).join('')+`<path d="M-66-18Q-52-40-34-36Q-28-28-40-22L-50-16z" fill="${c}" stroke="${b}" stroke-width="2.5" stroke-linejoin="round"/>`+'</g>',
GUA='#7f8fa0',GUAB='#2b3640',guante=(x,y,g,s)=>mano(x,y,g,s,GUA,GUAB),
vent=(x,y,r=26,c=AZ)=>R(x-r-6,y-r-6,2*r+12,2*r+12,'#333',GRIS,6,3)+`<g class="gira">${O(x,y,r,'#e9edf0','#555',2)}${[0,90,180,270].map(a=>`<path d="M0 0Q${r*.2} ${-r*.85} ${r*.72} ${-r*.5}z" fill="${c}" stroke="#222" stroke-width="1.5" transform="translate(${x} ${y})rotate(${a})"/>`).join('')}${O(x,y,5,'#222')}</g>`,
ext=(x,y,s,n)=>G(x,y,s,`<path d="M0 34Q0 12 20 12T40 34V110H0z" fill="${ROJO}" stroke="#7d150d" stroke-width="3"/>`+R(13,-2,14,16,'#333','#111',2,2)+L('M8-6H36M27 4Q56 4 54 44','#222',5)+R(4,46,32,30,'#fff','#7d150d',2,1.5)+t(20,68,n,n.length>2?17:18,'#111')),
hoja=(x,y,w,h,b='')=>R(x,y,w,h,'#fff','#555',3,2.5)+b,
cruz=(x,y,r=24)=>L(`M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}`,'#cf2e22',8),
no=(x,y,r=30)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#cf2e22" stroke-width="7"/>`+L(`M${x-r*.7} ${y-r*.7}L${x+r*.7} ${y+r*.7}`,'#cf2e22',7),
gomo=(x,y,r,n,f)=>`<path d="${Array.from({length:n*4},(_,i)=>{const a=i/(n*4)*2*Math.PI,q=(i%4<2)?r:r*.8;return(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('')}z" fill="${f}" stroke="#555" stroke-width="2.5" stroke-linejoin="round"/>`,
veta=(x,y,w,h,c=MADB)=>L([.22,.5,.78].map((k,i)=>`M${x+8} ${y+h*k}q${w*.2} ${i%2?7:-7} ${w*.42} 0t${w*.42} 0`).join(''),c,2);

WIKI.pasos('sggas',[
()=>R(48,42,92,92,B,'#777',3,3)+t(94,84,'PVC',36,'#222')+O(150,116,24,'#d8424a','#7d150d',3)+O(150,116,8,'#fff','#7d150d',3)+gas(236,80)+nom('PVC, Kydex'),
()=>R(66,28,86,116,'#5b3a26','#2a1710',8,3)+R(72,35,58,102,'none','#c9a37e',5,2)+L('M139 28V144','#111',6)+t(102,94,'PVC?',21,'#fff')+gas(236,80)+nom('Fake leather'),
()=>`<path d="M56 38Q76 54 100 44Q126 54 148 34Q158 44 150 62Q140 84 152 108Q160 128 146 140Q126 122 102 134Q76 122 58 142Q44 132 52 110Q64 84 52 62Q46 46 56 38z" fill="#b3417a" stroke="#5a1a3a" stroke-width="3" stroke-linejoin="round"/>`+t(101,99,'Cr',34)+gas(236,80)+nom('Colored leather'),
()=>L('M96 134H172','#cfd4d8',14,'style="stroke-linecap:butt"')+O(96,88,50,'#fff','#8a9298',3)+O(96,88,40,'none','#c4cacf',2)+O(96,88,28,AZ,'#123a80',3)+O(96,88,17,'var(--bg)','#123a80',3)+gas(236,80)+nom('Teflon'),
()=>[['Cl',52,34],['F',104,34],['Br',52,86],['I',104,86]].map(([a,x,y])=>R(x,y,48,48,AMA,'#6a5200',5,3)+t(x+24,y+34,a,27,'#111')).join('')+gas(236,80)+nom('Neoprene, halogens',25),
()=>[54,82,110,138].map(x=>R(x-10,38,20,16,'#d23b2f','#7d150d',3,2.5)).join('')+R(40,52,112,66,'#e2483b','#7d150d',4,3)+t(96,97,'ABS',34)+gas(236,62,.86)+flama(236,150,.86)+nom('ABS'),
()=>gomo(96,86,54,14,'#f1ead6')+O(96,86,14,'var(--bg)','#555',3)+t(96,64,'PA',22,'#333')+gas(236,80)+nom('Nylon, urethane'),
()=>R(42,40,112,92,'#1f7a46','#0c3d21',4,3)+L('M54 58H84V86M142 116H112V96M54 116H76V104M142 56H120V72','#d8b24a',4)+R(82,70,36,28,N,'#777',2,2)+[[54,58],[142,116],[54,116],[142,56]].map(([x,y])=>O(x,y,5,'#d8b24a')).join('')+gas(236,80)+nom('Fiberglass, circuits'),
()=>R(42,38,112,72,'#26282b','#0c0c0c',2,3)+Array.from({length:35},(_,i)=>(i%7+(i/7|0))%2?R(42+16*(i%7),38+14.4*(i/7|0),16,14.4,'#4a4e54','none',0):'').join('')+R(42,120,112,18,'#26282b','#8c8c8c',8,3)+gas(236,80)+nom('Carbon fiber'),
()=>[0,1,2,3,4].map(i=>R(40,64+13*i,112,13,i%2?'#e0b45a':'#8a5a2c','#4a2c10',1,1.5)).join('')+R(66,20,26,34,'#fff','#555',3,2.5)+R(102,20,26,34,'#fff','#555',3,2.5)+t(79,45,'A',20,'#111')+t(115,45,'B',20,'#111')+gas(236,80)+nom('Epoxy, garolite'),
()=>R(46,44,106,28,'#a9d8f0','#3d7ea6',2,3)+R(46,72,106,14,'#e8d25a','#7a6610',0,3)+R(46,86,106,28,'#a9d8f0','#3d7ea6',2,3)+gas(236,80)+nom('PVB film'),
()=>R(48,34,96,96,'#e8e2d2','#666',4,3)+t(96,96,'Be',44,'#111')+[60,132].map(x=>O(x,46,5,'var(--bg)','#666',2)).join('')+gas(236,80)+nom('Beryllium'),
()=>R(40,40,114,40,'#93a468','#4c5a2a',2,3)+veta(40,40,114,40,'#4c5a2a')+R(40,88,114,40,'#93a468','#4c5a2a',2,3)+veta(40,88,114,40,'#4c5a2a')+gas(236,80)+nom('Treated wood'),
()=>R(42,38,112,96,'#aeb6bd','#4c545b',2,3)+[[42,38,'30 0 14 26-44 0'],[86,38,'34 0-10 34-28-8'],[120,60,'34 -10 0 40-26 -4'],[42,84,'34-10 14 28-48 10'],[92,82,'30 8-10 30-32-6'],[60,112,'36-6 6 28-42 0'],[118,106,'36-8 0 36-30 0']].map(([x,y,d],i)=>`<path d="M${x} ${y}l${d}z" fill="${i%2?'#d5dbe0':'#8f98a0'}" stroke="#77808a"/>`).join('')+t(98,98,'Zn',36,'#111')+gas(236,80)+nom('Galvanized')],'no');

WIKI.pasos('sgfuego',[
()=>R(48,42,104,88,'#fbfbfb','#888',3,3)+Array.from({length:30},(_,i)=>O(58+17*(i%6)+(i%12>5?6:0)-(i%12>5&&i%6==5?8:0),53+16*(i/6|0),6,'#eef0f1','#c2c6ca',1.5)).join('')+flama(236,132,1.7)+nom('Foam, foamboard'),
()=>R(44,36,112,44,'#3b3f45','#111',10,3)+flama(72,46,.6)+flama(124,46,.6)+[66,98,132].map((x,i)=>`<path class="baja" style="animation-delay:${i*.4}s" d="M${x} ${84+8*i%14}q9 15 0 20q-9-5 0-20z" fill="#3b3f45" stroke="#111" stroke-width="2"/>`+flama(x,118+8*i%14,.32)).join('')+flama(236,132,1.7)+nom('EPP foam'),
()=>`<path d="M70 58Q70 48 80 44V32H108V44Q138 46 138 72V134H62V72z" fill="#f4f6f7" stroke="#7a8288" stroke-width="3" stroke-linejoin="round"/><path d="M112 58Q126 60 126 74V100H112z" fill="var(--bg)" stroke="#7a8288" stroke-width="3"/>`+R(78,20,32,14,AZ,'#123a80',3,2.5)+t(88,112,'HDPE',18,'#222')+flama(236,132,1.7)+nom('HDPE'),
()=>R(42,42,116,88,P.MAT.pc[0],P.MAT.pc[1],2,3)+`<path d="M98 42Q94 62 102 82T96 130H104Q110 106 108 84T106 42z" fill="#7a4a1c" stroke="#3a200a" stroke-width="2"/>`+humo(96,38,.62)+t(70,94,'PC',26,'#222')+flama(224,138,1.4)+gas(248,44,.62)+nom('Polycarbonate')],'no');

WIKI.pasos('sgotros',[
()=>mat('alu',36,126,228,20)+cabz(110,54)+ray(110,56,124)+L('M112 124L196 34','#ff2d1f',5)+`<path d="M203 26l-4 20-14-13z" fill="#ff2d1f"/>`+nom('Bare metal'),
()=>`<path d="M22 138Q42 104 62 92Q84 108 100 138z" fill="#d9c9a0" stroke="#7a6636" stroke-width="3"/>`+[[40,84],[70,74],[88,90]].map(([x,y])=>O(x,y,3,'#b09a60')).join('')+R(130,72,46,66,'#e6b13a','#6a4a08',6,3)+R(142,52,22,22,'#e6b13a','#6a4a08',3,3)+flama(153,130,.75)+`<path d="M236 76Q206 62 206 98Q208 138 226 138Q236 132 246 138Q266 136 268 98Q266 62 236 76z" fill="#d8352a" stroke="#7d150d" stroke-width="3"/>`+L('M236 76Q236 62 248 54','#5a3a1a',5)+nom('Powder, liquid, food',25),
()=>R(80,30,140,108,P.MAT.acr[0],P.MAT.acr[1],3,3)+t(150,112,'?',84,'#111')+nom('No name'),
()=>`<path d="M62 138L74 62L128 40L206 52L238 100L230 138z" fill="#a9a59c" stroke="#5c574d" stroke-width="3" stroke-linejoin="round"/>`+L('M150 66L138 88L158 104L146 130','#3a362e',4)+fl('M196 48L222 24',228,18,-44,ROJO)+fl('M96 46L78 24',73,18,230,ROJO)+[[104,96],[184,112]].map(([x,y])=>`<path d="M${x} ${y-15}Q${x+12} ${y+3} ${x} ${y+10}Q${x-12} ${y+3} ${x} ${y-15}z" fill="#3f7fe0" stroke="#123a80" stroke-width="2"/>`).join('')+nom('Wet stone, ceramic',25),
()=>R(62,58,86,80,'#3a3f45','#111',6,3)+R(78,48,16,11,'#999','#333',1,2)+R(116,48,16,11,'#999','#333',1,2)+t(86,90,'−',28)+t(124,90,'+',28)+R(188,62,52,76,'#cf2e22','#7d150d',8,3)+`<path d="M192 62Q196 46 206 46H222Q232 46 236 62z" fill="#bbb" stroke="#555" stroke-width="3"/>`+R(206,34,16,13,'#eee','#555',2,2)+flama(214,126,.8)+nom('Batteries, sealed cans',25)],'no');

WIKI.pasos('sgplastico',[
()=>R(64,30,180,112,P.MAT.acr[0],P.MAT.acr[1],3,3)+`<path d="M64 30H200Q190 74 226 84L244 142H64z" fill="#fff" stroke="#777" stroke-width="2.5"/><path d="M200 30Q190 74 226 84Q214 50 244 34z" fill="#d6dadd" stroke="#777" stroke-width="2.5"/>`+t(130,80,'PMMA',30,'#111')+L('M92 102H172M92 118H150','#999',6)+nom('Name and maker'),
()=>hoja(86,14,100,132,t(136,42,tr('SDS'),24,'#111')+L('M100 60H172M100 76H160M100 108H172M100 124H150','#aaa',6)+R(100,84,60,14,'#ffd3cd','none',2)+L('M102 91H156','#cf2e22',6))+O(196,92,30,'#cfe8ff88','#222',5)+L('M217 114L244 142','#6f767d',10)+t(196,100,'PVC',22,'#111')+nom('Data sheet'),
()=>R(40,32,220,112,P.MAT.acr[0],P.MAT.acr[1],3,3)+R(54,50,192,76,'#fff','#cf2e22',4,5)+t(150,82,'UNKNOWN',23,'#111')+t(150,114,'NO LASER',28,'#b3261e')+nom('No name'),
()=>R(52,30,92,84,P.MAT.acr[0],P.MAT.acr[1],3,3)+R(160,30,92,84,P.MAT.acr[0],P.MAT.acr[1],3,3)+t(98,86,'?',40,'#111')+t(206,86,'?',40,'#111')+T(82,144,'Acrylic',24,C,'middle',600)+T(294,144,'Polycarbonate',24,C,'end',600)+T(150,178,'Not by eye',26,'var(--red)','middle',600)],'n');

WIKI.pasos('sgentra',[
()=>mat('acr',34,42,112,92)+flama(90,116,.8)+ojoh(222,88,1.2)+nom('Acrylic'),
()=>mat('mdf',26,60,96,66)+humo(66,56,.6)+L('M126 92H150',GRIS,20,'style="stroke-linecap:butt"')+vent(184,92)+fl('M222 92H262',266,92)+T(218,48,'outdoors',25,'var(--grn)','middle',600)+nom('MDF'),
()=>[0,1,2,3,4].map(i=>R(36,48+16*i,120,16,i%2?'#b98a4e':MAD,MADB,1,2)).join('')+`<path d="M226 34L252 72H240L262 104H190L212 72H200z" fill="#3c8a4a" stroke="#1c4a26" stroke-width="3" stroke-linejoin="round"/>`+R(219,104,14,22,'#7a5326')+no(226,82,42)+nom('Plywood'),
()=>R(40,56,112,82,'#c99a62',MADB,2,3)+`<path d="M40 56L20 34H76L96 56zM152 56L172 34H116L96 56z" fill="#dcb17c" stroke="${MADB}" stroke-width="3" stroke-linejoin="round"/>`+flama(96,130,.8)+ojoh(230,88,1.2)+nom('Cardboard'),
()=>`<path d="M28 62H172V86Q160 84 158 92Q156 112 150 112Q144 112 142 94Q138 84 124 86Q116 88 114 104Q112 136 104 136Q96 136 94 104Q92 86 78 86Q64 86 62 96Q60 118 54 118Q48 118 46 96Q44 86 28 86z" fill="#cfe6ee" stroke="#5a8796" stroke-width="3" stroke-linejoin="round"/>`+t(66,80,'PETG',17,'#222')+cabz(128,50,.8)+ray(128,52,62)+gente(236,74,.84,AZ,{m:1})+T(236,42,'?',34,C,'middle',700)+nom('Ask first'),
()=>R(34,72,124,46,'#fafafa','#777',20,3)+`<ellipse cx="148" cy="95" rx="13" ry="22" fill="#e6e8ea" stroke="#777" stroke-width="3"/>`+t(88,103,'POM',24,'#222')+`<path d="M92 70C66 60 72 36 88 18C104 36 116 58 92 70z" fill="#7fb0ff44" stroke="#5a8ce0" stroke-width="3" stroke-dasharray="6 6"/>`+gente(236,74,.9,AZ,{m:1})+nom('Mentor decides')],'');

const fondoM=ray(75,30,40)+R(66,16,18,14,'#9aa0a5','#ddd',2,1.5)+L('M22 41H128',AMA,4);
WIKI.pasos('sgcorte',[
()=>maq(14,40,1,fondoM)+ojoh(196,46,.8)+gente(246,86,1)+nom('Someone watching'),
()=>maq(6,44,.92,fondoM)+L('M140 104H168V72H184',GRIS,18,'style="stroke-linecap:butt"')+vent(206,72,20)+L('M242 20V150',C,6)+fl('M246 72H278',282,72)+T(232,38,'outdoors',23,'var(--grn)','end',600)+nom('Fan on'),
()=>mat('acr',34,120,232,20)+cabz(150,82,1.3)+ray(150,84,120)+[-1,1].map(k=>L(`M${150+k*12} 88L${150+k*36} 114`,AZ,6,'class="onda"')+L(`M${150+k*22} 84L${150+k*58} 112`,AZ,6,'class="onda o2"')).join('')+L('M178 52H262',AZ,9)+nom('Air blowing'),
()=>L('M30 56H214',GRIS,7)+[44,72,100,128,156,184,206].map(x=>L(`M${x} 56V74`,GRIS,5)).join('')+`<path d="M22 84H222V136H22z" fill="none" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>`+[[40,122],[62,126],[88,120],[110,126]].map(([x,y],i)=>`<rect x="${x-8}" y="${y-6}" width="16" height="12" fill="${i%2?MAD:'#a9d8f0'}" stroke="#444" stroke-width="2" transform="rotate(${i*31} ${x} ${y})"/>`).join('')+L('M150 128H176L236 40Q246 22 270 22','#6f767d',13)+R(134,120,34,16,'#333',GRIS,3,2)+fl('M190 110H186',178,110,180,'none')+nom('Clean tray'),
()=>maq(4,46,.72)+ext(206,46,.86,'CO2')+ext(258,60,.72,'ABC')+cota(114,136,204,136)+guia('M112 122V146')+T(150,178,'within 4.6 m',26,'var(--red)','middle',600),
()=>maq(14,42,.86,L('M75 -20V28','#ff2d1f',5)+L('M22 29H128',AMA,4),1)+R(202,76,60,46,'#3b4148','#8c8c8c',5,3)+R(220,58,24,18,AMA,'#6a5200',3,2.5)+`<g transform="rotate(-12 232 62)">${R(180,48,104,26,'#c9ced2dd','#777',2,2.5)}</g>`+cruz(232,72,38)+nom('Never tape it'),
()=>maq(6,44,.86)+vent(212,48,20)+fl('M236 48H264',268,48)+O(212,116,32,'#fff','#222',4)+`<path d="M212 116V88A28 28 0 0 1 238.6 107.4z" fill="${AMA}"/>`+L('M212 116V92M212 116L234 109','#222',4)+nom('3 to 5 min'),
()=>humo(38,136,1.3,'#8aa320')+humo(80,140,1.3,'#8aa320')+gente(150,66,1.15)+O(244,88,34,AMA,'#222',3)+O(244,88,23,ROJO,'#7d150d',4)+t(244,95,'STOP',15)+fl('M190 88H196',204,88)+nom('It smells: stop'),
()=>[60,96,132,168,204].map(x=>`<path d="M${x-6} 146L${x} 112L${x+6} 146z" fill="${GRIS}"/>`).join('')+`<g transform="rotate(24 132 112)">${mat('alu',90,104,84,10)}</g>`+cabz(82,86,.9)+fl('M34 60H52',58,60,0,'#cf2e22')+P.ojo(94,92,20)+mano(216,72,180,.58)+cruz(238,74,26)+nom('Hands out'),
()=>mat('ace',66,108,168,26)+[96,140,184].map(x=>L(`M${x} 98q-10-10 0-20t0-20`,'#e2571f',6,'class="onda"')).join('')+mano(208,72,140,.52)+no(224,58,34)+nom('It is hot')],'');

const quem=(s=1)=>flama(75,42,.42*s);
WIKI.pasos('sgapaga',[
()=>R(92,54,116,84,AMA,'#222',8,4)+O(150,96,36,ROJO,'#7d150d',5)+t(150,104,'STOP',22)+mano(176,72,130,.72)+nom('Beam off'),
()=>vent(98,82,30)+cruz(98,82,34)+cabz(210,78,1.1)+[-1,1].map(k=>L(`M${210+k*12} 86L${210+k*34} 116`,AZ,6)).join('')+cruz(210,90,34)+T(150,152,'Air and fan off',24,C,'middle',600)+(tr('off')=='off'?'':T(150,178,'off',24,C,'middle',600)),
()=>maq(12,46,1,quem(1.4))+gente(236,78,1,ROJO,{grita:1})+T(214,36,"Shout: mentor!",22,'var(--red)','middle',600)+nom('Lid closed'),
()=>maq(12,46,1,quem())+`<path d="M6 60Q14 32 86 34T174 60L168 98Q150 88 132 98T96 96T58 98T8 96z" fill="#c9453a" stroke="#7d150d" stroke-width="3" stroke-linejoin="round"/>`+gente(234,76,1,AZ,{m:1})+L('M206 122L168 94',PIEL,12)+nom('Mentor only'),
()=>flama(34,142,1.3)+L('M112 84L62 112','#dfe8ee',16,'class="onda"')+L('M128 78L108 86','#222',8)+ext(116,62,.72,'CO2')+gente(186,74,1,AZ,{m:1})+R(238,44,46,98,'#1b7a3c','#fff',2,3)+O(274,96,4,'#fff')+T(150,178,'Exit behind you',26,'var(--grn)','middle',600),
()=>R(196,30,80,116,'#1b7a3c','#fff',3,3)+t(236,56,'EXIT',19)+R(212,66,48,80,'var(--bg)','#fff',2,2)+gente(58,84,.8,ROJO)+gente(116,84,.8,AZ,{m:1})+fl('M150 108H186',192,108,0,'#1b7a3c')+T(150,178,'Out and 911',26,'var(--red)','middle',700),
()=>maq(8,50,.96)+vent(206,84,20)+`<g transform="rotate(-5 80 92)">${R(16,70,130,36,'#fff','#cf2e22',4,5)}${t(81,96,'DO NOT USE',tr('DO NOT USE').length>8?19:22,'#b3261e')}</g>`+fl('M234 84H266',272,84)+nom('Wait')],'n');

WIKI.pasos('sgojos',[
()=>maq(20,34,1.06,fondoM)+gente(246,74,1)+T(100,24,'beam inside',18,C,'middle',600)+T(150,178,'Closed: Class 1',24,'var(--grn)','middle',700),
()=>mat('alu',20,112,170,14)+cabz(96,48,.9)+L('M96 50V110M98 110L214 62','#ff2d1f',5,'stroke-dasharray="9 9"')+ojoh(246,50,1.1)+P.ojo(246,50,40)+T(150,150,'the bounce blinds you',20,'var(--red)','middle',600)+T(150,178,'Open: Class 4',24,'var(--red)','middle',700),
()=>L('M36 70L62 58M264 70L238 58','#6f767d',7)+R(54,46,84,62,'#8fd18a','#1c4a26',18,5)+R(162,46,84,62,'#8fd18a','#1c4a26',18,5)+L('M138 66Q150 58 162 66','#6f767d',6)+t(96,84,'1064 nm',17,'#111')+t(204,84,'OD 5 +'.slice(0,2),24,'#111')+T(150,146,'printed on the glasses',20,C,'middle',600)+T(150,178,'1064 nm · OD',24,C,'middle',700)],'',1);

// taladro de banco: la punta de la broca queda en (x,y)
const banco=(x,y,s=1,h=126)=>G(x,y,s,R(46,-112,14,h,'#9aa0a5','#444',2,3)+R(-34,-112,98,42,NAR,'#8a3a0c',8,3)+R(-11,-70,22,16,'#333',GRIS,3,2.5)+`<path d="M-9-54H9L5-42H-5z" fill="#555" stroke="${GRIS}" stroke-width="2"/>`+R(-3.5,-42,7,36,'#c7ccd0','#444',1,1.5)+`<path d="M-3.5-6L0 0L3.5-6z" fill="#444"/>`+L('M-3-36L3-30M-3-26L3-20M-3-16L3-10','#444',1.8));
WIKI.pasos('sgguantes',[
()=>mat('alu',62,40,176,96)+guante(98,92,0,.8)+guante(202,92,180,.8)+bien(26,28)+nom('Carry: yes'),
()=>banco(178,126,.96)+R(120,136,130,10,'#777','#333',2,2.5)+mat('alu',128,126,100,10)+guante(170,98,0,.86)+`<path d="M160 68Q180 58 196 72" fill="none" stroke="#cf2e22" stroke-width="6" stroke-linecap="round"/><path d="M202 80l-14-2 11-13z" fill="#cf2e22"/>`+P.ojo(174,96,30)+mal(26,28)+T(150,178,'Drill: never',26,'var(--red)','middle',600)],'',1);

const tabla=(x,y,w)=>R(x,y,w,16,MAD,MADB,2,2.5),prensa=(x)=>`<path d="M${x-10} 84V72H${x+22}V150H${x-10}V138" fill="none" stroke="#333" stroke-width="8" stroke-linejoin="round"/>`+L(`M${x-10} 128V150`,'#333',6);
WIKI.pasos('sgmetal',[
()=>gente(150,62,1.35,ROJO,{len:1})+nom('Glasses on'),
()=>mat('alu',30,62,150,36)+[[62,1],[98,-1]].map(([y,k])=>`<g transform="translate(180 ${y})scale(1 ${k})rotate(45)scale(.72)">${R(-54,-15,76,12,'#8f98a0','#333',2,2.5)}${L('M-44-9H14','#444',4,'stroke-dasharray="1 7"')}${R(-86,-18,34,18,NAR,'#8a3a0c',6,2.5)}</g>`).join('')+P.ojo(182,62,16)+P.ojo(182,98,16)+nom('Both sides'),
()=>banco(127,88,.72,181)+R(30,138,210,10,'#777','#333',2,2.5)+tabla(52,90,150)+mat('alu',40,106,176,7,1)+tabla(52,113,150)+R(40,129,176,9,'#9aa0a5','#444',1,2)+[62,192].map(x=>L(`M${x} 90V74M${x-12} 74H${x+12}`,'#6f767d',6)+O(x,88,5,'#6f767d')).join('')+nom('Two boards'),
()=>mat('alu',50,100,200,28)+R(142,96,16,36,'var(--bg)','#444',0,2)+R(143,34,14,86,'#c7ccd0','#444',1,2)+`<path d="M143 120L150 134L157 120z" fill="#8a9096" stroke="#444" stroke-width="2"/>`+L('M144 48L156 58M144 66L156 76M144 84L156 94M144 102L156 112','#444',2)+fl('M196 40V70',196,76,90,AZ)+P.ojo(150,126,20)+nom('Softly'),
()=>mat('ace',36,104,130,28)+[62,100,138].map(x=>L(`M${x} 94q-10-10 0-20t0-20`,'#e2571f',6,'class="onda"')).join('')+O(228,90,36,'#fff','#222',4)+L('M228 90V64M228 90L246 100','#222',5)+nom('Wait'),
()=>[['aluminum',70,'#c3c7cb'],['steel',230,'#98a0a8']].map(([n,x,c],i)=>O(x,66,34,i?'#7a6a5a':'#b9b2a6','#333',3)+O(x,66,9,'#333')+`<path d="M${x-40} 134Q${x-16} 104 ${x} 106T${x+40} 134z" fill="${c}" stroke="#444" stroke-width="2.5"/>`+T(x,166,n,26,C,'middle',600)).join('')+L('M150 20V170','var(--red)',5,'stroke-dasharray="12 10"')],'');

// dobladora de prensa vista de lado: quien la usa está a la izquierda. El punzón baja y las dos alas de la lámina suben
const punz=(x,y)=>`<path d="M${x-13} 0H${x+13}V${y-34}L${x} ${y}L${x-13} ${y-34}z" fill="#8a939b" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`,dado=(x,y)=>`<path d="M${x-34} ${y}H${x-20}L${x} ${y+24}L${x+20} ${y}H${x+34}V${y+48}H${x-34}z" fill="#6b747c" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`;
WIKI.pasos('sgdobla',[
()=>punz(226,74)+dado(226,86)+mat('alu',62,80,208,6,1)+mano(84,72,0,.6)+guia('M84 78V150M192 134V152')+cota(84,146,192,146)+P.ojo(226,80,24)+T(150,176,'100 mm or more',24,'var(--red)','middle',700)+T(206,24,'punch',19,C,'end',600)+T(182,122,'die',19,C,'end',600),
()=>R(150,0,130,46,'#4a5058','#222',3,3)+punz(214,104)+dado(214,96)+`<path d="M214 107L104 19M214 107L256 73" fill="none" stroke="#444" stroke-width="10"/><path d="M214 107L104 19M214 107L256 73" fill="none" stroke="#c3c7cb" stroke-width="6"/>`+mano(147,40,36,.5)+fl('M72 124Q66 84 84 56',87,49,-62,'#cf2e22')+P.ojo(136,34,28)+T(88,152,'sheet going up',19,C,'middle',600)+T(150,180,'It traps you',24,'var(--red)','middle',700),
()=>`<path d="M96 128L214 104L220 118L102 142z" fill="${AMA}" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`+R(90,140,140,10,'#555','#8c8c8c',3,2)+`<path d="M108 20H152V64Q196 70 206 96L108 114z" fill="#6b4a36" stroke="#8c8c8c" stroke-width="3" stroke-linejoin="round"/>`+L('M106 116L208 97','#6f767d',7)+fl('M240 40V76',240,84,90,'#cf2e22')+T(150,178,tr('A stray step')+' '+tr('fires it'),tr('A stray step').length>10?22:24,'var(--red)','middle',700),
()=>gente(150,58,1.3)+no(150,78,62)+R(222,36,64,44,'#fff','#222',6,3)+t(254,68,'18+',27,'#111')+T(150,178,'Under 18: no',24,'var(--red)','middle',700)],'',1);

const lija=(x,y)=>R(x,y,70,16,'#7a5326','#3a2410',2,2.5)+R(x+4,y-28,62,28,NAR,'#8a3a0c',8,3);
WIKI.pasos('sgpolvo',[
()=>mat('mdf',24,120,190,22)+lija(56,102)+L('M124 88Q150 88 160 60T214 34H226','#6f767d',13)+R(222,24,60,82,ROJO,'#7d150d',10,3)+O(252,64,15,'#333','#111',2)+O(236,112,8,'#222')+O(268,112,8,'#222')+[[134,110],[146,104],[140,96]].map(([x,y])=>O(x,y,3,'#b98a4e')).join('')+nom('MDF'),
()=>gente(104,62,1.3,ROJO,{len:1})+`<path d="M82 74Q104 64 126 74Q126 98 104 100Q82 98 82 74z" fill="#fff" stroke="#444" stroke-width="3"/>`+O(116,88,5,AZ,'#123a80',2)+L('M82 78L78 72M126 78L130 72','#444',3)+t(100,90,'P3',15,'#111')+T(222,68,'FFP3',36,'var(--grn)','middle',700)+T(222,122,'paper',26,C,'middle',600)+L('M184 114H260','#cf2e22',6)+nom('It seals'),
()=>L('M40 138H262',C,4)+[[66,132],[78,128],[92,133],[84,121]].map(([x,y])=>O(x,y,4,'#b98a4e')).join('')+L('M102 130H122L104 40Q100 20 78 20','#6f767d',12)+bien(48,44)+L('M156 26L206 104',MAD,9)+`<path d="M194 100L216 88L244 130L206 136z" fill="#d6b84a" stroke="#6a5200" stroke-width="3" stroke-linejoin="round"/>`+[[258,120],[268,104],[252,98]].map(([x,y])=>O(x,y,4,'#b98a4e')).join('')+cruz(206,82,38)+nom('Vacuum')],'');

const imp=(x,y,s=1,ce=0,b='')=>G(x,y,s,(ce?R(-8,-14,136,136,'#bfe0f044','#5a7f94',6,4):'')+L('M8 0V108M112 0V108',GRIS,9)+L('M8 4H112',GRIS,9)+R(-4,106,128,14,'#333','#111',4,2.5)+R(20,94,80,8,'#555','#111',2,2)+R(44,26,32,26,NAR,'#8a3a0c',3,2.5)+`<path d="M52 52H68L62 64H58z" fill="#d8b24a" stroke="#5a4208" stroke-width="2"/>`+(b||mat('pla',42,66,36,28)));
WIKI.pasos('sgimprime',[
()=>imp(16,26,.98)+vent(172,42,17)+fl('M194 42H206',212,42)+gente(260,72,.86)+cota(150,122,226,122,'',0,0,26,'var(--grn)')+nom('Air and distance',25),
()=>imp(92,26,.96,1)+t(150,103,'ABS',16,'#111')+vent(246,44,16)+fl('M268 44H274',280,44)+nom('Closed for ABS'),
()=>G(110,-26,1.5,R(6,12,42,32,NAR,'#8a3a0c',3,2)+`<path d="M15 44H39L30 62H24z" fill="#d8b24a" stroke="#5a4208" stroke-width="2"/>`)+R(52,124,196,14,'#555','#111',3,3)+mat('pla',112,72,78,50)+[66,216,238].map(x=>L(`M${x} 116q-8-8 0-16t0-16`,'#e2571f',5,'class="onda"')).join('')+T(192,46,'200+ °C',26,'var(--red)','start',700)+nom('It burns'),
()=>imp(20,28,.94)+gente(214,84,.92)+R(170,8,88,22,'#fff','#555',10,3)+O(236,19,5,ROJO,'none')+t(204,25,'smoke',16,'#111')+nom('Not alone')],'');

WIKI.pasos('sgrobot',[
()=>`<path d="M22 50H116Q138 50 138 72V130H22z" fill="#c3c7cb" stroke="#6b6f73" stroke-width="3"/>`+bien(80,92)+`<path d="M166 50H274L282 40L280 56L286 130H166z" fill="#c3c7cb" stroke="#6b6f73" stroke-width="3" stroke-linejoin="miter"/>`+P.ojo(279,50,17)+mal(222,92)+T(80,176,'Round',26,'var(--grn)','middle',600)+T(222,176,'Sharp',26,'var(--red)','middle',600)+T(150,26,'R202',24,C,'middle',700),
()=>R(40,54,76,46,'#26282b','#8c8c8c',6,3)+L('M118 77H252','#ff2d1f',6)+T(78,46,'Laser',22,C,'middle',600)+T(200,64,'Class 1',26,'var(--grn)','middle',700)+T(200,110,'at most',24,C,'middle',600)+T(150,150,'R203',24,C,'middle',700),
()=>`<path d="M22 40H86L74 66L94 82L70 100L80 132H22z" fill="#a9d8f0" stroke="#3d7ea6" stroke-width="3" stroke-linejoin="miter"/><path d="M100 40H134V132H96L88 104L112 82L92 66z" fill="#a9d8f0" stroke="#3d7ea6" stroke-width="3" stroke-linejoin="miter"/>`+mal(114,54)+`<path d="M172 48Q216 86 278 48V74Q216 112 172 74z" fill="#d5dde3" stroke="#7d8a94" stroke-width="3" stroke-linejoin="round"/>`+bien(224,122)+T(6,164,'Acrylic',23,C,'start',600)+T(294,164,'Polycarbonate',23,C,'end',600)],'');
// el botón de la lista dice "Nuevo partido" en los pits; aquí se empieza otra pieza
{const b=document.querySelector('.marcador button'),f=()=>{const x={"Nuevo partido":"Empezar de nuevo","New match":"Start again"}[b.textContent];if(x)b.textContent=x};if(b){f();new MutationObserver(f).observe(b,{childList:true})}}
WIKI.pinta();
}
