# Maps: where everything is

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/mapas/)

Which repository to open, which motor each ID is, and which wiki page answers your question.

<!-- menu: What to open -->

## Which code do I open?

![With roboRIO: Laguna or 2027 Preseason. With Systemcore: Systemcore_Playground, which is still a draft](img/cualrepo-en.png)

Start from the controller on the robot. Projects for one don’t work on the other.

### Hurakán at Laguna

Open it to see what competed in March 2026.

- **Repository:** [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna)
- **Folder:** `SwerveWithPathPlanner`
- **WPILib:** 2026.2.1, for roboRIO
- **Exact version from the regional:** [March 28](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner). `main` has small later changes.

### 2027 Preseason

Open it to write new code.

- **Repository:** [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit)
- **Folder:** `AdvantageKit_TalonFXSwerveTemplate`
- **WPILib:** 2026.2.1, for roboRIO
- **Careful:** it has team number 6328. Change it before you deploy, with `Ctrl+Shift+P`, **WPILib: Set Team Number**.

### Systemcore_Playground

Open it to try Systemcore. It’s a draft and nobody has tested it on a robot.

- **Repository:** the 2027 Preseason one, in [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2)
- **Folder:** `Systemcore_Playground`
- **WPILib:** 2027.1 beta, for Systemcore

> Always open the inner folder. If you open the outer one, WPILib doesn’t recognize the project. The [useful commands](../comandos/index.md) run there too.

<!-- menu: Repositories -->

## Every repository

### Robots that competed

- [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna): Hurakán, 2026. Folder `SwerveWithPathPlanner`.
- [2283-FRC-2025](https://github.com/Panteras2283/2283-FRC-2025): elevator, claw and pneumatics, 2025. Folder `Panteras FRC 2025`.
- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): the 2024 robot in February, before it competed. Folder `Bobot2024`.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): the 2024 one with a climber and lights. Folder `BaseTalonFXSwerve-main`. It has team number 364, from the template.

### To learn and try things

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): Hurakán’s mechanisms with AdvantageKit. Folder `AdvantageKit_TalonFXSwerveTemplate`.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): Laguna’s code with a QuestNav class, not connected yet. Folder `SwerveWithPathPlanner`.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): a swerve with vision and a test intake and shooter. Folder `SwerveWithPathPlanner`.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): an elevator and a claw with CTRE’s swerve. Folder `SwerveWithPathPlanner`.

### Tools

- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): runs up to three motors from the dashboard, no programming. Folder `2026_Prototype_Tester`.
- [2283_USB_ButtonMatrix](https://github.com/Panteras2283/2283_USB_ButtonMatrix): the 6 × 6 USB button box with lights, for Arduino. Folder `2283USB_Launchpad`.
- [2283_TuningWizard_V1](https://github.com/Panteras2283/2283_TuningWizard_V1): a web page to find gains. Open `index.html`.
- [2283_Wiki](https://github.com/Panteras2283/2283_Wiki): this wiki.

<!-- vista: peligro -->

> **The Prototype Tester moves motors.** A starts them and, going by its code, letting go of A doesn’t stop them: press B or disable. Clamp the prototype down and keep hands away.

### Don’t use these anymore

- [2283_2026_RobotCode_Beta](https://github.com/Panteras2283/2283_2026_RobotCode_Beta): the first idea, with two turrets and another chassis.
- [2283_2026_Hurakkan_AdvantageKit](https://github.com/Panteras2283/2283_2026_Hurakkan_AdvantageKit): swerve only, and with another chassis’s IDs, not Hurakán’s.
- [2283_2026_Offseason_AdvantageKit](https://github.com/Panteras2283/2283_2026_Offseason_AdvantageKit): left half done and missing a class, so it doesn’t build. 2027 Preseason replaces it.
- [PRETEMPORADA](https://github.com/Panteras2283/PRETEMPORADA): empty.

<!-- menu: CAN -->

## Which motor is each ID

![Hurakán from above: swerve IDs in each corner, gyro in the center and the mechanisms on the other bus](../can/img/robot-en.png)

In each corner, the first number is the drive motor, the second is the steer motor and E is the encoder. The positions don’t show where the wire runs.

### The IDs don’t change with Systemcore

Laguna, 2027 Preseason and Systemcore_Playground use the same 23. Only where the mechanisms plug in changes.

### The color says which program to use

Blue shows up in Phoenix Tuner X. On Systemcore, use Phoenix Tuner X Preview. Red shows up in REV Hardware Client 2. If you look in the wrong one, the motor seems to be missing.

The full table is in the [CAN](../can/index.md#hurakans-map) guide.

<!-- menu: The code -->

## From Laguna to 2027

In 2027 each mechanism has its own folder. Inside, `Real` talks to the motors, `Sim` simulates them and `Constants` holds the IDs and gains. In 2027 Preseason the mechanisms’ `Sim` classes aren’t connected yet: only the swerve simulates. In Systemcore_Playground they all do.

| In Laguna | In 2027 Preseason |
|---|---|
| `RobotContainer` | `RobotContainer` |
| `Superstructure` | `superstructure/superstructure` |
| `TurretSubsystem` | `turret/` |
| `Shooter` | `shooter/` |
| `Kicker` | `kicker/` |
| `Spindexer` | `spindexer/` |
| `Intake` | `Intake/` |
| `CommandSwerveDrivetrain` | `drive/` |
| `VisionSubsystem` | `vision/` |
| `ShakeFeeder`, `RobotUnjam` | `commands/IntakeCommands` |
| `Constants` | Each mechanism’s `Constants` |
| `TunerConstants` | `generated/TunerConstants` |
| The mechanisms’ CAN port | `CanBuses`, only in Systemcore_Playground |

2027 Preseason doesn’t have Hurakán’s autos, lights or climber. [Open its folders on GitHub](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/tree/main/AdvantageKit_TalonFXSwerveTemplate/src/main/java/frc/robot).

<!-- menu: The wiki -->

## Which page do I need?

| I want to | Page |
|---|---|
| Program for the first time | [First day](../primer-dia/index.md) |
| Copy a command | [Useful commands](../comandos/index.md) |
| See what each button does | [Code: 2026](../codigo/index.md#2026-hurakan) |
| Know why a motor doesn’t show up | [CAN: find the fault](../can/index.md#find-the-fault) |
| Know what a motor’s light means | [CAN: symptoms](../can/index.md#what-you-see-and-what-it-means) |
| Find kP and kV | [Tuning](../ajuste/index.md) |
| Turn Systemcore on for the first time | [Systemcore: first boot](../systemcore/index.md#first-boot-from-box-to-enabled) |
| Connect the laptop to the robot | [Systemcore: connect](../systemcore/index.md#you-can-test-without-a-robot-radio) |
| Check the robot between matches | [Pit checklist](../pits/index.md#before-every-match) |
| Know what to do when something breaks | [Pit: something broke](../pits/index.md#something-broke) |
| Charge or test a battery | [Batteries](../baterias/index.md) |
| Know why the robot is jerky | [Brownout: jerky robot](../electronica/brownout/index.md#the-robot-is-jerky-check-in-this-order) |
| See everything on the robot | [The whole robot](../electronica/robot/index.md) |
| Find an electrical fault | [Diagnosis](../electronica/diagnostico/index.md) |
| Understand volts, amps and ohms | [The basics](../electronica/basico/index.md) |
| Wire a motor or see its limit | [Motors](../electronica/motores/index.md) |
| Use cylinders and compressed air | [Pneumatics](../electronica/neumatica/index.md) |
| Wire the PDH, a CANcoder, the Pigeon or a Wago | [Components](../electronica/componentes/index.md) |
| Pick a sensor or add LEDs | [Sensors and LEDs](../electronica/sensores/index.md) |
| Connect or set up the radio | [Radio](../electronica/radio/index.md) |
| Find out why the radio won’t connect | [Radio: it won’t connect](../electronica/radio/index.md#it-wont-connect-answer-one-question-at-a-time) |
| Power a camera | [Cameras](../electronica/camaras/index.md) |
| Measure voltage or resistance for the first time | [Measure voltage](../electronica/voltaje/index.md) and [Measure resistance](../electronica/resistencia/index.md) |
| Use the multimeter | [Multimeter](../electronica/multimetro/index.md) |
| Crimp or solder a wire | [Connectors](../electronica/conectores/index.md) |
| Pick a wire | [Wiring: wire size](../cables/index.md#which-wire-goes-where) |
| Fix a cut wire | [Wiring: repair](../cables/index.md#repair-a-damaged-wire) |
| Pick a drill | [Screws: drills](../tornillos/index.md#which-drill-to-use) |
| Correct this wiki | [Contribute](../contribuir.md) |

Do you use Claude or another AI to edit the wiki? Ask it to read `CLAUDE.md` and `MAP.md` first, in the root of the repository.
