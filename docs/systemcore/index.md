# Guía rápida para configurar Systemcore

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/systemcore/)

Aliméntalo con voltaje de batería, conecta una laptop a LINK o únete a su propio Wi-Fi, abre **robot.local**, actualiza y pon el número de tu equipo. No necesitas el radio del robot hasta que estés en una cancha.

![Frente de Systemcore con cada puerto marcado en su posición real](img/dev-es.png)

<!-- menu: Lo básico -->

## Seis cosas que debes saber antes de tocar un cable

![Batería a PDH a Systemcore, 7 a 26 V, sin VRM y 40 W máximo; 120 ohms ya vienen adentro y tú pones los del otro extremo; Smart I/O da 3.3 V y no 5 V, con 1 A en total; el USB-C de LINK es solo datos; oro con oro y no estaño con oro; imagen, WPILib y Driver Station en 2027.1, no la Driver Station vieja de NI](img/scseis-es.png)

### 7–26 V | Directo del circuito de la batería

No le pongas un regulador ni un VRM antes. Algunos no dan suficiente potencia a plena carga. Consume hasta 40 W.

### 120 Ω | Ya viene dentro de cada puerto CAN

No se puede desactivar, así que Systemcore siempre es un extremo del bus. Tú agregas la resistencia terminal en el otro extremo.

### 3.3 V | No 5 V

Smart I/O e I2C entregan 3.3 V y comparten cerca de 1 A en total. Las entradas analógicas solo leen de 0 a 3.3 V.

### Solo datos | El puerto USB-C LINK

Una laptop en LINK no alimenta a Systemcore. Siempre necesitas una batería o fuente en PWR/BRIDGE.

### Oro | Los contactos deben coincidir

Todos los puertos usan contactos de oro. Una terminal de estaño en un conector de oro puede corroerse, así que compra o poncha terminales de oro.

### 2027.1 | Tres versiones, una familia

La imagen del sistema, WPILib y la FIRST Driver Station deben ser todas 2027.1. La antigua Driver Station de NI no funciona.

<!-- menu: Primer arranque -->

## Primer arranque, de la caja a habilitado

Instala el software mientras todavía tienes internet. Al unirte al Wi-Fi de Systemcore, tu laptop se queda sin conexión.

<!-- vista: arranque -->

