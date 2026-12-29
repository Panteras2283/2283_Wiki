// Dibujos animados del wiki. Cada uno es una función que regresa SVG.
// Para agregar uno: dibújalo aquí, ponlo en FIG con su viewBox y agrega su nombre a FIGS en hooks.py.
{
const EN=document.documentElement.lang=='en';
// El texto de los dibujos está en inglés; aquí está su traducción.
const ES={"Controller": "Control", "What does it do?": "¿Qué hace?", "Motors": "Motores", "Original code": "Código original", "With your change": "Con tu cambio", "Team repo": "Repo del equipo", "Your copy": "Tu copia", "Your laptop": "Tu laptop", "practice branch": "rama de práctica", "4. Pull request and review": "4. Pull request y revisión", "Turret": "Torreta", "Low algae": "Alga baja", "High algae": "Alga alta", "CAN 10-17, encoders 18-21, gyro 22": "CAN 10-17, encoders 18-21, giroscopio 22", "CAN bus": "Bus CAN", "Keep power on": "No quites la energía", "Team 2283": "Equipo 2283", "Radio power": "Energía del radio", "to RIO port": "al puerto RIO", "Battery": "Batería", "120 A main": "120 A", "Main breaker": "Interruptor principal", "Power distribution": "Distribución", "120 Ω terminator on": "Terminal de 120 Ω,", "end of bus S1": "extremo del bus S1", "Robot radio": "Radio del robot", "Drive motor": "Controladores", "controllers": "de tracción", "More drive": "Más tracción", "CAN bus S1, one daisy chain": "Bus CAN S1, una sola cadena", "Arm devices": "Brazo", "120 Ω at the end": "120 Ω al final", "Signal light": "Luz de señal", "USB camera": "Cámara USB", "Driver laptop": "Laptop de manejo", "field Wi-Fi link": "Wi-Fi de la cancha", "Battery +": "Batería +", "Battery −": "Batería −", "CAN high": "CAN alto", "CAN low": "CAN bajo", "Network, USB": "Red, USB", "High": "Alto", "Low": "Bajo", "Signal": "Señal", "120 Ω inside": "120 Ω interna", "End": "Extremo", "Star splice": "Estrella", "Same ID": "Mismo ID", "twice": "repetido", "USB-C data cable": "Cable USB-C de datos", "Ethernet cable": "Cable Ethernet", "or Ethernet": "o Ethernet", "Any browser": "Cualquier navegador", "SPARKs, hubs, encoders": "SPARK, hubs, encoders"};
const tr=t=>EN?t:ES[t]??t;
const R=(x,y,w,h,f,s='none',r=6,k=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${k}"/>`;
const T=(x,y,t,z=16,f='currentColor',a='middle',w=500)=>(t=tr(t),`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="${w}">${t}</text>`);
const L=(d,c,w=4,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const F=(d,w=3,rev=0)=>`<path class="corre" d="${d}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${w}" stroke-linecap="round" style="${rev?'animation-direction:reverse':''}"/>`;
const dev=()=>{const w='#fff',p='#333',m='#8c8c8c',lm='#fff';let s=R(0,10,850,448,'#0008','none',16)+R(0,0,850,448,'#141414','#55594b',16);
for(const[x,y]of[[24,24],[826,24],[24,424],[826,424]])s+=`<circle cx="${x}" cy="${y}" r="13" fill="var(--bg)" stroke="${m}" stroke-width="2"/>`;
s+=`<circle cx="100" cy="46" r="17" fill="#3f7fe0" stroke="${m}" stroke-width="3"/>`+T(100,90,'CONF',17,w);
s+=R(152,14,68,84,p,m);for(const[x,y,c]of[[166,26,'#4caf6a'],[190,26,'#f0c63c'],[166,50,'#e2483b'],[190,50,'#000']])s+=R(x,y,17,17,c,'#777',3,1);s+=R(177,78,18,14,'#000');s+=T(142,42,'L',15,w)+T(142,66,'+',17,w)+T(231,42,'H',15,w)+T(231,66,'−',17,w)+T(186,122,'PWR/BRIDGE',17,lm);
s+=R(248,18,90,58,p,m,12)+R(266,36,54,20,'#0a0a0a',m,10)+T(293,100,'LINK',17,lm);
for(let i=0;i<5;i++){const x=394+86*i;s+=R(x-27,18,54,56,p,m)+R(x-8,29,15,14,'#4caf6a')+R(x-8,48,15,14,'#f0c63c')+T(x,97,'S'+i,17,lm)}s+=T(566,122,'CAN bus',17,w)+T(774,42,'L/G',14,w,'start')+T(774,64,'H/Y',14,w,'start');
s+=R(686,124,152,130,p,m,8)+R(708,142,108,94,'#0a0a0a',m,3)+L('M724 142v26M738 142v26M752 142v26M766 142v26M780 142v26M794 142v26','#d8b24a',5)+T(676,248,'Ethernet',17,lm,'end');
s+=R(218,140,222,112,'#0a0a0a',m,8);[['PWR','#39c463'],['MODE','#f3cb2e'],['STATUS','#7a2a22']].forEach(([t,c],i)=>s+=R(230,154+32*i,34,20,'#333',m,4)+`<g class="arranca" style="--i:${[0,6,7][i]}">${i==1?`<g class="slow">${R(230,154+32*i,34,20,c,m,4)}</g>`:R(230,154+32*i,34,20,c,m,4)}</g>`+T(210,170+32*i,t,16,w,'end'));
s+=R(276,150,154,92,'#000','#444',2);['12.4V  02283','WiFi:172.30.0.1','Eth :10.22.83.2','CAN :OK'].forEach((t,i)=>s+=`<text class="arranca" style="--i:${i+2}" x="283" y="${170+21*i}" font-size="14" fill="#fff" font-family="ui-monospace,Consolas,monospace" xml:space="preserve" textLength="${t.length*9.3}">${t}</text>`);
s+=T(456,184,'LIMELIGHT',24,w,'start',400)+T(456,214,'SYSTEMCORE',24,w,'start',400);
s+=T(52,318,'RSL',17,lm)+R(24,330,54,62,p,m)+R(43,343,15,14,'#e2483b')+R(43,366,15,14,'#000','#777',3,1)+T(90,356,'+',17,w)+T(90,379,'−',17,w);
s+=T(244,326,'Smart I/O',17,lm)+R(104,360,280,74,p,m);for(let i=0;i<6;i++){const x=128+46*i;s+=T(x,350,i,16,w)+R(x-16,366,32,62,'#0a0a0a',m,3,1)+R(x-6,371,12,12,'#fff',0,2)+R(x-6,391,12,12,'#e2483b',0,2)+R(x-6,411,12,12,'#000','#777',2,1)}
s+=T(398,382,'S',15,w)+T(398,402,'+',16,w)+T(398,422,'−',16,w);
s+=T(583,290,'USB 3.0',17,lm)+R(448,318,270,108,p,m);for(let i=0;i<4;i++){const x=478+70*i;s+=T(x,311,i,16,w)+R(x-17,328,34,88,'#0a0a0a',m,4)+R(x-7,336,10,72,'#2d64b8','none',2)}
s+=T(774,274,'I2C',17,lm)+T(752,293,'0',15,w)+T(796,293,'1',15,w)+R(728,300,92,96,p,m);for(const x of[752,796])[['#f0c63c'],['#3f7fe0'],['#e2483b'],['#000']].forEach(([c],i)=>s+=R(x-6,307+22*i,12,14,c,c=='#000'?'#777':'none',2,1));['C','D','+','−'].forEach((t,i)=>s+=T(832,319+22*i,t,14,w));
return s}
const lap=(x,y,scr='')=>R(x,y,86,56,'#0a0a0a','#9e9e9e',5)+scr+`<path d="M${x-10} ${y+66}h106l-7-8h-92z" fill="#9e9e9e"/>`,
core=(x,y,on=1)=>R(x,y,92,50,'#333','#fff',5)+R(x+28,y+14,34,20,'#000','#777',2,1)+R(x+10,y+13,10,6,on?'#39c463':'#555','none',2)+R(x+10,y+22,10,6,on?'#f3cb2e':'#555','none',2)+R(x+10,y+31,10,6,'#555','none',2),
wf=(x,y,c='#fff')=>L(`M${x-13} ${y-2}q13-12 26 0`,c,4,'class="onda o2"')+L(`M${x-22} ${y-12}q22-20 44 0`,c,4,'class="onda o3"')+`<circle class="onda" cx="${x}" cy="${y+9}" r="4" fill="${c}"/>`,W='#fff',
pic=b=>`<svg viewBox="0 0 280 130" aria-hidden="true">${b}</svg>`,scr=(t,z=12)=>T(143,62,t,z,W);
const boot=()=>[
lap(97,28,'<g class="baja">'+L('M140 38v22M130 52l10 10 10-10','#fff',4)+'</g>'+L('M124 74h32','#fff',4)),
R(24,42,66,46,'#333','#9e9e9e',4)+R(34,34,12,8,'#e2483b')+R(68,34,12,8,'#9e9e9e')+T(57,71,'12 V',17,W)+L('M90 58H172',"#e2483b",4)+L('M90 70H172','#9e9e9e',4)+F('M90 58H172',4)+core(172,39),
lap(24,32)+L('M112 74H172','#7fb0ff',5)+F('M112 74H172',5)+wf(142,48)+core(174,39),
lap(97,28,R(104,36,72,12,'#fff','none',3)+T(140,46,'robot.local',11,'#111')+R(104,54,20,22,'#fff')+R(130,54,20,22,'#bbb')+R(156,54,20,22,'#888')),
R(50,54,180,20,'#333','#9e9e9e',10)+`<g class="carga">${R(53,57,174,14,'#fff','none',7)}</g>`+T(140,98,'Keep power on',17,W),
R(36,24,208,34,'#fff','none',5)+T(48,47,'Team 2283',18,'#111','start')+R(36,70,208,34,'#fff','none',5)+T(48,93,'Wi-Fi  ••••••••',18,'#111','start'),
['Robot','Connection','Radio'].map((t,i)=>R(56,22+32*i,24,20,'#555','none',4)+(i<2?`<g class="luz l${i+1}">${R(56,22+32*i,24,20,'#39c463','none',4)}</g>`:'')+T(94,39+32*i,t,18,W,'start')).join(''),
L('M40 104H240','#9e9e9e',4)+R(70,46,140,30,'#333','#fff',5)+`<circle cx="94" cy="80" r="14" fill="#0a0a0a" stroke="#9e9e9e" stroke-width="4"/><circle cx="186" cy="80" r="14" fill="#0a0a0a" stroke="#9e9e9e" stroke-width="4"/>`+[94,186].map(x=>`<g class="gira">${L(`M${x-9} 80h18M${x} 71v18`,'#9e9e9e',3)}</g>`).join('')+R(118,77,44,27,'#777','none',2)+`<g class="slow">${R(130,28,20,16,'#f3cb2e','none',4)}</g>`
].map(pic);
const C='currentColor',box=(x,y,w,h,t,u='')=>R(x,y,w,h,'var(--soft)',C,8)+T(x+w/2,y+h/2+(u?-3:6),t,19,C,'middle',600)+(u?T(x+w/2,y+h/2+20,u,16):'');
const tw=(d,off=6,k='')=>L(d,'var(--can)',4)+`<g transform="translate(${off} ${off})">${L(d,'var(--grn)',4)}</g>`+(k===0?'':F(d,3)+`<g transform="translate(${off} ${off})">${F(d,3,1)}</g>`);
const wire=()=>
 L('M150 290H210M320 290H380','var(--red)',9)+L('M150 326H380','var(--blk)',9)+F('M150 290H210M320 290H380',5)+F('M150 326H380',5,1)+
 L('M590 272H690','var(--red)',5)+L('M590 288H690','var(--blk)',5)+F('M590 272H690',3)+F('M590 288H690',3,1)+T(640,258,'18 AWG',17)+
 L('M590 372H640V500H690','var(--red)',5)+L('M590 356H656V516H690','var(--blk)',5)+F('M590 372H640V500H690',3)+F('M590 356H656V516H690',3,1)+T(628,478,'Radio power',17,C,'end')+
 tw('M790 215V150M700 100H650M530 100H490')+tw('M370 100H350V150H430V215')+
 L('M825 385V470','var(--blue)',7)+F('M825 385V470',4)+T(842,434,'Ethernet',17,C,'start')+T(842,455,'to RIO port',16,C,'start')+
 tw('M930 240H1000V118H1040')+L('M930 290H1050','var(--red)',4)+L('M930 298H1050','var(--blk)',4)+L('M930 350H1050','var(--blue)',5)+F('M930 290H1050',2.5)+F('M930 350H1050',3,1)+
 box(20,255,130,100,'Battery','12 V')+R(210,262,110,48,'var(--soft)',C,8)+T(265,292,'120 A main',17,C,'middle',600)+T(265,250,'Main breaker',16)+
 box(380,215,210,190,'Power distribution','')+T(485,345,'120 Ω terminator on',16)+T(485,368,'end of bus S1',16)+
 R(690,215,240,170,'#141414','#fff',10,3)+T(810,312,'Systemcore',24,'#fff','middle',600)+T(702,284,'PWR',15,'#fff','start')+T(790,238,'S1',15,'#fff')+T(920,248,'S2',15,'#fff','end')+T(920,298,'RSL',15,'#fff','end')+T(920,356,'USB',15,'#fff','end')+T(810,372,'ETH',15,'#fff')+
 box(690,470,240,90,'Robot radio','VH-109')+
 box(700,55,180,110,'Drive motor','controllers')+box(530,65,120,80,'Encoders')+box(370,65,120,80,'More drive')+
 T(600,34,'CAN bus S1, one daisy chain',18,C,'middle',600)+
 box(1040,70,180,70,'Arm devices','bus S2')+tw('M1127 136V170')+R(1050,166,160,32,'var(--hero)','none',6)+T(1130,188,'120 Ω at the end',16,'var(--heroink)')+
 box(1050,262,170,56,'Signal light','10 V')+box(1050,336,170,50,'USB camera')+box(1050,430,170,60,'Driver laptop','field Wi-Fi link')+L('M1050 460H990L970 500H935','var(--blue)',4,'class="aire"')+
 [['Battery +','var(--red)'],['Battery −','var(--blk)'],['CAN high','var(--can)'],['CAN low','var(--grn)'],['Network, USB','var(--blue)']].map(([t,c],i)=>L(`M${30+122*i} 600h22`,c,7)+T(60+122*i,606,t,16,C,'start')).join('');
const Y='#e8bd2c',G='#3f9d5a',Rd='#d8392c',B='#2a2b27',Wh='#f4f4ee',Bl='#2f6fd6';
const plugs=[['PWR/BRIDGE','Micro-Fit+. Power 18 AWG, CAN 20 AWG',[[1,'CAN L',G],[2,'CAN H',Y],[3,'+',Rd],[4,'−',B]]],['CAN bus','Molex SL, 22 AWG twisted pair',[[1,'High',Y],[2,'Low',G]]],['Smart I/O','Molex SL, 22 AWG. PWM, digital, analog, LED, encoder',[[1,'−',B],[2,'3.3 V',Rd],[3,'Signal',Wh]]],['I2C','Molex SL, 22 AWG. Qwiic order',[[1,'−',B],[2,'3.3 V',Rd],[3,'SDA',Bl],[4,'SCL',Y]]],['RSL','Molex SL, 22 AWG',[[1,'−',B],[2,'10 V',Rd]]]];
const plug=p=>{const x0=140-p.length*31+31;return p.map(([k,t,c],i)=>{const x=x0+62*i,q=140+(i-(p.length-1)/2)*30,d=`M${x} 42C${x} 90 ${q} 80 ${q} 122`;return L(d,'#8f8f8f',15)+L(d,c,12)+T(x,30,t,17,C,'middle',600)}).join('')+R(140-p.length*16-6,118,p.length*32+12,56,'#141414','#777',5)+R(126,130,28,34,'#333','#777',3)};
const sc=(x,y)=>R(x,y,120,56,'#141414','#fff',6)+T(x+60,y+25,'Systemcore',17,'#fff','middle',600)+T(x+60,y+45,'120 Ω inside',15,'#fff'),dv=(x,y,t)=>R(x,y,70,46,'var(--bg)',C,6)+T(x+35,y+29,t,17);
const good=()=>tw('M130 90H480',7)+sc(10,66)+dv(170,71,'ID 1')+dv(270,71,'ID 2')+dv(370,71,'ID 3')+R(474,66,76,56,'var(--hero)','none',6)+T(512,100,'120 Ω',18,'var(--heroink)','middle',600)+T(30,40,'End',18,C,'start',600)+T(512,40,'End',18,C,'middle',600);
const bad=()=>'<g class="falla">'+tw('M130 90H270M270 90L390 30M270 90H390M270 90L390 160',7,0)+'</g>'+sc(10,66)+dv(390,8,'ID 1')+dv(390,72,'ID 2')+dv(390,140,'ID 2')+`<circle class="late" cx="273" cy="94" r="15" fill="var(--red)"/>`+T(262,140,'Star splice',17,'var(--red)','middle',600)+T(470,102,'Same ID',17,'var(--red)','start',600)+T(470,168,'twice',17,'var(--red)','start',600);
const P=(mid,rad)=>`<svg viewBox="0 0 520 120" aria-hidden="true" style="color:var(--ink)">`+R(10,24,96,60,'var(--bg)',C,6,3)+`<path d="M0 98h116l-8-10H8z" fill="currentColor"/>`+T(58,60,'Laptop',17)+mid+R(394,26,120,64,'#141414','#fff',6,3)+T(454,64,'Systemcore',18,'#fff','middle',600)+`</svg>`;
const line=(t,c)=>L('M120 58H390',c,7)+F('M120 58H390',4)+F('M390 58H120',4,.5)+T(255,42,t,18,C,'middle',600),air=(a,b)=>L(`M${a} 58H${b}`,'var(--blue)',5,'class="aire"');
const paths=()=>[
P(line('USB-C data cable','var(--blue)')),
P(air(124,386)+wf(255,30,'var(--blue)')),
P(line('Ethernet cable','var(--blue)')),
P(air(124,196)+R(200,30,94,56,'var(--bg)',C,6,3)+T(247,64,'Radio',18,C,'middle',600)+L('M297 58H390','var(--blue)',7)+F('M297 58H390',4)+T(343,42,'Ethernet',16))
];
const appmap=()=>R(10,20,240,180,'#141414','#fff',10,3)+T(130,48,'Systemcore',20,'#fff','middle',600)+['Elastic','AdvantageScope Lite','REV Hardware Client 2'].map((t,i)=>R(26,62+44*i,208,36,['#fff','#cfcfcf','#a3a3a3'][i],'none',5)+T(130,86+44*i,t,18,'#000','middle',600)).join('')+
L('M254 108H352','var(--blue)',6)+F('M254 108H352',3)+T(303,82,'USB-C, Wi‑Fi',16)+T(303,100,'or Ethernet',16)+R(360,34,180,116,'var(--bg)',C,8,3)+R(374,48,152,24,'var(--soft)',C,4,1)+T(450,66,'robot.local',17)+['#fff','#cfcfcf','#a3a3a3'].map((c,i)=>R(378+50*i,84,42,42,c,C,5)).join('')+`<path d="M340 170h220l-14-16H354z" fill="currentColor"/>`+T(450,194,'Any browser',18,C,'middle',600)+
tw('M126 203V240H300',6)+T(116,232,'CAN',17,C,'end',600)+R(306,220,234,46,'var(--bg)',C,6)+T(423,249,'SPARKs, hubs, encoders',18);

// Hurakán (2026): el trazo amarillo punteado son las pelotas en movimiento
const id=(x,y,t,n,a='middle')=>T(x,y,t,19,C,a,600)+T(x,y+21,n,16,C,a),rod=(x,y,r)=>`<g class="gira"><circle cx="${x}" cy="${y}" r="${r}" fill="#333" stroke="#bbb" stroke-width="3"/>${L(`M${x-r+4} ${y}h${2*r-8}M${x} ${y-r+4}v${2*r-8}`,'#bbb',3)}</g>`;
const hurakan=()=>R(-8,-8,876,436,'var(--soft)','none',12)+L('M10 366H850',C,3)+L('M196 132V292M196 132L236 118',C,5)+L('M452 292V262H300V292','#8c8c8c',5)+
L('M200 288L112 326',C,9)+L('M14 350H84C150 350 130 244 214 240H500C566 240 570 214 572 180C576 112 650 66 838 34','#f0c000',24,'class="pelotas"')+
rod(104,322,19)+rod(538,268,17)+R(516,166,112,20,'#8c8c8c',C,4)+L('M530 166V122L570 88M616 166V134',C,6)+rod(538,112,17)+rod(618,128,17)+
R(176,292,520,48,'#cf2e22','none',8)+T(436,326,'2283',30,'#fff','middle',600)+[236,636].map(x=>`<circle cx="${x}" cy="348" r="18" fill="#141414" stroke="#8c8c8c" stroke-width="4"/>`).join('')+
id(104,392,'Intake','CAN 23, 30, 31, 33')+id(376,186,'Spindexer','CAN 28')+id(600,254,'Kicker','CAN 26, 32','start')+id(650,178,'Turret','CAN 25','start')+id(500,82,'Shooter','CAN 27, 29','end')+T(436,392,'Swerve',19,C,'middle',600)+T(436,413,'CAN 10-17, encoders 18-21, gyro 22',16);
// Elevador de 2025: alturas a escala con las vueltas de motor en Constants.java
const elevador=()=>{const y=v=>330-v*5;return R(-8,-8,576,376,'var(--soft)','none',12)+L('M80 336V34M150 336V34',C,8)+L('M50 340H180',C,8)+
[['L1',10.47],['L2',18.23],['L3',32.69],['L4',54.8]].map(([n,v])=>L(`M192 ${y(v)}H262`,C,3,'stroke-dasharray="2 8"')+T(276,y(v)+7,n,22,C,'start',600)+T(312,y(v)+6,v,17,C,'start')).join('')+
[['Low algae',28],['High algae',41.78]].map(([n,v])=>L(`M192 ${y(v)}H386`,'var(--grn)',3,'stroke-dasharray="2 8"')+T(398,y(v)+6,n,18,'var(--grn)','start',600)+T(506,y(v)+6,v,17,C,'start')).join('')+
`<g class="sube">${R(66,-15,98,30,'#cf2e22','none',5)+L('M164 0H186',C,7)+R(176,-24,20,48,'#fff','#8c8c8c',9,3)}</g>`};
// Primer día: del botón al motor
const caja=(x,y,w,t,u,h=84)=>R(x,y,w,h,'var(--bg)',C,10,3)+T(x+w/2,y+35,t,20,C,'middle',600)+T(x+w/2,y+61,u,16);
const flecha=(d,x,y,r=0)=>L(d,C,5)+F(d,3)+`<path d="M-9-10L9 0L-9 10z" transform="translate(${x} ${y})rotate(${r})" fill="currentColor"/>`;
const camino=()=>R(-8,-8,976,196,'var(--soft)','none',12)+R(12,52,150,76,'#141414','#8c8c8c',34,3)+R(46,82,34,12,'#fff','none',2)+R(57,71,12,34,'#fff','none',2)+`<g class="slow">${R(57,93,12,14,'#f0c000','none',2)}</g>`+[[126,76],[126,104],[112,90],[140,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#8c8c8c"/>`).join('')+T(87,154,'Controller',19,C,'middle',600)+
flecha('M170 90H228',236,90)+caja(250,48,190,'RobotContainer','What does it do?')+flecha('M446 90H498',506,90)+caja(520,48,170,'Intake','Down()')+flecha('M696 90H748',756,90)+[806,886].map((x,i)=>`<g class="gira"><circle cx="${x}" cy="90" r="30" fill="#333" stroke="#bbb" stroke-width="4"/>${L(`M${x-22} 90h44M${x} 68v44`,'#bbb',4)}</g>`).join('')+T(846,154,'Motors',19,C,'middle',600);
// Distancias medidas en el simulador: 10.45 m y 1.82 m
const carrera=()=>{const x=m=>60+m*70,rb=(m,y,k)=>`<g class="${k}" style="--d:${-m*70}px">${R(x(m)-30,y-22,60,44,'#cf2e22','#fff',6,3)}${T(x(m),y+6,'2283',17,'#fff','middle',600)}</g>`,fila=(y,m,t,v,k)=>T(30,y-38,t,18,C,'start',600)+L(`M${x(0)} ${y}H${x(m)}`,C,3,'stroke-dasharray="2 9"')+rb(m,y,k)+T(x(m)+(m>5?-44:44),y-(m>5?32:-7),v,22,C,m>5?'end':'start',600);return R(-8,-8,916,266,'var(--soft)','none',12)+fila(70,10.45,'Original code','10.5 m','corre1')+fila(176,1.82,'With your change','1.8 m','corre2')+L(`M${x(0)} 222H${x(11)}`,C,3)+[0,2,4,6,8,10].map(m=>L(`M${x(m)} 222v8`,C,3)+T(x(m),248,m?m+' m':'0',16)).join('')};
// Fork, rama y pull request
const envio=()=>R(-8,-8,876,276,'var(--soft)','none',12)+caja(20,20,250,'Team repo','Panteras2283')+caja(330,20,220,'Your copy','Fork')+caja(610,20,230,'Your laptop','practice branch')+
flecha('M276 62H308',316,62)+T(296,36,'1',18,C,'middle',600)+flecha('M556 62H588',596,62)+T(576,36,'2',18,C,'middle',600)+
flecha('M725 110V160H440V126',440,118,-90)+T(582,186,'3. Publish Branch',18,C,'middle',600)+flecha('M390 110V212H145V126',145,118,-90)+T(268,238,'4. Pull request and review',18,C,'middle',600);
const FIG={dev:['-6 -6 862 462',dev],wire:['0 0 1240 620',wire],good:['0 0 560 210',good],bad:['0 0 560 210',bad],appmap:['0 0 560 300',appmap],hurakan:['-8 -8 876 436',hurakan],elevador:['-8 -8 576 376',elevador],camino:['-8 -8 976 196',camino],carrera:['-8 -8 916 266',carrera],envio:['-8 -8 876 276',envio]};
const draw=(e,n)=>{e.setAttribute('viewBox',FIG[n][0]);e.innerHTML=FIG[n][1]();e.dataset.vivo=''};
document.querySelectorAll('svg[data-fig]').forEach(e=>draw(e,e.dataset.fig));
const vista=(n,f)=>document.querySelectorAll(`[data-vista=${n}]`).forEach(f),el=(c,h='')=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;d.dataset.vivo='';return d};
const cells=t=>[...t.tBodies[0].rows].map(r=>[...r.cells]);
// li con "**Nombre:** texto" => [nombre, texto]
const par=li=>{const b=li.querySelector('strong'),h=b.textContent.replace(/:\s*$/,'');b.remove();return[h,li.innerHTML.trim()]};
vista('arranque',o=>{const p=boot();o.dataset.vivo='';[...o.children].forEach((li,i)=>p[i]&&li.insertAdjacentHTML('afterbegin',p[i]))});
vista('plugs',u=>u.replaceWith(el('plugs',[...u.children].map((li,i)=>{const[h,t]=par(li),p=plugs[i];return`<div>${p?`<svg viewBox="0 0 280 190" role="img" aria-label="${h}: ${p[2].map(a=>a[0]+' '+tr(a[1])).join(', ')}">${plug(p[2])}</svg>`:''}<h3>${h}</h3><p class="mut">${t}</p></div>`}).join(''))));
vista('conexiones',u=>{const g=paths();u.replaceWith(el('paths',[...u.children].map((li,i)=>{const[h,t]=par(li);return`<div class="path">${g[i]||'<span></span>'}<div><h3>${h}</h3><p>${t}</p></div></div>`}).join('')))});
vista('leds',t=>t.replaceWith(el('leds',cells(t).map(([a,b])=>{const s=a.textContent.toLowerCase(),c=/verde|green/.test(s)?'#2fbf5b':/amarillo|yellow/.test(s)?'#f3cb2e':/rojo|red/.test(s)?'#e2382b':'#555',k=/parpade|blink/.test(s)?(/rápido|fast/.test(s)?'fast':'slow'):'';return`<div class="led"><i class="${k}" style="--c:${c}"></i><div><b>${a.textContent}</b><span>${b.innerHTML}</span></div></div>`}).join(''))));
vista('voltaje',t=>{const n=cells(t).map(r=>r[1].textContent);t.replaceWith(el('vw',`<i></i><div class="v"><div style="width:25%;background:#e8705f">${n[0]}</div><div style="width:18.75%;background:#f3b07c">${n[1]}</div><div style="width:6.25%;background:#f7e08a" title="${n[2]}"></div><div style="width:50%;background:#7fcf94">${n[3]}</div></div><div class="vt"><span style="left:25%">4.5</span><span style="left:41%">6.75</span><span style="left:53%">7.5 V</span></div>`))});
vista('calculadora',t=>{const r=cells(t),d=el('',`<div class="calc"><div><label for="team">${EN?'Team number':'Número de equipo'}</label><input id="team" inputmode="numeric" maxlength="5" value="2283"></div>${r.map(c=>`<div>${c[0].textContent}<div class="ip"></div></div>`).join('')}</div><p class="mut" role="status"></p>`);t.replaceWith(d);
const i=d.querySelector('input'),o=d.querySelectorAll('.ip'),m=d.querySelector('p'),go=()=>{const v=i.value.trim(),n=+v,ok=/^\d+$/.test(v)&&n>0&&n<=25599,b=`10.${Math.floor(n/100)}.${n%100}.`;['1','2',EN?'6 to .19':'6 a .19'].forEach((x,k)=>o[k].textContent=ok?b+x:'–');m.textContent=ok?(EN?'Only applies through the radio. Leave everything on DHCP unless you have a reason not to.':'Solo aplica a través del radio. Deja todo en DHCP a menos que tengas una razón para no hacerlo.'):(EN?'Enter a team number from 1 to 25599.':'Escribe un número de equipo del 1 al 25599.')};i.oninput=go;go()});
vista('si',u=>u.classList.add('si'));vista('no',u=>u.classList.add('no'));
// tarjetas de la página de inicio; la foto es el dibujo principal del artículo
const FOTO={systemcore:'dev',codigo:'hurakan','primer-dia':'carrera'};
vista('articulos',u=>{u.className='tarjetas';for(const li of u.children){const a=li.querySelector('a'),k=a.getAttribute('href').split('/').filter(x=>x&&x!='..').pop(),t=a.textContent;a.remove();const d=li.innerHTML.replace(/^\s*:\s*/,'');
li.innerHTML=`<a href="${a.getAttribute('href')}"><div class="foto">${FOTO[k]?'<svg aria-hidden="true"></svg>':document.querySelector('.wm .lp').outerHTML}</div><h3>${t}</h3><p>${d.charAt(0).toUpperCase()+d.slice(1)}</p></a>`;if(FOTO[k])draw(li.querySelector('.foto svg'),FOTO[k])}});
}
