# El robot completo: 2026 y 2027

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/robot/)

Todo lo que trae Hurakán, cómo se conecta y qué cambia con Systemcore. Toca una pieza para saber qué es.

<!-- menu: 2026 -->

## Hurakán, con roboRIO

![Hurakán 2026: la batería MK pasa por el interruptor de 120 A al PDH, que alimenta todo; el roboRIO lleva los mecanismos y la CANivore el swerve; el radio reparte la red a cámaras y luces](img/robot2026-es.png)

Azul es un ID que ves en Phoenix Tuner X y rojo uno de REV Hardware Client. El signo **?** marca algo por confirmar en el robot.

<!-- vista: robot -->

| Pieza | Qué es y qué hace | Guía |
|---|---|---|
| Batería | MK ES17-12, de 12 V. De aquí sale toda la energía. | [Baterías](../../baterias/index.md) |
| Interruptor principal | De 120 A. Apaga todo el robot. | [Cables](../../cables/index.md) |
| PDH | Reparte la energía, con un breaker por motor. Todavía no apuntamos qué canal es de cada quién. | [Cables](../../cables/index.md) |
| roboRIO | Corre el código. Su bus CAN lleva todos los mecanismos. | [Código](../../codigo/index.md) |
| Radio | VH-109. Une al robot con la cancha. Falta confirmar qué versión es. | [Radio](../radio/index.md) |
| Switch | Reparte la red. Falta confirmar el modelo y qué trae conectado. | [Radio](../radio/index.md#switch-de-red-solo-si-faltan-puertos) |
| CANivore | Un bus CAN aparte, `Drivetrain`, solo para el swerve. Va por USB al roboRIO. | [CAN](../../can/index.md) |
| Pigeon 2 | El giroscopio, ID 22. Dice hacia dónde apunta el robot. | [Componentes](../componentes/index.md#pigeon-20-hacia-donde-apunta-el-robot) |
| Swerve | Ocho motores Talon FX, del 10 al 17, y cuatro CANcoder, del 18 al 21. El código no dice cuáles son Kraken y cuáles Falcon. | [Motores](../motores/index.md) |
| Intake | Cuatro Talon FX. 23 y 30 lo suben y bajan; 31 y 33 giran los rodillos. | [Motores](../motores/index.md) |
| Shooter | Dos Talon FX, 27 y 29. | [Motores](../motores/index.md) |
| Kicker | Un Talon FX, 26, y un NEO con SPARK MAX, 32. | [Motores](../motores/index.md) |
| Torreta | Un Talon FX, 25. | [Motores](../motores/index.md) |
| Spindexer | Un NEO Vortex con SPARK Flex, 28. | [Motores](../motores/index.md) |
| Limelight | La cámara principal, `limelight-three` en el código. Busca AprilTags. | [Cámaras](../camaras/index.md) |
| Arducam | La segunda cámara, `arducam_left`. Va a una computadora con PhotonVision. | [Cámaras](../camaras/index.md) |
| LEDs | Una placa con WLED. El código le pide un efecto por la red. | [Sensores y LEDs](../sensores/index.md) |

Los IDs y nombres salen del [código de Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot). El dibujo no muestra por dónde va cada cable: el CAN real pasa de un aparato al siguiente.

<!-- menu: 2027 -->

## Cómo quedaría en 2027, con Systemcore

![Propuesta 2027: Systemcore en lugar del roboRIO, mecanismos repartidos en los puertos S1, S3 y S4, PDH en S0, swerve en la CANivore, cámaras directo al radio y LEDs desde Smart I/O](img/robot2027-es.png)

Es una propuesta. Sigue a [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), que todavía es un borrador y ya usa estos puertos. Nadie la ha armado.

<!-- vista: robot -->

| Pieza | Qué cambia | Guía |
|---|---|---|
| Batería | Nada. | [Baterías](../../baterias/index.md) |
| Interruptor principal | Nada. | [Cables](../../cables/index.md) |
| PDH | Se queda. Su CAN va en S0, por el mismo conector que le da energía a Systemcore. | [Cables](../../cables/index.md) |
| Systemcore | Reemplaza al roboRIO. Va directo al PDH, sin regulador. | [Systemcore](../../systemcore/index.md) |
| Radio | Se queda. Activa **Enable SystemCore Mode**. Con un V1.5 o V2, Systemcore va en su puerto RIO o ROBOT. Con un V1 en el conector de 12 V va en AUX2, y ya no queda puerto para las dos cámaras. | [Radio](../radio/index.md) |
| CANivore | Se queda en 2027. FIRST avisó que desde 2028 ya no podrá agregar buses. | [CAN](../../can/index.md) |
| Pigeon 2 | Se queda, con firmware 27. Systemcore también trae un giroscopio adentro. | [Componentes](../componentes/index.md#pigeon-20-hacia-donde-apunta-el-robot) |
| Swerve | Se queda, con firmware 27 en motores y CANcoder. | [Motores](../motores/index.md) |
| Intake | Mismos IDs, 23, 30, 31 y 33. Puerto S1. | [Motores](../motores/index.md) |
| Shooter | Mismos IDs, 27 y 29. Puerto S3, con la torreta. | [Motores](../motores/index.md) |
| Kicker | Mismos IDs, 26 y 32. Puerto S4, con el spindexer. El SPARK MAX pide firmware 27.0.1. | [Motores](../motores/index.md) |
| Torreta | Mismo ID, 25. Puerto S3, con el shooter. | [Motores](../motores/index.md) |
| Spindexer | Mismo ID, 28. Puerto S4, con el kicker. El SPARK Flex pide firmware 27.0.1. | [Motores](../motores/index.md) |
| Limelight | Va directo al puerto AUX1 del radio, con firmware 2027. | [Cámaras](../camaras/index.md) |
| Arducam | Su computadora va directo a AUX2, si el radio es V1.5 o V2. PhotonVision debe ser la misma versión que en el código. | [Cámaras](../camaras/index.md) |
| LEDs | Sin placa de red: la señal sale de Smart I/O y la energía de un regulador de 5 V. | [Sensores y LEDs](../sensores/index.md) |
| Neumática | Hurakán no usa. Si el robot nuevo sí, el Pneumatic Hub de REV va en S0, con el PDH. | [Neumática](../neumatica/index.md) |

<!-- menu: Puertos -->

## Un puerto CAN para cada función

Systemcore trae cinco puertos CAN separados. Si se corta un cable, solo falla lo de ese puerto, y ya sabes dónde buscar.

### S0 | Energía

PDH, y Pneumatic Hub si se usa. Es el mismo bus que los pines CAN de PWR/BRIDGE, así que llega junto con la corriente. El PDH va en la punta y prende su terminador.

### S1 | Intake

IDs 23, 30, 31 y 33. Sale del robot, así que es lo más expuesto a golpes. Si se corta, todavía manejas y disparas lo que traigas.

### S2 | Libre

Es el único puerto donde CTRE [ya prueba CAN FD](https://api.ctr-electronics.com/changelog). Guárdalo para el swerve, por si falla la CANivore y para 2028.

### S3 | Puntería

Shooter, 27 y 29, y torreta, 25.

### S4 | Alimentación

Kicker, 26 y 32, y spindexer, 28. Aquí quedan juntos los dos SPARK, que solo usan CAN clásico. Así los demás puertos pueden pasar a CAN FD después.

### CANivore | Swerve

Ocho motores, cuatro CANcoder y el Pigeon, solos, como en 2026.

> Cada puerto necesita su propio terminador de 120 Ω en la punta: S1, S3, S4 y la CANivore. Mide 60 Ω en cada uno.

Sigue lo que ya decía la página de [Systemcore](../../systemcore/index.md): divide por subsistema y separa CAN FD de CAN clásico. Falta probarlo en el robot, y en el código se cambia en `CanBuses.java`.

<!-- menu: El cambio -->

## Qué se queda y qué cambia

### Se queda

Batería, interruptor, PDH, motores, SPARK, CANcoder, Pigeon 2, CANivore y radio.

### Cambia

El roboRIO por Systemcore, el firmware de todo lo de CTRE y los SPARK, y cómo se conectan los LEDs.

### Se puede quitar

El switch, solo si el radio es V1.5 o V2: Systemcore usa su propio puerto y las dos cámaras usan AUX1 y AUX2. El fabricante del radio [recomienda no usar uno](https://frc-radio.vivid-hosting.net/overview/support/frequently-asked-questions).

Con un V1 en el conector de 12 V no alcanzan los puertos: Systemcore ocupa AUX2, porque por el puerto RIO [regresan 12 V](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html). Conserva el switch o aliméntalo con un inyector PoE, que deja libres AUX1 y AUX2. **Todavía no sabemos qué versión tenemos:** mira la etiqueta.

### 18 | Motores, y es el límite

Hurakán ya tiene 18. FIRST avisó que ese será el máximo en 2027, así que agregar uno es quitar otro.

> Son avances de FIRST de agosto y octubre de 2026. El manual del 9 de enero decide.

<!-- menu: Falta -->

## Ayúdanos a confirmarlo

El código no dice esto. Si estás junto al robot, apúntalo y [corrige la página](../../contribuir.md).

- Qué canal del PDH y qué breaker usa cada motor
- Cuáles Talon FX son Kraken y cuáles Falcon
- La versión del radio: está en su etiqueta
- El modelo del switch y qué trae en cada puerto
- La placa de los LEDs, y que su Wi-Fi esté apagado
- El orden en que el cable CAN pasa por los aparatos

<!-- menu: Sigue -->

## Para seguir

- [Mapas](../../mapas/index.md): los IDs vistos desde arriba y qué código abrir.
- [Diagnóstico](../diagnostico/index.md): si algo de este dibujo no funciona.
- [Systemcore](../../systemcore/index.md): cómo encenderlo por primera vez.
- [API de WLED](https://kno.wled.ge/interfaces/http-api/): qué le pide el código a los LEDs. En inglés.
- [Avance de reglas 2027, parte 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1): motores y CANivore, de FIRST. En inglés.

> Revisado el 30 de diciembre de 2026.
