// Dibujos de MDF y acrílico, y la calculadora de ranura y pestaña.
// La calculadora no trae números: lee la tabla que sigue a <!-- vista: ranura -->, en orden: grueso, kerf, pestaña, desliza, justa y a presión.
{
const {R,T,L,C,P,FIG,ES,tr,fondo,vista,el,cells,EN}=WIKI,{O,t,G,fl,ojo,bien,mal,mat,bar,cota,guia,MAT,ROJO,GRIS,AZ,NAR}=P,bg='var(--bg)',
RM='#9b130b',AM='#12409b',QUEMA='#6a3818',OSC='#6d6d6d',ACE='#a9adb1',N='#111'; // rojo y azul que se leen encima de un material, en claro y en oscuro
Object.assign(ES,{"foam":"unicel","fiber":"fibra","Goes in":"Sí entra","Never":"Nunca","Acrylic":"Acrílico","Polycarbonate":"Policarbonato","2.8 to 3.2":"2.8 a 3.2","2.85 to 3.15":"2.85 a 3.15","2.3 to 3.7":"2.3 a 3.7","5.8 to 6.2":"5.8 a 6.2","5.7 to 6.3":"5.7 a 6.3","5.0 to 7.0":"5.0 a 7.0","8.8 to 9.2":"8.8 a 9.2","7.7 to 10.3":"7.7 a 10.3","11.8 to 12.2":"11.8 a 12.2","11.4 to 12.6":"11.4 a 12.6","10.4 to 13.6":"10.4 a 13.6","Extruded":"Extruido","Cast":"Colado","Part":"Pieza","Opening":"Hueco","you draw 40":"dibujas 40","comes out 39.8":"sale de 39.8","comes out 40.2":"sale de 40.2","the line you draw":"la línea que dibujas","draw 40.2":"dibuja 40.2","draw 39.8":"dibuja 39.8","comes out 40":"sale de 40","Slot":"Ranura","Tab":"Pestaña","sheet on edge":"lámina de canto","hole 6":"barreno 6","from the center":"desde el centro","screw":"tornillo","nut":"tuerca","edge":"orilla","crack":"grieta","R 1.6 or more":"R 1.6 o más","10 strips":"10 tiras","Extruded: no data":"Extruido: sin dato","inside radius":"radio de adentro","44 mm or more":"44 mm o más","alcohol":"alcohol","80 to 100 W":"80 a 100 W"});
const flama=(x,y,s=1)=>`<g transform="translate(${x} ${y})scale(${s})"><path class="onda" style="animation-duration:2.4s" d="M0 0C-26-8-22-36-6-52C-6-38 4-36 4-60C22-44 26-10 0 0z" fill="#f26d23" stroke="#8a3a0c" stroke-width="2"/><path d="M0-3C-11-8-8-22 0-28C8-20 11-8 0-3z" fill="#f0c63c"/></g>`,
humo=(x,y,c='#7c9a3c',n=3)=>`<g class="onda">${Array.from({length:n},(_,i)=>L(`M${x+26*i} ${y}q-12-12 0-24t0-24`,c,6)).join('')}</g>`,
placa=(m,x,y,w,h,r=4)=>mat(m,x,y,w,h,r)+(m=='acr'||m=='pc'?L(`M${x+12} ${y+h-14}L${x+34} ${y+h-44}M${x+26} ${y+h-12}L${x+54} ${y+h-50}`,'#fff',4):''),
rot=(x,y,g,b)=>`<g transform="translate(${x} ${y})rotate(${g})">${b}</g>`,
grieta=(x,y,s=1,g=0)=>rot(x,y,g,`<g transform="scale(${s})">${L('M0 0L16-14L22-34L42-46L48-70M22-34L6-48','#fff',7)+L('M0 0L16-14L22-34L42-46L48-70M22-34L6-48',RM,4)}</g>`),
// hexágono de la tuerca vista de lado: 5.5 entre caras por 2.4 de alto, en la escala que pidas
tuer=(x,y,w,h)=>R(x-w/2,y-h/2,w,h,OSC,'#222',3,2)+L(`M${x-w/4} ${y-h/2+2}V${y+h/2-2}M${x+w/4} ${y-h/2+2}V${y+h/2-2}`,'#3b3b3b',2),
laser=(x,y)=>R(x-20,y-44,40,30,'#333',GRIS,4,3)+`<path d="M${x-12} ${y-14}H${x+12}L${x+4} ${y}H${x-4}z" fill="${GRIS}" stroke="#333" stroke-width="2"/>`;

WIKI.pasos('mdnunca',[
()=>R(60,74,196,62,'#c9ccd0','#55585c',6,3)+`<ellipse cx="256" cy="105" rx="15" ry="31" fill="#8f9499" stroke="#55585c" stroke-width="3"/><ellipse cx="256" cy="105" rx="8" ry="20" fill="#2b2b2b"/>`+t(150,118,'PVC',38,N)+humo(122,62)+T(150,174,'HCl',26,'var(--red)','middle',600),
()=>placa('acr',66,48,178,116)+flama(208,164,1.05)+t(136,112,'PC',46,N),
()=>[0,1,2].map(i=>R(84+48*i,50,30,16,ROJO,'#7d150d',3,3)).join('')+`<path d="M66 66H234V126Q226 158 214 130Q204 122 196 150Q186 170 176 134Q160 124 150 134Q138 160 126 132Q112 124 66 134z" fill="${ROJO}" stroke="#7d150d" stroke-width="3"/>`+t(150,112,'ABS',38),
()=>R(60,66,180,98,'#fff','#8b8f94',8,3)+Array.from({length:34},(_,i)=>O(74+(i*37)%154,78+(i*23)%76,6,'none','#c3c8cc',2)).join('')+flama(196,70,.95)+T(150,128,'foam',34,N,'middle',700),
()=>`<clipPath id="mdfib"><rect x="60" y="54" width="180" height="96" rx="6"/></clipPath><g clip-path="url(#mdfib)">${R(60,54,180,96,'#26282b')}${Array.from({length:60},(_,i)=>{const x=60+(i%10)*18,y=54+(i/10|0)*16;return R(x,y,16,14,(i+(i/10|0))%2?'#4d5257':'#33373b','none',1)}).join('')}</g>`+R(60,54,180,96,'none',GRIS,6,3)+R(96,80,108,44,'#26282b','none',6)+t(150,112,'fiber',32)+humo(212,48,GRIS,2),
()=>placa('acr',66,34,168,132)+t(150,132,'?',96,RM)],'no');

const hoja=(x,n,m,ok)=>placa('acr',x,8,196,150,4)+`<path d="M${x+62} 8H${x+196}V104H${x+92}Q${x+58} 70 ${x+62} 8z" fill="#f4f1e6" stroke="#9a957f" stroke-width="2.5"/><path d="M${x+62} 8Q${x+58} 70 ${x+92} 104Q${x+44} 88 ${x+40} 46Q${x+44} 20 ${x+62} 8z" fill="#cfcab4" stroke="#9a957f" stroke-width="2.5"/>`+t(x+134,68,m,36,N)+T(x+98,190,n,22,C,'middle',600)+(ok?bien:mal)(x+(EN?52:50),216)+T(x+80,223,ok?'Goes in':'Never',21,ok?'var(--grn)':'var(--red)','start',700);
FIG.mdgemelos=['-8 -8 464 256',()=>fondo(464,256)+hoja(14,'Acrylic','PMMA',1)+hoja(238,'Polycarbonate','PC',0)];

// lámina de canto a 30 unidades por mm, con las puntas del vernier en el máximo
const tres=(m,a,b,s)=>()=>{const y=164,S=30,g=v=>y-v*S;return T(14,34,s,29,C,'start',700)+`<g opacity=".5">${mat(m,20,g(b),190,(b-a)*S,1)}</g>`+mat(m,20,g(a),190,a*S,1)+L(`M10 ${g(3)}H222`,'var(--red)',3,'stroke-dasharray="8 6"')+
R(248,g(b)-14,26,178-g(b)+14,'#b9bdc1','#4a4d50',3,2.5)+[1,2,3,4,5,6,7,8].map(i=>g(b)+8*i<158?L(`M262 ${g(b)+12*i}h10`,'#4a4d50',2):'').join('')+`<path d="M274 ${g(b)-15}H172L186 ${g(b)}H274z" fill="#d6d9dc" stroke="#4a4d50" stroke-width="2.5"/><path d="M274 ${y+15}H172L186 ${y}H274z" fill="#d6d9dc" stroke="#4a4d50" stroke-width="2.5"/>`+T(230,g(3)+8,'3',25,'var(--red)','middle',700)};
WIKI.pasos('mdtres',[tres('mdf',2.8,3.2,'2.8 to 3.2'),tres('acr',2.85,3.15,'2.85 to 3.15'),tres('acr',2.3,3.7,'2.3 to 3.7')],'');

FIG.mdgrueso=['-8 -8 464 412',()=>{const S=18,x=96,m=[['mdf','MDF'],['ext','Extruded'],['col','Cast']],c={mdf:['#cfa26b','#7a5326'],ext:['#5fa9d3','#1f5b80'],col:['#bfe3f5','#3d7ea6']},D=[[3,[2.8,3.2],[2.85,3.15],[2.3,3.7]],[6,[5.8,6.2],[5.7,6.3],[5,7]],[9,[8.8,9.2],0,[7.7,10.3]],[12,[11.8,12.2],[11.4,12.6],[10.4,13.6]]],tx=(v,i)=>v[0].toFixed(i==2&&v[0]%1==0?1:v[0]==2.85?2:1)+' to '+v[1].toFixed(v[1]==3.15?2:1);
return fondo(464,412)+m.map(([k,n],i)=>R(12+[0,104,246][i],4,22,18,c[k][0],c[k][1],2,2)+T(42+[0,104,246][i],20,n,19,C,'start',600)).join('')+D.map(([n,...v],j)=>{let y=44+92*j,q='';v.forEach((r,i)=>{if(!r){q+=T(x+8,y+16.5,'Extruded: no data',17,'var(--mut)','start');y+=25;return}const k=c[m[i][0]];q+=`<g opacity=".5">${R(x,y,r[1]*S,20,k[0],k[1],1,2)}</g>`+R(x,y,r[0]*S,20,k[0],k[1],1,2)+T(x+r[1]*S+8,y+16.5,tx(r,i),17,C,'start',500);y+=25});const y0=44+92*j;return T(x-14,(y0+y)/2+5,n+' mm',23,C,'end',700)+q+L(`M${x+n*S} ${y0-5}V${y}`,'var(--red)',3,'stroke-dasharray="6 4"')}).join('')}];

// kerf: 0.2 mm dibujado como 24 unidades. La línea de corte va en medio de la banda
FIG.mdkerf=['-8 -8 464 432',()=>{const K=24,w=132,y=92,q=(x,h)=>{const a=x+32;return T(x+98,18,h?'Opening':'Part',22,C,'middle',700)+(h?mat('mdf',x,y-32,196,196,3)+R(a-K/2,y-K/2,w+K,w+K,QUEMA,'none',4)+R(a+K/2,y+K/2,w-K,w-K,bg,'none',2):`<g opacity=".38">${mat('mdf',x,y-32,196,196,3)}</g>`+R(a-K/2,y-K/2,w+K,w+K,QUEMA,'none',4)+mat('mdf',a+K/2,y+K/2,w-K,w-K,2))+R(a,y,w,w,'none','#8fc0ff',1,3)+
guia(`M${a} ${y-14}V46M${a+w} ${y-14}V46`)+cota(a,52,a+w,52,'you draw 40',x+98,42,18,'var(--blue)')+(o=>guia(`M${a-o} ${y+w+(h?12:-12)}V276M${a+w+o} ${y+w+(h?12:-12)}V276`)+cota(a-o,272,a+w+o,272,h?'comes out 40.2':'comes out 39.8',x+98,297,21))(h?K/2:-K/2)};
return fondo(464,432)+q(14,0)+q(238,1)+L('M0 314H448','var(--line)',2)+mat('mdf',14,334,150,56,2)+mat('mdf',284,334,150,56,2)+R(164,334,120,56,QUEMA)+L('M224 330V396','#8fc0ff',4,'stroke-dasharray="7 5"')+t(194,370,'0.1',24)+t(254,370,'0.1',24)+t(359,370,'kerf 0.2',21,N)+T(224,414,'the line you draw',17,'var(--blue)','middle',600)}];

WIKI.pasos('mdcompensa',[
()=>R(72,54,156,92,QUEMA,'none',3)+mat('mdf',88,70,124,60,1)+R(80,62,140,76,'none','#8fc0ff',1,3)+guia('M80 58V36M220 58V36M88 134V160M212 134V160')+cota(80,41,220,41,'draw 40.2',150,29,25,'var(--blue)')+cota(88,156,212,156,'comes out 40',150,183,25),
()=>mat('mdf',30,50,240,100,3)+R(88,62,124,76,QUEMA,'none',3)+R(104,78,92,44,bg,'none',1)+R(96,70,108,60,'none','#8fc0ff',1,3)+guia('M96 66V36M204 66V36M88 134V160M212 134V160')+cota(96,41,204,41,'draw 39.8',150,29,25,'var(--blue)')+cota(88,156,212,156,'comes out 40',150,183,25)],'',1);

// 10 tiras: 11 líneas. marco de 200 de ancho
const tiras=(x,y,w,h,g)=>Array.from({length:10},(_,i)=>mat('mdf',x+i*(w/10)+g/2,y,w/10-g,h,0)).join('');
WIKI.pasos('mdtiras',[
()=>mat('mdf',52,36,238,124,3)+R(66,56,210,84,'none',RM,0,4)+L(Array.from({length:9},(_,i)=>`M${87+21*i} 56V140`).join(''),RM,4)+T(171,184,'10 strips',26,C,'middle',700),
()=>mat('mdf',30,96,240,70,3)+L('M54 108V154M80 108V154M106 108V154M132 108V154',QUEMA,5)+laser(158,74)+L('M158 76V130','#ff3b2f',5)+O(158,131,8,'#ffd84d','#f26d23',3)+fl('M190 46H232',240,46,0),
()=>mat('mdf',20,52,266,120,3)+R(38,72,230,80,bg,C,0,2)+tiras(38,72,190,80,0)+R(229,73,38,78,'#f0c63c','none',0)+fl('M226 34H122',112,34,180),
()=>mat('mdf',14,68,272,66,1)+R(104,68,92,66,'#f0c63c','none',0)+L('M20 68V134M41 68V134M62 68V134M83 68V134M104 68V134M196 68V134',MAT.mdf[1],2.5)+cota(104,101,196,101,'',0,0,0,RM)+T(150,52,'2.2',34,'var(--red)','middle',700)+T(150,172,'2.2 ÷ 11 = 0.2',31,C,'middle',700)]);

// ranura y pestaña: el mismo dibujo para la imagen y para la calculadora. Es esquema: los largos crecen con la medida pero no van a escala
const ranura=o=>{const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),w=lim((o.t||3)*4.6,16,62),l=lim(70+(o.p||15)*2.4,84,230),r=o.m=='acr'?6:1,y=104,a=212-l/2,b=212+l/2;
return fondo(464,410)+T(6,18,'Slot',22,C,'start',700)+placa(o.m,20,30,400,148,4)+R(a,y-w/2,l,w,bg,'#222',r,3)+cota(a,y-w/2-14,b,y-w/2-14,o.L,212,y-w/2-24,30,RM)+cota(b+20,y-w/2,b+20,y+w/2,o.W,b+34,y+10,30,RM,'start')+L(`M${b+4} ${y-w/2}h22M${b+4} ${y+w/2}h22`,RM,2.5)+
fl('M212 240V204',212,194,-90)+T(6,226,'Tab',22,C,'start',700)+`<path d="M20 ${312}H${a-2}V${270+r}Q${a-2} 270 ${a-2+r} 270H${b+2-r}Q${b+2} 270 ${b+2} ${270+r}V312H420V392H20z" fill="${MAT[o.m][0]}" stroke="${MAT[o.m][1]}" stroke-width="2.5"/>`+cota(a-2,336,b+2,336,o.P,212,374,30,RM)+L(`M${a-2} 314V344M${b+2} 314V344`,RM,2.5,'stroke-dasharray="3 6"')};
FIG.mdranura=['-8 -8 464 410',()=>ranura({m:'mdf',t:2.8,p:15,W:'2.8',L:'15.0',P:'15.2'})];

