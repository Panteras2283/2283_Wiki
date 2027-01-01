// Dibujos de la página Barrenos (docs/fabricacion/barrenos). Los números salen de las tablas de la página: si cambias uno, cambia los dos y vuelve a exportar img/.
{
const {R,T,L,C,P,FIG,ES,fondo}=WIKI,{O,t,G,fl,bien,mal,mat,bar,cota,guia,AZ,GRIS}=P;
Object.assign(ES,{"Good":"Bien","It tears":"Se rasga","from the center":"desde el centro","Strength":"Fuerza","Cutting":"Corte","Plate":"Placa","From the center":"Desde el centro","strength":"fuerza","cutting":"corte","minimum":"mínimo","comfortable":"cómodo","screw":"tornillo","rivet":"remache","Too short":"Corto","Too long":"Largo","No back head":"Sin cabeza atrás","It doesn’t clamp":"No aprieta","plate 3.2 + tube 1.6":"placa 3.2 + tubo 1.6","You order 28.575 mm":"Pides 28.575 mm","It can arrive like this":"Puede llegar así","Too small":"Chico","Press":"A presión","Loose":"Flojo","28.54 to 28.56":"28.54 a 28.56","28.575 to 28.596":"28.575 a 28.596","Slide":"Deslizado","scrap":"sobrante","Which one fits?":"¿Cuál entra bien?","Steel":"Acero","Aluminum":"Aluminio","3.2 mm plate":"Placa de 3.2 mm","4 threads":"4 hilos","better 2 × D":"mejor 2 × D","Hole":"Barreno","Shaft":"Flecha","Slides":"Se desliza","Snug":"Justa","Exact size":"Medida exacta","up to 6 mm":"hasta 6 mm","up to 30 mm":"hasta 30 mm","up to 120 mm":"hasta 120 mm","up to 400 mm":"hasta 400 mm","0 to +21":"0 a +21","−20 to −7":"−20 a −7","−13 to 0":"−13 a 0","+22 to +35":"+22 a +35"});
const OSC='#6d6d6d',ACERO='#8f8f8f',DK='#141414',RO='#c4251a',ALU=P.MAT.alu,
K=(d,f,s=C,k=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${k}" stroke-linejoin="round"/>`,
cruz=(x,y,q=9,c=DK)=>L(`M${x-q} ${y}h${q*2}M${x} ${y-q}v${q*2}`,c,2.5),
gira=(g,x,y,s)=>`<g transform="rotate(${g} ${x} ${y})">${s}</g>`,
// rosca de lado, eje horizontal; el pico es del diámetro d
rosca=(x,y,d,p,l,f=ACERO,b=C)=>{const a=p*.55,r=d/2,n=Math.floor(l/p+1e-6);let u=`M${x} ${y-r+a}`,q='';for(let i=0;i<n;i++){u+=`L${(x+p*(i+.5)).toFixed(1)} ${y-r}L${(x+p*(i+1)).toFixed(1)} ${y-r+a}`;q=`L${(x+p*(i+.5)).toFixed(1)} ${y+r}L${(x+p*i).toFixed(1)} ${y+r-a}`+q}return K(`${u}L${x+l} ${y-r+a}V${y+r-a}L${(x+p*n).toFixed(1)} ${y+r-a}${q}z`,f,b,1.5)},
// tornillo parado: (x,y) es abajo de la cabeza
torV=(x,y,d,p,l)=>gira(90,x,y,rosca(x,y,d,p,l))+R(x-d*.92,y-d*.78,d*1.84,d*.78,OSC,C,4,2),
// remache ciego antes de ponerlo: (x,y) es abajo de la cabeza
remV=(x,y,d,l)=>R(x-d*.17,y-d*.5-20,d*.34,d*.5+20,GRIS,C,2,1.5)+R(x-d/2,y,d,l,'#b9c2c9',C,2,2)+K(`M${x-d} ${y}Q${x-d*.8} ${y-d*.5} ${x} ${y-d*.52}T${x+d} ${y}z`,'#b9c2c9')+O(x,y+l+d*.2,d*.3,GRIS,C,1.5),
// lámina en corte con un barreno de ancho w
corte=(x,y,W,h,cx,w)=>mat('alu',x,y,cx-w/2-x,h,1)+mat('alu',cx+w/2,y,x+W-cx-w/2,h,1),
hexa=(x,y,s,f,b=C,k=2,g=30)=>K([0,1,2,3,4,5].map(i=>{const a=(g+60*i)*Math.PI/180,r=s/Math.sqrt(3);return(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('')+'z',f,b,k),
// balero de frente a s unidades por mm: ceja 31.1, hexágono 12.7
balF=(x,y,s,h='var(--bg)')=>O(x,y,15.55*s,'#c9ced3','#3f454b',2.5)+O(x,y,12.2*s,'#33373b','#111',2)+O(x,y,9.6*s,'#aeb5bb','#3f454b',2)+hexa(x,y,12.7*s,h,'#222',2.5,0),
// balero en corte, ceja arriba: (x,y) es el centro de la cara de abajo de la ceja
balC=(x,y,s,c=1)=>{const r=14.2875*s,b=6.35*s,e=1.6*s;return K(`M${x-15.55*s} ${y-e}H${x+15.55*s}V${y}H${x+r}V${y+b}H${x-r}V${y}H${x-15.55*s}z`,'#aeb5bb','#2b2f33',2)+R(x-11.6*s,y-e+2,5.4*s,b+e-4,'#33373b','none',1)+R(x+6.2*s,y-e+2,5.4*s,b+e-4,'#33373b','none',1)+O(x-8.9*s,y+b/2-e/2,1.9*s,'#e8ebee','#111',1)+O(x+8.9*s,y+b/2-e/2,1.9*s,'#e8ebee','#111',1)+R(x-6.35*s,y-e,12.7*s,b+e,c==1?'var(--bg)':c,'#2b2f33',0,2)};

// 12 unidades por mm. Bien: 10 mm del centro a la orilla. Mal: 5 mm
FIG.hoorilla=['-8 -8 464 316',()=>fondo(464,316)+
T(118,28,'Good',24,'var(--grn)','middle',600)+mat('alu',16,48,212,150)+bar(108,123,30)+cruz(108,123,12,C)+guia('M108 137V262')+guia('M228 198V262')+cota(108,246,228,246)+T(168,286,'10 mm',36,'var(--red)','middle',700)+bien(38,28)+
T(356,28,'It tears',24,'var(--red)','middle',600)+mal(284,28)+mat('alu',256,48,118,150)+K('M316 93A30 30 0 1 0 316 153L327 148L338 157L350 149L361 158L374 152V96L363 89L351 97L339 88L328 97z','var(--soft)',C,2.5)+R(371,97.5,7,53,'var(--soft)','none',0)+
K('M358 97L368 93L379 99L391 94L404 97V149L393 153L380 147L369 152L358 149A30 30 0 0 0 358 97z',ALU[0],C,2.5)+O(344,123,28,OSC,C,2.5)+hexa(344,123,28,'#1b1b1b')+fl('M412 123H428',433,123)+
guia('M314 156V262')+guia('M374 198V262')+cota(314,246,374,246)+T(344,286,'5 mm',30,'var(--red)','middle',700)];
// 7 unidades por mm, la orilla arriba
FIG.hotamanos=['-8 -8 464 292',()=>{const D=[['M3',3.2,6],['M4',4.3,8],['M5',5.3,10],['#10',4.98,10],['M6',6.4,12],['1/4″',6.53,13]];return fondo(464,292)+R(230,-2,76,278,'var(--bg)','none',8)+mat('alu',0,64,448,160)+D.map(([n,h,e],i)=>{const x=38+74.4*i,y=64+e*7;return bar(x,y,h*3.5)+cota(x,y,x,64,'',0,0,0,RO)+T(x,i==3?28:48,n,24,C,'middle',600)+(i==3?T(x,50,'3/16″',18):'')+T(x,256,e,34,'var(--red)','middle',700)}).join('')+t(16,212,'mm',18,DK,'start')}];

const placaO=b=>K('M226 52L256 32V120L226 140z','#8b9196','#4b4f53',2.5)+K('M20 52L50 32H256L226 52z','#dfe2e5','#6b6f73',2.5)+mat('alu',20,52,206,88)+bar(96,96,34)+b;
WIKI.pasos('homedidas',[
()=>placaO(O(96,96,31,OSC,C,2)+t(96,86,'D',22)+cota(66,96,126,96,'',0,0,0,'#fff'))+O(96,96,5,'#fff','#111',2)+guia('M96 104V166M226 142V166')+cota(96,155,226,155)+T(161,183,'≥ 2 × D',26,'var(--red)','middle',700)+T(150,22,'Strength',22,C,'middle',600),
()=>placaO('')+guia('M130 96V166M226 142V166')+cota(130,155,226,155)+T(178,183,'≥ 2 × t',26,'var(--red)','middle',700)+cota(236,148,266,128,'t',272,158,26,C)+T(150,22,'Cutting',22,C,'middle',600)],'',1);
// 8 unidades por mm: grueso a la izquierda, planta a la derecha
FIG.hoplaca=['-8 -8 464 424',()=>fondo(464,424)+T(8,22,'Plate',20,C,'start',600)+T(448,22,'From the center',20,C,'end',600)+[[1.6,10,0],[2.3,10,0],[3.2,10,0],[4.8,12,1],[6.35,15,1]].map(([g,e,k],i)=>{const y=38+74*i,X=340,c=y+31;return T(4,c+8,g+' mm',22,C,'start',600)+mat('alu',106,y,g*8,62,1)+mat('alu',178,y,X-178,62)+bar(X-e*8,c,19.9)+cota(X-e*8,c,X,c,'',0,0,0,RO)+T(352,c+2,e+' mm',28,'var(--red)','start',700)+T(352,c+24,k?'cutting':'strength',18,k?'var(--blue)':C,'start',600)}).join('')];

// 9 unidades por mm
FIG.hosepara=['-8 -8 464 316',()=>fondo(464,316)+[[14.5,'3 × D','minimum'],[19.5,'4 × D','comfortable']].map(([m,r,p],i)=>{const y=8+152*i,w=m*9,a=60;return mat('alu',4,y,290,78)+[a,a+w].map(x=>bar(x,y+39,22.4)+O(x,y+39,21,OSC,C,1.5)+O(x,y+39,4,'#fff')).join('')+guia(`M${a} ${y+46}V${y+118}M${a+w} ${y+46}V${y+118}`)+cota(a,y+106,a+w,y+106)+T(a+w/2,y+138,m+' mm',30,'var(--red)','middle',700)+T(376,y+38,r,32,C,'middle',700)+T(376,y+64,p,20)}).join('')];

// 6 unidades por mm
FIG.hopatron=['-8 -8 464 236',()=>{const x=i=>33+76.2*i,y=112;return fondo(464,236)+mat('alu',0,72,448,80)+[0,1,2,3,4,5].map(i=>bar(x(i),y,15)+(i%2?'':O(x(i),y,24,OSC,C,2.5)+hexa(x(i),y,19,'#1b1b1b'))).join('')+guia(`M${x(1)} 94V34M${x(2)} 84V34`)+cota(x(1),42,x(2),42)+T((x(1)+x(2))/2,26,'12.7 mm',24,'var(--red)','middle',700)+guia(`M${x(2)} 140V186M${x(4)} 140V186`)+cota(x(2),176,x(4),176)+T(x(3),210,'25.4 mm',30,'var(--red)','middle',700)}];

// el hueco va exagerado
const uno=(w,a,n,s,b,ok)=>corte(16,84,180,32,106,w)+s+T(244,78,a,21,C,'middle',600)+T(244,108,n,29,C,'middle',700)+guia(`M${106-w/2} 118V172M${106+w/2} 118V172`)+cota(106-w/2,164,106+w/2,164)+T(106+w/2+16,174,b,28,'var(--red)','start',700)+(ok?bien:mal)(272,28);
WIKI.pasos('houno',[
()=>uno(74,'screw','4.83',torV(106,84,66,11,52),'4.98',1),
()=>uno(74,'rivet','4.76',remV(106,84,64,34),'4.98',1),
()=>uno(56,'screw','4.83',torV(106,57,66,11,26)+L('M60 80L72 72M152 80L140 72','var(--red)',4),'4.68',0)],'',1);
// 12 unidades por mm
FIG.horemache=['-8 -8 464 276',()=>fondo(464,276)+[['1/8″',3.18,3.3],['5/32″',3.97,4.1],['3/16″',4.76,4.9]].map(([n,d,h],i)=>{const x=76+150*i,w=h*12;return T(x,26,n,28,C,'middle',700)+remV(x,98,d*12,38)+corte(x-66,178,132,20,x,w)+guia(`M${x-w/2} 200V228M${x+w/2} 200V228`)+cota(x-w/2,218,x+w/2,218)+T(x,254,h+' mm',27,'var(--red)','middle',700)}).join('')];

// 10 unidades por mm. Remache puesto: cabeza a la izquierda, bulbo atrás
const juntas=()=>mat('alu',104,40,32,100,1)+mat('alu',136,40,16,100,1),cab=K('M104 42Q76 50 76 90T104 138z','#b9c2c9'),bul=x=>K(`M${x} 66Q${x+4} 48 ${x+20} 52Q${x+38} 60 ${x+38} 90T${x+20} 128Q${x+4} 132 ${x} 114z`,'#b9c2c9');
WIKI.pasos('hoagarre',[
()=>juntas()+R(103,66,50,48,'#b9c2c9',C,0,2)+cab+bul(152)+guia('M104 142V168M152 142V168')+cota(104,158,152,158)+T(164,168,'4.8 mm',26,'var(--red)','start',700)+T(150,24,'plate 3.2 + tube 1.6',20,C,'middle',600)+bien(272,60),
()=>juntas()+R(103,66,48,48,'#b9c2c9',C,0,2)+cab+R(150,82,14,16,GRIS,C,1,1.5)+P.ojo(160,90,28)+T(150,24,'Too short',22,'var(--red)','middle',600)+T(150,172,'No back head',20)+mal(272,60),
()=>juntas()+R(103,66,78,48,'#b9c2c9',C,0,2)+cab+bul(180)+cota(153,56,180,56)+T(150,24,'Too long',22,'var(--red)','middle',600)+T(150,172,'It doesn’t clamp',20)+mal(272,60)],'',1);

// 6 unidades por mm
FIG.hobalero=['-8 -8 464 316',()=>{const y=142,s=6,x=300,rf=15.55*s,rb=14.2875*s;return fondo(464,316)+balF(104,y,s,'var(--soft)')+T(104,y+8,'1/2″',24,C,'middle',700)+guia(`M${104-rf} ${y}V268M${104+rf} ${y}V268`)+cota(104-rf,258,104+rf,258)+T(104,290,'31.1 mm',28,'var(--red)','middle',700)+
R(x,y-rf,9.6,rf*2,'#c9ced3','#3f454b',1,2.5)+R(x+9.6,y-rb,38.1,rb*2,'#aeb5bb','#3f454b',1,2.5)+L(`M${x+10} ${y-38}h37M${x+10} ${y+38}h37`,'#3f454b',2)+
guia(`M${x+50} ${y-rb}H380M${x+50} ${y+rb}H380`)+cota(370,y-rb,370,y+rb)+gira(-90,404,y,T(404,y,'28.575 mm',28,'var(--red)','middle',700))+
guia(`M${x} ${y+rf+4}V268M${x+47.7} ${y+rb+4}V268`)+cota(x,258,x+47.7,258)+T(x+24,290,'7.95 mm',26,'var(--red)','middle',700)+
L(`M${x-22} 34H${x-3}M${x+13} 34H${x+32}`,'var(--red)',3.5)+K(`M${x-1} 34l-11-6v12z`,'var(--red)','none')+K(`M${x+10.6} 34l11-6v12z`,'var(--red)','none')+guia(`M${x} ${y-rf-2}V22M${x+9.6} ${y-rf-2}V22`)+T(x+38,42,'1.6 mm',24,'var(--red)','start',700)}];

// 1500 unidades por mm: el ancho de cada zona está a escala
FIG.holaser=['-8 -8 464 256',()=>{const X=v=>40+(v-28.45)*1480,a=X(28.45),b=X(28.54),c=X(28.56),d=X(28.7),y=96;return fondo(464,256)+T(224,24,'You order 28.575 mm',22,C,'middle',600)+cota(a,62,d,62,'It can arrive like this',224,50,18,C)+R(a,y,b-a,64,'#e0897f','none',0)+R(c,y,d-c,64,'#e0897f','none',0)+R(b,y-10,c-b,84,'#3fa35c','#14532a',2,2.5)+t((a+b)/2,y+40,'Too small',22,DK)+t((c+d)/2,y+40,'Loose',22,DK)+T(a-2,y+92,'28.45',22,C,'middle',600)+T(d+2,y+92,'28.70',22,C,'middle',600)+T((b+c)/2,y+104,'Press',22,'var(--grn)','middle',700)+T((b+c)/2,y+134,'28.54 to 28.56',26,'var(--grn)','middle',700)}];

const rima=(x,y)=>R(x-13,y-6,26,46,GRIS,C,2,2)+R(x-46,y+36,92,74,'#b9c2c9',C,3,2.5)+[-30,-8,14].map(k=>L(`M${x+k} ${y+38}L${x+k+18} ${y+108}`,'#3f454b',5)).join('');
WIKI.pasos('horima',[
()=>mat('alu',46,24,240,154)+bar(166,101,64)+cota(103,110,229,110)+T(166,96,'27.94',32,'var(--red)','middle',700)+O(211.3,55.7,13,'#f0c63c99')+O(211.3,55.7,6,'#fff',RO,2)+L('M226 44l12-9M229 56h15M215 39l5-13','#c98a00',3.5),
()=>corte(14,112,272,34,150,96)+rima(150,20)+fl('M102 42Q150 6 192 34',196,38,42)+guia('M102 150V166M198 150V166')+T(150,182,'28.54',32,'var(--red)','middle',700),
()=>corte(14,126,272,32,150,144)+balC(150,60,5)+fl('M150 100V130',150,134,90)+bien(266,36)+T(150,178,'scrap',26,C,'middle',600)],'n');
const torC=(x,y,l)=>R(x-6,y,12,l,ACERO,C,1,1.5)+R(x-11,y-9,22,9,OSC,C,2,1.5)+R(x-10,y+l-14,20,9,OSC,C,1,1.5);
WIKI.pasos('hopresion',[
()=>corte(12,92,276,32,150,142)+balC(150,92,5)+fl('M90 42V68',90,68,90)+fl('M210 42V68',210,68,90)+T(150,26,'Press',22,C,'middle',600)+T(150,172,'28.54 to 28.56',28,'var(--red)','middle',700),
()=>corte(12,82,276,32,150,154)+balC(150,82,5)+corte(24,115,252,16,150,120)+torC(46,82,62)+torC(254,82,62)+T(150,26,'Slide',22,C,'middle',600)+T(150,178,'28.575 to 28.596',28,'var(--red)','middle',700)],'',1);

// 3.2 unidades por mm
FIG.hotira=['-8 -8 464 330',()=>fondo(464,330)+balF(224,56,3.2,'var(--soft)')+fl('M160 62Q76 68 64 112',62,118,104)+fl('M288 62Q372 68 384 112',386,118,76)+fl('M194 104L176 122',172,126,135)+fl('M254 104L272 122',276,126,45)+mat('alu',0,144,448,140)+['28.45','28.50','28.55','28.60'].map((n,i)=>bar(59+110*i,198,45.6)+t(59+110*i,272,n,24,DK)).join('')+T(224,310,'Which one fits?',22,C,'middle',600)];

// 9.1 unidades por mm: #10-32, paso 0.794
const bloque=(m,h,x,ent,l,q)=>mat(m,10,66,142,h)+gira(90,62,66,rosca(62,66,45,7.2,ent,'var(--bg)','#444'))+torV(62,66,43,7.2,l)+cota(108,66,108,66+q,'',0,0,0,RO);
WIKI.pasos('horosca',[
()=>bloque('ace',112,70,50,44,44)+T(150,24,'Steel',22,C,'middle',600)+T(166,100,'≥ 1 × D',27,'var(--red)','start',700),
()=>bloque('alu',112,70,74,66,66)+T(150,24,'Aluminum',22,C,'middle',600)+T(166,100,'≥ 1.5 × D',27,'var(--red)','start',700)+T(166,130,'better 2 × D',19,C,'start'),
()=>bloque('alu',29,70,28.8,70,29)+T(130,24,'3.2 mm plate',22,C,'middle',600)+T(166,90,'4 threads',27,'var(--red)','start',700)+mal(272,150)],'',1);

const dos=()=>mat('alu',112,34,22,122,1)+mat('alu',134,34,22,122,1);
WIKI.pasos('hodelgada',[
()=>dos()+rosca(110,95,40,8,96)+R(78,61,32,68,OSC,C,4,2)+R(156,62,26,66,OSC,C,3,2)+R(182,68,11,54,AZ,C,3,2),
()=>dos()+R(110,72,48,46,'#b9c2c9',C,0,2)+K('M112 48Q84 56 84 95T112 142z','#b9c2c9')+K('M156 72Q160 54 176 58Q194 66 194 95T176 132Q160 136 156 118z','#b9c2c9'),
()=>mat('alu',104,34,22,122,1)+mat('alu',134,34,22,122,1)+K('M126 64H134V76H156V66Q172 66 172 78H204V112H172Q172 124 156 124V114H134V126H126z','#d8b45a','#5a430c',2)+rosca(102,95,30,8,96)+R(74,68,28,54,OSC,C,4,2)],'');
// 5 unidades por micra, para 28.6 mm
FIG.homicras=['-8 -8 464 404',()=>{const Y=v=>226-v*4.8,B=(x,a,b,f,s)=>R(x,Y(b),84,(b-a)*4.8,f,s,3,2.5),c=[[116,-20,-7,'g6','−20 to −7','Slides','#8db4f2','#17407f'],[230,-13,0,'h6','−13 to 0','Snug','#8db4f2','#17407f'],[344,22,35,'p6','+22 to +35','Press','#e0897f','#7d150d']];
return fondo(464,404)+R(0,Y(21),448,21*4.8,'#3fa35c','none',0).replace('/>',' opacity=".2"/>')+L(`M0 ${Y(0)}H448`,C,3)+B(4,0,21,'#6cbf84','#14532a')+t(46,Y(10.5)+12,'H7',34,DK)+T(46,Y(21)-10,'0 to +21',20,C,'middle',600)+T(4,Y(0)+22,'Exact size',17,C,'start')+
c.map(([x,a,b,n,v,u,f,s])=>B(x+14,a,b,f,s)+t(x+56,Y((a+b)/2)+11,n,32,DK)+T(x+56,a<0?Y(a)+24:Y(b)-10,v,20,C,'middle',600)+T(x+56,384,u,20,s=='#7d150d'?'var(--red)':'var(--blue)','middle',700)).join('')+T(46,24,'Hole',20,C,'middle',600)+T(286,24,'Shaft',20,C,'middle',600)}];

FIG.hogeneral=['-8 -8 464 256',()=>fondo(464,256)+[['up to 6 mm',24,'±0.1'],['up to 30 mm',62,'±0.2'],['up to 120 mm',124,'±0.3'],['up to 400 mm',188,'±0.5']].map(([n,w,v],i)=>{const y=10+60*i,q=3+i*3;return T(4,y+28,n,21,C,'start',600)+mat('alu',158,y,w,40)+R(158+w-q,y-4,q*2,48,'#cf2e22','none',0).replace('/>',' opacity=".55"/>')+T(448,y+31,v,30,'var(--red)','end',700)}).join('')];

// engranes con el diente de uno en el hueco del otro
const engrane=(x,y,r,n,g,f)=>{const m=2*r/n,q=[];for(let i=0;i<n;i++)for(const[k,R0]of[[-.27,r-m*1.15],[-.13,r+m*.9],[.13,r+m*.9],[.27,r-m*1.15]]){const a=(i+k)/n*2*Math.PI+g;q.push((x+R0*Math.cos(a)).toFixed(1)+' '+(y+R0*Math.sin(a)).toFixed(1))}return K('M'+q.join('L')+'z',f,'#2b2f33',2)+O(x,y,r*.28,'var(--bg)','#2b2f33',2)+O(x,y,4,'var(--red)')};
WIKI.pasos('hocentros',[
()=>engrane(104,76,48,16,0,'#aeb5bb')+engrane(190,76,36,12,Math.PI/12,'#8b9399')+guia('M104 82V142M190 82V142')+cota(104,134,190,134)+T(150,174,'+0.076 mm',32,'var(--red)','middle',700),
()=>['#9a9a9a','#1b1b1b'].map((c,i)=>L('M92 40H208A36 36 0 0 1 208 112H92A36 36 0 0 1 92 40z',c,12-i*4)).join('')+engrane(92,76,32,16,0,'#aeb5bb')+engrane(208,76,32,16,0,'#aeb5bb')+guia('M92 82V142M208 82V142')+cota(92,134,208,134)+T(150,174,'+0',32,'var(--red)','middle',700)],'',1);
WIKI.pinta();
}
