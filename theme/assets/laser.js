// Dibujos de la página Corte láser de metal. t es el grueso de la lámina; los que van a escala lo dicen en la página.
{
const {R,T,L,C,P,FIG,ES,fondo}=WIKI,{O,t,fl,bien,mal,ojo,ROJO,NAR,AZ,GRIS,G,mat,bar,cota,guia}=P;
Object.assign(ES,{"hole":"barreno","to the edge":"a la orilla","between holes":"entre barrenos","slot":"ranura","bridge":"puente","inside radius":"radio por dentro","t: sheet thickness":"t: grueso de la lámina",
"Aluminum":"Aluminio","Steel":"Acero","edge":"orilla","Wrong":"Mal","Right":"Bien","it clogs":"se tapa","it burns":"se quema","rough":"sale sucia","w":"a","≤ 8 × w":"≤ 8 × a","too hot":"se calienta","it bends":"se dobla","it cracks":"se agrieta","round":"redonda",
"#10 screw: 4.83 mm":"Tornillo #10: 4.83 mm","Hole of 4.98, shop ±0.13":"Barreno de 4.98, taller ±0.13","Hole of 4.98, shop ±0.3":"Barreno de 4.98, taller ±0.3","Hole of 5.2, shop ±0.3":"Barreno de 5.2, taller ±0.3",
"up to 35 mm":"hasta 35 mm","up to 125 mm":"hasta 125 mm","up to 315 mm":"hasta 315 mm","up to 1000 mm":"hasta 1000 mm","your part":"tu pieza","scrap":"se tira","0.15 to 0.4 mm":"0.15 a 0.4 mm","Black line: what you draw":"Línea negra: lo que dibujas",
"part":"pieza","Real thickness, to scale":"Grueso real, a escala","what it says, in mm":"lo que dice, en mm","bearing":"balero","it stops here":"aquí se detiene","wide side":"cara ancha","narrow side":"cara angosta",
"smaller":"más chico","only cuts":"solo cortes","it falls":"se cae","thread":"rosca"});
const RD='#a81d14',TX='#111',VE='#2f8f4e',QUE='#6b3a17',[ALU,ALUB]=P.MAT.alu,
// placa con recortes: d es el contorno y los huecos en un solo trazo
placa=(d,m='alu')=>`<path d="${d}" fill="${P.MAT[m][0]}" fill-rule="evenodd" stroke="${P.MAT[m][1]}" stroke-width="2.5" stroke-linejoin="round"/>`,
hu=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`,
re=(x,y,w,h,r=0)=>r?`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}z`:`M${x} ${y}h${w}v${h}h${-w}z`,
dos=(x,y,n,w,a='middle')=>T(x,y,n,22,RD,a,700)+T(x,y+19,w,17,TX,a,500),
q=(d,w=8)=>L(d,QUE,w,'opacity=".75"'),
grieta=(d,w=3.5)=>L(d,'#000',w+3)+L(d,ROJO,w),
vernier=(x,y,g,n)=>R(x-60,y,240,20,'#b9c0c6','#444',2,2)+L(Array.from({length:18},(_,i)=>`M${x-48+12*i} ${y+20}v${i%5?-6:-11}`).join(''),'#444',1.5)+`<path d="M${x-30} ${y-6}H${x}V${y+92}L${x-14} ${y+76}V${y+34}H${x-30}z" fill="#8f979e" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x+g} ${y-6}H${x+g+104}V${y+34}H${x+g+14}V${y+76}L${x+g} ${y+92}z" fill="#8f979e" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`+R(x+g+20,y-2,76,32,'#dfe8d2','#333',3,2)+T(x+g+58,y+23,n,25,TX,'middle',700),
guante=(x,y,s=1)=>`<g transform="translate(${x} ${y})scale(${s} 1)"><path d="M0 0Q0-14 14-14H52Q66-14 66 0V4Q66 18 52 18H34Q26 34 12 32Q4 30 8 18H0z" fill="${AZ}" stroke="#173a75" stroke-width="3" stroke-linejoin="round"/><rect x="-20" y="-16" width="22" height="38" rx="4" fill="#2d2d2f" stroke="#111" stroke-width="2"/></g>`,
lima=(x,y,g)=>`<g transform="translate(${x} ${y})rotate(${g})">${R(0,-8,120,16,'#7d848a','#333',2,2.5)}${L(Array.from({length:13},(_,i)=>`M${6+9*i} 7l7-14`).join(''),'#333',1.5)}${R(118,-10,46,20,NAR,'#8a3a0c',8,2.5)}</g>`;
// 1. todas las medidas en una placa; aquí t = 28
FIG.laplaca=['-8 -8 464 436',()=>fondo(464,436)+placa(re(8,8,432,346,4)+hu(78,62,14)+hu(78,164,14)+hu(162,164,14)+re(236,48,176,28,14)+re(236,142,70,64,14)+re(334,142,78,64,14)+re(236,262,176,72,14))+
cota(8,62,64,62,'',0,0,0,RD)+dos(16,100,'≥ 2 × t','to the edge','start')+guia('M80 48H122M80 76H122',TX)+cota(118,48,118,76,'',0,0,0,RD)+dos(132,62,'≥ 1 × t','hole','start')+
cota(92,164,148,164,'',0,0,0,RD)+dos(120,204,'≥ 2 × t','between holes')+cota(324,48,324,76,'',0,0,0,ROJO)+dos(324,98,'≥ 1 × t','slot')+
cota(306,174,334,174,'',0,0,0,RD)+dos(320,228,'≥ 1 × t','bridge')+`<circle cx="250" cy="276" r="14" fill="none" stroke="${ROJO}" stroke-width="3.5"/>`+L('M250 276L240 266',ROJO,3.5)+dos(120,288,'≥ 0.5 × t','inside radius')+fl('M184 282H222',222,280,-4,RD)+
R(8,384,180,28,VE,'#1d5c31',2,2.5)+cota(206,384,206,412,'',0,0)+T(224,404,'t: sheet thickness',19,C,'start',600)];
// 1b. a escala, 5 unidades por milímetro
FIG.lagrueso=['-8 -8 464 574',()=>fondo(464,574)+[['Aluminum','1.6',1.6,'1.6','3.2'],['Aluminum','2.3',2.3,'2.3','4.6'],['Aluminum','3.2',3.2,'3.2','6.4'],['Aluminum','4.8',4.8,'4.8','9.6'],['Aluminum','6.35',6.35,'6.4','12.7'],['Steel','1.5',1.5,'1.5','3'],['Steel','3',3,'3','6']].map(([m,n,g,h,o],i)=>{const y=6+80*i,x=172,r=g*2.5,cx=x+g*10+r;return T(6,y+22,m,17,C,'start',500)+T(6,y+50,n,27,C,'start',700)+R(150-g*5,y,g*5,62,VE,'#1d5c31',0,1.5)+placa(re(x,y,128,62)+hu(cx,y+24,r),i>4?'ace':'alu')+guia(`M${x} ${y+24}V${y+50}M${x+g*10} ${y+24}V${y+50}`,TX)+cota(x,y+48,x+g*10,y+48,'',0,0,0,RD)+T(318,y+24,'hole',18,C,'start')+T(440,y+24,h,24,C,'end',700)+T(318,y+54,'edge',18,C,'start')+T(440,y+54,o,24,'var(--red)','end',700)}).join('')];
// 2. mal contra bien; aquí t = 20
const par=(a,b,mt,bt)=>()=>T(77,26,'Wrong',20,'var(--red)','middle',700)+T(223,26,'Right',20,'var(--grn)','middle',700)+a+`<g transform="translate(146 0)">${b}</g>`+T(77,178,mt,20,C,'middle',500)+T(223,178,bt,23,C,'middle',700),PL=re(14,38,126,112,3);
WIKI.pasos('lafallas',[
par(placa(PL)+O(77,94,12,QUE+'88')+`<path d="M72 92l4-4 5 2 2 5-4 4-6-2z" fill="${QUE}" stroke="#111" stroke-width="3"/>`,placa(PL+hu(77,94,10))+cota(67,118,87,118,'',0,0,0,RD),'it clogs','≥ 1 × t'),
par(`<path d="M14 38H137Q140 38 140 41V74Q150 94 140 114V147Q140 150 137 150H14z${hu(126,94,10)}" fill="${ALU}" fill-rule="evenodd" stroke="${ALUB}" stroke-width="2.5"/>`+q('M139 77Q147 94 139 111',9),placa(PL+hu(90,94,10))+cota(100,94,140,94,'',0,0,0,RD),'it burns','≥ 2 × t'),
par(placa(PL+hu(65,94,10)+hu(89,94,10))+q('M77 82V106',5)+ojo(77,94,30),placa(PL+hu(47,94,10)+hu(107,94,10))+cota(57,94,97,94,'',0,0,0,RD),'too hot','≥ 2 × t'),
par(placa(PL+'M32 58H74Q86 94 74 130H32z M78 58H122V130H78Q90 94 78 58z'),placa(PL+re(30,58,37,72,5)+re(87,58,37,72,5))+cota(67,94,87,94,'',0,0,0,RD),'it bends','≥ 1 × t'),
par(placa(PL)+q('M34 94H120',12)+L('M34 94H50l4-3 6 5 8-3 6 4 9-4 8 3 7-2H120','#111',4),placa(PL+re(30,84,94,20,10))+cota(77,84,77,104,'',0,0,0,ROJO),'rough','≥ 1 × t'),
par(placa('M14 38H70V94H140V150H14z')+grieta('M70 94L62 103L63 112L52 121L50 132'),placa('M14 38H70V84A10 10 0 0 0 80 94H140V150H14z')+`<circle cx="80" cy="84" r="10" fill="none" stroke="var(--red)" stroke-width="3.5"/>`,'it cracks','≥ 0.5 × t')],'',1);
// 3. rango de cada barreno contra el tornillo, a escala
FIG.latornillo=['-8 -8 464 372',()=>{const X=v=>22+(v-4.65)*440,s=X(4.83);return fondo(464,372)+T(s+18,22,'#10 screw: 4.83 mm',20,C,'start',700)+[[4.98,.13,'Hole of 4.98, shop ±0.13',1],[4.98,.3,'Hole of 4.98, shop ±0.3',0],[5.2,.3,'Hole of 5.2, shop ±0.3',1]].map(([d,e,n,ok],i)=>{const y=62+100*i,a=d-e,b=d+e;return T(s+12,y,n,19,C,'start',600)+R(X(a),y+12,X(b)-X(a),30,ok?'#5fb37a':'#f0b9b3',ok?'#1d5c31':'#7d150d',3,2)+(ok?'':R(X(a),y+12,s-X(a),30,ROJO,'#7d150d',3,2))+T(i==0?s+9:X(a),y+62,a.toFixed(2),19,ok?C:'var(--red)',i==0?'start':'middle',700)+T(X(b),y+62,b.toFixed(2),19,C,'middle',600)+(ok?bien:mal)(424,y-6)}).join('')+L(`M${s} 34V338`,C,3.5,'stroke-dasharray="9 6"')+O(s,16,13,GRIS,C,3)+O(s,16,5,C)}];
// 3b. tamaño a escala, 0.44 por milímetro
FIG.laerror=['-8 -8 464 330',()=>fondo(464,330)+[[35,'up to 35 mm','±0.25'],[125,'up to 125 mm','±0.25'],[315,'up to 315 mm','±0.3'],[1000,'up to 1000 mm','±0.4']].map(([g,n,e],i)=>{const y=6+80*i,w=g*.44;return T(4,y+22,n,20,C,'start',600)+T(444,y+24,e+' mm',26,'var(--red)','end',700)+mat('alu',4,y+34,w,26,2)+Array.from({length:Math.floor(w/28)},(_,k)=>bar(18+28*k,y+47,5,2)).join('')}).join('')];
// 4. kerf: la banda va del lado que se tira. No va a escala
FIG.lakerf=['-8 -8 464 388',()=>fondo(464,388)+T(8,28,'kerf',24,'var(--red)','start',700)+T(66,28,'0.15 to 0.4 mm',24,C,'start',700)+R(8,56,432,270,'#dfe3e6','#a9afb4',4,2)+`<path d="${re(60,96,328,190)+hu(288,191,46)}" fill="#9fb3c4" fill-rule="evenodd"/><path d="${re(46,82,356,218)+re(60,96,328,190)}" fill="#ff5a3c" fill-rule="evenodd"/><path d="${hu(288,191,60)+hu(288,191,46)}" fill="#9fb3c4" fill-rule="evenodd"/><path d="${hu(288,191,60)}" fill="#ff5a3c"/>`+O(288,191,46,'#dfe3e6')+
`<path d="${re(60,96,328,190)+hu(288,191,60)}" fill="none" stroke="#111" stroke-width="4"/>`+T(142,198,'your part',22,TX,'middle',700)+T(288,197,'scrap',18,'#444')+T(224,318,'scrap',18,'#444')+fl('M58 38V66',58,68,90,RD)+R(8,344,40,24,'#dfe3e6','#a9afb4',3,1.5)+L('M12 356H44','#111',4)+T(56,362,'Black line: what you draw',19,C,'start',600)];
// 4b. quién compensa: 50 y 20 con kerf de 0.3, exagerado
const quien=(e,p,b,c)=>()=>mat('alu',26-e,36-e,128+2*e,118+2*e,2)+bar(90,95,30-e)+`<path d="${re(26,36,128,118)+hu(90,95,30)}" fill="none" stroke="${AZ}" stroke-width="3.5" stroke-dasharray="6 5"/>`+T(188,58,'part',20,C,'start')+T(188,94,p,34,c,'start',700)+T(188,128,'hole',20,C,'start')+T(188,164,b,34,c,'start',700);
WIKI.pasos('laquien',[quien(0,'50','20','var(--grn)'),quien(-8,'49.7','20.3','var(--red)'),quien(8,'50.3','19.7','var(--red)')],'',1);
// 5. grueso real, 21 por milímetro
FIG.lahoja=['-8 -8 464 262',()=>fondo(464,262)+T(4,22,'Real thickness, to scale',19,C,'start',600)+[['1.6',1.42,1.78],['2.3',2.17,2.63],['3.2',3,3.4],['4.8',4.55,5.05],['6.35',5.71,6.99]].map(([n,a,b],i)=>{const x=6+90*i,y=200,k=21;return R(x,y-b*k,76,(b-a)*k,'#ff8a75',ROJO,0,2)+R(x,y-a*k,76,a*k,ALU,ALUB,0,2)+T(x+38,y-b*k-7,b.toFixed(2),20,'var(--red)','middle',700)+T(x+38,y-8,a.toFixed(2),19,TX,'middle',600)+T(x+38,y+26,n,24,C,'middle',700)}).join('')+T(224,248,'what it says, in mm',18,C)];
// 5b. pestaña y ranura: el juego va exagerado
const ran=y=>placa(re(14,y,220,92,3)+re(36,y+26,176,40,2))+R(42,y+32,164,28,VE,'#1d5c31',0,2.5);
WIKI.pasos('laranura',[
()=>R(100,62,30,118,VE,'#1d5c31',0,2.5)+vernier(100,40,30,'3.3'),
()=>ran(46)+guia('M212 72H254M212 112H254')+cota(250,72,250,112)+T(150,32,'3.3 + 0.25',26,C,'middle',600)+T(292,176,'3.55',34,'var(--red)','end',700),
()=>ran(40)+guia('M36 106V150M212 106V150')+cota(36,146,212,146)+T(150,32,'20 + 0.25',26,C,'middle',600)+T(124,180,'20.25',34,'var(--red)','middle',700)],'n',1);
// 6. inclinación, exagerada: el balero se detiene donde el barreno mide lo mismo que él
FIG.laconica=['-8 -8 464 280',()=>fondo(464,280)+`<path d="M8 134H104L124 234H8zM440 134H344L324 234H440z" fill="${ALU}" stroke="${ALUB}" stroke-width="3" stroke-linejoin="round"/>`+R(114,88,220,96,'#8f979e','#333',5,3)+R(178,88,92,96,'#dfe3e6','#333',0,2.5)+O(146,136,17,'#e9ecee','#333',2.5)+O(302,136,17,'#e9ecee','#333',2.5)+T(224,142,'bearing',19,TX,'middle',600)+fl('M224 22V62',224,64,90)+
T(8,122,'wide side',18,C,'start',600)+T(8,258,'narrow side',18,C,'start',600)+T(224,226,'it stops here',20,'var(--red)','middle',700)+L('M150 208L124 190M298 208L324 190','var(--red)',3.5)+O(114,184,8,'none','var(--red)',4)+O(334,184,8,'none','var(--red)',4)];
const prensa=(x,s)=>`<g transform="translate(${x} 0)scale(${s} 1)">${L('M0 107H-20V158H0','#c9372c',10)}${R(-6,101,16,14,'#333','#111',2,2)}${R(-6,151,16,14,'#333','#111',2,2)}</g>`,
corte=(a,b,y=116,h=34)=>mat('alu',18,y,a-18,h,0)+mat('alu',b,y,282-b,h,0);
WIKI.pasos('labalero',[
()=>placa(re(20,46,136,124,4)+hu(88,108,42))+cota(46,108,130,108)+T(292,102,'27.94',38,C,'end',700)+T(292,134,'1.100"',26,C,'end',500),
()=>corte(122,178)+prensa(44,1)+prensa(256,-1)+R(124,64,52,100,'#aeb6bd','#333',2,2.5)+L('M134 64V164M145 64V164M155 64V164M166 64V164','#333',2.5)+R(138,14,24,50,GRIS,'#333',2,2.5)+fl('M182 32A34 11 0 0 1 120 36',117,33,212)+T(294,52,'28.54',34,C,'end',700),
()=>mat('alu',20,30,170,140,4)+O(105,100,46,'#8f979e','#222',3)+O(105,100,33,'#dfe3e6','#333',2)+Array.from({length:9},(_,i)=>O(105+39.5*Math.cos(i*.698),100+39.5*Math.sin(i*.698),5,'#fff','#333',1.5)).join('')+`<path d="M105 80L122.3 90V110L105 120L87.7 110V90z" fill="var(--bg)" stroke="#222" stroke-width="2.5"/>`+bien(240,100)],'n');
// 6b. rosca en acero
const dien=(x,y,h,s)=>Array.from({length:Math.round(h/10)},(_,i)=>`L${x+s*6} ${y+10*i+5}L${x} ${y+10*i+10}`).join('');
WIKI.pasos('laroscar',[
()=>placa(re(20,46,140,124,4)+hu(90,108,28),'ace')+O(90,108,31,'none',QUE,7)+`<circle cx="90" cy="108" r="42" fill="none" stroke="${RD}" stroke-width="3.5" stroke-dasharray="7 5"/>`+T(294,116,'smaller',26,C,'end',600),
()=>mat('ace',18,112,102,44,0)+mat('ace',180,112,102,44,0)+`<path d="M120 20H180V148L150 170L120 148z" fill="#aeb6bd" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+L('M122 62Q150 58 178 36M122 98Q150 94 178 72M122 134Q150 130 178 108','#333',5)+fl('M212 34V82',212,84,90),
()=>`<path d="M18 112H120${dien(120,112,40,1)}V156H18zM282 112H180${dien(180,112,40,-1)}V156H282z" fill="${P.MAT.ace[0]}" stroke="${P.MAT.ace[1]}" stroke-width="2.5" stroke-linejoin="round"/>`+`<path d="M126 60${dien(126,60,100,-1)}L136 174H164L174 160${Array.from({length:10},(_,i)=>`L180 ${155-10*i}L174 ${150-10*i}`).join('')}z" fill="#d8b25a" stroke="#5a4310" stroke-width="2.5" stroke-linejoin="round"/>`+R(138,12,24,48,'#d8b25a','#5a4310',2,2.5)+L('M150 70V162','#5a4310',5)+fl('M188 32A42 12 0 0 1 114 36',111,33,212)],'n');
// 7. aleación
const ele=(x,y,c)=>`<path d="M${x} ${y}V${y+58}Q${x} ${y+88} ${x+30} ${y+88}H${x+92}" fill="none" stroke="${ALUB}" stroke-width="19" stroke-linecap="butt"/><path d="M${x} ${y+1.5}V${y+58}Q${x} ${y+88} ${x+30} ${y+88}H${x+90.5}" fill="none" stroke="${ALU}" stroke-width="14" stroke-linecap="butt"/>`+(c?grieta(`M${x-7} ${y+68}l9-1 1 7M${x} ${y+82}l8-5 3 6M${x+12} ${y+92}l4-9 6 2`,3):'');
WIKI.pasos('laalea',[()=>T(286,48,'5052',38,C,'end',700)+ele(66,52)+bien(230,140),()=>T(286,48,'6061',38,C,'end',700)+R(18,92,104,17,ALU,ALUB,0,2.5)+bien(70,148)+ele(178,62,1)+mal(256,112)],'');
// 8. revisiones del DXF
const CO=C,trz=(d,c=CO,w=5)=>L(d,c,w),eme=(x,y,f)=>`<g fill="none" stroke="${CO}" stroke-width="13">${f?`<path d="M${x-7} ${y-39}A34 40 0 0 0 ${x-7} ${y+39}M${x+7} ${y-39}A34 40 0 0 1 ${x+7} ${y+39}" stroke-linecap="butt"/>`:`<ellipse cx="${x}" cy="${y}" rx="34" ry="40"/>`}</g>`;
WIKI.pasos('ladxf',[
()=>T(150,82,'1:1',62,C,'middle',700)+R(30,112,240,44,'#f0c63c','#5a4310',3,2.5)+L(Array.from({length:23},(_,i)=>`M${40+10*i} 112v${i%5?11:19}`).join(''),'#111',2)+T(150,150,'mm',22,TX,'middle',700),
()=>trz('M30 60H122V136H30V94')+ojo(30,77,20)+mal(76,98)+trz('M178 60H270V136H178z')+bien(224,98),
()=>trz('M30 56H122V132H30z',CO,4)+trz('M37 63H129V139H37z','var(--red)',4)+mal(80,98)+trz('M178 60H270V136H178z')+bien(224,98),
()=>trz('M34 52H112V128H34z',CO,4)+cota(34,150,112,150,'',0,0,0,GRIS)+T(73,178,'78.0',20,GRIS)+R(16,34,118,150,'none',GRIS,0,2.5)+mal(73,90)+trz('M184 52H262V128H184z')+bien(223,90)+T(223,164,'only cuts',20,C,'middle',600),
()=>eme(76,92,0)+`<g transform="translate(76 156)rotate(18)"><ellipse rx="26" ry="14" fill="${ALU}" stroke="${ALUB}" stroke-width="2.5"/></g>`+mal(132,46)+eme(214,92,1)+bien(270,46)+fl('M214 174V150',214,152,-90,'#cf2e22')+fl('M214 10V34',214,34,90,'#cf2e22'),
()=>mat('alu',24,30,252,58,3)+[84,152,230].map((x,i)=>bar(x,59,11)+guia(`M${x} 72V${108+30*i}`)+cota(24,104+30*i,x,104+30*i)).join('')+guia('M24 88V172'),
()=>L('M30 118V172M94 118V172M158 118V172M222 118V172M286 118V172','#777',9,'style="stroke-linecap:butt"')+mat('alu',22,96,146,20,2)+cota(22,78,168,78,'25 mm',95,64,26)+`<g transform="translate(192 146)rotate(38)">${mat('alu',-16,-9,32,18,2)}</g>`+T(222,64,'it falls',22,'var(--red)','middle',600)+fl('M192 78V112',192,112,90,'#cf2e22'),
()=>mat('alu',16,46,268,84,3)+`<path d="${re(62,77,176,22,3)}" fill="var(--bg)" stroke="${C}" stroke-width="2.5"/>`+guia('M62 100V154M238 100V154')+cota(62,150,238,150,'≤ 8 × w',150,180,24)+cota(48,77,48,99,'',0,0,0,RD)+T(32,95,'w',24,RD,'middle',700)],'',1);
// 9. preguntas al taller
const qm=(x,y,z=64)=>T(x,y,'?',z,'var(--red)','middle',700);
WIKI.pasos('lapregunta',[
()=>T(130,122,'±',92,C,'middle',700)+qm(204,122,84),
()=>mat('alu',52,46,120,110,2)+`<path d="${re(42,36,140,130)+re(52,46,120,110)}" fill="#ff5a3c" fill-rule="evenodd"/>`+qm(236,126,84),
()=>placa(re(48,40,130,120,4)+hu(113,100,12))+cota(101,128,125,128,'',0,0,0,RD)+qm(236,126,84),
()=>R(100,66,34,112,VE,'#1d5c31',0,2.5)+vernier(100,44,34,'?'),
()=>placa(re(48,40,130,120,4)+hu(113,100,30))+`<circle cx="113" cy="100" r="38" fill="none" stroke="${TX}" stroke-width="3" stroke-dasharray="180 60"/>`+qm(236,126,84)],'n');
// 10. cuando llega
WIKI.pasos('lallega',[
()=>mat('alu',72,60,156,84,2)+bar(110,86,8)+bar(190,86,8)+guante(34,98)+guante(266,98,-1),
()=>mat('alu',14,80,116,36,0)+L('M130 80q6-9 9-3M130 116q7 10 10 3',ROJO,5)+lima(122,64,-15)+lima(122,132,15),
()=>mat('alu',100,64,46,112,0)+vernier(100,42,46,'mm'),
()=>corte(128,172,96,40)+R(134,76,32,96,'#8f8f8f',C,2,2.5)+L(Array.from({length:7},(_,i)=>`M135 ${96+11*i}L165 ${90+11*i}`).join(''),'#444',2.5)+R(118,44,64,34,'#6d6d6d',C,4,2.5)+fl('M214 44V84',214,86,90)+bien(250,64)],'n');
// el botón de la lista dice "Nuevo partido" en los pits; aquí se empieza otra pieza
{const b=document.querySelector('.marcador button'),f=()=>{const x={"Nuevo partido":"Otra pieza","New match":"New part"}[b.textContent];if(x)b.textContent=x};if(b){f();new MutationObserver(f).observe(b,{childList:true})}}
WIKI.pinta();
}