// corte de la ranura con la pestaña adentro
const aj=(g,s)=>()=>mat('mdf',14,92,100-g,62,1)+mat('mdf',186+g,92,100-g,62,1)+mat('mdf',114,52,72,122,2)+(g<0?R(114,92,-g,62,RM,'none',0)+R(186+g,92,-g,62,RM,'none',0):'')+(g?[[58,1],[242,-1]].map(([x,k])=>fl(`M${x} 76H${x+k*(g>0?34:26)}`,x+k*(g>0?42:36),76,k>0?0:180,'var(--red)')).join(''):'')+T(150,38,s,34,C,'middle',700);
WIKI.pasos('mdajuste',[aj(11,'+0.2'),aj(0,'0'),aj(-11,'−0.1')],'');

// distancias en lámina de 6 mm: 10 unidades por mm
FIG.mddist=['-8 -8 464 392',()=>fondo(464,392)+mat('mdf',14,6,420,240,3)+bar(134,126,30)+R(224,96,120,60,bg,C,8,2.5)+cota(14,126,104,126,'9 mm',59,112,27,RM)+t(59,154,'1.5 × t',19,RM)+guia('M164 130V186M224 158V186',N)+cota(164,182,224,182,'6 mm',194,212,27,RM)+t(194,236,'1 × t',19,RM)+guia('M104 118V52M164 118V52',N)+cota(104,48,164,48,'6 mm',134,36,27,RM)+
mat('mdf',14,282,300,60,1)+cota(334,282,334,342,'t = 6 mm',346,320,24,'var(--red)','start')+T(14,366,'sheet on edge',17,'var(--mut)','start')];

