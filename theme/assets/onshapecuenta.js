// Dibujos de Onshape: cuenta y pantalla. Usan la placa, los botones y el mouse de onshape.js.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo,CAD:K}=WIKI,{G,O,t,fl,cab,ROJO,AZ,GRIS}=P,VE='#1b7a3c',MO='#7a4fc0';
Object.assign(ES,{"Today":"Hoy","Yesterday":"Ayer","First try":"Primer intento","For you":"Para ti","For mentors":"Para mentores","Owns the team’s classroom":"Dueña del salón del equipo","Everything is PUBLIC":"Todo es PÚBLICO","Free, private documents":"Gratis, documentos privados","Free, private, plus simulation":"Gratis, privados y simulación","Cannot edit the team’s":"No puede editar lo privado","private documents":"del equipo","Do not pick this one":"No escojas esta",
"Your school":"Tu escuela","School":"Escuela","Your email":"Tu correo","Your mentor":"Tu mentor","Team classroom":"Salón del equipo","Units":"Unidades","Team email":"Correo del equipo","Classroom name":"Nombre del salón","Student email":"Correo alumno","Owner":"Dueño","classroom":"el salón","Motor plate":"Placa de motor",
"Draw":"Dibuja","Part":"Pieza","View":"Vista","In the assembly":"En el ensamble","Every shortcut":"Todos los atajos","The full list":"Ver todos","Line":"Línea","Rectangle":"Rectángulo","Circle":"Círculo","Dimension":"Medida","Construction":"Construcción","New sketch":"Boceto","Make it 3D":"Dar grosor","New name":"Nombre","See all of it":"Ver todo","Straight on":"De frente","Bring a part":"Traer pieza","Join parts":"Unir piezas",
"View only":"Solo ver","Is it centered?":"¿Está centrado?","Graphics acceleration":"Aceleración gráfica","On":"Prendida","It signs you out. Sign in again.":"Te saca de tu cuenta. Vuelve a entrar.","holds a motor":"lleva un motor","paper plan":"plano en papel"});
const o0=K.iso,mini=(x,y,s,e=.25,ag=K.agujeros())=>K.placa(K.iso(x,y,s),K.contorno(),ag,0,e), // placa en isométrico; (x, y) es su esquina de abajo a la izquierda
num=(x,y,n)=>O(x,y,16,'var(--red)','#fff',2.5)+t(x,y+6.5,n,19,'#fff'),
lap=(x,y,s,b='')=>G(x,y,s,R(0,0,126,80,'#fbfbfb','#55595e',7,5)+b+'<path d="M-14 86H140L148 98H-22Z" fill="#8b9095" stroke="#55595e" stroke-width="2" stroke-linejoin="round"/>'),
cel=(x,y,s,b='')=>G(x,y,s,R(0,0,84,150,'#fbfbfb','#2b2d30',13,6)+R(30,6,24,5,'#2b2d30','none',2)+b),
candado=(x,y,s,ab=0)=>G(x,y,s,L(ab?'M-9-4V-15Q-9-26 2-26T13-15':'M-9-4V-13Q-9-23 0-23T9-13V-4',ab?'var(--red)':'var(--grn)',5)+R(-15,-6,30,24,ab?'#b3261e':VE,'#fff',5,2)+O(0,4,3.5,'#fff')+L('M0 5V11','#fff',3)),
sobre=(x,y,s=1)=>G(x,y,s,R(-48,-32,96,64,'#fbfbfb','#55595e',6,3.5)+L('M-46-28L0 8L46-28','#55595e',3.5)),
dedo=(x,y)=>O(x,y,15,'#3f7fe055',AZ,3)+O(x,y,5,AZ),
globo=(x,y,w,h,b)=>`<path d="M${x+10} ${y}H${x+w-10}Q${x+w} ${y} ${x+w} ${y+10}V${y+h-10}Q${x+w} ${y+h} ${x+w-10} ${y+h}H${x+40}L${x+22} ${y+h+18}V${y+h}H${x+10}Q${x} ${y+h} ${x} ${y+h-10}V${y+10}Q${x} ${y} ${x+10} ${y}Z" fill="#fbfbfb" stroke="${AZ}" stroke-width="3" stroke-linejoin="round"/>`+b,
giro=(x,y,r,a=0)=>`<g transform="rotate(${a} ${x} ${y})">${fl(`M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`,x+r,y+2,90,AZ)}</g>`;

