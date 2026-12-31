# Componentes: qué es cada pieza y cómo se conecta

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/componentes/)

Las piezas que usamos en el tablero y en los mecanismos. Toca un dibujo para ir a su sección.

![Ocho piezas: PDH, breakers y fusibles, CANcoder, Pigeon 2.0, Through Bore, Wago 221, LEDs y switch de red](img/indicepiezas-es.png)

> Apaga el robot y desconecta la batería antes de conectar o quitar cualquier pieza de esta página.

<!-- menu: PDH -->

## PDH: reparte la corriente

El Power Distribution Hub de REV recibe la batería y la reparte. Cada motor y cada aparato sale de un canal, con su propia protección.

![PDH con números: canales 0 a 19 a los lados, 20 a 22 y 23 abajo a la izquierda, pantalla, CAN, terminador, luz STATUS y entrada de la batería](img/pdhpartes-es.png)

Con la pantalla abajo, el negro va arriba en el lado izquierdo y el rojo va arriba en el lado derecho. Guíate por el color pintado junto a cada palanca.

### Qué va en los canales de abajo

![Canal 20: roboRIO, fusible de 10 A. Canal 21: radio, 10 A. Canal 22: neumática, 20 A. Canal 23: LEDs, hasta 15 A](img/pdhbajos-es.png)

