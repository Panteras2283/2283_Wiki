// Dibujos de la página Cómo contribuir. Los nombres de botones son los de GitHub; las pantallas son inventadas. El artículo de ejemplo, llantas, no existe.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{O,t,G,fl,ROJO,GRIS,AZ}=P,AMA='#f0c63c',VER='#1b7a3c',BOT='#2f6fd6',NE='#141414',BL='#f4f4f4',AC='#7fb0ff',VC='#7fd89a',RC='#ff9d94';
Object.assign(ES,{"You type":"Escribes","You see":"Se ve","1. **Measure.** In volts.":"1. **Mide.** En volts.","2. **Write it down.**":"2. **Anota.** En la hoja.","Measure":"Mide","In volts.":"En volts.","Write it down":"Anota","On the sheet.":"En la hoja.",
"### 120 Ω | Terminator":"### 120 Ω | Resistencia","Terminator":"Resistencia","&lt;!-- menu: Lights --&gt;":"&lt;!-- menu: Luces --&gt;","## What each light says":"## Qué dice cada luz","What each light says":"Qué dice cada luz","Lights":"Luces","Faults":"Fallas","Wiring":"Cableado",
"- Fresh battery":"- Batería nueva","- Tight bumpers":"- Bumpers firmes","Fresh battery":"Batería nueva","Tight bumpers":"Bumpers firmes","- With zip ties":"- Con cinchos","- With tape":"- Con cinta","With zip ties":"Con cinchos","With tape":"Con cinta","blank line":"línea en blanco",
"&gt; The robot will move.":"&gt; El robot se va a mover.","The robot will move.":"El robot se va a mover.","**Mac and Linux**":"**Mac y Linux**","Mac and Linux":"Mac y Linux","See changes":"Ver cambios","Update":"Actualizar",
"## Lights":"## Luces","### Green":"### Verde","All good.":"Todo bien.","### Red":"### Rojo","Look for it.":"Búscala.","&gt; Power off.":"&gt; Apaga antes.","Green":"Verde","Red":"Rojo","Power off.":"Apaga antes.","section":"sección","column":"columna","notice":"aviso",
"on main":"en main","new branch":"rama nueva","Please review it":"¿Lo revisas?","English":"Inglés","Spanish":"Español","Without it:":"Si falta:","the English site shows Spanish":"el sitio en inglés la muestra en español","Windows:":"Windows:","- Wheels: llantas/index.md":"- Llantas: llantas/index.md","- [Wheels](llantas/index.md)":"- [Llantas](llantas/index.md)","Home page":"Página de inicio","Menu":"Menú",
"token":"token","Name":"Nombre","Source":"Fuente","Dec 2026":"dic 2026","Tested":"Probado","Not tested":"Sin probar"});
const mono=(x,y,s,z,f='#111',a='start',w=600)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" font-weight="${w}" xml:space="preserve">${tr(s)}</text>`,
aqui=(x,y,w,h,r=9)=>R(x-5,y-5,w+10,h+10,'none','#6d5205',r+3,8)+R(x-5,y-5,w+10,h+10,'none',AMA,r+3,5),
persona=(x,y,s=1,c='#9aa0a5')=>G(x,y,s,O(0,0,15,c,'#333',3)+`<path d="M-26 58V44Q-26 20 0 20T26 44V58z" fill="${c}" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`),
lapiz=(x,y,s=1,c='#111')=>G(x,y,s,`<path d="M0 20L3 11L15-1L21 5L9 17z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`+L('M11 3L17 9',c,3)),
palo=(x,y,s=1,c=VER)=>L(`M${x-8*s} ${y}l${5.5*s} ${6*s}l${10*s}-${13*s}`,c,5*s),
// renglón del árbol de archivos: carpeta o archivo, con sangría n
rama=(x,y,n,s,car,on=0,w=0)=>(n?L(`M${x+n*30-15} ${y-26}V${y}H${x+n*30-3}`,GRIS,3):'')+(on?R(x+n*30-2,y-17,w,34,AMA,'#6d5205',5,2.5):'')+(car?P.carpeta(x+n*30+4,y-13,.36):P.archivo(x+n*30+8,y-13,.34))+mono(x+n*30+42,y+6,s,18,on?'#111':C);