// qué es: tres tarjetas
WIKI.pasos('cuentaque',[
()=>lap(38,42,1,mini(36,54,14))+cel(204,34,.86,mini(20,84,12)),
()=>L('M44 142H270',GRIS,5)+[[70,'First try'],[166,'Yesterday'],[250,'Today']].map(([x,l],i)=>O(x,142,i==2?12:9,i==2?AZ:GRIS,'#fff',3)+T(x,174,l,18,C,'middle',600)).join('')+K.frente(42,116,14,'pieza',[])+K.frente(138,116,14,'pieza',[K.centro])+K.frente(214,116,18),
()=>mini(104,104,27)+K.cursor(192,58,.9)+K.persona(240,64,AZ,'A')+K.cursor(108,116,.9)+K.persona(66,142,MO,'B')],'',1);

// tres cuentas
FIG.cuentaplanes=['-8 -8 464 416',()=>fondo(464,416)+[[0,'Student','For you','Free, private documents','',AZ,0],[136,'Educator','For mentors','Free, private, plus simulation','Owns the team’s classroom',VE,0],[272,'Free','Do not pick this one','Everything is PUBLIC','Cannot edit the team’s','#b3261e',1]].map(([y,n,p,a,b,c,m])=>R(4,y+4,440,128,'var(--bg)',c,12,3.5)+K.persona(50,y+52,c,'',1.25)+(m?P.mal(50,y+102):P.bien(50,y+102))+t(92,y+38,n,26,C,'start')+T(430,y+37,p,18,m?'var(--red)':'var(--mut)','end',600)+T(92,y+70,a,19,C,'start',m?600:500)+(b?T(92,y+(m?92:98),b,18,C,'start'):'')+(m?T(92,y+113,'private documents',18,C,'start'):'')+candado(410,y+94,1,m)).join('')];

// pedir la cuenta
WIKI.pasos('cuentapide',[
()=>K.ventana(20,46,260,130,'onshape.com')+K.boton(36,98,108,'Student','',1,19,58)+K.boton(156,98,108,'Educator','',0,19,58)+K.cursor(112,138,1),
()=>K.casilla(40,74,220,'School','Your school',21)+K.boton(40,130,150,'Robotics','',1,20)+P.bien(216,152),
()=>sobre(86,96,1.25)+P.bien(140,60)+K.flecha(158,100,194,100)+R(202,78,82,44,'#fff','#1f62c9',6,3)+[0,1,2,3].map(i=>O(220+15*i,100,5,'#111')).join(''),
()=>K.persona(62,78,AZ)+T(62,124,'Your email',18,C,'middle',600)+K.flecha(100,78,144,78)+R(152,22,136,146,'var(--soft)',VE,12,3.5)+K.persona(220,70,VE,'',1)+T(220,112,'Your mentor',18,C,'middle',600)+[184,208,232,256].map((x,i)=>K.persona(x,137,i?GRIS:AZ,'',.55)).join(''),
()=>K.casilla(40,88,120,'Units','inch',22)+K.raton(228,94,1.35,'d')],'n',1);

// mentor
WIKI.pasos('cuentamentor',[
()=>sobre(116,70,1.1)+T(150,132,'Team email',19,C,'middle',600)+[96,132,168,204].map((x,i)=>K.persona(x,160,[VE,AZ,MO,GRIS][i],'',.6)).join('')+t(184,77,"Educator",21,"var(--grn)","start"),
()=>K.casilla(46,84,208,'Classroom name','FRC Team 2283',22)+[106,136,166,196].map((x,i)=>K.persona(x,152,i?GRIS:VE,'',.65)).join(''),
()=>K.ventana(20,46,260,130,'Classroom settings')+K.boton(34,92,82,'Users','',1,19,40)+R(126,92,142,40,'#fff','#1f62c9',5,2.5)+T(133,117,'Student email',18,'#555','start')+K.persona(86,154,AZ,'',.55)+K.persona(120,154,MO,'',.55)+K.persona(154,154,GRIS,'',.55)+t(196,164,'+',34,AZ),
()=>K.ic('folder',84,66,3,'#c98a12')+K.cursor(98,78,.9)+K.menu(146,20,138,['Rename','Share…'],1,20)+L('M214 104V142',AZ,6)+K.flecha(214,142,186,142)+K.boton(36,120,142,'Classrooms','',1,20,44),
()=>K.docu(38,52,'Intake','doc','#1f62c9',104,84,19)+K.flecha(150,94,184,94)+R(190,40,96,108,'var(--soft)',VE,12,3.5)+T(238,68,'Owner',18,C,'middle',600)+[214,238,262].map((x,i)=>K.persona(x,100,i==2?GRIS:VE,'',.6)).join('')+T(238,138,'classroom',17,C)],'n',1);

