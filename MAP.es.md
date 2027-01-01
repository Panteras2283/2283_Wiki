# Mapa de la wiki

[English](MAP.md) · **Español**

> Generado por `python3 tools/wiki_map.py`. No lo edites a mano.

## Dónde se cambia cada cosa

| Para cambiar | Archivo |
|---|---|
| Lo que dice un artículo | `docs/<artículo>/index.md` (español) e `index.en.md` (inglés), siempre los dos |
| El menú y los nombres de las páginas | `nav` y `nav_translations` en `mkdocs.yml` |
| Las tarjetas de la página de inicio | La lista de `docs/index.md` y `docs/index.en.md`. El dibujo: `FOTO` en `theme/assets/figuras.js` |
| Un dibujo animado | `theme/assets/figuras.js` (el dibujo y su texto en español en `ES`) y su nombre en `FIGS` en `hooks.py`. El PNG de `img/` es lo que se ve en GitHub |
| Cómo el Markdown se vuelve el diseño | `hooks.py` |
| Colores y acomodo | `theme/assets/panteras.css` |
| Búsqueda, botón de copiar, pestañas, modo oscuro | `theme/assets/sitio.js` |
| Encabezado y pie | `theme/main.html` |
| Compilar y publicar | `.github/workflows/site.yml` |

## Artículos

### [Wiki de Panteras 2283](docs/index.md)

`docs/index.md` · 30 líneas, 0 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Artículos | Artículos | `#articulos` |
| ¿Falta algo? | ¿Falta algo? | `#falta-algo` |

### [Tu primer día en programación](docs/primer-dia/index.md)

`docs/primer-dia/index.md` · 151 líneas, 2 tablas, 3 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Antes | Antes de empezar | `#antes-de-empezar` |
| Instalar | Instala las herramientas | `#instala-las-herramientas` |
| El código | Cómo piensa el robot | `#como-piensa-el-robot` |
| Simular | Maneja a Hurakán en tu laptop | `#maneja-a-hurakan-en-tu-laptop` |
| Cambiar | Haz tu primer cambio | `#haz-tu-primer-cambio` |
| Enviar | Manda tu cambio al equipo | `#manda-tu-cambio-al-equipo` |
| Fallas | Si algo no funciona | `#si-algo-no-funciona` |
| Reglas | Cuando ya sea un robot de verdad | `#cuando-ya-sea-un-robot-de-verdad` |
| Sigue | Qué sigue | `#que-sigue` |

### [Comandos útiles](docs/comandos/index.md)

`docs/comandos/index.md` · 736 líneas, 4 tablas, 68 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Git diario | Tu cambio, de principio a fin | `#tu-cambio-de-principio-a-fin` |
| Git al rescate | Git: cuando algo sale mal | `#git-cuando-algo-sale-mal` |
| Compilar | Compila y simula | `#compila-y-simula` |
| Al robot | Sube el código al robot | `#sube-el-codigo-al-robot` |
| Conectar | ¿La laptop ve al robot? | `#la-laptop-ve-al-robot` |
| Adentro | Entra al controlador | `#entra-al-controlador` |
| Logs | Mira qué pasó en AdvantageScope | `#mira-que-paso-en-advantagescope` |
| Librerías | Librerías y herramientas | `#librerias-y-herramientas` |
| Mapas | Actualiza los mapas | `#actualiza-los-mapas` |
| 2026 o 2027 | Lo que cambia entre 2026 y 2027 | `#lo-que-cambia-entre-2026-y-2027` |
| Fallas | Si el comando falla | `#si-el-comando-falla` |
| Nunca | Mejor no los uses | `#mejor-no-los-uses` |
| Probado | Qué probamos y de dónde sale | `#que-probamos-y-de-donde-sale` |

### [Mapas: dónde está cada cosa](docs/mapas/index.md)

`docs/mapas/index.md` · 157 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Qué abrir | ¿Qué código abro? | `#que-codigo-abro` |
| Repositorios | Todos los repositorios | `#todos-los-repositorios` |
| CAN | Qué motor es cada ID | `#que-motor-es-cada-id` |
| El código | De Laguna a 2027 | `#de-laguna-a-2027` |
| La wiki | ¿Qué página me sirve? | `#que-pagina-me-sirve` |

### [CAN: cómo funciona, cómo cablearlo y cómo repararlo](docs/can/index.md)

`docs/can/index.md` · 242 líneas, 1 tablas, 2 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Cómo funciona | Todos escuchan, uno responde | `#todos-escuchan-uno-responde` |
| Dos cables | Por qué son dos cables | `#por-que-son-dos-cables` |
| Cablear | Cómo cablearlo | `#como-cablearlo` |
| Puntas | Dónde está cada terminador | `#donde-esta-cada-terminador` |
| Medir | El multímetro te dice qué pasa | `#el-multimetro-te-dice-que-pasa` |
| Reparar | Encuentra la falla | `#encuentra-la-falla` |
| Síntomas | Qué ves y qué significa | `#que-ves-y-que-significa` |
| Tráfico | El bus también se llena | `#el-bus-tambien-se-llena` |
| Código | Avisa si falta un dispositivo | `#avisa-si-falta-un-dispositivo` |
| Hurakán | El mapa de Hurakán | `#el-mapa-de-hurakan` |
| Reglas | Para que no falle en competencia | `#para-que-no-falle-en-competencia` |
| Sigue | Para seguir | `#para-seguir` |