// bien a la izquierda, mal a la derecha
const par=(a,b)=>()=>a()+b()+L('M150 12V178','var(--line)',2)+bien(24,24)+mal(276,24);
WIKI.pasos('mdreglas',[
par(()=>mat('mdf',10,50,130,120,3)+R(24,74,30,72,bg,C,3)+R(96,74,30,72,bg,C,3)+cota(54,110,96,110,'',0,0,0,RM)+T(75,34,'1 × t',28,C,'middle',700),
()=>mat('mdf',160,50,130,120,3)+R(174,74,46,72,bg,C,3)+R(230,74,46,72,bg,C,3)+`<path d="M220 74H230V104L226 112L230 118V146H220V120L225 113L220 106z" fill="${QUEMA}"/>`+humo(214,70,GRIS,1)),
par(()=>`<path d="M10 50H140V170H10z" fill="${MAT.mdf[0]}" stroke="${MAT.mdf[1]}" stroke-width="2.5"/>`+bar(96,110,20)+cota(10,110,76,110,'',0,0,0,RM)+T(97,34,'1.5 × t',27,C,'middle',700),
()=>`<path d="M160 50H290V170H160V126L174 122L180 124L188 122Q178 110 188 98L178 96L172 99L160 94z" fill="${MAT.mdf[0]}" stroke="${MAT.mdf[1]}" stroke-width="2.5"/>`+O(184,110,16,OSC,'#222',3)+G(150,0,1,L('M12 98L2 90M10 112H0M12 124L2 132',RM,4))),
par(()=>mat('mdf',10,80,130,56,1)+R(47,78,56,60,bg,'none',0)+L('M47 80V136M103 80V136',QUEMA,4)+cota(47,154,103,154,'',0,0,0)+T(75,34,'1 × t',28,C,'middle',700)+cota(122,80,122,136,'',0,0,0,RM)+T(75,180,'= t',24,'var(--red)','middle',700),
()=>mat('mdf',160,80,130,56,1)+`<path d="M210 78H240L230 138H220z" fill="${bg}"/>`+L('M210 80L220 136M240 80L230 136',QUEMA,7)+humo(220,76,GRIS,1))],'');