// lo que escribes arriba y lo que se ve abajo, en 300 x 250. ls: renglón, o [renglón, color]; '' es un renglón en blanco que hace falta
const par=(ls,ve,a=22,z=17)=>{const h=ls.length*a+14,y=30;return T(10,21,'You type',17,'var(--mut)','start',600)+R(6,y,288,h,NE,'#8c8c8c',7,2.5)+ls.map((l,i)=>{const[s,c]=Array.isArray(l)?l:[l,BL],Y=y+7+a*i;return s?mono(16,Y+a*.76,s,z,c):R(12,Y+2,276,a-3,'none',AMA,3,2).replace('/>',' stroke-dasharray="5 5"/>')+t(150,Y+a*.76,'blank line',15,AMA)}).join('')+
fl(`M150 ${y+h+6}V${y+h+12}`,150,y+h+16,90)+T(10,y+h+24,'You see',17,'var(--mut)','start',600)+G(0,y+h+34,1,ve(250-y-h-42))},
num=(x,y,n)=>O(x,y,14,'var(--hero)')+T(x,y+6,n,17,'var(--heroink)','middle',600);
WIKI.pasos('ctformato',[
()=>par(['1. **Measure.** In volts.',['2. **Write it down.**',BL]],h=>num(26,26,1)+T(48,33,'Measure',21,C,'start',700)+T(12,66,'In volts.',18,C,'start')+num(166,26,2)+T(188,33,'Write it down',tr('Write it down').length>8?17:21,C,'start',700)+T(152,66,'On the sheet.',18,C,'start')),
()=>par(['### 120 Ω | Terminator'],h=>T(12,64,'120 Ω',62,C,'start',500)+T(12,104,'Terminator',23,C,'start',700)),
()=>par([['&lt;!-- menu: Lights --&gt;',VC],'## What each light says'],h=>R(6,2,288,40,NE,'#8c8c8c',4,2)+t(18,28,'Wiring',18,'#ddd','start')+t(118,28,'Lights',20,AMA,'start',700)+L('M118 37H172',AMA,4)+t(204,28,'Faults',18,'#ddd','start')+T(12,82,'What each light says',26,C,'start',700)),
()=>par([['&lt;!-- vista: lista --&gt;',VC],'- Fresh battery','- Tight bumpers'],h=>R(6,-2,288,88,'var(--bg)',C,12,4)+[['Fresh battery',1],['Tight bumpers',0]].map(([s,on],i)=>R(24,10+38*i,26,26,on?VER:'#fff','#555',5,2.5)+(on?palo(36,24,.95,'#fff'):'')+T(64,30+38*i,s,21,C,'start')).join('')),
()=>par([['&lt;!-- vista: si --&gt;',VC],'','- With zip ties',['&lt;!-- vista: no --&gt;',VC],'','- With tape'],h=>palo(20,30,1.1,'var(--grn)')+T(38,37,'With zip ties',20,C,'start')+L('M168 21l16 16m0-16l-16 16','var(--red)',5)+T(196,37,'With tape',20,C,'start'),20,16.5),
()=>par([['&lt;!-- vista: peligro --&gt;',VC],'&gt; The robot will move.'],h=>R(6,6,288,74,'#b3261e','none',8)+t(22,51,'The robot will move.',22,'#fff','start')),
()=>par(['**Windows**','```','py tools/wiki_map.py','```','**Mac and Linux**'],h=>T(12,20,'Windows',18,C,'start',700)+L('M12 28H82',C,3.5)+T(104,20,'Mac and Linux',18,'var(--mut)','start')+R(6,34,288,28,NE,'none',5)+mono(16,54,'py tools/wiki_map.py',16,BL),20,16.5),
()=>par([['&lt;!-- vista: comandos --&gt;',VC],'## Git'],h=>T(8,24,'Git',26,C,'start',700)+[['See changes','git status'],['Update','git pull']].map(([a,b],i)=>T(8+148*i,54,a,17.5,C,'start',600)+R(6+148*i,62,140,34,NE,'none',5)+mono(15+148*i,85,b,17,BL)).join(''))],'',1,250);

