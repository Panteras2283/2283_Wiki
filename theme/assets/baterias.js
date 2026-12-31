// Dibujos de la página Baterías. Battery Beak: manual de CTRE y pantalla de ejemplo de WPILib. Batería: MK ES17-12.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,cincho,fl,ojo,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,VB='#46a546',ama='#e8d21d',azu='#4db4ff';
Object.assign(ES,{"Is it healthy?":"¿Está sana?","How full it is":"Qué tan llena está","At rest":"En reposo","With a small pull":"Con un jalón chico","With 18 A":"Con 18 A","Internal resistance":"Resistencia interna","match":"partido","practice":"práctica","charge":"cargar","retire":"retirar"});
const mono=(x,y,s,z,c)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-family="ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace" font-weight="600">${s}</text>`,
// 100 x 185, conector abajo, menos a la izquierda; p: 0 apagada, 1 nombre, 2 resultado, 3 palabra p[1]
beak=(x,y,s,p=0,w='')=>G(x,y,s,L('M28 2L34-9H66L72 2','#1b1d1c',5)+`<path d="M6 0H94Q100 0 100 6V108Q96 116 96 130T100 152V182Q100 185 96 185H4Q0 185 0 182V152Q4 144 4 130T0 108V6Q0 0 6 0z" fill="#1b1d1c" stroke="#8c8c8c" stroke-width="2.5"/>`+R(18,11,64,36,'#000','#4fae4f',2,2)+O(51,64,12,VB)+t(50,92,'BATTERY',10,VB)+t(50,103,'BEAK',10,VB)+L('M19 166H36','#fff',4)+L('M68 166H84M76 158V174','#fff',4)+
 (p==1?t(50,27,'BATTERY',10.5,azu)+t(50,40,'BEAK',10.5,azu):p==2?[[ama,40],[ama,30],[azu,46],[azu,46],[azu,46],[azu,38]].map(([c,w2],i)=>R(23,14.5+5.2*i,w2,3,c,'none',1)).join(''):p==3?t(50,36,w,18,ama):'')),
enchufe=(x,y,s)=>G(x,y,s,R(0,0,81,60,ROJO,'#7d150d',5,3)+L('M40 6V54','#7d150d',2)+O(40,20,5,'#7d150d')+O(40,42,5,'#7d150d')+cab('M22 60V110',NEG,15)+cab('M59 60V110',ROJO,15)),
reloj=(x,y,r,k=0)=>O(x,y,r,'var(--bg)',C,5)+L(`M${x} ${y}V${y-r*.68}`,C,5)+(k?L(`M${x} ${y}H${x+r*.6}`,'var(--red)',5):`<g transform="translate(${x} ${y})"><g class="manecilla">${L(`M0 0H${r*.6}`,'var(--red)',5)}</g></g>`),
bandera=(x,y)=>L(`M${x} ${y}V${y-62}`,C,5)+`<path d="M${x+2} ${y-62}h52l-14 16 14 16h-52z" fill="#39a35c" stroke="#0a4a20" stroke-width="2.5"/>`,
cable=(x,y)=>cab(`M${x} ${y}V${y-34}`,NEG,12)+cab(`M${x+73} ${y}V${y-34}`,ROJO,12);
// recorrido
WIKI.pasos('recorrido',[
()=>R(20,92,150,52,'#8f8f8f','#444',7,4)+[52,138].map(x=>O(x,150,19,'#333','#111',4)).join('')+P.mk(196,54,.5)+fl('M190 40Q150 24 112 62',106,72,122),
()=>P.mk(36,54,.66)+reloj(222,98,50),
()=>P.mk(24,62,.58)+R(178,46,100,92,'#2f6fd6','#1a3f80',9,4)+t(228,104,'6 A',36)+cab('M104 62V34H178',ROJO,8)+cab('M42 62V20H200V46',NEG,8),
()=>beak(34,14,.86,2)+P.mk(160,62,.62),
()=>P.mk(70,76,.6)+P.sb50(196,96,.7)+bandera(220,88)]);
// Battery Beak
WIKI.pasos('beak',[
()=>P.mk(30,50,.68)+reloj(222,84,46,1)+T(222,168,'15 min',28,C,'middle',600),
()=>beak(112,-52,.78)+enchufe(118,104,.8)+fl('M80 170V130',80,122,-90)+fl('M226 170V130',226,122,-90),
()=>beak(90,14,1.2,1)+fl('M232 91H186',180,91,180),
()=>beak(90,14,1.2,2)+fl('M232 91H186',180,91,180)+t(256,101,'2×',30,AZ),
()=>R(18,30,264,130,'#000','#4fae4f',6,5)+mono(34,72,'Good',34,ama)+mono(34,112,'130%',34,ama)+mono(34,148,'0.017 Ω',30,azu),
()=>beak(16,24,.76,0)+reloj(196,76,46)+T(196,166,'1 min',28,C,'middle',600)]);
// qué dice cada renglón: ejemplo de WPILib
FIG.pantalla=['-8 -8 464 416',()=>fondo(464,416)+R(4,4,440,396,'#0b0b0b','#4fae4f',10,5)+[['Status: Good',ama,'Is it healthy?'],['Charge: 130%',ama,'How full it is'],['V0: 13.456 @  0 A',azu,'At rest'],['V1: 13.443 @  1 A',azu,'With a small pull'],['V2: 13.153 @ 18 A',azu,'With 18 A'],['Rint: 0.017 Ohms',azu,'Internal resistance']].map(([a,c,b],i)=>mono(22,40+62*i,a.replace(/  /g,'\u00a0\u00a0'),24,c)+T(22,64+62*i,b,18,'#fff','start')).join('')];
const cuad=(st,ch,ic,p,c)=>()=>R(12,30,142,116,'#000','#4fae4f',6,4)+mono(24,76,st,st.length>5?22:30,ama)+mono(24,120,ch,30,ama)+fl('M162 88H178',184,88)+ic+T(245,164,p,25,c,'middle',600),
robo=c=>R(204,66,84,38,c,'#fff',5,3)+[220,272].map(x=>O(x,110,13,'#333','#111',3)).join(''),
carga=R(207,40,78,84,'#2f6fd6','#1a3f80',8,4)+`<path d="M252 54l-22 30h16l-6 26 24-34h-16z" fill="#f0c63c" stroke="#111" stroke-width="2"/>`,
recicla=L('M212 118L246 58L280 118Z','#1b7a3c',12)+T(246,112,'Pb',26,'#1b7a3c','middle',700);
WIKI.pasos('destino',[cuad('Good','110%+',robo(ROJO),'match','var(--grn)'),cuad('Good','80%',carga,'charge','var(--blue)'),cuad('Fair','110%+',robo('#8f8f8f'),'practice',C),cuad('Charge','8%',carga,'charge','var(--blue)'),cuad('Bad 2×','110%+',recicla,'retire','var(--red)')],'');
// etiqueta
const eti=k=>()=>P.G(58,16,1,R(20,-6,14,18,'#777','#222',1,2)+R(150,-6,14,18,'#777','#222',1,2)+R(0,8,184,156,'#d3d4d5','#55575a',5,3)+R(14,40,156,110,'#fff','#555',5,3)+[['2283',0],['2026',1],['26-A',2]].map(([s,i])=>(i==k?R(20,46+33*i,144,32,'#ffe169','none',4):'')+t(92,72+33*i,s,28,i==k?'#111':'#888')).join(''));
WIKI.pasos('etiqueta',[eti(0),eti(1),eti(2)],'');
// levantar
WIKI.pasos('levantar',[
()=>L('M104 170V42Q104 20 126 20H176Q198 20 198 42V170Z','#3f7fe0',12)+P.mk(88,56,.68)+L('M104 172H198','#3f7fe0',12),
()=>R(60,64,78,62,ROJO,'#7d150d',6,3)+R(162,64,78,62,ROJO,'#7d150d',6,3)+t(99,102,'SB50',20)+t(201,102,'SB50',20)+cab('M4 84H60',NEG,13)+cab('M4 108H60',ROJO,13)+cab('M240 84H296',NEG,13)+cab('M240 108H296',ROJO,13)+fl('M126 44H86',80,44,180)+fl('M174 44H214',220,44),
()=>`<g transform="translate(96 40)rotate(14)">${P.mk(0,0,.64)}${L('M40 50l14 24-10 16 16 30','#111',4)}</g>`+L('M10 174H290',C,5)+ojo(136,120,30)],'');
// terminales
const borne=(k)=>R(20,128,150,56,'#d3d4d5','#55575a',4,3)+R(84,86,14,44,'#8f8f8f','#222',2,2)+(k?R(96,96,120,16,CU,'#7a4a1c',3,2)+cab('M214 104H296',ROJO,20):'');
WIKI.pasos('terminales',[
()=>P.mk(34,44,.78)+R(134,20,42,40,'#111','#8c8c8c',6,3)+cob('M59 38H20',9)+fl('M226 40H190',184,40,180),
()=>borne(1)+R(70,98,44,12,'#6d6d6d','#222',2,2)+ojo(98,104,34),
()=>borne(1)+R(56,92,30,24,'#6d6d6d','#222',3,2)+R(112,90,8,28,'#b9b9b9','#222',1,2)+R(120,90,22,28,'#6d6d6d','#222',2,2)+R(140,92,9,24,'#3f7fe0','#222',2,2)+fl('M128 72Q150 50 172 66',178,72,48),
()=>borne(1)+R(48,78,190,50,'#1b1b1ddd','#8c8c8c',12,3),
()=>R(92,14,116,66,'#f0c63c','#111',9,3)+R(102,24,96,46,'#dfe8d8','#333',4,2)+T(150,57,'12.8 V',27,'#111','middle',700)+cab('M112 80V112H78V136',NEG,7)+cab('M188 80V112H222V136',ROJO,7)+R(48,136,204,46,'#d3d4d5','#55575a',4,3)+t(78,172,'−',36,'#111')+t(222,172,'+',36,ROJO)]);
// qué puede estar pasando
WIKI.pasos('fallabateria',[
()=>P.mk(20,54,.62)+ojo(117,52,24)+P.principal(168,70,.95)+ojo(183,114,22),
()=>P.talon(20,44,1.7)+R(214,38,56,108,'none',C,5,4)+R(230,28,24,10,C)+R(220,116,44,24,'#e2382b','none',2),
()=>L('M20 40H120L150 142H284','var(--red)',7)+T(70,30,'13 V',27,C,'middle',600)+T(222,128,'9 V',27,'var(--red)','middle',600),
()=>cab('M8 104H112',ROJO,20)+cob('M112 104H160',12)+O(196,104,32,CU,'#7a4a1c',4)+O(196,104,13,'var(--bg)','#7a4a1c',3)+`<g class="onda">${L('M150 62q-9-12 0-24t0-20M182 58q-9-12 0-24t0-18M214 62q-9-12 0-24t0-20','var(--red)',5)}</g>`,
()=>R(18,50,110,92,'#2f6fd6','#1a3f80',9,4)+O(73,96,14,'#ff8a1f','#fff',3)+cab('M128 78H190V60',ROJO,8)+P.mk(156,66,.66)+reloj(262,36,24)],'');
// si gotea
const charco=(x=1)=>`<ellipse cx="150" cy="166" rx="112" ry="17" fill="#b8d94a" stroke="#5a7000" stroke-width="3"/>`;
WIKI.pasos('derrame',[
()=>charco()+`<g transform="translate(88 42)">${P.mk(0,0,.66)}</g>`+R(222,20,60,50,'#fff','#333',10,3)+t(252,58,'!',40,'#b3261e'),
()=>R(36,46,92,48,'#cfe6ff99',C,20,5)+R(158,46,92,48,'#cfe6ff99',C,20,5)+L('M128 66H158M36 66H14M250 66H284',C,6)+`<path d="M70 176v-34q-22-22-6-28l14 14V104q8-10 14 0v18V100q8-10 14 0v24q14-8 14 8v44z" fill="#3f9d5a" stroke="#0a4a20" stroke-width="3"/><path d="M230 176v-34q22-22 6-28l-14 14V104q-8-10-14 0v18V100q-8-10-14 0v24q-14-8-14 8v44z" fill="#3f9d5a" stroke="#0a4a20" stroke-width="3"/>`,
()=>charco()+`<g transform="rotate(28 150 60)">${R(108,14,84,92,'#ff8a3c','#7a3a00',5,3)}${t(150,68,'NaHCO₃',20)}</g>`+Array.from({length:16},(_,i)=>O(66+(i*37)%96,120+(i*23)%44,4,'#fff','#888',1)).join(''),
()=>R(58,66,184,108,'#3f7fe0','#1a3f80',10,4)+R(48,52,204,20,'#3f7fe0','#1a3f80',7,4)+P.mk(98,84,.5),
()=>`<g transform="translate(206 100)">${L('M-30 22L-6-24L18 22Z','#1b7a3c',12)}</g>`+P.mk(28,58,.6)+T(200,160,'Pb',34,'#1b7a3c','middle',700)]);
WIKI.pasos('batsi',[
()=>P.mk(96,62,.62)+[70,236].map(x=>L(`M${x} 60q-14 16 0 32t0 32`,AZ,6)).join('')+fl('M150 44V26',150,18,-90),
()=>P.mk(20,72,.44)+P.mk(110,72,.44)+P.mk(200,72,.44)+R(8,146,284,14,'#a87644','#5a3a10',2,3)+[60,150,240].map(x=>bandera(x,66)).join(''),
()=>R(28,46,120,116,'#fff','#333',7,4)+R(28,46,120,30,ROJO,'#333',7,4)+t(88,134,'1',56,'#111')+P.mk(172,70,.58),
()=>P.mk(88,54,.68)+L('M70 176V44H230V176',NEG,14)+L('M70 176V44H230V176','#888',3,'stroke-dasharray="8 8"')+R(132,36,38,18,'#c7c7c7','#333',3,3)],'si');
WIKI.pasos('batno',[
()=>R(100,38,100,138,'none',C,9,6)+R(130,22,40,16,C)+R(110,156,80,12,'#e2382b','none',2),
()=>P.mk(76,64,.72)+`<g transform="rotate(-8 150 60)">${R(76,44,150,14,GRIS,'#333',6,3)}${O(76,51,15,GRIS,'#333',3)}</g>`+ojo(116,60,26),
()=>P.mk(80,60,.74)+`<g transform="translate(214 24)rotate(35)">${R(0,0,12,86,GRIS,'#333',2,2)}${R(-8,-40,28,44,'#e8842a','#7a3a00',7,3)}</g>`,
()=>R(60,46,180,112,'#2f6fd6','#1a3f80',11,5)+t(150,120,'10 A',50)],'no');
WIKI.pinta();
}