const esq=(r)=>`<path d="M20 40H280V176H${150}${r?`V${108+r}Q150 108 ${150-r} 108`:'V108'}H20z" fill="${MAT.acr[0]}" stroke="${MAT.acr[1]}" stroke-width="3"/>`;
WIKI.pasos('mdesquina',[
()=>esq(0)+grieta(150,108,1)+ojo(150,108,17)+T(78,158,'crack',27,'var(--red)','middle',700)+mal(24,24),
()=>esq(34)+`<path d="M150 142Q150 108 116 108" fill="none" stroke="var(--grn)" stroke-width="7"/>`+fl('M112 154L132 126',137,119,-54,'var(--grn)')+T(12,180,'R 1.6 or more',19,'var(--grn)','start',700)+bien(24,24)],'',1);

// M5 en acrílico de 6: 20 unidades por mm
FIG.mdtornillo=['-8 -8 464 336',()=>fondo(464,336)+`<path d="M20 56Q80 44 140 56T260 56T380 56L440 52V236L380 232Q320 220 260 232T140 232T20 232z" fill="${MAT.acr[0]}" stroke="none"/>`+L('M20 56V232',MAT.acr[1],4)+bar(260,144,60)+O(260,144,50,ACE,'#333',3)+O(260,144,24,'#2b2b2b')+t(382,132,'screw',20,N)+t(382,164,'M5',30,N)+L('M250 144H270M260 134V154','#fff',3)+
cota(20,144,200,144,'9 mm',108,130,30,RM)+t(108,172,'1.5 × t',20,RM)+guia('M200 84V34M320 84V34')+cota(200,40,320,40,'hole 6',260,24,21)+guia('M260 160V268M20 236V268')+cota(20,264,260,264,'12 mm',140,298,30)+T(272,271,'from the center',18,'var(--red)','start',600)+T(20,40,'edge',18,'var(--mut)','start')];