### [Cables: ruta, sujeción y reparación](docs/cables/index.md)

`docs/cables/index.md` · 229 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| La idea | El jalón nunca llega al conector | `#el-jalon-nunca-llega-al-conector` |
| Planea | Planea la ruta antes de cortar | `#planea-la-ruta-antes-de-cortar` |
| Grosor | Qué cable va en cada lugar | `#que-cable-va-en-cada-lugar` |
| Lo que se mueve | Cables en algo que se mueve | `#cables-en-algo-que-se-mueve` |
| Sujetar | Con qué sujetarlos | `#con-que-sujetarlos` |
| Puntas | Pela la punta correcta | `#pela-la-punta-correcta` |
| Reparar | Repara un cable dañado | `#repara-un-cable-danado` |
| Fallas | Qué te dice la falla | `#que-te-dice-la-falla` |
| Revisión | Antes de cada partido | `#antes-de-cada-partido` |
| Sigue | Para seguir | `#para-seguir` |

### [Lista de pits](docs/pits/index.md)

`docs/pits/index.md` · 207 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Tiempo | Usa bien el tiempo | `#usa-bien-el-tiempo` |
| Quién | Cada quien lo suyo | `#cada-quien-lo-suyo` |
| Lista | Antes de cada partido | `#antes-de-cada-partido` |
| Hurakán | Hurakán: acomódalo antes de encender | `#hurakan-acomodalo-antes-de-encender` |
| Se rompió | Algo se rompió | `#algo-se-rompio` |
| Fallas | Fallas comunes | `#fallas-comunes` |
| Qué llevar | Qué llevar a los pits | `#que-llevar-a-los-pits` |
| Bitácora | Anota cada falla | `#anota-cada-falla` |
| Sigue | Para seguir | `#para-seguir` |

### [Baterías: carga, prueba y cuidado](docs/baterias/index.md)

`docs/baterias/index.md` · 201 líneas, 3 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Ciclo | De un partido al siguiente | `#de-un-partido-al-siguiente` |
| Voltaje | Qué te dice el voltaje | `#que-te-dice-el-voltaje` |
| Salud | Cómo saber si es buena | `#como-saber-si-es-buena` |
| Etiqueta | Etiqueta y registra cada una | `#etiqueta-y-registra-cada-una` |
| Levantarla | Nunca la levantes de los cables | `#nunca-la-levantes-de-los-cables` |
| Terminales | Conecta bien las terminales | `#conecta-bien-las-terminales` |
| Fallas | Qué puede estar pasando | `#que-puede-estar-pasando` |
| Seguridad | Si gotea o está rota | `#si-gotea-o-esta-rota` |
| Lista | Lista rápida | `#lista-rapida` |
| Sigue | Para seguir | `#para-seguir` |

### [Electrónica](docs/electronica/index.md)

`docs/electronica/index.md` · 62 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Por dónde | Por dónde empiezo | `#por-donde-empiezo` |
| Guías | Qué trae cada guía | `#que-trae-cada-guia` |

### [El robot completo: 2026 y 2027](docs/electronica/robot/index.md)

`docs/electronica/robot/index.md` · 150 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| 2026 | Hurakán, con roboRIO | `#hurakan-con-roborio` |
| 2027 | Cómo quedaría en 2027, con Systemcore | `#como-quedaria-en-2027-con-systemcore` |
| Puertos | Un puerto CAN para cada función | `#un-puerto-can-para-cada-funcion` |
| El cambio | Qué se queda y qué cambia | `#que-se-queda-y-que-cambia` |
| Falta | Ayúdanos a confirmarlo | `#ayudanos-a-confirmarlo` |
| Sigue | Para seguir | `#para-seguir` |

### [Lo básico: volts, amperes y ohms](docs/electronica/basico/index.md)

`docs/electronica/basico/index.md` · 126 líneas, 0 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Palabras | Tres palabras y una cuenta | `#tres-palabras-y-una-cuenta` |
| El camino | Por dónde pasa la corriente | `#por-donde-pasa-la-corriente` |
| Dos cables | Dos tipos de cable | `#dos-tipos-de-cable` |
| Corto | Qué es un corto | `#que-es-un-corto` |
| Cuídate | Cómo no lastimarte | `#como-no-lastimarte` |
| Sigue | Para seguir | `#para-seguir` |

### [Diagnóstico: algo falló, ¿qué reviso?](docs/electronica/diagnostico/index.md)

