// Piezas del robot que comparten los dibujos: siempre la misma batería MK, el mismo PDH, el mismo Kraken.
// Cada una es P.nombre(x, y, escala, ...) y regresa SVG. Se carga después de figuras.js, solo en las páginas que la usan (ver PIEZAS en hooks.py).
// Medidas de fabricante cuando las hay; los dibujos son nuestros y no llevan logos.
{
const {R,T,L,F,C,tr}=WIKI,NEG='#1d1d1f',GRIS='#8c8c8c',NAR='#f26d23',ROJO='#cf2e22',CU='#d98b4a',AM='#e6ca3a',VE='#61a244',AZ='#3f7fe0';
const BUTT='style="stroke-linecap:butt"',G=(x,y,s,b,e='')=>`<g transform="translate(${x} ${y})${s==1?'':` scale(${s})`}" ${e}>${b}</g>`,O=(x,y,r,f,s='none',k=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`,
t=(x,y,s,z,f='#fff',a='middle',w=600)=>T(x,y,s,z,f,a,w);
const P={
// MK ES17-12: 181 x 167 mm. Con la etiqueta de frente, negativo a la izquierda y positivo a la derecha
mk:(x,y,s=1,n='')=>G(x,y,s,R(24,-9,12,20,'#777','#222',1,2)+R(145,-9,12,20,'#777','#222',1,2)+`<path d="M0 12H46V0H135V12H181V31H0z" fill="#b9babc" stroke="#55575a" stroke-width="3" stroke-linejoin="round"/>`+R(8,12,34,8,'#111','none',2)+R(139,12,34,8,ROJO,'none',2)+R(1,30,179,136,'#d3d4d5','#55575a',4,3)+R(54,5,32,12,'#8e9092','none',3)+R(95,5,32,12,'#8e9092','none',3)+
 t(25,52,'−',30,'#111')+t(156,52,'+',30,ROJO)+t(90,92,'ES17-12',30,'#111')+t(90,118,'12 V · 18 Ah',19,'#333')+(n?R(48,128,84,30,'#fff','#555',3,2)+t(90,150,n,20,'#111'):t(90,146,'MK',22,'#333'))),
// SB50: carcasa roja, negativo a la izquierda como en el Battery Beak
sb50:(x,y,s=1)=>G(x,y,s,R(0,0,70,96,ROJO,'#7d150d',6,3)+R(10,-12,20,14,CU,'#7a4a1c',2,2)+R(40,-12,20,14,CU,'#7a4a1c',2,2)+L('M35 6V90','#7d150d',2)+O(35,30,5,'#7d150d')+O(35,66,5,'#7d150d')+t(20,56,'−',22)+t(51,56,'+',22)),
principal:(x,y,s=1)=>G(x,y,s,R(0,0,120,92,NEG,GRIS,10,4)+O(16,46,9,CU,'#fff')+O(104,46,9,CU,'#fff')+R(40,18,40,34,'#333','#000',5,2)+R(46,60,28,20,ROJO,'#fff',4,2)+t(60,42,'120 A',14)),
// PDH visto desde arriba, pantalla abajo: 246 x 500. ch es {canal: color} para prender canales; num=0 quita los números
pdh:(x,y,s=1,ch={},num=1)=>{const Y=[.093,.159,.226,.293,.359,.438,.505,.572,.638,.704],h=(v)=>+(v*500).toFixed(1),w=v=>+(v*246).toFixed(1);let b=R(0,0,246,500,'#414042','#141414',10,4);for(const[a,c]of[[.044,.022],[.956,.022],[.044,.978],[.956,.978]])b+=O(w(a),h(c),5,'#1b1b1b',GRIS,1.5);b+=t(130,22,'PDH',15);
 Y.forEach((v,i)=>{const c=h(v),iz=10+i,de=9-i;for(const[k,X,col]of[[-8.5,-4,i],[8.5,-4,i]])b+=R(X,c+k-7,50,14,NAR,'#8a3a0c',3,1.5)+O(X+11,c+k,3,'#5a2608');for(const k of[-8.5,8.5])b+=R(200,c+k-7,50,14,NAR,'#8a3a0c',3,1.5)+O(239,c+k,3,'#5a2608');b+=R(46,c-15,6,14,'#000')+R(46,c+1,6,14,ROJO)+R(194,c-15,6,14,ROJO)+R(194,c+1,6,14,'#000');
 for(const[n,X,S]of[[iz,66,82],[de,180,128]]){const on=ch[n];b+=R(S,c-10,36,18,on?on:'#1b1b1b',on?'#fff':'#777',3,1.5);if(num)b+=t(X,c+5,n,15)}});
 [20,21,22,23].forEach((n,i)=>{const c=h(.775+.031*i),on=ch[n];b+=R(4,c-7,28,6.5,NAR,'#8a3a0c',1,1)+R(4,c,28,6.5,NAR,'#8a3a0c',1,1)+(n==23?R(36,c-8,54,16,'#ff5100','none',2):'')+R(56,c-5.5,28,11,on?on:'#1b1b1b',on?'#fff':'#777',2,1.2)+(num?t(44,c+4.5,n,12):'')});
 return G(x,y,s,b+R(110,386,48,28,'#000','#777',2,1.5)+t(134,407,'12.6',20,'#ff4d3d')+R(36,464,7,22,'#c7c7c7','#000',3,1)+[AM,VE,AM,VE].map((c,i)=>R(57+8.6*i,462,8,26,c,'#222',1,1)).join('')+R(95,461,14,34,'none','#fff',2,1)+R(99,466,6,12,'#fff')+O(131,452,3,'#39c463')+R(116,470,22,18,'#ccc','#555',2,1)+R(150,438,30,66,ROJO,'#5c100a',3,2)+R(183,438,30,66,'#111','#777',3,2)+R(155,446,20,54,NAR,'#8a3a0c',4,1.5)+R(188,446,20,54,NAR,'#8a3a0c',4,1.5)+t(165,434,'+',18)+t(198,434,'−',18))},
rio:(x,y,s=1)=>G(x,y,s,R(0,0,146,142,'#d9dadb','#55575a',8,4)+R(12,12,122,14,NEG)+R(8,36,13,72,NEG)+R(125,36,13,72,NEG)+R(12,116,122,16,NEG)+R(34,40,78,60,'#f5f5f5','#9a9a9a',4,2)+t(73,68,'roboRIO',17,'#111')+[0,1,2,3].map(i=>O(48+16*i,84,4,i?'#777':'#39c463')).join('')+R(98,-6,28,20,'#bbb','#555',2,2)+R(18,-4,20,16,VE,'#222',2,1.5)+R(48,-4,20,16,AM,'#222',2,1.5)),
sc:(x,y,s=1)=>G(x,y,s,R(0,0,190,100,'#141414','#8c8c8c',8,4)+R(34,6,18,18,'#333','#777',2,1.5)+R(56,8,20,13,'#0a0a0a','#777',4,1.5)+[0,1,2,3,4].map(i=>R(84+20*i,6,15,16,'#333','#777',2,1.5)+R(89+20*i,8,5,5,'#4caf6a','none',0)+R(89+20*i,14,5,5,'#f0c63c','none',0)).join('')+R(158,30,28,28,'#0a0a0a','#8c8c8c',2,2)+R(14,34,60,30,'#000','#777',2,1.5)+R(19,39,8,5,'#39c463','none',1)+R(19,47,8,5,'#f3cb2e','none',1)+R(19,55,8,5,'#555','none',1)+t(116,46,'SYSTEM',14)+t(116,60,'CORE',14)+R(22,74,66,20,'#333','#777',2,1.5)+[0,1,2,3,4,5].map(i=>R(26+10.5*i,77,7,14,'#0a0a0a','#777',1,1)).join('')+R(98,74,60,20,'#333','#777',2,1.5)+[0,1,2,3].map(i=>R(103+14*i,77,9,14,'#2d64b8','#777',1,1)).join('')),
canivore:(x,y,s=1)=>G(x,y,s,R(0,0,112,52,'#1c1c1c','#8c8c8c',8,4)+R(-7,16,13,20,'#c7c7c7','#555',3,2)+R(104,12,12,12,AM,'#222',1,1.5)+R(104,28,12,12,VE,'#222',1,1.5)+t(54,32,'CANivore',16)),
vh:(x,y,s=1)=>G(x,y,s,R(0,0,84,112,'#26282b','#8c8c8c',8,4)+t(42,28,'VH-109',16)+[0,1,2].map(i=>O(26+16*i,42,4,'#39c463')).join('')+[0,1,2,3].map(i=>R(12+32*(i%2),56+24*(i>>1),26,20,'#c7c7c7','#555',2,2)+R(17+32*(i%2),62+24*(i>>1),16,12,'#111','none',1)).join('')),
// motores vistos de lado: flecha a la izquierda
kraken:(x,y,s=1)=>G(x,y,s,R(0,24,22,10,'#c7c7c7','#444',2,2)+R(20,2,76,54,'#1b1b1d','#8c8c8c',6,3)+R(20,2,10,54,'#55575a','none',4)+R(80,2,5,54,AZ,'none',0)+t(56,27,'KRAKEN',11.5)+t(56,43,'X60',12)),
falcon:(x,y,s=1)=>G(x,y,s,R(0,24,22,10,'#c7c7c7','#444',2,2)+R(82,11,18,36,'#111','#8c8c8c',4,3)+R(20,2,64,54,'#26282b','#8c8c8c',6,3)+R(20,2,10,54,'#55575a','none',4)+t(56,27,'FALCON',13,'#6fd08a')+t(56,43,'500',13,'#6fd08a')),
talon:(x,y,s=1)=>G(x,y,s,R(0,24,22,10,'#c7c7c7','#444',2,2)+R(20,2,76,54,'#1b1b1d','#8c8c8c',6,3)+R(20,2,10,54,'#55575a','none',4)+t(62,27,'TALON',13)+t(62,43,'FX',13)),
vortex:(x,y,s=1)=>G(x,y,s,R(0,24,22,10,'#c7c7c7','#444',2,2)+R(20,2,50,54,'#1b1b1d','#8c8c8c',6,3)+R(68,0,32,58,'#333','#8c8c8c',4,3)+R(72,6,24,5,NAR,'none',1)+t(45,34,'VORTEX',11)+t(84,34,'FLEX',11,NAR)),
neo:(x,y,s=1)=>G(x,y,s,R(0,24,22,10,'#c7c7c7','#444',2,2)+R(20,2,70,54,'#1b1b1d','#8c8c8c',6,3)+R(20,2,10,54,'#55575a','none',4)+t(59,35,'NEO',16,NAR)+L('M90 18H102',ROJO,4)+L('M90 28H102','#ddd',4)+L('M90 38H102','#777',4)),
neo550:(x,y,s=1)=>G(x,y,s,R(0,16,14,6,'#c7c7c7','#444',2,2)+R(13,2,48,34,'#1b1b1d','#8c8c8c',5,3)+t(38,24,'550',13,NAR)+L('M61 12H70',ROJO,3)+L('M61 19H70','#ddd',3)+L('M61 26H70','#777',3)),
max:(x,y,s=1)=>G(x,y,s,R(0,0,96,48,'#1b1b1d','#8c8c8c',5,3)+R(8,8,80,5,NAR,'none',1)+t(48,32,'SPARK MAX',13)),
cancoder:(x,y,s=1)=>G(x,y,s,`<path d="M4 22Q4 2 25 2Q46 2 46 22V60H4z" fill="#8a8986" stroke="#333" stroke-width="3"/>`+O(25,9,3,'#39c463')+O(25,36,9,'#c7c7c7','#444')+L('M12 60V72','#9a9a9a',5)+L('M12 60V72','#111',3)+L('M20 60V72',VE,3)+L('M29 60V72',AM,3)+L('M37 60V72',ROJO,3)),
pigeon:(x,y,s=1)=>G(x,y,s,R(0,0,66,66,'#1c1c1c','#8c8c8c',8,3)+O(14,9,4,'#fff')+O(54,56,4,'#fff')+t(33,31,'PIGEON',13)+t(33,47,'2.0',13)+O(4,33,3,'#39c463')+O(62,33,3,'#39c463')),
limelight:(x,y,s=1)=>G(x,y,s,R(0,0,86,44,'#1b1b1d','#8c8c8c',8,3)+O(43,22,13,'#0a0a0a','#777',3)+O(43,22,5,'#2d64b8')+[14,26,60,72].map(X=>O(X,14,4,'#a9e88f')+O(X,30,4,'#a9e88f')).join('')),
camara:(x,y,s=1)=>G(x,y,s,R(0,0,44,44,'#234f2e','#8c8c8c',4,3)+O(22,22,14,'#111','#999',3)+O(22,22,6,'#2d64b8')),
wled:(x,y,s=1)=>G(x,y,s,R(0,0,60,40,'#1f5a35','#8c8c8c',4,3)+R(8,8,22,24,'#c7c7c7','#444',2,1.5)+[0,1,2].map(i=>R(38,7+10*i,14,7,['#cf2e22','#f0c63c','#3f7fe0'][i],'#222',1,1)).join('')),
tira:(x,y,n=5,s=1)=>G(x,y,s,R(0,0,n*20+8,20,'#ddd','#777',3,2)+Array.from({length:n},(_,i)=>`<g class="slow" style="animation-delay:${i*.2}s">${R(8+20*i,4,12,12,['#cf2e22','#f0c63c','#39a35c','#3f7fe0','#9b59d0'][i%5],'#fff',2,1)}</g>`).join('')),
red5:(x,y,s=1)=>G(x,y,s,R(0,0,136,40,'#26282b','#8c8c8c',6,3)+[0,1,2,3,4].map(i=>R(10+24*i,10,20,20,'#c7c7c7','#555',2,1.5)+R(14+24*i,16,12,11,'#111','none',1)).join('')),
rsl:(x,y,s=1)=>G(x,y,s,R(4,26,28,12,'#333','#777',2,2)+`<path class="slow" d="M4 26V14Q4 0 18 0T32 14V26z" fill="#ff8a1f" stroke="#7a3a00" stroke-width="2"/>`),
// etiqueta de ID, con el color del programa que lo ve: azul Phoenix Tuner X, rojo REV Hardware Client
id:(x,y,n,rev=0)=>R(x-19,y-14,38,28,'#fff',rev?ROJO:AZ,6,3.5)+T(x,y+6.5,n,18,'#111','middle',700),
dud:(x,y)=>O(x,y,11,'#f0c63c','#000',1.5)+T(x,y+6,'?',17,'#000','middle',700),
// taller: cable con su forro, cobre pelado, cincho, viga de aluminio, flecha y marcas de bien y mal
cab:(d,c=ROJO,w=12)=>L(d,c==NEG?'#9a9a9a':'#0006',w+3,BUTT)+L(d,c,w,BUTT),
cob:(d,w=7)=>`<path d="${d}" fill="none" stroke="#8a4d1c" stroke-width="${w+3}"/><path d="${d}" fill="none" stroke="${CU}" stroke-width="${w}"/>`,
par:(x,y,w,h=9)=>{let a=`M${x} ${y-h}`,b=`M${x} ${y+h}`;const n=Math.max(2,Math.round(w/34)),q=w/n;for(let i=0;i<n;i++){const u=i%2?h:-h,X=x+q*i;a+=`C${X+q/2} ${y+u} ${X+q/2} ${y-u} ${X+q} ${y-u}`;b+=`C${X+q/2} ${y-u} ${X+q/2} ${y+u} ${X+q} ${y+u}`}return L(a,'#0006',8)+L(a,AM,5.5)+L(b,'#0006',8)+L(b,VE,5.5)},
cincho:(x,y,h=26)=>R(x-4,y-h/2,8,h,'#111','#c9c9c9',2,1.5)+R(x-7,y-h/2-8,14,10,'#111','#c9c9c9',2,1.5),
viga:(x,y,w,h=30)=>R(x,y,w,h,'#c3c7cb','#6b6f73',3,2.5)+Array.from({length:Math.floor((w-8)/26)},(_,i)=>O(x+17+26*i,y+h/2,4,'#7b8085')).join(''),
fl:(d,x,y,r=0,c=AZ)=>L(d,c,6)+`<path d="M-2-11L14 0L-2 11z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round" transform="translate(${x} ${y})rotate(${r})"/>`,
bien:(x,y)=>O(x,y,17,'#1b7a3c','#fff',3)+L(`M${x-8} ${y+1}l5.5 6l10-12`,'#fff',4.5),
mal:(x,y)=>O(x,y,17,'#b3261e','#fff',3)+L(`M${x-6} ${y-6}l12 12m0-12l-12 12`,'#fff',4.5),
ojo:(x,y,r=22)=>`<circle class="late" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--red)" stroke-width="5"/>`,
// Wago 221: en línea (110 x 26) y de n cables por el mismo lado; a es 1 con la palanca arriba
linea:(x,y,s=1,a=0,b=0)=>G(x,y,s,R(0,0,110,26,'#e4eaeecc','#6b6f73',5,2.5)+R(24,10,62,6,'#9aa0a5','#6b6f73',1,1)+(a?L('M34 4L22-24',NAR,9):R(8,1,32,9,NAR,'#8a3a0c',3,1.5))+(b?L('M76 4L88-24',NAR,9):R(70,1,32,9,NAR,'#8a3a0c',3,1.5))),
wago:(x,y,n=3,s=1,ab=0)=>G(x,y,s,R(0,0,n*24+6,58,'#e4eaeecc','#6b6f73',5,2.5)+R(6,14,n*24-6,8,'#9aa0a5','#6b6f73',1,1)+Array.from({length:n},(_,i)=>R(6+24*i,ab?-26:18,18,ab?30:32,NAR,'#8a3a0c',3,1.5)).join('')),
luz:(x,y,c,k='',r=9)=>O(x,y,r+3,'#222','#999',1.5)+`<g class="${k}">${O(x,y,r,c)}<circle cx="${x}" cy="${y}" r="${r+9}" fill="${c}" opacity=".28"/></g>`,
// Programación: laptop, ventana, terminal, tecla, botón, carpeta, archivo, commit, control, gráfica, robot sobre bloques y memoria USB.
// ventana y laptop dibujan adentro con el origen en la esquina de su pantalla. En term cada renglón es texto o [texto, color].
laptop:(x,y,s=1,b='',f='#1b1b1d')=>G(x,y,s,R(16,0,168,108,'#26282b','#8c8c8c',8,3)+R(24,8,152,92,f,'none',3)+`<path d="M0 124L16 108H184L200 124Q200 132 192 132H8Q0 132 0 124z" fill="#c3c7cb" stroke="#6b6f73" stroke-width="3" stroke-linejoin="round"/>`+R(82,110,36,6,'#8b9095','none',2)+(b?G(24,8,1,b):'')),
ventana:(x,y,w,h,n='',b='',f='#fff')=>G(x,y,1,R(0,0,w,h,f,'#6b6f73',8,3)+`<path d="M1.5 26V9Q1.5 1.5 9 1.5H${w-9}Q${w-1.5} 1.5 ${w-1.5} 9V26z" fill="#3a3d41"/>`+[ROJO,'#f0c63c','#39a35c'].map((c,i)=>O(14+15*i,14,4.5,c)).join('')+(n?t(60,19.5,n,15,'#fff','start'):'')+(b?G(0,27,1,b):'')),
term:(x,y,w,ls,z=20,h=0)=>{const a=z*1.4;return R(x,y,w,h||ls.length*a+18,'#141414','#8c8c8c',8,3)+ls.map((l,i)=>{const[q,c]=Array.isArray(l)?l:[l,'#f4f4f4'];return`<text x="${x+12}" y="${y+9+a*(i+.76)}" font-size="${z}" fill="${c}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" font-weight="500" xml:space="preserve">${tr(q)}</text>`}).join('')},
tecla:(x,y,n,w=48,h=46,on=0)=>R(x,y+4,w,h,on?'#8f6d00':'#6b6f73','none',8)+R(x,y,w,h-2,on?'#f0c63c':'#f4f4f4','#444',8,2.5)+t(x+w/2,y+h/2+7,n,h*.46,'#111'),
boton:(x,y,n,w=120,c='#1b7a3c',h=40)=>R(x,y,w,h,c,'#0005',7,2.5)+t(x+w/2,y+h/2+7,n,20),
cursor:(x,y,s=1)=>G(x,y,s,'<path d="M0 0V30L8 23L13 35L19 32L14 21H24z" fill="#fff" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>'),
carpeta:(x,y,s=1,n='',c='#e0b13c')=>G(x,y,s,`<path d="M0 10Q0 4 6 4H28L36 12H78Q84 12 84 18V60Q84 66 78 66H6Q0 66 0 60z" fill="${c}" stroke="#6d5205" stroke-width="3" stroke-linejoin="round"/>`+L('M2 24H82','#6d5205',2)+(n?t(42,52,n,20,'#111'):'')),
archivo:(x,y,s=1,n='',c=AZ)=>G(x,y,s,`<path d="M0 6Q0 0 6 0H38L56 18V70Q56 76 50 76H6Q0 76 0 70z" fill="#fff" stroke="#444" stroke-width="3" stroke-linejoin="round"/><path d="M38 0V18H56z" fill="#c3c7cb" stroke="#444" stroke-width="2.5" stroke-linejoin="round"/>`+L('M10 30H46M10 40H40','#9a9a9a',4)+(n?R(-6,48,68,20,c,'#fff',4,2)+t(28,63,n,14):'')),
nube:(x,y,s=1,n='GitHub')=>G(x,y,s,`<path d="M34 84Q4 84 4 60Q4 38 28 36Q34 8 66 8Q94 8 102 32Q132 30 136 56Q138 84 108 84z" fill="var(--soft)" stroke="${GRIS}" stroke-width="4" stroke-linejoin="round"/>`+(n?T(70,66,n,24,C,'middle',600):'')),
// commit: punto de una rama. rama(d, color) es la línea
commit:(x,y,c=AZ,r=13,n='')=>O(x,y,r,c,'#fff',3)+(n?t(x,y+6,n,16):''),
rama:(d,c=AZ,e='')=>L(d,c,7,e),
// control tipo Xbox: on es {botón: color}. Botones: A B X Y LB RB LT RT start back arriba abajo izq der L R
control:(x,y,s=1,on={})=>{const f=(k,d)=>on[k]||d,cr=(k,X,Y)=>R(X,Y,18,18,f(k,'#55575a'),'#111',3,1.5);return G(x,y,s,['LT','RT'].map((k,i)=>R(i?150:42,-30,48,24,f(k,'#55575a'),'#8c8c8c',8,2.5)).join('')+['LB','RB'].map((k,i)=>R(i?142:34,-10,64,30,f(k,'#55575a'),'#8c8c8c',8,2.5)+t(i?174:66,8,k,16)).join('')+`<path d="M58 14H182Q214 14 224 52L238 118Q242 150 220 152Q204 152 190 128L180 112H60L50 128Q36 152 20 152Q-2 150 2 118L16 52Q26 14 58 14z" fill="#26282b" stroke="#8c8c8c" stroke-width="4" stroke-linejoin="round"/>`+
 O(58,54,19,'#111','#777')+O(58,54,12,f('L','#55575a'),'#999')+O(150,92,19,'#111','#777')+O(150,92,12,f('R','#55575a'),'#999')+cr('arriba',79,65)+cr('abajo',79,101)+cr('izq',61,83)+cr('der',97,83)+R(79,83,18,18,'#55575a')+[['Y',182,34],['X',163,53],['B',201,53],['A',182,72]].map(([k,X,Y])=>O(X,Y,11,f(k,'#111'),'#ddd',2)+t(X,Y+5.5,k,15,on[k]&&/^#f/.test(on[k])?'#111':'#fff')).join('')+O(104,50,6,f('back','#777'),'#ddd',1.5)+O(136,50,6,f('start','#777'),'#ddd',1.5))},
// gráfica de w x h: d en coordenadas de la gráfica con el origen arriba a la izquierda; o es la altura del objetivo
grafica:(x,y,w,h,d,o=0,c='var(--blue)')=>G(x,y,1,L(`M0 0V${h}H${w}`,C,3.5)+(o?L(`M0 ${o}H${w}`,'var(--mut)',3,'stroke-dasharray="3 9"'):'')+`<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`),
// robot de lado; bl=1 lo sube a bloques, con las llantas en el aire
carro:(x,y,s=1,bl=0,n='2283')=>G(x,y,s,(bl?R(62,44,20,42,'#8a5a2b','#4a2f14',2,2.5)+R(118,44,20,42,'#8a5a2b','#4a2f14',2,2.5):'')+R(10,14,180,32,ROJO,'#7d150d',8,3)+t(100,37,n,20)+R(40,-22,120,36,'none',GRIS,4,5)+[36,164].map(X=>`<g${bl?' class="gira"':''}>${O(X,48,20,'#333','#111',3)}${L(`M${X-12} 48H${X+12}M${X} 36V60`,'#999',3.5)}</g>`).join('')+L(bl?'M0 87H200':'M0 70H200',C,4)),
memoria:(x,y,s=1)=>G(x,y,s,R(56,8,30,26,'#c7c7c7','#444',2,2.5)+R(64,14,6,5,'#444')+R(64,23,6,5,'#444')+R(0,0,60,42,ROJO,'#7d150d',6,3)+t(29,28,'USB',18)),
G,O,t,NEG,GRIS,NAR,ROJO,CU,AM,VE,AZ};
// Taller de fabricación: material visto de canto o de frente, barreno, medida con flechas y texto con fondo. Colores por material en P.MAT.
Object.assign(P,{MAT:{alu:['#c3c7cb','#6b6f73'],ace:['#98a0a8','#3f454b'],mdf:['#cfa26b','#7a5326'],acr:['#a9d8f0cc','#3d7ea6'],pla:['#f0a35e','#8a4a12'],pc:['#d5dde399','#7d8a94']},
mat:(m,x,y,w,h,r=2)=>R(x,y,w,h,P.MAT[m][0],P.MAT[m][1],r,2.5),
bar:(x,y,r,k=2.5)=>O(x,y,r,'var(--bg)',C,k),
// cota de (a,b) a (c,d): línea con punta en los dos lados. El texto va en (tx,ty), que tú escoges para que no tape nada
cota:(a,b,c,d,s='',tx=0,ty=0,z=26,col='var(--red)',an='middle')=>{const g=Math.atan2(d-b,c-a)*180/Math.PI,q=Math.hypot(c-a,d-b),u=Math.min(11,q/2.4),p=(x,y,r)=>`<path d="M0 0L${-u} ${-u*.55}V${u*.55}z" fill="${col}" transform="translate(${x} ${y})rotate(${r})"/>`;return L(`M${a} ${b}L${c} ${d}`,col,3.5,BUTT)+p(c,d,g)+p(a,b,g+180)+(s?T(tx,ty,s,z,col,an,700):'')},
// línea guía punteada, para llevar una medida afuera de la pieza
guia:(d,c=C)=>L(d,c,2,'stroke-dasharray="3 6"')});
WIKI.P=P;
// Un dibujo por paso. En GitHub salen juntos en una imagen; en el sitio cada uno va a su paso: la lista que sigue a la imagen, o los ### si no hay lista.
// pasos(nombre, [función,...], marca): cada función dibuja en 300 x 190. marca: 'n' número, 'si' palomita, 'no' tache, '' nada.
// En el celular el dibujo va chico junto al texto: letras de 26 o más, o pon grande=1 para que ocupe todo el ancho.
// alto cambia los 190 de alto, por ejemplo 100 para una tira arriba de un comando.
WIKI.pasos=(n,fs,m='n',grande=0,alto=190)=>{const g=12,q=alto+12,f=Math.ceil(fs.length/2),mk=i=>m=='n'?O(22,22,16,'var(--hero)')+T(22,28.5,i+1,19,'var(--heroink)','middle',600):m=='si'?P.bien(24,24):m=='no'?P.mal(24,24):'';
WIKI.FIG[n]=[`-8 -8 628 ${f*q+4}`,()=>R(-8,-8,628,f*q+4,'var(--soft)','none',12)+fs.map((d,i)=>`<svg x="${i%2*(300+g)}" y="${(i>>1)*q}" width="300" height="${alto}" viewBox="0 0 300 ${alto}">${R(1,1,298,alto-2,'var(--bg)','var(--line)',10,2)}${d()}${mk(i)}</svg>`).join('')];
const v=document.querySelector(`svg[data-fig="${n}"]`);if(!v)return;const fig=v.closest('figure'),l=fig.nextElementSibling;if(!l?.matches('ol,ul,.g')||l.children.length!=fs.length)return;const h=[...l.children];
if(l.matches('ul'))l.classList.add('dibujos');h.forEach((x,i)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 300 '+alto);s.setAttribute('aria-hidden','true');s.setAttribute('class',grande?'paso grande':'paso');s.innerHTML=fs[i]()+(m=='si'||m=='no'?mk(i):'');x.prepend(s)});fig.remove()};
}
