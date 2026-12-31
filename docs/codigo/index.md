# Código de competencia

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/codigo/)

El código de nuestros robots por temporada, con enlaces directos a cada mecanismo, los controles y los autónomos. Los enlaces de 2026 y 2025 abren la versión de competencia, no los cambios que se hicieron después.

<!-- menu: Rápido -->

## Abre el código en un clic

| Temporada | Código | En el navegador | Regionales |
|---|---|---|---|
| 2026 Hurakán | [Versión de Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner) | [Abrir 2026](https://github.dev/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27) | Laguna: lugar 9, 9-6 |
| 2025 Reefscape | [Versión de León](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025), [antes de Monterrey](https://github.com/Panteras2283/2283-FRC-2025/tree/78dde2dbfe8c5e0d4ad2c77b9803076673b0e955) | [Abrir 2025](https://github.dev/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53) | Monterrey: lugar 16, 6-6. León: lugar 5, 10-8, finalistas |
| 2024 Ocelote | [Versión de febrero](https://github.com/Panteras2283/Ocelote2024/tree/main/Bobot2024) | [Abrir 2024](https://github.dev/Panteras2283/Ocelote2024) | Laguna: lugar 26, 7-8. Bayou: lugar 34, 4-7 |

El editor en el navegador es VS Code completo, con búsqueda en todos los archivos. Pide iniciar sesión en GitHub. La versión de Laguna es la última que se subió durante el regional, y la de León se subió diez días después. Resultados de [The Blue Alliance](https://www.thebluealliance.com/team/2283/history).

<!-- menu: 2026 Hurakán -->

## 2026: Hurakán

Recoge pelotas del piso, las ordena en un spindexer y las dispara con una torreta que apunta sola, incluso con el robot en movimiento.

![Camino de la pelota en Hurakán: intake, spindexer, kicker y torreta](img/hurakan-es.png)

El camino de la pelota y el ID de CAN de cada motor. El dibujo no está a escala.

![Hurakán en la cancha del Regional Laguna 2026](img/hurakan-foto.jpg)

### Dónde está cada cosa

| Qué buscas | Dónde está |
|---|---|
| Botones y subsistemas | [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java) |
| Cuándo dispara | [Superstructure](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Superstructure.java) |
| Disparar en movimiento | [ShootingPhysics](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingPhysics.java), [ShootingTables](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingTables.java) |
| Torreta y shooter | [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java), [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java), [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java) |
| Intake | [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java), [ShakeFeeder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/ShakeFeeder.java) |
| Spindexer y atascos | [Spindexer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Spindexer.java), [RobotUnjam](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/RobotUnjam.java) |
| Visión | [VisionSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/VisionSubsystem.java) |
| Ir solo a una posición | [Fast_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Fast_DriveToPose_cmd.java), [Precise_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Precise_DriveToPose_cmd.java), [PID_Autopilot_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/PID_Autopilot_cmd.java) |
| Números y posiciones | [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java), [TunerConstants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/generated/TunerConstants.java) |
| Autónomos | [Carpeta de PathPlanner](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/deploy/pathplanner) |
| Explicación a fondo | [Wiki del repositorio](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki): [subsistemas](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Subsystems), [comandos](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Commands), [visión](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Vision-and-Odometry) |

### Controles del piloto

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

<!-- vista: peligro -->

> **Se puede mover solo.** Según el código, LB y RB siguen activos al deshabilitar: al habilitar otra vez, la torreta se mueve, el shooter gira y puede disparar. Quítalos antes de deshabilitar o reinicia el código. El intake baja al habilitar y al soltar A o Start. Manos fuera.

### La idea que vale la pena copiar

La pelota solo sale cuando la torreta está a menos de 2° del objetivo y el shooter ya llegó a su velocidad:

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

> **Start no sacude el intake.** En el código de Laguna, `RobotUnjam` crea esa acción pero nunca la corre. En 2027 Preseason el código sí la corre, pero no lo hemos confirmado en un robot.

> El código del climber está en el repositorio, pero estaba desactivado en Laguna. Los autónomos se eligen en el dashboard, en **Auto Mode**. Elige uno antes de cada partido.

<!-- menu: 2025 Reefscape -->

## 2025: Reefscape

Un elevador con garra para poner coral en los cuatro niveles y quitar algas, con dos Limelight para alinearse al arrecife.

![Altura del elevador de 2025 en cada nivel, en vueltas de motor](img/elevador-es.png)

Posiciones reales del código, en vueltas del motor izquierdo. El derecho usa casi los mismos números en negativo.

### Dónde está cada cosa

| Qué buscas | Dónde está |
|---|---|
| Botones y subsistemas | [RobotContainer](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/RobotContainer.java) |
| Elevador y garra | [Elevator](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Elevator.java), [Claw](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Claw.java) |
| Anotar coral | [ScoreCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/ScoreCoral.java), [FeedCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedCoral.java) |
| Algas | [FeedAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedAlgae.java), [PickAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/PickAlgae.java), [Net](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Net.java) |
| Alinearse al arrecife | [AlignLeft](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignLeft.java), [AlignCenter](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignCenter.java), [AlignRight](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignRight.java) |
| Climber y embudo | [Climber](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Climber.java), [Embudo](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Embudo.java), [Climb](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Climb.java) |
| Swerve | [Swerve](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Swerve.java), [SwerveModule](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/SwerveModule.java) |
| Números y posiciones | [Constants](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/Constants.java) |
| Autónomos | [Carpeta de PathPlanner](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/deploy/pathplanner) |

### Controles del piloto

| Botón | Qué hace |
|---|---|
| Sticks | Izquierdo mueve, derecho gira |
| Back | Reinicia el giroscopio |
| Start | Mientras lo presionas, maneja según el frente del robot |
| X, Y, B | Se alinea a la izquierda, al centro o a la derecha del arrecife |
| LB, RB | Climber: LB sube, RB va en reversa |

### Controles del operador

| Botón | Qué hace |
|---|---|
| A, B, Y, X | Anota coral en L1, L2, L3 o L4 |
| RB, LB | Quita alga baja o alta |
| Cruceta | Derecha recibe coral, izquierda lo suelta, arriba recoge alga, abajo la suelta |
| Start, Back | Start anota en la red, Back aprieta la garra |
| Presionar sticks | Derecho baja el elevador, izquierdo pone sus encoders en cero |

> En esta versión el autónomo está fijo en el código: siempre corre **AUTO 2**. Para usar otro hay que cambiarlo en RobotContainer y volver a subir el código.

<!-- menu: 2024 Ocelote -->

## 2024: Ocelote

Un robot para Crescendo con feeder, shooter y una Limelight para apuntar al speaker.

- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): la única versión guardada es del 28 de febrero, antes de Laguna y Bayou. Los cambios de esos regionales no están en GitHub.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): la versión de octubre, terminada un día antes del Mexico All-Star en León. Agrega climber, luces y tiros de larga distancia. Es la mejor para estudiar.

<!-- menu: Qué cambió -->

## Qué cambió de un año a otro

|  | 2024 | 2025 | 2026 |
|---|---|---|---|
| Swerve | Plantilla BaseTalonFXSwerve | Plantilla BaseTalonFXSwerve | Generado con Phoenix Tuner X |
| Visión | Una Limelight para apuntar | Dos Limelight para alinearse | Limelight y Arducam para saber dónde está en la cancha |
| Lógica | Un comando por botón | Un comando por botón | Una máquina de estados coordina todo |
| Autónomos | PathPlanner | PathPlanner, fijo en el código | PathPlanner, se elige en el dashboard |
| WPILib | 2024.1.1 | 2025.2.1 | 2026.2.1 |

<!-- menu: Abrirlo -->

## Ábrelo en tu laptop

1. **Copia el enlace.** En el repositorio de GitHub, haz clic en **Code** y copia la dirección HTTPS.
2. **Clónalo.** En WPILib VS Code, presiona `Ctrl+Shift+P`, elige **Git: Clone** y pega la dirección.
3. **Abre la carpeta de adentro.** El proyecto está un nivel abajo: `SwerveWithPathPlanner` en 2026, `Panteras FRC 2025` en 2025 y `Bobot2024` en 2024. Si abres la de afuera, WPILib no lo reconoce.
4. **Usa el WPILib de ese año.** El código de 2026 se compila con WPILib 2026. Puedes tener varios años instalados a la vez.

> ¿Es tu primera vez? Sigue la guía de [tu primer día](../primer-dia/index.md). Este código es para roboRIO. No funciona en [Systemcore](../systemcore/index.md) sin pasarlo a WPILib 2027.

<!-- menu: Más código -->

## Pretemporada y pruebas

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): pretemporada 2027, terminada en diciembre de 2026. Los mecanismos de Hurakán reescritos con AdvantageKit. El swerve ya se simula; las clases para simular los mecanismos existen, pero falta conectarlas. Todavía usa WPILib 2026 y el número de equipo 6328 de la plantilla: cámbialo antes de subirlo a un robot. No tiene los autónomos, las luces ni el climber de Hurakán.
- [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2): el mismo robot para Systemcore, con WPILib 2027.1 beta y todos los mecanismos simulados. Está en un pull request en borrador y nadie lo ha probado en un robot. Aún no tiene autónomos, porque PathPlanner no ha salido para esa versión.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): el código de Laguna con una clase de QuestNav, que ubica el robot con un visor Meta Quest. Todavía no está conectada.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): pretemporada 2025-2026. Elevador y garra con el swerve nuevo de CTRE.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): la base de swerve de 2026 con PathPlanner, visión y un intake y shooter de prueba.
- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): un programa sencillo para probar motores y mecanismos.

¿No sabes cuál abrir? Los [mapas](../mapas/index.md) comparan todos los repositorios.