`docs/electronica/diagnostico/index.md` · 98 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Qué le pasa | ¿Qué le pasa al robot? | `#que-le-pasa-al-robot` |
| Luces | En la distribución, apagado es bueno | `#en-la-distribucion-apagado-es-bueno` |
| Después | Cuando ya lo arreglaste | `#cuando-ya-lo-arreglaste` |
| Sigue | Para seguir | `#para-seguir` |

### [Multímetro: qué mides y qué número esperar](docs/electronica/multimetro/index.md)

`docs/electronica/multimetro/index.md` · 126 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| La perilla | Tres posiciones bastan | `#tres-posiciones-bastan` |
| Los cables | El negro en COM, el rojo en VΩ | `#el-negro-en-com-el-rojo-en-v` |
| Mide | Escoge qué mides y escribe lo que marcó | `#escoge-que-mides-y-escribe-lo-que-marco` |
| No puede | Lo que el multímetro no te dice | `#lo-que-el-multimetro-no-te-dice` |
| Sigue | Para seguir | `#para-seguir` |

### [Mide voltaje: ¿está llena la batería?](docs/electronica/voltaje/index.md)

`docs/electronica/voltaje/index.md` · 53 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Pasos | Hazlo tú | `#hazlo-tu` |
| Qué dice | Qué quiere decir el número | `#que-quiere-decir-el-numero` |
| Sigue | Para seguir | `#para-seguir` |

### [Mide resistencia: ¿está roto este cable?](docs/electronica/resistencia/index.md)

`docs/electronica/resistencia/index.md` · 62 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Pasos | Hazlo tú | `#hazlo-tu` |
| Qué dice | Qué quiere decir el número | `#que-quiere-decir-el-numero` |
| Sigue | Para seguir | `#para-seguir` |

### [Brownout: por qué el robot pierde fuerza](docs/electronica/brownout/index.md)

`docs/electronica/brownout/index.md` · 133 líneas, 1 tablas, 1 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| La idea | Casi todo se pierde dentro de la batería | `#casi-todo-se-pierde-dentro-de-la-bateria` |
| Muévele | Muévele y mira cuánto queda | `#muevele-y-mira-cuanto-queda` |
| Dos corrientes | El motor y la batería no ven la misma corriente | `#el-motor-y-la-bateria-no-ven-la-misma-corriente` |
| La batería | Primero descarta la batería | `#primero-descarta-la-bateria` |
| En el pit | El robot da tirones: revisa en este orden | `#el-robot-da-tirones-revisa-en-este-orden` |
| Sigue | Para seguir | `#para-seguir` |

### [Conectores: ponchar, soldar y probar](docs/electronica/conectores/index.md)

`docs/electronica/conectores/index.md` · 185 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Cuál va | Qué conector va en cada lugar | `#que-conector-va-en-cada-lugar` |
| Ponchar | Haz un Powerpole paso a paso | `#haz-un-powerpole-paso-a-paso` |
| Systemcore | Para Systemcore, compra los cables hechos | `#para-systemcore-compra-los-cables-hechos` |
| Soldar | Suelda solo placas y sensores | `#suelda-solo-placas-y-sensores` |
| Probar | Prueba tu ponchado antes de confiar en él | `#prueba-tu-ponchado-antes-de-confiar-en-el` |
| Sí y no | Lo que hace la diferencia | `#lo-que-hace-la-diferencia` |
| Sigue | Para seguir | `#para-seguir` |

### [Motores: cuál es, cómo se conecta y cuánto aguanta](docs/electronica/motores/index.md)

`docs/electronica/motores/index.md` · 198 líneas, 4 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Cuál es | Cuál motor es cuál | `#cual-motor-es-cual` |
| Kraken | Conecta un Kraken | `#conecta-un-kraken` |
| SPARK | Conecta un SPARK MAX | `#conecta-un-spark-max` |
| Luces | Qué dice la luz del motor | `#que-dice-la-luz-del-motor` |
| Límites | Los límites que trae Hurakán | `#los-limites-que-trae-hurakan` |
| 2027 | Qué cambia en 2027 | `#que-cambia-en-2027` |
| Sigue | Para seguir | `#para-seguir` |

### [Neumática: mover cosas con aire](docs/electronica/neumatica/index.md)

`docs/electronica/neumatica/index.md` · 367 líneas, 3 tablas, 2 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Seguridad | Primero, no te lastimes | `#primero-no-te-lastimes` |
| El aire | Por dónde pasa el aire | `#por-donde-pasa-el-aire` |
| Reglas | Qué pide el reglamento | `#que-pide-el-reglamento` |
| Conectar | Conecta el Pneumatic Hub | `#conecta-el-pneumatic-hub` |
| Llenar y vaciar | Llénalo y vacíalo sin riesgo | `#llenalo-y-vacialo-sin-riesgo` |
| Fugas | Encuentra una fuga | `#encuentra-una-fuga` |
| Luces | Qué dice la luz del PH | `#que-dice-la-luz-del-ph` |
| 2027 | Con Systemcore, en 2027 | `#con-systemcore-en-2027` |
| Inspección | Lista para inspección | `#lista-para-inspeccion` |
| ¿Cuándo? | ¿Neumática o motor? | `#neumatica-o-motor` |
| Sigue | Para seguir | `#para-seguir` |

