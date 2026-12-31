// Dibujos de la página Pits: pasos y el flujo de fallas comunes. Las respuestas del flujo son las mismas de la tabla que sigue.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,cab,par,cincho,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,AZ,GRIS}=P;
Object.assign(ES,{"Yes":"Sí","No":"No","It won’t turn on?":"¿No enciende?","It restarts|when hit?":"¿Se reinicia con|los golpes?","It loses|communication?":"¿Pierde|comunicación?","Several motors|don’t respond?":"¿Varios motores|no responden?","Only one motor|doesn’t respond?":"¿Un solo motor|no responde?","Hurakán shoots|crooked?":"¿Hurakán tira|chueco?","Direction feels|rotated?":"¿La dirección se|siente girada?","The same thing|comes loose?":"¿Lo mismo se|afloja siempre?",
"SB50, main breaker|and its lugs":"SB50, interruptor|y sus terminales","Loose lugs: battery|or main breaker":"Terminales flojas:|batería o interruptor","Network cable|and radio power":"Cable de red y|corriente del radio","CAN wire after the|last one that works":"Cable CAN después|del último que sirve","Its light, breaker|and CAN wires":"Su luz, su breaker|y sus cables CAN","Turret not centered|or dirty camera":"Torreta sin centrar|o cámara sucia","Point it forward|and press Start":"Apúntalo al frente|y presiona Start","Locknut or|threadlocker":"Tuerca de seguridad|o fijador","Wiring":"Cables","Batteries":"Baterías","Diagnosis":"Diagnóstico","CAN":"CAN","Radio":"Radio","Code":"Código","Controls":"Controles","Screws":"Tornillos","None of these?":"¿Nada de esto?","Answer yes or no,|one at a time":"Contesta sí o no,|una por una","START":"INICIO"});
// una pregunta por renglón: sí manda a la derecha, no baja. ícono, pregunta, qué revisar, guía y su dirección
const Q=[[()=>P.principal(10,14,.46),'It won’t turn on?','SB50, main breaker|and its lugs','Wiring','cables/'],
[()=>P.mk(12,14,.27),'It restarts|when hit?','Loose lugs: battery|or main breaker','Batteries','baterias/'],
[()=>P.vh(18,9,.45),'It loses|communication?','Network cable|and radio power','Radio','electronica/radio/'],
[()=>P.talon(6,6,.42)+P.talon(20,30,.42),'Several motors|don’t respond?','CAN wire after the|last one that works','CAN','can/'],
[()=>P.talon(6,16,.56),'Only one motor|doesn’t respond?','Its light, breaker|and CAN wires','CAN','can/'],
[()=>O(38,34,22,'#1b1b1d','#8c8c8c',3)+L('M38 34L62 12',NAR,8),'Hurakán shoots|crooked?','Turret not centered|or dirty camera','Code','codigo/'],
[()=>R(20,14,36,36,'none',C,5,4)+fl('M38 44V26',38,18,-90)+L('M8 40Q4 58 24 60',AZ,4),'Direction feels|rotated?','Point it forward|and press Start','Controls','codigo/'],
[()=>`<path d="M38 10l22 12v24l-22 12-22-12V22z" fill="#8f8f8f" stroke="${C}" stroke-width="3"/>`+O(38,34,10,'var(--bg)',C,3),'The same thing|comes loose?','Locknut or|threadlocker','Screws','tornillos/']],
base=()=>{const b=document.body.dataset.base||'.';return b+'/'+(WIKI.EN&&!/(^|\/)en\/?$/.test(b)?'en/':'')},
ren=(x,y,s,z,c,w=600)=>tr(s).split('|').map((l,i,a)=>`<text x="${x}" y="${y+(i-(a.length-1)/2)*(z+4)+z*.35}" font-size="${z}" fill="${c}" font-weight="${w}">${l}</text>`).join('');
const H=112,pregunta=([ic,q,a,g,u],y,sigue=1)=>(sigue?L(`M118 ${y+76}V${y+H}`,C,4)+`<path d="M110 ${y+H-12}l8 12 8-12z" fill="${C}"/>`+T(130,y+100,'No',17,C,'start',600):'')+L(`M236 ${y+38}H262`,'var(--red)',4)+`<path d="M258 ${y+30}l12 8-12 8z" fill="var(--red)"/>`+T(250,y+26,'Yes',16,'var(--red)','middle',600)+
R(0,y,236,76,'var(--bg)',C,12,3)+`<g transform="translate(2 ${y+4})">${ic()}</g>`+ren(80,y+38,q,18,C)+
`<a href="${base()}${u}" aria-label="${tr(a).replace('|',' ')}: ${tr(g)}">${R(270,y,178,86,'var(--hero)','none',12)}${ren(281,y+30,a,16.5,'var(--heroink)',500)}<text x="281" y="${y+74}" font-size="17" font-weight="600" fill="var(--heroink)" text-decoration="underline">${tr(g)} ›</text></a>`,
ninguna=y=>R(0,y,236,76,'var(--bg)',C,12,3)+ren(20,y+38,'None of these?',20,C)+L(`M236 ${y+38}H262`,C,4)+`<path d="M258 ${y+30}l12 8-12 8z" fill="${C}"/><a href="${base()}electronica/diagnostico/" aria-label="${tr('Diagnosis')}">${R(270,y,178,76,'#2f6fd6','none',12)}<text x="359" y="${y+45}" font-size="20" font-weight="600" fill="#fff" text-anchor="middle" text-decoration="underline">${tr('Diagnosis')} ›</text></a>`;
FIG.flujofallas=['-8 -8 464 990',()=>fondo(464,990)+Q.map((q,i)=>pregunta(q,6+H*i)).join('')+ninguna(6+H*8)];
// en laptop, cuatro preguntas a la izquierda y las demás a la derecha
WIKI.forma('flujofallas',{lap:['-8 -8 1000 560',()=>fondo(1000,560)+Q.slice(0,4).map((q,i)=>pregunta(q,6+H*i,i<3)).join('')+
L(`M118 ${6+H*3+76}V${H*4+34}H492V44H514`,C,4)+`<path d="M512 36l12 8-12 8z" fill="${C}"/>`+T(130,6+H*3+100,'No',17,C,'start',600)+
`<g transform="translate(528)">${Q.slice(4).map((q,i)=>pregunta(q,6+H*i)).join('')+ninguna(6+H*4)}</g>`]});
WIKI.pasos('regreso',[
()=>`<path d="M24 34H150Q162 34 162 46V96Q162 108 150 108H84L58 132V108H36Q24 108 24 96V46Q24 34 36 34z" fill="#fff" stroke="#333" stroke-width="4"/>`+t(93,86,'?',44,'#111')+R(188,96,92,36,ROJO,'#fff',5,3)+[206,262].map(x=>O(x,138,14,'#333','#111',3)).join(''),
()=>R(20,92,150,52,'#8f8f8f','#444',7,4)+[52,138].map(x=>O(x,150,19,'#333','#111',4)).join('')+P.mk(196,54,.5)+fl('M190 40Q150 24 112 62',106,72,122),
()=>[30,112,194].map((x,k)=>R(x,30,76,130,'#fff','#333',6,4)+[0,1,2,3].map(i=>L(`M${x+10} ${56+27*i}l6 6 11-13`,'#1b7a3c',4.5)+L(`M${x+36} ${56+27*i}H${x+64}`,'#555',4.5)).join('')).join(''),
()=>P.talon(20,62,1.3)+`<g transform="translate(206 40)rotate(28)">${R(0,20,20,100,GRIS,'#333',6,3)}<path d="M-12-8Q-18 22 10 28Q38 22 32-8L20 4H0z" fill="${GRIS}" stroke="#333" stroke-width="3"/></g>`,
()=>R(76,48,148,50,ROJO,'#fff',7,4)+t(150,82,'2283',26)+[104,196].map(x=>`<g class="gira">${O(x,112,20,'#333','#bbb',4)}${L(`M${x-14} 112h28M${x} 98v28`,'#bbb',4)}</g>`).join('')+R(126,100,48,72,'#a87644','#5a3a10',3,3)+L('M20 174H280',C,5)]);
WIKI.pasos('encero',[
()=>O(150,100,64,'#1b1b1d','#8c8c8c',5)+R(140,16,20,70,NAR,'#7a3a00',4,3)+L('M150 6V28','var(--grn)',8)+L('M130 176L150 164L170 176','none',1)+t(150,122,'0°',34),
()=>R(30,60,150,70,'#8f8f8f','#444',7,4)+[62,148].map(x=>O(x,142,20,'#333','#111',4)).join('')+`<g transform="translate(178 112)">${L('M0 0L78 38',NAR,12)}${O(82,40,13,'#333','#bbb',4)}</g>`+fl('M236 56V100',236,108,90),
()=>P.principal(20,48,1)+R(180,64,96,64,'#1b1b1d','#8c8c8c',10,4)+O(204,96,12,'#555','#999',3)+O(252,96,12,'#555','#999',3)+fl('M228 56V30',228,22,-90)]);
WIKI.pasos('roto',[
()=>R(20,40,108,70,ROJO,'#fff',7,3)+R(172,40,108,70,'#2f6fd6','#fff',7,3).replace('#2f6fd6',ROJO)+t(74,86,'2283',26)+t(226,86,'?',34)+fl('M100 140H196',204,140),
()=>`<path d="M40 74L104 46V134L40 108z" fill="${NAR}" stroke="#7a3a00" stroke-width="4"/>`+R(24,74,20,36,NAR,'#7a3a00',4,4)+[0,1,2].map(i=>L(`M${128+22*i} ${70-10*i}q14 ${20+10*i} 0 ${40+20*i}`,AZ,6)).join('')+P.talon(204,66,.9),
()=>R(80,18,140,156,'#fff','#333',8,4)+t(150,66,'I104',34,'#111')+L('M104 92H196M104 114H196','#555',5)+P.bien(150,146)],'');
WIKI.pinta();
}
