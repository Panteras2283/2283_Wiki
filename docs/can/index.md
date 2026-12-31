# CAN: cómo funciona, cómo cablearlo y cómo repararlo

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/can/)

Dos cables conectan el controlador del robot con todos los motores y sensores. Si uno falla, medio robot puede dejar de responder.

<!-- menu: Cómo funciona -->

## Todos escuchan, uno responde

![El controlador manda un mensaje para el ID 27; todos los dispositivos lo reciben y solo el 27 lo usa](img/bus-es.png)

Todos los dispositivos comparten los mismos dos cables. Cada mensaje lleva un número, el ID, y solo el dispositivo con ese ID le hace caso.

### 2 | Cables, torcidos entre sí

Amarillo es CAN High y verde es CAN Low.

### 1 | ID distinto por dispositivo

Usa del 1 al 62. Muchos vienen de fábrica en 0, así que cámbialo antes de instalarlos.

### 2 | Terminadores, uno en cada punta

Son resistencias de 120 Ω. Sin ellas la señal rebota y los mensajes se dañan.

<!-- menu: Dos cables -->

## Por qué son dos cables

![El ruido mueve CAN High y CAN Low por igual, así que la diferencia entre los dos no cambia](img/senal-es.png)

Los motores generan mucho ruido eléctrico. Como los cables van torcidos, el ruido les pega casi igual a los dos. El dispositivo solo mira la diferencia, y esa no cambia.

<!-- menu: Cablear -->

## Cómo cablearlo

![Correcto: controlador, tres dispositivos en línea y un terminador al final](../systemcore/img/good-es.png)

**Bien.** Una sola línea, de un dispositivo al siguiente, con un terminador en cada punta.

![Incorrecto: dispositivos en estrella, sin terminador y con un ID repetido](../systemcore/img/bad-es.png)

**Mal.** Una estrella con ramas largas, sin terminador y con un ID repetido. Puede funcionar en la mesa y fallar en un partido.

### Paso a paso

1. **Planea el orden.** Dibuja el recorrido más corto que pase por todos los dispositivos, sin ramas.
2. **Asigna los IDs en la mesa.** Conecta un dispositivo a la vez, ponle su ID, actualiza su firmware y pégale una etiqueta.
3. **Haz los conectores.** Usa par torcido de 22 AWG y jala cada cable por separado. Si se sale, vuelve a poncharlo.
4. **Conecta en línea.** Amarillo con amarillo y verde con verde, de un dispositivo al siguiente.
5. **Termina la punta.** Pon el terminador después del último dispositivo.
6. **Mide antes de encender.** Debe marcar cerca de 60 Ω entre amarillo y verde.

> En los SPARK MAX y los Kraken, la entrada y la salida de CAN están unidas por dentro. Aunque el dispositivo no tenga corriente, el bus sigue. Si lo desconectas, sí se corta.

<!-- menu: Puntas -->

## Dónde está cada terminador

| Dispositivo | Terminador | Dónde ponerlo |
|---|---|---|
| Systemcore | Dentro de cada puerto, siempre activo | En una punta |
| roboRIO | Integrado, siempre activo | En una punta |
| REV Power Distribution Hub | Integrado, se activa o desactiva | Activo si es la otra punta, apagado si va en medio |
| CANivore | Integrado, se activa por software | Activo si es una punta |
| Cualquier otro final | No tiene | Agrega una resistencia de 120 Ω o un terminador comprado |

<!-- menu: Medir -->

## El multímetro te dice qué pasa

Apaga el robot, ponlo en ohms y mide entre amarillo y verde en cualquier punto del bus.

### 60 Ω | Bien

Ves los dos terminadores. El problema es otro.

### 120 Ω | Falta uno

Hay un cable roto o falta el terminador de una punta.

### 40 Ω | Sobra uno

Hay tres terminadores. Revisa el de la distribución de corriente.

### Casi 0 Ω | Corto

Amarillo y verde se tocan. Busca un cable pellizcado o un mal ponchado.

### Sin lectura | Abierto

No ves ningún terminador. Revisa que tus puntas estén tocando el bus.

<!-- menu: Reparar -->

## Encuentra la falla

![Los dispositivos antes del corte responden y los de después no; la falla está entre el último que responde y el primero que falta](img/busca-es.png)

Un cable roto suele dejar fuera a todo lo que está después. Busca entre el último que responde y el primero que falta.

1. **Mira las luces.** Anota cuáles dispositivos marcan error de CAN. La tabla de abajo dice qué significa cada una.
2. **Haz la lista.** Abre Phoenix Tuner X para lo de CTRE y REV Hardware Client 2 para lo de REV. Compara con tu lista de IDs.
3. **Descarta la corriente.** Si falta uno solo y está apagado, revisa su breaker y sus cables rojo y negro.
4. **Mide.** Apaga y busca los 60 Ω.
5. **Parte el bus a la mitad.** Desconéctalo en medio y mide cada mitad. Cada una debe marcar 120 Ω. La que no, tiene la falla. Repite en esa mitad.
6. **Mueve los cables.** Con el robot encendido y deshabilitado, mueve cada conector y mira las luces. Si una parpadea en rojo, lo encontraste.

<!-- menu: Síntomas -->

## Qué ves y qué significa

| Qué ves | Lo más probable |
|---|---|
| No aparece nada | Un corto, amarillo y verde cruzados, o el bus desconectado del controlador. |
| Falta todo desde cierto punto | Un cable o conector roto justo ahí. |
| Falta uno solo | No tiene corriente, su conector está flojo o tiene otro ID. |
| Hay dos y solo aparece uno | Tienen el mismo ID. Conéctalos de uno en uno y cambia uno. |
| Falla cuando el robot choca | Un conector flojo o un mal ponchado. |
| Aparece en la herramienta pero no en el código | El código tiene otro ID u otro bus. |
| Todo está, pero hay errores a ratos | Falta un terminador, o el bus está muy lleno. |