### [Componentes: qué es cada pieza y cómo se conecta](docs/electronica/componentes/index.md)

`docs/electronica/componentes/index.md` · 351 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| PDH | PDH: reparte la corriente | `#pdh-reparte-la-corriente` |
| Breakers | Breakers y fusibles | `#breakers-y-fusibles` |
| CANcoder | CANcoder: el ángulo de cada llanta | `#cancoder-el-angulo-de-cada-llanta` |
| Pigeon | Pigeon 2.0: hacia dónde apunta el robot | `#pigeon-20-hacia-donde-apunta-el-robot` |
| Through Bore | Through Bore Encoder: el ángulo de un eje | `#through-bore-encoder-el-angulo-de-un-eje` |
| Wago | Wago 221: une cables con palancas | `#wago-221-une-cables-con-palancas` |
| LEDs | LEDs: con placa WLED o con Systemcore | `#leds-con-placa-wled-o-con-systemcore` |
| Switch | Switch de red | `#switch-de-red` |
| Sigue | Para seguir | `#para-seguir` |

### [Sensores y LEDs: cuál usar y cuál ya no sirve](docs/electronica/sensores/index.md)

`docs/electronica/sensores/index.md` · 154 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Cuál uso | Qué quieres saber | `#que-quieres-saber` |
| 3.3 V | Funciona con 3.3 V | `#funciona-con-33-v` |
| Conéctalo | Conecta un limit switch | `#conecta-un-limit-switch` |
| Letras | Qué quieren decir NPN, PNP, NO y NC | `#que-quieren-decir-npn-pnp-no-y-nc` |
| LEDs | LEDs: los datos de un lado, la energía de otro | `#leds-los-datos-de-un-lado-la-energia-de-otro` |
| Sí y no | Antes de comprar o montar | `#antes-de-comprar-o-montar` |
| Sigue | Para seguir | `#para-seguir` |

### [Radio: que no se apague en el partido](docs/electronica/radio/index.md)

`docs/electronica/radio/index.md` · 352 líneas, 5 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Cuál es | Cuál radio tienes | `#cual-radio-tienes` |
| Puertos | Qué va en cada puerto | `#que-va-en-cada-puerto` |
| Energía | Dale energía directa | `#dale-energia-directa` |
| Luces | Qué dicen sus luces | `#que-dicen-sus-luces` |
| Configurar | Configúralo en el taller | `#configuralo-en-el-taller` |
| Evento | En el evento | `#en-el-evento` |
| Firmware | Mira su versión y actualízalo | `#mira-su-version-y-actualizalo` |
| Se reinicia | El radio se reinicia: revisa en este orden | `#el-radio-se-reinicia-revisa-en-este-orden` |
| No conecta | No conecta: contesta una pregunta a la vez | `#no-conecta-contesta-una-pregunta-a-la-vez` |
| Switch | Switch de red: solo si faltan puertos | `#switch-de-red-solo-si-faltan-puertos` |
| Sí y no | Para que aguante | `#para-que-aguante` |
| Sigue | Para seguir | `#para-seguir` |

### [Cámaras: conéctalas sin quemarlas](docs/electronica/camaras/index.md)

`docs/electronica/camaras/index.md` · 118 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Voltaje | Cuánto pide cada aparato | `#cuanto-pide-cada-aparato` |
| Limelight | Conecta una Limelight | `#conecta-una-limelight` |
| PhotonVision | Conecta una computadora con PhotonVision | `#conecta-una-computadora-con-photonvision` |
| PoE | PoE: déjalo apagado | `#poe-dejalo-apagado` |
| Sí y no | Para que no fallen | `#para-que-no-fallen` |
| Sigue | Para seguir | `#para-seguir` |

### [Onshape: diseña el robot](docs/onshape/index.md)

`docs/onshape/index.md` · 51 líneas, 0 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Por dónde | Por dónde empiezo | `#por-donde-empiezo` |
| Clases | De cero a tu primera placa en cinco clases | `#de-cero-a-tu-primera-placa-en-cinco-clases` |
| Más | Para aprender más | `#para-aprender-mas` |

### [Onshape: cuenta y pantalla](docs/onshape/cuenta/index.md)

`docs/onshape/cuenta/index.md` · 184 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Qué es | CAD en el navegador | `#cad-en-el-navegador` |
| Cuenta | Pide la cuenta de Education | `#pide-la-cuenta-de-education` |
| Mentores | Si eres mentor | `#si-eres-mentor` |
| Pantalla | Qué es cada parte | `#que-es-cada-parte` |
| Mover | Mueve la vista | `#mueve-la-vista` |
| Atajos | Las teclas que más se usan | `#las-teclas-que-mas-se-usan` |
| Celular | Qué puedes hacer en el celular | `#que-puedes-hacer-en-el-celular` |
| Va lento | Si Onshape va lento | `#si-onshape-va-lento` |
| Sigue | Para seguir | `#para-seguir` |