// la pantalla completa
FIG.cuentapantalla=['-8 -8 464 432',()=>fondo(464,432)+R(0,0,448,416,'#fbfbfb','#55595e',10,3)+`<path d="M0 38V10Q0 0 10 0H438Q448 0 448 10V38Z" fill="#3a3d40"/>`+T(44,26,'Motor plate',19,'#fff','start',600)+K.ic('version',210,19,1.05,'#fff')+R(1.5,38,445,48,'#eceeef','none',0)+['sketch','extrude','fillet','hole','pattern','mirror','vars'].map((n,i)=>R(46+50*i,42,42,40,'#fbfbfb','#8b9095',6,1.5)+K.ic(n,67+50*i,62,1,'#222')).join('')+
K.lista(8,126,144,[['sketch','Sketch 1'],['extrude','Extrude 1'],['hole','Hole 1'],['hole','Hole 2'],['pattern','Pattern']],-1,18)+mini(196,276,43)+K.cubo(406,136,.86)+K.pestanas(8,372,330,[['ps','Part Studio'],['asm','Assembly'],['dwg','Drawing']],0,14.5)+R(346,372,34,32,'#fbfbfb','#8b9095',5,2)+t(363,396,'+',26,'#111')+
num(20,19,1)+num(24,62,2)+num(28,108,3)+num(372,268,4)+L('M356 272L336 280','var(--red)',3)+num(356,112,5)+num(408,388,6)];