- **20, 21 y 22:** siempre tienen corriente. Uno es solo para el controlador y otro solo para el radio. El orden es un ejemplo, porque los tres son iguales.
- **Neumática:** solo si el robot la usa. Es el único fusible de 20 A permitido aquí.
- **23:** el código lo puede apagar. Sirve para LEDs.
- **0 a 19:** los motores, cada uno con su breaker. Todavía no apuntamos [qué canal usa cada motor de Hurakán](../robot/index.md#ayudanos-a-confirmarlo).

### Qué dice la luz de cada canal

![Apagada: hay corriente. Roja fija: no hay corriente. Roja que parpadea: falló antes](img/luzcanal-es.png)

- **Apagada:** todo bien, el canal tiene corriente.
- **Roja fija:** no hay corriente. Falta el breaker o el fusible, está flojo o se botó. En el 23 también puede ser que el código lo apagó.
- **Roja que parpadea:** falló antes y ya regresó. Busca por qué y luego presiona **MODE** para borrar el aviso.

### Qué dice la luz STATUS

![Verde fija, azul fija, cian fija, magenta que parpadea, naranja con azul y naranja con amarillo](img/luzpdh-es.png)

- **Verde fija:** habla con el controlador.
- **Azul fija:** está prendido, pero nadie le habla. Revisa CAN.
- **Cian fija:** habla con REV Hardware Client en la laptop.
- **Magenta que parpadea:** perdió al controlador.
- **Naranja y azul:** batería baja.
- **Naranja y amarillo:** falla de CAN. Sigue la guía de [CAN](../../can/index.md).

En toda la página, el ritmo dibujado es aproximado.

### El error de siempre

![Mal: el controlador en el canal 23. Mal: dos cables en un hueco. Mal: breaker de 40 A con cable delgado. Bien: un Wago une dos cables y uno solo entra al PDH](img/pdherror-es.png)

- **Mal, el controlador o el radio en el 23:** una línea de código los puede apagar.
- **Mal, dos cables en un hueco:** uno queda flojo. La regla R618 permite uno.
- **Mal, 40 A con cable delgado:** el cable se quema antes de que el breaker lo proteja.
- **Bien, un Wago antes:** junta los cables afuera y mete uno solo.

### En 2027, con Systemcore

El PDH se queda. En nuestra propuesta va en el [puerto S0](../robot/index.md#un-puerto-can-para-cada-funcion) y prende su terminador. Usa un canal 20, 21 o 22 para Systemcore. **De cuántos amperes debe ser su fusible, por confirmar:** pide hasta 5.2 A, pero ni su hoja de datos ni WPILib lo dicen todavía.

> No confíes en los amperes que reportan los canales 20 a 23 si pasan de 15.9 A. Por un error que REV ya conoce, 20 A se leen como unos 4 A.

<!-- menu: Breakers -->

## Breakers y fusibles

Los dos cortan la corriente antes de que el cable se queme. El breaker se enfría y regresa solo. El fusible se rompe y se cambia.

![Breakers de 40 naranja, 30 verde, 20 amarillo y 10 rojo para los canales 0 a 19. Fusibles de 10 rojo, 15 azul y 20 amarillo para los canales 20 a 23. Abajo de cada uno, su cable mínimo](img/tiposfusible-es.png)

<!-- vista: detalle -->

| Pieza | Color | Va en | Cable mínimo |
|---|---|---|---|
| Breaker de 40 A | Naranja | Canales 0 a 19 | 12 AWG |
| Breaker de 30 A | Verde | Canales 0 a 19 | 14 AWG |
| Breaker de 20 A | Amarillo | Canales 0 a 19 | 18 AWG |
| Breaker de 10 A | Rojo | Canales 0 a 19 | 18 AWG |
| Fusible de 10 A | Rojo | Canales 20 a 23 | 22 AWG |
| Fusible de 15 A | Azul | Canales 20 a 23 | 18 AWG |
| Fusible de 20 A | Amarillo | Uno solo, para neumática | 18 AWG |

**Lee el número, no solo el color.** El amarillo y el naranja se confunden con poca luz. El tamaño grande se llama ATO y el chico ATM, y no son intercambiables.

### Mete y saca un breaker

![Apaga y desconecta, empuja derecho, revisa que no se mueva y sácalo meciéndolo hacia arriba](img/meterbreaker-es.png)

1. **Apaga y desconecta.** Interruptor principal en apagado y batería fuera.
2. **Empuja derecho.** Las dos patas entran al mismo tiempo. Uno nuevo entra apretado.
3. **Revisa que no se mueva.** Si baila, sácalo y mételo otra vez.
4. **Para sacarlo, mécelo.** De un lado al otro mientras jalas hacia arriba. REV tiene un [extractor para imprimir en 3D](https://docs.revrobotics.com/ion-control/pdh/troubleshooting).

Con los fusibles es igual: empuja muy firme, hasta el fondo. Uno a medio entrar apaga el radio con un golpe.

<!-- vista: peligro -->

> **Si un breaker se bota, no pongas uno más grande.** Protege al cable, y el cable sigue siendo el mismo. Busca un mecanismo atorado o cobre que toca metal.

Son reglas de 2026: R619 a R622. Revisa el manual de 2027 cuando salga el 9 de enero.

<!-- menu: CANcoder -->

## CANcoder: el ángulo de cada llanta

Lee un imán que gira con la llanta. Así el robot sabe hacia dónde apunta cada una desde que prende. Hurakán trae cuatro, IDs 18 a 21.

![CANcoder con luz arriba y cuatro cables: rojo al más del PDH, amarillo a CAN H, verde a CAN L y negro al menos del PDH](img/cancodercable-es.png)

- **Energía:** 12 V de la distribución. Aguanta de 6 a 16 V.
- **Protección:** con cable 22 AWG, un fusible de 10 A o menos. Qué canal usan los nuestros, por confirmar.
- **CAN:** al [mismo bus](../../can/index.md) que los motores del swerve.

### Qué dice su luz

![Apagada; roja lenta; verde rápida; naranja rápida; roja rápida; y verde rápida pero tenue](img/luzcancoder-es.png)

- **Apagada:** no tiene corriente. Revisa rojo y negro.
- **Roja lenta y brillante:** perdió el CAN. Revisa amarillo y verde.
- **Verde rápida:** todo bien, el imán está en su lugar.
- **Naranja o amarilla rápida:** lee el imán, pero no tan bien. Céntralo y revisa la distancia.
- **Roja rápida:** el imán falta, está muy lejos o no es el correcto.
- **Cualquier color, pero tenue:** no ha visto CAN desde que prendió. El color sigue hablando del imán.

Espera 8 segundos después de prenderlo antes de creerle al color del imán.

### El error de siempre: el imán

![Bien: el imán a 0.75 a 1.5 mm y centrado. Mal: a más de 2.95 mm. Mal: no centrado. Mal: energía de 3.3 V](img/iman-es.png)

- **Bien:** de 0.75 a 1.5 mm entre el imán y el sensor, y centrado a no más de 0.25 mm.
- **Mal, muy lejos:** a más de 2.95 mm ya no lo lee.
- **Mal, fuera de centro:** la lectura pierde precisión.
- **Mal, a 3.3 V:** nunca lo conectes a Smart I/O. Va a 12 V.

Usa el imán que pide CTRE, de 1/4″ × 1/2″, porque está magnetizado de lado. Uno común no sirve. Si el imán se movió, ajusta otra vez su cero en Phoenix Tuner X.

### En 2027, con Systemcore

Se queda, con firmware 27. En nuestra propuesta sigue en la CANivore. CTRE también vende una versión con conector chapado en oro para Systemcore.

<!-- menu: Pigeon -->

## Pigeon 2.0: hacia dónde apunta el robot

Es el giroscopio. Con él, el robot avanza derecho aunque esté girado. Hurakán trae uno, ID 22.

![Pigeon 2.0 con la X hacia el frente del robot. Rojo y negro van al PDH. Dos pares amarillo y verde: uno viene del aparato anterior y otro va al siguiente](img/pigeoncable-es.png)

- **Energía:** 12 V de la distribución. Aguanta de 6 a 28 V. Con cable 22 AWG, fusible de 10 A o menos.
- **CAN:** trae dos pares iguales. Por uno entra el bus y por el otro sigue.
- **Frente:** la X impresa apunta al frente del robot. Si lo montas de otra forma, corre **Mount Calibration** en Phoenix Tuner X.

### Qué mide

![Yaw: el robot gira a la izquierda. Pitch: se inclina hacia adelante o atrás. Roll: se inclina de lado](img/pigeonmide-es.png)

- **Yaw:** hacia dónde apunta. Sube cuando gira a la izquierda.
- **Pitch:** si levanta o baja el frente.
- **Roll:** si se inclina de lado.

### Qué dicen sus dos luces

![Apagadas; rojas alternadas; naranjas alternadas; naranjas juntas; verdes alternadas; y rojo con naranja](img/luzpigeon-es.png)

- **Apagadas:** no tiene corriente.
- **Rojas, una y luego la otra:** no hay CAN.
- **Naranjas, una y luego la otra:** hay CAN, pero no ve un programa con Phoenix.
- **Naranjas, las dos juntas:** todo bien, robot deshabilitado.
- **Verdes, una y luego la otra:** todo bien, robot habilitado.
- **Rojo y naranja:** está dañado. Corre **Self Test** en Phoenix Tuner X.

### El error de siempre: dónde lo pones

![Bien: atornillado al centro del chasis. Mal: junto a un motor. Mal: junto a un imán. Mal: flojo](img/pigeonlugar-es.png)

- **Bien:** atornillado firme al chasis, cerca del centro.
- **Mal, junto a un motor o a hierro:** su campo magnético lo confunde.
- **Mal, junto a un imán:** ni siquiera el de un CANcoder. Puede descomponer su calibración para siempre.
- **Mal, flojo:** mide su propia vibración.

### En 2027, con Systemcore

Se queda, con firmware 27. Systemcore trae otro giroscopio adentro, sin cables. No encontramos una comparación oficial entre los dos, así que conserva el Pigeon para el swerve.

<!-- menu: Through Bore -->

## Through Bore Encoder: el ángulo de un eje

Es de REV. El eje pasa por en medio y el encoder dice cuánto giró. No encontramos ninguno en nuestro código, así que esto es para un mecanismo nuevo. **Dónde lo usamos y qué versión tenemos, por confirmar.**

![Through Bore Encoder: muesca que marca el cero, hueco hexagonal, interruptor en A y conector de 6 pines. Azul es A, amarillo es B y blanco es ABS](img/tbepartes-es.png)

Funciona con 3.3 a 5 V. En el cable de cuatro conectores que trae, azul es A, amarillo es B y blanco es ABS. Los colores de la energía no vienen escritos en la página de REV: mídelos en tu cable.

### Escoge la señal

![ABS: apagas y prendes, y sigue en 60 grados. A más B: apagas y prendes, y empieza en 0](img/tbesenal-es.png)

- **ABS, absoluta:** se acuerda del ángulo al prender, dentro de una vuelta. Para brazos y muñecas.
- **A y B, cuadratura:** cuenta desde cero cada vez. Para velocidad y distancia.

### Dónde se conecta

![SPARK MAX con el adaptador 3326, SPARK Flex con el cable 2853, un puerto Smart I/O para ABS y dos puertos para A y B](img/tbeconecta-es.png)

- **SPARK MAX:** con el adaptador REV-11-3326, que solo pasa ABS.
- **SPARK Flex:** con el cable REV-11-2853. Pasa las dos señales.
- **Systemcore, ABS:** un puerto Smart I/O.
- **Systemcore, A y B:** dos puertos en pareja: 0 y 1, 2 y 3, o 4 y 5. A va en el menor.

### ¿Es V1 o V2?

Busca el número en la caja o en la etiqueta. Si escoges la versión equivocada en el código, el ángulo sale mal.

| | V1 | V2 |
|---|---|---|
| Número de REV | REV-11-1271 | REV-11-3174 |
| En REVLib | `REV_ThroughBoreEncoder` | `REV_ThroughBoreEncoderV2` |
| Pulso de ABS | 1 a 1024 µs, cada 1025 µs | 3.884 a 998.06 µs, cada 1000 µs |

### El error de siempre

![Mal: abrir la caja. Mal: el interruptor en S](img/tbeno-es.png)

<!-- vista: no -->

- No lo abras. El cero viene de fábrica en la muesca y no se puede recuperar.
- No dejes el interruptor en S si el tuyo lo trae. Va en A.

Las páginas de REV no describen ninguna luz. Para saber si sirve, gira el eje con la mano y mira el número en REV Hardware Client o en tu dashboard.

### En 2027, con Systemcore

Funciona con los 3.3 V de Smart I/O. Necesitas pasar su conector a Molex SL, el que usa [Systemcore](../../systemcore/index.md#que-va-en-cada-conector). Si el motor ya tiene SPARK, conéctalo ahí y no gastas puertos.

<!-- menu: Wago -->

## Wago 221: une cables con palancas

Une cables sin ponchar y se vuelve a abrir. El que llamamos “211 inline” es el **221 en línea**, 221-2401 o 221-2411. La serie 211 de Wago son etiquetas para cable.

![Tres Wago 221: en línea, 20 A, de 18 a 12 AWG; lado a lado chico, 20 A, de 24 a 12 AWG; y lado a lado grande, 30 A, de 20 a 10 AWG](img/wagotipos-es.png)

Los amperes son de la norma UL, impresos en la pieza. El último número dice cuántos cables le caben: 412 son dos y 415 son cinco. En el 221-2411 la medida del cable cambia según la hoja de Wago, así que lee la tuya.

**Para un motor de 40 A usa [Powerpole PP45](../conectores/index.md#que-conector-va-en-cada-lugar).** La [guía 2026 de WPILib](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html) sí los pone entre el controlador y el motor, con breakers de 40 A, pero no encontramos una regla que lo apruebe por nombre. Si lo usas, pregunta al inspector.

### Cómo se usa

![Pela 11 mm, sube las palancas, mete el cable hasta pasar la placa de metal, y cierra y jala](img/wagousa-es.png)

1. **Pela.** 11 mm, o de 12 a 14 mm en los grandes. La medida viene impresa a un lado.
2. **Sube la palanca.** Hasta que se quede parada.
3. **Mete el cable hasta el fondo.** Por la ventana, el cobre debe pasar la placa de metal.
4. **Cierra y jala.** La palanca queda plana. Luego sujeta los dos lados con un cincho.

### Bien

![Bien: un Wago para el rojo y otro para el negro. Bien: un Wago de cinco reparte un cable en cuatro](img/wagosi-es.png)

<!-- vista: si -->

- Un cuerpo para el rojo y otro para el negro.
- Uno de cinco para repartir un canal entre varios sensores. Sus negros van en otro igual.

### Mal

![Mal: rojo y negro en el mismo cuerpo. Mal: dos cables en un hueco. Mal: cobre afuera. Mal: cable 22 AWG en el de línea](img/wagono-es.png)

<!-- vista: no -->

- Rojo y negro en el mismo cuerpo: por dentro todo está unido, así que es un corto.
- Dos cables en un hueco. Usa uno con más palancas.
- Cobre que se ve afuera. Córtalo a la medida.
- Cable de CAN, 22 AWG, en el de línea: es muy delgado. Usa un 221-412.

Para reparar un cable en el pit, sigue [Cables: reparar](../../cables/index.md#repara-un-cable-danado). En 2027 no cambia: el avance de FIRST pide conectores comprados, y este lo es.

<!-- menu: LEDs -->

## LEDs: con placa WLED o con Systemcore

Hurakán usa una placa con WLED, un programa gratis para luces. El código le pide un efecto por la red. **El modelo de la placa y el voltaje de la tira, por confirmar.**

![2026: el PDH alimenta un regulador de 5 V, el regulador alimenta la placa WLED y la placa la tira. El radio llega por Ethernet y el Wi-Fi va apagado](img/led2026-es.png)

- **Tira de 5 V:** lleva regulador. Si la tuya es de 12 V, va sin regulador y a su propio voltaje.
- **Canal:** el 23, con un fusible según la tira y nunca más de 15 A. [Cuántos amperes pide](../sensores/index.md#leds-los-datos-de-un-lado-la-energia-de-otro).
- **Red:** por cable Ethernet.

<!-- vista: peligro -->

> **El Wi-Fi de la placa debe estar apagado.** La regla R707 de 2026 prohíbe otra señal inalámbrica en el robot sin permiso escrito de FIRST. Conectar el Ethernet no apaga el Wi-Fi: borra la red guardada en WLED y busca con tu celular que la placa ya no aparezca.

### En 2027, con Systemcore

![2027: el regulador de 5 V alimenta la tira, la señal sale de Smart I/O y los negativos van unidos](img/led2027-es.png)

La señal puede salir directo de un puerto Smart I/O, sin placa ni red. Los pasos están en [Sensores y LEDs](../sensores/index.md#leds-los-datos-de-un-lado-la-energia-de-otro).

### El error de siempre

![Mal: 12 V en una tira de 5 V. Mal: placa con Wi-Fi. Mal: tira alimentada con 3.3 V. Mal: negativos separados](img/ledno-es.png)

<!-- vista: no -->

- 12 V en una tira de 5 V. Se quema.
- Dejar prendido el Wi-Fi de la placa.
- Alimentar la tira con los 3.3 V de Systemcore.
- Negativos separados: la señal no se entiende y las luces fallan.

<!-- menu: Switch -->

## Switch de red

Agrega puertos Ethernet cuando los del radio no alcanzan. **Qué modelo tenemos y qué trae conectado, por confirmar.**

![Con dos cámaras van directo al radio. Con tres aparatos o más, el switch cuelga de AUX2 y Systemcore sigue directo en RIO](img/redpuertos-es.png)

- **Hasta dos aparatos:** sin switch. El fabricante del radio recomienda no usarlo.
- **Tres o más:** cuélgalo de AUX2. El controlador va siempre directo al radio.

El puerto del controlador cambia con un radio V1. Antes de mover un cable, mira la guía de [Radio](../radio/index.md).

<!-- menu: Sigue -->

## Para seguir

- [El robot completo](../robot/index.md): dónde va cada pieza en Hurakán.
- [CAN](../../can/index.md): cómo cablear el bus y encontrar una falla.
- [Cables](../../cables/index.md): grosor, cuánto pelar y cómo reparar.
- [Sistema de control de REV](https://docs.revrobotics.com/docs/ion/getting-started/control-system): el índice de sus guías. En inglés.
- [Canales y medidas del PDH](https://docs.revrobotics.com/ion-control/pdh/specs): de REV. Mira también [cómo cablearlo](https://docs.revrobotics.com/ion-control/pdh/gs/wiring) y [sus luces](https://docs.revrobotics.com/ion-control/pdh/status-led). En inglés.
- [Fallas conocidas del PDH](https://docs.revrobotics.com/ion-control/pdh/troubleshooting): la lectura de los canales 20 a 23 y el extractor, de REV. En inglés.
- [Breakers de REV](https://docs.revrobotics.com/ion-control/pdh/specs/rev-ato-auto-resetting-breakers): colores y números. En inglés.
- [Cómo cablear un robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): qué canal usa el controlador y cuál el radio, de WPILib. En inglés.
- [Luces de cada aparato](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/status-lights-ref.html): de WPILib. En inglés.
- [CANcoder](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/cancoder/index.html): sus luces, de CTRE. El imán y la distancia están en [su manual](https://ctre.download/files/user-manual/CANCoder%20User's%20Guide.pdf). En inglés.
- [Pigeon 2.0](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/pigeon2/index.html): sus luces, de CTRE. Los cables y los ejes están en [su manual](https://ctre.download/files/user-manual/Pigeon2%20User's%20Guide.pdf). En inglés.
- [Through Bore Encoder](https://docs.revrobotics.com/rev-crossover-products/sensors/tbe/specs): sus medidas, de REV. Mira también [dónde se conecta](https://docs.revrobotics.com/rev-crossover-products/sensors/tbe/application-examples), la [V1](https://www.revrobotics.com/rev-11-1271/) y la [V2](https://www.revrobotics.com/rev-11-3174/). En inglés.
- [Adaptador para SPARK MAX](https://www.revrobotics.com/rev-11-3326): de REV. Para SPARK Flex es [este cable](https://docs.revrobotics.com/brushless/spark-flex/specs/data-port). En inglés.
- [Wago 221-2401](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/5731/221-2401.pdf): amperes y medidas, de Wago. Aquí está [toda la serie 221](https://cdn.automationdirect.com/static/specs/221serieslevernuts.pdf). En inglés.
- [WLED por Ethernet](https://kno.wled.ge/features/ethernet-lan/): qué placas sirven y qué pasa con el Wi-Fi. En inglés.
- [Lista de inspección 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): breakers, fusibles, radio y señales inalámbricas, de FIRST. En inglés.
- [Hoja de datos de Systemcore](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): voltaje y corriente. En inglés.

> Revisado el 31 de diciembre de 2026. Las reglas son de 2026. Los dibujos son nuestros y simplificados: nadie los ha comparado todavía con las piezas del taller.