### [Tu primera pieza: una placa de motor](docs/onshape/pieza/index.md)

`docs/onshape/pieza/index.md` · 171 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| El plano | Lo que vas a hacer | `#lo-que-vas-a-hacer` |
| Boceto | Dibuja la silueta | `#dibuja-la-silueta` |
| Colores | Los colores te hablan | `#los-colores-te-hablan` |
| Grosor | Dale grosor y agujeros | `#dale-grosor-y-agujeros` |
| Peso | Nombre, material y peso | `#nombre-material-y-peso` |
| Cámbiala | Cámbiala con un número | `#cambiala-con-un-numero` |
| Errores | Si algo no sale | `#si-algo-no-sale` |
| Practica | Ahora tú | `#ahora-tu` |
| Sigue | Para seguir | `#para-seguir` |

### [Tu primer ensamble](docs/onshape/ensamble/index.md)

`docs/onshape/ensamble/index.md` · 160 líneas, 0 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| La idea | Las piezas se juntan con mates | `#las-piezas-se-juntan-con-mates` |
| Pasos | Placa, tubo y motor | `#placa-tubo-y-motor` |
| Mates | Qué mate escoger | `#que-mate-escoger` |
| Topes | Ponle topes a lo que se mueve | `#ponle-topes-a-lo-que-se-mueve` |
| El punto | Los tres ejes que aparecen | `#los-tres-ejes-que-aparecen` |
| Grupos | Junta lo que no se mueve | `#junta-lo-que-no-se-mueve` |
| Choques | Revisa que nada choque | `#revisa-que-nada-choque` |
| Se rompió | Si algo se rompe | `#si-algo-se-rompe` |
| Sigue | Para seguir | `#para-seguir` |

### [Diseña el robot en equipo](docs/onshape/equipo/index.md)

`docs/onshape/equipo/index.md` · 244 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Documentos | Un documento por mecanismo | `#un-documento-por-mecanismo` |
| Layout | Primero el dibujo que manda | `#primero-el-dibujo-que-manda` |
| Origen | Todos empiezan en el mismo punto | `#todos-empiezan-en-el-mismo-punto` |
| Orden | El orden de trabajo | `#el-orden-de-trabajo` |
| Versiones | Cambié la pieza y el robot sigue igual | `#cambie-la-pieza-y-el-robot-sigue-igual` |
| Medidas | Las medidas del equipo en un solo lugar | `#las-medidas-del-equipo-en-un-solo-lugar` |
| Nombres | Nombres que se entienden | `#nombres-que-se-entienden` |
| Rápido | Que no se ponga lento | `#que-no-se-ponga-lento` |
| Revisión | Antes de mandar a cortar | `#antes-de-mandar-a-cortar` |
| Robots | Robots para copiar ideas | `#robots-para-copiar-ideas` |
| Sigue | Para seguir | `#para-seguir` |

### [Complementos de Onshape para FRC](docs/onshape/complementos/index.md)

`docs/onshape/complementos/index.md` · 214 líneas, 2 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Qué son | Hay de dos tipos | `#hay-de-dos-tipos` |
| Instala | Instala uno: FRCDesignApp | `#instala-uno-frcdesignapp` |
| Escoge | ¿Qué quieres hacer? | `#que-quieres-hacer` |
| Mete una pieza | Mete un motor de verdad | `#mete-un-motor-de-verdad` |
| Otro botón | Agrega un FeatureScript con su enlace | `#agrega-un-featurescript-con-su-enlace` |
| Lista | Los que revisamos | `#los-que-revisamos` |
| Seguro | ¿Es seguro? | `#es-seguro` |
| Todavía no | Estos no, o todavía no | `#estos-no-o-todavia-no` |
| Router | Solo si tienes router CNC | `#solo-si-tienes-router-cnc` |
| Sigue | Para seguir | `#para-seguir` |

### [De Onshape al taller](docs/onshape/taller/index.md)

`docs/onshape/taller/index.md` · 160 líneas, 1 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Qué archivo | Qué archivo pide cada máquina | `#que-archivo-pide-cada-maquina` |
| Láser | DXF para láser | `#dxf-para-laser` |
| Doblada | Lámina doblada | `#lamina-doblada` |
| 3D | Impresión 3D | `#impresion-3d` |
| Plano | Un plano que se entienda | `#un-plano-que-se-entienda` |
| Compras | Lista de materiales | `#lista-de-materiales` |
| Programación | El robot en AdvantageScope | `#el-robot-en-advantagescope` |
| Antes | Antes de mandarlo | `#antes-de-mandarlo` |
| Sigue | Para seguir | `#para-seguir` |

