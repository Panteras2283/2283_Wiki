// Dibujos de Multímetro, Medir voltaje y Medir resistencia. Los rangos son los de la segunda tabla de Multímetro: si cambian ahí, cambia también RANGOS.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,par,cincho,viga,fl,ojo,bien,mal,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P,bg='var(--bg)',FI='#f0c63c';
Object.assign(ES,{"Used":"Usada","Charged":"Cargada","Battery alone":"Batería sola","Systemcore power":"Energía de Systemcore","Chassis":"Chasis","One wire":"Un cable","CAN bus":"Bus CAN","It is full":"Está llena","Just charged:":"Recién cargada:","let it rest":"déjala descansar","Charge it":"Cárgala","No contact, or":"No toca, o la","the dial is wrong":"perilla está mal","Tips swapped?":"¿Puntas al revés?","If not, tell someone":"Si no, avisa","A wire":"Un cable","1 Ω or less":"1 Ω o menos","More than 1 Ω, or OL":"Más de 1 Ω, u OL","About 60 Ω":"Cerca de 60 Ω","0, 40 or 120 Ω, or OL":"0, 40 o 120 Ω, u OL","More than 120 Ω, or OL":"Más de 120 Ω, u OL","120 Ω or less":"120 Ω o menos"});
// pantalla del multímetro, perilla vista de cerca, punta de prueba y clavija
const lcd=(x,y,s,w=112,z=34,c='#333')=>R(x,y,w,z*1.5,'#b9c4a8',c,6,c=='#333'?3:7)+`<text x="${x+w-9}" y="${y+z*1.1}" font-size="${z}" fill="#000" text-anchor="end" font-weight="600" font-family="ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace">${s}</text>`,
dc=(x,y,z,c)=>T(x,y,'V',z,c,'middle',600)+L(`M${x+z*.42} ${y-z*.46}h${z*.6}`,c,z*.1)+`<path d="M${x+z*.42} ${y-z*.16}h${z*.6}" stroke="${c}" stroke-width="${z*.1}" stroke-dasharray="${z*.14} ${z*.09}"/>`,
simb=(m,x,y,z,c)=>m=='V'?dc(x-z*.3,y,z,c):T(x,y,m=='R'?'Ω':')))',z,c,'middle',600),
// m: V, R o C; n: número de la escala
dial=(x,y,m,s=1,n='')=>G(x,y,s,R(-84,-92,168,164,'#141414','#8c8c8c',14,4)+[['V',-52,-46],['R',0,-62],['C',54,-46]].map(([k,X,Y])=>simb(k,X,Y,k==m?33:24,k==m?FI:'#9a9a9a')).join('')+O(0,8,42,'#333','#8c8c8c',4)+`<path d="M0 8V-26" stroke="${FI}" stroke-width="9" stroke-linecap="round" transform="rotate(${{V:-42,R:0,C:42}[m]} 0 8)"/>`+(n?R(-34,24,68,34,FI,'#111',6,2)+t(0,50,n,27,'#111'):'')),
pu=(x,y,a,c,k=c==NEG?'#a9a9a9':'#7d1710')=>`<g transform="translate(${x} ${y})rotate(${a})">${L('M0 2V26','#333',8)+L('M0 2V26','#e4e4e4',4.5)+R(-9,24,18,52,c,k,6,2.5)+R(-14,30,28,8,c,k,4,2.5)+L('M0 76V98',c,8)+(c==NEG?L('M0 78V98','#888',2):'')}</g>`,
chispa=(x,y,s=1)=>`<path class="late" d="M${x} ${y-24*s}l${6*s} ${15*s} ${15*s}-${8*s}-${7*s} ${15*s} ${17*s} ${4*s}-${17*s} ${5*s} ${7*s} ${14*s}-${15*s}-${7*s}-${6*s} ${15*s}-${6*s}-${15*s}-${15*s} ${7*s} ${7*s}-${14*s}-${17*s}-${5*s} ${17*s}-${4*s}-${7*s}-${15*s} ${15*s} ${8*s}z" fill="${FI}" stroke="#7a5a00" stroke-width="2.5" stroke-linejoin="round"/>`,
// SB50 de frente, con los contactos adentro: negativo a la izquierda. inv voltea los signos del cable
casa=(x,y,s=1)=>G(x,y,s,R(0,0,124,66,ROJO,'#7d150d',8,4)+[[12,'−'],[72,'+']].map(([X,q])=>R(X,8,40,50,'#1a1a1a','#000',5,2)+R(X+12,10,16,24,CU,'none',2)+t(X+20,54,q,22)).join('')),
clav=(x,c)=>O(x,88,17,'#0a0a0a','#fff',4)+R(x-12,84,24,48,c,c==NEG?'#a9a9a9':'#7d1710',5,3)+L(`M${x} 132V184`,c,10)+(c==NEG?L(`M${x} 134V184`,'#888',2.5):''),
clavijas=(r='V')=>R(46,14,242,112,'#141414','#8c8c8c',12,4)+[[90,'10A'],[168,'COM'],[246,'VΩ']].map(([x,n])=>t(x,52,n,29,n=='10A'?'#ff8a7e':'#fff')).join('')+(r=='V'?O(90,88,17,'#555','#fff',4)+L('M72 70L108 106M108 70L72 106','#ff7466',8):O(246,88,17,'#cf2e22','#fff',4))+clav(168,NEG)+clav(r=='V'?246:90,ROJO),
reloj=(x,y,r,a)=>O(x,y,r,bg,C,5)+L(`M${x} ${y}V${y-r*.66}`,C,5)+`<g transform="rotate(${a} ${x} ${y})">${L(`M${x} ${y}V${y-r*.55}`,'var(--red)',5)}</g>`,
ojal=(x,y,d)=>O(x,y,13,'none','#333',12)+O(x,y,13,'none','#c7c7c7',7)+L(`M${x+d*19} ${y}H${x+d*36}`,'#333',18)+L(`M${x+d*19} ${y}H${x+d*36}`,'#c7c7c7',13),
// clavija de energía de Systemcore, de lado: los contactos a la izquierda. v invierte rojo y negro
enchufe=(x,y,v=0)=>cab(`M${x+60} ${y+18}H${x+150}`,v?NEG:ROJO,13)+cab(`M${x+60} ${y+50}H${x+150}`,v?ROJO:NEG,13)+R(x,y,64,68,'#2b2b2b','#a9a9a9',5,3)+R(x-14,y+12,20,12,'#d8b24a','#6b4a00',2,2)+R(x-14,y+44,20,12,'#d8b24a','#6b4a00',2,2)+t(x+36,y+28,'+',28)+t(x+36,y+60,'−',28),
roto='l12-9 6 18 12-9';
// ---- Multímetro
WIKI.pasos('perilla',[
()=>dial(94,102,'V')+P.mk(190,66,.52),
()=>dial(94,102,'R')+L('M196 76Q196 40 222 62T246 118T278 128',AZ,11)+O(196,80,10,'#c7c7c7','#333',3)+O(278,128,10,'#c7c7c7','#333',3),
()=>dial(94,102,'C')+R(196,66,34,64,'#333',C,6,3)+`<path d="M230 80l22-18v72l-22-18z" fill="#333" stroke="${C}" stroke-width="3"/>`+[0,1].map(i=>`<g class="onda o${i+2}">${L(`M${262+13*i} ${80-8*i}q12 ${18+8*i} 0 ${36+16*i}`,AZ,6)}</g>`).join('')],'');
const dosEsc=()=>[[78,'V','20'],[222,'R','200']].map(([x,m,n])=>R(x-64,22,128,146,'#141414','#8c8c8c',12,4)+simb(m,x,66,38,'#fff')+O(x,128,30,'#333','#8c8c8c',3)+L(`M${x} 128V108`,FI,8)+R(x-34,76,68,34,FI,'#111',6,2)+t(x,102,n,28,'#111')).join(''),
juntas=()=>lcd(82,20,'0.2',136,42)+pu(147,122,66,NEG)+pu(153,122,-66,ROJO)+`<circle cx="150" cy="123" r="20" fill="none" stroke="#2fbf5b" stroke-width="5"/>`;
WIKI.pasos('metrosi',[()=>clavijas(),dosEsc,juntas],'si');
WIKI.pasos('metrono',[
()=>clavijas('A')+chispa(126,152,1),
()=>R(196,14,90,58,'#141414','#8c8c8c',10,4)+t(241,57,'Ω',40,FI)+P.mk(66,96,.66)+pu(87,90,158,NEG)+pu(169,90,-158,ROJO),
()=>casa(82,120,1.1)+pu(144,84,112,NEG)+pu(156,84,-112,ROJO)+chispa(150,78,1.15)],'no');
// las cinco mediciones: en el sitio, la calculadora enseña la que se escoge
const MED=[
()=>P.mk(104,122,.5)+cab('M116 118V104H96V96',NEG,8)+cab('M184 118V104H206V96',ROJO,8)+G(64,38,1.4,casa(0,0,1))+pu(108,56,142,NEG)+pu(192,56,-142,ROJO),
()=>enchufe(160,58)+pu(142,76,104,ROJO)+pu(142,108,76,NEG)+lcd(182,8,'12.6',110,28),
()=>viga(14,154,272,28)+casa(24,62,.86)+cab('M103 119V130H140V106H160',ROJO,8)+cab('M50 119V142H236V120',NEG,8)+P.principal(150,80,.56)+cab('M209 106H236',ROJO,8)+pu(103,72,152,ROJO)+pu(262,158,-166,NEG)+lcd(134,12,'OL',84,28),
()=>cab('M70 134H230',ROJO,15)+ojal(42,134,1)+ojal(258,134,-1)+pu(43,121,176,NEG)+pu(257,121,-176,ROJO)+lcd(92,28,'0.3',116,36),
()=>par(8,120,166,10)+[[AM,'M174 110L200 94H232',],[VE,'M174 130L200 146H232']].map(([c,d])=>L(d,'#0006',11)+L(d,c,8)).join('')+pu(236,92,-118,ROJO)+pu(236,148,-62,NEG)+lcd(52,20,'60',104,34)];
WIKI.pasos('medidas',MED,'n');
// qué significa cada lectura, en el orden de la tabla: [batería][energía de Systemcore][chasis][un cable][CAN]
const chip=(x,y,k,s=1)=>G(x,y,s,k=='b'?bien(0,0):k=='m'?mal(0,0):O(0,0,17,'#836200','#fff',3)+t(0,8,'!',24)),
bandera=(x,y)=>L(`M${x} ${y}V${y-58}`,C,5)+`<path d="M${x+2} ${y-58}h50l-14 15 14 15h-50z" fill="#39a35c" stroke="#0a4a20" stroke-width="2.5"/>`,
ter=(x,y,o=1)=>o?R(x,y,52,36,'#1b7a3c','#fff',6,2)+t(x+26,y+25,'120',22):`<rect x="${x}" y="${y}" width="52" height="36" rx="6" fill="none" stroke="var(--red)" stroke-width="4" stroke-dasharray="7 6"/>`,
sc=(x,y,s=.62)=>P.sc(x,y,s),
bus=(a,b,m='')=>par(58,122,184,8)+ter(8,104,a)+ter(240,104,b)+m,
suelto=(x,y)=>P.principal(x,y,.9)+cab(`M8 ${y+42}H${x+10}`,ROJO,11)+cab(`M${x+98} ${y+42}H292`,ROJO,11)+ojo(x+14,y+42,24)+L(`M${x-8} ${y+4}q-16 10-12 26`,AZ,5),
noconectes=x=>sc(6,66)+enchufe(176,58,x)+mal(146,92),
LEC=[[
()=>casa(64,96,1.4)+pu(108,114,-142,ROJO)+pu(192,114,142,NEG)+lcd(96,8,'-12.8',108,24),
()=>P.mk(24,62,.6)+R(180,48,100,92,'#2f6fd6','#1a3f80',9,4)+`<path d="M236 60l-26 38h20l-8 30 32-42h-22z" fill="${FI}" stroke="#111" stroke-width="2.5"/>`+cab('M106 62V32H200V48',ROJO,8)+cab('M42 62V18H222V48',NEG,8),
()=>P.mk(34,60,.68)+bandera(188,150)+chip(262,128,'b',1.3),
()=>P.mk(28,60,.66)+reloj(222,86,46,120)+T(222,170,'4 h',30,C,'middle',600),
()=>lcd(60,24,'128.0',180,46)+dial(150,146,'V',.62)],[
()=>enchufe(110,60,1)+chip(60,94,'m',1.6),
()=>R(20,40,118,112,'#414042','#141414',8,4)+R(54,64,96,44,NAR,'#8a3a0c',5,3)+fl('M232 86H186',178,86,180)+R(40,116,30,22,'#e2382b','#fff',4,2)+t(100,136,'PDH',22),
()=>suelto(98,54),
()=>P.mk(22,84,.5)+sc(170,86,.62)+lcd(20,22,'12.7',100,30)+lcd(178,22,'12.6',100,30)+T(149,58,'≈',36,C,'middle',600),
()=>noconectes(0),()=>noconectes(0)],[
()=>viga(10,120,280,36)+cab('M8 60H92Q124 60 136 98L142 116',ROJO,12)+cob('M140 104L150 122',7)+cab('M168 98Q180 60 212 60H292',ROJO,12)+cob('M166 104L152 122',7)+ojo(150,116,32),
()=>viga(10,128,280,36)+cab('M8 66H292',ROJO,14)+L('M150 82V120','var(--grn)',5)+L('M140 92L150 80L160 92M140 112L150 124L160 112','var(--grn)',5)+chip(206,102,'b',1.1)],[
()=>cab('M56 100Q150 40 244 100',ROJO,15)+ojal(30,104,1)+ojal(270,104,-1)+fl('M120 128Q104 148 84 136',78,130,214)+fl('M180 128Q196 148 216 136',222,130,-34)+chip(150,140,'b',1.3),
()=>cab('M8 95H150',ROJO,17)+cob('M150 95H164',9)+cob('M176 88L196 84M178 100L198 106',4)+ojal(262,95,-1)+R(200,80,30,30,'#c7c7c7','#333',3,3)+ojo(178,95,32)],[
()=>par(8,96,112,8)+par(180,96,112,8)+L('M120 88L150 96L180 88',AM,7)+L('M120 104L150 97L180 104',VE,7)+`<path d="M130 30H170V68L150 86L130 68z" fill="${GRIS}" stroke="#333" stroke-width="3"/>`+R(118,112,64,22,GRIS,'#333',3,3)+ojo(150,96,30),
()=>bus(1,1,ter(124,104))+ojo(150,122,38),
()=>bus(1,1,chip(150,62,'b',1.4)),
()=>bus(1,1,R(128,102,44,40,'#e8e8e8','#555',4,3)+fl('M150 88V66',150,58,-90)+fl('M150 156V166',150,170,90)),
()=>bus(1,0,ojo(266,122,38)),
()=>bus(0,0)+pu(120,96,154,ROJO)+pu(180,96,-154,NEG)+ojo(150,104,38)]];
WIKI.lecturas=LEC;
// los rangos de la segunda tabla: b bien, o ojo, m mal, y el número donde cambia
FIG.rangos=['-8 -8 464 506',()=>fondo(464,506)+[['Battery alone','moboo',[0,12.7,13.5,15],'V'],['Systemcore power','mmobom',[0,7,12,15,26],'V'],['Chassis','mb',[120],'Ω'],['One wire','bm',[1],'Ω'],['CAN bus','mmbomm',[10,50,70,110,130],'Ω']].map(([n,k,lim,u],i)=>{const y=6+98*i,w=448/k.length;return T(2,y+19,n,20,C,'start',600)+T(446,y+19,u,20,C,'end',600)+[...k].map((e,j)=>{const X=j*w+w/2;return`<rect x="${(j*w).toFixed(1)}" y="${y+28}" width="${w.toFixed(1)}" height="34" fill="${{b:'#1b7a3c',o:FI,m:'#b3261e'}[e]}" stroke="var(--soft)" stroke-width="3"/>`+(e=='b'?L(`M${X-9} ${y+46}l6 7 12-14`,'#fff',5):e=='m'?L(`M${X-7} ${y+38}l14 14m0-14l-14 14`,'#fff',5):t(X,y+54,'!',25,'#111'))}).join('')+lim.map((v,j)=>T((j+1)*w,y+82,v,19,C,'middle',600)).join('')}).join('')];
const uno=()=>R(50,56,200,78,'#b9c4a8','#333',7,4)+`<text x="66" y="115" font-size="56" fill="#000" font-weight="600" font-family="ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace">1</text>`;
WIKI.pasos('ol',[()=>lcd(50,56,'OL',200,52),uno,()=>lcd(50,56,'100k',200,52)],'');
WIKI.pasos('nopuede',[
()=>P.mk(20,72,.56)+lcd(20,14,'12.7',102,32)+R(158,26,126,138,'none',C,8,4)+L('M172 48H206L222 128H272','var(--red)',8)+fl('M252 56V88',252,98,90,ROJO),
()=>P.talon(12,56,1.3)+R(166,40,122,84,'#1b1b1d','#8c8c8c',8,4)+L('M178 108L198 82L216 94L240 60L276 66',FI,6)+R(152,124,150,12,'#8c8c8c','#444',4,2)+bien(276,146),
()=>cab('M8 136Q80 90 150 136T292 136',ROJO,15)+fl('M150 112V92',150,82,-90)+fl('M150 158V166',150,174,90)+lcd(20,22,'0.3',104,34)+lcd(176,22,'OL',104,34)+T(150,60,'↔',34,C,'middle',600)],'');
// ---- Medir voltaje
const separa=(q=1)=>cab('M4 84H52',NEG,13)+cab('M4 108H52',ROJO,13)+cab('M248 84H296',NEG,13)+cab('M248 108H296',ROJO,13)+R(48,62,72,66,ROJO,'#7d150d',6,3)+R(180,62,72,66,ROJO,'#7d150d',6,3)+t(84,102,'SB50',20)+t(216,102,'SB50',20)+fl('M136 40H98',92,40,180)+fl('M164 40H202',208,40);
FIG.voltantes=['-8 -8 464 186',()=>fondo(464,186)+[[0,'Used','30 min',180],[228,'Charged','4 h',120]].map(([x,a,b,g])=>R(x,0,220,170,bg,'var(--line)',10,2)+T(x+14,28,a,19,C,'start',600)+P.mk(x+12,58,.52)+reloj(x+162,82,38,g)+T(x+162,154,b,25,C,'middle',600)).join('')];
WIKI.pasos('volthazlo',[()=>clavijas(),
()=>dial(96,106,'V',1,'20')+dc(224,112,66,C),
()=>casa(64,74,1.4)+pu(108,94,142,NEG),
()=>casa(64,74,1.4)+pu(108,94,142,NEG)+pu(192,94,-142,ROJO),
()=>lcd(40,48,'12.8',220,62,'#2fbf5b'),
()=>casa(64,104,1.4)+pu(108,124,142,NEG)+pu(206,66,-142,ROJO)+fl('M176 92V62',176,54,-90)]);
const fila=(y,k,img,a,b,s,h=88)=>R(0,y,448,h-8,bg,'var(--line)',9,2)+(s?lcd(10,y+17,s,104,30):'')+G(122,y+4,.38,img())+T(248,y+(b?35:46),a,18.5,C,'start',600)+(b?T(248,y+59,b,17,C,'start'):'');
FIG.voltdice=['-8 -8 464 456',()=>fondo(464,456)+[['12.8',LEC[0][2],'It is full',''],['13.9',LEC[0][3],'Just charged:','let it rest'],['12.3',LEC[0][1],'Charge it',''],['0.00',()=>casa(64,74,1.4)+pu(98,66,118,NEG)+pu(192,94,-142,ROJO)+ojo(104,76,34),'No contact, or','the dial is wrong'],['-12.8',LEC[0][0],'Tips swapped?','If not, tell someone']].map(([s,g,a,b],i)=>fila(4+88*i,0,g,a,b,s)).join('')];
// ---- Medir resistencia
WIKI.pasos('ohmnunca',[
()=>P.mk(10,92,.46)+cab('M20 88V62H118V92H292',NEG,8)+cab('M83 88V78H104V110H292',ROJO,8)+R(126,76,52,50,ROJO,'#7d150d',5,3)+L('M152 80V122','#7d150d',3)+pu(206,86,160,NEG)+pu(226,116,20,ROJO)+R(222,14,68,50,'#141414','#8c8c8c',10,4)+t(256,52,'Ω',36,FI),
()=>R(196,14,90,58,'#141414','#8c8c8c',10,4)+t(241,57,'Ω',40,FI)+P.mk(66,96,.66)+pu(87,90,158,NEG)+pu(169,90,-158,ROJO)],'no');
WIKI.pasos('ohmhazlo',[()=>G(62,82,.62,separa()).replace(/M4 /g,'M-90 ').replace(/H296/g,'H390')+P.principal(112,6,.62)+fl('M149 90V80',149,72,-90),
()=>dial(96,106,'R',1,'200')+T(232,130,'Ω',76,C,'middle',600),
juntas,
()=>cab('M70 134H230',ROJO,15)+ojal(42,134,1)+ojal(258,134,-1)+pu(43,121,176,NEG)+pu(257,121,-176,ROJO),
()=>cab('M20 142H280',ROJO,24)+`<path d="M20 142H280" stroke="${CU}" stroke-width="10"/>`+lcd(80,34,'0.3',146,46,'#2fbf5b'),
()=>cab('M20 142H280',ROJO,24)+`<path d="M20 142H134l-8-5M168 142H280" stroke="${CU}" stroke-width="10" fill="none"/>`+R(136,136,30,12,'#3a0c08','none',2)+ojo(150,142,27)+lcd(80,34,'OL',146,46,'#e2382b')]);
FIG.ohmdice=['-8 -8 464 392',()=>fondo(464,392)+[['A wire','1 Ω or less','More than 1 Ω, or OL',()=>cab('M80 100H220',ROJO,17)+ojal(50,100,1)+ojal(250,100,-1)],['CAN bus','About 60 Ω','0, 40 or 120 Ω, or OL',()=>bus(1,1)],['Chassis','More than 120 Ω, or OL','120 Ω or less',MED[2]]].map(([n,a,b,g],i)=>{const y=4+126*i;return R(0,y,448,116,bg,'var(--line)',9,2)+T(12,y+27,n,19,C,'start',600)+G(i>1?18:8,y+(i>1?37:30),i>1?.38:.42,g())+G(170,y+44,.82,bien(0,0))+T(194,y+50,a,18.5,C,'start',600)+G(170,y+84,.82,mal(0,0))+T(194,y+90,b,18.5,C,'start',600)}).join('')];
// en el sitio, la calculadora enseña dónde van las puntas y un dibujo de la respuesta
const med=document.querySelector('.bat.med');
if(med){const svg=(f,k)=>`<svg class="paso ${k}" viewBox="0 0 300 190" aria-hidden="true">${f()}</svg>`,b=[...med.querySelectorAll('.casos button')],filas=[...document.querySelectorAll('[data-vista=multimetro] tbody tr')].map(r=>[...r.cells]),caja=document.createElement('div');
document.querySelector('svg[data-fig=medidas]')?.closest('figure').remove();med.querySelector('.metro').after(caja);
let antes=-1;const pon=()=>{const q=b.findIndex(x=>x.getAttribute('aria-pressed')=='true'),v=med.querySelector('.veredicto'),h=v.querySelector('b')&&v.querySelector('span').innerHTML,g=filas.filter(c=>c[0].textContent.trim()==b[q]?.textContent),k=h?g.findIndex(c=>c[3].innerHTML==h):-1;
if(q!=antes&&MED[q])caja.innerHTML=svg(MED[q],'grande');antes=q;if(LEC[q]?.[k])v.insertAdjacentHTML('beforeend',svg(LEC[q][k],'grande'))};
med.addEventListener('click',pon);med.addEventListener('input',pon);pon()}
WIKI.pinta();
}
