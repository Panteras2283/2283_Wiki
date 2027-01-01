// Dibujos de la página Complementos de Onshape y su buscador "¿Qué quieres hacer?".
// En los dibujos del buscador, lo azul es lo que hace el complemento. El buscador lee sus renglones de la tabla de la página: ORDEN dice qué dibujo le toca a cada uno.
{
const {R,T,L,F,C,P,FIG,ES,EN,tr,fondo,vista,el,cells,CAD:K}=WIKI,{G,O,t,fl,ojo,bien,mal,ROJO,AZ,GRIS}=P,D2=Math.PI/180;
Object.assign(ES,{"A tube with holes":"Un tubo con agujeros","Lighten a plate":"Aligerar una placa","A shaft":"Una flecha","A spacer":"Un separador","A belt":"Una banda","Gears":"Engranes","A chain":"Una cadena","A nut strip":"Una tira de tuercas","Several bars at once":"Varias barras a la vez","A bought part":"Una pieza comprada","Screws":"Tornillos","A laser-cut box":"Una caja en láser","A print-ready part":"Pieza lista para imprimir","Bumpers":"Bumpers",
"What do you want to make?":"¿Qué quieres hacer?","Before":"Antes","After":"Después","hexagon":"hexágono","plate":"placa","shaft":"flecha","inside the tube":"dentro del tubo","one sketch":"un boceto","separate parts":"piezas separadas","tabs":"dientes","drop-shaped hole":"agujero en gota","beveled edge":"orilla en ángulo","bed":"cama","2027 rules: January 9":"reglas 2027: 9 de enero"});
const BL=K.AZUL,ORO=['#e9cf9c','#d3b47a','#b8965a'],BLB='#7fa8e6',BLK='#1f4f9e',
hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mez=(a,b,q)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*q).toString(16).padStart(2,'0')).join(''),
// extrusión isométrica de un contorno (en sentido contrario al reloj) a lo largo de un eje, de a hasta b
extr=(o,p,eje,a,b,k=K.ALU,w=1.5)=>{const m=eje=='x'?(q,v)=>o(v,q[0],q[1]):eje=='z'?(q,v)=>o(q[0],q[1],v):(q,v)=>o(q[0],v,q[1]),[c1,c2,cap]=eje=='x'?[k[1],k[0],k[2]]:eje=='z'?[k[2],k[1],k[0]]:[k[2],k[0],k[1]];
return p.map((q,i)=>{const r=p[(i+1)%p.length],x=r[1]-q[1],y=q[0]-r[0],n=Math.hypot(x,y)||1;return{v:x+y,d:q[0]+q[1]+r[0]+r[1],s:K.poly([m(q,a),m(r,a),m(r,b),m(q,b)],mez(c1,c2,Math.max(0,Math.min(1,y/n))),mez(c1,c2,Math.max(0,Math.min(1,y/n))),.8)+(p.length<13?L(`M${m(q,a).join(' ')}L${m(q,b).join(' ')}M${m(r,a).join(' ')}L${m(r,b).join(' ')}M${m(q,a).join(' ')}L${m(r,a).join(' ')}`,'#33333399',1.2):'')}}).filter(e=>e.v>1e-6).sort((e,f)=>e.d-f.d).map(e=>e.s).join('')+K.poly(p.map(q=>m(q,b)),cap,'#333',w)},
ngon=(n,r,x=0,y=0,g=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos((g+360/n*i)*D2),y+r*Math.sin((g+360/n*i)*D2)]),
// engrane o polea de frente
rueda=(x,y,r,n,h,f=K.ALU[1],s='#333',g=0,b=8,q=.34)=>`<path d="M${Array.from({length:n},(_,i)=>{const a=(g+360/n*i)*D2,u=360/n*D2;return[[a,r-h],[a+u*(.5-q/2-.12),r-h],[a+u*(.5-q/2),r],[a+u*(.5+q/2),r],[a+u*(.5+q/2+.12),r-h]].map(([z,k])=>(x+k*Math.cos(z)).toFixed(1)+' '+(y+k*Math.sin(z)).toFixed(1)).join('L')}).join('L')}Z" fill="${f}" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>`+hexa(x,y,b),
hexa=(x,y,r,f='var(--bg)',s='#333')=>`<path d="M${ngon(6,r,x,y,30).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${s}" stroke-width="2"/>`,
// banda o cadena cerrada sobre dos ruedas de distinto tamaño
vuelta=(x1,y1,r1,x2,y2,r2)=>{const a=Math.atan2(y2-y1,x2-x1),b=Math.acos((r1-r2)/Math.hypot(x2-x1,y2-y1)),p=(x,y,r,g)=>`${(x+r*Math.cos(g)).toFixed(1)} ${(y+r*Math.sin(g)).toFixed(1)}`;return`M${p(x1,y1,r1,a-b)}L${p(x2,y2,r2,a-b)}A${r2} ${r2} 0 ${r1>r2?0:1} 1 ${p(x2,y2,r2,a+b)}L${p(x1,y1,r1,a+b)}A${r1} ${r1} 0 ${r1>r2?1:0} 1 ${p(x1,y1,r1,a-b)}Z`},
// la placa del ejemplo con dos bolsas
bolsa=[[.28,.85],[1.5,.85],[1.12,1.3],[.62,1.82]],
aligera=(x,y,s,col=K.ALU[1])=>{const f=q=>`M${q.map(([a,b])=>`${(x+a*s).toFixed(1)} ${(y-b*s).toFixed(1)}`).join('L')}Z`;return K.frente(x,y,s)+[bolsa,bolsa.map(([a,b])=>[4-a,b])].map(q=>`<path d="${f(q)}" fill="var(--bg)" stroke="${BLK}" stroke-width="4" stroke-linejoin="round"/>`).join('')},
perno=(x,y,l,f=BLB)=>R(x-22,y-26,22,52,f,'#333',4,2)+R(x,y-12,l,24,f,'#333',2,2)+L(Array.from({length:Math.floor((l-10)/9)},(_,i)=>`M${x+8+9*i} ${y-11}l4 22`).join(''),'#333',1.5),
lb=(l,...a)=>l?T(...a):'';
const DIB={
tubo:l=>{const o=K.iso(136,58,40);return K.tubo(o,0,0,0,7,2,1,1,BL)+lb(l,372,60,'2 x 1',26,C,'middle',600)},
aligera:l=>K.frente(14,212,46)+K.flecha(214,120,250,120)+aligera(258,212,46)+lb(l,106,238,'Before',18)+lb(l,350,238,'After',18),
flecha:l=>{const o=K.iso(70,52,40),h=ngon(6,.62,0,0,30),r=K.circ([0,0],.95,40);return extr(o,h,'x',0,1.4,BL)+extr(o,r,'x',1.4,1.85)+extr(o,h,'x',1.85,5.6,BL)+extr(o,r,'x',5.6,6.05)+extr(o,h,'x',6.05,7.6,BL)+K.hoyo(o,'x',7.6,0,0,.2)+(l?T(300,58,'hexagon',19,C,'middle',600)+L('M292 66L262 118','var(--mut)',3):'')},
separa:l=>R(6,102,440,32,'#8f959b','#333',4,2)+L('M6 113H446M6 124H446','#6b6f73',2)+[96,324].map(x=>R(x,30,28,176,K.ALU[1],'#333',3,2.5)).join('')+R(124,84,200,68,BLB,'#333',4,2.5)+L('M128 98H320',BL[0],6)+(l?T(110,232,'plate',18)+T(338,232,'plate',18)+T(424,90,'shaft',18):''),
banda:l=>{const d=vuelta(112,122,82,356,122,46);return L(d,'#333',17)+L(d,BLB,12)+L(d,BLK,5,'stroke-dasharray="5 7" style="stroke-linecap:butt"')+F(d,3)+rueda(112,122,76,30,7,K.ALU[1],'#333',0,16)+rueda(356,122,40,16,7,K.ALU[1],'#333',0,16)},
engrane:l=>rueda(158,122,109,30,14,BLB,'#333',-6,18)+O(158,122,62,'none',BLK,3)+rueda(329,122,75,20,14,K.ALU[1],'#333',0,18)+O(329,122,40,'none','#6b6f73',3),
cadena:l=>{const d=vuelta(112,122,78,356,122,48);return rueda(112,122,86,20,17,K.ALU[1],'#333',0,16,.3)+rueda(356,122,56,13,17,K.ALU[1],'#333',0,16,.3)+L(d,'#333',19)+L(d,BLB,14)+L(d,'#fff',3)+L(d,'#1d2b45',9,'stroke-dasharray=".1 15"')},
tira:l=>{const o=K.iso(130,64,46),x0=3.4;let b=K.tubo(o,0,0,0,x0,2,1,1);b+=K.caja(o,x0,.5,.42,3,1,.42,BL);for(let i=0;i<5;i++)b+=K.hoyo(o,'z',x0+.4+.55*i,1,.84,.15,'#1d2b45');return b+(l?K.flecha(420,190,372,163)+T(338,46,'inside the tube',19,C,'middle',600):'')},
varias:l=>{const q=[[0,0,4,.8],[0,.8,.8,2.4],[3.2,.8,.8,2.4],[0,3.2,4,.8]],o=K.iso(102,60,26),u=K.iso(340,56,26),e=[[0,-.35],[-.35,0],[.35,0],[0,.35]];return q.map(([x,y,a,c])=>K.poly([o(x,y,0),o(x+a,y,0),o(x+a,y+c,0),o(x,y+c,0)],'#3f7fe033',AZ,3)).join('')+K.flecha(200,112,238,112)+q.map(([x,y,a,c],i)=>K.caja(u,x+e[i][0],y+e[i][1],0,a,c,.8,[BL,K.ALU,ORO,BL][i])).join('')+lb(l,102,212,'one sketch',18)+lb(l,340,212,'separate parts',18)},
pieza:l=>{const o=K.iso(114,160,35);return K.motor(o,2,2.375,-3.6,-.0,1.18,['#5d8fd8','#3c6db8','#2f5da5'])+K.placa(o,K.contorno(),K.agujeros(),0,.25)},
tornillo:l=>R(130,40,58,160,K.ALU[1],'#333',3,2.5)+R(188,40,58,160,K.ALU[2],'#333',3,2.5)+perno(130,120,206)+R(246,86,44,68,BLB,'#333',4,2)+L('M246 108H290M246 132H290','#333',2)+R(290,92,12,56,BLK,'#333',3,2),
caja:l=>{const a=[[30,30],[190,30],[190,72],[222,72],[222,114],[190,114],[190,156],[222,156],[222,198],[30,198]],b=[[262,30],[230,30],[230,72],[262,72],[262,114],[230,114],[230,156],[262,156],[262,198],[422,198],[422,30]].map(([x,y])=>[x+20,y]);return K.poly(a,ORO[0],'#333',2.5)+K.poly(b,ORO[1],'#333',2.5)+L('M190 30V72H222V114H190V156H222V198',BLK,6)+L('M282 30H250V72H282V114H250V156H282V198',BLK,6)+lb(l,236,234,'tabs',19,C,'middle',600)},
imprime:l=>{const x=146,w=200,y=196;return R(40,y,376,14,'#3a3d40','#111',3,2)+`<path d="M${x+14} ${y}H${x+w-14}L${x+w} ${y-14}V54Q${x+w} 44 ${x+w-10} 44H${x+10}Q${x} 44 ${x} 54V${y-14}Z" fill="${BLB}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`+L(Array.from({length:12},(_,i)=>`M${x+3} ${56+11*i}H${x+w-3}`).join(''),'#5f8bcf',1.5)+`<path d="M246 70L270 96A34 34 0 1 1 222 96Z" fill="var(--bg)" stroke="${BLK}" stroke-width="4" stroke-linejoin="round"/>`+L(`M${x+14} ${y-1}L${x} ${y-14}M${x+w-14} ${y-1}L${x+w} ${y-14}`,BLK,6)+(l?T(246,30,'drop-shaped hole',18)+T(132,186,'beveled edge',18,C,'end')+T(228,234,'bed',18):'')},
bumper:l=>R(26,60,404,92,ROJO,'#7d150d',26,4)+L('M40 78Q228 66 416 78','#e8695e',5)+T(228,126,'2283',54,'#fff','middle',700)+R(60,152,336,26,ORO[1],'#333',3,2.5)+[110,228,346].map(x=>O(x,165,6,'#55595e')).join('')+(l?T(228,218,'2027 rules: January 9',20,'var(--red)','middle',600):'')};
const ORDEN=[['tubo','A tube with holes'],['aligera','Lighten a plate'],['flecha','A shaft'],['separa','A spacer'],['banda','A belt'],['engrane','Gears'],['cadena','A chain'],['tira','A nut strip'],['varias','Several bars at once'],['pieza','A bought part'],['tornillo','Screws'],['caja','A laser-cut box'],['imprime','A print-ready part'],['bumper','Bumpers']];
FIG.complequiero=['-8 -8 464 1146',()=>fondo(464,1146)+ORDEN.map(([d,n],i)=>{const x=i%2*228,y=(i>>1)*162;return R(x,y,220,154,'var(--bg)','var(--line)',10,2)+`<svg x="${x+10}" y="${y+6}" width="200" height="112" viewBox="-8 -8 464 260">${DIB[d](0)}</svg>`+T(x+110,y+142,n,17,C,'middle',600)}).join('')];