### Qué dicen las luces

| Dispositivo | Luz | Significa |
|---|---|---|
| Kraken, Falcon | Rojo alternado | No recibe CAN |
| Kraken, Falcon | Naranja alternado | Hay CAN, pero no ve un programa con Phoenix |
| Kraken, Falcon | Las dos naranjas a la vez | Todo bien, robot deshabilitado |
| CANcoder | Rojo lento y brillante | Perdió el CAN |
| SPARK MAX | Rojo y amarillo, un segundo cada uno | Falla de CAN, el motor se detuvo |
| REV Power Distribution Hub | Naranja y amarillo | Falla de CAN |

<!-- menu: Tráfico -->

## El bus también se llena

### Más de 90 % | Peligro

CTRE advierte que arriba de ese uso el bus puede portarse de forma impredecible. En 2026 lo ves en la pestaña CAN/Power de la Driver Station. En 2027, abre `http://robot.local` en el navegador y entra a **System**.

### Pide menos | En el código

Baja la frecuencia de los datos que no usas. En Phoenix 6, `optimizeBusUtilization()` apaga los que no pediste.

### Reparte | En el cableado

Usa más de un bus. Systemcore tiene cinco, y un corte en uno no afecta a los demás.

<!-- menu: Código -->

## Avisa si falta un dispositivo

Agrega esto al `periodic()` de cada subsistema con Kraken y ponlo en el dashboard. Si está en rojo antes del partido, todavía hay tiempo de arreglarlo.

**roboRIO, 2026**

```java
SmartDashboard.putBoolean("CAN/Shooter", motor.isConnected());
```

**Systemcore, 2027**

```java
Telemetry.log("CAN/Shooter", motor.isConnected()); // import org.wpilib.telemetry.Telemetry;
```

El ID no basta: el código también debe decir en qué bus está. En Hurakán, el swerve usa el bus `Drivetrain` y lo demás el del roboRIO. En WPILib 2027 el puerto es obligatorio, y el orden cambia según la marca: `new TalonFX(27, new CANBus(CANPort.CAN_S1))`, pero `new SparkMax(CANPort.CAN_S1, 32, MotorType.kBrushless)`.

<!-- menu: Hurakán -->

## El mapa de Hurakán

![Hurakán desde arriba: IDs del swerve en cada esquina, giroscopio al centro y los mecanismos en el otro bus](img/robot-es.png)

En cada esquina: motor de avance, motor de giro y encoder (E). Las posiciones no muestran por dónde va el cable.

Los 23 dispositivos que usó el código de Laguna, en dos buses. Haz una lista así para cada robot y pégala adentro. Están agrupados por mecanismo, no en el orden del cable.

| Bus | ID | Dispositivo | Tipo |
|---|---|---|---|
| Drivetrain | 10, 11, 20 | Adelante izquierda: avance, giro, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 13, 12, 21 | Adelante derecha: avance, giro, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 15, 14, 18 | Atrás izquierda: avance, giro, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 16, 17, 19 | Atrás derecha: avance, giro, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 22 | Giroscopio | Pigeon 2 |
| roboRIO | 23, 30 | Pivotes del intake | TalonFX |
| roboRIO | 31, 33 | Rodillos del intake | TalonFX |
| roboRIO | 25 | Torreta | TalonFX |
| roboRIO | 26 | Kicker | TalonFX |
| roboRIO | 32 | Rodillo del kicker | SPARK MAX |
| roboRIO | 27, 29 | Shooter | TalonFX |
| roboRIO | 28 | Spindexer | SPARK Flex |

Los SPARK salen en REV Hardware Client 2 y todo lo demás en Phoenix Tuner X. En Systemcore, usa Phoenix Tuner X Preview. TalonFX es el controlador que traen adentro los Kraken y los Falcon.

### En Systemcore

Los IDs son los mismos. En [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), que sigue en borrador, el swerve se queda en la CANivore y los mecanismos pasan del roboRIO al puerto S1. Proponemos repartirlos en tres puertos, por función: está en [el robot completo](../electronica/robot/index.md). Falta confirmarlo con el cableado.

<!-- menu: Reglas -->

## Para que no falle en competencia

<!-- vista: si -->

- Etiqueta cada dispositivo con su ID y su bus.
- Sujeta los cables cerca de cada conector para que no jalen.
- Mide los 60 Ω y revisa la lista de dispositivos al llegar y después de cada reparación.
- Lleva un terminador y cables de repuesto ya hechos.

<!-- vista: no -->

- No dejes dispositivos en ID 0.
- No pases el CAN pegado a cables de motor ni por partes que se mueven sin protección.
- No mezcles dispositivos que solo usan CAN clásico en un bus CAN FD.

<!-- menu: Sigue -->

## Para seguir

- [Configurar Systemcore](../systemcore/index.md): sus cinco puertos CAN y qué conector usa cada uno.
- [Cableado CAN en WPILib](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/can-wiring-basics.html): la guía oficial con fotos. En inglés.
- [Fallas de CAN según CTRE](https://v6.docs.ctr-electronics.com/en/stable/docs/troubleshooting/canbus-troubleshooting.html): dos métodos para aislar un problema. En inglés.
- [Luces del SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/status-led): todos los patrones. En inglés.
- [Luces de otros dispositivos](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/status-lights-ref.html): referencia oficial de 2026. En inglés.
