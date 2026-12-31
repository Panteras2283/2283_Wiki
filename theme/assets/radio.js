// Dibujos de Radio y Cámaras. Puertos, luces y medidas: fotos y guías de Vivid-Hosting y WPILib. V1 y V1.5: 54 x 30 x 115 mm.
{
const {R,T,L,F,C,P,FIG,ES,fondo}=WIKI,{O,t,G,cab,cob,cincho,viga,fl,bien,mal,ojo,ROJO,NEG,NAR,VE,AZ,GRIS}=P,VERDE='#39c463',AZUL='#4b93ff';
Object.assign(ES,{"The field":"La cancha","fuse":"fusible","only to set it up":"solo para configurarlo","Camera":"Cámara","Computer":"Computadora","second camera":"segunda cámara","Empty":"Vacío","No port left":"Ya no hay puerto","for this one":"para esta","PDH, channel":"PDH, canal","20, 21 or 22":"20, 21 o 22","It has power":"Tiene energía","What it is doing, see below":"Qué está haciendo, ve abajo","2.4 GHz network on":"Red de 2.4 GHz encendida","Linked by 6 GHz":"Enlazado por 6 GHz","Cable to the controller":"Cable al controlador","Off":"Apagada","Starting up":"Está arrancando","1 blink per second":"1 parpadeo por segundo","No field or second radio":"No ve la cancha ni otro radio","20 per second, it flickers":"20 por segundo, titila","Installing firmware: don’t turn it off":"Instala firmware: no lo apagues","50 per second, it shimmers":"50 por segundo, casi fija","First start after updating":"Primer arranque al actualizar","Steady":"Fija","It sees the field or second radio":"Ya ve la cancha o el otro radio","One second":"Un segundo","Injector":"Inyector","power goes to the radio":"la energía va hacia el radio","Configure":"Configure","Wall outlet":"Contacto","Practice radio":"Radio de práctica","Robot radio":"Radio del robot","same number,":"mismo número,","same key":"misma clave","never a battery":"nunca con batería","another address":"otra dirección","own channel":"canal propio","power can come back":"puede regresar energía","2 to 3 min":"2 a 3 min","clear":"libre","code":"código","5 V":"5 V","only 5 V":"solo 5 V","battery":"batería","Quest":"Quest","red button: 24 V":"botón rojo: 24 V","Leave it off":"Déjalo apagado","OFF":"OFF","AUX1":"AUX1"});
// ---- piezas ----
// luz con ritmo: seg es lo que dura un ciclo; las de 20 y 50 por segundo van más lentas en pantalla para no lastimar la vista
const led=(x,y,c=VERDE,seg=0,r=8,k=1)=>O(x,y,r+3,'#111','#bbb',1.5)+(k?`<g class="${seg?'slow':''}" ${seg?`style="animation-duration:${seg}s"`:''}>${O(x,y,r,c)}<circle cx="${x}" cy="${y}" r="${r+7}" fill="${c}" opacity=".28"/></g>`:''),
// cara de las luces, 2 unidades por mm. l: cinco colores, '' apagada; s: segundos de parpadeo de cada una
cara=(x,y,s=1,l=[VERDE,VERDE,VERDE,AZUL,VERDE],seg=[0,0,0,0,0])=>G(x,y,s,R(0,0,108,230,'#202225','#8c8c8c',10,3.5)+[[0,34],[0,176],[100,34],[100,176]].map(([a,b])=>R(a,b,8,22,'#050505','#8c8c8c',2,1)).join('')+R(12,62,20,106,'#0a0a0a','#777',5,1.5)+l.map((c,i)=>led(22,75+20*i,c,seg[i],5,c)).join('')+t(68,118,'VH-109',17)),
// extremo de los puertos, 4 unidades por mm. v: 1, 1.5 o 2
boca=(x,y)=>`<path d="M${x} ${y+15}h11v-7h9v-8h24v8h9v7h11v35h-64z" fill="#050505" stroke="#9a9a9a" stroke-width="2"/>`+L([0,1,2,3,4,5].map(i=>`M${x+16+6.4*i} ${y+41}v8`).join(''),'#c9a227',2.5),
lado=(x,y,s=1,v=1.5)=>G(x,y,s,R(0,0,216,124,'#202225','#8c8c8c',10,4)+t(43,34,'AUX2',20)+t(116,34,v==2?'ROBOT':'RIO',v==2?18:20)+boca(11,48)+boca(84,48)+(v==1.5?`<g>${R(166,6,42,17,'#dfe6ea','#fff',4,2)}${L('M172 20L182 9','#e24fb0',4)}${L('M183 20L193 9','#39c463',4)}${L('M194 20L204 9','#4b93ff',4)}</g>`:'')+t(187,41,'12V',16)+t(176,57,'−',20)+t(199,57,'+',18)+[166,189].map(X=>R(X,62,19,18,'#e4e4e4','#777',2,1.5)+R(X,81,19,24,'#050505','#777',2,1.5)).join('')),
// clavija de red (clip arriba) y su cable
clav=(x,y,r=0,s=1,roto=0)=>`<g transform="translate(${x} ${y})rotate(${r})scale(${s})">${R(-14,-20,28,34,'#dfe7ec','#6b6f73',3,2)}${L('M-9-18v8M-3-18v8M3-18v8M9-18v8','#c9a227',2.5)}${roto?'':R(-5,-8,10,20,'#b9c4cb','#6b6f73',2,1.5)}${R(-11,12,22,14,AZ,'#1d4b91',3,2)}</g>`,
red=(d,w=7)=>L(d,'#1d4b91',w+3)+L(d,AZ,w),
lap=(x,y,s=1,b='')=>G(x,y,s,R(10,0,100,66,'#2b2d30','#8c8c8c',5,3)+R(16,6,88,54,'#f5f7f8','none',2)+b+`<path d="M0 70H120L112 80H8z" fill="#8c8c8c" stroke="#555" stroke-width="2"/>`),
fus=(x,y,s=1)=>G(x,y,s,R(8,30,9,26,GRIS,'#444',1,2)+R(37,30,9,26,GRIS,'#444',1,2)+R(0,0,54,36,'#e2382b','#7d150d',5,3)+t(27,26,'10',23)),
// ventana del navegador
vent=(x,y,w,h,u,b)=>R(x,y,w,h,'#fff','#555',7,3)+R(x+1.5,y+1.5,w-3,30,'#dfe3e6','none',6)+R(x+10,y+6,w-20,21,'#fff','#9aa0a5',10,1.5)+t(x+w/2,y+22.5,u,16,'#111')+b,
boton=(x,y,w,s,z=20)=>R(x,y,w,32,'#0b6cf0','#063f8f',5,2)+t(x+w/2,y+23,s,z),
pi=(x,y,s=1)=>G(x,y,s,R(0,0,104,66,'#1f5a35','#8c8c8c',5,3)+R(34,18,34,30,'#111','#777',3,2)+R(-6,10,20,18,'#c7c7c7','#444',2,2)+R(90,8,20,22,'#c7c7c7','#444',2,2)+R(74,50,20,12,'#999','#333',4,2)),
sw=(x,y,s=1)=>P.red5(x,y,s),
regul=(x,y,s=1)=>G(x,y,s,R(0,0,92,48,'#5c2a86','#8c8c8c',6,3)+t(46,32,'12 → 5 V',18)),
aire=(d)=>L(d,'var(--blue)',5,'class="aire"')+L(d,'var(--blue)',2,'stroke-dasharray="2 10"'),
enchufe=(x,y,s=1)=>G(x,y,s,R(0,0,54,76,'#f4f4f4','#777',6,3)+R(14,18,7,20,'#222')+R(33,18,7,20,'#222')+O(27,54,6,'#222')),
pbajo=(x,y,s,on,no)=>G(x,y,s,R(0,0,232,164,'#414042','#8c8c8c',8,3)+[20,21,22,23].map((n,i)=>{const Y=10+37*i;return R(8,Y,44,14,'#222','#000',2,1.5)+R(8,Y+15,44,14,ROJO,'#5c100a',2,1.5)+t(82,Y+24,n,26,n==no?'#ff8a7a':'#fff')+R(118,Y,104,29,'#1b1b1b',on==n?'#fff':'#777',4,2)+(on==n?R(134,Y+3,72,23,'#e2382b','#fff',3,2)+t(170,Y+22,'10 A',19):'')}).join('')),
chico=(x,y,s,tx,c='#fff')=>t(x,y,tx,s,c);
WIKI.radio={cara,lado};
// ---- la idea: energía directa, red al controlador y aire a la cancha ----
FIG.radio=['-8 -8 464 420',()=>fondo(464,420)+R(4,56,104,76,'#3b6d48','#8c8c8c',6,3)+L('M56 56V132','#fff',3)+O(56,94,16,'none','#fff',3)+T(56,38,'The field',19,C,'middle',600)+
[0,1,2].map(i=>`<g class="onda" style="animation-delay:${.25*i}s">${L(`M${146-14*i} ${74-8*i}Q${134-14*i} 94 ${146-14*i} ${114+8*i}`,'var(--blue)',5)}</g>`).join('')+cara(164,20,1)+P.pdh(330,20,.5,{20:'#e2382b'},0)+
cab('M250 252V292H318V217H336',ROJO,5)+cab('M238 252V304H308V211H336',NEG,5)+red('M200 252V352H150')+P.sc(8,316,.76)+T(392,296,'10 A',24,C,'middle',600)+T(392,318,'fuse',18)+T(216,346,'Ethernet',18,'var(--blue)','start',600)];
// ---- cuál es ----
const cual=v=>()=>lado(20,36,1.2,v)+(v==1?`<rect x="219" y="43" width="51" height="21" rx="4" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5"/>`:'')+(v==2?fl('M159 4V24',159,38,90,'#cf2e22'):fl('M244 4V20',244,28,90,'#cf2e22'));
WIKI.pasos('radiocual',[cual(1),cual(1.5),cual(2)],'');
// ---- qué va en cada puerto ----
const tag=(x,y,s,w=46)=>R(x-w/2,y,w,26,'#111','#fff',4,2)+t(x,y+19,s,w>50?15:16);
const puertos=v1=>()=>fondo(464,602)+
lap(14,22,.95)+T(72,122,'only to set it up',15,'var(--mut)')+red('M190 146V60H130')+
P.limelight(330,30,1.15)+T(380,104,'Camera',18,C,'middle',600)+red('M272 146V56H328')+
cara(174,172,1.06)+tag(197,146,'DS')+tag(265,146,'AUX1',54)+tag(193,416,'AUX2',50)+tag(238,416,'RIO',36)+tag(275,416,'12V',34)+
(v1?red('M193 444V506')+P.sc(140,508,.82)+mal(232,464)+T(232,500,'Empty',16,'var(--red)','middle',600)+pi(8,440,.72)+mal(80,440)+T(8,508,'No port left',16,'var(--red)','start',600)+T(8,527,'for this one',16,'var(--red)','start',600):red('M193 444V462H52V488')+pi(12,492,.8)+T(54,570,'Computer',18,C,'middle',600)+T(54,590,'second camera',15,'var(--mut)')+red('M238 444V506')+P.sc(136,508,.82))+
cab('M282 444V487H354',ROJO,8)+cab('M271 444V470H354',NEG,8)+R(346,440,98,74,'#414042','#8c8c8c',6,3)+R(352,464,20,13,'#111','#777',2,1)+R(352,480,20,13,ROJO,'#5c100a',2,1)+fus(384,458,.9)+T(396,540,'PDH, channel',16,C,'middle',600)+T(396,560,'20, 21 or 22',16,C,'middle',600);
FIG.radiopuertos=['-8 -8 464 602',puertos(0)];FIG.radiopuertos1=['-8 -8 464 602',puertos(1)];
// interruptores de abajo
FIG.radiodip=['-8 -8 464 206',()=>fondo(464,206)+R(8,14,250,166,'#202225','#8c8c8c',12,4)+R(54,52,158,92,'#2f6fd6','#fff',5,3)+[0,1,2].map(i=>R(70+46*i,66,34,48,'#f4f4f4','#0c2f66',3,2)+R(74+46*i,90,26,20,'#333','#000',2,1)+t(87+46*i,136,i+1,20)).join('')+T(276,58,'1: PoE AUX1',20,C,'start',600)+T(276,96,'2: PoE AUX2',20,C,'start',600)+T(276,134,'3: 2.4 GHz',20,C,'start',600)+T(276,170,'Leave it off',18,'var(--grn)','start',600)];
// ---- energía ----
WIKI.pasos('radioenergia',[
()=>P.principal(24,60,.95)+P.sb50(176,58,.62)+P.sb50(236,58,.62)+fl('M206 150H190',184,150,180)+fl('M244 150H262',266,150),
()=>pbajo(46,14,.98,20,23),
()=>R(84,112,132,62,'#1b1b1b','#8c8c8c',6,3)+R(110,120,22,16,'#000','#777',2,1.5)+R(168,120,22,16,'#000','#777',2,1.5)+fus(98,34,1.95)+fl('M246 40V96',246,104,90)+fl('M54 56V96',54,104,90),
()=>cab('M8 72H176',ROJO,20)+cob('M176 72H240',11)+cab('M8 128H176',NEG,20)+cob('M176 128H240',11)+L('M176 98H240M176 91v14M240 91v14','var(--red)',4)+T(208,170,'8 mm',30,C,'middle',600),
()=>R(66,10,196,150,'#202225','#8c8c8c',12,4)+t(118,54,'−',44)+t(210,54,'+',40)+[80,172].map(X=>R(X,64,76,40,'#e4e4e4','#777',4,3)+R(X,106,76,42,'#050505','#777',3,3)).join('')+cab('M118 188V128',NEG,24)+cab('M210 188V128',ROJO,24)+fl('M282 84H270',262,84,180),
()=>lado(42,8,1,1)+cab('M217 98V168',NEG,11)+cab('M241 98V168',ROJO,11)+fl('M264 118V154',264,162,90)+fl('M194 118V154',194,162,90)]);
// inyector: la clavija del cable de Vivid-Hosting va al controlador
FIG.radiopoe=['-8 -8 464 356',()=>fondo(464,356)+cara(16,10,.86)+tag(66,212,'RIO',40)+red('M66 240V286H176')+clav(182,286,90,.95)+R(196,258,96,56,'#26282b','#8c8c8c',7,3)+t(244,292,'PoE',22)+R(192,272,12,28,'#050505','#999',2,2)+red('M292 286H318')+clav(330,286,90,.95)+P.sc(350,246,.52)+
cab('M228 258V188H336',ROJO,8)+cab('M260 258V204H336',NEG,8)+R(332,160,106,64,'#414042','#8c8c8c',6,3)+t(385,184,'PDH',19)+t(385,208,'10 A',19)+T(244,340,'Injector',18,C,'middle',600)+T(398,322,'Systemcore',16,C,'middle',600)+fl('M172 256H112',106,256,180,'#cf2e22')+T(118,136,'power goes to the radio',18,C,'start',600)+L('M140 148V240','var(--red)',2.5,'stroke-dasharray="4 7"')];
WIKI.pasos('radionunca',[
()=>cara(14,14,.7)+R(168,24,112,54,'#26282b',NAR,6,4)+t(224,60,'18 V',28,NAR)+R(168,116,112,54,'#414042','#8c8c8c',6,3)+t(224,152,'12 V',28)+red('M168 51H112V20H92')+cab('M168 143H92',ROJO,10)+mal(128,98),
()=>fus(30,66,1.2)+cab('M96 92H150',ROJO,11)+cab('M146 92V44H196',ROJO,11)+cab('M146 92V142H196',ROJO,11)+cara(212,8,.36)+P.camara(202,118,1.15)+ojo(146,92,24),
()=>pbajo(40,14,.98,0,23)+`<g class="fast">${ojo(121,150,28)}</g>`]
,'no');
// ---- luces ----
const filas=[['PWR',VERDE,0,'It has power'],['SYS',VERDE,1,'What it is doing, see below'],['2.4G',VERDE,0,'2.4 GHz network on'],['6G',AZUL,0,'Linked by 6 GHz'],['RIO',VERDE,0,'Cable to the controller']];
FIG.radioluces=['-8 -8 464 326',()=>fondo(464,326)+R(8,8,96,294,'#202225','#8c8c8c',12,4)+R(26,22,60,266,'#0a0a0a','#777',14,2)+filas.map(([n,c,s,d],i)=>{const y=50+52*i;return led(56,y,c,s,13)+L(`M90 ${y}H118`,C,2)+T(126,y-3,n,20,C,'start',700)+T(126,y+18,d,17,C,'start')}).join('')];
const ritmo=[['Off','Starting up',0,0],['1 blink per second','No field or second radio',1,1],['20 per second, it flickers','Installing firmware: don’t turn it off',20,.5],['50 per second, it shimmers','First start after updating',50,.36],['Steady','It sees the field or second radio',-1,0]];
FIG.radioritmo=['-8 -8 464 528',()=>fondo(464,528)+ritmo.map(([a,b,n,s],i)=>{const y=4+98*i,w=372;return R(2,y,444,90,'var(--bg)',n==20?'var(--red)':'none',9,2.5)+led(32,y+34,VERDE,s,14,n)+T(66,y+27,a,20,C,'start',700)+T(66,y+50,b,17,n==20?'var(--red)':C,'start')+R(62,y+62,w,16,'#222','#777',3,1.5)+(n<0?R(63,y+63,w-2,14,VERDE,'none',2):Array.from({length:n},(_,k)=>`<rect x="${(63+k*w/n).toFixed(1)}" y="${y+63}" width="${(w/n/2).toFixed(1)}" height="14" fill="${VERDE}"/>`).join(''))}).join('')+L('M62 503H434M62 497v12M434 497v12',C,2)+R(186,492,124,22,'var(--soft)','none',0)+T(248,509,'One second',17)];
// ---- configurarlo ----
const mini=(x,y)=>cara(x,y,.62);
WIKI.pasos('radiocasa',[
()=>lap(16,44,1.05)+red('M142 104H176V24H216V36')+cara(180,36,.62)+R(196,20,46,26,'#111','#fff',4,2)+t(219,40,'DS',22),
()=>cara(204,14,.62)+R(14,52,112,96,'#414042','#8c8c8c',7,3)+t(70,76,'PDH',22)+R(20,96,20,14,'#111','#777',2,1)+R(20,114,20,14,ROJO,'#5c100a',2,1)+fus(56,84,1.05)+cab('M250 158V180H138V121H126',ROJO,7)+cab('M241 158V169H150V103H126',NEG,7),
()=>vent(26,50,248,112,'radio.local',t(150,122,'VH-109',30,'#111')),
()=>vent(26,50,248,122,'radio.local',O(52,102,9,'#0b6cf0','#063f8f',2)+O(52,102,3.5,'#fff')+t(68,109,'Robot Radio Mode',20,'#111','start')+R(42,122,216,38,'#fff','#555',5,2.5)+t(150,151,'2283',28,'#111')),
()=>vent(26,50,248,122,'radio.local',T(42,106,'6 GHz',21,'#111','start',600)+R(42,116,216,42,'#fff','#555',5,2.5)+[0,1,2,3,4,5,6,7].map(i=>O(66+24*i,137,6,'#111')).join(''))+G(228,96,1,O(0,0,13,'none','#c9a227',6)+L('M12 4L38 16M28 12l-4 10M36 16l-4 9','#c9a227',6)),
()=>vent(26,50,248,112,'radio.local',boton(56,104,188,'Configure',24))+fl('M196 184L178 160',174,154,-128,'#cf2e22')]);
// SystemCore Mode
WIKI.pasos('radiomodo',[
()=>R(24,24,64,32,'#9aa0a5','#555',16,3)+O(40,40,12,'#fff','#555',2)+T(102,48,'OFF',26,C,'start',700)+P.sc(24,76,.62)+R(154,90,136,40,'var(--bg)','var(--red)',6,3)+T(222,117,'10.22.83.?',24,'var(--red)','middle',600)+mal(270,40)+T(150,172,'another address',22),
()=>R(24,24,64,32,'#1b7a3c','#0c4a22',16,3)+O(72,40,12,'#fff','#0c4a22',2)+T(102,48,'ON',26,C,'start',700)+P.sc(24,76,.62)+R(154,90,136,40,'var(--bg)','var(--grn)',6,3)+T(222,117,'10.22.83.2',24,'var(--grn)','middle',600)+bien(270,40)+T(150,172,'robot.local',22)],'',1);
// practicar con dos radios
FIG.radiopractica=['-8 -8 464 362',()=>fondo(464,362)+lap(-2,52,.9)+red('M106 102H112V30H132V40')+cara(118,38,.7)+enchufe(8,190,.95)+cab('M60 226H84',NEG,7)+R(82,204,66,44,'#26282b','#8c8c8c',6,3)+t(115,233,'12 V',22)+cab('M178 201V234H148',ROJO,6)+cab('M170 201V218H148',NEG,6)+T(146,20,'Practice radio',17,C,'start',600)+T(36,284,'Wall outlet',16,C,'middle',600)+aire('M204 112H330')+T(262,96,'6 GHz',20,'var(--blue)','middle',600)+cara(338,38,.7)+T(376,24,'Robot radio',17,C,'middle',600)+cab('M400 202V252',ROJO,6)+cab('M391 202V252',NEG,6)+R(346,250,98,66,'#414042','#8c8c8c',6,3)+t(395,274,'PDH',19)+t(395,303,'10 A',22)+mal(226,232)+P.mk(196,248,.4)+L('M196 250L268 312','var(--red)',5)+T(265,138,'same number,',17,C)+T(265,159,'same key',17,C)+T(236,340,'never a battery',16,'var(--red)','middle',600)];
// ---- en el evento ----
WIKI.pasos('radioevento',[
()=>cara(104,24,.66,[VERDE,VERDE,'','',''],[0,1,0,0,0])+T(236,86,'2.0.1',32,C,'middle',600)+bien(236,122),
()=>lap(20,40,1.1,t(60,42,'2283',26,'#111'))+R(12,132,140,14,'#7a4a26','#4a2a12',2,2)+R(24,146,12,36,'#7a4a26')+R(128,146,12,36,'#7a4a26')+red('M150 110H206V160')+cara(200,30,.62),
()=>vent(26,50,248,112,'radio.local',boton(56,104,188,'Configure',24))+L('M60 60L240 156M240 60L60 156','var(--red)',12),
()=>lap(18,66,.95)+red('M130 126H190')+P.sc(188,98,.54)+L('M96 48Q124 24 152 48M108 56Q124 42 140 56','var(--mut)',6)+O(124,60,4,'var(--mut)')+L('M96 64L152 22','var(--red)',7),
()=>vent(26,50,248,112,'radio.local',boton(56,104,188,'Configure',24))+fl('M196 184L178 160',174,154,-128,'#cf2e22')+bien(262,46)]);
WIKI.pasos('radioantes',[
()=>cara(150,14,.7)+[0,1,2].map(i=>L(`M${140-22*i} ${70+13*i-18*i}L${118-22*i} ${70+13*i-18*i}`,'none',1)).join('')+L('M142 72L108 58M142 90H102M142 108L108 122','#e6ca3a',7)+G(20,64,1,`<path d="M0 26Q32-6 64 26Q32 58 0 26z" fill="#fff" stroke="#111" stroke-width="4"/>`+O(32,26,11,'#111')),
()=>fus(24,44,1.35)+fl('M61 14V24',61,30,90,C)+cab('M130 74H214',NEG,13)+cab('M130 112H214',ROJO,13)+fl('M228 93H262',268,93)+R(118,56,26,76,'#414042','#8c8c8c',4,3),
()=>red('M8 95H92',11)+clav(112,95,90,1.9)+ojo(112,95,46)+bien(230,60)+clav(230,130,90,1.2,1)+mal(268,102),
()=>cara(28,14,.7,[VERDE,VERDE,'','',''],[0,0,0,0,0])+led(170,64,VERDE,0,14)+T(198,73,'PWR',28,C,'start',600)+led(170,122,VERDE,0,14)+T(198,131,'SYS',28,C,'start',600)]
,'');
// ---- firmware ----
WIKI.pasos('radiofirm',[
()=>vent(26,50,248,112,'192.168.69.1/status',t(150,124,'2.0.1',36,'#111'))+fl('M262 118H222',214,118,180,'#cf2e22'),
()=>R(92,26,116,98,'#fff','#555',6,3)+t(150,60,'Radio',26,'#111')+t(150,90,'Variant',26,'#111')+fl('M150 132V158',150,166,90)+L('M86 164V180H214V164',C,6),
()=>vent(26,40,248,138,'radio.local',T(42,96,'Checksum',22,'#111','start',600)+R(42,106,216,40,'#fff','#555',5,2.5)+t(150,134,'a3f9…7c1',24,'#111')),
()=>vent(26,50,248,112,'radio.local',boton(56,104,188,'Upload',24))+fl('M196 184L178 160',174,154,-128,'#cf2e22'),
()=>cara(50,14,.7,[VERDE,VERDE,'','',''],[0,.5,0,0,0])+P.principal(150,30,1.02)+L('M154 34L268 120M268 34L154 120','var(--red)',10)+T(212,166,'2 to 3 min',28,C,'middle',600),
()=>led(70,70,VERDE,0,17)+T(104,81,'PWR',30,C,'start',600)+led(70,132,VERDE,1,17)+T(104,143,'SYS',30,C,'start',600)+bien(220,104)]);
// ---- se reinicia ----
WIKI.pasos('radioreinicia',[
()=>lado(46,10,1,1)+cab('M221 100V170',NEG,11)+cab('M245 100V170',ROJO,11)+fl('M268 120V156',268,164,90)+fl('M198 120V156',198,164,90),
()=>R(84,126,132,50,'#1b1b1b','#8c8c8c',6,3)+R(110,132,22,14,'#000')+R(168,132,22,14,'#000')+G(150,74,1,'')+`<g transform="rotate(-9 150 90)">${fus(102,38,1.8)}</g>`+fl('M250 50V104',250,112,90)+ojo(150,130,30),
()=>cab('M8 80H292',ROJO,10)+cab('M8 104H292',NEG,10)+R(106,58,88,68,'#5c2a86','#8c8c8c',6,3)+L('M104 56L196 128M196 56L104 128','var(--red)',11),
()=>red('M8 95H60',11)+clav(80,95,90,1.9,1)+ojo(82,95,44)+fl('M144 95H164',172,95,0,C)+clav(246,95,90,1.9),
()=>vent(26,50,248,112,'radio.local',t(150,124,'1.2.5 +',34,'#111')),
()=>viga(28,20,28,160)+viga(28,146,240,28)+cara(60,16,.42)+fl('M214 96Q206 50 142 48',134,48,184)+P.neo(180,96,.9),
()=>R(70,60,160,70,'#c3c7cb','#6b6f73',5,3)+O(100,140,20,'#333','#8c8c8c',5)+O(200,140,20,'#333','#8c8c8c',5)+R(132,16,30,48,'#202225','#8c8c8c',4,3)+led(147,34,VERDE,0,5)+fl('M50 96H20',14,96,180)+fl('M250 96H280',286,96)]);
// ---- switch ----
const sws=ok=>()=>fondo(464,398)+cara(14,ok?10:10,.9)+(ok?tag(38,220,'AUX1',50)+tag(88,220,'RIO',38)+red('M88 248V276H262V70H300')+P.sc(296,44,.78)+bien(212,44)+red('M38 248V338H120')+sw(118,316,1.05)+red('M150 316V300H330V318')+P.limelight(296,316,.9)+pi(384,312,.56)+red('M200 358V378H410V350')+cab('M190 316V178H300',ROJO,7)+cab('M202 316V192H300',NEG,7)+R(296,154,146,54,'#414042','#8c8c8c',6,3)+t(369,178,'PDH',18)+t(369,199,'own channel',15):
tag(66,220,'RIO',40)+red('M66 248V330H150')+sw(150,308,1.05)+mal(66,290)+red('M210 308V130H296')+P.sc(292,90,.78)+red('M250 308V268H330')+P.limelight(330,246,1)+fl('M88 356H130',136,356,0,'#cf2e22')+T(148,376,'power can come back',18,'var(--red)','start',600));
FIG.radioswitch=['-8 -8 464 398',sws(1)];FIG.radioswitchmal=['-8 -8 464 398',sws(0)];
// ---- sí y no ----
WIKI.pasos('radiosi',[
()=>viga(8,106,284,26)+red('M40 95H260',10)+clav(28,95,-90,1.2)+clav(272,95,90,1.2)+cincho(82,106,54)+cincho(218,106,54),
()=>cara(60,24,.62)+cara(170,24,.62,['','','','',''])+R(168,112,70,30,'#fff','#333',4,2)+t(203,134,'2283',22,'#111'),
()=>viga(214,14,30,164)+cara(138,20,.62)+L('M130 92H34','var(--blue)',4)+fl('M60 92H44',38,92,180)+T(82,72,'30 cm',28,C,'middle',600)+T(82,124,'clear',22),
()=>viga(116,6,68,178)+cara(115,20,.65)+R(103,46,94,9,'#ddd','#777',3,2)+R(103,140,94,9,'#ddd','#777',3,2)+[0,1,2].map(i=>`<g class="onda">${L(`M${214+20*i} 120q-8-12 0-24t0-24`,'var(--red)',5)}</g>`).join('')]
,'si');
WIKI.pasos('radiono',[
()=>R(76,8,150,176,'#e8a24a','#8a5312',8,5)+cara(112,22,.66)+[0,1].map(i=>`<g class="onda">${L(`M${94+112*i} 120q-8-12 0-24t0-24`,'var(--red)',5)}</g>`).join(''),
()=>viga(40,40,220,28)+R(112,68,76,32,'#202225','#8c8c8c',5,3)+led(130,100,VERDE,0,5)+L('M130 112L112 144M150 112V148M170 112L188 144','#e6ca3a',6)+L('M20 166H280',C,6),
()=>cara(56,22,.62)+P.kraken(142,66,1.4)+ojo(134,96,24)]
,'no');
// ==== cámaras ====
FIG.camaras=['-8 -8 464 420',()=>fondo(464,420)+cara(178,10,.9)+tag(202,220,'AUX1',50)+tag(256,220,'AUX2',50)+red('M202 248V330H112')+P.limelight(10,304,1.15)+T(60,380,'Limelight',18,C,'middle',600)+red('M256 248V330H336')+pi(336,298,.95)+T(386,384,'Orange Pi',18,C,'middle',600)+
R(8,20,96,66,'#414042','#8c8c8c',6,3)+t(56,46,'PDH',19)+t(56,72,'5 A',21)+cab('M42 86V304',ROJO,8)+cab('M58 86V304',NEG,8)+T(70,190,'12 V',22,C,'start',600)+
R(340,20,96,66,'#414042','#8c8c8c',6,3)+t(388,58,'PDH',19)+cab('M378 86V152',ROJO,8)+cab('M394 86V152',NEG,8)+regul(340,152,1)+cab('M378 200V296',ROJO,8)+cab('M394 200V296',NEG,8)+T(406,256,'5 V',22,C,'start',600)+P.camara(204,350,.9)+L('M244 370H300V346H336','#222',7)+L('M244 370H300V346H336','#999',3)+T(196,376,'USB',17,C,'end')];
const rango=[['Limelight 4',5,26],['Limelight 3',4.1,16,24],['Limelight 3G',4.1,16,24],['Orange Pi 5',5,5],['Quest',5,5]];
FIG.camvolts=['-8 -8 464 400',()=>{const X=v=>20+v*15.6;return fondo(464,400)+R(X(10),30,X(13)-X(10),326,'#f0c63c55','none',4)+T(X(11.5),20,'battery',17,C,'middle',600)+rango.map(([n,a,b,c],i)=>{const y=36+64*i,u=a==b;return T(20,y+18,n,18,C,'start',600)+R(20,y+26,410,18,'var(--line)','none',4)+(c?R(X(b),y+26,X(c)-X(b),18,'none','var(--grn)',2,2.5)+T(X(c),y+18,'red button: 24 V',15,'var(--grn)','end'):'')+(u?R(X(a)-6,y+22,14,26,'var(--red)','none',3)+T(X(a)+18,y+18+22,'only 5 V',17,'var(--red)','start',700):R(X(a),y+26,X(b)-X(a),18,'var(--grn)','none',4))}).join('')+[0,5,12,19,26].map(v=>L(`M${X(v)} 356v8`,C,2)+T(X(v),382,v+(v==26?' V':''),17)).join('')}];
WIKI.pasos('camlime',[
()=>P.principal(24,60,.95)+P.sb50(176,58,.62)+P.sb50(236,58,.62)+fl('M206 150H190',184,150,180)+fl('M244 150H262',266,150),
()=>P.limelight(184,66,1.2)+R(20,62,82,58,'#414042','#8c8c8c',6,3)+t(61,101,'5 A',28)+cab('M102 84H184',ROJO,10)+cab('M102 102H184',NEG,10)+T(144,160,'18 AWG',28,C,'middle',600),
()=>cara(48,14,.7)+red('M124 137H252V104')+R(138,120,76,34,'#111','#fff',4,2.5)+t(176,146,'AUX1',26)+P.limelight(198,60,1.08),
()=>vent(20,50,260,122,'10.22.83.11:5801',T(36,108,'Static',26,'#111','start',600)+R(36,118,228,40,'#fff','#555',5,2.5)+t(150,147,'10.22.83.11',26,'#111')),
()=>viga(8,112,190,26)+P.limelight(204,66,1)+red('M8 104H204',9)+cab('M8 84H204',ROJO,8)+cab('M8 74H204',NEG,8)+cincho(60,104,66)+cincho(168,104,66)]);
WIKI.pasos('camorange',[
()=>R(8,66,72,56,'#414042','#8c8c8c',6,3)+t(44,103,'PDH',26)+cab('M80 86H112',ROJO,9)+cab('M80 102H112',NEG,9)+regul(110,62,1.35)+cab('M234 86H292',ROJO,9)+cab('M234 102H292',NEG,9)+T(172,164,'4 A +',28,C,'middle',600),
()=>regul(20,66,1.2)+R(186,24,92,146,'#e6b422','#5a4408',12,4)+R(198,38,68,42,'#b9c4a8','#000',4,2)+t(232,69,'5.2',30,'#111')+O(232,122,24,'#333','#8c8c8c',3)+L('M232 122V102','#f0c63c',6)+cab('M130 84H160V152H190',ROJO,7)+cab('M130 108H146V166H206',NEG,7),
()=>pi(140,58,1.35)+cab('M8 94H100',ROJO,9)+cab('M8 110H100',NEG,9)+R(92,82,34,40,'#ddd','#777',5,3)+fl('M108 144H132',138,144)+T(76,58,'5 V',30,C,'middle',600),
()=>cara(48,14,.7)+red('M124 137H252V110')+R(138,120,76,34,'#111','#fff',4,2.5)+t(176,146,'AUX2',26)+pi(192,46,.9),
()=>P.camara(24,58,1.7)+L('M98 95H190','#222',9)+L('M98 95H190','#999',4)+pi(184,56,1.05)+T(140,76,'USB',26,C,'middle',600)]);
WIKI.pasos('campoe',[
()=>cara(12,14,.7)+red('M88 95H172',10)+[0,1,2].map(i=>`<path d="M${108+22*i} 82l-9 15h8l-4 12 13-17h-8l5-10z" fill="#f0c63c" stroke="#7a5a00" stroke-width="1.5"/>`).join('')+T(238,107,'12 V',34,C,'middle',700)+T(200,160,'V1, V1.5',26,'var(--mut)'),
()=>cara(12,14,.7)+red('M88 95H172',10)+[0,1,2].map(i=>`<path d="M${108+22*i} 82l-9 15h8l-4 12 13-17h-8l5-10z" fill="#f0c63c" stroke="#7a5a00" stroke-width="1.5"/>`).join('')+T(238,107,'54 V',34,'var(--red)','middle',700)+T(200,160,'V2',26,'var(--mut)')],'');
WIKI.pasos('camsi',[
()=>[['5 A',30],['10 A',112]].map(([n,y])=>R(30,y,84,54,'#414042','#8c8c8c',6,3)+t(72,y+37,n,26)).join('')+cab('M114 50H190',ROJO,8)+cab('M114 62H190',NEG,8)+cab('M114 132H214',ROJO,8)+cab('M114 144H214',NEG,8)+P.limelight(190,34,1.05)+cara(214,104,.33),
()=>viga(8,106,284,26)+red('M40 95H260',10)+clav(28,95,-90,1.2)+clav(272,95,90,1.2)+cincho(82,106,54)+cincho(218,106,54),
()=>R(30,60,100,60,'#1f5a35','#8c8c8c',5,3)+t(80,99,'2027.1',26)+R(170,60,100,60,'#2d2f33','#8c8c8c',5,3)+t(220,99,'2027.1',26)+T(150,102,'=',34,C,'middle',700)+T(80,152,'Pi',26)+T(220,152,'code',26)],'si');
WIKI.pasos('camno',[
()=>pi(166,62,1.15)+cab('M8 92H160',ROJO,10)+cab('M8 108H160',NEG,10)+T(76,74,'12 V',32,'var(--red)','middle',700)+`<g class="onda">${L('M206 52q-9-10 0-20t0-20M240 52q-9-10 0-20t0-20','#777',6)}</g>`,
()=>P.sc(12,54,.78)+pi(204,66,.8)+L('M64 60V34H186V82H200','#222',9)+L('M64 60V34H186V82H200','#999',4)+T(180,168,'USB',28,C,'middle',600),
()=>R(26,46,120,98,'#2f6fd6','#fff',5,3)+[0,1].map(i=>R(44+46*i,60,36,52,'#f4f4f4','#0c2f66',3,2)+R(48+46*i,i?86:64,28,20,i?'#333':'#e2382b','#000',2,1)+t(62+46*i,136,i+1,20)).join('')+T(218,86,'PoE',34,C,'middle',700)+T(218,122,'ON',30,'var(--red)','middle',700),
()=>R(20,66,112,54,'#26282b',NAR,6,4)+t(76,102,'18 V',28,NAR)+red('M132 93H196',10)+P.camara(198,60,1.5)+ojo(231,93,48)],'no');
WIKI.pinta();
}
