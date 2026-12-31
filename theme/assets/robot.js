// Mapas generales del robot: 2026 (roboRIO) y 2027 (Systemcore). IDs de Laguna, commit bf1bb33; 2027, Systemcore_Playground.
// Tres capas, .cap-e energía, .cap-c CAN, .cap-r red; la vista "robot" prende una a la vez. data-p une cada pieza con su renglón de la tabla.
{
const {R,T,L,F,C,P,FIG,ES,tr,vista,cells,EN}=WIKI,{O,t}=P,ROJO='#cf2e22',NEG='var(--blk)',CAN='var(--can)',RED='var(--blue)';
Object.assign(ES,{"Swerve, on the CANivore bus":"Swerve, en el bus de la CANivore","Front left":"Adelante izq.","Front right":"Adelante der.","Back left":"Atrás izq.","Back right":"Atrás der.","Drive":"Avance","Steer":"Giro","Mechanisms, on the roboRIO bus":"Mecanismos, en el bus del roboRIO","S2 free":"S2 libre","Mechanisms, one port per job":"Mecanismos, un puerto por función","Pivots":"Pivotes","Rollers":"Rodillos","Pigeon 2":"Pigeon 2","Main breaker":"Interruptor","Switch":"Switch","LEDs, WLED":"LEDs, WLED","Arducam":"Arducam","coprocessor":"coprocesador","Radio":"Radio","Gyro":"Giroscopio","Robot light":"Luz del robot","Proposal":"Propuesta","LEDs":"LEDs","Pneumatics":"Neumática","if used":"si se usa","Limelight":"Limelight","To every motor":"A cada motor","Kicker":"Kicker","roller":"rodillo"});
const cap=(k,b)=>`<g class="cap-${k}">${b}</g>`,pz=(k,b)=>`<g class="pz" data-p="${k}">${b}</g>`,
// cada cable lleva un borde del color del fondo, para que se vea cuál pasa por encima
e=(d,w=6,c=ROJO)=>L(d,'var(--soft)',w+6)+L(d,c,w)+(c==ROJO?F(d,Math.max(2,w*.35)):''),
can=d=>L(d,'var(--soft)',14)+L(d,'#61a244',9)+L(d,'#e6ca3a',4),
net=d=>L(d,'var(--soft)',11)+L(d,RED,5)+F(d,2),
hilo=d=>L(d,'var(--soft)',11)+L(d,'#61a244',7)+L(d,'#e6ca3a',3),
chip=(x,y,s)=>R(x,y,34,24,'#1b7a3c','#fff',5,2)+t(x+17,y+17.5,s,16),
can2=d=>L(d,'#61a244',9)+L(d,'#e6ca3a',4),
tit=(y,s,x=14)=>T(x,y,s,21,C,'start',600),
hoja=(x,y,w,h)=>R(x,y,w,h,'var(--bg)','var(--line)',10,2),
marca=(x,y,s,c)=>{const w=tr(s).length*8.4+16;return R(x,y,w,24,c,'none',12)+t(x+w/2,y+17,s,15,c=='#f0c63c'?'#000':'#fff')};
const modulo=(x,y,n,d,s,c)=>hoja(x,y,130,186)+T(x+65,y+24,n,18,C,'middle',600)+[[d,'Drive',36],[s,'Steer',86]].map(([i,k,dy])=>P.talon(x+4,y+dy+2,.72)+P.id(x+102,y+dy+15,i)+T(x+102,y+dy+43,k,14)).join('')+P.cancoder(x+22,y+137,.6)+P.id(x+102,y+157,c)+T(x+68,y+163,'E',15,'var(--mut)');
const mec=(x,y,n,ms,p)=>hoja(x,y,176,148)+(p?chip(x+5,y+6,p):'')+T(x+(p?107:88),y+24,n,p?17:18,C,'middle',600)+ms.map(([f,i,rev,n2],k)=>{const Y=y+36+54*k+(ms.length==1?26:0);return P[f](x+8,Y,.84)+P.id(x+136,Y+(n2?14:24),i,rev)+(n2?T(x+136,Y+44,n2,14):'')}).join('');
// lap: swerve y mecanismos pasan a la derecha (o corre las x) y los cables llegan por el pasillo de en medio
const mapa=(sc,lap)=>()=>{const o=lap?676:0,a=lap?40:sc?636:612,b=a+(sc?298:286),iz=sc?-30:-4,xs=[14,153,292,431].map(x=>x+o),xm=[14,197,380].map(x=>x+o),fin=b+(sc?364:356);
return R(sc?-42:-16,-8,lap?(sc?1300:1274):sc?618:592,lap?(sc?734:714):sc?1308:1272,'var(--soft)','none',12)+
cap('e',e(sc?'M16 286H4V14H202V112H216':'M16 286H4V14H202V130H226',4)+e('M16 296H11V4H482V34',4)+
 e(lap?`M12 100H${iz}V${fin}H${o+468}M${o-4} ${fin}V${a+232}H${o+496}`:`M12 100H${iz}V${fin}H468M${iz} ${a+232}H496`,9)+xs.map(x=>L(`M${x+65} ${a+232}V${a+216}`,ROJO,6)).join('')+xm.map(x=>L(`M${x+88} ${fin}V${fin-16}`,ROJO,6)).join('')+
 e('M107 480V434H140V460H156',9)+e('M220 460H236V394H122V360',9)+e('M34 480V410H140V360',9,NEG)+T(o+562,a+254,'Power to every motor',15,'var(--mut)','end'))+
cap('r',net(sc?'M386 96H440':'M338 60V46H440')+(sc?net('M474 146V178H432V262H446')+net('M460 146V166H424V336H446')+L('M274 157V218H414V414H446','var(--soft)',9)+L('M274 157V218H414V414H446',C,3,'stroke-dasharray="8 5"'):net('M482 146V190')+net('M434 230V262H446')+net('M424 230V338H446')+net('M414 230V414H446')))+
cap('c',L(sc?'M330 157V236':'M330 190V236','var(--soft)',11)+L(sc?'M330 157V236':'M330 190V236',C,5)+T(340,sc?206:218,'USB',15,'var(--mut)','start')+
 can(lap?`M382 254H398V572H${o-(sc?56:42)}V${a+20}H${xs[3]+65}M398 512H440`:`M382 254H398V${a+20}M${xs[0]+65} ${a+20}H${xs[3]+65}M398 512H440`)+xs.map(x=>can2(`M${x+65} ${a+20}V${a+34}`)).join('')+
 (sc?[[369,24,242,590,-17,30,2],[350,35,253,601,-6,19,1],[312,46,264,612,5,8,0]].map(([px,py,lx,ly,mx,my,k])=>hilo(lap?`M${px} 70V${py}H${lx}V${ly+10}H${o-41+11*(2-k)}V${b+38-my}H${xm[k]+88}V${b+50}`:`M${px} 70V${py}H${lx}V${ly}H${mx}V${b+my}H${xm[k]+88}V${b+50}`)).join('')+hilo('M60 356V378H190V130H210'):can(lap?`M254 192V604H${o-23}V${b+20}H${xm[2]+88}`:`M254 192V586H6V${b+20}H${xm[2]+88}`)+xm.map(x=>can2(`M${x+88} ${b+20}V${b+34}`)).join('')))+
pz('pdh',P.pdh(14,30,.66))+pz('bateria',P.mk(16,482,.6))+pz('principal',P.principal(148,430,.66)+T(187,512,'Main breaker',16))+
pz('control',sc?P.sc(206,62,.95):P.rio(226,54,1))+pz('canivore',P.canivore(270,236,1))+pz('radio',P.vh(440,34,1))+
(sc?'':pz('switch',P.red5(414,190,1)+P.dud(552,192)))+
pz('limelight',P.limelight(450,242,.9)+T(489,300,'Limelight',16,C,'middle',600))+
pz('camara',P.camara(468,316,.95)+T(489,376,'Arducam',16,C,'middle',600))+
pz('leds',(sc?'':P.wled(450,394,.9))+P.tira(sc?450:508,sc?406:402,sc?5:3,.85)+T(496,450,sc?'LEDs':'LEDs, WLED',16,C,'middle',600))+
pz('pigeon',P.pigeon(436,480,.98)+P.id(530,512,22))+
(sc?pz('control',marca(344,148,'Changes','#1b7a3c')+chip(173,250,'S0')+T(378,42,'S2 free',16,C,'start',600))+pz('leds',marca(500,380,'Changes','#1b7a3c'))+pz('limelight',marca(500,220,'Changes','#1b7a3c')):'')+
(sc?pz('ph',`<rect x="${276}" y="392" width="112" height="96" rx="8" fill="none" stroke="${C}" stroke-width="2.5" stroke-dasharray="7 6"/>`+T(342,420,'REV PH',17,C,'middle',600)+T(332,444,'Pneumatics',16)+T(332,466,'if used',16,'var(--mut)')+chip(284,380,'S0')):'')+
tit(a,'Swerve, on the CANivore bus',o+14)+pz('swerve',modulo(xs[0],a+34,'Front left',10,11,20)+modulo(xs[1],a+34,'Front right',13,12,21)+modulo(xs[2],a+34,'Back left',15,14,18)+modulo(xs[3],a+34,'Back right',16,17,19))+
tit(sc?b-6:b,sc?'Mechanisms, one port per job':'Mechanisms, on the roboRIO bus',o+14)+
(sc?pz('intake',mec(xm[0],b+46,'Intake, pivots',[['talon',23],['talon',30]],'S1')+mec(xm[0],b+200,'Intake, rollers',[['talon',31],['talon',33]],'S1'))+pz('shooter',mec(xm[1],b+46,'Shooter',[['talon',27],['talon',29]],'S3'))+pz('torreta',mec(xm[1],b+200,'Turret',[['talon',25]],'S3'))+pz('kicker',mec(xm[2],b+46,'Kicker',[['talon',26],['neo',32,1,'SPARK MAX']],'S4'))+pz('spindexer',mec(xm[2],b+200,'Spindexer',[['vortex',28,1]],'S4')):
pz('intake',mec(xm[0],b+34,'Intake, pivots',[['talon',23],['talon',30]])+mec(xm[1],b+34,'Intake, rollers',[['talon',31],['talon',33]]))+pz('shooter',mec(xm[2],b+34,'Shooter',[['talon',27],['talon',29]]))+
pz('kicker',mec(xm[0],b+192,'Kicker',[['talon',26],['neo',32,1,'SPARK MAX']]))+pz('torreta',mec(xm[1],b+192,'Turret',[['talon',25]]))+pz('spindexer',mec(xm[2],b+192,'Spindexer',[['vortex',28,1]])))};
Object.assign(ES,{"Power to every motor":"Corriente a cada motor","Changes":"Cambia","Intake, pivots":"Intake, pivotes","Intake, rollers":"Intake, rodillos"});
FIG.robot2026=['-16 -8 592 1272',mapa(0)];FIG.robot2027=['-42 -8 618 1308',mapa(1)];
WIKI.forma('robot2026',{lap:['-16 -8 1274 714',mapa(0,1)]});WIKI.forma('robot2027',{lap:['-42 -8 1300 734',mapa(1,1)]});WIKI.pinta();
// vista "robot": botones para ver una capa a la vez, y al tocar una pieza sale su renglón de la tabla
const ORDEN=[['bateria','principal','pdh','control','radio','switch','canivore','pigeon','swerve','intake','shooter','kicker','torreta','spindexer','limelight','camara','leds'],
['bateria','principal','pdh','control','radio','canivore','pigeon','swerve','intake','shooter','kicker','torreta','spindexer','limelight','camara','leds','ph']];
vista('robot',tb=>{const sec=tb.closest('section'),fig=sec.querySelector('figure'),svg=fig.querySelector('svg'),filas=cells(tb),llaves=ORDEN[+(svg.dataset.fig=='robot2027')];
const bot=document.createElement('div');bot.className='casos';bot.setAttribute('role','group');bot.setAttribute('aria-label',EN?'What to show':'Qué ver');
bot.innerHTML=[['',EN?'All':'Todo'],['e',EN?'Power':'Energía'],['c','CAN'],['r',EN?'Network':'Red']].map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
const ficha=document.createElement('div');ficha.className='ficha';ficha.setAttribute('role','status');const hint=ficha.innerHTML=`<p class="mut">${EN?'Tap a part of the drawing.':'Toca una pieza del dibujo.'}</p>`;
fig.before(bot);fig.after(ficha);svg.setAttribute('role','group');
bot.onclick=e=>{const b=e.target.closest('button');if(!b)return;svg.dataset.capa=b.dataset.k;for(const x of bot.children)x.setAttribute('aria-pressed',x==b)};
const ver=k=>{const f=filas[llaves.indexOf(k)];if(!f)return;for(const g of svg.querySelectorAll('.pz')){const s=g.dataset.p==k;g.classList.toggle('esta',s);g.setAttribute('aria-pressed',s)}
ficha.classList.add('abre');ficha.innerHTML=`<button type="button" class="cierra" aria-label="${EN?'Close':'Cerrar'}">✕</button><h3>${f[0].textContent}</h3><p>${f[1].innerHTML}</p><p>${EN?'Guide':'Guía'}: ${f[2].innerHTML}</p>`};
ficha.onclick=e=>{if(!e.target.closest('.cierra'))return;ficha.classList.remove('abre');ficha.innerHTML=hint;const g=svg.querySelector('.esta[tabindex]');for(const x of svg.querySelectorAll('.esta')){x.classList.remove('esta');x.setAttribute('aria-pressed','false')}g?.focus({preventScroll:true})};
const prepara=()=>{const vistos=new Set;for(const g of svg.querySelectorAll('.pz')){const k=g.dataset.p,f=filas[llaves.indexOf(k)];if(!f)continue;g.setAttribute('role','button');g.setAttribute('aria-label',f[0].textContent);g.setAttribute('aria-pressed','false');if(!vistos.has(k)){g.tabIndex=0;vistos.add(k)}
g.onclick=()=>ver(k);g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();ver(k)}}}};prepara();
// si cambia el ancho se dibuja otra vez: las piezas vuelven a responder
svg.addEventListener('dibujado',()=>{prepara();ficha.classList.remove('abre');ficha.innerHTML=hint});
const caja=document.createElement('details');caja.innerHTML=`<summary>${EN?'See everything in a table':'Ver todo en una tabla'}</summary><div class="scroll tabla"></div>`;tb.before(caja);caja.lastChild.append(tb)});
}
