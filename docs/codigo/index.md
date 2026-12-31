# Código de competencia

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/codigo/)

El código de nuestros robots por temporada, con enlaces directos a cada mecanismo, los controles y los autónomos. Los enlaces de 2026 y 2025 abren la versión de competencia, no los cambios que se hicieron después.

<!-- menu: Rápido -->

## Abre el código en un clic

![Los tres robots con su resultado: 2026 Hurakán, con torreta, lugar 9 y 9-6 en Laguna; 2025 Reefscape, con elevador, lugar 16 y 6-6 en Monterrey, lugar 5, 10-8 y finalistas en León; 2024 Ocelote, con shooter inclinado, lugar 26 y 7-8 en Laguna, lugar 34 y 4-7 en Bayou](img/cotemporadas-es.png)

- **2026 Hurakán.** [Versión de Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner). [Abrir 2026](https://github.dev/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27) en el navegador. Laguna: lugar 9, 9-6.
- **2025 Reefscape.** [Versión de León](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025), [antes de Monterrey](https://github.com/Panteras2283/2283-FRC-2025/tree/78dde2dbfe8c5e0d4ad2c77b9803076673b0e955). [Abrir 2025](https://github.dev/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53) en el navegador. Monterrey: lugar 16, 6-6. León: lugar 5, 10-8, finalistas.
- **2024 Ocelote.** [Versión de febrero](https://github.com/Panteras2283/Ocelote2024/tree/main/Bobot2024). [Abrir 2024](https://github.dev/Panteras2283/Ocelote2024) en el navegador. Laguna: lugar 26, 7-8. Bayou: lugar 34, 4-7.

![Editor en el navegador, github.dev: una lupa busca "kicker" en todos los archivos y un botón pide iniciar sesión](img/coeditor-es.png)

El editor en el navegador es VS Code completo, con búsqueda en todos los archivos. Pide iniciar sesión en GitHub. La versión de Laguna es la última que se subió durante el regional, y la de León se subió diez días después. Resultados de [The Blue Alliance](https://www.thebluealliance.com/team/2283/history).

<!-- menu: 2026 Hurakán -->

## 2026: Hurakán

Recoge pelotas del piso, las ordena en un spindexer y las dispara con una torreta que apunta sola, incluso con el robot en movimiento.

![Camino de la pelota en Hurakán: intake, spindexer, kicker y torreta](img/hurakan-es.png)

El camino de la pelota y el ID de CAN de cada motor. El dibujo no está a escala.

![Hurakán en la cancha del Regional Laguna 2026](img/hurakan-foto.jpg)

### Dónde está cada cosa

![Hurakán con un número en cada pieza: 1 torreta y shooter, 2 disparar en movimiento, 3 intake, 4 spindexer, 5 visión. Abajo, lo que solo está en el código: 6 botones, 7 cuándo dispara, 8 ir solo a una posición, 9 números, 10 autónomos, 11 explicación](img/codonde26-es.png)

En el sitio, toca un número y se abre su clase.

1. Torreta y shooter: [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java), [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java), [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java)
2. Disparar en movimiento: [ShootingPhysics](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingPhysics.java), [ShootingTables](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingTables.java)
3. Intake: [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java), [ShakeFeeder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/ShakeFeeder.java)
4. Spindexer y atascos: [Spindexer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Spindexer.java), [RobotUnjam](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/RobotUnjam.java)
5. Visión: [VisionSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/VisionSubsystem.java)
6. Botones y subsistemas: [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java)
7. Cuándo dispara: [Superstructure](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Superstructure.java)
8. Ir solo a una posición: [Fast_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Fast_DriveToPose_cmd.java), [Precise_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Precise_DriveToPose_cmd.java), [PID_Autopilot_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/PID_Autopilot_cmd.java)
9. Números y posiciones: [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java), [TunerConstants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/generated/TunerConstants.java)
10. Autónomos: [Carpeta de PathPlanner](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/deploy/pathplanner)
11. Explicación a fondo: [Wiki del repositorio](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki): [subsistemas](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Subsystems), [comandos](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Commands), [visión](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Vision-and-Odometry)

### Controles del piloto

![Control del piloto de 2026, puerto 0. Stick izquierdo mueve, derecho gira. Start reinicia el frente. A frena con las llantas en X. B apunta las llantas hacia el stick. LB va rápido y RB con precisión a una posición guardada. Cruceta arriba va rápido a otra](img/copiloto26-es.png)

Va en el puerto 0 de la Driver Station. Start es un toque; lo demás funciona mientras lo presionas. [Imprime este control](img/copiloto26-es.png).

<!-- vista: detalle -->

| Botón | Qué hace |
|---|---|
| Sticks | Izquierdo mueve, derecho gira |
| Start | Reinicia el frente del robot |
| A | Frena con las llantas en X |
| B | Apunta las llantas hacia donde va el stick |
| LB | Va rápido a una posición guardada |
| RB | Va con precisión a una posición guardada |
| Cruceta arriba | Va rápido a otra posición guardada |

### Controles del operador

![Control del operador de 2026, puerto 1. LB es espera y RB es disparo: los dos siguen activos hasta que los presionas otra vez. Y dispara sin los seguros. X y Start giran el spindexer al revés. A sacude el intake. Stick izquierdo mueve la puntería. Cruceta: arriba escupe, izquierda sube el intake, abajo recoge](img/cooperador26-es.png)

Va en el puerto 1. LB, RB y cruceta izquierda son un toque; lo demás funciona mientras lo presionas. [Imprime este control](img/cooperador26-es.png).

<!-- vista: detalle -->

| Botón | Qué hace |
|---|---|
| LB | Activa o quita la espera: la torreta sigue el objetivo sin disparar |
| RB | Activa o quita el disparo |
| Y | Dispara sin esperar los seguros |
| X | Gira el spindexer al revés |
| A | Sacude el intake para soltar pelotas |
| Start | Gira el spindexer al revés, pero a diferencia de X no detiene el shooter ni el kicker |
| Stick izquierdo | Mueve la puntería hasta 10° a cada lado mientras dispara |
| Cruceta | Abajo recoge, arriba escupe, izquierda sube el intake |

![LB y RB prendidos siguen prendidos al deshabilitar. Al habilitar otra vez, la torreta se mueve, el shooter gira, el robot puede disparar y el intake baja. Manos fuera. Quita LB y RB antes de deshabilitar o reinicia el código](img/comueve-es.png)

<!-- vista: peligro -->

> **Se puede mover solo.** Según el código, LB y RB siguen activos al deshabilitar: al habilitar otra vez, la torreta se mueve, el shooter gira y puede disparar. Quítalos antes de deshabilitar o reinicia el código. El intake baja al habilitar y al soltar A o Start. Manos fuera.

### La idea que vale la pena copiar

La pelota solo sale cuando la torreta está a menos de 2° del objetivo y el shooter ya llegó a su velocidad.

![Compuerta con dos condiciones: torreta a menos de 2 grados y shooter a su velocidad. Si falta una, la pelota espera. Con las dos, sale](img/copuerta-es.png)

```java
boolean shooterReady = shooter.isReadyToFire();
boolean turretLocked = Math.abs(getErrorDegrees()) < 2.0;

if (shooterReady) {
    hasSpunUp = true;
}
boolean locked = turretLocked && hasSpunUp;

if (locked) {
    kicker.Kick(0.85);
    spindexer.SpinCW();
    leds.RTF();
}
```

![Tres notas: Start gira el spindexer al revés pero no sacude el intake; el climber estaba apagado en Laguna; en el dashboard, Auto Mode empieza en None, sin autónomo](img/conotas-es.png)

- **Start no sacude el intake.** En el código de Laguna, `RobotUnjam` crea esa acción pero nunca la corre. En 2027 Preseason el código sí la corre, pero no lo hemos confirmado en un robot.
- **El climber estaba desactivado en Laguna.** Su código sí está en el repositorio.
- **Elige el autónomo.** Está en el dashboard, en **Auto Mode**. Si no tocas nada, queda en **None** y el robot no corre ningún autónomo. Elige uno antes de cada partido.

<!-- menu: 2025 Reefscape -->

## 2025: Reefscape

Un elevador con garra para poner coral en los cuatro niveles y quitar algas, con dos Limelight para alinearse al arrecife.

![Altura del elevador de 2025 en cada nivel, en vueltas de motor](img/elevador-es.png)

Posiciones reales del código, en vueltas del motor izquierdo. El derecho usa casi los mismos números en negativo.

### Dónde está cada cosa

![Robot de 2025 frente al arrecife con un número en cada pieza: 1 elevador y garra, 2 anotar coral, 3 algas, 4 alinearse, 5 climber y embudo, 6 swerve. Abajo, lo que solo está en el código: 7 botones, 8 números, 9 autónomos](img/codonde25-es.png)

En el sitio, toca un número y se abre su clase.

1. Elevador y garra: [Elevator](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Elevator.java), [Claw](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Claw.java)
2. Anotar coral: [ScoreCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/ScoreCoral.java), [FeedCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedCoral.java)
3. Algas: [FeedAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedAlgae.java), [PickAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/PickAlgae.java), [Net](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Net.java)
4. Alinearse al arrecife: [AlignLeft](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignLeft.java), [AlignCenter](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignCenter.java), [AlignRight](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignRight.java)
5. Climber y embudo: [Climber](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Climber.java), [Embudo](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Embudo.java), [Climb](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Climb.java)
6. Swerve: [Swerve](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Swerve.java), [SwerveModule](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/SwerveModule.java)
7. Botones y subsistemas: [RobotContainer](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/RobotContainer.java)
8. Números y posiciones: [Constants](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/Constants.java)
9. Autónomos: [Carpeta de PathPlanner](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/deploy/pathplanner)

### Controles del piloto

![Control del piloto de 2025, puerto 0. Stick izquierdo mueve, derecho gira. Back reinicia el giroscopio. Start usa el frente del robot mientras lo presionas. X, Y y B alinean a la izquierda, al centro o a la derecha del arrecife. LB sube el climber y RB lo mueve en reversa](img/copiloto25-es.png)

Va en el puerto 0. [Imprime este control](img/copiloto25-es.png).

<!-- vista: detalle -->

| Botón | Qué hace |
|---|---|
| Sticks | Izquierdo mueve, derecho gira |
| Back | Reinicia el giroscopio |
| Start | Mientras lo presionas, maneja según el frente del robot |
| X, Y, B | Se alinea a la izquierda, al centro o a la derecha del arrecife |
| LB, RB | Climber: LB sube, RB va en reversa |

### Controles del operador

![Control del operador de 2025, puerto 1. A, B, Y y X anotan coral en L1, L2, L3 y L4. LB quita alga alta y RB baja. Cruceta: arriba recoge alga, izquierda suelta coral, derecha recibe coral, abajo suelta alga. Back aprieta la garra y Start anota en la red. Al presionar los sticks, el derecho baja el elevador y el izquierdo pone los encoders del elevador en cero](img/cooperador25-es.png)

Va en el puerto 1. [Imprime este control](img/cooperador25-es.png).

<!-- vista: detalle -->

| Botón | Qué hace |
|---|---|
| A, B, Y, X | Anota coral en L1, L2, L3 o L4 |
| RB, LB | Quita alga baja o alta |
| Cruceta | Derecha recibe coral, izquierda lo suelta, arriba recoge alga, abajo la suelta |
| Start, Back | Start anota en la red, Back aprieta la garra |
| Presionar sticks | Derecho baja el elevador, izquierdo pone sus encoders en cero |

![RobotContainer tiene escrito new PathPlannerAuto("AUTO 2"), así que siempre corre el mismo. Para cambiarlo: cambia el nombre y vuelve a subir el código](img/coauto2-es.png)

> En esta versión el autónomo está fijo en el código: siempre corre **AUTO 2**. Para usar otro hay que cambiarlo en RobotContainer y volver a subir el código.

<!-- menu: 2024 Ocelote -->

## 2024: Ocelote

Un robot para Crescendo con feeder, shooter y una Limelight para apuntar al speaker.

![Ocelote2024 se guardó el 28 de febrero y le faltan Laguna y Bayou. Offseason2024 es de octubre, con climber, luces y tiros largos: estudia esta](img/coocelote-es.png)

- **[Ocelote2024](https://github.com/Panteras2283/Ocelote2024).** La única versión guardada es del 28 de febrero, antes de Laguna y Bayou. Los cambios de esos regionales no están en GitHub.
- **[Offseason2024](https://github.com/Panteras2283/Offseason2024).** La versión de octubre, terminada un día antes del Mexico All-Star en León. Agrega climber, luces y tiros de larga distancia. Es la mejor para estudiar.

<!-- menu: Qué cambió -->

## Qué cambió de un año a otro

![Tres columnas, 2024, 2025 y 2026: el swerve pasa de una plantilla a uno generado con Phoenix Tuner X; la visión, de una Limelight a saber dónde está; la lógica, de un comando por botón a un cerebro para todo; los autónomos, de fijos a elegidos en el dashboard; y la versión de WPILib de cada año](img/cocambio-es.png)

<!-- vista: detalle -->

|  | 2024 | 2025 | 2026 |
|---|---|---|---|
| Swerve | Plantilla BaseTalonFXSwerve | Plantilla BaseTalonFXSwerve | Generado con Phoenix Tuner X |
| Visión | Una Limelight para apuntar | Dos Limelight para alinearse | Limelight y Arducam para saber dónde está en la cancha |
| Lógica | Un comando por botón | Un comando por botón | Una máquina de estados coordina todo |
| Autónomos | PathPlanner | PathPlanner, fijo en el código | PathPlanner, se elige en el dashboard |
| WPILib | 2024.1.1 | 2025.2.1 | 2026.2.1 |

<!-- menu: Abrirlo -->

## Ábrelo en tu laptop

![Cuatro pasos: el botón Code y la dirección HTTPS; Ctrl, Shift y P con Git: Clone; la carpeta de adentro de cada año; y el WPILib del mismo año que el código](img/coabrir-es.png)

1. **Copia el enlace.** En el repositorio de GitHub, haz clic en **Code** y copia la dirección HTTPS.
2. **Clónalo.** En WPILib VS Code, presiona `Ctrl+Shift+P`, elige **Git: Clone** y pega la dirección.
3. **Abre la carpeta de adentro.** El proyecto está un nivel abajo: `SwerveWithPathPlanner` en 2026, `Panteras FRC 2025` en 2025 y `Bobot2024` en 2024. Si abres la de afuera, WPILib no lo reconoce.
4. **Usa el WPILib de ese año.** El código de 2026 se compila con WPILib 2026. Puedes tener varios años instalados a la vez.

> ¿Es tu primera vez? Sigue la guía de [tu primer día](../primer-dia/index.md). Este código es para roboRIO. No funciona en [Systemcore](../systemcore/index.md) sin pasarlo a WPILib 2027.

<!-- menu: Más código -->

## Pretemporada y pruebas

![Seis repositorios: Hurakán con AdvantageKit, donde el 6328 se cambia por 2283; Systemcore, en borrador y sin probar en un robot; Laguna con QuestNav sin conectar; elevador, garra y swerve; base con visión y pruebas; y un programa que prueba motores](img/coextra-es.png)

- **[2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit).** Pretemporada 2027, terminada en diciembre de 2026. Los mecanismos de Hurakán reescritos con AdvantageKit. El swerve ya se simula; las clases para simular los mecanismos existen, pero falta conectarlas. Todavía usa WPILib 2026 y el número de equipo 6328 de la plantilla: cámbialo antes de subirlo a un robot. No tiene los autónomos, las luces ni el climber de Hurakán.
- **[Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2).** El mismo robot para Systemcore, con WPILib 2027.1 beta y todos los mecanismos simulados. Está en un pull request en borrador y nadie lo ha probado en un robot. Aún no tiene autónomos, porque PathPlanner no ha salido para esa versión.
- **[2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason).** El código de Laguna con una clase de QuestNav, que ubica el robot con un visor Meta Quest. Todavía no está conectada.
- **[2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26).** Pretemporada 2025-2026. Elevador y garra con el swerve nuevo de CTRE.
- **[2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner).** La base de swerve de 2026 con PathPlanner, visión y un intake y shooter de prueba.
- **[2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester).** Un programa sencillo para probar motores y mecanismos.

¿No sabes cuál abrir? Los [mapas](../mapas/index.md) comparan todos los repositorios.