// lo básico, sin marcas especiales
FIG.ctbase=['-8 -8 464 296',()=>fondo(464,296)+T(6,18,'You type',18,C,'start',600)+T(212,18,'You see',18,C,'start',600)+R(2,28,186,248,NE,'#8c8c8c',8,3)+[['## Lights',AC],['',BL],['### Green',AMA],['All good.',BL],['### Red',AMA],['Look for it.',BL],['',BL],['&gt; Power off.',RC]].map(([s,c],i)=>s&&mono(14,58+28*i,s,19,c)).join('')+
R(208,28,238,248,'var(--bg)',C,8,3)+T(222,66,'Lights',32,C,'start',700)+R(218,78,218,104,'none',GRIS,6,2).replace('/>',' stroke-dasharray="6 6"/>')+L('M327 84V176',GRIS,2,'stroke-dasharray="6 6"')+[['Green','All good.'],['Red','Look for it.']].map(([a,b],i)=>T(228+108*i,110,a,21,C,'start',700)+T(228+108*i,136,b,17,C,'start')).join('')+R(218,196,218,42,'var(--hero)','none',7)+T(232,224,'Power off.',20,'var(--heroink)','start')+
[['##','section',AC,326,44,110],['###','column',AMA,262,151,130],['&gt;','notice',RC,336,246,100]].map(([a,b,c,x,y,w])=>R(x,y,w,24,c,'#333',5,2)+mono(x+8,y+18,a,16)+t(x+w-8,y+18,b,16.5,'#111','end')).join('')];

// corregir un artículo
WIKI.pasos('ctcorrige',[
()=>P.ventana(48,8,244,174,'GitHub','','var(--bg)')+rama(58,58,0,'docs',1)+rama(58,96,1,'can',1)+rama(58,134,2,'index.md',0,1,140)+rama(58,168,2,'index.en.md',0)+P.cursor(244,132,1),
()=>P.ventana(48,8,244,174,'GitHub','','#fff')+R(52,38,236,36,'#ececec','none',0)+mono(62,62,'index.md',18)+R(242,41,36,30,'#fff','#555',5,2.5)+lapiz(249,46,.95)+aqui(242,41,36,30,5)+[96,120].map((y,i)=>L(`M64 ${y}H${[270,232][i]}`,'#a9adb1',7)).join('')+R(58,134,224,32,'#c5ebd0','#1b7a3c',4,2)+L('M68 150H190','#1b7a3c',7)+`<g class="slow">${L('M206 140V160','#111',4)}</g>`+P.cursor(262,68,.9),
()=>P.boton(56,8,'Commit changes…',190,VER,36)+fl('M150 50V54',150,58,90)+R(8,72,284,68,'#fff','#444',7,3)+O(28,90,8,'#fff','#777',2.5)+t(46,96,'main',18,'#777','start')+L('M44 90H90','#b3261e',3)+R(14,104,272,31,AMA,'#6d5205',5,2)+O(28,119.5,8,'#fff','#333',2.5)+O(28,119.5,4,BOT)+t(46,126,'new branch',19,'#111','start')+P.boton(8,150,'Create pull request',240,VER,34)+P.cursor(232,164,.9),
()=>`<path d="M62 8H190Q200 8 200 18V46Q200 56 190 56H176L180 72L158 56H62Q52 56 52 46V18Q52 8 62 8z" fill="#fff" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`+t(126,39,'Please review it',21,'#111')+persona(232,30,.9)+P.rama('M10 164H290',VER)+P.rama('M42 164C60 164 60 118 84 118H150C176 118 176 164 196 164',AZ)+[42,250].map(x=>P.commit(x,164,VER,10)).join('')+[96,140].map(x=>P.commit(x,118,AZ,10)).join('')+P.bien(196,164)+T(292,146,'main',18,'var(--grn)','end',600)],'n',1);