const frasco=(x,c,tapa)=>`<path d="M${x-26} 96Q${x-26} 78 ${x-10} 72V56H${x+10}V72Q${x+26} 78 ${x+26} 96V168H${x-26}z" fill="${c}" stroke="#333" stroke-width="3"/>`+(tapa?R(x-13,40,26,18,'#333','none',3):''),
rota=(x,y)=>placa('acr',x,y,106,104)+grieta(x+4,y+100,.75)+grieta(x+52,y+102,.6,18);
WIKI.pasos('mdlimpia',[
()=>placa('acr',152,54,130,110)+`<path d="M22 110H122L112 164H32z" fill="${AZ}" stroke="#1a3f80" stroke-width="3"/><path d="M26 110Q36 88 54 98Q64 78 84 94Q104 84 118 110z" fill="#fff" stroke="#7fa8d8" stroke-width="3"/>`+[[60,70,8],[88,58,11],[110,76,7]].map(([x,y,r])=>O(x,y,r,'none','#7fa8d8',3)).join('')+R(196,84,60,40,'#f0c63c','#8a6d10',10,3)+fl('M186 140H252',260,140,0)+bien(24,24),
()=>frasco(84,'#dfe9f2',1)+R(60,104,48,44,'#fff','#555',3,2)+t(84,133,'70%',19,N)+rota(166,60)+T(150,30,'alcohol',26,C,'middle',600)+mal(24,24),
()=>`<path d="M58 96Q58 84 70 80H98Q110 84 110 96V168H58z" fill="${AZ}" stroke="#1a3f80" stroke-width="3"/>`+R(74,60,20,22,'#fff','#333',2,3)+`<path d="M60 40H108L104 62H72L66 76H56L62 58z" fill="${NAR}" stroke="#8a3a0c" stroke-width="3"/>`+L('M116 46L144 36M118 52H146M116 58L144 68',AZ,4,'stroke-dasharray="6 6"')+rota(166,60)+mal(24,24),
()=>`<path d="M75 116L84 140L93 116z" fill="#eee" stroke="#333" stroke-width="3"/>`+R(62,44,44,74,AZ,'#1a3f80',7,3)+R(70,62,28,34,'#ffffffcc','none',3)+`<path d="M84 148Q95 164 84 172Q73 164 84 148z" fill="${AZ}" stroke="#1a3f80" stroke-width="2"/>`+rota(166,60)+mal(24,24)],'');