### [Tornillos: medidas, tipos y paso de rosca](docs/tornillos/index.md)

`docs/tornillos/index.md` · 213 líneas, 3 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Referencia | Referencia rápida | `#referencia-rapida` |
| Leer la medida | Qué significa #10-32 × 1" | `#que-significa-10-32-1` |
| Cuáles usamos | Las medidas que vas a encontrar | `#las-medidas-que-vas-a-encontrar` |
| Brocas | Qué broca usar | `#que-broca-usar` |
| No los mezcles | Se parecen, pero no son iguales | `#se-parecen-pero-no-son-iguales` |
| Cabezas | Tipos de cabeza | `#tipos-de-cabeza` |
| Largo | Escoge el largo | `#escoge-el-largo` |
| Que no se suelten | Para que no se suelten | `#para-que-no-se-suelten` |
| Problemas | Cuando algo sale mal | `#cuando-algo-sale-mal` |
| Sigue | Para seguir | `#para-seguir` |

### [Fabricar piezas: medidas que sí salen](docs/fabricacion/index.md)

`docs/fabricacion/index.md` · 143 líneas, 5 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Medidas | Busca tu medida | `#busca-tu-medida` |
| Guías | Abre la guía de tu proceso | `#abre-la-guia-de-tu-proceso` |
| Tolerancia | Qué es una tolerancia | `#que-es-una-tolerancia` |
| Fuentes | De dónde sale cada número | `#de-donde-sale-cada-numero` |
| Prueba tu máquina | Prueba tu máquina primero | `#prueba-tu-maquina-primero` |
| Qué falta | Qué falta | `#que-falta` |

### [Barrenos: orilla, tornillos, remaches y baleros](docs/fabricacion/barrenos/index.md)

`docs/fabricacion/barrenos/index.md` · 306 líneas, 13 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Orilla | Deja 10 mm del centro a la orilla | `#deja-10-mm-del-centro-a-la-orilla` |
| Dos medidas | Son dos medidas: usa la más grande | `#son-dos-medidas-usa-la-mas-grande` |
| Separación | Qué tan separados van | `#que-tan-separados-van` |
| Un solo barreno | Un barreno para el #10 y el remache | `#un-barreno-para-el-10-y-el-remache` |
| Remaches | Remaches: barreno y agarre | `#remaches-barreno-y-agarre` |
| Baleros | Baleros: corta chico, rima y prueba | `#baleros-corta-chico-rima-y-prueba` |
| Tira de prueba | Haz una tira de prueba | `#haz-una-tira-de-prueba` |
| Roscas | Roscas en placa | `#roscas-en-placa` |
| H7, g6, p6 | Qué quieren decir H7, g6 y p6 | `#que-quieren-decir-h7-g6-y-p6` |
| Engranes | Engranes y bandas: distancia entre centros | `#engranes-y-bandas-distancia-entre-centros` |
| Fuentes | Qué tan seguro es cada dato | `#que-tan-seguro-es-cada-dato` |

### [Corte láser de metal: qué puedes pedir](docs/fabricacion/laser/index.md)

`docs/fabricacion/laser/index.md` · 281 líneas, 9 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Medidas | Las medidas que sí se pueden cortar | `#las-medidas-que-si-se-pueden-cortar` |
| Qué falla | Qué pasa si te quedas corto | `#que-pasa-si-te-quedas-corto` |
| Qué tan exacto | Qué tan exacta llega | `#que-tan-exacta-llega` |
| Kerf | Dibuja la medida final | `#dibuja-la-medida-final` |
| Grueso real | La lámina no mide lo que dice | `#la-lamina-no-mide-lo-que-dice` |
| Baleros y roscas | Lo que el láser no termina | `#lo-que-el-laser-no-termina` |
| Aluminio | Qué aluminio pedir | `#que-aluminio-pedir` |
| Tu DXF | Antes de mandar el DXF | `#antes-de-mandar-el-dxf` |
| Pregunta | Pregúntale a tu taller | `#preguntale-a-tu-taller` |
| Cuando llega | Cuando llega la pieza | `#cuando-llega-la-pieza` |
| Sigue | Para seguir | `#para-seguir` |

### [Lámina doblada: que no se rompa ni quede corta](docs/fabricacion/lamina/index.md)

`docs/fabricacion/lamina/index.md` · 266 líneas, 10 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Ceja mínima | 10 mm: nuestra ceja (flange) mínima | `#10-mm-nuestra-ceja-flange-minima` |
| Qué aluminio | Dobla 5052, nunca 6061 | `#dobla-5052-nunca-6061` |
| Radio | El radio se mide por dentro | `#el-radio-se-mide-por-dentro` |
| Barrenos | Barrenos: 4 × t hasta la línea de doblez | `#barrenos-4-t-hasta-la-linea-de-doblez` |
| Alivio | Alivio donde termina el doblez | `#alivio-donde-termina-el-doblez` |
| Canal U | Canal U, dobladillo y Z | `#canal-u-dobladillo-y-z` |
| Exactitud | Qué tan exacto sale un doblez | `#que-tan-exacto-sale-un-doblez` |
| Fibra | La fibra y el regreso | `#la-fibra-y-el-regreso` |
| Largo plano | Cuánto mide la lámina plana | `#cuanto-mide-la-lamina-plana` |
| Tabla 5052 | Todo para 5052, por grueso | `#todo-para-5052-por-grueso` |
| Sigue | Fuentes y para seguir | `#fuentes-y-para-seguir` |