// escribir un artículo nuevo
const cinta=(x,y,s,c,w=78)=>R(x,y,w,26,c,'#0005',5,2)+t(x+w/2,y+19,s,17);
WIKI.pasos('ctnuevo',[
()=>rama(48,28,0,'docs',1)+rama(48,74,1,'llantas',1,1,142)+rama(48,120,2,'index.md',0,1,140)+cinta(120,146,'Spanish',VER,100)+t(256,82,'+',34,'var(--grn)')+t(284,128,'+',34,'var(--grn)'),
()=>P.archivo(70,14,1.05).replace(/M10 30.*?40H46/,'M10 30H46M10 40H40')+P.archivo(198,14,1.05)+mono(99,116,'index.md',17,C,'middle')+mono(222,116,'index.en.md',17,C,'middle')+cinta(57,62,'Spanish',VER,84)+cinta(186,62,'English',AZ,84)+L('M10 130H290','var(--line)',3)+T(12,153,'Without it:',18,'var(--red)','start',600)+T(12,177,'the English site shows Spanish',tr('the English site shows Spanish').length>32?15.5:18,C,'start',600),
()=>P.ventana(48,6,244,84,'mkdocs.yml',mono(12,22,'nav:',16)+R(6,29,232,24,'#c5ebd0','none',3)+mono(12,46,'- Wheels: llantas/index.md',14),'#fff')+P.ventana(8,100,284,82,'docs/index.md',t(14,19,'Home page',16,'#333','start')+R(6,25,272,24,'#c5ebd0','none',3)+mono(12,42,'- [Wheels](llantas/index.md)',15.5),'#fff')+t(284,25.5,'Menu',16,AMA,'end'),
()=>rama(48,28,0,'llantas',1)+rama(48,66,1,'index.md',0)+rama(48,104,1,'img',1,1,98).replace(`V${104}`,'V104')+rama(48,152,2,'llanta.png',0)+L('M63 66V104',GRIS,3)+R(214,52,78,78,'#fff','#444',5,3)+O(253,91,26,'#333','#111',3)+O(253,91,10,'#c7c7c7','#111',2)+[0,60,120].map(a=>`<path d="M227 91H279" stroke="#c7c7c7" stroke-width="3" transform="rotate(${a} 253 91)"/>`).join(''),
()=>P.term(8,42,284,['python3 tools/wiki_map.py',['MAP.md written',VC],['✗ …the English version',RC],['  is missing',RC]],16.5)+T(46,29,'Windows:',17,C,'start',600)+mono(140,29,'py tools/wiki_…',15,C)],'n',1);

// reglas: letras grandes porque en el celular van chicas junto al texto
const llave=(x,y,s=1)=>G(x,y,s,O(0,0,26,AMA,'#6d5205',4)+O(-6,0,8,'var(--bg)','#6d5205',4)+`<path d="M24-8H104V26H88V10H76V22H62V10H24z" fill="${AMA}" stroke="#6d5205" stroke-width="4" stroke-linejoin="round"/>`),
eslabon=(x,y)=>`<g transform="translate(${x} ${y})rotate(-35)">${R(-46,-15,52,30,'none',AZ,15,9)+R(-2,-15,52,30,'none',AZ,15,9)}</g>`;
WIKI.pasos('ctreglas',[
()=>R(16,20,268,150,'#141414','#8c8c8c',10,4)+llave(70,68,1.05)+R(36,112,228,42,'none',RC,6,4)+[0,1,2,3,4,5].map(i=>O(62+35*i,133,9,RC)).join('')+L('M230 34L272 76M272 34L230 76','#ff5a4d',11),
()=>R(34,26,232,140,'#fff','#444',12,4)+R(34,26,232,26,AZ,'#444',8,4)+persona(88,88,1.05)+R(136,74,108,24,'#111','none',2)+R(136,112,84,24,'#111','none',2)+L('M222 132L272 178M272 132L222 178','#cf2e22',12),
()=>eslabon(74,72)+T(74,156,'Source',32,'var(--blue)','middle',600)+L('M28 166H120','var(--blue)',4)+R(162,34,118,130,'#fff','#444',10,4)+`<path d="M164 64V44Q164 36 172 36H270Q278 36 278 44V64z" fill="${ROJO}"/>`+L('M192 26V46M250 26V46','#444',7)+tr('Dec 2026').split(' ').map((s,i)=>t(221,102+42*i,s,38,'#111')).join(''),
()=>P.carro(20,64,.62)+T(80,158,'Tested',28,'var(--grn)','middle',600)+L('M150 20V172','var(--line)',4)+P.laptop(166,42,.6,t(76,68,'?',68,'#ffb3ab'))+T(226,158,'Not tested',tr('Not tested').length>9?25:28,'var(--red)','middle',600)],'');
WIKI.pinta();
}