// tuerca atrapada, M3: 22 unidades por mm. La lámina de arriba se ve de canto
const te=(m,x,y,w,h,cx,S,hondo,r)=>{const a=1.5*S,b=2.75*S,p=y+2.2*S,q=p+2.4*S;return`<path fill-rule="evenodd" d="M${x} ${y}H${cx-a}V${p}H${cx-b+r}Q${cx-b} ${p} ${cx-b} ${p+r}V${q-r}Q${cx-b} ${q} ${cx-b+r} ${q}H${cx-a}V${y+hondo-r}Q${cx-a} ${y+hondo} ${cx-a+r} ${y+hondo}H${cx+a-r}Q${cx+a} ${y+hondo} ${cx+a} ${y+hondo-r}V${q}H${cx+b-r}Q${cx+b} ${q} ${cx+b} ${q-r}V${p+r}Q${cx+b} ${p} ${cx+b-r} ${p}H${cx+a}V${y}H${x+w}V${y+h}H${x}z" fill="${MAT[m][0]}" stroke="${MAT[m][1]}" stroke-width="2.5"/>`};
FIG.mdtrampa=['-8 -8 464 376',()=>{const S=22,cx=190,y=96,p=y+2.2*S,q=p+2.4*S;return fondo(464,376)+te('acr',20,y,340,220,cx,S,150,6)+t(300,y+190,'Acrylic',20,N)+cota(cx-33,66,cx+33,66,'3',cx,52,32)+guia(`M${cx-33} ${y}V60M${cx+33} ${y}V60`)+cota(cx+78,p,cx+78,q,'2.4',cx+92,(p+q)/2+11,32,RM,'start')+L(`M${cx+62} ${p}h24M${cx+62} ${q}h24`,RM,2.5)+guia(`M${cx-60.5} ${q}V336M${cx+60.5} ${q}V336`)+cota(cx-60.5,332,cx+60.5,332,'5.5',cx+86,343,32,'var(--red)','start')+T(cx+48,70,'screw',19,'var(--mut)','start')+t(cx,(p+q)/2+7,'nut',21,C)}];
const jun=(d,s)=>te('acr',52,86,196,100,150,16,84,4)+(d?mat('acr',52,30+d,196,48,1)+R(126,28+d,48,52,bg,'none',0)+L(`M126 ${30+d}v48M174 ${30+d}v48`,MAT.acr[1],2.5):'')+(s||'');
WIKI.pasos('mdarma',[
()=>jun(0,tuer(94,34,86,38))+fl('M142 40Q206 60 170 112',163,120,128),
()=>jun(-14,tuer(150,86+54.4,86,37))+fl('M274 26V62',274,72,90),
()=>jun(8,tuer(150,86+54.4,86,37)+R(128,22,44,142,'#8f8f8f','#222',3,2.5)+R(112,8,76,30,OSC,'#222',4,2.5)+R(107,122,86,37,'none','#222',3,3))]);

FIG.mdpotencia=['-8 -8 464 352',()=>{const S=20,x=118,b=(m,y,v)=>mat(m,x,y,v*S,26,2)+T(x+v*S+9,y+20.5,v+' mm',21,C,'start',700);return fondo(464,352)+R(x,2,22,18,MAT.acr[0],MAT.acr[1],2,2)+T(x+30,18,'Acrylic',19,C,'start',600)+R(x+130,2,22,18,MAT.mdf[0],MAT.mdf[1],2,2)+T(x+160,18,'MDF',19,C,'start',600)+
[['40 W',6,3],['60 W',6,3],['80 to 100 W',9.5,6],['130 W',12,6]].map(([n,a,m,l],i)=>{const y=38+76*i,w=EN?['80 to','100 W']:['80 a','100 W'];return(i==2?T(0,y+24,w[0],22,C,'start',700)+T(0,y+50,w[1],22,C,'start',700):T(0,y+37,n,25,C,'start',700))+b('acr',y,a)+(l?mat('mdf',x,y+30,m*S,26,2)+`<rect x="${x+m*S}" y="${y+30}" width="${(l-m)*S}" height="26" fill="none" stroke="var(--mut)" stroke-width="2.5" stroke-dasharray="6 5"/>`+T(x+(m+l)/2*S,y+50.5,'6?',20,'var(--mut)','middle',700)+t(x+m*S/2,y+49.5,'3 mm',19,N)+T(x+l*S+9,y+50,EN?'6 at the limit':'6 al límite',18,'var(--mut)','start'):b('mdf',y+30,m))+(i<3?L(`M0 ${y+66}H448`,'var(--line)',2):'')}).join('')}];