### [MDF y acrílico en láser: ranuras que sí entran](docs/fabricacion/mdf-acrilico/index.md)

`docs/fabricacion/mdf-acrilico/index.md` · 310 líneas, 8 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Nunca al láser | Lo que nunca entra al láser | `#lo-que-nunca-entra-al-laser` |
| Mide la lámina | "3 mm" no mide 3 mm | `#3-mm-no-mide-3-mm` |
| Kerf | Kerf: el ancho que quema el láser | `#kerf-el-ancho-que-quema-el-laser` |
| Calculadora | Ranura y pestaña que entran | `#ranura-y-pestana-que-entran` |
| Distancias | Cuánto dejar entre cortes | `#cuanto-dejar-entre-cortes` |
| Acrílico | Solo acrílico: que no se agriete | `#solo-acrilico-que-no-se-agriete` |
| Tuerca atrapada | Une dos láminas con tornillo y tuerca | `#une-dos-laminas-con-tornillo-y-tuerca` |
| Cortar | Al cortar: potencia y orden | `#al-cortar-potencia-y-orden` |
| MDF | Solo MDF: para probar rápido | `#solo-mdf-para-probar-rapido` |
| Cuál uso | Qué material para qué | `#que-material-para-que` |
| Sigue | Para seguir | `#para-seguir` |

### [Impresión 3D: holguras, barrenos y fuerza](docs/fabricacion/impresion-3d/index.md)

`docs/fabricacion/impresion-3d/index.md` · 309 líneas, 9 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Holgura | Cuánto espacio dejar entre dos piezas | `#cuanto-espacio-dejar-entre-dos-piezas` |
| Barrenos | Los barrenos salen más chicos | `#los-barrenos-salen-mas-chicos` |
| Insertos y tuercas | Roscas de metal: insertos y tuercas | `#roscas-de-metal-insertos-y-tuercas` |
| Cómo acostarla | Acuéstala para que las capas no se despeguen | `#acuestala-para-que-las-capas-no-se-despeguen` |
| Paredes | Primero paredes, después relleno | `#primero-paredes-despues-relleno` |
| Sin soportes | Dibújala para que salga sin soportes | `#dibujala-para-que-salga-sin-soportes` |
| Baleros y hexagonal | Baleros y flecha hexagonal: imprime una prueba | `#baleros-y-flecha-hexagonal-imprime-una-prueba` |
| Calor | Un coche al sol dobla el PLA | `#un-coche-al-sol-dobla-el-pla` |
| Qué plástico | Qué plástico para qué pieza | `#que-plastico-para-que-pieza` |
| Seguridad | Antes de darle imprimir | `#antes-de-darle-imprimir` |
| Sigue | Fuentes y para seguir | `#fuentes-y-para-seguir` |

### [Seguridad al fabricar](docs/fabricacion/seguridad/index.md)

`docs/fabricacion/seguridad/index.md` · 407 líneas, 10 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Nunca en el láser | Nunca en el láser | `#nunca-en-el-laser` |
| ¿Qué plástico es? | ¿No sabes qué plástico es? | `#no-sabes-que-plastico-es` |
| Qué sí entra | Qué sí entra, con condiciones | `#que-si-entra-con-condiciones` |
| Mientras corta | Mientras el láser corta | `#mientras-el-laser-corta` |
| Si se prende | Si se prende el láser | `#si-se-prende-el-laser` |
| Ojos | El láser y tus ojos | `#el-laser-y-tus-ojos` |
| Metal y taladro | Metal y taladro | `#metal-y-taladro` |
| Dobladora | Dobladora de lámina | `#dobladora-de-lamina` |
| Polvo de MDF | Polvo de MDF y de madera | `#polvo-de-mdf-y-de-madera` |
| Impresora 3D | Impresora 3D | `#impresora-3d` |
| En el robot | En el robot | `#en-el-robot` |
| Antes de empezar | Antes de empezar | `#antes-de-empezar` |
| Falta confirmar | Fuentes y lo que falta confirmar | `#fuentes-y-lo-que-falta-confirmar` |
| Sigue | Para seguir | `#para-seguir` |

### [Ajusta un mecanismo](docs/ajuste/index.md)

