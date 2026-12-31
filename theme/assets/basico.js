// Dibujos de la página Lo básico: tres palabras, el camino de la corriente, cables, cortos y seguridad.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo}=WIKI,{G,O,t,cab,cob,par,viga,fl,ojo,bien,mal,ROJO,NEG,NAR,VE,AM,CU,AZ,GRIS}=P;
Object.assign(ES,{"Ring":"Anillo","Bracelet":"Pulsera","Take them off":"Quítatelos","Red hot":"Al rojo vivo","Turning on!":"¡Enciendo!"});
const chispa=(x,y,s=1)=>`<path class="fast" transform="translate(${x} ${y})scale(${s})" d="M0-26L6-9L22-16L12-1L28 8L10 9L12 26L0 13L-12 26L-10 9L-28 8L-12-1L-22-16L-6-9z" fill="#ffd23f" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>`,
// terminal de ojo con su cable a la izquierda; el ojo queda centrado en x,y
ojal=(x,y,c=ROJO)=>cab(`M${x-150} ${y}H${x-66}`,c,18)+R(x-72,y-12,40,24,'#c9ccd0','#55575a',3,2.5)+R(x-34,y-7,18,14,'#c9ccd0','none')+O(x,y,21,'#c9ccd0','#55575a',2.5),
perno=(x,y)=>`<path d="M${x-13} ${y}l6.5-11.3h13l6.5 11.3-6.5 11.3h-13z" fill="#7b8085" stroke="#333" stroke-width="2.5"/>`,
calor=(x,y)=>`<g class="onda">${L(`M${x} ${y}q-8-10 0-20t0-20M${x+22} ${y}q-8-10 0-20t0-20`,'var(--red)',5)}</g>`,
llave=(x,y,s,c,k,r=0)=>`<g transform="translate(${x} ${y})rotate(${r})scale(${s})"><path d="M0-14Q14-26 30-14L36-8H124L130-14Q146-26 160-14L146-6V6L160 14Q146 26 130 14L124 8H36L30 14Q14 26 0 14L14 6V-6z" fill="${c}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/></g>`,
giro=(x,y,r)=>fl(`M${x-r} ${y+r*.5}A${r} ${r} 0 1 1 ${x+r*.9} ${y+r*.45}`,x+r*.86,y+r*.52,112),
marca=(x,y,n)=>O(x,y,15,'var(--hero)','var(--bg)',2.5)+T(x,y+6.5,n,19,'var(--heroink)','middle',600),
corre=(d,c='#fff')=>L(d,c,3,'class="corre" stroke-dasharray="4 22"');
// tres palabras y una cuenta
WIKI.pasos('palabras',[
()=>P.mk(14,66,.64)+cab('M31 60V24H226V56',NEG,7)+cab('M112 60V42H184V56',ROJO,7)+R(158,54,130,92,'#1b1b1d','#8c8c8c',10,4)+R(170,66,106,48,'#b9c4a6','#333',4,2)+t(223,101,'12.7',36,'#111')+t(223,137,'V',20),
()=>P.cancoder(214,8,1)+L('M16 44H176','#2f6fd6',5)+`<path d="M174 33L194 44L174 55z" fill="#2f6fd6"/>`+T(16,30,'< 0.1 A',27,C,'start',600)+P.kraken(196,112,.98)+L('M16 142H156','#2f6fd6',28,'style="stroke-linecap:butt"')+`<path d="M154 112L192 142L154 172z" fill="#2f6fd6"/>`+t(84,152,'40 A',27),
()=>ojal(176,50)+perno(176,50)+bien(254,50)+ojal(176,142)+`<g transform="translate(9 -5)">${perno(176,142)}</g>`+calor(98,124)+ojo(180,140,33)+mal(254,142),
()=>T(150,52,'100 A × 0.01 Ω',34,C,'middle',600)+T(150,118,'= 1 V',58,'var(--red)','middle',700)+R(18,142,242,28,'#39a35c','none',3)+R(238,142,22,28,'#cf2e22','none',0)+L('M238 138v36','var(--bg)',3)+t(128,163,'11 V',21)],'');
// la vuelta completa: los números son los de los pasos de abajo
FIG.lavuelta=['-8 -8 464 340',()=>{const r1='M119 163V138H72V69H97',r2='M167 69H198V262H282V229',r3='M314 75H440V178H423',n1='M423 160H430V81H314',n2='M295 229V312H1V146H29V163';
return fondo(464,340)+P.mk(6,170,.75)+P.principal(84,32,.8)+P.pdh(218,34,.39,{7:ROJO},0)+P.kraken(346,146,.8)+[r1,r2].map(d=>cab(d,ROJO,9)).join('')+cab(n2,NEG,9)+cab(n1,NEG,5)+cab(r3,ROJO,5)+[r1,r2,r3].map(d=>corre(d)).join('')+[n1,n2].map(d=>corre(d,'#cfcfcf')).join('')+marca(27,275,1)+marca(132,14,2)+marca(266,16,3)+marca(376,212,4)+marca(410,212,5)+giro(350,170,15)}];
WIKI.pasos('partes',[
()=>P.mk(76,24,.86),
()=>P.principal(78,48,1.35)+cab('M6 110H100',ROJO,12)+cab('M218 110H294',ROJO,12)+fl('M222 178L180 152',176,150,212),
()=>P.pdh(56,4,.365,{8:ROJO,5:ROJO,1:ROJO},0)+[[33,44],[69,100],[120,156]].map(([a,b])=>fl(`M147 ${a}C176 ${a} 168 ${b} 192 ${b}`,196,b)).join('')+[[24,'40',NAR],[80,'20','#e6ca3a'],[136,'10',ROJO]].map(([y,n,c])=>R(218,y,62,40,c,'#0007',6,3)+t(249,y+30,n,27,n=='20'?'#111':'#fff')).join(''),
()=>P.max(66,78,1.75)+cab('M6 106H66',ROJO,11)+cab('M6 134H66',NEG,11)+[ROJO,NEG,'#f4f4f4'].map((c,i)=>cab(`M234 ${98+22*i}H294`,c,9)).join('')+R(66,24,168,30,'var(--soft)',C,6,3)+R(69,27,81,24,'#39a35c','none',3)+T(192,47,'50 %',23,C,'middle',600),
()=>P.kraken(44,66,1.5)+cab('M190 90H226',ROJO,12)+cab('M190 128H226',NEG,12)+fl('M292 90H242',234,90,180,'#cf2e22')+fl('M232 128H276',282,128,0,'#7a7a7a')+giro(46,102,24)]);
// completa o cortada
const lazo=(d,k)=>()=>P.mk(12,84,.56)+P.kraken(168,80,.95)+cab('M97 79V38H274V97H260',ROJO,8)+(k?cab('M29 79V20H120M160 20H288V122H260',NEG,8)+cob('M120 20H132M148 20H160',4):cab('M29 79V20H288V122H260',NEG,8))+(k?ojo(140,20,18)+mal(220,164):giro(172,108,17)+bien(220,164));
WIKI.pasos('cortado',[lazo(0,0),lazo(0,1)],'');
// dos tipos de cable
WIKI.pasos('doscables',[
()=>cab('M116 76H292',ROJO,24)+cab('M116 116H292',NEG,24)+corre('M288 76H122')+corre('M122 116H288','#cfcfcf')+P.kraken(8,62,1.15),
()=>par(8,46,196)+P.pigeon(210,12,1)+[NEG,ROJO,'#f4f4f4'].map((c,i)=>cab(`M8 ${122+16*i}H200`,c,6)).join('')+R(198,110,88,56,'#1b1b1d','#8c8c8c',6,3)+O(242,138,15,'#0a0a0a','#777',3)+O(242,138,6,'#cf2e22')],'');
// corto
WIKI.pasos('corto',[
()=>cab('M8 52H112Q150 52 160 88',ROJO,16)+cab('M8 138H112Q150 138 160 104',NEG,16)+cob('M157 78Q166 96 184 96H200M157 114Q166 98 184 100H200',7)+chispa(180,98,1.05)+calor(226,84),
()=>viga(16,132,268,36)+cab('M8 40H70Q92 40 92 84V104',ROJO,16)+cob('M92 104V136',8)+cab('M292 40H230Q208 40 208 84V104',NEG,16)+cob('M208 104V136',8)+chispa(92,134,1)+chispa(208,134,1)+L('M118 150H182','var(--red)',7,'class="corre" stroke-dasharray="4 22"'),
()=>viga(16,132,268,36)+cab('M8 40H70Q92 40 92 84V104',ROJO,16)+cob('M92 104V136',8)+ojo(92,126,30)+cab('M292 40H150',NEG,16)+T(214,112,'!',64,'var(--red)','middle',700)],'');
// el breaker
WIKI.pasos('elbreaker',[
()=>cab('M6 74H100',ROJO,14)+cab('M184 74H294',ROJO,14)+R(100,36,84,76,NAR,'#0007',8,3)+t(142,88,'40',36)+R(128,18,28,18,'#fff','#444',3,2.5)+bien(240,74)+O(142,136,11,'none',C,5)+L('M142 147V168M124 154H160M142 168L128 184M142 168L156 184',C,5)+mal(196,152),
()=>[[34,NAR,'40'],[186,'#1f8a4c','60']].map(([x,c,n])=>R(x,50,80,64,c,'#0007',8,3)+t(x+40,93,n,34)+R(x+10,114,12,32,GRIS,'#444',1,2)+R(x+58,114,12,32,GRIS,'#444',1,2)).join('')+fl('M126 82H158',164,82)+mal(268,48),
()=>P.mk(12,82,.6)+P.principal(178,82,.9)+cab('M103 76V44H192V123',ROJO,12)+`<rect x="112" y="18" width="72" height="52" rx="6" fill="var(--bg)" stroke="${C}" stroke-width="4" stroke-dasharray="8 7"/>`+mal(148,44)],'');
// 12 V queman
FIG.quema=['-8 -8 464 256',()=>fondo(464,256)+P.mk(24,84,.88)+llave(30,76,.96,'#ff5a2a','#8a1a08')+`<g class="onda">${llave(30,76,.96,'#ffb03a','#8a1a08')}</g>`+calor(68,54)+calor(116,54)+T(210,44,'Red hot',19,'var(--red)','start',600)+
O(272,122,24,'none','#8a6a10',13)+O(272,122,24,'none','#f0c63c',8)+`<path d="M272 98l-11-14 5-9h12l5 9z" fill="#9fd6ff" stroke="#2d6a96" stroke-width="2.5"/>`+`<ellipse cx="376" cy="118" rx="52" ry="34" fill="none" stroke="#55575a" stroke-width="15"/><ellipse cx="376" cy="118" rx="52" ry="34" fill="none" stroke="#c9ccd0" stroke-width="9"/>`+T(272,182,'Ring',18)+T(376,182,'Bracelet',18)+T(326,216,'Take them off',21,'var(--red)','middle',600)+mal(306,84)+mal(428,80)];
// sí
WIKI.pasos('cuidasi',[
()=>P.principal(98,8,.86)+R(137.5,59.6,24,17,'#7d150d','#fff',4,2)+[0,1].map(i=>G(i?172:78,112,.72,R(0,0,70,88,ROJO,'#7d150d',6,3)+L('M6 44H64','#7d150d',2)+t(35,34,'−',30)+t(35,76,'+',30))).join('')+cab('M6 128H78',NEG,11)+cab('M6 159H78',ROJO,11)+cab('M222 128H294',NEG,11)+cab('M222 159H294',ROJO,11)+fl('M146 102H128',122,102,180)+fl('M156 102H174',180,102),
()=>`<path d="M40 74H260L252 118Q246 136 224 136H190Q170 136 160 116Q150 100 140 116Q130 136 110 136H76Q54 136 48 118z" fill="#bfe3ffaa" stroke="${C}" stroke-width="7" stroke-linejoin="round"/>`+L('M40 76L12 58M260 76L288 58',C,9)+L('M74 92L96 118M186 92L208 118','#fff',6),
()=>P.principal(12,96,.78)+`<path d="M60 14H276Q290 14 290 28V66Q290 80 276 80H250L226 100L222 80H60Q46 80 46 66V28Q46 14 60 14z" fill="var(--bg)" stroke="${C}" stroke-width="4"/>`+T(168,58,'Turning on!',34,C,'middle',600)+O(222,120,14,'none',C,5)+L('M222 134V164M200 144H244M222 164L204 184M222 164L240 184',C,5),
()=>P.mk(66,58,.76)+cab('M46 20H90V46',NEG,11)+cab('M254 20H180V46',ROJO,11)+R(76,30,26,32,'#111','#999',5,2.5)+R(167,30,26,32,'#8a1a12','#fff',5,2.5)],'si');
// no
WIKI.pasos('cuidano',[
()=>P.mk(68,66,.7)+llave(70,46,1.05,'#aeb4ba','#3d4247',6)+ojo(174,60,22),
()=>viga(16,22,268,32)+cab('M70 38Q66 90 84 124',ROJO,13)+cob('M84 124Q88 134 92 150',7)+cab('M190 38Q206 84 176 122',NEG,13)+cob('M176 122Q170 132 164 148',7)+ojo(128,142,42),
()=>P.max(172,62,1.2)+cab('M20 76H172',GRIS,12)+cab('M20 106H172',GRIS,12)+T(82,56,'?',44,'var(--red)','middle',700)+T(82,158,'?',44,'var(--red)','middle',700)],'no');
WIKI.pinta();
}
