# Radio: que no se apague en el partido

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/radio/)

El radio VH-109 es lo único que une al robot con la cancha. Si pierde la energía un instante, el robot se queda solo mientras vuelve a arrancar: [cerca de 50 segundos](https://www.chiefdelphi.com/t/robot-connection-problems/514781?page=2), según otros equipos. Muchas veces es un cable flojo.

![De un canal de 10 A de la distribución, la energía va directo al conector de 12 V del radio. Un cable Ethernet va del radio a Systemcore. El radio habla sin cable con la cancha](img/radio-es.png)

Directo quiere decir sin reguladores ni empalmes en medio. ¿Buscas las cámaras? Ahora tienen su página: [Cámaras](../camaras/index.md).

<!-- menu: Cuál es -->

## Cuál radio tienes

Todavía no sabemos qué versión tenemos. Mira el lado donde dice **12V**, sin desconectar nada.

![V1: nada arriba de 12V. V1.5: calcomanía holográfica arriba de 12V. V2: un puerto dice ROBOT](img/radiocual-es.png)

### V1 | No tiene calcomanía

Puede regresar 12 V por el puerto RIO. Cuida dónde conectas a Systemcore.

### V1.5 | Calcomanía holográfica

Está arriba de 12V y cambia de color con la luz. Ya no regresa esos 12 V. Si dudas, trátalo como V1.

### V2 | Un puerto dice ROBOT

Es el más nuevo, y así se llama ahora el puerto RIO.

### Qué más cambia

¿Ya sabes cuál es? [Apúntalo aquí](../robot/index.md#ayudanos-a-confirmarlo). El dibujo del V2 supone el mismo orden de puertos: falta confirmarlo.

<!-- vista: detalle -->

| | V1 | V1.5 | V2 |
|---|---|---|---|
| Voltaje que aguanta | 4.5 a 19 V | 4.5 a 19 V | 4.5 a 60 V |
| Corriente a 12 V | 0.5 A | 0.5 A | El fabricante no la dice |
| Regresa 12 V por el puerto del controlador | Sí | No | El fabricante no lo dice |
| Energía que da por AUX | La misma que recibe, apagada de fábrica | La misma que recibe, apagada de fábrica | PoE activo, si lo alimentas por 12V |
| Interruptores de abajo | Tres | Tres | Uno: qué tipo de PoE recibe ROBOT |
| Velocidad de los puertos | 100 Mbps. DS, 1 Gbps | 100 Mbps. DS, 1 Gbps | 1 Gbps en todos |
| Redes | 2.4 y 6 GHz | 2.4 y 6 GHz | 2.4, 5 y 6 GHz |
| Medidas | 54 × 30 × 115 mm | 54 × 30 × 115 mm | 52 × 32 × 119 mm |

PoE es energía por el mismo cable de red. FIRST avisó que los tres se podrán usar en 2027. El manual del 9 de enero decide.

<!-- menu: Puertos -->

## Qué va en cada puerto

### Con un V1.5 o un V2

![DS: laptop. AUX1: cámara. AUX2: computadora de la segunda cámara. RIO: Systemcore. 12V: canal 20, 21 o 22 del PDH](img/radiopuertos-es.png)

En el V2, RIO se llama ROBOT. AUX1 y DS están en la otra punta del radio. Falta confirmar cuál va a la izquierda.

### Con un V1 y energía en 12V

![DS: laptop. AUX1: cámara. AUX2: Systemcore. RIO queda vacío. Ya no hay puerto para una segunda cámara](img/radiopuertos1-es.png)

**Systemcore va en AUX2 y el puerto RIO queda vacío.** Es lo que pide [WPILib para el roboRIO](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html) en 2026.

<!-- vista: detalle -->

| Puerto | Conecta | Energía |
|---|---|---|
| RIO o ROBOT | Systemcore, menos con un V1 alimentado por 12V | Recibe PoE |
| AUX1 y AUX2 | Cámara o computadora | Puede dar PoE. En V1 y V1.5 viene apagado |
| DS | Tu laptop, para configurarlo | No |
| 12V | Canal 20, 21 o 22 del PDH | Recibe |

### Los interruptores de abajo

![Tres interruptores apagados: 1, PoE de AUX1; 2, PoE de AUX2; 3, red de 2.4 GHz](img/radiodip-es.png)

Los de V1 y V1.5 vienen apagados, bajo una calcomanía. **Déjalos así.** El 1 y el 2 mandan por AUX el mismo voltaje que alimenta al radio. El 3 ya no hace nada desde el firmware 2.0.0.

<!-- menu: Energía -->

## Dale energía directa

![Apaga y desconecta, usa el canal 20, 21 o 22, pon un fusible de 10 A, pela 8 mm, conecta negro en − y rojo en +, y jala](img/radioenergia-es.png)

1. **Apaga el robot y desconecta la batería.** Siempre primero.
2. **Usa el canal 20, 21 o 22 del PDH.** Son de fusible y no se apagan por código. El 23 sí. Sigue los signos + y − impresos junto al canal, no el dibujo.
3. **Pon un fusible de 10 A.** Empújalo hasta el fondo. No debe salir con los dedos.
4. **Pela 8 mm.** Usa cable 18 AWG, rojo y negro, en las dos puntas.
5. **Mete el cable en el radio.** Oprime el botón blanco, mete el cable y suelta. Negro en − y rojo en +.
6. **Jala los dos cables.** En la distribución y en el radio.

### El otro camino: un inyector PoE

![El inyector recibe 12 V del PDH. Su clavija va a Systemcore y su entrada va por Ethernet al puerto RIO: la energía va hacia el radio](img/radiopoe-es.png)

**Solo con un mentor.** El inyector mete la energía por el puerto RIO. Así, un V1 conserva AUX1 y AUX2 para las cámaras.

- **Úsalo solo, o como respaldo del conector 12V.** Si usas los dos, deben salir de la misma fuente y con el mismo voltaje.
- **Revisa hacia dónde va la energía.** Al revés, mete 12 V a Systemcore y puede dañarlo.
- **Usa el cable de Vivid-Hosting.** Su clavija va al controlador. El de REV va [al revés](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html).

### Nunca lo conectes así

![Mal: 18 V por red y 12 V por el conector. Mal: otra cosa en el canal del radio. Mal: canal 23](img/radionunca-es.png)

<!-- vista: no -->

- **El Radio Power Module de REV con el conector 12V.** Uno da 18 V y el otro 12 V: [puede dañar el radio](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio).
- **Otro aparato en el canal del radio.** La regla R617 de 2026 lo pide solo.
- **El canal 23.** El código lo puede apagar en pleno partido.

> En 2026, la regla R616 [ya no permite](https://firstfrc.blob.core.windows.net/frc2026/Manual/TeamUpdates/REBUILT_TeamUpdate-Combined.pdf) alimentar el VH-109 con el Radio Power Module ni con el VRM. REV dice que su módulo solo es legal con el radio anterior, el OM5P. Revisa la regla de 2027 el 9 de enero.

<!-- menu: Luces -->

## Qué dicen sus luces

![Cinco luces, de arriba abajo: PWR, SYS, 2.4G y RIO en verde, y 6G en azul](img/radioluces-es.png)

### SYS te dice qué está haciendo

![SYS apagada: arrancando. 1 parpadeo por segundo: no ve la cancha. 20 por segundo: instala firmware. 50 por segundo: primer arranque. Fija: ya ve la cancha](img/radioritmo-es.png)

En pantalla, los dos rápidos van más lentos que en la vida real, para no lastimar la vista. La barra sí muestra el ritmo verdadero.

> **En el taller, el parpadeo lento es normal.** SYS solo queda fija cuando el radio encuentra la cancha o un segundo radio.

<!-- vista: detalle -->

| Luz | Color | Qué hace | Qué significa |
|---|---|---|---|
| PWR | Verde | Fija | Tiene energía |
| PWR | | Apagada | Sin energía |
| SYS | | Apagada, con PWR fija | Está arrancando |
| SYS | Verde | 1 parpadeo por segundo | No alcanza la dirección `10.22.83.4`, que es la cancha o el segundo radio |
| SYS | Verde | 20 por segundo | Está instalando firmware |
| SYS | Verde | 50 por segundo | Primer arranque después de actualizar |
| SYS | Verde | Fija | Ya alcanza la cancha o el segundo radio |
| 2.4G | Verde | Fija | Red de 2.4 GHz encendida |
| 6G | Azul | Fija | Conectado por 6 GHz |
| SYS, 2.4G y 6G | | Las tres a 20 por segundo | Está como punto de acceso y con batería. Apaga su red hasta que lo corrijas y lo reinicies |
| RIO | Verde | Prendida | Hay cable con el controlador |

El firmware 2.0.1 agregó un ritmo nuevo de SYS al salir del kiosco, y el V2 tiene luces rediseñadas. El fabricante todavía no publica cómo se ven.

<!-- menu: Configurar -->

## Configúralo en el taller

![Laptop al puerto DS, energía de 12 V, abre radio.local, pon Robot Radio Mode y 2283, pon tu clave y toca Configure](img/radiocasa-es.png)

1. **Conecta tu laptop al puerto DS.** Con un cable Ethernet.
2. **Enciende el radio.** Prende el robot: le llega por su canal del PDH, con su fusible de 10 A. Nunca directo a la batería. Espera un minuto.
3. **Abre [radio.local](http://radio.local/).** Apaga antes el Wi-Fi de la laptop.
4. **Escoge Robot Radio Mode.** En Team Number escribe 2283.
5. **Pon tus propias claves.** De 8 a 16 letras o números. No las escribas en el robot ni en esta wiki.
6. **Toca Configure.** SYS debe quedar en parpadeo lento.

La clave de fábrica y cada casilla están en la [guía del fabricante](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home).

**¿No abre?** En Windows usa el [Network Assistant](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home/network-assistant-tool) del fabricante. En otra computadora pon esta dirección a mano: `192.168.69.2`, máscara `255.255.255.0`, y abre `http://192.168.69.1`. Al terminar, regrésala a automático.

### En 2027, activa SystemCore Mode

![Modo apagado: Systemcore recibe otra dirección. Modo encendido: Systemcore recibe 10.22.83.2](img/radiomodo-es.png)

- **Apagado:** el radio espera un roboRIO y no le aparta su dirección a Systemcore. Úsalo así en 2026.
- **Encendido:** Systemcore recibe `10.22.83.2`. Pide firmware 2.0.0 o más nuevo.

Se llama **Enable SystemCore Mode** y está en la misma página. Después, mira la pantalla de Systemcore: junto a **Eth:** debe decir `10.22.83.2`. Todavía no lo probamos en nuestro radio.

### Para practicar sin cable, usa dos

![El radio de práctica va a un adaptador de 12 V y a la laptop. El del robot va a su canal del PDH. Se hablan por 6 GHz, con el mismo número y clave](img/radiopractica-es.png)

- **En el segundo radio** escoge Access Point Mode. Pon el mismo número, el mismo sufijo y la misma clave.
- **Usa un adaptador de pared de 12 V y al menos 1 A, nunca una batería.** Rojo en + y negro en −. Si detecta una batería, apaga su red. Es de uso interior.
- **Ponlo alto y con un disipador.** Se calienta si lleva mucho tiempo encendido.

¿Solo hay uno? Usa el [Wi-Fi de Systemcore](../../systemcore/index.md#puedes-probar-sin-el-radio-del-robot) o un cable.

<!-- menu: Evento -->

## En el evento

![Llega actualizado, prográmalo en el kiosco, no lo cambies después, usa cable en los pits y configúralo otra vez en el taller](img/radioevento-es.png)

1. **Llega actualizado.** En 2026 pedían la versión [2.0.1](https://firstfrc.blob.core.windows.net/frc2026/Manual/TeamUpdates/REBUILT_TeamUpdate11.pdf). Si traes una vieja, el kiosco la actualiza y te tardas más.
2. **Prográmalo en el kiosco.** Es una computadora del evento que le pone tu número y la clave de ese evento. Se hace en cada evento.
3. **No lo cambies después.** Si tocas Configure por tu cuenta, se borra la clave del evento y no entra a la cancha.
4. **En los pits, solo con cable.** En 2026 no se permite Wi-Fi en los pits ni en la estación de manejo.
5. **De regreso, configúralo otra vez.** Se queda con la clave del evento, que tú no conoces. Sigue [Configúralo en el taller](#configuralo-en-el-taller).

### Antes de cada partido

![Luces hacia afuera, fusible y cables firmes, clip del Ethernet sano, y PWR y SYS fijas al entrar](img/radioantes-es.png)

- **Mira** que sus luces se vean desde afuera. Lo piden en la [inspección de 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf).
- **Empuja** el fusible y jala los dos cables.
- **Jala** cada Ethernet. Su clip debe estar entero.
- **Espera** en la cancha a que PWR y SYS queden fijas.

<!-- menu: Firmware -->

## Mira su versión y actualízalo

![Abre /status, descarga Radio Variant, pega el código, toca Upload, no lo apagues 2 a 3 minutos y espera el parpadeo lento](img/radiofirm-es.png)

1. **Mira la versión.** Con la dirección a mano, abre `http://192.168.69.1/status`. Desde la 1.2.3 también sale hasta abajo de su página.
2. **Descarga la nueva.** En [Firmware Releases](https://frc-radio.vivid-hosting.net/overview/firmware-releases) escoge **Radio Variant** y la pestaña de tu versión actual.
3. **Pega el código.** Copia el SHA-256 de la descarga en la casilla Checksum.
4. **Escoge el archivo y toca Upload.**
5. **No lo apagues.** Tarda de 2 a 3 minutos.
6. **Listo.** PWR queda fija y SYS en parpadeo lento.

<!-- vista: peligro -->

> **No cortes la energía mientras se actualiza.** El radio puede quedar inservible. Usa una batería cargada y que nadie toque el interruptor.

### 1.2.5 | Deja de reiniciarse solo

Las anteriores podían dañar su memoria. Si la serie empieza con 2401, es de los primeros: actualízalo ya.

### 2.0.0 | Funciona con Systemcore

Trae SystemCore Mode.

### 2.0.1 | La mínima de 2026

La de 2027 todavía no la anuncian.

<!-- menu: Se reinicia -->

## El radio se reinicia: revisa en este orden

Apaga el robot y desconecta la batería antes de tocar los cables.

![Jala los cables, empuja el fusible, quita lo que esté en medio, cambia el Ethernet, actualiza, muévelo y sacude el robot](img/radioreinicia-es.png)

1. **Jala los dos cables de energía.** Es lo más fácil de revisar.
2. **Empuja el fusible.** Uno a medio entrar corta y conecta con los golpes.
3. **Quita lo que esté en medio.** Cada empalme o módulo es otro lugar que puede fallar.
4. **Cambia el Ethernet.** Si el clip está roto, se sale solo.
5. **Actualiza su firmware.** Las versiones anteriores a 1.2.5 podían quedarse reiniciando. Con Systemcore conviene la [2.0.0 o más nueva](https://docs.wpilib.org/en/latest/docs/yearly-overview/known-issues.html), que arregla la dirección que le da.
6. **Muévelo.** Alto, lejos de motores y sin caja, para que no se caliente.
7. **Sacude el robot.** Conectado con cable y deshabilitado, mueve los cables y mira que las luces no cambien.

<!-- menu: No conecta -->

## No conecta: contesta una pregunta a la vez

| Qué ves | Empieza en |
|---|---|
| No prende ninguna luz | A1 |
| Se reinicia una y otra vez | B1 |
| No abre su página en la laptop | C1 |
| El radio prende, pero no encuentro el robot | D1 |
| No conecta con la cancha o con el otro radio | E1 |

<!-- vista: diagnostico -->

| Paso | Pregunta | Sí | No |
|---|---|---|---|
| A1 | Mira la luz de su canal en la distribución. ¿Está roja? | No le llega corriente. Sin batería, mete el fusible hasta el fondo. Si está quemado, pon otro de 10 A, nunca uno más grande. Si se vuelve a quemar, busca un corto. | → A2 |
| A2 | Sin batería, jala los dos cables en la distribución y en el radio. ¿Alguno se movió? | Ese era. Pela 8 mm otra vez, mételo hasta el fondo y jálalo. | → A3 |
| A3 | ¿El rojo va en + y el negro en −, en los dos lados? | Mide la [continuidad](../resistencia/index.md) de cada cable, sin batería. Si los dos pitan, prueba con otro radio. | Corrígelo sin batería y prueba otra vez. |
| B1 | ¿Se apaga también Systemcore? | No es el radio. Sigue [Diagnóstico](../diagnostico/index.md) y escoge “Se apaga y vuelve a prender”. | → B2 |
| B2 | ¿Pasa cuando el robot se mueve o recibe un golpe? | Es un cable o el fusible. Haz los pasos 1 a 4 de [El radio se reinicia](#el-radio-se-reinicia-revisa-en-este-orden). | → B3 |
| B3 | ¿Alcanzas a abrir su página antes de que se reinicie? | Mira su versión. Si es anterior a 1.2.5, actualízalo. Si no, revisa que no esté caliente ni encerrado. | Puede tener la memoria dañada, y eso lo arregla el [soporte](https://frc-radio.vivid-hosting.net/overview/support) a distancia. |
| C1 | ¿Tu laptop está conectada al puerto DS y PWR está prendida? | → C2 | Conéctala a DS y dale energía al radio. |
| C2 | Espera un minuto y apaga el Wi-Fi de la laptop. ¿Abre radio.local? | Ya entraste. | → C3 |
| C3 | Pon la dirección a mano, como dice [Configúralo en el taller](#configuralo-en-el-taller). ¿Abre 192.168.69.1? | Ya entraste. Al terminar, regresa la laptop a automático. | Cambia el cable Ethernet. Luego apaga un momento el firewall de Windows, prueba y vuélvelo a prender. |
| D1 | Conecta la laptop con USB-C al puerto LINK de Systemcore. ¿Conecta así? | → D2 | El radio no es la falla. Sigue la lista de [Systemcore: no conecta](../../systemcore/index.md#no-conecta-sigue-esta-lista). |
| D2 | En la pantalla de Systemcore, ¿hay una dirección después de Eth:? | → D3 | Es el cable de red. Cámbialo y revisa el puerto: AUX2 en un V1 alimentado por 12V, RIO o ROBOT en los demás. |
| D3 | ¿Esa dirección es 10.22.83.2? | La red está bien. Revisa que la Driver Station tenga el número 2283. | Espera un minuto a que el radio arranque. Si no cambia, actualízalo a 2.0.0 o más nuevo y activa SystemCore Mode. |
| E1 | ¿La luz SYS está fija? | El radio ya encontró la cancha o el otro radio. Empieza de nuevo y escoge “El radio prende, pero no encuentro el robot”. | → E2 |
| E2 | ¿Estás en un evento? | Pregunta en la cancha si tu radio aparece como programado para este evento. Si no, llévalo al kiosco. No lo configures tú. | → E3 |
| E3 | ¿Hay un segundo radio encendido, en Access Point Mode? | → E4 | Entonces es normal: no tiene con quién hablar. Usa cable o el Wi-Fi de Systemcore. |
| E4 | ¿Los dos tienen el mismo número, sufijo y clave de 6 GHz? | Si en el segundo radio parpadean juntas SYS, 2.4G y 6G, está con batería: conéctalo al contacto y reinícialo. Si no, súbelo y acércalo. | Pon lo mismo en los dos y toca Configure. |

> Los pasos salen de las guías de Vivid-Hosting y WPILib. Todavía no los probamos en nuestro radio.

<!-- menu: Switch -->

## Switch de red: solo si faltan puertos

El fabricante [recomienda evitarlo](https://frc-radio.vivid-hosting.net/overview/support/frequently-asked-questions): es otra cosa que puede fallar. Con un V1.5 o V2 alcanzan los puertos para Systemcore y dos cámaras.

### Si lo necesitas, conéctalo así

![Systemcore va directo al puerto RIO. El switch va en AUX1 y tiene su propio canal en el PDH. Las cámaras van al switch](img/radioswitch-es.png)

- **Systemcore va directo al radio,** nunca por el switch.
- **El switch va en AUX1,** con el PoE apagado.
- **Tiene su propio canal en el PDH.** Revisa en su etiqueta que acepte 12 V y qué breaker pide.

Con un V1 alimentado por 12V cambia una cosa: Systemcore va en AUX2.

### Así no

![Mal: el switch está en el puerto RIO y puede recibir energía de regreso](img/radioswitchmal-es.png)

**No conectes un switch al puerto RIO.** Puede recibir energía de regreso y dañarse. El fabricante solo lo permite con un inyector en medio.

Falta confirmar el modelo del switch de Hurakán y qué trae conectado.

<!-- menu: Sí y no -->

## Para que aguante

![Bien: Ethernet sujeto en las dos puntas, un radio de repuesto, 30 cm libres al frente y contra un tubo de metal](img/radiosi-es.png)

<!-- vista: si -->

- Sujeta cada Ethernet cerca de las dos puntas.
- Lleva un radio configurado de repuesto, si tienes otro.
- Ponlo alto, con las luces hacia afuera y 30 cm libres alrededor. Atrás sí puede haber algo.
- Pégalo a un tubo o placa de metal, que le quita calor. Las ranuras de los lados son para los cinchos.

![Mal: encerrado en una caja, con las luces hacia el piso o pegado a un motor](img/radiono-es.png)

<!-- vista: no -->

- No lo encierres en una caja ni en una pieza impresa. Se calienta y responde lento.
- No lo pongas con las luces hacia el piso. Hacia ahí manda su señal.
- No lo pongas junto a un motor.

<!-- menu: Sigue -->

## Para seguir

- [Cámaras](../camaras/index.md): cuánto pide cada una y cómo conectarla.
- [Systemcore](../../systemcore/index.md#como-configurar-el-radio): qué dirección tiene cada cosa.
- [Diagnóstico](../diagnostico/index.md): si la Driver Station no conecta.
- [Guía rápida del radio](https://frc-radio.vivid-hosting.net/overview/quick-start-guide): del fabricante. En inglés.
- [Cableado del radio](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): del fabricante. En inglés.
- [Puertos del radio](https://frc-radio.vivid-hosting.net/tech-specs/ports): del fabricante. En inglés.
- [Luces del radio](https://frc-radio.vivid-hosting.net/overview/led-status-indications): del fabricante. En inglés.
- [Dónde montarlo](https://frc-radio.vivid-hosting.net/overview/mounting-your-radio): con fotos, del fabricante. En inglés.
- [Cambios de cada firmware](https://frc-radio.vivid-hosting.net/advanced-topics/firmware-changelog): del fabricante. En inglés.
- [Practicar en casa](https://frc-radio.vivid-hosting.net/overview/practicing-at-home): del fabricante. En inglés.
- [Pasar un V1 a V1.5](https://frc-radio.vivid-hosting.net/advanced-topics/v1.5-upgrade-instructions): no es obligatorio y hay que soldar. En inglés.
- [Reinicios del radio](https://frc-radio.vivid-hosting.net/overview/support/known-issues/1-flash-memory-corruption-causes-bootloop): la falla que arregla el firmware 1.2.5. En inglés.
- [Anuncio del V1.5](https://www.chiefdelphi.com/t/vivid-hosting-2026-product-updates-releases/507400): qué cambió, de Vivid-Hosting. En inglés.
- [Anuncio del V2](https://www.chiefdelphi.com/t/vivid-hosting-robot-radio-v2/517417): qué trae, de Vivid-Hosting. En inglés.
- [Cómo cablear un robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): el radio paso a paso, de WPILib. En inglés.
- [Programar el radio](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/radio-programming.html): de WPILib, para 2027. En inglés.
- [Radio Power Module](https://docs.revrobotics.com/ion-control/rpm/gs): con qué radio es legal, de REV. En inglés.

> Revisado el 31 de diciembre de 2026. Las reglas son de 2026.