1. **Instala el software.** [WPILib 2027.1](https://github.com/wpilibsuite/allwpilib/releases), la [FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/releases), las herramientas de tus proveedores y [Limelight Hardware Manager](https://docs.limelightvision.io/docs/resources/downloads) para recuperación.
2. **Enciéndelo.** De la batería, por la distribución de energía, a PWR/BRIDGE. Espera a que PWR quede en verde fijo.
3. **Conecta una laptop.** Usa un cable USB-C de datos en LINK, o únete al Wi-Fi **SYSTEMCORE-…** con la contraseña que aparece en su pantalla.
4. **Abre el panel web.** Entra a [`http://robot.local`](http://robot.local). La barra superior muestra voltaje y temperatura.
5. **Actualiza el sistema.** En Configure & Update, elige el [archivo .llupdate](https://github.com/LimelightVision/systemcore-os-public/releases/latest) y haz clic en Flash Update. Conserva toda la configuración. Tarda unos minutos y luego reinicia.
6. **Pon número de equipo y Wi‑Fi.** En la misma página, haz clic en Change Team Number. Luego pon tu propio nombre y contraseña de Wi-Fi, y el código de tu país.
7. **Configura la Driver Station.** Pon el mismo número de equipo en su [pestaña Settings](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-introduction.html). Robot Ping y Connection deben encenderse. Sin radio, Radio Ping queda apagado.
8. **Sube el código y habilita.** Crea un proyecto 2027 con tu número de equipo y súbelo. Ruedas sin tocar el piso. MODE pasa de amarillo fijo a parpadeante al habilitar.

![Puertos con etiquetas impresas: archivo beta, para unidades beta y de producción. Puertos sin etiquetas: archivo alpha](img/scimagen-es.png)

> **¿Qué imagen descargo?** Si los puertos tienen etiquetas impresas, usa el archivo **[beta](https://github.com/LimelightVision/systemcore-os-public/releases)**, también en las unidades de producción del kit. Si no tienen etiquetas, es una unidad alpha y necesita el archivo **[alpha](https://github.com/LimelightVision/systemcore-os-public/releases)**.

<!-- menu: Cableado -->

## Todo el robot en una página

Sigue la energía desde la batería hasta Systemcore y el radio. Se muestran dos buses CAN, y tienes cinco.

![Diagrama de cableado: la batería pasa por el interruptor principal a la distribución, que alimenta Systemcore y el radio; CAN va de Systemcore por los controladores hasta una resistencia terminal; Ethernet va de Systemcore al puerto RIO del radio, o a AUX2 si es un V1](img/wire-es.png)

No se muestra la energía de los motores ni de sus controladores para que sea más claro. La división de buses es un ejemplo. Elige la tuya por subsistema.

![Rojo a + y negro a − en PWR/BRIDGE con cable 18 AWG, y PWR apagado si van al revés; radio con PoE de 12 V y conector de 12 V de la misma fuente sí, PoE de 18 V con el conector de 12 V nunca; luz de señal al puerto RSL de 10 V; Smart I/O no alimenta un servo, un hub con energía sí](img/sccablea-es.png)

### Energía de Systemcore

Cable 18 AWG a PWR/BRIDGE, rojo a + y negro a −. La entrada está protegida contra polaridad inversa, y PWR queda apagado si los inviertes.

### Energía del radio

En un [VH-109](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio), usa 12 V en su conector, PoE pasivo en el puerto RIO, o ambos con la misma fuente y voltaje. Un [REV Radio Power Module](https://www.revrobotics.com/rev-11-1856/) entrega 18 V, así que **nunca lo combines con la entrada de 12 V**. En 2026, REV dice que solo es legal con el radio anterior, el OM5P. Con un VH-109 V1 hay un cuidado más: está en [Radio](../electronica/radio/index.md).

### Luz de señal del robot

Tiene su propio puerto RSL: 10 V, cerca de 100 mA. Un corto apaga la salida y vuelve a intentar en menos de un segundo.

### Servos

Smart I/O no puede alimentarlos. Usa un hub o inyector con alimentación, como el [REV Servo Hub](https://www.revrobotics.com/rev-11-1855/) o el [Servo Power Module](https://www.revrobotics.com/rev-11-1144/).

<!-- menu: Pines -->

## Qué va en cada conector

Extremos de los cables, con los hilos hacia arriba. Revisa las letras impresas junto a cada puerto antes de conectar. Los números de parte están en las [especificaciones de cables](https://downloads.limelightvision.io/documents/systemcore_motioncore_cable_specifications.pdf).

![Qué va en cada conector](img/plugs-es.png)

<!-- vista: plugs -->

- **PWR/BRIDGE:** Pines 1 a 4: CAN L, CAN H, +, −, en dos filas, como los ves en el puerto. Micro-Fit+. Energía 18 AWG, CAN 20 AWG.
- **Bus CAN:** Pines 1 a 2: alto, bajo. Molex SL, par trenzado 22 AWG.
- **Smart I/O:** Pines 1 a 3: −, 3.3 V, señal. Molex SL, 22 AWG. PWM, digital, analógico, LED, encoder.
- **I2C:** Pines 1 a 4: −, 3.3 V, SDA, SCL. Molex SL, 22 AWG. Orden Qwiic.
- **RSL:** Pines 1 a 2: −, 10 V. Molex SL, 22 AWG.

![El cable de roboRIO va en orden −, 3.3 V, SCL, SDA. Systemcore usa −, 3.3 V, SDA, SCL: intercambia los dos últimos](img/sci2c-es.png)

> **¿Vas a reusar cables I2C de roboRIO?** SDA y SCL están invertidos. Systemcore usa el orden de pines Qwiic, así que primero intercambia esos dos cables.

<!-- menu: CAN -->

## CAN: una línea, dos extremos, 60 ohms

![Correcto: Systemcore, tres dispositivos en línea y una resistencia terminal de 120 ohms al final. Incorrecto: dispositivos en estrella, con un ID repetido y sin resistencia terminal](img/sccadena-es.png)

**Correcto.** Una sola cadena con una resistencia terminal de 120 Ω después del último dispositivo. **Incorrecto.** Una estrella con ramas largas y sin resistencia terminal. Puede funcionar en la mesa y luego fallar en un partido.

![El multímetro marca 60 con las dos resistencias, 120 si falta una o hay un cable roto, y 40 si sobra una; con el cable del brazo cortado en S2, la tracción en S1 sigue; los pines CAN de PWR/BRIDGE y S0 son un solo bus; Kraken y SPARK comparten un puerto clásico, pero un dispositivo clásico en un puerto FD causa errores](img/sccanes-es.png)

### 60 Ω | Mídelo con multímetro

Sin energía, mide entre amarillo y verde. Cerca de 60 es correcto, 120 indica que falta un extremo o hay un cable roto, y 40 que sobra una resistencia terminal.

### Divide por subsistema

La [guía de CAN](../can/index.md) explica cómo cablear y encontrar fallas. S0 a S4 son buses separados, así que un cable cortado en el brazo no deja sin control a la tracción. En el código, cada dispositivo CAN ahora necesita su puerto además de su ID.

### S0 es compartido

Los pines CAN de PWR/BRIDGE son el mismo bus que S0. No los cuentes como dos buses.

### Separa FD y CAN clásico

Los cinco puertos arrancan en CAN clásico, así que Kraken y SPARK pueden compartir uno. Si activas CAN FD en un puerto, deja ahí solo dispositivos que lo soporten: uno que solo usa CAN clásico causa errores. Al 30 de diciembre de 2026, el CAN FD de CTRE en Systemcore es [experimental y solo funciona en S2](https://api.ctr-electronics.com/changelog).

<!-- menu: Conexión -->

## Puedes probar sin el radio del robot

Cualquiera de las tres primeras conexiones basta para abrir el panel web, subir código y manejar desde la Driver Station.

<!-- vista: conexiones -->

- **USB-C a LINK:** Lo mejor para la primera configuración. `172.26.0.1` en Windows, `172.27.0.1` en Mac o Linux. Tu laptop puede seguir en el Wi-Fi del taller para tener internet.
- **Wi-Fi de Systemcore:** Sin cable y sin radio. `172.30.0.1`. Tu laptop pierde internet a menos que tenga otra conexión.
- **Ethernet directo:** El cable más rápido, sin radio. La dirección se asigna sola y empieza con 169.254, así que usa `robot.local`.
- **Radio del robot:** Canchas y práctica a distancia completa. `10.TE.AM.2`, asignada por el radio. Para practicar, el fabricante del radio recomienda [un segundo VH-109 como punto de acceso](https://frc-radio.vivid-hosting.net/access-points/setting-vh-109-to-access-point-mode).

![USB-C o Ethernet para subir código y Wi-Fi para manejar cerca; Systemcore solo tiene su propia red y no se une a la del taller; robot sobre bloques y una mano en la barra espaciadora; Systemcore al puerto RIO, o a AUX2 con PoE apagado en un V1 con 12 V, y Enable SystemCore Mode encendido](img/scsinradio-es.png)

### ¿Cuál uso en el taller?

USB-C o Ethernet para subir código muchas veces, y Wi-Fi para manejar sin cable a corta distancia. El Wi-Fi también tarda un poco más en aparecer al encender.

### Límites del Wi-Fi

Solo emite su propia red y no puede unirse a la de tu taller. La banda de 5 GHz es para uso en interiores. [Usuarios de Chief Delphi](https://www.chiefdelphi.com/t/systemcore-motioncore-rollout-questions-frc-ftc/508694) dicen que está ajustado para canchas de FTC, no de FRC.

### Sin cable, el robot se puede ir

Sube el robot a bloques la primera vez que lo habilites. Que alguien tenga la mano en la barra espaciadora, que es el paro de emergencia, y espera menos alcance que con un radio.

### Cómo configurar el radio

Conecta Systemcore al puerto marcado RIO. Si tu VH-109 es V1 y usa el conector de 12 V, conéctalo a AUX2 con su PoE apagado. En la [página de configuración del VH-109](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home), activa **Enable SystemCore Mode** para que `robot.local` tenga la dirección correcta.

### Las direcciones de tu robot

<!-- vista: calculadora -->

| Dispositivo | Equipo 2283 |
|---|---|
| Radio | `10.22.83.1` |
| Systemcore | `10.22.83.2` |
| Otros dispositivos, fijas | `10.22.83.6 a .19` |

<!-- menu: Apps -->

## Usa tus herramientas desde el robot

Systemcore puede alojar apps. Abre **robot.local**, haz clic en un ícono y la app se abre en tu navegador, sin instalar nada en la laptop.

![Elastic, AdvantageScope Lite y REV Hardware Client 2 están en Systemcore y se abren en el navegador de cualquier laptop o tableta](img/appmap-es.png)

Systemcore aloja las apps y tu navegador las abre. REV Hardware Client 2 llega a los dispositivos por los buses CAN del robot.

![Elastic se abre desde Home; AdvantageScope Lite muestra gráficas, cancha y registros; REV Hardware Client 2 se instala desde Local Devices con Install; Add Package instala un .ipk y detiene tu código](img/scapp4-es.png)

### [Elastic](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/Elastic.md)

Dashboard para el driver, casi igual al de escritorio. Busca su ícono en la página Home.

### [AdvantageScope Lite](https://docs.advantagescope.org/more-features/advantagescope-lite)

Gráficas en vivo, vistas de la cancha y registros. Viene con las imágenes recientes del sistema. Los modelos de cancha y robot se suben aparte.

### [REV Hardware Client 2](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md)

Esta la instalas tú. En el cliente de escritorio, abre Local Devices y haz clic en Install junto a tu Systemcore.

### Cualquier otra

Haz clic en Add Package en la página Home y elige el archivo **.ipk** del proveedor. Esto detiene el código del robot mientras se instala, así que hazlo en los pits.

### Por qué vale la pena

![Cualquier laptop o tableta abre las apps; SPARK actualizados por CAN sin USB; gráficas sin internet](img/scporque-es.png)

<!-- vista: si -->

- Cualquier laptop, tableta o Chromebook puede ayudar en los pits.
- Actualiza y prueba dispositivos REV por CAN, sin conectar USB a cada uno.
- Revisa datos en vivo y registros sin internet y sin radio.

### Cuándo usar la versión de escritorio

![Dashboard en la laptop de la Driver Station; AdvantageScope de escritorio con más pestañas que Lite](img/scescritorio-es.png)

- En partidos. Abre tu dashboard en la laptop de la Driver Station, para que no tenga que cargarse desde el robot.
- Para analizar registros a fondo. AdvantageScope Lite no incluye algunas pestañas ni formatos.

<!-- menu: Luces -->

## Primero mira las luces

<!-- vista: leds -->

| Luz | Significado |
|---|---|
| **PWR: verde fijo** | Energía correcta |
| **PWR: apagado** | Sin energía, o + y − invertidos |
| **MODE: amarillo fijo** | Encendido y deshabilitado |
| **MODE: amarillo parpadeante** | Habilitado. Aléjate |
| **MODE: apagado** | Sin energía, o falla interna |
| **STATUS: apagado** | Sin fallas |
| **STATUS: rojo fijo** | Falla de hardware sin resolver |
| **STATUS: rojo con parpadeo rápido** | Falla de CAN, o brownout si es muy rápido. La pantalla dice cuál |
| **STATUS: parpadeos rojos y pausa** | Falla de la pantalla |

### Brownout: qué pasa cuando baja el voltaje

<!-- vista: voltaje -->

| Voltaje | Estado |
|---|---|
| < 4.5 V | Puede apagarse |
| 4.5–6.75 V | Salidas apagadas |
| 6.75–7.5 V | Las salidas siguen apagadas hasta subir de 7.5 V después de un brownout |
| > 7.5 V | Normal |

![El voltaje baja de 6.75 V y las salidas se apagan: motores y neumática se detienen hasta que sube de 7.5 V](img/scbrown-es.png)

Debajo de 6.75 V, Systemcore deshabilita motores y neumática para protegerse. Regresan al subir de 7.5 V. Ambos límites se pueden [cambiar en el código](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html).

¿Pasa seguido? Revisa la batería y las conexiones principales, y luego limita la corriente de tus motores.

### En la pantalla

![Pantalla de Systemcore: voltaje, número de equipo, dirección por Wi-Fi, dirección por Ethernet y fallas de CAN; después de P: la contraseña generada](img/scpantalla-es.png)

La pantalla muestra voltaje, número de equipo, la dirección de cada red y fallas de CAN y de I/O. Hasta que pongas una contraseña de Wi-Fi, muestra la generada después de **P:**.

<!-- menu: Solución de fallas -->

## ¿No conecta? Sigue esta lista

Empieza arriba y ve al número que te toque.

![Diagrama: si PWR no está en verde fijo, paso 1; si no arranca, paso 7; si no abre robot.local, paso 2, y de ahí 3 o 4; si no conecta la Driver Station, paso 5; si no corre tu código, paso 6; si sigue sin funcionar, paso 8](img/scflujo-es.png)

![Ocho fallas: PWR apagado aunque haya USB-C; las tres direcciones que puedes escribir; apagar VPN, proxy y otro Wi-Fi; adaptador en automático y la dirección después de Eth; mismo número de equipo, 2027.1 y firewall; Robot Program Log en System; recuperación con CONF en seis pasos; Support Bundle a Limelight Tools](img/scfalla-es.png)

1. **La luz PWR está apagada.** No hay energía o los cables están invertidos. USB-C por sí solo no la enciende.
2. **robot.local no carga.** Escribe la dirección de tu conexión: `172.26.0.1` USB en Windows, `172.27.0.1` USB en Mac o Linux, `172.30.0.1` Wi-Fi.
3. **La dirección funciona, el nombre no.** Otra red está respondiendo a los nombres .local. [Apaga otros adaptadores](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html), VPN y proxies.
4. **No funciona ninguno.** Pon el adaptador de la laptop en automático (DHCP). En Ethernet, la pantalla debe mostrar una dirección después de **Eth:**, no puntos.
5. **El panel web carga, la Driver Station no conecta.** Usa el mismo número de equipo en ambos lados, revisa que todas las versiones sean 2027.1 y luego revisa el [firewall de Windows](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/windows-firewall-configuration.html).
6. **Conectado, "No Robot Code".** Abre System y luego Robot Program Log en el panel web. Ahí se ve por qué no arrancó el código.
7. **No arranca o falló una actualización.** **Recuperación:** quita la energía, conecta LINK a una laptop con [Limelight Hardware Manager](https://docs.limelightvision.io/docs/resources/downloads), mantén presionado CONF, aplica energía, suelta y graba la imagen .zip completa. Las unidades alpha entran en este modo si conectas USB-C antes de la energía.
8. **Sigue sin funcionar.** Genera un Support Bundle desde el panel web y súbelo a [Limelight Tools](https://tools.limelightvision.io). Incluye el programa de tu robot, a menos que marques la casilla para dejarlo fuera.

<!-- menu: Buenas prácticas -->

## Buenas prácticas

### Sí

![Contraseña propia y sin escribirla; pares CAN trenzados y marcados; 13 mm de cable libre; jala y sujeta; tornillos M4, M3 o #8 con LINK a la mano; todo actualizado junto; versiones congeladas en una USB](img/scsi-es.png)

<!-- vista: si -->

- Pon tu propia contraseña de Wi-Fi desde el primer día, y no la escribas en el robot ni en tu código.
- Trenza los pares CAN, amarillo para alto y verde para bajo, y marca cada bus con su propio color.
- Deja unos 13 mm de cable libre detrás de cada conector para que las terminales no carguen la tensión.
- Jala cada conector para probarlo y sujeta los cables cerca del puerto.
- Móntalo con tornillos M4, M3 o #8 donde puedas ver la pantalla y alcanzar LINK.
- Actualiza las librerías de proveedores y el firmware de los dispositivos junto con el sistema.
- Congela las versiones antes de un evento, y lleva la imagen y los instaladores en una memoria USB.

### No

![Sin relevadores, SPI ni 5 V; una sola entrada en alpha; pull-down no es pull-up; Systemcore no va en medio; Edit I/O Types no se usa manejando; no cortes la energía al actualizar](img/scno-es.png)

<!-- vista: no -->

- No uses relevadores, sensores SPI ni sensores analógicos de 5 V. [No son compatibles](https://docs.wpilib.org/en/latest/docs/yearly-overview/removed-features.html).
- No uses las dos entradas de energía en una unidad alpha.
- No supongas que el cableado viejo de los limit switches sirve en unidades alpha. Usan pull-down, mientras que las de producción usan pull-up como el roboRIO.
- No pongas Systemcore en medio de un bus CAN.
- No uses Edit I/O Types mientras manejas. Pausa el código del robot.
- No cortes la energía durante una actualización.

### Antes de cada partido

![Batería cargada, PWR verde y STATUS apagado; Ethernet en ambos extremos; dirección 10.22.83.2; CAN e I/O sin fallas; USB-C desconectado](img/scantes-es.png)

<!-- vista: si -->

- Batería cargada, PWR en verde, STATUS apagado
- Ethernet bien conectado en ambos extremos
- La pantalla muestra tu dirección 10.TE.AM.2
- Sin fallas de CAN ni de I/O en pantalla
- Cable USB-C de la laptop desconectado

<!-- menu: Enlaces -->

## Descargas y enlaces

### Descargas

- [WPILib](https://github.com/wpilibsuite/allwpilib/releases): Elige el instalador 2027.1 más nuevo
- [FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/releases): Reemplaza la Driver Station de NI
- [Systemcore OS, última imagen beta](https://github.com/LimelightVision/systemcore-os-public/releases/latest): Para unidades con etiquetas y de producción
- [Todas las imágenes de Systemcore OS](https://github.com/LimelightVision/systemcore-os-public/releases): Aquí están las imágenes alpha
- [Limelight Hardware Manager y CAD](https://docs.limelightvision.io/docs/resources/downloads): Para grabar en modo de recuperación
- [REV Hardware Client 2](https://rhc2.revrobotics.com/download/download.html): También funciona en Systemcore
- [REVLib y firmware de SPARK](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md): Versiones 2027 y notas
- [CTRE Phoenix 6](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/CTR-Phoenix.md): Versiones 2027 y paquete para CANivore

### Configuración

- [Hoja de datos de Systemcore](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): Pines, límites, códigos de luces
- [Guía de instalación de WPILib](https://docs.wpilib.org/en/latest/docs/zero-to-motion/index.html): De la instalación al primer código
- [Actualizar el sistema](https://docs.wpilib.org/en/latest/docs/zero-to-motion/imaging-your-systemcore.html): Con capturas de pantalla
- [Panel web](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-web-dashboard.html): Qué hace cada página
- [Guía de la Driver Station](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-introduction.html): Pestañas, teclas, ajustes
- [Consejos para la laptop de manejo](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-best-practices.html): Hardware y ajustes de Windows
- [Novedades de 2027](https://docs.wpilib.org/en/latest/docs/yearly-overview/yearly-changelog.html): Qué cambió desde el roboRIO

### Cableado y conexión

- [Especificaciones de cables](https://downloads.limelightvision.io/documents/systemcore_motioncore_cable_specifications.pdf): Conectores, terminales, herramientas
- [Portal FIRST de Molex](https://www.molex.com/en-us/experience/first-robotics): Partes oficiales de conectores
- [Dispositivos CAN](https://docs.wpilib.org/en/latest/docs/software/can-devices/using-can-devices.html): Resumen de WPILib
- [Cableado del radio](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): Energía y puertos del VH-109
- [Programación del radio](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home): Incluye SystemCore Mode
- [Practicar en casa](https://frc-radio.vivid-hosting.net/overview/practicing-at-home): Opciones de punto de acceso
- [Direcciones IP](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/ip-configurations.html): Cancha, pits y casa
- [Fallas de red](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): Paso a paso

### Hardware y ayuda

- [Systemcore en AndyMark](https://andymark.com/products/limelight-systemcore): Página del producto
- [REV Power Distribution Hub](https://www.revrobotics.com/rev-11-1850/): [Documentación del PDH](https://docs.revrobotics.com/ion-control/pdh/overview)
- [REV Radio Power Module](https://www.revrobotics.com/rev-11-1856/): PoE de 18 V. En 2026, REV lo indica solo para el OM5P
- [REV Servo Hub](https://www.revrobotics.com/rev-11-1855/): Control de servos con alimentación
- [Robot Radio V2](https://wcproducts.com/products/frc-radio-v2): Página del producto
- [Notas de prueba de Systemcore](https://github.com/wpilibsuite/SystemcoreTesting): Versiones compatibles, fallas conocidas
- [Limelight Tools](https://tools.limelightvision.io): Análisis de registros y support bundles
- [Materiales de temporada de FIRST](https://www.firstinspires.org/resources/library/frc/season-materials): Manual 2027, desde el 9 de enero

<!-- menu: Reglas -->
<!-- vista: aviso -->

## Revisa esto después del kickoff del 9 de enero de 2027

El [manual del juego 2027](https://www.firstinspires.org/resources/library/frc/season-materials) aún no sale. Si dice otra cosa, sigue el manual. Al 29 de diciembre de 2026 falta saber:

![Tres dudas: breaker y canal en el PDH, Wi-Fi en eventos y cableado del radio](img/scfalta-es.png)

- El valor del breaker y el canal para Systemcore.
- Si su Wi-Fi debe estar apagado en los eventos.
- Las reglas finales de cableado del radio.

FIRST ya adelantó:

![18 motores máximo, sin relevadores, CANivore en 2027 y laptop con Windows](img/scyasabe-es.png)

- Un [límite de 18 motores](https://www.chiefdelphi.com/t/frc-blog-2027-event-robot-rule-preview-part-1/523740).
- [Los relevadores salen de la lista de partes legales](https://www.chiefdelphi.com/t/frc-blog-2027-event-robot-rules-preview-part-2/525524).
- CANivore sigue siendo legal como bus extra solo en 2027.
- En los eventos, la laptop de la Driver Station debe usar Windows.