const ficha3=(a,b,c)=>mat('mdf',20,44,266,136,3)+t(153,122,'2283',34,a?RM:'#5a3a18')+(b?[[88,84],[88,144],[218,84],[218,144]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${bg}" stroke="${b>1?RM:'#333'}" stroke-width="4"/>`).join(''):'')+(c?R(58,60,190,106,'none',RM,10,5):'');
WIKI.pasos('mdorden',[()=>ficha3(1,0,0)+laser(212,92),()=>ficha3(0,2,0)+laser(218,82),()=>ficha3(0,1,1)+laser(248,104)]);

const gota=(x,y,s=1)=>`<path class="baja" d="M${x} ${y-16*s}Q${x+13*s} ${y+3*s} ${x} ${y+11*s}Q${x-13*s} ${y+3*s} ${x} ${y-16*s}z" fill="${AZ}" stroke="#1a3f80" stroke-width="2"/>`;
WIKI.pasos('mdsolo',[
()=>P.kraken(20,62,1.25)+mat('mdf',30,20,15,154,2)+mat('mdf',180,20,104,154,5)+bar(232,72,24)+[[204,44],[260,44],[204,100],[260,100],[204,150],[260,150]].map(([x,y])=>bar(x,y,6,2)).join(''),
()=>mat('mdf',14,104,130,24,1)+`<path d="M160 104Q180 104 196 92T232 82T286 84V150Q250 154 226 148T160 128z" fill="#b98a52" stroke="#7a5326" stroke-width="3"/>`+L('M176 116H280M200 104H282M200 132H282','#7a5326',2.5)+gota(196,50,1.2)+gota(230,36,1.4)+gota(264,54,1.2)+bien(40,60)+mal(150,50),
()=>mat('mdf',12,132,196,28,1)+R(66,92,84,38,'#d9822b','#6b3b0c',5,3)+R(66,122,84,10,'#8a5a2b','none',0)+Array.from({length:16},(_,i)=>O(158+(i*17)%62,124-(i*13)%54,3.2,'#b98a52')).join('')+`<path d="M214 66L250 44H292V108H250L214 132z" fill="#444" stroke="${GRIS}" stroke-width="3"/>`+fl('M170 60H200',208,60,0)],'');

// bisagra: 3 mm de grueso y radio de 44, a 2.4 unidades por mm
FIG.mdbisagra=['-8 -8 464 380',()=>{const S=2.4,ri=44*S,ro=47*S,cx=256,cy=216;let c='';for(let i=0;i<19;i++){const x=122+11*i;c+=i%2?`M${x} 20V48M${x} 58V86`:`M${x} 10V31M${x} 37V69M${x} 75V96`}
let k='';for(let i=1;i<18;i++){const a=(180+5*i)*Math.PI/180;k+=`M${(cx+ri*Math.cos(a)).toFixed(1)} ${(cy+90+ri*Math.sin(a)).toFixed(1)}L${(cx+(ro-1)*Math.cos(a)).toFixed(1)} ${(cy+90+(ro-1)*Math.sin(a)).toFixed(1)}`}
const Y=cy+90;return fondo(464,380)+mat('mdf',8,6,432,94,2)+L(c,QUEMA,3)+fl('M224 112V150',224,160,90)+`<path d="M${cx-ro} 352V${Y}A${ro} ${ro} 0 0 1 ${cx} ${Y-ro}H434V${Y-ri}H${cx}A${ri} ${ri} 0 0 0 ${cx-ri} ${Y}V352z" fill="${MAT.mdf[0]}" stroke="${MAT.mdf[1]}" stroke-width="2.5"/>`+L(k,QUEMA,2)+O(cx,Y,5,'var(--red)')+L(`M${cx} ${Y}L${cx-ri*.707+7} ${Y-ri*.707+7}`,'var(--red)',4)+`<path d="M0 0L-13-7V7z" fill="var(--red)" transform="translate(${cx-ri*.707} ${Y-ri*.707})rotate(225)"/>`+T(cx+14,Y+2,'44 mm or more',23,'var(--red)','start',700)+T(cx+14,Y+26,'inside radius',18,'var(--mut)','start')}];

WIKI.pasos('mdmaterial',[
()=>mat('mdf',30,66,176,104,4)+bar(74,118,20)+[[48,86],[102,86],[48,150],[102,150],[150,86],[150,150],[186,86],[186,150]].map(([x,y])=>bar(x,y,5,2)).join('')+rot(236,96,38,R(-9,-66,18,96,'#f0c63c','#7a6210',2,3)+`<path d="M-9 30H9L0 52z" fill="#f3d3bf" stroke="#7a6210" stroke-width="3"/><path d="M-3 44H3L0 52z" fill="#222"/>`),
()=>placa('acr',52,28,196,106,8)+t(150,98,'2283',52,AM)+R(38,134,224,20,'#33373b',GRIS,4,3)+L('M60 40H110','#fff',5),
()=>P.viga(20,146,260,26)+R(116,30,14,116,'#8ec9e855','#4a5a66',2,3)+[52,120].map(y=>R(108,y,30,9,OSC,'#222',2,2)).join('')+O(210,74,30,'#f0c63c','#7a6210',4)+L('M188 56Q210 74 188 94M232 56Q210 74 232 94','#7a6210',3)+fl('M170 74H158',148,74,180,'var(--red)')+bien(40,40)],'');

// calculadora
if(!document.getElementById('ranura-css')){const s=document.createElement('style');s.id='ranura-css';s.textContent='.ran .mandos{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:end}.ran .mandos label{font-size:16px;line-height:1.2}.ran .leer input{width:100%}.ran .leer input[aria-invalid=true]{border-color:var(--red)}.ran .casos button{min-height:48px}.ran .casos button:disabled{opacity:.5;cursor:not-allowed;text-decoration:line-through}.ran .casos{margin:4px 0 14px}.ran p.pista{margin:0 0 14px}.ran>svg{display:block;width:100%;max-width:480px;height:auto;margin-top:14px}.ran .veredicto b{font-size:26px}';document.head.append(s)}
vista('ranura',tb=>{const f=cells(tb).map(c=>[c[0].textContent.trim(),c[1].textContent.trim().replace('−','-')]),fit=f.slice(3,6).map(([n,v])=>[n.split(',')[0],+v]);let m='mdf',q=0;
const X=EN?{t:'Sheet, measured',k:'Kerf',p:'Tab you want',mat:'Material',fit:'How it fits',mdf:'MDF',acr:'Acrylic',why:'In acrylic there is no press fit: it doesn’t squeeze, it cracks.',s:'Draw the slot',b:'Draw the tab',by:'wide',lg:'long',bad:(n,a,b)=>`${n}: type a number from ${a} to ${b} mm.`,ojo:'In acrylic use Slides. Snug can jam and crack.',fl:'The tab is narrower than the sheet is thick: it can break. Make it wider.',k0:'Kerf 0 is only for when the shop already compensates it.',tb:'See where each number comes from',mm:'mm'}:
{t:'Lámina, medida',k:'Kerf',p:'Pestaña que quieres',mat:'Material',fit:'Cómo entra',mdf:'MDF',acr:'Acrílico',why:'En acrílico no hay a presión: no se aplasta, se agrieta.',s:'Dibuja la ranura',b:'Dibuja la pestaña',by:'de ancho',lg:'de largo',bad:(n,a,b)=>`${n}: escribe un número de ${a} a ${b} mm.`,ojo:'En acrílico usa Desliza. Justa se puede atorar y agrietar.',fl:'La pestaña es más angosta que el grueso de la lámina: se puede romper. Hazla más ancha.',k0:'Kerf 0 solo si el taller ya lo compensa.',tb:'Ver de dónde sale cada número',mm:'mm'};
const LIM={t:[1.5,20],k:[0,.8],p:[3,300]},inp=(id,v)=>`<div><label for="ran-${id}">${X[id]}, mm</label><div class="leer"><input id="ran-${id}" inputmode="decimal" enterkeyhint="done" autocomplete="off" spellcheck="false" maxlength="6" value="${v}"></div></div>`,
d=el('bat ran',`<div class="mandos">${inp('t',f[0][1])}${inp('k',f[1][1])}${inp('p',f[2][1])}</div><p class="mut" style="margin:16px 0 0" id="ran-m">${X.mat}</p><div class="casos mt" role="group" aria-labelledby="ran-m">${['mdf','acr'].map(x=>`<button type="button" data-m="${x}">${X[x]}</button>`).join('')}</div><p class="mut" style="margin:0" id="ran-f">${X.fit}</p><div class="casos ft" role="group" aria-labelledby="ran-f" aria-describedby="ran-w">${fit.map(([n,v],i)=>`<button type="button" data-q="${i}">${n} ${v>0?'+':v<0?'−':''}${Math.abs(v)}</button>`).join('')}</div><p class="pista" id="ran-w"></p><div class="veredicto" role="status"></div><svg viewBox="-8 -8 464 410" aria-hidden="true"></svg>`),$=s=>d.querySelector(s),
num=v=>{const r=Math.round(v*100)/100;return Number.isInteger(r*10)||Math.abs(r*10-Math.round(r*10))<1e-9?r.toFixed(1):r.toFixed(2)},
go=()=>{const v={},mal=[];for(const id in LIM){const i=$('#ran-'+id),s=i.value.trim().replace(',','.'),n=/^(\d+\.?\d*|\.\d+)$/.test(s)?+s:NaN,ok=n>=LIM[id][0]&&n<=LIM[id][1];v[id]=n;i.setAttribute('aria-invalid',!ok);if(!ok)mal.push(X.bad(X[id],...LIM[id]))}
if(m=='acr'&&fit[q][1]<0)q=0;d.querySelectorAll('.mt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));d.querySelectorAll('.ft button').forEach((b,i)=>{b.disabled=m=='acr'&&fit[i][1]<0;b.setAttribute('aria-pressed',i==q)});$('#ran-w').textContent=m=='acr'?X.why:'';
const c=fit[q][1],W=num(v.t+c-v.k),Lg=num(v.p+c-v.k),Pt=num(v.p+v.k),av=[m=='acr'&&!c&&X.ojo,v.p<v.t&&X.fl,!v.k&&X.k0].filter(Boolean);d.dataset.k=mal.length?'mal':av.length?'casi':'bien';
$('.veredicto').innerHTML=mal.length?`<span>${mal.join('<br>')}</span>`:`<span>${X.s}</span><b>${W} ${X.by} × ${Lg} ${X.lg}</b><span>${X.b}</span><b>${Pt} ${X.by}</b>${av.map(x=>`<span>${x}</span>`).join('')}`;
d.querySelector('svg').innerHTML=mal.length?ranura({m,W:'?',L:'?',P:'?'}):ranura({m,t:v.t,p:v.p,W,L:Lg,P:Pt})};
d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.m)m=b.dataset.m;if(b.dataset.q)q=+b.dataset.q;go()});d.addEventListener('input',go);d.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('input'))e.target.blur()});
document.querySelector('svg[data-fig=mdranura]')?.closest('figure').remove();tb.before(d);const g=document.createElement('details'),w=document.createElement('div');g.innerHTML=`<summary>${X.tb}</summary>`;w.className='scroll tabla';tb.replaceWith(g);w.append(tb);g.append(w);go()});
WIKI.pinta();
}
