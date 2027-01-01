// Dibujos de la página Impresión 3D. Naranja es plástico impreso; sus rayas son las capas. Azul claro es la otra pieza impresa.
// A escala: imtornillos (13 por mm), iminserto (24 por mm), imcaja (13 por mm), imtiras (3.5 por mm), imgrueso (34 por mm). Lo demás exagera el espacio para que se vea.
{
const {R,T,L,C,P,FIG,ES,fondo}=WIKI,{O,t,fl,bien,mal,cota,guia,ROJO,GRIS,NAR,AZ,G}=P;
Object.assign(ES,{"Press fit":"A presión","Slides":"Desliza","Loose":"Flojo","Print in place":"Ya armado","0 to 0.1":"0 a 0.1","0.4 or more":"0.4 o más","mm in total":"mm en total","mm per wall":"mm por pared","In CAD":"En CAD","Printed":"Impreso","4.75 to 4.9":"4.75 a 4.9","For 5.0,":"Para 5.0,","draw 5.2":"dibuja 5.2","draw 5.3":"dibuja 5.3","draw 5.4":"dibuja 5.4","PETG and nylon":"PETG y nylon","ABS, ASA, TPU":"ABS, ASA, TPU","real size":"medida real","Too loose":"Queda flojo","Print it small, then drill":"Imprime chico y usa broca","M3 insert":"inserto M3","wider than":"más ancho","the hole":"que el agujero","insert +":"inserto +","1 to 1.6 mm":"1 a 1.6 mm","depth":"fondo","Thick wall":"Plástico grueso","It splits":"Se abre","It pulls out":"Se sale","nut + 0.2":"tuerca + 0.2","nut":"tuerca","seen from above":"vista de arriba","cut in half":"en corte","Full strength":"Toda la fuerza","Only a third":"Solo un tercio","On its side":"Acostada","Standing up":"Parada","load":"carga","It opens here":"Aquí se abre","printer bed, from above":"cama, vista de arriba","printer bed, from the side":"cama, vista de lado","4 to 6 lines":"4 a 6 líneas","20 to 40 %":"20 a 40 %","infill":"relleno","Few walls":"Pocas paredes","all infill":"puro relleno","carries load":"carga","only covers":"solo tapa","It hangs":"Se cuelga","It sticks out":"Sobra","0.3 to 0.5":"0.3 a 0.5","1.125″ bearing (28.575 mm)":"Balero de 1.125″ (28.575 mm)","608 bearing (22 mm)":"Balero 608 (22 mm)","1/2″ hex, across the flats":"Hexagonal de 1/2″, entre caras planas","metal plate":"placa de metal","metal insert":"inserto de metal","plastic":"plástico","Dashboard in the sun":"Tablero al sol","It bends":"Se dobla","At its limit":"En su límite","It holds":"Aguanta","Not printed":"No se imprime","nylon + CF":"nylon + CF"});
const [PF,PB]=P.MAT.pla,PR='#c8752f',AF='#9dbde6',AB='#2c4f7c',LAT='#dcb350',LATB='#6f5310',OSC='#6d6d6d',AC='#8f8f8f',TX='#2b1503',V='var(--grn)',RJ='var(--red)',M='var(--mut)',
pat=(d,f=PF,b=PB,k=2.5)=>`<path d="${d}" fill="${f}" stroke="${b}" stroke-width="${k}" stroke-linejoin="round"/>`,
raya=(d,c=PR,k=1.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${k}"/>`,
// pieza impresa vista de lado, con sus capas
lam=(x,y,w,h,p=8,f=PF,b=PB,c=PR)=>{let d='';for(let i=y+h-p;i>y+2;i-=p)d+=`M${x} ${i.toFixed(1)}h${w}`;return R(x,y,w,h,f,b,2,2.5)+raya(d,c)+R(x,y,w,h,'none',b,2,2.5)},
cama=(x,y,w)=>R(x,y,w,11,'#3b3e42',GRIS,3,2),
hex=(x,y,s,f,b='#222',k=2,g=30)=>pat([0,1,2,3,4,5].map(i=>{const a=(g+60*i)*Math.PI/180,r=s/Math.sqrt(3);return(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('')+'z',f,b,k),
// flechita que apunta: (x,y) es la punta y g la dirección
pun=(x,y,g,c=RJ,s=11)=>`<path d="M0 0L${-s} ${-s*.6}V${s*.6}z" fill="${c}" transform="translate(${x} ${y})rotate(${g})"/>`,
hacia=(x1,y1,x2,y2,c=RJ,k=3.5)=>{const g=Math.atan2(y2-y1,x2-x1),q=8;return L(`M${x1} ${y1}L${(x2-q*Math.cos(g)).toFixed(1)} ${(y2-q*Math.sin(g)).toFixed(1)}`,c,k)+pun(x2,y2,g*180/Math.PI,c)},
// hueco entre xa y xb a la altura y: dos flechas de afuera hacia adentro
entre=(xa,xb,y,c=RJ)=>hacia(xa-24,y,xa,y,c)+hacia(xb+24,y,xb,y,c),
balero=(x,y,r,ri)=>O(x,y,r,'#b9bec4','#33373b',2)+O(x,y,r*.8,'#8a9097','#33373b',1.5)+O(x,y,r*.62,'#b9bec4','#33373b',1.5)+O(x,y,ri,'var(--bg)','#33373b',2),
tor=(x,y,d,l)=>R(x-d*.9,y-d*.75,d*1.8,d*.75,OSC,C,3,2)+R(x-d/2,y,d,l,AC,C,1,2)+raya(Array.from({length:Math.floor(l/5)-1},(_,i)=>`M${x-d/2} ${y+5+i*5}h${d}`).join(''),'#0006',1.4),
laton=(x,y,w,h,hueco=.6)=>{let d='';for(let i=0;i<h;i+=7)d+=`M${x} ${y+i}h${w}`;return R(x,y,w,h,LAT,LATB,2,2)+raya(d,LATB,1.3)+R(x+w*(1-hueco)/2,y,w*hueco,h,'#b98f2e',LATB,0,1.6)};

// holgura: rojo claro es el aire que queda. 52 unidades por milímetro, para que se vea
const HU='#f3a59c',anillo=(cx,cy,ra,re,dx,tot)=>O(cx,cy,ra,HU,PB,2.5)+O(cx+dx,cy,re,AF,AB,2.5),
bloque=(x,y,w,h)=>R(x,y,w,h,PF,PB,4,2.5);
WIKI.pasos('imtotal',[
()=>bloque(8,12,166,166)+anillo(91,95,64,56,0)+t(91,101,'10.0',22,TX)+entre(27,35,95)+entre(147,155,95)+T(236,84,'0.15',34,RJ,'middle',700)+T(236,110,'mm',20)+T(236,140,'×2',26,C,'middle',600),
()=>bloque(8,12,166,166)+anillo(91,95,64,56,-8)+t(83,101,'10.0',22,TX)+entre(139,155,95)+T(236,96,'0.3',44,RJ,'middle',700)+T(236,126,'mm in total',20)],'',1);
const aj=(tot,n,v,u,junto)=>()=>{const re=44,k=52,ra=junto?re+k*tot:re+k*tot/2,cx=87,cy=95,dx=junto?0:-k*tot/2;return bloque(9,17,156,156)+anillo(cx,cy,ra,re,dx)+entre(cx+dx+re,cx+ra,cy)+(junto?entre(cx-ra,cx-re,cy):'')+T(234,54,n,n.length>12?18:20,C,'middle',600)+T(234,104,v,v.length>9?20:v.length>6?25:38,RJ,'middle',700)+T(232,132,u,18)};
WIKI.pasos('imholgura',[aj(.1,'Press fit','0 to 0.1','mm in total'),aj(.3,'Slides','0.3','mm in total'),aj(.4,'Loose','0.4 or more','mm in total'),aj(.5,'Print in place','0.5','mm per wall',1)],'',1);

// barreno: lo que dibujas y lo que sale
const punto=(x,y,r,c='#222')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="7 6"/>`,
hilos=(x,y,r,n=3,p=9)=>Array.from({length:n},(_,i)=>`<circle cx="${x}" cy="${y}" r="${r+p*(i+1)}" fill="none" stroke="${PR}" stroke-width="1.8"/>`).join('');
WIKI.pasos('imchico',[
()=>R(10,14,154,162,'#e9edf2','#7d8a94',4,2.5)+L('M10 95H164M87 14V176','#b9c3cd',1.6)+O(87,95,56,'#fff',AB,3)+cota(31,95,143,95)+T(233,72,'In CAD',22,C,'middle',600)+T(233,116,'5.0 mm',32,RJ,'middle',700),
()=>bloque(10,14,154,162)+hilos(87,95,47,3)+O(87,95,47,'var(--bg)',PB,3)+punto(87,95,56,'#1d3f73')+cota(40,95,134,95)+T(233,72,'Printed',22,C,'middle',600)+T(233,112,'4.75 to 4.9',24,RJ,'middle',700)+T(233,138,'mm',20)],'',1);
const mas=(n,v,d,k)=>()=>bloque(8,40,136,136)+O(76,108,44+k,HU,PB,2.5)+O(76,108,44,'var(--bg)','none')+punto(76,108,44,'var(--mut)')+T(76,115,'5.0',22)+T(150,28,n,21,C,'middle',600)+T(222,100,v,40,RJ,'middle',700)+T(222,134,'For 5.0,',18)+T(222,158,d,18,C,'middle',600);
WIKI.pasos('imsuma',[mas('PLA','+0.2','draw 5.2',7),mas('PETG and nylon','+0.3','draw 5.3',10.5),mas('ABS, ASA, TPU','+0.4','draw 5.4',14)],'',1);
const caja=(x,n,v,on)=>R(x,46,118,86,on?'var(--soft)':'var(--bg)',on?C:'var(--line)',8,3)+T(x+59,76,n,20,C,'middle',600)+T(x+59,116,v,v.length>5?18:34,on?RJ:M,'middle',700);
WIKI.pasos('imunavez',[
()=>caja(20,'CAD','+0.2',1)+caja(162,'Slicer','0',0)+bien(150,162),
()=>caja(20,'CAD','real size',0)+caja(162,'Slicer','+',1)+bien(150,162),
()=>caja(20,'CAD','+0.2',1)+caja(162,'Slicer','+',1)+T(150,99,'+',30,C,'middle',700)+mal(64,162)+T(92,169,'Too loose',20,RJ,'start',600),
()=>{const x=150;return lam(50,82,200,60)+R(x-22,78,44,68,'var(--bg)','none',0)+L(`M${x-22} 82V142M${x+22} 82V142`,PB,2.5)+R(x-13,8,26,20,OSC,C,2,2)+pat(`M${x-22} 26H${x+22}V104L${x} 116L${x-22} 104z`,'#c3c7cb','#444',2)+raya(`M${x-22} 48L${x+22} 34M${x-22} 70L${x+22} 56M${x-22} 92L${x+22} 78`,'#444',3)+fl('M196 62A30 12 0 1 0 226 48',228,48,0)+T(150,172,'Print it small, then drill',19,C,'middle',600)}],'',1);
FIG.imtornillos=['-8 -8 464 416',()=>fondo(464,416)+T(262,28,'PLA',22,M,'middle',700)+T(388,28,'PETG',22,M,'middle',700)+[['M3',3,3.4,3.5],['M4',4,4.4,4.5],['M5',5,5.4,5.5],['#10-32',4.83,5.2,5.3]].map(([n,d,a,b],i)=>{const y=86+90*i,x=50;return(i?L(`M8 ${y-45}H440`,'var(--line)',2):'')+R(x-41,y-41,82,82,PF,PB,4,2.5)+O(x,y,a*6.5,'var(--bg)',PB,2)+O(x,y,d*6.5,AC,C,1.8)+T(104,y+10,n,27,C,'start',700)+T(262,y+12,a.toFixed(1),36,RJ,'middle',700)+T(388,y+12,b.toFixed(1),36,RJ,'middle',700)}).join('')];

// inserto M3 en corte: caja 9, agujero 4.0, inserto 4.6 x 5.7, fondo 6.7. 24 unidades por milímetro
FIG.iminserto=['-8 -8 464 448',()=>{const cx=138,y=164,s=24,rb=4.5*s,rh=2*s,h=6.7*s;return fondo(464,448)+laton(cx-2.3*s,12,4.6*s,5.7*s,.6)+T(214,58,'M3 insert',21,C,'start',600)+T(214,84,'wider than',18,C,'start')+T(214,106,'the hole',18,C,'start')+
lam(cx-rb,y,rb*2,h+34,9)+R(4,y+h+34,290,22,PF,PB,2,2.5)+raya(`M4 ${y+h+45}h290`)+R(cx-rh,y-2,rh*2,h+2,'var(--bg)','none',0)+L(`M${cx-rh} ${y}V${y+h}H${cx+rh}V${y}`,PB,2.5)+
cota(cx-rh,y+46,cx+rh,y+46,'4.0 mm',cx,y+82,25)+
guia(`M${cx+rh+4} ${y+h}H282M${cx+rb+4} ${y}H282`)+cota(272,y,272,y+h)+T(290,y+48,'depth',18,M,'start',600)+T(290,y+78,'insert +',23,RJ,'start',700)+T(290,y+106,'1 to 1.6 mm',23,RJ,'start',700)+
guia(`M${cx-rb} ${y+h+60}V${y+h+92}M${cx+rb} ${y+h+60}V${y+h+92}`)+cota(cx-rb,y+h+80,cx+rb,y+h+80)+T(cx+rb+16,y+h+89,'Ø 9 mm',25,RJ,'start',700)}];
const ins=(x,y,r)=>O(x,y,r,LAT,LATB,2)+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return raya(`M${(x+r*.84*Math.cos(a)).toFixed(1)} ${(y+r*.84*Math.sin(a)).toFixed(1)}L${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`,LATB,1.5)}).join('')+O(x,y,r*.65,'#1b1b1b',LATB,2),
caj=(x,y,r)=>O(x,y,r,PF,PB,2.5)+Array.from({length:Math.max(0,Math.floor((r-30)/7))},(_,i)=>`<circle cx="${x}" cy="${y}" r="${r-7*(i+1)}" fill="none" stroke="${PR}" stroke-width="1.6"/>`).join('');
WIKI.pasos('imcaja',[
()=>caj(110,96,58.5)+ins(110,96,30)+cota(140,96,168.5,96)+T(238,92,'≥ 2 mm',26,RJ,'middle',700)+T(238,120,'M3: Ø 9',19,C,'middle',600)+T(110,180,'Thick wall',19,C,'middle',600)+bien(24,26),
()=>caj(150,92,39)+ins(150,92,30)+L('M150 62L145 54L152 48M122 104L113 107M178 104L190 110',RJ,5)+T(150,166,'It splits',22,RJ,'middle',600)+mal(24,26),
()=>lam(60,106,180,56)+R(126,106,48,50,'var(--bg)','none',0)+L('M126 106V156H174V106',PB,2.5)+P.mat('alu',46,84,68,22)+P.mat('alu',186,84,68,22)+laton(122,86,56,44,.5)+tor(150,72,26,72)+hacia(222,72,222,36,RJ,6)+R(102,72,96,12,'#a7adb3','#444',2,2)+T(150,182,'It pulls out',20,RJ,'middle',600)+mal(24,26)],'',1);
WIKI.pasos('imtuerca',[
()=>bloque(10,12,142,126)+hex(81,75,104,HU,PB,2.5)+hex(81,75,92,OSC,C,2)+O(81,75,25,'#d9dcdf',C,2)+guia('M29 75V160M133 75V160')+cota(29,152,133,152)+T(226,60,'nut + 0.2',21,RJ,'middle',700)+T(226,98,'M3:',20,C,'middle',600)+T(226,128,'5.7 mm',26,RJ,'middle',700)+T(81,181,'seen from above',17,M),
()=>lam(14,46,166,102)+R(45,42,104,62,'var(--bg)','none',0)+R(82,100,30,52,'var(--bg)','none',0)+L('M45 46V104H82V148M149 46V104H112V148',PB,2.5)+R(51,58,92,46,OSC,C,2,2)+R(82,58,30,46,'#8f8f8f','#333',0,1.5)+guia('M149 104H200M182 46H200')+cota(196,46,196,104)+T(250,72,'nut',19,RJ,'middle',700)+T(250,96,'+ 0.4 mm',19,RJ,'middle',700)+T(97,178,'cut in half',17,M)],'',1);

// fuerza y capas
WIKI.pasos('imjala',[
()=>lam(66,58,168,62,9)+hacia(56,89,12,89,V,7)+hacia(244,89,288,89,V,7)+T(150,160,'Full strength',22,V,'middle',600),
()=>lam(66,24,62,62,9)+lam(66,98,62,62,9)+L('M62 92L78 88L92 96L108 88L132 93',RJ,4)+hacia(97,20,97,2,RJ,7)+hacia(97,164,97,186,RJ,7)+T(212,86,'Only a third',23,RJ,'middle',700)+T(212,124,'1/3',40,RJ,'middle',700)],'',1);
const ele=(x,y,g,f=PF)=>{let s='';const a=[[0,0],[g,0],[g,98-g],[150,98-g],[150,98],[0,98]];s+=pat('M'+a.map(([p,q])=>`${x+p} ${y+q}`).join('L')+'z',f);for(const k of[7,14])s+=raya(`M${x+k} ${y+k}H${x+g-k}V${y+98-g+k}H${x+150-k}V${y+98-k}H${x+k}z`);return s};
WIKI.pasos('imescuadra',[
()=>R(12,42,276,112,'#4a4e53',GRIS,6,2.5)+raya(Array.from({length:9},(_,i)=>`M${42+27*i} 42v112`).join('')+'M12 70h276M12 98h276M12 126h276','#5d6268',1.4)+ele(75,50,38)+bien(24,24)+T(150,28,'On its side',21,V,'middle',600)+T(150,178,'printer bed, from above',17,M),
()=>{let d='';for(let i=0;i<12;i++)d+=`M75 ${146-9*i}h${i<4?150:38}`;return cama(12,150,276)+pat('M75 44H113V112H225V150H75z')+raya(d)+pat('M75 44H113V112H225V150H75z','none')+L('M71 110L84 106L98 113L117 108',RJ,5)+hacia(20,58,70,58,RJ,6)+T(12,88,'load',19,RJ,'start',600)+T(126,98,'It opens here',19,RJ,'start',600)+mal(24,24)+T(150,28,'Standing up',21,RJ,'middle',600)+T(150,180,'printer bed, from the side',17,M)}],'',1);

// corte visto de arriba: líneas de pared y relleno
const corte=(x,y,s,n,p)=>{const w=6.5,q=n*w;let d='';for(let i=p;i<2*(s-2*q);i+=p){const k=s-2*q,a=Math.min(i,k),b=i-a;d+=`M${x+q+a} ${y+q+b}L${x+q+b} ${y+q+a}M${x+s-q-a} ${y+q+b}L${x+s-q-b} ${y+q+a}`}return R(x,y,s,s,'var(--bg)',PB,3,2.5)+raya(d,PR,3)+Array.from({length:n},(_,i)=>R(x+w*i+1,y+w*i+1,s-2*w*i-2,s-2*w*i-2,'none',i%2?'#dd8a40':PF,2,w)).join('')+R(x,y,s,s,'none',PB,3,2)};
WIKI.pasos('imparedes',[
()=>corte(12,46,132,5,24)+T(154,94,'4 to 6 lines',21,RJ,'start',700)+hacia(152,104,136,112)+T(154,142,'20 to 40 %',21,RJ,'start',700)+T(154,164,'infill',18,C,'start',600)+bien(24,24),
()=>corte(12,46,132,2,8)+T(152,100,'Few walls',19,RJ,'start',700)+T(154,130,'all infill',19,C,'start',600)+mal(24,24)],'',1);
WIKI.pasos('imgrueso',[
()=>cama(40,150,220)+lam(96,40,68,110,10)+cota(96,26,164,26)+T(184,35,'≥ 2 mm',26,RJ,'start',700)+hacia(44,84,92,84,V,6)+T(150,181,'carries load',19,C,'middle',600),
()=>cama(40,150,220)+lam(135,40,30.6,110,10)+raya('M150.3 42V149')+cota(135,26,165.6,26)+T(184,35,'0.9 mm',26,RJ,'start',700)+T(150,181,'only covers',19,C,'middle',600)],'',1);

// a la izquierda bien, a la derecha mal. Puente a 8 unidades por milímetro
const lado=(p,xa,xb,y0,y1,f)=>{let d='';for(let y=y1-7;y>y0+3;y-=8){const[a,b]=f(y);d+=`M${a} ${y}H${b}`}return pat(p)+raya(d)+pat(p,'none')},medio=L('M150 44V176','var(--line)',2);
WIKI.pasos('imforma',[
()=>medio+cama(12,158,126)+lado('M26 158V48H112V68L60 120V158z',26,60,48,158,y=>[26,y>120?60:y<68?112:180-y])+L('M60 120V64','#5a2c05',2.5,'stroke-dasharray="4 5"')+raya('M60 86A34 34 0 0 1 84 96','#a3180d',4)+T(106,122,'45°',26,RJ,'middle',700)+bien(22,24)+
cama(162,158,126)+lado('M176 158V48H284V72L210 99V158z',176,210,48,158,y=>[176,y>99?210:y<72?284:Math.round(210+(99-y)*2.74)])+raya('M222 96Q234 124 248 86M238 90Q254 122 266 80M254 84Q270 110 281 75',PF,4)+mal(278,24)+T(226,186,'It hangs',19,RJ,'middle',600)+T(250,142,'> 45°',24,RJ,'middle',700),
()=>medio+cama(12,158,126)+lam(38,78,16,80)+lam(94,78,16,80)+lam(38,64,72,16)+guia('M54 62V42M94 62V42')+cota(54,50,94,50)+T(88,38,'≤ 5 mm',20,RJ,'middle',700)+bien(22,24)+
cama(162,158,126)+lam(170,78,16,80)+lam(266,78,16,80)+pat('M170 64H282V80H266Q226 116 186 80H170z')+raya('M172 72Q226 92 280 72M190 83Q226 108 262 83')+guia('M186 62V42M266 62V42')+cota(186,50,266,50)+T(218,38,'10 mm',20,RJ,'middle',700)+T(226,186,'It hangs',19,RJ,'middle',600)+mal(278,24),
()=>medio+cama(8,158,134)+lam(16,48,118,110)+pat('M50.5 87.5L75 63L99.5 87.5A34.6 34.6 0 1 1 50.5 87.5z','var(--bg)')+O(75,115,30,AC,C,2)+hacia(75,34,75,60)+T(96,38,'90°',20,RJ,'start',700)+bien(22,24)+
cama(158,158,134)+lam(166,48,118,110)+pat('M190.5 112A34.6 34.6 0 1 0 259.5 112Q254 92 240 94Q225 104 212 94Q196 92 190.5 112z','var(--bg)')+raya('M202 88Q225 122 248 88M210 84Q226 110 242 84',PF,4)+mal(278,24)+T(226,186,'It hangs',19,RJ,'middle',600)],'',1);
WIKI.pasos('impie',[
()=>cama(20,142,260)+lam(80,34,140,92,12)+pat('M80 126H220V130Q238 134 236 142H64Q62 134 80 130z')+L('M80 128V142M220 128V142','#5a2c05',2,'stroke-dasharray="4 4"')+hacia(40,104,64,130)+hacia(260,104,236,130)+T(150,178,'It sticks out',20,RJ,'middle',600)+mal(24,24),
()=>cama(20,142,260)+lado('M80 34H220V118L198 140H102L80 118z',80,220,34,140,y=>y>118?[y-38,338-y]:[80,220])+pat('M102 134H198Q210 136 210 142H90Q90 136 102 134z')+raya('M220 118V142M80 118V142','#5a2c05',2)+guia('M198 144V168M220 144V168')+entre(198,220,164)+T(110,176,'0.3 to 0.5',22,RJ,'middle',700)+T(268,132,'45°',22,RJ,'middle',700)+bien(24,24)],'',1);

// tiras de prueba, a 3.5 unidades por milímetro
FIG.imtiras=['-8 -8 464 494',()=>{const f=(y,h,n,ms,paso,x0,g)=>T(4,y,n,21,C,'start',600)+R(x0-paso/2-3,y+14,paso*ms.length+6,h,PF,PB,4,2.5)+ms.map((m,i)=>(g?hex(x0+paso*i,y+43,m*3.5,'var(--bg)',PB,2.5):O(x0+paso*i,y+22+m*1.75,m*1.75,'var(--bg)',PB,2.5))+t(x0+paso*i,y+h+(g?6:3),ms[3]>28?m.toFixed(2):m.toFixed(1),22,TX)).join('');return fondo(464,494)+f(22,146,'1.125″ bearing (28.575 mm)',[28.55,28.65,28.75,28.85],108,62)+f(212,120,'608 bearing (22 mm)',[22,22.1,22.2,22.3],108,62)+f(376,86,'1/2″ hex, across the flats',[12.8,12.9,13,13.1,13.2,13.3],72,44,1)}];
const boq=(x,y,s=1)=>G(x,y,s,R(-20,-50,40,30,'#c7c7c7','#444',3,2)+raya('M-20 -42H20M-20 -35H20M-20 -28H20','#777',2)+pat('M-13 -20H13L4 0H-4z','#d8a441','#6b4a12',2)),
PIEL='#d9a17c',PIEB='#7a4a2c',balc=(x,y,w,h)=>R(x,y,w,h,'#b9bec4','#33373b',2,2)+R(x+w*.14,y,w*.09,h,'#7f868d','none',0)+R(x+w*.77,y,w*.09,h,'#7f868d','none',0)+R(x+w*.28,y,w*.44,h,'var(--bg)','#33373b',0,1.5);
WIKI.pasos('imprueba',[
()=>cama(30,146,240)+lam(60,112,180,34,8)+[84,128,172,216].map(x=>L(`M${x-13} 113V145M${x+13} 113V145`,PB,2)+R(x-12,113,24,32,'var(--bg)','none',0)).join('')+boq(194,110,1.2)+L('M196 38V48',PF,5),
()=>lam(40,104,220,54,8)+R(104,102,92,56,'var(--bg)','none',0)+L('M104 104V158M196 104V158',PB,2.5)+balc(105,82,90,36)+`<path d="M128 -4V54Q128 80 150 80T172 54V-4z" fill="${PIEL}" stroke="${PIEB}" stroke-width="3"/><path d="M136 58Q136 74 150 74T164 58V46H136z" fill="#f3d3bf" stroke="${PIEB}" stroke-width="2"/>`+hacia(214,22,214,82,V,6),
()=>pat('M30 156V84Q30 34 88 34T146 84V156z')+O(88,88,34,'var(--bg)',PB,2.5)+cota(54,88,122,88)+T(222,84,'28.65',38,RJ,'middle',700)+T(222,116,'mm',22)+bien(222,148)],'n',1);
WIKI.pasos('imsujeta',[
()=>lam(40,92,220,76,8)+R(95,90,110,42,'var(--bg)','none',0)+R(118,130,64,38,'var(--bg)','none',0)+L('M95 92V132H118V168M205 92V132H182V168',PB,2.5)+balc(95,92,110,40)+R(127,50,46,130,'#aab0b6','#444',2,2)+P.mat('ace',46,78,62,14)+P.mat('ace',192,78,62,14)+[70,230].map(x=>R(x-6,92,12,46,AC,C,1,2)+R(x-13,64,26,14,OSC,C,2,2)).join('')+T(292,38,'metal plate',18,C,'end',600)+hacia(218,46,212,74,C),
()=>{const x=90,y=104,r=66;return pat(Array.from({length:72},(_,i)=>{const a=i*Math.PI/36,q=r+(i%4<2?8:0);return(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('')+'z')+[60,53].map(q=>`<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="${PR}" stroke-width="1.6"/>`).join('')+hex(x,y,78,'#c3c7cb','#444',2.5)+hex(x,y,46,'var(--bg)','#333',2)+hex(x,y,43,'#7f868d','#333',2)+T(292,38,'metal insert',18,C,'end',600)+hacia(200,46,124,92,C)+T(240,146,'plastic',18,C,'middle',600)+hacia(202,140,152,126,C)}],'si',1);

// termómetro: 4.2 unidades por grado, de 30 a 110
const Y=g=>400-(g-30)*4.2,coche=(x,y)=>G(x,y,1,R(0,0,172,104,'#dbeefa','#5d6268',12,3)+`<g class="slow">${O(44,36,17,'#f0c63c','#b07d08',2)}${raya([0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return`M${(44+22*c).toFixed(1)} ${(36+22*s).toFixed(1)}L${(44+29*c).toFixed(1)} ${(36+29*s).toFixed(1)}`}).join(''),'#d99a12',3.5)}</g>`+pat('M2 104V84Q86 58 170 84V104z','#3b3e42',GRIS,3)+`<path d="M96 100A26 26 0 0 1 148 100" fill="none" stroke="#111" stroke-width="8"/><path d="M96 100A26 26 0 0 1 148 100" fill="none" stroke="#777" stroke-width="4"/>`+pat('M22 81L64 71L68 79L58 84Q44 92 38 87L24 88z')),
repisa=(x,y,k)=>pat(k==2?`M${x} ${y-24}h8v16Q${x+30} ${y-8} ${x+38} ${y+22}L${x+30} ${y+25}Q${x+22} ${y+4} ${x+8} ${y+2}V${y+22}h-8z`:k==1?`M${x} ${y-24}h8v16Q${x+26} ${y-9} ${x+40} ${y}L${x+38} ${y+9}Q${x+24} ${y+1} ${x+8} ${y+2}V${y+22}h-8z`:`M${x} ${y-24}h8v16h32v9h-32v21h-8z`);
FIG.imcalor=['-8 -8 464 456',()=>{const x=216,m=(g,n,s,c,k)=>L(`M${x+15} ${Y(g)}h16`,C,4)+T(x+40,Y(g)+8,n,23,C,'start',700)+T(x+108,Y(g)+8,g+' °C',23,c,'start',700)+T(x+40,Y(g)+32,s,18,c,'start',600)+repisa(x+194,Y(g)+4,k);return fondo(464,456)+R(x-15,40,30,378,'#fff','#444',15,3)+R(x-8,Y(69),16,410-Y(69),'#cf2e22','none',0)+O(x,412,24,'#cf2e22','#444',3)+raya(Array.from({length:8},(_,i)=>`M${x-14} ${Y(40+10*i)}h9`).join(''),'#444',2)+
m(100,'ASA','It holds',V,0)+m(69,'PETG','At its limit','var(--ink)',1)+m(55,'PLA','It bends',RJ,2)+coche(10,84)+T(96,218,'Dashboard in the sun',18,C,'middle',600)+T(96,254,'69 °C',34,RJ,'middle',700)+hacia(158,Y(69)+4,x-20,Y(69),RJ,5)}];

// qué plástico
const mt=(n,c=C,z=30)=>T(150,178,n,z,c,'middle',700),dientes=(x,y,r,n,h,f,b)=>pat(Array.from({length:n*4},(_,i)=>{const a=(i+.5)*Math.PI/(n*2),q=r+(i%4<2?h:0);return(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('')+'z',f,b);
WIKI.pasos('implastico',[
()=>`<g transform="translate(70 12)">${ele(0,0,38)}</g>`+R(70,118,162,22,'#f0dc82','#8a6d1a',2,2)+raya(Array.from({length:15},(_,i)=>`M${80+10*i} 118v${i%5?8:14}`).join(''),'#5a4408',1.8)+mt('PLA'),
()=>P.mat('alu',62,14,16,122)+P.mat('alu',222,14,16,122)+R(78,48,144,54,PF,PB,2,2.5)+raya(Array.from({length:14},(_,i)=>`M${88+10*i} 48v54`).join(''))+R(40,54,22,42,OSC,C,3,2)+R(238,58,18,34,OSC,C,2,2)+mt('PETG'),
()=>P.mat('alu',52,8,22,132)+pat('M74 20H92V84H212V104H74z')+raya('M80 20V98H212M86 20V91H212')+P.camara(128,28,1.25)+R(66,40,30,10,OSC,C,2,2)+mt('PETG'),
()=>pat('M58 10H82V120H206V142H58z')+raya('M66 10V135H206M74 10V127H206')+P.kraken(42,14,1.55)+mt('ASA'),
()=>dientes(150,76,54,20,8,PF,PB)+[46,38].map(q=>`<circle cx="150" cy="76" r="${q}" fill="none" stroke="${PR}" stroke-width="1.8"/>`).join('')+L('M290 11H150A65 65 0 0 0 150 141H290',GRIS,11)+L('M290 11H150A65 65 0 0 0 150 141H290','#1b1b1b',7)+hex(150,76,34,'#7f868d','#333',2)+mt('PETG'),
()=>dientes(150,76,54,16,13,'#4a4e53','#111')+hex(150,76,62,'#c3c7cb','#444',2.5)+hex(150,76,34,'#7f868d','#222',2)+mt('nylon + CF'),
()=>O(150,76,66,'#2b2b2b',GRIS,3)+raya(Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return`M${(150+52*Math.cos(a)).toFixed(1)} ${(76+52*Math.sin(a)).toFixed(1)}L${(150+63*Math.cos(a)).toFixed(1)} ${(76+63*Math.sin(a)).toFixed(1)}`}).join(''),GRIS,3)+O(150,76,48,PF,PB,2.5)+[41,34].map(q=>`<circle cx="150" cy="76" r="${q}" fill="none" stroke="${PR}" stroke-width="1.8"/>`).join('')+hex(150,76,34,'#7f868d','#333',2)+mt('TPU'),
()=>R(176,14,66,122,ROJO,'#7d150d',8,3)+P.mat('alu',30,84,86,46)+pat('M104 28H176V48H124V130H104z',P.MAT.ace[0],P.MAT.ace[1])+R(92,92,22,14,OSC,C,2,2)+R(152,20,22,8,OSC,C,2,2)+mt('Not printed',RJ,28)],'');

// seguridad
const impresora=(x,y,s=1,c=0)=>G(x,y,s,R(0,0,96,104,c?'#dbeefa88':'none','#5d6268',5,6)+R(8,80,80,8,'#3b3e42',GRIS,2,1.5)+R(34,64,28,16,PF,PB,1,2)+boq(50,62,.7)+L('M4 22H92','#5d6268',4)),
gente=(x,y,s=1)=>G(x,y,s,O(0,0,15,PIEL,PIEB,2.5)+pat('M-24 66V46Q-24 20 0 20T24 46V66z',AZ,'#123a80',2.5));
WIKI.pasos('imcuida',[
()=>R(14,46,62,84,'#dbeefa','#5d6268',3,4)+L('M45 46V130','#5d6268',3)+impresora(98,40)+[70,92].map(y=>hacia(92,y-6,58,y-14,AZ,4)).join('')+gente(260,66)+hacia(210,152,286,152,V,5),
()=>cama(40,140,170)+lam(92,108,70,32)+boq(128,106,1.5)+`<g class="slow">${raya('M58 132Q50 120 58 110T58 88M194 132Q186 120 194 110T194 88',RJ,5)}</g>`+`<path d="M292 84H232Q210 84 196 74Q188 66 200 64L232 68V84" fill="${PIEL}" stroke="${PIEB}" stroke-width="3"/><path d="M292 62H226L214 72V96Q216 104 232 104H292z" fill="${PIEL}" stroke="${PIEB}" stroke-width="3"/>`+mal(254,40),
()=>impresora(60,50,1.15,1)+L('M116 48V22H210','#8c8c8c',16)+L('M116 48V22H210','#c7c7c7',10)+hacia(222,22,282,22,AZ,6)+T(232,110,'ABS',30,C,'middle',700)+T(232,144,'ASA',30,C,'middle',700),
()=>impresora(40,58)+gente(206,86,1.2)+R(118,8,64,16,'#e8e8e8','#5d6268',5,2.5)+`<g class="slow">${O(150,16,4,'#cf2e22')}</g>`+bien(262,40)],'',1);
WIKI.pinta();
}
