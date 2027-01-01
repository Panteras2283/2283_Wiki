// Piezas y pantallas que comparten los dibujos de Onshape: siempre la misma placa de motor, el mismo tubo y los mismos botones.
// Se carga después de piezas.js y antes de onshape<página>.js (ver hooks.py). Los dibujos son nuestros: sin logos ni capturas.
{
const {R,T,L,F,C,P,FIG,ES,EN,tr,fondo}=WIKI,{G,O,t,fl,ROJO,GRIS,AZ}=P,D2=Math.PI/180;
Object.assign(ES,{"Plate":"Placa","Tube":"Tubo","Account and screen":"Cuenta y pantalla","Nothing to install":"No instalas nada","Your first part":"Tu primera pieza","A motor plate":"Una placa de motor","Your first assembly":"Tu primer ensamble","Plate, tube and motor":"Placa, tubo y motor","Design as a team":"Diseña en equipo","Ten people, one robot":"Diez personas, un robot","FRC add-ons":"Complementos","Tubes, motors, belts":"Tubos, motores, bandas","To the shop":"Al taller","Laser, 3D print, drawing":"Láser, impresión 3D, plano","Install it before step 3":"Instálalo antes del paso 3"});

let id=0;
const poly=(p,f,s='#333',w=2)=>`<path d="M${p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`,
circ=(c,r,n=36)=>Array.from({length:n},(_,i)=>[c[0]+r*Math.cos(i*2*Math.PI/n),c[1]+r*Math.sin(i*2*Math.PI/n)]),
// aluminio: arriba, izquierda, derecha
ALU=['#e6e9ec','#c3c8cd','#a2a8ae'],AZUL=['#cfe0fb','#a5c4f3','#7fa8e6'],NEGRO=['#4a4c50','#2f3134','#1d1e20'];
const K={poly,circ,ALU,AZUL,NEGRO,
// Vista isométrica. o = K.iso(x, y, escala): x va a la derecha y abajo, y a la izquierda y abajo, z arriba. Unidades en pulgadas.
iso:(ox,oy,s)=>(x,y,z)=>[ox+(x-y)*.866*s,oy+(x+y)*.5*s-z*s],
caja:(o,x,y,z,a,b,c,k=ALU,w=2)=>poly([o(x,y,z+c),o(x+a,y,z+c),o(x+a,y+b,z+c),o(x,y+b,z+c)],k[0],'#333',w)+poly([o(x,y+b,z+c),o(x+a,y+b,z+c),o(x+a,y+b,z),o(x,y+b,z)],k[1],'#333',w)+poly([o(x+a,y,z+c),o(x+a,y+b,z+c),o(x+a,y+b,z),o(x+a,y,z)],k[2],'#333',w),
// un círculo en la cara 'z' (arriba), 'y' (izquierda) o 'x' (derecha)
hoyo:(o,cara,x,y,z,r,f='#3a3d40',s='#333',w=1.5)=>poly(circ([0,0],r,28).map(([a,b])=>cara=='z'?o(x+a,y+b,z):cara=='y'?o(x+a,y,z+b):o(x,y+a,z+b)),f,s,w),
// tubo de 2 x 1 con agujeros cada 0.5 in, acostado a lo largo de x. a = ancho (y), c = alto (z)
tubo:(o,x,y,z,l,a=2,c=1,h=1,k=ALU)=>{let b=K.caja(o,x,y,z,l,a,c,k);const n=Math.round(l/.5);if(h)for(let i=0;i<n;i++){const X=x+.25+.5*i;for(let j=0;j<Math.round(a/.5)-1;j++)b+=K.hoyo(o,'z',X,y+.5+.5*j,z+c,.1,'#4b4f53','none');for(let j=0;j<Math.round(c/.5)-1;j++)b+=K.hoyo(o,'y',X,y+a,z+.5+.5*j,.1,'#4b4f53','none')}const g=.125,e=x+l;return b+poly([o(e,y+g,z+c-g),o(e,y+a-g,z+c-g),o(e,y+a-g,z+g),o(e,y+g,z+g)],'#4b4f53','#333',1.5)},
// placa parada: contorno y agujeros en (x, z), de y0 a y0+e. ag = [[x,z,r],...]
placa:(o,c,ag,y,e,k=ALU)=>{const q=(p,Y)=>p.map(([a,b])=>o(a,Y,b)),n=c.length;let b=c.map((p,i)=>poly(q([p,c[(i+1)%n]],y).concat(q([c[(i+1)%n],p],y+e)),p[1]>=c[(i+1)%n][1]?k[0]:k[2],k[2],1)).join('');
const d=p=>'M'+p.map(v=>v.map(u=>u.toFixed(1)).join(' ')).join('L')+'Z';ag.forEach(([x,z,r])=>{const i='kh'+(++id)+Math.random().toString(36).slice(2,6),a=q(circ([x,z],r),y+e),z2=q(circ([x,z],r),y);b+=`<clipPath id="${i}"><path d="${d(a)}"/></clipPath>`+poly(a,'#6f757b','#333',1.5)+`<path d="${d(z2)}" fill="var(--bg)" clip-path="url(#${i})"/>`});
return b+`<path d="${[c].map(p=>d(q(p,y+e))).join('')}${ag.map(([x,z,r])=>d(q(circ([x,z],r),y+e))).join('')}" fill="${k[1]}" fill-rule="evenodd" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`},
// La placa del ejemplo, en pulgadas: base de 4 x 1 para el tubo; motor de 2.5 con centro en (2, 2.375); agujeros de 0.196
contorno:()=>{const c=[2,2.375],r=1.25,f=(px,py,s)=>{const dx=px-c[0],dy=py-c[1],d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)+s*Math.acos(r/d);return a},a0=f(4,1,1),a1=f(0,1,-1);let b=a0,e=a1<a0?a1+2*Math.PI:a1;return[[0,0],[4,0],[4,1],...Array.from({length:25},(_,i)=>{const a=b+(e-b)*i/24;return[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]}),[0,1]]},
base:[.5,1.5,2.5,3.5].map(x=>[x,.5,.098]),centro:[2,2.375,.625],
tornillos:(n=6)=>Array.from({length:n},(_,i)=>[2+Math.cos((90+360/n*i)*D2),2.375+Math.sin((90+360/n*i)*D2),.098]),
agujeros:()=>[...K.base,K.centro,...K.tornillos()],
// la misma placa de frente. s = pixeles por pulgada; (x, y) es la esquina de abajo a la izquierda. col: 'negro' boceto definido, 'azul' boceto suelto, 'pieza'
frente:(x,y,s,col='pieza',ag=K.agujeros())=>{const m=([a,b])=>[x+a*s,y-b*s],f=col=='pieza'?ALU[1]:col=='azul'?'#3f7fe022':'#8b909522',k=col=='pieza'?'#333':col=='azul'?AZ:'currentColor',d=p=>'M'+p.map(v=>v.map(u=>u.toFixed(1)).join(' ')).join('L')+'Z';return`<path d="${d(K.contorno().map(m))}${ag.map(([a,b,r])=>d(circ(m([a,b]),r*s))).join('')}" fill="${f}" fill-rule="evenodd" stroke="${k}" stroke-width="${col=='pieza'?2.5:4}" stroke-linejoin="round"/>`},
// motor Kraken acostado: cilindro a lo largo de y, detrás de la placa. (x, z) centro, de y0 a y1
motor:(o,x,z,y0,y1,r=1.18,k=NEGRO)=>{const a=circ([x,z],r,40),A=a.map(([p,q])=>o(p,y0,q)),B=a.map(([p,q])=>o(p,y1,q));let b='';for(let i=0;i<40;i++){const j=(i+1)%40;b+=poly([A[i],A[j],B[j],B[i]],k[i<14||i>34?0:1],k[i<14||i>34?0:1],1)}return b+poly(B,k[2],'#8c8c8c',2)+K.hoyo(o,'y',x,y1,z,.16,'#c7c7c7')},
// cubo de origen: el "Origin Cube", transparente, de 2 in
cubo:(x,y,s=1)=>{const o=K.iso(x,y,20*s);return`<g opacity=".85">${K.caja(o,-1,-1,-1,2,2,2,['#ffe39a','#f6cb56','#dfae2d'],2)}</g>`+L(`M${x} ${y}L${o(1.9,0,0).join(' ')}`,'#cf2e22',4)+L(`M${x} ${y}L${o(0,-1.9,0).join(' ')}`,'#39a35c',4)+L(`M${x} ${y}L${o(0,0,1.9).join(' ')}`,'#3f7fe0',4)+O(x,y,4,'#111')},
// --- pantalla ---
tecla:(x,y,l,s=1)=>{const w=Math.max(44,18+15*l.length);return G(x,y,s,R(0,3,w,44,'#8b9095','none',9)+R(0,0,w,42,'#fbfbfb','#55595e',9,2.5)+t(w/2,29,l,22,'#111'))},
cursor:(x,y,s=1)=>G(x,y,s,'<path d="M0 0V30L8 23L13 35L19 32L14 21H24Z" fill="#111" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>'),
// botón de la barra: ic es el nombre de un ícono; on lo prende en azul
boton:(x,y,w,l,ic='',on=0,z=20,h=44)=>R(x,y,w,h,on?'#1f62c9':'#fbfbfb',on?'#123f86':'#8b9095',8,2.5)+(ic?K.ic(ic,x+h/2+2,y+h/2,h/44,on?'#fff':'#222'):'')+t(ic?x+h+4:x+w/2,y+h/2+z*.36,l,z,on?'#fff':'#111',ic?'start':'middle'),
// menú del clic derecho; k es la opción escogida
menu:(x,y,w,ls,k=-1,z=19)=>{const h=z*1.75;return R(x+3,y+4,w,h*ls.length+10,'#0003','none',7)+R(x,y,w,h*ls.length+10,'#fbfbfb','#8b9095',7,2)+ls.map((l,i)=>(i==k?R(x+4,y+5+h*i,w-8,h,'#1f62c9','none',5):'')+t(x+14,y+5+h*i+h/2+z*.36,l,z,i==k?'#fff':'#222','start')).join('')},
// lista de operaciones: ls = [[ícono, nombre],...]; k resaltada
lista:(x,y,w,ls,k=-1,z=18)=>{const h=z*1.9;return R(x,y,w,h*ls.length+8,'#f3f4f5','#8b9095',7,2)+ls.map(([ic,l],i)=>(i==k?R(x+4,y+4+h*i,w-8,h,'#cfe0fb','none',5):'')+K.ic(ic,x+19,y+4+h*i+h/2,z/24,'#222')+t(x+36,y+4+h*i+h/2+z*.36,l,z,'#111','start',i==k?600:500)).join('')},
// casilla con un número, como las de Onshape
casilla:(x,y,w,l,v,z=19)=>t(x,y-7,l,z*.85,'currentColor','start',500)+R(x,y,w,z*1.9,'#fff','#1f62c9',5,2.5)+t(x+10,y+z*1.32,v,z,'#111','start'),
// pestañas de abajo: ls = [[ícono, nombre],...]
pestanas:(x,y,w,ls,k=0,z=16)=>{const a=w/ls.length;return ls.map(([ic,l],i)=>R(x+a*i,y,a-4,z*2.1,i==k?'#fff':'#d7dadd','#8b9095',5,2)+K.ic(ic,x+a*i+z,y+z*1.05,z/24,'#222')+t(x+a*i+z*1.9,y+z*1.4,l,z,'#111','start',i==k?600:500)).join('')},
// íconos sencillos y nuestros, en una caja de 24
ic:(n,x,y,s=1,c='currentColor')=>{const l=(d,w=2.4)=>L(d,c,w);return G(x,y,s,{sketch:l('M-9 9H9M-7 4L5-8L9-4L-3 8L-8 9Z'),extrude:l('M-9 9H9L6 3H-6ZM0 0V-11M-4-7L0-11L4-7'),hole:l('M-10 4H10M-10 10H10')+`<ellipse cx="0" cy="-3" rx="8" ry="4" fill="none" stroke="${c}" stroke-width="2.4"/>`+l('M-8-3V4M8-3V4'),pattern:[0,60,120,180,240,300].map(a=>O(8*Math.cos(a*D2),8*Math.sin(a*D2),2.6,c)).join(''),fillet:l('M-9 9V-2Q-9-9-2-9H9'),mirror:l('M0-10V10',1.8)+l('M-4-6L-10 6H-4ZM4-6L10 6H4Z'),ps:l('M-9-4L0-9L9-4V5L0 10L-9 5ZM-9-4L0 1L9-4M0 1V10'),asm:l('M-10-3L-5-6L0-3V3L-5 6L-10 3ZM0-3L5-6L10-3V3L5 6L0 3'),dwg:l('M-8-10H4L8-6V10H-8ZM-4 5H4M-4 0H4'),vars:`<text x="0" y="7" font-size="20" font-weight="700" fill="${c}" text-anchor="middle">#</text>`,version:O(-6,-8,3,'none',c,2.4)+O(-6,8,3,'none',c,2.4)+O(7,-2,3,'none',c,2.4)+l('M-6-5V5M-3-8H1Q7-8 7-5'),doc:l('M-8-10H4L8-6V10H-8Z'),folder:l('M-10 8V-7H-3L-1-4H10V8Z'),mate:l('M-10 0H-3M3 0H10')+O(0,0,3.4,'none',c,2.4),insert:l('M-9-9H9V9H-9ZM0-5V5M-5 0H5'),app:[[-6,-6],[2,-6],[-6,2],[2,2]].map(([a,b])=>R(a-1,b-1,6,6,c,'none',1)).join(''),cubo:l('M-9-4L0-9L9-4V5L0 10L-9 5ZM-9-4L0 1L9-4M0 1V10'),mate2:'',share:O(-6,0,3,c)+O(6,-7,3,c)+O(6,7,3,c)+l('M-6 0L6-7M-6 0L6 7'),bom:l('M-9-8H9M-9-2H9M-9 4H9M-9 10H3')}[n]||'')},
// mouse: b = 'i' izquierdo, 'd' derecho, 'r' rueda, prendido en azul
raton:(x,y,s=1,b='')=>G(x,y,s,`<path d="M-24-8Q-24-40 0-40T24-8V16Q24 42 0 42T-24 16Z" fill="#fbfbfb" stroke="#55595e" stroke-width="3"/>`+(b=='i'?`<path d="M-24-6V-8Q-24-40-1-40V-6Z" fill="${AZ}" stroke="#55595e" stroke-width="3"/>`:'')+(b=='d'?`<path d="M24-6V-8Q24-40 1-40V-6Z" fill="${AZ}" stroke="#55595e" stroke-width="3"/>`:'')+L('M-24-6H24M0-40V-6','#55595e',3)+R(-5,-30,10,20,b=='r'?AZ:'#d7dadd','#55595e',5,2.5)),
persona:(x,y,c=AZ,l='',s=1)=>G(x,y,s,O(0,-15,11,c)+`<path d="M-19 20Q-19-2 0-2T19 20Z" fill="${c}"/>`+(l?t(0,14,l,15):'')),
// documento de Onshape: hoja con su ícono y nombre
docu:(x,y,l,ic='doc',c='#1f62c9',w=110,h=76,z=17)=>R(x,y,w,h,'#fbfbfb',c,9,3)+K.ic(ic,x+w/2,y+h*.36,h/58,c)+t(x+w/2,y+h-11,l,z,'#111'),
// pantalla completa sencilla: título, lista a la izquierda y pestañas abajo; b se dibuja adentro
ventana:(x,y,w,h,tit,b='')=>R(x,y,w,h,'var(--bg)','#8b9095',10,3)+`<path d="M${x} ${y+34}V${y+10}Q${x} ${y} ${x+10} ${y}H${x+w-10}Q${x+w} ${y} ${x+w} ${y+10}V${y+34}Z" fill="#3a3d40"/>`+t(x+16,y+24,tit,17,'#fff','start')+b,
flecha:(x1,y1,x2,y2,c=AZ)=>{const a=Math.atan2(y2-y1,x2-x1),e=12;return fl(`M${x1} ${y1}L${x2-e*Math.cos(a)} ${y2-e*Math.sin(a)}`,x2-e*Math.cos(a),y2-e*Math.sin(a),a/D2,c)},
// cota: línea con dos topes y su número
cota:(x1,y1,x2,y2,l,z=22,c='var(--red)',dx=0,dy=0)=>{const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2,u=7*Math.cos(a),v=7*Math.sin(a);return L(`M${x1} ${y1}L${x2} ${y2}M${x1-u} ${y1-v}l${2*u} ${2*v}M${x2-u} ${y2-v}l${2*u} ${2*v}`,c,3.5)+T((x1+x2)/2+dx,(y1+y2)/2+dy,l,z,c,'middle',600)}
};
WIKI.CAD=K;
// La ruta: seis guías en orden, cada una es un enlace. El mismo dibujo sirve en una columna o en dos.
const red=()=>document.body.dataset.base+(EN?'/en/':'/')+'onshape/',mini=[
()=>R(14,10,108,68,'#fbfbfb','#55595e',6,4)+K.placa(K.iso(56,57,11),K.contorno(),K.agujeros(),0,.25)+'<path d="M2 82H134L142 94H-6Z" fill="#8b9095" stroke="#55595e" stroke-width="2"/>',
()=>K.frente(14,92,25),
()=>{const o=K.iso(50,40,14);return K.motor(o,2,2.375,-1.6,1.5,1.1)+K.tubo(o,-1,-.5,0,5.5,2,1)+K.placa(o,K.contorno(),K.agujeros(),1.5,.25)},
()=>[['#1f62c9',22],['#1b7a3c',66],['#b3261e',110]].map(([c,x],i)=>K.persona(x,24,c,'ABC'[i],.85)+L(`M${x} 46V58L66 70`,c,4)).join('')+R(28,70,76,24,'#d7dadd','#55595e',5,2.5)+O(44,96,8,'#333')+O(88,96,8,'#333'),
()=>K.tubo(K.iso(26,38,14),0,0,0,4.5,2,1,1,K.AZUL)+R(88,2,42,42,'#1f62c9','#123f86',9,3)+K.ic('app',109,23,1.25,'#fff'),
()=>K.frente(0,84,20,'negro')+K.flecha(84,50,108,50)+'<path d="M110 18H130L142 30V82H110Z" fill="#fbfbfb" stroke="#1f62c9" stroke-width="3" stroke-linejoin="round"/>'+t(126,62,'DXF',14,'#1f62c9')],
ruta=[['Account and screen','Nothing to install','cuenta/'],['Your first part','A motor plate','pieza/'],['Your first assembly','Plate, tube and motor','ensamble/'],['Design as a team','Ten people, one robot','equipo/'],['FRC add-ons','Tubes, motors, belts','complementos/'],['To the shop','Laser, 3D print, drawing','taller/']],
parada=(i,x,y)=>{const[a,b,u]=ruta[i],q=O(x,y+56,19,'var(--hero)')+T(x,y+63,i+1,20,'var(--heroink)','middle',600);return`<a href="${red()}${u}">${R(x+30,y,396,112,'var(--bg)',i==4?'var(--blue)':C,12,i==4?4:2.5)}${G(x+42,y+9,.93,mini[i]())}${T(x+186,y+(i==4?44:51),a,24,C,'start',600)}${T(x+186,y+(i==4?69:78),b,16.5,'var(--mut)','start')}${i==4?T(x+186,y+94,'Install it before step 3',16.5,'var(--blue)','start',600):''}</a>`+q};
FIG.rutaonshape=['-8 -8 464 756',()=>fondo(464,756)+L('M19 56V676','var(--line)',6)+F('M19 76V660',3)+ruta.map((_,i)=>parada(i,19,124*i)).join('')];
WIKI.forma('rutaonshape',{lap:['-8 -8 916 384',()=>fondo(916,384)+L('M19 56V304M471 56V304','var(--line)',6)+L('M19 304V340Q19 364 43 364H430Q454 364 454 340V80Q454 56 471 56','var(--line)',6)+ruta.map((_,i)=>parada(i,i<3?19:471,124*(i%3))).join('')]});
// cinco clases: nuestra propuesta
WIKI.pasos('rutaclases',[
()=>mini[0]&&G(74,40,1.15,mini[0]()),()=>G(78,38,1.15,mini[1]()),()=>G(66,46,1.35,mini[4]()),()=>G(72,38,1.25,mini[2]()),()=>G(70,40,1.2,mini[5]())]);
WIKI.pinta();
}