// pestañas
WIKI.pasos('cuentapestanas',[
()=>mini(98,84,27)+K.pestanas(8,150,284,[['ps','Part Studio'],['asm','Assembly']],0,17),
()=>{const o=K.iso(118,84,19);return K.tubo(o,-1.75,-2,0,7.5)+K.motor(o,2,2.375,-1.8,0)+K.placa(o,K.contorno(),K.agujeros(),0,.25)+K.pestanas(8,150,284,[['ps','Part Studio'],['asm','Assembly']],1,17)},
()=>R(72,12,156,124,'#fff','#8b9095',4,2.5)+G(0,0,1,K.frente(112,96,20).replace(/fill="[^"]*"/,'fill="none"').replace('stroke-width="2.5"','stroke-width="2"'))+K.cota(112,110,192,110,'',14)+K.pestanas(8,150,284,[['asm','Assembly'],['dwg','Drawing']],1,17)],'',1);

// mover la vista
const plaq=(x,y,s,op=1)=>`<g opacity="${op}">${mini(x,y,s)}</g>`;
WIKI.pasos('cuentamover',[
()=>K.raton(64,98,1.5,'d')+plaq(150,112,30)+giro(206,96,78,8),
()=>K.raton(64,98,1.5,'r')+plaq(178,99,17)+K.flecha(204,50,204,14)+K.flecha(204,146,204,182)+K.flecha(162,98,122,98)+K.flecha(250,98,290,98),
()=>K.raton(64,104,1.5,'r')+K.flecha(108,120,108,60)+plaq(134,118,9)+plaq(180,112,28),
()=>K.tecla(38,64,'F',1.35)+plaq(158,108,30)+L('M130 44V20H154M260 20H284V44M130 146V170H154M284 146V170H260',AZ,6),
()=>K.tecla(14,64,'N',1.35)+plaq(94,104,19)+K.flecha(158,96,192,96)+K.frente(202,132,21),
()=>K.tecla(8,30,'Shift',.95)+K.tecla(30,96,'7',1.3)+K.frente(110,130,17)+K.flecha(184,96,214,96)+plaq(222,104,18)],'');

// teclas
const fila=(x,y,ks,l,b='')=>{let X=x;return ks.map(k=>{const w=Math.max(44,18+15*k.length)*.8,r=K.tecla(X,y,k,.8);X+=w+5;return r}).join('')+T(X+4,y+24,l,18,C,'start')+b},caj=(x,y,w,h,n)=>R(x,y,w,h,'var(--bg)','var(--line)',10,2)+T(x+12,y+26,n,19,'var(--red)','start',600);
FIG.cuentateclas=['-8 -8 464 416',()=>fondo(464,416)+caj(0,0,204,262,'Draw')+[['L','Line'],['G','Rectangle'],['C','Circle'],['D','Dimension'],['Q','Construction']].map(([k,l],i)=>fila(12,40+43*i,[k],l)).join('')+
caj(212,0,236,174,'Part')+[['S','New sketch'],['E','Make it 3D'],['N','New name']].map(([k,l],i)=>fila(222,38+44*i,['Shift',k],l)).join('')+caj(212,182,236,130,'View')+fila(222,220,['F'],'See all of it')+fila(222,264,['N'],'Straight on')+caj(0,270,204,130,'In the assembly')+fila(12,308,['I'],'Bring a part')+fila(12,352,['M'],'Join parts')+caj(212,320,236,80,'Every shortcut')+fila(222,354,['Shift','/'],'The full list')];

// celular
WIKI.pasos('cuentacelsi',[
()=>cel(108,20,1,mini(18,84,13))+dedo(140,120)+fl('M160 122Q186 118 194 96',196,90,-72,AZ),
()=>cel(108,20,1,mini(18,86,13))+dedo(130,128)+dedo(174,66)+K.flecha(188,48,214,18)+K.flecha(116,146,90,174),
()=>cel(60,20,1,mini(18,100,13))+globo(118,34,164,52,T(200,67,'Is it centered?',18,'#111','middle',600)),
()=>cel(36,20,1,mini(18,84,13))+cel(180,20,1,mini(18,84,13))+K.persona(78,146,AZ,'A',.8)+K.persona(222,146,MO,'B',.8)+K.flecha(172,92,130,92),
()=>cel(108,20,1,K.frente(16,96,13,'azul',[K.centro]))+G(196,118,1,'<path d="M-22 18L-16 0L26-42L40-28L-2 14Z" fill="#f0c63c" stroke="#333" stroke-width="3" stroke-linejoin="round"/><path d="M-22 18L-19 9L-13 15Z" fill="#111"/>')],'si');
WIKI.pasos('cuentacelno',[
()=>R(86,20,128,150,'#fff','#8b9095',4,3)+K.frente(110,112,20).replace(/fill="[^"]*"/,'fill="none"')+L('M150 142H210M150 154H210','#8b9095',2.5)+R(56,124,188,38,'#fbfbfb','#b3261e',8,3)+T(150,150,'View only',22,'#b3261e','middle',600),
()=>[[62,.62],[138,.8],[232,1]].map(([x,s])=>{const w=22*s*4;return K.frente(x-w/2,140,22*s)}).join('')+L('M20 152H280',GRIS,3)+[[62,'S'],[138,'M'],[232,'L']].map(([x,l])=>t(x,180,l,24,C)).join(''),
()=>{const o=K.iso(140,100,15);return K.motor(o,2,2.375,-6.5,-4.9)+L(`M${o(2,-4.5,2.375).join(' ')}L${o(2,4.8,2.375).join(' ')}`,GRIS,3,'stroke-dasharray="7 7"')+K.placa(o,K.contorno(),K.agujeros(),0,.35)+K.placa(o,K.contorno(),K.agujeros(),4,.35)},
()=>cel(108,20,1,K.ic('app',42,76,3.6,'#8b9095'))+L('M118 40L182 152','var(--red)',7)],'no');

// va lento
WIKI.pasos('cuentalento',[
()=>K.ventana(16,46,268,130,'cad.onshape.com/check')+[[0,1],[1,1],[2,1]].map(([i])=>R(66,92+26*i,170,14,'#d7dadd','none',5)+O(48,99+26*i,8,'#1b7a3c')).join(''),
()=>K.ventana(20,52,124,92,'Chrome')+K.ventana(156,52,124,92,'Edge')+P.bien(82,116)+P.bien(218,116),
()=>T(150,68,'Graphics acceleration',21,C,'middle',600)+R(104,92,92,46,'#1b7a3c','#fff',23,3)+O(172,115,17,'#fff')+T(150,170,'On',20,'var(--grn)','middle',600),
()=>[0,1,2,3].map(i=>R(50+58*i,60,52,34,i?'#d7dadd':'#fff','#55595e',6,2.5)+(i?L(`M${70+58*i} 71l12 12m0-12l-12 12`,'#b3261e',4):K.ic('ps',76,77,.9,'#111'))).join('')+R(50,94,226,78,'#fbfbfb','#55595e',4,2.5)+K.frente(136,164,17),
()=>G(150,142,1,O(0,0,11,AZ)+[30,58,86].map((r,i)=>`<path class="onda o${i+1}" d="M${-r*.72} ${-r*.7}Q0 ${-r*1.28} ${r*.72} ${-r*.7}" fill="none" stroke="${AZ}" stroke-width="12" stroke-linecap="round"/>`).join(''))],'n',1);

// español
FIG.cuentaidioma=['-8 -8 464 170',()=>fondo(464,170)+K.persona(34,38,AZ,'',1.2)+K.flecha(64,38,88,38)+K.boton(94,16,130,'My account','',0,19)+K.flecha(230,38,254,38)+K.boton(260,16,130,'Preferences','',0,19)+K.flecha(398,38,428,38)+K.boton(20,82,124,'Language','',0,19)+K.flecha(150,104,176,104)+K.boton(182,82,110,'Español','',1,19)+T(224,150,'It signs you out. Sign in again.',17.5,C,'middle',600)];
WIKI.pinta();
}
