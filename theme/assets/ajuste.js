// Dibujos de la página Ajusta un mecanismo.
// Las curvas de K salen de una simulación, no están dibujadas a ojo. Cada una son puntos "tiempo valor" en milésimas: 1000 es el final de la gráfica y el objetivo.
// Modelo: V = kS + kV·velocidad + kA·aceleración, con 12 V de tope. Shooter: kS 0.25, kV 0.1193, tau 0.28 s, objetivo de 50 vueltas/s.
// Torreta: kV 4.67, kA 0.19, un cuarto de vuelta. Las que oscilan o zumban llevan 20 a 30 ms de retraso; corto y hoy, más fricción; pasa, más inercia; reves, el encoder al revés.
// mmv no es del motor: es el trapecio que pide Motion Magic. Dan lo mismo que las figuras velocidad y posicion.
{
const {R,T,L,F,C,P,FIG,ES,tr,fondo,forma}=WIKI,{O,G,t,cab,viga,fl,ojo,ROJO,NEG,NAR,VE,AM,AZ,GRIS}=P,YE='#f0c63c',VD='#1b7a3c',RED='var(--red)',GRN='var(--grn)',BLU='var(--blue)',MUT='var(--mut)';
Object.assign(ES,{"Target":"Objetivo","I want 50 turns per second":"Quiero 50 vueltas por segundo","It needs 6.2 V":"Necesita 6.2 V","only if it|holds weight":"solo si|carga peso","Far: pushes hard":"Lejos: empuja fuerte","Close: pushes gently":"Cerca: empuja poquito","Brake":"Freno","Without kD":"Sin kD","With kD":"Con kD",
"Disables":"Deshabilita","Space":"Espacio","Limit":"Límite","amps":"amperes","Reboot the roboRIO":"Reinicia el roboRIO","Only while enabled":"Solo si está habilitado","for 1 second":"durante 1 segundo","To clear it":"Para quitarlo","slowly":"poco a poco",
"Change a number":"Cambia un número","Hold the button":"Mantén el botón","Look at Speed":"Mira Speed","Let go: it stops":"Suelta: se detiene","No deploy":"Sin subir código",
"Goes at the very top":"Van hasta arriba","What it tells the motor":"Lo que le manda al motor","Puts Tune on the dashboard":"Pone Tune en el dashboard","Moves with your Volts":"Mueve con tus Volts","Moves with your gains":"Mueve con tus ganancias","Sends the speed out":"Publica la velocidad",
"Hold A":"Mantén A","Hold B":"Mantén B","Uses your Volts":"Usa tus Volts","Uses kS, kV, kP,|kD and Target":"Usa kS, kV, kP,|kD y Target","Let go: the motor stops":"Al soltar, el motor se detiene","Where they are":"Dónde están",
"Not yet":"Todavía no","speed at 6 V":"velocidad a 6 V","Kraken with no gearing: about 0.12":"Kraken sin reducción: cerca de 0.12","Too much":"De más","Go back":"Regresa","It recovers after each shot":"Se recupera entre tiro y tiro",
"weight":"peso","Turret:|no kG":"Torreta:|sin kG","Just past it":"Se pasa un poco","top speed":"velocidad máxima","half":"la mitad","Without Motion Magic":"Sin Motion Magic",
"Intake rollers":"Rodillos del intake","Turret":"Torreta","Intake pivot":"Pivote del intake","Velocity":"Velocidad","38.9 turns":"38.9 vueltas","1 turn":"1 vuelta","At the motor":"En el motor","At the turret":"En la torreta",
"This is right":"Así debe verse","Fast, and it stays":"Llega rápido|y se queda","Stops short|and stays there":"Se queda corto|y ya no avanza","Gets there,|but slowly":"Llega, pero|muy lento","Overshoots|and comes back":"Se pasa|y regresa","Keeps|oscillating":"Oscila|sin parar","Shakes or buzzes":"Vibra o zumba","Runs the|wrong way":"Se va al lado|contrario","Worked yesterday,|not today":"Ayer funcionaba|y hoy no",
"Check kS, kV and kG.|If right, raise kP.":"Revisa kS, kV y kG.|Si están bien, sube kP.","Raise kP. Full voltage?|Motor, gears or amps.":"Sube kP. ¿Voltaje a tope?|Motor, reducción o amperes.","Lower kP or add kD.":"Baja kP o agrega kD.","Cut kP in half.":"Baja kP a la mitad.","Lower kD. Look for|backlash too.":"Baja kD. Busca|también holgura.","Motor or encoder|is inverted.":"Motor o encoder|invertido.","Screws, belts, friction|and battery first.":"Primero tornillos, bandas,|fricción y batería.","yesterday":"ayer","today":"hoy","target":"objetivo","motor":"motor",
"Before":"Antes","Now":"Ahora","Faster":"Más rápido","In Phoenix":"En Phoenix","In REVLib":"En REVLib","Speed in":"Velocidad en","turns per second":"vueltas por segundo","kS and kV in volts":"kS y kV en volts","kP in volts":"kP en volts","kP in fraction|of motor output":"kP en fracción|de la salida del motor","for each turn/s":"por cada vuelta/s","for each RPM":"por cada RPM",});
const K={ks:"0 0 800 0 832 368 873 610 897 690 925 748 958 788 1000 815",
seis:"0 0 54 309 116 543 150 634 188 712 229 776 275 829 322 867 375 898 435 921 506 938 686 957 999 963",
sin:"0 0 54 320 116 562 150 656 188 737 229 803 275 858 322 898 375 929 435 953 506 971 686 990 999 997",
p1:"0 1 73 259 153 468 243 633 293 702 347 761 403 811 463 852 530 887 603 917 773 958 997 983",
p2:"0 1 83 323 167 587 237 736 273 791 317 842 367 885 420 918 480 944 550 964 723 987 997 997",
p4:"0 1 87 335 177 621 253 822 283 876 317 917 350 945 390 966 490 990 640 998 997 999",
pmal:"0 1 58 369 120 687 188 964 256 1175 268 1161 280 1103 324 684 340 616 426 961 494 1171 506 1155 518 1095 560 698 576 623 584 638 662 962 728 1169 734 1170 740 1160 754 1094 796 696 812 623 894 948 960 1163 968 1171 978 1153 998 1029",
tiros:"0 1000 99 1000 100 860 136 954 151 975 170 988 225 999 399 1000 400 860 441 962 461 983 487 994 699 1000 700 860 736 954 751 975 770 988 825 999 999 1000",
k10:"0 0 30 13 65 48 230 279 325 396 408 484 492 561 605 645 725 717 855 779 998 832",
k20:"0 0 25 18 52 67 183 398 258 558 332 680 415 777 522 861 648 920 800 959 998 983",
k40:"0 0 20 24 42 93 140 532 192 724 248 859 308 944 360 982 425 1002 998 1002",
k80:"0 0 12 12 25 43 52 160 170 881 202 999 235 1058 255 1071 282 1069 390 1013 448 998 998 998",
d16:"0 0 20 28 45 122 128 610 165 786 205 907 250 979 280 1001 310 1008 455 1002 998 1002",
mmv:"0 0 180 500 323 500 503 0 997 0",
nomm:"0 2 30 350 67 612 110 783 137 846 163 888 173 871 183 817 237 376 267 193 300 75 323 28 343 3 373 -3 997 0",
bien:"0 0 10 12 20 43 44 173 130 860 150 943 174 988 206 1002 998 1002",
corto:"0 0 21 34 104 278 158 392 232 502 319 582 425 637 558 671 733 690 999 698",
despacio:"0 0 21 48 104 396 158 561 232 717 274 779 319 832 370 875 425 910 487 938 558 959 733 986 999 997",
pasa:"0 0 20 15 40 57 84 225 136 523 220 1118 242 1216 264 1262 276 1268 288 1263 312 1222 392 930 410 887 428 867 444 869 460 887 530 1035 550 1062 568 1073 598 1062 668 982 702 963 734 968 800 1007 832 1017 866 1014 942 995 998 996",
oscila:"0 0 12 17 24 60 52 228 162 1222 182 1314 190 1315 198 1301 216 1230 276 791 286 746 296 733 310 756 326 824 378 1198 394 1255 400 1256 408 1245 424 1187 480 797 488 761 498 745 512 766 528 831 580 1200 588 1237 598 1254 612 1235 628 1170 680 802 694 750 700 746 708 755 726 818 782 1208 790 1241 800 1254 814 1231 832 1152 884 783 894 751 904 748 918 781 932 846 982 1204 998 1253",
zumba:"0 0 14 22 32 100 94 525 102 543 118 553 128 578 168 767 176 775 194 751 204 755 244 894 252 893 270 854 280 851 310 946 320 961 330 951 346 908 356 903 386 990 394 998 404 986 422 935 430 930 466 1018 476 1010 496 951 504 943 514 955 534 1019 542 1028 552 1018 570 962 580 951 616 1034 626 1025 646 964 654 954 664 965 682 1023 692 1037 704 1021 722 964 730 957 766 1038 776 1029 804 958 814 969 840 1039 850 1032 870 971 880 959 890 972 914 1039 926 1030 954 959 966 974 986 1036 992 1040 998 1036",
reves:"0 0 83 -12 167 -43 267 -100 383 -186 500 -288 633 -418 983 -799",
hoy:"0 0 22 24 50 101 142 474 180 600 222 691 270 747 324 774 400 786 998 787",
ayer:"0 0 14 22 30 89 98 529 138 729 182 867 208 917 236 952 284 984 352 998 998 999"};
// curva n en la caja x,y,w,h: abajo es 0 y arriba el objetivo. a, b recorta la altura que se ve (en milésimas)
const cv=(n,x,y,w,h,c=BLU,sw=5,e='',a=0,b=1000)=>{const q=K[n].split(' ').map(Number);let d='';for(let i=0;i<q.length;i+=2)d+=(i?'L':'M')+(x+q[i]*w/1000).toFixed(1)+' '+(y+h-(q[i+1]-a)*h/(b-a)).toFixed(1);return L(d,c,sw,e)},
ejes=(x,y,w,h,s=0)=>L(`M${x} ${y-(s||12)}V${y+h}H${x+w}`,C,3),
meta=(x,y,w,n=1,z=16)=>L(`M${x} ${y}H${x+w}`,GRN,3,'stroke-dasharray="3 8"')+(n?T(x+w,y-9,'Target',z,GRN,'end',600):''),
ren=(x,y,s,z,c=C,w=600,a='start')=>tr(s).split('|').map((l,i,q)=>`<text x="${x}" y="${y+(i-(q.length-1)/2)*(z+4)+z*.35}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="${a}">${l}</text>`).join(''),
mono=(x,y,s,z,c=C,a='start',w=600)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-weight="${w}" font-family="ui-monospace,Consolas,DejaVu Sans Mono,monospace" xml:space="preserve">${s}</text>`,
// casilla del dashboard: nombre arriba y número abajo; on la pinta de amarillo
casilla=(x,y,n,v,w=84,on=0,s=1)=>G(x,y,s,R(0,0,w,58,'#fff',on?'#b98a00':'#6b6f73',7,on?4:2.5)+`<path d="M1 21V8Q1 1 8 1H${w-8}Q${w-1} 1 ${w-1} 8V21z" fill="${on?YE:'#3a3d41'}"/>`+t(w/2,16.5,n,15,on?'#111':'#fff')+t(w/2,47,v,24,'#111')),
// la misma casilla con letra grande, para los dibujos chicos
casota=(x,y,n,v,on=0)=>G(x,y,1,R(0,0,122,102,'#fff',on?'#b98a00':'#6b6f73',9,on?4:3)+`<path d="M1 38V10Q1 1 10 1H112Q121 1 121 10V38z" fill="${on?YE:'#3a3d41'}"/>`+t(61,29,n,26,on?'#111':'#fff')+t(61,85,v,40,'#111')),
llanta=(x,y,r,q=1,c='#333')=>`<g${q?' class="gira"':''}>${O(x,y,r,c,'#8c8c8c',4)}${L(`M${x-r+7} ${y}H${x+r-7}M${x} ${y-r+7}V${y+r-7}`,'#aaa',4)}</g>`,
torre=(x,y,r,g=0)=>O(x,y,r,'#1b1b1d','#8c8c8c',4)+`<g transform="translate(${x} ${y})rotate(${g})">${R(-r*.16,-r*1.35,r*.32,r*1.35,NAR,'#7a3a00',3,3)}${O(0,0,r*.26,NAR,'#7a3a00',3)}</g>`,
leyenda=(x,v,o,y)=>v.map((n,i)=>L(`M${x} ${y+21*i}h26`,BLU,6,`opacity="${o[i]}"`)+T(x+36,y+6.5+21*i,n,19,C,'start',600)).join(''),
resorte=(a,b,y,c=C)=>{const n=9,q=(b-a-16)/n;let d=`M${a} ${y}H${a+8}`;for(let i=0;i<n;i++)d+=`L${a+8+q*(i+.5)} ${y+(i%2?11:-11)}`;return L(d+`L${b-8} ${y}H${b}`,c,4)},
bola=(x,y,r=11)=>O(x,y,r,YE,'#6d5205',2.5),
pildora=(x,y,s,c,w=62)=>R(x,y-15,w,30,c,'none',15)+t(x+w/2,y+6,s,17,c==YE?'#111':'#fff'),
sube=(x,y,c,r=0)=>`<path d="M-9 7L0-9L9 7z" fill="${c}" transform="translate(${x} ${y})rotate(${r})"/>`;
// la idea: van en los tres ###
const carrito=(x,y,k='')=>R(x,y,46,28,ROJO,'#7d150d',5,3)+[11,35].map(X=>O(x+X,y+30,6,'#333','#111',2)).join('')+(k?t(x+23,y+20,k,16):'');
WIKI.pasos('ajidea',[
()=>T(150,27,'I want 50 turns per second',18,C,'middle',600)+R(14,46,12,34,YE,'#6d5205',2,2)+R(26,46,206,34,AZ,'#1a3f80',2,2)+`<rect x="236" y="46" width="50" height="34" rx="2" fill="none" stroke="${C}" stroke-width="2.5" stroke-dasharray="5 5"/>`+t(129,69,'kV × 50 = 5.95 V',18)+T(261,69,'kG',18,C,'middle',600)+T(14,101,'kS = 0.25 V',17,C,'start',600)+ren(288,106,'only if it|holds weight',15,MUT,500,'end')+
P.kraken(6,142,1)+llanta(132,171,26)+T(76,132,'It needs 6.2 V',17,BLU,'middle',600)+ejes(180,152,106,54)+meta(180,152,106,0)+cv('sin',180,152,106,54),
()=>[[58,'Far: pushes hard',24,92],[156,'Close: pushes gently',166,20]].map(([y,n,x,f])=>T(14,y-30,n,18,C,'start',600)+L(`M10 ${y+35}H290`,GRIS,4)+R(272,y-18,16,53,VD,'#fff',2,2)+resorte(x+46,272,y+14)+carrito(x,y)+(f>50?L(`M${x+8} ${y-11}h${f}`,BLU,11)+`<path d="M${x+f+6} ${y-27}l26 16l-26 16z" fill="${BLU}"/>`:L(`M${x+8} ${y-10}h${f}`,BLU,5)+`<path d="M${x+f+6} ${y-18}l13 8l-13 8z" fill="${BLU}"/>`)).join(''),
()=>L('M10 85H290',GRIS,4)+R(272,32,16,53,VD,'#fff',2,2)+carrito(150,50)+fl('M206 64H238',244,64)+fl('M142 64H70',62,64,180,'#cf2e22')+T(102,46,'Brake',19,RED,'middle',600)+
ejes(14,132,272,70,18)+meta(14,132,272,0)+cv('pasa',14,132,272,70,RED,4,'stroke-dasharray="7 8"')+cv('bien',14,132,272,70)+T(282,122,'Without kD',17,RED,'end',600)+T(282,162,'With kD',17,BLU,'end',600)],'',1,220);
// seguridad
const mano=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y})rotate(${r})scale(${s})"><path d="M-22 60V6Q-22-2-16-2T-10 6V-20Q-10-28-4-28T2-20V-26Q2-34 8-34T14-26V-18Q14-26 20-26T26-18V8L34 2Q42-4 46 2T42 14L26 40V60z" fill="#e8b48c" stroke="#5a3010" stroke-width="3.5" stroke-linejoin="round"/>${L('M2-18V8M14-16V8M-10 6V12','#5a3010',2.5)}</g>`,
brazo=(x,y,g,l=150)=>`<g transform="translate(${x} ${y})rotate(${g})">${viga(0,-13,l,26)}</g>`+O(x,y,15,'#55575a','#222',3);
WIKI.pasos('ajsi',[
()=>P.carro(45,76,1.05,1),
()=>llanta(98,98,40)+`<circle cx="98" cy="98" r="66" fill="none" stroke="var(--red)" stroke-width="5" stroke-dasharray="10 9"/>`+fl('M180 98H198',204,98)+mano(250,92,.85),
()=>P.tecla(74,42,'Enter',152,68,1)+T(150,158,'Disables',30,RED,'middle',600),
()=>P.tecla(24,108,'Space',252,58,1)+`<path d="M129 18h42l24 24v26l-24 24h-42l-24-24V42z" fill="#cf2e22" stroke="#fff" stroke-width="3" transform="translate(150 55)scale(.95)translate(-150 -55)"/>`+t(150,64,'STOP',26),
()=>L('M46 148A64 64 0 1 1 146 148',GRN,9)+torre(96,108,34,38)+L('M34 162L56 138M158 162L136 138',RED,12)+O(232,94,42,'#fff','#444',4)+L('M202 108A34 34 0 0 1 248 65','#444',5)+L('M248 65A34 34 0 0 1 262 108',ROJO,8)+L('M232 98L216 72','#111',5)+t(232,126,'A',22,'#111')+T(232,170,'Limit',28,C,'middle',600),
()=>brazo(48,72,0,216)+R(186,87,52,88,'#a87644','#5a3a10',3,3)+L('M192 93L232 169M232 93L192 169','#5a3a10',4)+L('M10 177H290',C,4)+L('M118 98V128',GRIS,6)+`<path d="M106 126h24l-12 18z" fill="${GRIS}"/>`],'si');
FIG.ajparo=['-8 -8 464 330',()=>fondo(464,330)+L('M0 157H448','var(--line)',3)+T(0,20,'roboRIO, 2026',20,C,'start',600)+P.tecla(0,62,'Space',146,54,1)+fl('M160 90H190',198,90)+T(224,20,'To clear it',18,MUT,'start',600)+P.rio(228,40,.62)+L('M392 58A34 34 0 1 0 398 92',BLU,7)+`<path d="M378 60L402 66L400 40z" fill="${BLU}"/>`+T(224,148,'Reboot the roboRIO',18,C,'start',600)+
T(0,186,'Systemcore, 2027',20,C,'start',600)+P.tecla(0,214,'Space',146,54,1)+T(0,302,'Only while enabled',18,RED,'start',600)+fl('M160 242H190',198,242)+T(224,186,'To clear it',18,MUT,'start',600)+P.tecla(224,214,'Esc',78,54)+T(320,251,'+',28,C,'middle',600)+P.tecla(338,214,'I',56,54)+T(224,302,'for 1 second',18,C,'start',600)];
WIKI.pasos('ajno',[
()=>casota(24,64,'Volts','12')+L('M178 158H204V130H230V102H256V74H282',GRN,8)+T(290,34,'slowly',27,GRN,'end',600)+ojo(85,133,37),
()=>P.kraken(56,86,1.7)+`<g class="onda">${L('M118 76q-12-14 0-28t0-28M158 76q-12-14 0-28t0-28M198 76q-12-14 0-28t0-28',GRIS,7)}</g>`+L('M38 92q-12 14 0 26t0 26M246 92q12 14 0 26t0 26M264 100q10 10 0 20t0 20',RED,6)],'no');
// preparar: la vuelta de prueba
const num=(x,y,n)=>O(x,y,16,'var(--hero)')+T(x,y+6.5,n,19,'var(--heroink)','middle',600),caja=(x,y,n,s,b)=>R(x,y,206,150,'var(--bg)','var(--line)',10,2.5)+num(x+22,y+22,n)+T(x+44,y+29,s,18,C,'start',600)+b;
FIG.ajvuelta=['-8 -8 464 386',()=>fondo(464,386)+caja(0,0,1,'Change a number',casilla(36,58,'kP','0.2',110,1,1.2)+P.cursor(148,104,1.1))+caja(242,0,2,'Hold the button',P.control(268,64,.52,{B:'#f0c63c'})+L('M412 62L376 90',C,3)+T(424,62,'B',24,C,'middle',600))+
caja(242,220,3,'Look at Speed',ejes(266,280,160,72,14)+meta(266,280,160,0)+cv('p2',266,280,160,72))+caja(0,220,4,'Let go: it stops',llanta(70,312,34,0)+P.control(112,292,.36))+
fl('M212 75H226',232,75)+fl('M345 156V204',345,206,90)+fl('M236 295H222',216,295,180)+fl('M103 214V166',103,164,-90)+T(118,192,'No deploy',18,BLU,'start',600)];
// dónde va cada parte en la clase
FIG.ajclase=['-8 -8 464 396',()=>{const f=(y,q,n,c,x=22)=>R(x,y,206-x,34,c+'30',c,5,2.5)+mono(x+8,y+23,q,16.5)+L(`M208 ${y+17}H222`,c,4)+T(230,y+23,n,16.5,C,'start',600);
return fondo(464,396)+R(0,0,218,380,'var(--bg)',GRIS,8,3)+`<path d="M1.5 30V9Q1.5 1.5 9 1.5H209Q216.500 1.500 216.500 9V30z" fill="#3a3d41"/>`+t(109,22,'Shooter.java',17)+
f(42,'import ...','Goes at the very top','#8c8c8c',12)+mono(12,102,'class Shooter {',16.5)+f(114,'gains, volts','What it tells the motor','#3f7fe0')+f(160,'kS, kV, kP...','Puts Tune on the dashboard','#d9a800')+f(206,'testVolts()','Moves with your Volts','#1b9a4c')+f(252,'testGains()','Moves with your gains','#1b9a4c')+f(298,'periodic()','Sends the speed out','#3f7fe0')+mono(12,360,'}',18)}];
FIG.ajboton=['-8 -8 464 316',()=>fondo(464,316)+P.control(6,42,1,{A:'#f0c63c',B:'#f0c63c'})+['M219 95H262V58H272','M188 127V196H262V178H272'].map(d=>L(d,'#111',8)+L(d,YE,4)).join('')+
[[8,'Hold B','testGains()','Uses kS, kV, kP,|kD and Target'],[132,'Hold A','testVolts()','Uses your Volts']].map(([y,a,m,u])=>R(272,y,176,110,'var(--bg)',C,9,3)+T(284,y+28,a,19,C,'start',600)+mono(284,y+53,m,17,BLU)+ren(284,y+82,u,16.5,C,500)).join('')+R(0,262,448,36,'#b3261e','none',8)+t(224,286,'Let go: the motor stops',19)];
// el dashboard y en qué carpeta está cada valor
const carp=(x,y,n)=>G(x,y,.32,P.carpeta(0,0))+mono(x+34,y+17,n,16);
FIG.ajdash=['-8 -8 464 486',()=>fondo(464,486)+P.ventana(0,0,448,266,'Elastic',[['kS','0.25'],['kV','0.119'],['kP','0.2'],['kD','0'],['Volts','0'],['Target ','50']].map(([n,v],i)=>casilla(12+(i%2)*92,12+(i/2|0)*72,n,v,84,0)).join('')+R(204,12,232,202,'#fff','#6b6f73',7,2.5)+'<path d="M205 33V20Q205 13 212 13H428Q435 13 435 20V33z" fill="#3a3d41"/>'+t(320,28.5,'Speed',15)+L('M222 64V196H422','#111',3)+L('M222 84H422','#1b7a3c',3,'stroke-dasharray="3 8"')+t(420,74,'50',16,'#1b7a3c','end')+cv('p2',222,84,200,112,'#2f6fd6'),'#e9ebed')+
T(0,296,'Where they are',19,C,'start',600)+[[0,'roboRIO, 2026'],[232,'Systemcore, 2027']].map(([x,n])=>R(x,308,216,162,'var(--bg)',GRIS,8,2.5)+T(x+12,333,n,17,C,'start',600)).join('')+carp(12,346,'SmartDashboard')+carp(32,376,'Tune')+mono(66,418,'kS kV kP kD',15,MUT)+mono(66,438,'Volts Target',15,MUT)+mono(66,456,'Speed',15,BLU)+
carp(244,344,'Tunables')+carp(264,368,'Tune')+mono(354,384,'kS kV...',15,MUT)+carp(244,402,'Telemetry')+carp(264,428,'Tune')+mono(354,444,'Speed',15,BLU)];
// shooter, paso por paso
WIKI.pasos('ajvel',[
()=>{const v=['0.10','0.15','0.20','0.25','0.30'];return T(44,27,'Volts',18,C,'start',600)+v.map((q,i)=>R(14+55*i,92-10*i,52,20+10*i,i==3?YE:'#8f8f8f','none',2)+T(40+55*i,i<4?86-10*i:46,q,17,i==4?C:C,'middle',600)).join('')+T(14,140,'Speed',18,C,'start',600)+L('M14 204H290',C,3)+cv('ks',14,146,275,58,BLU,6)+T(96,190,'Not yet',18,MUT,'middle',600)+R(179,46,52,0,'none')+`<path d="M205 114v14" stroke="${C}" stroke-width="3"/>`+R(178,128,54,30,YE,'#6d5205',6,2)+t(205,149,'kS',20,'#111')},
()=>casilla(44,12,'Volts','6',96,1,1.05)+llanta(262,42,28)+ejes(16,104,270,98,14)+cv('seis',16,104,270,98)+R(160,122,122,54,'#fff','#6b6f73',7,2.5)+t(221,142,'Speed',16,'#111')+t(221,167,'48.2',24,'#2f6fd6')+O(284,108,8,YE,'#111',2.5),
()=>T(26,112,'kV',28,C,'start',600)+T(72,111,'=',26,C,'middle',600)+R(92,56,38,34,'none','none')+T(144,88,'6 − 0.25',27,C,'middle',600)+L('M92 102H196',C,4)+T(144,134,'48.2',27,BLU,'middle',600)+T(210,111,'=',26,C,'middle',600)+R(224,82,68,42,YE,'#6d5205',7,2.5)+t(258,111,'0.119',23,'#111')+T(172,60,'kS',19,MUT,'middle',600)+T(144,158,'speed at 6 V',17,BLU,'middle',600)+ren(150,196,'Kraken with no gearing: about 0.12',16.5,C,600,'middle'),
()=>[['kS','0.25'],['kV','0.119'],['kP','0']].map(([n,v],i)=>casilla(44+84*i,10,n,v,78)).join('')+ejes(16,106,270,96,14)+meta(16,106,270,0)+T(20,97,'Target 50',17,GRN,'start',600)+cv('sin',16,106,270,96)+T(284,134,'49.8',24,BLU,'end',600),
()=>T(44,28,'kP',20,C,'start',600)+ejes(14,76,128,122,26)+meta(14,76,128,0)+cv('p1',14,76,128,122,BLU,5,'opacity=".5"')+cv('p2',14,76,128,122,BLU,5,'opacity=".7"')+cv('p4',14,76,128,122)+leyenda(76,['0.4','0.2','0.1'],[1,.7,.5],126)+ejes(164,76,124,122,26)+meta(164,76,124,0)+cv('pmal',164,76,124,122,RED)+T(226,28,'Too much',19,RED,'middle',600)+T(230,178,'Go back',18,C,'middle',600),
()=>{const b=.55;return ejes(14,86,274,116,40)+meta(14,86,274,0)+cv('tiros',14,86,274,116,BLU,6,'',650)+[.1,.4,.7].map(q=>bola(14+274*q+10,58,12)+fl(`M${14+274*q+30} 50L${14+274*q+40} 40`,14+274*q+44,36,-45)).join('')+T(154,190,'It recovers after each shot',18,C,'middle',600)}],'n',1,220);
// posición, paso por paso
WIKI.pasos('ajpos',[
()=>[['VelocityVoltage','PositionVoltage'],['withVelocity','withPosition'],['getVelocity()','getPosition()']].map(([a,b],i)=>{const y=34+66*i;return mono(48,y,a,19,RED)+L(`M46 ${y-6}h${a.length*11.5+4}`,'var(--red)',3)+R(44,y+9,b.length*11.5+10,28,'#1b7a3c22','none',4)+mono(48,y+29,b,19,GRN)}).join('')+torre(258,122,26,90)+L('M258 74A48 48 0 0 1 300 104',BLU,0)+`<path d="M258 62A60 60 0 0 0 214 82" fill="none"/>`+T(258,178,'0.25',21,C,'middle',600),
()=>L('M30 50V204M112 50V204',GRIS,9)+R(36,110,70,34,ROJO,'#7d150d',4,3)+R(52,80,38,30,'#777','#333',3,3)+fl('M126 146V104',126,96,-90)+T(140,122,'kG',22,BLU,'start',600)+fl('M71 154V178',71,184,90,'#8c8c8c')+T(119,204,'weight',17,MUT,'start')+
`<g transform="translate(186 78)scale(.62)">${brazo(0,0,0,168)}</g>`+fl('M262 128V106',262,98,-90)+T(246,130,'kG',20,BLU,'end',600)+T(238,52,'Horizontal',18,C,'middle',600)+torre(202,184,17,40)+ren(227,182,'Turret:|no kG',17,C,600),
()=>T(44,28,'kP',20,C,'start',600)+ejes(14,70,272,132,30)+meta(14,70,272,0)+['k10','k20','k40','k80'].map((n,i)=>cv(n,14,70,272,132,BLU,5,`opacity="${[.5,.65,.8,1][i]}"`)).join('')+leyenda(204,['80','40','20','10'],[1,.8,.65,.5],122)+T(74,48,'Just past it',18,C,'start',600),
()=>casilla(44,10,'kP','80',74)+casilla(124,10,'kD','1.6',74,1)+ejes(14,108,272,94,20)+meta(14,108,272,0)+cv('k80',14,108,272,94,RED,4,'stroke-dasharray="7 8"')+cv('d16',14,108,272,94)+T(284,96,'Without kD',17,RED,'end',600)+T(284,140,'With kD',18,BLU,'end',600),
()=>ejes(14,62,272,140,26)+L('M14 62H286',RED,3,'stroke-dasharray="3 8"')+T(286,52,'top speed',17,RED,'end',600)+L('M14 132H286',GRN,3,'stroke-dasharray="3 8"')+T(286,124,'half',17,GRN,'end',600)+cv('nomm',14,62,272,140,MUT,4,'stroke-dasharray="7 8"')+cv('mmv',14,62,272,140,BLU,6)+T(286,92,'Without Motion Magic',17,MUT,'end',600)+T(286,178,'Motion Magic',18,BLU,'end',600)+T(44,28,'Speed',18,C,'start',600)],'n',1,220);
// los números de Hurakán: cada mecanismo con lo suyo
const engrane=(x,y,r,n,h,c,k='gira',s=0)=>{let d='';for(let i=0;i<n;i++){const a=i/n*2*Math.PI,q=Math.PI/n,p=(R0,A)=>`${(x+R0*Math.cos(A)).toFixed(1)} ${(y+R0*Math.sin(A)).toFixed(1)}`;d+=(i?'L':'M')+p(r,a)+'L'+p(r+h,a+q*.3)+'L'+p(r+h,a+q*.8)+'L'+p(r,a+q*1.1)}return `<g class="${k}" style="${s?`animation-duration:${s}s;animation-direction:reverse`:''}"><path d="${d}z" fill="${c}" stroke="#222" stroke-width="3" stroke-linejoin="round"/>${O(x,y,r*.55,'var(--bg)','#222',3)}${L(`M${x} ${y-r*.55}V${y+r*.55}`,'#222',3)}</g>`};
const mec=[[()=>llanta(44,34,24)+llanta(44,84,16)+bola(82,60,13)+fl('M94 50L108 37',111,33,-42),'Shooter','Velocity',['0','0.12','0.45','0']],
[()=>llanta(36,40,19)+llanta(78,40,19)+bola(57,82,13)+fl('M84 86H106',110,86),'Intake rollers','Velocity',['0','0.12','0.33','0']],
[()=>torre(56,66,30,35)+L('M22 38A44 44 0 0 1 56 20',BLU,5)+sube(20,41,BLU,215),'Turret','Motion Magic',['0.5','4.67','50','0.1']],
[()=>R(8,86,52,20,ROJO,'#7d150d',4,3)+`<g transform="translate(40 82)rotate(-20)">${viga(0,-9,78,18)}${O(76,0,11,'#333','#8c8c8c',3)}</g>`+O(40,82,10,'#55575a','#222',3)+L('M66 30A60 60 0 0 1 100 50',BLU,5)+sube(62,29,BLU,-72),'Intake pivot','Motion Magic',['0.2','0.12','20','0']]];
const filaH=([ic,n,m,v],y)=>R(0,y,448,116,'var(--bg)','var(--line)',10,2.5)+G(2,y,1,ic())+T(134,y+30,n,20,C,'start',600)+T(438,y+30,m,16.5,MUT,'end')+['kS','kV','kP','kD'].map((k,i)=>casilla(132+77*i,y+46,k,v[i],72,v[i]=='4.67')).join('');
FIG.ajhurakan=['-8 -8 464 506',()=>fondo(464,506)+mec.map((m,i)=>filaH(m,i*124)).join('')];
FIG.ajreduccion=['-8 -8 464 336',()=>fondo(464,336)+R(94,50,34,10,'#c7c7c7','#444',2,2)+R(18,28,78,54,'#1b1b1d','#8c8c8c',6,3)+R(86,28,10,54,'#55575a','none',4)+R(30,28,5,54,AZ,'none',0)+t(60,53,'KRAKEN',11.5)+t(60,69,'X60',12)+engrane(141,55,15,9,7,'#c3c7cb')+engrane(256,102,88,38,8,NAR,'gira',30)+T(16,112,'38.9 turns',21,C,'start',600)+T(20,20,'Motor',18,MUT,'start',600)+R(216,80,80,46,'var(--bg)','none',6)+T(256,110,'1 turn',22,C,'middle',600)+T(392,110,'Turret',20,MUT,'middle',600)+
R(0,216,120,94,'var(--bg)',C,10,3)+T(60,240,'At the motor',16.5,MUT,'middle',600)+T(60,280,'0.12',30,C,'middle',600)+T(60,301,'kV',16,MUT)+T(192,276,'× 38.9 =',30,C,'middle',600)+R(268,216,180,94,YE,'#6d5205',10,3)+t(358,240,'At the turret',16.5,'#111')+t(358,280,'4.67',34,'#111')+t(358,301,'kV',16,'#111')];
// qué te dice la gráfica: la forma de la curva y su arreglo, en el orden de la tabla
const GX=16,GW=178,GH=88,g0=(y,n,c=BLU,e='')=>ejes(GX,y,GW,GH,22)+meta(GX,y,GW,0)+(n?cv(n,GX,y,GW,GH,c,5,e):''),arriba=(x,y)=>L(`M${x} ${y+8}V${y-4}`,'#fff',4),
chip=(x,y,k,d)=>{const c=d=='u'?'#2f6fd6':d=='d'?'#b3261e':'#1b7a3c';return R(x,y,64,30,c,'none',8)+t(x+24,y+21,k,18)+(d=='u'||d=='d'?`<path d="M${x+42} ${y+(d=='u'?20:11)}h16l-8 ${d=='u'?-12:12}z" fill="#fff"/>`:`<path d="M${x+50} ${y+7}v16M${x+42} ${y+15}h16" stroke="#fff" stroke-width="4"/>`)};
const SIN=[
[y=>g0(y,'bien')+T(GX+GW,y+34,'motor',16,BLU,'end',600)+T(GX+GW,y-9,'target',16,GRN,'end',600),'This is right','Fast, and it stays',()=>'',1],
[y=>g0(y,'corto')+L(`M${GX+152} ${y+4}v20M${GX+140} ${y+3}h24M${GX+140} ${y+24}h24`,RED,4.5),'Stops short|and stays there','Check kS, kV and kG.|If right, raise kP.',(x,y)=>chip(x,y,'kP','u')],
[y=>g0(y,'despacio')+O(GX+150,y+44,17,'#fff','#444',3.5)+L(`M${GX+150} ${y+33}V${y+44}L${GX+158} ${y+50}`,'#111',3.5),'Gets there,|but slowly','Raise kP. Full voltage?|Motor, gears or amps.',(x,y)=>chip(x,y,'kP','u')],
[y=>g0(y,'pasa')+ojo(GX+48,y-14,17),'Overshoots|and comes back','Lower kP or add kD.',(x,y)=>chip(x,y,'kP','d')+chip(x+72,y,'kD','m')],
[y=>g0(y,'oscila',RED),'Keeps|oscillating','Cut kP in half.',(x,y)=>R(x,y,86,30,'#b3261e','none',8)+t(x+43,y+21,'kP ÷ 2',18)],
[y=>g0(y,'zumba')+O(GX+136,y+46,25,'var(--bg)',C,4)+L(`M${GX+118} ${y+64}L${GX+104} ${y+78}`,C,8)+L(`M${GX+116} ${y+46}l4-10 6 20 6-20 6 20 6-20 6 20 5-10`,RED,3.5)+L(`M${GX+138} ${y+18}V${y+8}`,C,3),'Shakes or buzzes','Lower kD. Look for|backlash too.',(x,y)=>chip(x,y,'kD','d')],
[y=>L(`M${GX} ${y-22}V${y+GH}M${GX} ${y+34}H${GX+GW}`,C,3)+meta(GX,y-8,GW,0)+cv('reves',GX,y-8,GW*.62,42,RED)+`<path d="M-2-11L14 0L-2 11z" fill="var(--red)" transform="translate(${GX+GW*.62} ${y+34-42*(+K.reves.split(' ').pop())/1000})rotate(22)"/>`,'Runs the|wrong way','Motor or encoder|is inverted.',(x,y)=>P.tecla(x,y-1,'Enter',78,32,1)+T(x+88,y+21,'Disables',16.5,RED,'start',600)],
[y=>g0(y,'ayer','var(--grn)','stroke-dasharray="4 9"')+cv('hoy',GX,y,GW,GH)+T(GX+GW,y-9,'yesterday',16,GRN,'end',600)+T(GX+GW,y+38,'today',16,BLU,'end',600),'Worked yesterday,|not today','Screws, belts, friction|and battery first.',(x,y)=>`<g transform="translate(${x+15} ${y+15})"><path d="M0-15l13 7.500v15l-13 7.500-13-7.500v-15z" fill="#8f8f8f" stroke="#222" stroke-width="2.500"/>${O(0,0,5.5,'var(--bg)','#222',2.5)}</g>`+`<g fill="none">${O(x+62,y+15,13,'none',GRIS,5)}${O(x+84,y+15,13,'none',GRIS,5)}</g>`+R(x+62,y-.5,22,5,GRIS)+R(x+62,y+25.5,22,5,GRIS)+P.mk(x+112,y+1,.17)]];
const HS=154,filaS=([g,n,f,ch,ok],x,y)=>`<g transform="translate(${x} ${y})">`+R(0,0,448,HS-8,'var(--bg)',ok?VD:'var(--line)',10,ok?4:2.5)+g(42)+(()=>{const d=q=>/\|/.test(tr(q))?1:0,a=d(n)?33:23,b=(d(n)?62:42)+(d(f)?19:9);return ren(212,a,n,18.5,ok?GRN:C)+ren(212,b,f,16,C,500)+ch(212,b+(d(f)?26:17))})()+(ok?P.bien(424,28):'')+'</g>';
FIG.ajgrafica=['-8 -8 464 '+(HS*8+8),()=>fondo(464,HS*8+8)+SIN.map((s,i)=>filaS(s,0,HS*i)).join('')];
forma('ajgrafica',{lap:['-8 -8 928 '+(HS*4+8),()=>fondo(928,HS*4+8)+SIN.map((s,i)=>filaS(s,(i>>2)*464,HS*(i%4))).join('')]});
// guardar
WIKI.pasos('ajguarda',[
()=>casota(46,26,'kP','0.4',1)+fl('M178 78H198',206,78)+P.archivo(226,34,1.15,'')+T(150,168,'Constants',30,C,'middle',600),
()=>P.term(34,52,254,['testVolts()','testGains()'],30)+L('M42 83H246M42 125H246','#ff5a4a',4.5),
()=>R(40,14,250,164,'#fff','#444',8,3.5)+P.commit(64,42,AZ,11)+t(84,50,'Shooter kP',26,'#111','start')+t(58,88,'Before',24,'#b3261e','start')+t(270,88,'0.1',28,'#b3261e','end')+t(58,122,'Now',24,'#1b7a3c','start')+t(270,122,'0.4',28,'#1b7a3c','end')+t(58,160,'Faster',26,'#111','start')]);
// unidades de Phoenix contra las de REVLib
FIG.ajunidades=['-8 -8 464 386',()=>fondo(464,386)+[[0,'In Phoenix'],[232,'In REVLib']].map(([x,n])=>R(x,0,216,370,'var(--bg)',GRIS,10,2.5)+T(x+108,30,n,20,C,'middle',600)).join('')+P.kraken(54,44,1)+P.max(292,48,1)+
[[0,'turns per second','0.12 V','for each turn/s','kP in volts',''],[232,'RPM','0.002 V','for each RPM','kP in fraction|of motor output','']].map(([x,u,v,p,k])=>T(x+108,130,'Speed in',16,MUT)+T(x+108,152,u,19,C,'middle',600)+L(`M${x+14} 168H${x+202}`,'var(--line)',2.5)+T(x+108,192,'kS and kV in volts',16,MUT)+R(x+44,204,128,44,x?YE:'#2f6fd6','none',8)+t(x+108,234,v,24,x?'#111':'#fff')+T(x+108,270,p,17,C,'middle',600)+L(`M${x+14} 288H${x+202}`,'var(--line)',2.5)+ren(x+108,328,k,18,C,600,'middle')).join('')+O(224,226,25,'var(--hero)')+T(224,233,'÷ 60',18,'var(--heroink)','middle',600)];
WIKI.pinta();
}
