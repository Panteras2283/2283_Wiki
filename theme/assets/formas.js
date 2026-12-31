// Dibujos de figuras.js acomodados para el celular: los que miden más de 800 de ancho ahí salían cortados o con letra muy chica.
// WIKI.forma(nombre, {cel:[viewBox, función]}). El dibujo de laptop y el PNG de GitHub siguen siendo los de FIG.
// Se carga solo en las páginas que los usan: ver FORMAS en hooks.py.
{
const {R,T,L,F,C,FIG,ES,tr,fondo,forma,CURVA,tw,box}=WIKI,V='var(--bg)',MUT='var(--mut)';
const punta=(x,y,g=0)=>`<path d="M-9-10L9 0L-9 10z" transform="translate(${x} ${y})rotate(${g})" fill="currentColor"/>`,
flecha=(d,x,y,g=0)=>L(d,C,5)+F(d,3)+punta(x,y,g),
caja=(x,y,w,t,u,h=84)=>R(x,y,w,h,V,C,10,3)+T(x+w/2,y+(u?35:h/2+7),t,20,C,'middle',600)+(u?T(x+w/2,y+61,u,17):''),
// renglones: parte un texto en líneas donde lleva |
renglones=(x,y,s,z,c,a='middle')=>tr(s).split('|').map((l,i,n)=>`<text x="${x}" y="${y+(i-(n.length-1)/2)*(z+4)+z*.35}" font-size="${z}" fill="${c}" font-weight="600" text-anchor="${a}">${l}</text>`).join(''),
sinFondo=n=>FIG[n][1]().replace(/^<rect[^>]*>(<\/rect>)?/,''),
// un pedazo del dibujo original: x, y, ancho y alto que se ven, y en dónde va
pedazo=(b,x,y,w,h,X,Y)=>`<svg x="${X}" y="${Y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" style="width:${w}px;height:${h}px;border-radius:0;background:none;margin:0">${b}</svg>`,
// dos mitades que iban lado a lado, una sobre otra
mitades=(n,h,a,b)=>['-8 -8 468 '+2*h,()=>{const s=sinFondo(n);return fondo(468,2*h)+pedazo(s,a,-8,468,h,-8,-8)+pedazo(s,b,-8,468,h,-8,h-8)+L(`M12 ${h-8}H440`,'var(--line)',2)}];
Object.assign(ES,{"Fix that|first":"Repara eso|primero","Turn it off,|tie it down, play":"Apágalo, amárralo|y juega","encoders 18-21, gyro 22":"encoders 18-21, giroscopio 22","CAN bus S1,|one daisy chain":"Bus CAN S1,|una sola cadena","Radio|power":"Energía|del radio","Left half":"Mitad izquierda","Right half":"Mitad derecha"});

// Baterías
forma('levanta',{cel:mitades('levanta',296,-14,456)});
forma('borne',{cel:mitades('borne',296,-4,456)});
forma('voltaje',{cel:['-8 -8 464 386',()=>{const y=v=>14+(13.5-v)*36,z=(a,b,c)=>R(44,y(b),58,(b-a)*36,c,'none',0),m=(v,h,t,u)=>L(`M102 ${y(v)}H124L146 ${h}H160`,C,3)+T(170,h+2,t,21,C,'start',600)+T(170,h+24,u,18,C,'start');
return fondo(464,386)+z(4,4.5,'#222')+z(4.5,6.75,'#cf2e22')+z(6.75,12.5,'#8f8f8f')+z(12.5,12.7,'#f0c63c')+z(12.7,13.5,'#39a35c')+m(13.1,28,'12.7 – 13.5 V','Charged')+m(12.5,96,'12.5 V','Swap it')+m(6.75,y(6.75),'6.75 V','Motors cut out')+m(4.5,y(4.5),'4.5 V','Restarts')+
`<path d="M12 ${y(12.9)-13}v26l26-13z" fill="${C}"/>`+T(440,34,'At rest',17,MUT,'end')+T(440,y(4.5)+2,'Under load',17,MUT,'end')}]});

// Pits
forma('cero',{cel:mitades('cero',276,-4,464)});
forma('vuelta',{cel:['-8 -8 464 456',()=>fondo(464,456)+[[0,2,'Swap','Battery in','#3f7fe0'],[2,7,'Check','Everyone, their list','#f0c63c'],[7,14,'Fix','The most important first','#cf2e22'],[14,18,'Test','Every mechanism','#39a35c'],[18,20,'Go','To queue','#8f8f8f']].map(([a,b,n,u,c])=>{const y=10+a*21,h=(b-a)*21,k=y+h/2;return R(84,y+1,48,h-2,c,'none',4)+T(74,y+(a?6:12),a+' min',17,C,'end')+T(152,k-3,n,20,C,'start',600)+T(152,k+18,u,17,C,'start')}).join('')+T(74,436,'20 min',17,C,'end')]});
forma('equipo',{cel:['-8 -8 464 404',()=>{const K=(x,y,t,u)=>R(x,y,218,84,V,C,8,3)+T(x+109,y+36,t,20,C,'middle',600)+T(x+109,y+62,u,16),s=sinFondo('equipo');
return fondo(464,404)+L('M109 300V96H150M339 300V96H298',MUT,3,'stroke-dasharray="4 9"')+pedazo(s,362,46,196,200,126,0)+K(0,208,'Mechanical','Screws, chains, bumpers')+K(230,208,'Programming','Code, auto, laptop')+K(0,304,'Electrical','Battery, wires, lights')+K(230,304,'Pit lead','Time and final yes')}]});
forma('decide',{cel:['-8 -8 464 332',()=>{const D=(y,s,f,c,t)=>flecha(`M236 ${y+38}H262`,270,y+38)+T(252,y+24,'No',17,C,'middle',600)+R(284,y,164,76,c,C,8,3)+renglones(366,y+38,s,17,t);
return fondo(464,332)+flecha('M118 76V104',118,112,90)+T(136,104,'Yes',18,C,'start',600)+flecha('M118 200V228',118,236,90)+T(136,228,'Yes',18,C,'start',600)+
R(0,0,236,76,V,C,8,3)+T(118,45,'Does it drive?',20,C,'middle',600)+D(0,'Fix that|first',0,'#cf2e22','#fff')+R(0,124,236,76,V,C,8,3)+T(118,168,'Time to fix and test it?',18.5,C,'middle',600)+D(124,'Turn it off,|tie it down, play',0,'#f0c63c','#000')+R(0,248,236,68,'#1f7a40',C,8,3)+T(118,289,'Fix it and test it',20,'#fff','middle',600)}]});

// Primer día
forma('camino',{cel:['-8 -8 464 296',()=>{const s=sinFondo('camino');return fondo(464,296)+pedazo(s,6,46,162,120,0,0)+flecha('M164 44H208',217,44)+caja(230,2,218,'RobotContainer','What does it do?')+flecha('M339 90V142',339,151,90)+caja(230,164,218,'Intake','Down()')+flecha('M224 206H190',181,206,180)+pedazo(s,770,54,152,114,8,170)}]});
forma('carrera',{cel:['-8 -8 464 276',()=>{const x=m=>34+m*36,rb=(m,y,k)=>`<g class="${k}" style="--d:${-m*36}px">${R(x(m)-26,y-19,52,38,'#cf2e22','#fff',6,3)}${T(x(m),y+6,'2283',17,'#fff','middle',600)}</g>`,fila=(y,m,t,v,k)=>T(8,y-36,t,19,C,'start',600)+L(`M${x(0)} ${y}H${x(m)}`,C,3,'stroke-dasharray="2 9"')+rb(m,y,k)+(m>5?T(440,y-34,v,22,C,'end',600):T(x(m)+38,y+7,v,22,C,'start',600));
return fondo(464,276)+fila(66,10.45,'Original code','10.5 m','corre1')+fila(170,1.82,'With your change','1.8 m','corre2')+L(`M${x(0)} 220H${x(11)}`,C,3)+[0,2,4,6,8,10].map(m=>L(`M${x(m)} 220v8`,C,3)+T(x(m),249,m?m+' m':'0',17)).join('')}]});
forma('envio',{cel:['-8 -8 464 412',()=>fondo(464,412)+caja(0,4,240,'Team repo','Panteras2283')+caja(0,156,240,'Your copy','Fork')+caja(0,308,240,'Your laptop','practice branch')+
flecha('M44 92V136',44,145,90)+T(64,128,'1',20,C,'start',600)+flecha('M44 244V288',44,297,90)+T(64,280,'2',20,C,'start',600)+
flecha('M180 302V256',180,247,-90)+T(200,280,'3. Publish Branch',18,C,'start',600)+flecha('M180 150V104',180,95,-90)+T(200,128,'4. Pull request and review',18,C,'start',600)]});

// Ajuste: título a la izquierda y curva a la derecha
const curvas=(a,dur)=>['-8 -8 464 '+(a.length*132+14),()=>fondo(464,a.length*132+14)+a.map(([k,t,u],i)=>{const x0=196,W=240,Y=i*132,y=v=>Y+108-v*84,n=CURVA[k].split(' ').map(Number);let d='';for(let j=0;j<n.length;j+=2)d+=(j?'L':'M')+(x0+n[j]*W).toFixed(1)+' '+y(n[j+1]).toFixed(1);
return (i?L(`M8 ${Y}H440`,'var(--line)',2):'')+T(8,Y+52,t,20,C,'start',600)+T(8,Y+78,u,17,C,'start')+L(`M${x0} ${y(1)}h${W}`,MUT,2,'stroke-dasharray="3 7"')+L(`M${x0} ${y(0)}h${W}`,'var(--line)',2)+T(x0,Y+126,'0',15,MUT,'start')+T(x0+W,Y+126,dur+' s',15,MUT,'end')+(i?'':T(x0+W,y(1)-7,'Target',15,MUT,'end'))+L(d,'var(--blue)',4,'pathLength="1" class="curva"')}).join('')];
forma('velocidad',{cel:curvas([['a','Only kP','Stuck at 43%'],['b','kS + kV','There in 1.1 s'],['c','kS + kV + kP','There in 0.6 s']],2)});
forma('posicion',{cel:curvas([['d','kP 10','Too slow'],['e','kP 300','Overshoots by 13%'],['f','kP 300, kD 8','Right on target']],1)});

// CAN: la señal
forma('senal',{cel:['-8 -8 464 306',()=>{const b=[0,1,0,1,1,0,1,0,0,1,0,1,0],w=33,x0=8,k='pathLength="1" class="curva"',s=(y,a,n)=>{let d=`M${x0} ${y}`;b.forEach((v,i)=>{const x=x0+i*w,Y=y+v*a;d+=`L${x} ${Y}`+(n&&i==7?`L${x+9} ${Y}L${x+16} ${Y-28}L${x+23} ${Y}`:'')+`L${x+w} ${Y}`});return d};
return fondo(464,306)+R(x0+7*w,32,33,132,'var(--line)','none',6)+T(x0+7*w+16,184,'Noise',18,C,'middle',600)+T(8,20,'CAN High',19,C,'start',600)+T(8,184,'CAN Low',19,C,'start',600)+T(8,220,'Difference',19,C,'start',600)+L(s(84,-26,1),'var(--can)',4,k)+L(s(122,26,1),'var(--grn)',4,k)+L(s(280,-42,0),'var(--blue)',4,k)}]});

// Hurakán: números en el dibujo y su lista abajo
forma('hurakan',{cel:['-8 -8 876 826',()=>{const N=[['Intake','CAN 23, 30, 31, 33',54,262],['Spindexer','CAN 28',376,190],['Kicker','CAN 26, 32',612,264],['Turret','CAN 25',690,178],['Shooter','CAN 27, 29',462,92],['Swerve','CAN 10-17|encoders 18-21, gyro 22',636,316]],n=(x,y,i)=>`<circle cx="${x}" cy="${y}" r="27" fill="var(--hero)" stroke="var(--bg)" stroke-width="4"/>`+T(x,y+12,i,34,'var(--heroink)','middle',600);
return fondo(876,826)+sinFondo('hurakan').replace(/<text(?![^>]*#fff)[^>]*>[^<]*<\/text>/g,'')+N.map(([,,x,y],i)=>n(x,y,i+1)).join('')+N.map(([t,u],i)=>n(40,430+i*58,i+1)+T(86,442+i*58,t,38,C,'start',600)+u.split('|').map((l,j)=>T(330,442+i*58+j*44,l,36,C,'start')).join('')).join('')}]});

// Systemcore: la caja partida en dos, para que se lean los letreros
forma('dev',{cel:['-8 -8 465 998',()=>{const s=FIG.dev[1]();return T(0,16,'Left half',20,C,'start',600)+pedazo(s,-6,-6,449,462,0,28)+T(0,518,'Right half',20,C,'start',600)+pedazo(s,443,-6,413,462,0,530)}]});

// el robot en una columna: la energía baja, la cadena CAN va por la izquierda y lo que cuelga de Systemcore queda abajo
{const par=(a,b,w=5)=>L(a,'var(--red)',w)+L(b,'var(--blk)',w)+F(a,3)+F(b,3,1),red=(d,w=6)=>L(d,'var(--blue)',w)+F(d,3),p=(x,y,t,a='middle')=>T(x,y,t,16,'#fff',a,600);
forma('wire',{cel:['-8 -8 464 992',()=>fondo(464,992)+
par('M130 34H390V126','M130 66H364V126',8)+box(0,8,130,84,'Battery','12 V')+R(176,10,150,48,'var(--soft)',C,8)+T(251,40,'120 A main',18,C,'middle',600)+T(251,96,'Main breaker',17)+
tw('M196 160H150')+tw('M72 196V222')+tw('M72 276V302')+tw('M72 380V426')+box(0,140,150,56,'More drive')+box(0,220,150,56,'Encoders')+box(0,300,150,80,'Drive motor','controllers')+renglones(166,268,'CAN bus S1,|one daisy chain',18,C,'start')+
par('M302 214V426','M318 214V426')+T(290,398,'18 AWG',17,C,'end')+par('M420 214V646','M436 214V646')+renglones(410,340,'Radio|power',17,C,'end')+
box(200,126,248,88,'','')+T(324,158,'Power distribution',19,C,'middle',600)+T(324,181,'120 Ω terminator on',16)+T(324,202,'end of bus S1',16)+
tw('M22 560V796')+par('M66 560V772H222V796','M74 560V764H230V796',4)+red('M112 560V744H376V796')+red('M322 560V646',7)+
R(0,430,392,130,'#141414','#8c8c8c',10,3)+T(196,504,'Systemcore',26,'#fff','middle',600)+p(75,452,'S1')+p(310,452,'PWR')+p(25,548,'S2')+p(68,548,'RSL')+p(114,548,'USB')+p(322,548,'ETH')+
T(310,590,'Ethernet',17,C,'end')+T(310,611,'to RIO port',16,C,'end')+T(310,632,'V1 radio: to AUX2',16,'var(--red)','end',600)+
L('M292 700H272','var(--blue)',5,'class="aire"')+box(296,650,152,76,'Robot radio','VH-109')+R(128,650,144,76,'var(--soft)',C,8)+T(200,685,'Driver laptop',16.5,C,'middle',600)+T(200,708,'field Wi-Fi link',16)+
tw('M66 860V888')+box(0,800,140,64,'Arm devices','bus S2')+R(0,890,140,32,'var(--hero)','none',6)+T(70,912,'120 Ω at the end',16,'var(--heroink)')+box(154,800,140,64,'Signal light','10 V')+box(308,800,140,64,'USB camera')+
[['Battery +','var(--red)'],['Battery −','var(--blk)'],['Network, USB','var(--blue)'],['CAN high','var(--can)'],['CAN low','var(--grn)']].map(([t,c],i)=>{const x=4+i%3*146,y=i<3?946:970;return L(`M${x} ${y-6}h22`,c,7)+T(x+30,y,t,16,C,'start')}).join('')]})}

// letra más grande en los que ya caben a lo ancho
const letra=(n,z)=>({cel:[FIG[n][0],()=>FIG[n][1]().replace(/font-size="([\d.]+)"/g,(m,v)=>+v<z?`font-size="${z}"`:m)]});
for(const[n,z]of[['cualrepo',16.6],['flujogit',19],['elevador',21],['robot',19],['good',17.3],['bad',17.3]])forma(n,letra(n,z));
}