`docs/ajuste/index.md` · 245 líneas, 2 tablas, 4 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| La idea | Primero predice, luego corrige | `#primero-predice-luego-corrige` |
| Seguridad | Antes de mover algo | `#antes-de-mover-algo` |
| Preparar | Prepara el código de prueba | `#prepara-el-codigo-de-prueba` |
| Shooter | Ajusta un shooter o un rodillo | `#ajusta-un-shooter-o-un-rodillo` |
| Posición | Ajusta una torreta, un brazo o un elevador | `#ajusta-una-torreta-un-brazo-o-un-elevador` |
| Hurakán | Los números de Hurakán | `#los-numeros-de-hurakan` |
| Fallas | Qué te dice la gráfica | `#que-te-dice-la-grafica` |
| Guardar | Guarda lo que encontraste | `#guarda-lo-que-encontraste` |
| Sigue | Para seguir | `#para-seguir` |

### [Guía rápida para configurar Systemcore](docs/systemcore/index.md)

`docs/systemcore/index.md` · 349 líneas, 4 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Lo básico | Seis cosas que debes saber antes de tocar un cable | `#seis-cosas-que-debes-saber-antes-de-tocar-un-cable` |
| Primer arranque | Primer arranque, de la caja a habilitado | `#primer-arranque-de-la-caja-a-habilitado` |
| Cableado | Todo el robot en una página | `#todo-el-robot-en-una-pagina` |
| Pines | Qué va en cada conector | `#que-va-en-cada-conector` |
| CAN | CAN: una línea, dos extremos, 60 ohms | `#can-una-linea-dos-extremos-60-ohms` |
| Conexión | Puedes probar sin el radio del robot | `#puedes-probar-sin-el-radio-del-robot` |
| Apps | Usa tus herramientas desde el robot | `#usa-tus-herramientas-desde-el-robot` |
| Luces | Primero mira las luces | `#primero-mira-las-luces` |
| Solución de fallas | ¿No conecta? Sigue esta lista | `#no-conecta-sigue-esta-lista` |
| Buenas prácticas | Buenas prácticas | `#buenas-practicas` |
| Enlaces | Descargas y enlaces | `#descargas-y-enlaces` |
| Reglas | Revisa esto después del kickoff del 9 de enero de 2027 | `#revisa-esto-despues-del-kickoff-del-9-de-enero-de-2027` |

### [Código de competencia](docs/codigo/index.md)

`docs/codigo/index.md` · 189 líneas, 8 tablas, 1 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Rápido | Abre el código en un clic | `#abre-el-codigo-en-un-clic` |
| 2026 Hurakán | 2026: Hurakán | `#2026-hurakan` |
| 2025 Reefscape | 2025: Reefscape | `#2025-reefscape` |
| 2024 Ocelote | 2024: Ocelote | `#2024-ocelote` |
| Qué cambió | Qué cambió de un año a otro | `#que-cambio-de-un-ano-a-otro` |
| Abrirlo | Ábrelo en tu laptop | `#abrelo-en-tu-laptop` |
| Más código | Pretemporada y pruebas | `#pretemporada-y-pruebas` |

### [Cómo contribuir](docs/contribuir.md)

`docs/contribuir.md` · 42 líneas, 0 tablas, 0 bloques de código

| Menú | Sección | Enlace |
|---|---|---|
| Corregir un artículo | Corregir un artículo | `#corregir-un-articulo` |
| Escribir un artículo nuevo | Escribir un artículo nuevo | `#escribir-un-articulo-nuevo` |
| Hacer que se vea bien | Hacer que se vea bien | `#hacer-que-se-vea-bien` |
| Reglas | Reglas | `#reglas` |

## Dibujos

| Nombre | Se usa en |
|---|---|
| `agua` | electronica/basico |
| `appmap` | systemcore |
| `bad` | can, systemcore |
| `barrera` | electronica/sensores |
| `borne` | baterias |
| `bus` | - |
| `busca` | - |
| `cadena` | - |
| `caida` | electronica/brownout |
| `camino` | primer-dia |
| `canal` | electronica/diagnostico |
| `carrera` | primer-dia |
| `cero` | pits |
| `ciclo` | - |
| `cualrepo` | mapas |
| `decide` | pits |
| `dev` | systemcore |
| `elevador` | codigo |
| `envio` | primer-dia |
| `equipo` | pits |
| `flujogit` | comandos |
| `good` | can, systemcore |
| `hurakan` | codigo |
| `kraken` | electronica/conectores, electronica/motores |
| `levanta` | baterias |
| `mapa` | electronica |
| `medida` | - |
| `medirvolts` | electronica/voltaje |
| `metro` | electronica/multimetro |
| `placa` | - |
| `placacorte` | - |
| `ponchado` | electronica/conectores |
| `posicion` | ajuste |
| `resistencia` | electronica/resistencia |
| `robot` | mapas, can |
| `senal` | can |
| `soldadura` | electronica/conectores |
| `velocidad` | ajuste |
| `voltaje` | baterias |
| `vuelta` | pits |
| `wire` | systemcore |
