// Dibujos de la guía "Tu primer ensamble". La placa, el tubo y el motor salen de onshape.js; las medidas van en pulgadas.
{const {R,T,L,F,C,P,FIG,ES,tr,fondo,CAD:K}=WIKI,{G,O,t,fl,cab,ROJO,AZ,GRIS}=P;
Object.assign(ES,{"Apart":"Separado","Together":"Junto","Tube fixed":"Tubo fijo","origin":"origen","Drag":"Arrastra","hole":"agujero","edge":"orilla","face":"cara","Z axis: where it points":"Eje Z: hacia dónde apunta","Z":"Z","Wrong side":"Lado equivocado","Turned":"Girada","Straight":"Derecha","stop":"tope","It can turn":"Aquí gira","Not here":"Aquí no","Overlap":"Se enciman","From end to end":"De tope a tope","Cut to look inside":"Corte para ver adentro","one group":"un grupo","deleted":"borrada","Nothing is fixed":"Nada está fijo","It drags everything":"Arrastra todo","Old part":"Pieza vieja","New part":"Pieza nueva","part, from another document":"de otro documento","blue: selected":"azul: escogidas"});
// o movido dx, dy, dz pulgadas
const S=(o,dx=0,dy=0,dz=0)=>(x,y,z)=>o(x+dx,y+dy,z+dz),
tornillo=(o,x,y,z,k='#2b2b2b')=>K.hoyo(o,'y',x,y,z,.19,k,'#111',1.5)+K.hoyo(o,'y',x,y,z,.08,'#8b9095','none'),
X0=1.25,
tubo=(o,k,l=6)=>K.tubo(o,0,0,0,l,2,1,1,k),
placa=(o,k,b=0)=>{const q=S(o,X0);return K.placa(q,K.contorno(),K.agujeros(),2,.25,k)+(b?K.base.map(([x,z],i)=>tornillo(q,x,2.25,z,b==2&&i==0?AZ:b==3&&i?'none':'#2b2b2b')).join(''):'')+(b==1||b==4?K.tornillos().map(([x,z])=>tornillo(q,x,2.25,z)).join(''):'')},
motor=(o,k)=>K.motor(S(o,X0),2,2.375,-1.2,2,1.18,k),
// las tres piezas juntas
junto=(o,b=1,kt,kp,km)=>tubo(o,kt)+motor(o,km)+placa(o,kp,b),
raya=(o,...p)=>L('M'+p.map(q=>o(...q).map(v=>v.toFixed(1)).join(' ')).join('L'),AZ,3,'stroke-dasharray="6 7"'),
aro=(x,y,r=15,c='var(--red)')=>O(x,y,r,'none',c,4),
palo=(x,y,s=1)=>G(x,y,s,R(0,0,34,34,'#2f9e55','#1c6b38',7,2.5)+L('M8 18L15 25L27 10','#fff',5)),
// marca de tres ejes, chica
eje=(o,x,y,z,s=.5,w=4)=>{const c=o(x,y,z),a=(p,k)=>L(`M${c.join(' ')}L${p.join(' ')}`,k,w);return a(o(x+s,y,z),'#cf2e22')+a(o(x,y,z+s),'#39a35c')+a(o(x,y+s*1.25,z),'#3f7fe0')+O(...c,w*1.1,'#fff','#111',2)},
mov=(n,f)=>`<style>@keyframes ${n}{${f}}</style>`,
an=(n,b,s=5,e='ease-in-out')=>`<g style="animation:${n} ${s}s ${e} infinite">${b}</g>`,
curva=(x,y,r,a,b,c=AZ)=>{const D=Math.PI/180,p=q=>[x+r*Math.cos(q*D),y+r*Math.sin(q*D)],s=b>a?1:-1,e=b-s*Math.min(26,900/r),A=p(a),B=p(e);return fl(`M${A.map(v=>v.toFixed(1)).join(' ')}A${r} ${r} 0 ${Math.abs(e-a)>180?1:0} ${s>0?1:0} ${B.map(v=>v.toFixed(1)).join(' ')}`,...p(e+s*2).map(v=>+v.toFixed(1)),e+s*(90+8),c)},
doble=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),u=12*Math.cos(a),v=12*Math.sin(a);return fl(`M${(x1+x2)/2} ${(y1+y2)/2}L${x2-u} ${y2-v}`,x2-u,y2-v,a*57.2958,AZ)+fl(`M${(x1+x2)/2} ${(y1+y2)/2}L${x1+u} ${y1+v}`,x1+u,y1+v,a*57.2958+180,AZ)};
// 1. la idea
FIG.ensambleidea=['-8 -8 464 246',()=>{const a=K.iso(104,108,20),b=K.iso(322,112,22),m=S(a,0,0,1.5),p=S(a,0,2.6,0);return fondo(464,246)+T(8,18,'Apart',19,C,'start',600)+T(250,18,'Together',19,C,'start',600)+
tubo(a)+motor(m)+raya(a,[X0+.5,2,.5],[X0+.5,4.6,.5])+raya(a,[X0+3.5,2,.5],[X0+3.5,4.6,.5])+placa(p)+T(178,222,'Tube',19,C,'middle',600)+T(60,72,'Motor',19,C,'middle',600)+T(34,222,'Plate',19,C,'middle',600)+K.flecha(216,122,252,122)+junto(b)}];
// 2. pasos
const dial=(x,y,w,h,tab,b)=>R(x+3,y+4,w,h,'#0003','none',8)+R(x,y,w,h,'#fbfbfb','#8b9095',8,2)+t(x+12,y+26,'Insert',19,'#111','start')+palo(x+w-40,y+6,.9)+R(x+8,y+42,w-16,28,'#1f62c9','none',5)+t(x+w/2,y+62,tab,17)+b,
mini=(x,y,s=12)=>K.frente(x,y,s);
WIKI.pasos('ensamblepasos',[
()=>K.menu(56,16,206,['…','Create Assembly','…'],1,22)+R(0,152,300,38,'#d7dadd','none',0)+R(16,154,38,34,'#fff',AZ,6,3)+L('M35 161V181M25 171H45','#111',4)+R(64,154,112,34,'#fff','#8b9095',5,2)+t(120,177,'Part Studio',17,'#111')+K.cursor(38,170,.9),
()=>dial(48,12,160,166,'Other documents',K.tubo(K.iso(112,104,13),0,0,0,3,2,1,0)+t(128,168,'Tube',20,'#111'))+(o=>K.tubo(o,0,0,0,3.4,2,1,0)+eje(o,0,2,0,1.3,4)+O(...o(0,2,0),5,'#111'))(K.iso(246,84,13))+T(292,168,'origin',19,AZ,'end',600)+K.cursor(190,32,.9),
()=>dial(48,12,160,166,'Current document',mini(62,166,16)+K.motor(K.iso(172,128,11),0,0,-1.3,1.3)+t(166,170,'Motor',18,'#111'))+G(232,34,1.2,K.ic('version',0,0,1.3))+T(258,42,'v1',26,C,'start',600)+K.motor(K.iso(256,92,11),0,0,-2.4,.2)+K.placa(K.iso(226,152,12),K.contorno(),K.agujeros(),0,.25),
()=>tubo(K.iso(88,72,24))+K.menu(150,18,120,['…','Fix ','…'],1,22)+K.raton(262,152,.75,'d')+K.cursor(128,82),
()=>{const o=K.iso(98,48,22),p=S(o,0,2.4,0),a=o(X0+.5,2,.5),b=p(X0+.5,2.25,.5);return tubo(o)+placa(p)+raya(o,[X0+.5,2,.5],[X0+.5,4.65,.5])+aro(...a,13)+aro(...b,13)+K.tecla(240,12,'M')+K.tecla(240,132,'A')+curva(262,112,20,200,340)},
()=>{const o=K.iso(104,106,20),m=S(o,0,-2.7,-.2),a=S(o,X0)(2,2.25,2.375),b=S(m,X0)(2,2,2.375);return motor(m)+tubo(o)+placa(o,undefined,2)+aro(...a,17)+raya(o,[X0+2,2.25,2.375],[X0+2,-.7,2.175])+aro(...b,13)+curva(262,106,20,200,340)+t(262,140,'30°',22,C)+K.tecla(14,140,'M')},
()=>{const o=K.iso(136,76,24);return junto(o,3)+tornillo(S(o,X0),.5,2.25,.5,AZ)+aro(...S(o,X0)(.5,2.25,.5),15)+K.cursor(...S(o,X0)(.62,2.25,.3),.9)+R(10,148,112,34,'#fbfbfb','#8b9095',6,2)+t(66,171,'Auto-size',19,'#111')},
()=>{const o=K.iso(136,76,24),q=S(o,X0);return junto(o,3)+K.base.map(([x,z],i)=>tornillo(q,x,2.25,z,i?'#2f9e55':AZ)).join('')+R(10,148,112,34,'#1f62c9','#123f86',6,2)+t(66,171,'Replicate',19)+curva(...q(1,2.25,1.15),17,200,330)},
()=>{const o=K.iso(118,82,23);return mov('ensjala','0%,55%,100%{transform:none}70%,85%{transform:translate(5px,3px)}')+junto(o)+an('ensjala',K.cursor(...S(o,X0)(3.4,2.25,1),1),3)+doble(232,44,284,74)+P.bien(262,150)}
],'n',1);
// 3. mates: uno por tarjeta, casi sin letras porque en el celular salen chicos
const engrane=(n,r,f,g=0)=>{const m=2*r/n,A=2*Math.PI/n;let d='';for(let i=0;i<n;i++)for(const[k,q]of[[-.28,r-1.2*m],[-.13,r+m],[.13,r+m],[.28,r-1.2*m]]){const a=(i+k)*A+g*Math.PI/180;d+=(d?'L':'M')+(q*Math.cos(a)).toFixed(1)+' '+(q*Math.sin(a)).toFixed(1)}return`<path d="${d}Z" fill="${f}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`+O(0,0,r*.24,'#fbfbfb','#333',2.5)+O(0,-r*.55,r*.09+1,'#333')},
viga=(x,y,w,h,k='#c3c8cd')=>R(x,y,w,h,k,'#333',3,2.5)+Array.from({length:Math.floor((w>h?w:h)/22)},(_,i)=>w>h?O(x+11+22*i,y+h/2,3.5,'#4b4f53'):O(x+w/2,y+11+22*i,3.5,'#4b4f53')).join('');
WIKI.pasos('ensamblemates',[
()=>{const o=K.iso(112,86,25);return junto(o)},
()=>mov('ensgira','0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-62deg)}')+viga(20,140,170,30)+R(58,96,44,52,'#a2a8ae','#333',4,2.5)+G(80,112,1,an('ensgira',`<g transform="rotate(-20)">${viga(-16,-15,186,30,'#a5c4f3')}</g>`)+O(0,0,12,'#333','#8b9095',4))+curva(80,112,196,2,-29),
()=>mov('enssube','0%,100%{transform:translateY(0)}50%{transform:translateY(-62px)}')+viga(70,10,26,168)+viga(190,10,26,168)+R(70,164,146,20,'#a2a8ae','#333',3,2.5)+an('enssube',R(60,92,166,46,'#a5c4f3','#333',5,2.5)+[74,204].map(x=>O(x+4,115,9,'#333','#8b9095',3)).join(''))+doble(262,150,262,34),
()=>{const o=K.iso(178,56,24);return mov('enscil','0%,100%{transform:none}50%{transform:translate(-62px,36px)}')+K.motor(o,0,0,-1.6,5.6,.42,K.ALU)+an('enscil',K.motor(o,0,0,.4,2,.95,K.AZUL)+K.hoyo(o,'y',0,2,0,.42,'#5a5f65'))+doble(...o(2.2,.6,0),...o(2.2,5,0))+curva(...o(0,1.2,0),50,-120,-10)},
()=>{const o=K.iso(150,34,25);return mov('ensplano','0%,100%{transform:none}30%{transform:translate(44px,25px)}65%{transform:translate(6px,46px)}')+K.caja(o,-.4,-.4,-.3,5.2,5.2,.3)+an('ensplano',K.caja(o,.7,1.1,0,1.7,1.4,.9,K.AZUL),7)+doble(...o(2.7,.6,0),...o(4.7,.6,0))+doble(...o(1.2,2.9,0),...o(1.2,4.8,0))},
()=>mov('ensbola','0%,100%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}')+R(120,140,60,50,'#a2a8ae','#333',4,2.5)+`<path d="M104 146V118A46 46 0 0 1 128 78M196 146V118A46 46 0 0 0 172 78" fill="none" stroke="#333" stroke-width="16"/><path d="M104 146V118A46 46 0 0 1 128 78M196 146V118A46 46 0 0 0 172 78M104 146H196" fill="none" stroke="#c3c8cd" stroke-width="11"/>`+G(150,116,1,an('ensbola',`<g transform="rotate(14)">${R(-12,-108,24,90,'#a5c4f3','#333',4,2.5)}</g>`)+O(0,0,34,'#a5c4f3','#333',2.5)+O(-10,-12,8,'#e9f1fd'))+curva(150,116,96,-128,-158)+curva(150,116,96,-52,-22),
()=>mov('ensA','to{transform:rotate(360deg)}')+mov('ensB','to{transform:rotate(-360deg)}')+G(66,98,1,an('ensA',engrane(12,36,'#a5c4f3'),4,'linear'))+G(174,98,1,an('ensB',engrane(24,72,'#c3c8cd',7.5),8,'linear'))+curva(66,98,54,-150,-70)+T(66,182,'2 ×',26,C,'middle',600)+T(276,182,'1 ×',26,C,'end',600),
()=>mov('ensP','0%,100%{transform:rotate(-50deg)}50%{transform:rotate(50deg)}')+mov('ensR','0%,100%{transform:translateX(-38px)}50%{transform:translateX(38px)}')+G(150,72,1,an('ensP',engrane(16,44,'#a5c4f3',90)))+an('ensR',`<path d="M34 164V${(116+6.5).toFixed(1)}${Array.from({length:13},(_,i)=>{const x=150+(i-6)*17.28+8.64;return`L${(x-5.6).toFixed(1)} 122.5L${(x-2.4).toFixed(1)} 110.5L${(x+2.4).toFixed(1)} 110.5L${(x+5.6).toFixed(1)} 122.5`}).join('')}L272 122.5V164Z" fill="#c3c8cd" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>`)+doble(96,178,204,178)+curva(150,72,62,-140,-50)
],'',0);
// 4. topes
const topes=[()=>{const D=Math.PI/180,p=(a,r)=>[104+r*Math.cos(a*D),100+r*Math.sin(a*D)],A=p(140,76),B=p(40,76);return mov('enstorre','0%,100%{transform:rotate(-125deg)}50%{transform:rotate(125deg)}')+`<path d="M104 100L${A.join(' ')}A76 76 0 1 1 ${B.join(' ')}Z" fill="#39a35c33"/><path d="M104 100L${B.join(' ')}A76 76 0 0 1 ${A.join(' ')}Z" fill="#cf2e2233"/>`+L(`M${p(140,50).join(' ')}L${p(140,84).join(' ')}M${p(40,50).join(' ')}L${p(40,84).join(' ')}`,'var(--red)',7)+O(104,100,42,'#c3c8cd','#333',2.5)+G(104,100,1,an('enstorre',R(-13,-66,26,70,'#a5c4f3','#333',4,2.5)+O(0,0,20,'#a5c4f3','#333',2.5),7))+T(196,64,'It can turn',19,'var(--grn)','start',600)+T(196,164,'Not here',19,'var(--red)','start',600)},
()=>mov('enstope','0%,100%{transform:none}50%{transform:translateY(-70px)}')+viga(60,8,24,174)+viga(166,8,24,174)+an('enstope',R(50,106,150,44,'#a5c4f3','#333',5,2.5))+L('M44 28H206M44 158H206','var(--red)',7)+T(218,35,'stop',21,'var(--red)','start',600)+T(218,165,'stop',21,'var(--red)','start',600)+doble(238,142,238,48)];
WIKI.pasos('ensambletopes',topes,'',1);
// 5. mate connector
FIG.ensamblepunto=['-8 -8 464 332',()=>{const o=K.iso(56,132,46),y=.25,m=(x,z)=>eje(o,x,y,z,.42,4);return fondo(464,332)+K.placa(o,K.contorno(),K.agujeros(),0,y)+[[2,2.375],[0,0],[4,0],[2,0],[.5,.5],[3.5,.5]].map(q=>m(...q)).join('')+
(([a,b])=>L(`M${a+14} ${b-8}L254 74`,'var(--mut)',2.5,'stroke-dasharray="5 6"'))(o(2,y,2.375))+O(338,96,86,'var(--bg)',AZ,4)+(q=>`<path d="M${[[-1.1,1.1],[1.1,1.1],[1.1,-1.1],[-1.1,-1.1]].map(([a,b])=>q(a,0,b).map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="#3f7fe02e" stroke="${AZ}" stroke-width="2"/>`+K.flecha(...q(0,0,0),...q(1.5,0,0),'#cf2e22')+K.flecha(...q(0,0,0),...q(0,0,1.5),'#39a35c')+K.flecha(...q(0,0,0),...q(0,1.9,0),'#3f7fe0')+O(...q(0,0,0),7,'#fff','#111',3)+T(q(0,2.1,0)[0]+2,q(0,2.1,0)[1]-12,'Z',22,'var(--blue)','middle',600)+T(q(1.7,0,0)[0]-2,q(1.7,0,0)[1]-12,'X',22,'var(--red)','middle',600)+T(q(0,0,1.8)[0]+10,q(0,0,1.8)[1]+8,'Y',22,'var(--grn)','middle',600))(K.iso(340,98,36))+T(338,206,'Z axis: where it points',18,'var(--blue)','middle',600)+
K.tecla(262,250,'Ctrl')+t(352,280,'+',26,'currentColor')+K.tecla(368,250,'M')}];
WIKI.pasos('ensamblevoltea',[
()=>{const a=K.iso(52,84,13.5),b=K.iso(202,84,13.5);return tubo(a)+placa(a)+K.motor(S(a,X0),2,2.375,2.25,5)+tubo(b)+motor(b)+placa(b)+K.tecla(128,8,'A')+K.flecha(126,74,166,74)+P.mal(26,166)+P.bien(276,166)},
()=>G(66,100,1,`<g transform="rotate(90)">${K.frente(-56,48,28)}</g>`)+K.flecha(136,96,170,96)+K.frente(180,150,28)+P.mal(26,166)+P.bien(276,170)],'',1);
// 6. grupos
const linea=(x1,y1,x2,y2,c=AZ)=>L(`M${x1} ${y1}L${x2} ${y2}`,c,4)+O(x1,y1,6,'#fff',c,3.5)+O(x2,y2,6,'#fff',c,3.5);
WIKI.pasos('ensamblesi',[
()=>R(44,14,232,164,'#3f7fe01c',AZ,14,3.5).replace('/>',' stroke-dasharray="10 8"/>')+junto(K.iso(130,88,21)),
()=>R(120,10,172,130,'#3f7fe01c',AZ,14,3.5).replace('/>',' stroke-dasharray="10 8"/>')+junto(K.iso(186,66,16))+K.cubo(48,146,.85)+linea(58,132,122,112)
],'si');
WIKI.pasos('ensambleno',[
()=>{const o=K.iso(126,86,22),q=S(o,X0);return junto(o)+K.base.map(([x,z])=>linea(...q(x,2.25,z),q(x,2.25,z)[0]-14,q(x,2.25,z)[1]+30,'#cf2e22')).join('')+K.tornillos().map(([x,z],i)=>linea(...q(x,2.25,z),q(x,2.25,z)[0]+(i<3?-26:30),q(x,2.25,z)[1]-14,'#cf2e22')).join('')},
()=>{const o=K.iso(186,60,17),q=K.contorno().map(([a,b])=>[36+a*22,150-b*22].map(v=>v.toFixed(1)).join(' ')).join('L');return`<path d="M${q}Z" fill="none" stroke="${GRIS}" stroke-width="4" stroke-dasharray="8 8"/>`+L('M56 82L104 134M104 82L56 134','var(--red)',9)+junto(o)+linea(130,124,168,104,'#cf2e22')}
],'no');
// 7. choques
const choca=(b=1)=>{const a=K.iso(96,52,24);return tubo(a,undefined,6)+K.caja(a,2.6,-.9,.2,1.2,4.6,.6,K.AZUL)+(b?K.caja(a,2.6,0,1,1.2,2,0,['#cf2e22','#cf2e22','#cf2e22'],2):'')};
WIKI.pasos('ensamblechoque',[
()=>K.menu(40,44,236,['Interference detection'],0,20)+R(0,150,300,40,'#d7dadd','none')+R(252,152,40,36,'#fff',AZ,6,3)+G(272,170,1,L('M-11 7A12 12 0 1 1 11 7M0 4L6-7','#111',3))+K.cursor(274,168,.9)+K.flecha(262,142,240,94),
()=>junto(K.iso(136,78,22),1,K.AZUL,K.AZUL)+T(10,178,'blue: selected',19,AZ,'start',600),
()=>{const o=K.iso(92,58,24);return tubo(o)+`<g opacity=".92">${K.caja(o,2.4,.5,.4,1.3,3.4,1.3,K.AZUL)}</g>`+K.caja(o,2.4,.5,.4,1.3,1.5,.6,['#f0584c','#cf2e22','#a51f15'])+T(292,34,'Overlap',24,'var(--red)','end',600)},
()=>[-6,-34].map(g=>`<g transform="translate(70 128)rotate(${g})" opacity=".35">${viga(-14,-13,190,26,'#a5c4f3')}</g>`).join('')+`<g transform="translate(70 128)rotate(-62)">${viga(-14,-13,140,26,'#a5c4f3')}</g>`+viga(16,146,130,28)+O(70,128,12,'#333','#8b9095',4)+curva(70,128,196,-3,-32)+T(292,180,'From end to end',19,C,'end',600),
()=>{const x=36,y=66;return R(x,y,228,16,'#c3c8cd','#333',2,2.5)+R(x,y+66,228,16,'#c3c8cd','#333',2,2.5)+L(Array.from({length:14},(_,i)=>`M${x+6+16*i} ${y+15}l10-14M${x+6+16*i} ${y+81}l10-14`).join(''),'#6f757b',2)+R(x+30,y-16,170,16,'#a5c4f3','#333',2,2.5)+R(x+104,y-16,18,54,'#e6e9ec','#333',2,2.5)+`<path d="M${x+92} ${y-16}V${y-30}Q${x+113} ${y-40} ${x+134} ${y-30}V${y-16}Z" fill="#2b2b2b" stroke="#8b9095" stroke-width="2.5"/>`+R(x+94,y+17,38,16,'#8b9095','#333',2,2.5)+K.tecla(184,2,'Shift',.8)+K.tecla(258,2,'X',.8)+T(150,178,'Cut to look inside',19,C,'middle',600)}
],'n',1);
// 8. errores
WIKI.pasos('ensambleroto',[
()=>K.lista(42,16,216,[['mate','Fastened 1'],['mate','Fastened 2'],['mate','Revolute 1']],-1,26)+R(46,70,208,48,'#cf2e2233','#cf2e22',6,4)+T(278,103,'!',34,'var(--red)','middle',600),
()=>{const a=K.iso(62,112,17),b=K.iso(126,64,17),c=K.iso(222,64,17);return tubo(a,undefined,5)+K.placa(b,K.contorno(),K.agujeros(),0,.25)+K.motor(c,0,0,-1.6,1.4)},
()=>mov('ensrob','0%,30%,100%{transform:none}55%,80%{transform:translate(20px,-10px)}')+`<g opacity=".3">${junto(K.iso(94,96,20))}</g>`+an('ensrob',junto(K.iso(118,84,20))+K.cursor(214,120,1.2),4),
()=>K.docu(14,42,'v3','version',AZ,110,96,30)+K.flecha(134,90,176,90,GRIS)+K.docu(182,42,'v2','asm','#cf2e22',106,96,30)+R(142,74,24,32,'var(--bg)')+T(154,100,'?',30,'var(--red)','middle',600)
],'');
WIKI.pinta();
}