// --- pantallas de los pasos ---
Object.assign(ES,{"2 x 1 tube":"Tubo 2 x 1","Bearing":"Balero","new button":"botón nuevo","heavy":"pesado","lighter":"más ligero","favorite":"favorito","straight in":"directo","Click each one":"Un clic a cada una","last icon":"último ícono","Version first":"Primero una versión","Maintained":"Activo","its author changed it or replied in 2026":"su autor lo cambió o contestó en 2026","In use":"En uso","teams use it, no recent changes":"hay equipos que lo usan, sin cambios","Old":"Viejo","last word in 2022: test it first":"última noticia en 2022: pruébalo antes",
"your Part Studio":"tu Part Studio","other documents":"otros documentos","stays as it was":"se queda igual","new version":"versión nueva","your code":"tu código","your machine":"tu máquina"});
const VD='#2f9e57',
// ícono de una app en la orilla derecha: cuadro verde con cuatro cuadritos
app=(x,y,s=1)=>G(x,y,s,R(-15,-15,30,30,VD,'#1c6a39',7,2.5)+K.ic('app',0,0,1,'#fff')),
// ventana de Onshape con su orilla de íconos a la derecha
vent=(x,y,w,h,b='')=>R(x,y,w,h,'var(--bg)','#8b9095',8,3)+`<path d="M${x+w-40} ${y}H${x+w-8}Q${x+w} ${y} ${x+w} ${y+8}V${y+h-8}Q${x+w} ${y+h} ${x+w-8} ${y+h}H${x+w-40}Z" fill="#d7dadd" stroke="#8b9095" stroke-width="2"/>`+b,
gris=(x,y)=>R(x-11,y-11,22,22,'#a7adb2','none',5),
fila=(x,y,w,l,on=0,h=34)=>R(x,y,w,h,on?'#cfe0fb':'#fbfbfb',on?'#1f62c9':'#c4c9cd',5,2)+t(x+12,y+h/2+6.5,l,18,'#111','start'),
eje=(x,y,s)=>{const o=K.iso(x,y,s),h=ngon(6,.62,0,0,30);return extr(o,h,'x',0,3.6,BL)+K.hoyo(o,'x',3.6,0,0,.2)},
lupa=(x,y)=>O(x,y,8,'none','#333',3.5)+L(`M${x+6} ${y+6}l8 8`,'#333',4),
estre=(x,y,r,f='#f0c63c')=>`<path d="M${Array.from({length:10},(_,i)=>{const a=(-90+36*i)*D2,q=i%2?r*.45:r;return(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('L')}Z" fill="${f}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`,
rayo=(x,y,s=1)=>G(x,y,s,'<path d="M6-24L-14 4H-2L-6 24L14-6H2Z" fill="#f0c63c" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>');
WIKI.pasos('completipos',[
()=>vent(8,10,284,170,app(272,36)+gris(272,74)+gris(272,106)+gris(272,138))+K.frente(14,146,20)+R(100,16,146,158,'#eef0f1','#8b9095',5,2)+fila(107,28,132,'Kraken X60',1)+fila(107,72,132,'2 x 1 tube')+fila(107,116,132,'Bearing')+K.cursor(212,44,.9),
()=>R(8,12,284,58,'#d7dadd','#8b9095',8,2.5)+['sketch','extrude','hole'].map((n,i)=>R(18+54*i,19,46,44,'#fbfbfb','#8b9095',7,2)+K.ic(n,41+54*i,41,1.1,'#222')).join('')+R(228,19,52,44,'#1f62c9','#123f86',7,2.5)+hexa(254,41,14,'none','#fff')+T(290,138,'new button',18,'var(--blue)','end',600)+eje(74,98,25)+K.flecha(240,72,176,106)],'',1);
WIKI.pasos('compleinstala',[
()=>K.ventana(48,14,240,162,'App Store',R(66,66,204,92,'#fbfbfb','#c4c9cd',8,2)+app(98,112,1.4)+t(128,118,'FRCDesignApp',19,'#111','start')),
()=>K.boton(70,34,176,'Subscribe','',1,21,48)+K.flecha(158,88,158,118)+K.boton(70,124,176,'Get for Free','',1,21,48)+K.cursor(232,152),
()=>K.ventana(50,20,238,150,'2283')+`<g class="gira" style="animation-duration:3s">${L('M197 84A34 34 0 1 0 204 112',AZ,8)}<path d="M208 66V96H178Z" fill="${AZ}"/></g>`,
()=>vent(46,14,246,162,app(272,44)+gris(272,84)+gris(272,116)+gris(272,148))+K.frente(66,156,34)+ojo(272,44,25),
()=>R(60,26,216,138,'#fbfbfb','#8b9095',10,3)+app(92,58,1.1)+R(120,48,130,9,'#a7adb2','none',4)+R(120,64,96,9,'#c4c9cd','none',4)+R(80,86,170,8,'#c4c9cd','none',4)+R(162,110,96,40,'#1f62c9','#123f86',8,2.5)+L('M199 130l8 8l15-16','#fff',5)+K.cursor(238,136),
()=>vent(46,14,246,162,app(272,44)+gris(272,84)+gris(272,116))+R(150,20,98,150,'#fff','#8b9095',5,2)+t(199,102,'?',40,'#8b9095')+O(94,98,32,'#d9a05b','#8a5a24',3)+[[84,86],[104,92],[90,110],[108,110]].map(([x,y])=>O(x,y,4.5,'#5b3512')).join('')+L('M68 72L120 124M120 72L68 124','var(--red)',7)],undefined,1);
WIKI.pasos('completrae',[
()=>P.kraken(62,40,1.9),
()=>R(28,24,72,64,'#1f62c9','#123f86',10,3)+hexa(64,56,20,'none','#fff')+eje(116,78,30),
()=>K.ic('version',78,95,6,AZ)+K.ic('doc',240,95,4.4)+K.flecha(146,84,192,84),
()=>R(30,112,240,40,K.ALU[1],'#333',4,3)+[84,150,216].map((x,i)=>`<g class="${i==1?'baja':''}"><g transform="translate(${x} ${i==1?56:104})rotate(90)">${perno(0,0,54)}</g></g>`).join('')+L('M136 112v40M164 112v40','#6b6f73',2),
()=>R(82,18,154,154,'none','#8b9095',8,12)+[[200,54,46,'#3f7fe0'],[132,120,54,'#f0c63c'],[128,122,30,'#cf2e22']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r*.9}" fill="${c}" opacity=".6"/>`).join('')+O(152,102,10,'#fff','#111',4)+L('M152 86V118M136 102H168','#111',3)],'');
FIG.compleestado=['-8 -8 464 206',()=>fondo(464,206)+[['#2fbf5b','Maintained','its author changed it or replied in 2026'],['#f0c63c','In use','teams use it, no recent changes'],['#8b9095','Old','last word in 2022: test it first']].map(([c,a,b],i)=>P.luz(30,32+63*i,c,'',13)+T(64,28+63*i,a,20,C,'start',600)+T(64,51+63*i,b,17,C,'start')).join('')];
WIKI.pasos('compleinserta',[
()=>vent(46,14,246,162,app(272,44)+gris(272,84)+gris(272,116))+K.frente(66,122,24)+K.tubo(K.iso(196,66,15),0,0,0,4,2,1,0)+K.pestanas(50,138,196,[['ps','Part'],['asm','Assembly']],1,15)+ojo(272,44,25),
()=>R(48,16,236,42,'#fff','#1f62c9',8,3)+lupa(68,35)+t(92,44,'Kraken',21,'#111','start')+fila(48,72,236,'Kraken X60',1,46)+fila(48,124,236,'Kraken X44',0,46)+K.cursor(248,92),
()=>G(40,50,1.05,P.kraken(0,0,1)+[[34,8],[34,50],[88,8],[88,50],[60,8],[60,50]].map(([x,y])=>O(x,y,3.4,'#c7c7c7','#444',1)).join('')+L('M96 20H112M96 28H112M96 36H112','#cf2e22',3))+R(178,54,96,56,'#6a6e74','#333',6,2.5)+R(162,77,18,11,'#a7adb2','#333',2,2)+bien(272,46)+T(88,146,'heavy',20,C,'middle',600)+T(224,146,'lighter',20,'var(--grn)','middle',600),
()=>K.boton(48,18,96,'Insert','',1,20,42)+K.boton(48,70,184,'Insert and Fasten','',0,20,42)+K.cursor(130,42)+G(84,128,1,R(0,0,20,54,K.ALU[1],'#333',3,2.5)+P.kraken(-2,-2,1).replace('translate(-2 -2)','translate(24 -2)')),
()=>K.raton(76,108,1.2,'d')+estre(150,72,22)+rayo(150,134)+T(180,79,'favorite',19,C,'start',600)+T(180,141,'straight in',19,C,'start',600)],undefined,1);
WIKI.pasos('compleagrega',[
()=>K.ventana(48,14,240,162,'Origin Cube',K.cubo(130,108,1.3))+K.persona(234,112,AZ,'',1.5)+bien(262,82),
()=>R(46,40,246,60,'#3a3d40','#111',8,2.5)+K.ic('cubo',70,70,1.2,'#fff')+R(110,48,172,44,'#fbfbfb','#8b9095',7,2)+t(196,77,'Custom features',19,'#111')+K.cursor(228,84)+L('M46 122H292M46 144H220','var(--line)',8),
()=>K.menu(60,24,214,['Origin Cube','Part Lighten','Robot spacer'],0,22)+K.cursor(228,54)+T(166,176,'Click each one',19,C,'middle',600)],undefined,1);
WIKI.pasos('compleparte',[
()=>R(46,34,246,62,'#d7dadd','#8b9095',8,2.5)+['sketch','extrude','hole'].map((n,i)=>R(56+52*i,43,44,44,'#fbfbfb','#8b9095',7,2)+K.ic(n,78+52*i,65,1.1,'#222')).join('')+R(236,43,44,44,'#fbfbfb','#8b9095',7,2)+L('M258 53V77M246 65H270','#1f62c9',5)+ojo(258,65,33)+T(290,132,'last icon',19,C,'end',600),
()=>R(46,50,246,48,'#fff','#1f62c9',8,3)+lupa(68,71)+t(92,80,'cad.onshape.com/…',19,'#111','start')+K.tecla(92,116,'Ctrl')+K.tecla(178,116,'V'),
()=>K.lista(56,22,188,[['doc','Origin Cube'],['cubo','Origin Cube']],1,22)+K.cursor(226,80)+R(46,126,246,52,'#d7dadd','#8b9095',8,2.5)+['sketch','extrude','hole'].map((n,i)=>K.ic(n,74+48*i,152,1.1,'#222')).join('')+R(236,130,44,44,'#1f62c9','#123f86',7,2.5)+K.ic('cubo',258,152,1.2,'#fff')],undefined,1);
WIKI.pasos('compleactualiza',[
()=>L('M20 120H280','#8b9095',7)+O(80,120,13,'#8b9095')+O(196,120,20,AZ,'#123f86',3)+L('M196 108V132M184 120H208','#fff',5)+T(150,56,'Version first',22,C,'middle',600),
()=>K.menu(14,22,250,['Edit','Rename','Update linked document…','Delete'],2,19)+K.cursor(216,112),
()=>R(8,14,284,54,'#d7dadd','#8b9095',8,2.5)+['sketch','extrude'].map((n,i)=>K.ic(n,40+48*i,41,1.1,'#222')).join('')+R(118,19,44,44,'#1f62c9','#123f86',7,2.5)+K.ic('cubo',140,41,1.2,'#fff')+K.menu(150,74,120,['Update…','Remove'],1,20)+K.cursor(238,128)],'',1);
const hoja=(x,y,l,c='#1f62c9',ic='ps')=>K.docu(x,y,'',ic,c,84,72)+T(x+42,y+96,l,17);
WIKI.pasos('complesi',[
()=>R(16,46,130,108,'none',AZ,10,4)+eje(50,82,17)+T(81,178,'your Part Studio',17,'var(--blue)','middle',600)+[0,1].map(i=>K.docu(178+22*i,58+22*i,'','doc','#8b9095',82,66)).join('')+T(290,178,'other documents',16.5,C,'end'),
()=>K.docu(26,56,'','ps','#1f62c9',88,78)+L('M130 95H200','var(--mut)',5,'stroke-dasharray="6 11"')+L('M150 76L186 114M186 76L150 114','var(--red)',7)+K.persona(244,92,'#8b9095','?',1.9),
()=>L('M20 136H280','#8b9095',6)+[60,150,240].map((x,i)=>O(x,136,i==2?17:12,i==2?AZ:'#8b9095','#fff',3)).join('')+T(228,176,'new version',18,'var(--blue)','middle',600)+eje(60,50,18)+L('M60 92V118',AZ,4,'stroke-dasharray="1 8"')+T(150,76,'stays as it was',18,C,'start',600)],'si',1);
WIKI.pasos('compleno',[
()=>R(80,38,150,120,'#fbfbfb','#8b9095',10,3)+R(100,56,46,46,'#8b9095','none',10)+t(123,90,'?',32)+R(158,62,54,9,'#c4c9cd','none',4)+R(158,80,40,9,'#c4c9cd','none',4)+R(100,116,112,28,'#1f62c9','#123f86',7,2)+ojo(123,79,34),
()=>R(60,24,190,146,'#fbfbfb','#8b9095',10,3)+[48,68,88].map((y,i)=>R(80,y,150-26*i,9,'#c4c9cd','none',4)).join('')+R(140,116,90,38,'#1f62c9','#123f86',8,2.5)+L('M174 135l8 8l15-16','#fff',5)+K.cursor(208,140)+G(96,136,.9,O(0,0,16,'none','#111',5)+L('M12 12L24 24','#111',7)),
()=>R(60,40,184,128,'#fbfbfb','#8b9095',8,3)+R(60,40,184,32,ROJO,'#7d150d',8,2)+[0,1,2,3,4,5,6,7].map(i=>R(74+42*(i%4),84+40*(i>>2),32,28,i==5?'#f0c63c':'#e4e7ea','#a7adb2',4,1.5)).join('')+L('M138 133A8 8 0 1 0 140 139','#111',3)+'<path d="M141 126v9h-9z" fill="#111"/>'+t(152,63,'2283',19)],'no');
const viejo=(x,y,w,h,b)=>R(x,y,w,h,'#d9d6cf','#8f8a7e',8,3)+b;
WIKI.pasos('completodavia',[
()=>viejo(66,46,176,120,[0,1,2,3,4,5].map(i=>R(82+50*(i%3),62+48*(i>2),42,38,'#bdb8ac','#8f8a7e',4,2)).join(''))+t(154,34,'Deprecated',22,'var(--red)'),
()=>P.camara(56,60,1.7)+K.flecha(140,97,168,97)+R(176,50,104,92,'#fbfbfb','#8b9095',6,3)+`<path d="M180 138V120L206 88L230 114L248 98L276 128V138Z" fill="#a7adb2"/>`+O(252,72,10,'#f0c63c'),
()=>R(52,34,206,128,'var(--bg)','#8b9095',10,3)+R(52,34,206,34,'#3a3d40','#111',10,2)+R(208,40,38,24,'#f26d23','#8a3a0c',6,2)+t(227,58,'β',18)+rueda(122,116,34,16,9,K.ALU[1])+rueda(180,116,29,14,9,K.ALU[1],'#333',13),
()=>R(56,42,196,118,'#1d1d1f','#8b9095',12,3)+'<path d="M134 76V126L178 101Z" fill="#fff"/>'+t(222,146,'2022',22,'#f0c63c')],'no');
WIKI.pasos('complecam',[
()=>R(10,130,280,34,ORO[1],'#333',3,2.5)+R(36,112,190,20,K.ALU[1],'#333',2,2.5)+R(112,18,52,58,'#3a3d40','#111',6,3)+R(126,76,24,14,'#a7adb2','#333',2,2)+R(133,90,10,34,'#d7dadd','#333',1,2)+R(130,112,16,12,'var(--bg)','none',0)+R(133,90,10,34,'#d7dadd','#333',1,2)+R(196,24,88,62,'#fbfbfb','#8b9095',6,2.5)+t(240,50,'config',19,'#111')+t(240,72,'2283',17,'#1f62c9')+T(150,184,'your machine',18,C,'middle',600),
()=>R(26,46,150,96,'#fbfbfb','#8b9095',10,3)+R(26,46,150,30,'#1f62c9','#123f86',10,2)+t(101,67,'FIRST',17)+t(101,112,'••••-••••',23,'#111')+K.flecha(184,94,212,94)+rueda(250,94,34,14,8,BLB,'#333',0,12)+T(101,172,'your code',18,C,'middle',600)],'',1);
// buscador: botones con su dibujo; el dibujo grande y la respuesta salen del renglón de la tabla. Sin JavaScript quedan la imagen y la tabla
vista('complemento',tb=>{const fig=tb.previousElementSibling,filas=cells(tb),svg=(k,l)=>`<svg viewBox="-8 -8 464 260" aria-hidden="true">${l?fondo(464,260):''}${DIB[ORDEN[k][0]](l)}</svg>`,
d=el('busco',`<div class="cuales" role="group" aria-label="${tr('What do you want to make?')}">${filas.map((f,i)=>`<button type="button" aria-pressed="${!i}">${svg(i,0)}<span>${f[0].textContent}</span></button>`).join('')}</div><div class="carta"><div></div><div class="ficha" role="status"></div></div>`),bs=[...d.querySelectorAll('.cuales button')],[dib,fi]=d.querySelector('.carta').children,
pon=(i,ve)=>{const f=filas[i];bs.forEach((b,k)=>b.setAttribute('aria-pressed',k==i));dib.innerHTML=svg(i,1);fi.innerHTML=`<h3>${f[1].innerHTML}</h3><p>${f[2].innerHTML}</p><p class="mut">${f[3].innerHTML}</p>`;if(ve)d.querySelector('.carta').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
bs.forEach((b,i)=>b.onclick=()=>pon(i,1));fig?.matches('figure')?fig.replaceWith(d):tb.before(d);pon(0);
const e=document.createElement('details'),w=document.createElement('div');e.innerHTML=`<summary>${EN?'See them all in a table':'Verlos todos en una tabla'}</summary>`;w.className='scroll tabla';tb.replaceWith(e);w.append(tb);e.append(w)});
WIKI.pinta();
}
