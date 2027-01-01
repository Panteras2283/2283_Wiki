# Maps: where everything is

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/mapas/)

Which repository to open, which motor each ID is, and which wiki page answers your question.

<!-- menu: What to open -->

## Which code do I open?

![Which controller is on the robot? With roboRIO and WPILib 2026: 2026 Rebuilt Laguna, which competed, or 2027 Preseason, for new code. With Systemcore and WPILib 2027: Systemcore_Playground, a draft not tested on a robot](img/maabre-en.png)

Start from the controller on the robot. Projects for one don’t work on the other.

![Laguna: roboRIO, WPILib 2026.2.1, folder SwerveWithPathPlanner. 2027 Preseason: roboRIO, WPILib 2026.2.1, folder AdvantageKit_TalonFXSwerveTemplate, change 6328 to 2283. Systemcore_Playground: Systemcore, WPILib 2027.1 beta, draft](img/maproyectos-en.png)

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
- **Careful:** it has team number 6328. [Change it](#change-the-team-number) before you deploy.

### Systemcore_Playground

Open it to try Systemcore. It’s a draft and nobody has tested it on a robot.

- **Repository:** the 2027 Preseason one, in [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2)
- **Folder:** `Systemcore_Playground`
- **WPILib:** 2027.1 beta, for Systemcore

### Open the inner folder

![Wrong: opening the outer folder, 2283_2026_Rebuilt_Laguna. Right: opening the inner one, SwerveWithPathPlanner, which holds build.gradle, gradlew and src](img/macarpeta-en.png)

> Always open the inner folder. If you open the outer one, WPILib doesn’t recognize the project. The [useful commands](../comandos/index.md) run there too.

### Change the team number

Do it in 2027 Preseason before you deploy. It comes with 6328.

![Three steps: press Ctrl, Shift and P; pick WPILib: Set Team Number; change 6328 to 2283](img/maequipo-en.png)

1. **Open the command search.** Press `Ctrl+Shift+P`.
2. **Find the command.** Pick **WPILib: Set Team Number**.
3. **Type ours.** It’s 2283.

<!-- menu: Repositories -->

## Every repository

### Robots that competed

![2026: Hurakán, with a turret. 2025: elevator, claw and air tank. 2024: shooter. Later in 2024: shooter, climber and lights](img/marobots-en.png)

- [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna): Hurakán, 2026. Folder `SwerveWithPathPlanner`.
- [2283-FRC-2025](https://github.com/Panteras2283/2283-FRC-2025): elevator, claw and pneumatics, 2025. Folder `Panteras FRC 2025`.
- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): the 2024 robot in February, before it competed. Folder `Bobot2024`.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): the 2024 one with a climber and lights. Folder `BaseTalonFXSwerve-main`. It has team number 364, from the template.

### To learn and try things

![Hurakán with its data in charts; Hurakán with a QuestNav headset not connected; a swerve with a camera, intake and shooter; an elevator with a claw](img/maaprender-en.png)

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): Hurakán’s mechanisms with AdvantageKit. Folder `AdvantageKit_TalonFXSwerveTemplate`.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): Laguna’s code with a QuestNav class, not connected yet. Folder `SwerveWithPathPlanner`.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): a swerve with vision and a test intake and shooter. Folder `SwerveWithPathPlanner`.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): an elevator and a claw with CTRE’s swerve. Folder `SwerveWithPathPlanner`.

### Tools

![Three motors with a slider each; 6 by 6 button box with lights; web page with a chart; this wiki](img/maherramientas-en.png)

- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): runs up to three motors from the dashboard, no programming. Folder `2026_Prototype_Tester`.
- [2283_USB_ButtonMatrix](https://github.com/Panteras2283/2283_USB_ButtonMatrix): the 6 × 6 USB button box with lights, for Arduino. Folder `2283USB_Launchpad`.
- [2283_TuningWizard_V1](https://github.com/Panteras2283/2283_TuningWizard_V1): a web page to find gains. Open `index.html`.
- [2283_Wiki](https://github.com/Panteras2283/2283_Wiki): this wiki.

![You press A and the motors start. You let go of A and they keep turning. You press B or disable and they stop](img/maprueba-en.png)

<!-- vista: peligro -->

> **The Prototype Tester moves motors.** A starts them and, going by its code, letting go of A doesn’t stop them: press B or disable. Clamp the prototype down and keep hands away.

### Don’t use these anymore

![Robot with two turrets; swerve with IDs 3, 1, 7 and 5; code missing a file; empty folder](img/maviejos-en.png)

- [2283_2026_RobotCode_Beta](https://github.com/Panteras2283/2283_2026_RobotCode_Beta): the first idea, with two turrets and another chassis.
- [2283_2026_Hurakkan_AdvantageKit](https://github.com/Panteras2283/2283_2026_Hurakkan_AdvantageKit): swerve only, and with another chassis’s IDs, not Hurakán’s.
- [2283_2026_Offseason_AdvantageKit](https://github.com/Panteras2283/2283_2026_Offseason_AdvantageKit): left half done and missing a class, so it doesn’t build. 2027 Preseason replaces it.
- [PRETEMPORADA](https://github.com/Panteras2283/PRETEMPORADA): empty.

<!-- menu: CAN -->

## Which motor is each ID

![Hurakán from above: swerve IDs in each corner, gyro in the center and the mechanisms on the other bus](../can/img/robot-en.png)

In each corner, the first number is the drive motor, the second is the steer motor and E is the encoder. The positions don’t show where the wire runs.

![Motor 27 is 27 with roboRIO and with Systemcore. A blue ID, like 27, shows up in Phoenix Tuner X. A red one, like 32, in REV Hardware Client 2](img/maids-en.png)

### The IDs don’t change with Systemcore

Laguna, 2027 Preseason and Systemcore_Playground use the same 23. Only where the mechanisms plug in changes.

### The color says which program to use

Blue shows up in Phoenix Tuner X. On Systemcore, use Phoenix Tuner X Preview. Red shows up in REV Hardware Client 2. If you look in the wrong one, the motor seems to be missing.

The full table is in the [CAN](../can/index.md#hurakans-map) guide.

<!-- menu: The code -->

## From Laguna to 2027

In 2027 each mechanism has its own folder.

### What’s in a mechanism’s folder

![The turret folder: Turret is told where to aim; TurretIOReal talks to motor 25 on the robot; TurretIOSim simulates it on your laptop; TurretConstants holds the IDs and gains](img/mamecanismo-en.png)

Inside, `Real` talks to the motors, `Sim` simulates them and `Constants` holds the IDs and gains.

### What simulates today

![In 2027 Preseason the swerve simulates, the mechanisms don’t. In Systemcore_Playground both do](img/masimula-en.png)

In 2027 Preseason the mechanisms’ `Sim` classes aren’t connected yet: only the swerve simulates. In Systemcore_Playground they all do.

### Where each file went

![From the Laguna class to the 2027 Preseason folder, row by row; the same data is in the table below](img/mamapa27-en.png)

<!-- vista: detalle -->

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

### What 2027 Preseason doesn’t have

![It doesn’t have Hurakán’s autos, lights or a climber](img/mafalta-en.png)

<!-- vista: no -->

- Hurakán’s autos.
- Lights.
- Climber.

[Open its folders on GitHub](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/tree/main/AdvantageKit_TalonFXSwerveTemplate/src/main/java/frc/robot).

<!-- menu: The wiki -->

## Which page do I need?

![Tap what you need: program, something fails on the robot, power and wires, building the robot, competition day](img/maindice-en.png)

### I want to program

![Laptop with code, a command, the controller and its buttons, a tuning chart, Systemcore turned on, a laptop connected to the robot and a sheet with a pencil](img/maprograma-en.png)

- [Program for the first time](../primer-dia/index.md): First day
- [Copy a command](../comandos/index.md): Useful commands
- [See what each button does](../codigo/index.md#2026-hurakan): Code: 2026
- [Find kP and kV](../ajuste/index.md): Tuning
- [Turn Systemcore on for the first time](../systemcore/index.md#first-boot-from-box-to-enabled): Systemcore: first boot
- [Connect the laptop to the robot](../systemcore/index.md#you-can-test-without-a-robot-radio): Systemcore: connect
- [Correct this wiki](../contribuir.md): Contribute

### Something fails on the robot

![A motor missing from the bus, a motor with a green or orange light, a robot whose voltage drops, a cut power wire and a radio with no connection](img/mafalla-en.png)

- [Know why a motor doesn’t show up](../can/index.md#find-the-fault): CAN: find the fault
- [Know what a motor’s light means](../can/index.md#what-you-see-and-what-it-means): CAN: symptoms
- [Know why the robot is jerky](../electronica/brownout/index.md#the-robot-is-jerky-check-in-this-order): Brownout: jerky robot
- [Find an electrical fault](../electronica/diagnostico/index.md): Diagnosis
- [Find out why the radio won’t connect](../electronica/radio/index.md#it-wont-connect-answer-one-question-at-a-time): Radio: it won’t connect

### Power and wires

![Volts, amps and ohms; three wire sizes; a cut wire; a terminal and a soldering iron; the multimeter on the battery; the multimeter on a wire; a multimeter](img/macorriente-en.png)

- [Understand volts, amps and ohms](../electronica/basico/index.md): The basics
- [Pick a wire](../cables/index.md#which-wire-goes-where): Wiring: wire size
- [Fix a cut wire](../cables/index.md#repair-a-damaged-wire): Wiring: repair
- [Crimp or solder a wire](../electronica/conectores/index.md): Connectors
- [Measure voltage for the first time](../electronica/voltaje/index.md): Measure voltage
- [Measure resistance for the first time](../electronica/resistencia/index.md): Measure resistance
- [Use the multimeter](../electronica/multimetro/index.md): Multimeter

### I’m building the robot

![The robot and its parts; a motor and its wires; PDH, CANcoder, Pigeon and Wago; light sensor and LEDs; tank and cylinder; a camera; the radio; a drill](img/maarma-en.png)

- [See everything on the robot](../electronica/robot/index.md): The whole robot
- [Wire a motor or see its limit](../electronica/motores/index.md): Motors
- [Wire the PDH, a CANcoder, the Pigeon or a Wago](../electronica/componentes/index.md): Components
- [Pick a sensor or add LEDs](../electronica/sensores/index.md): Sensors and LEDs
- [Use cylinders and compressed air](../electronica/neumatica/index.md): Pneumatics
- [Power a camera](../electronica/camaras/index.md): Cameras
- [Connect or set up the radio](../electronica/radio/index.md): Radio
- [Pick a drill](../tornillos/index.md#which-drill-to-use): Screws: drills

### Competition day

![A checked list next to the robot, a broken bumper with a wrench and a charged battery](img/macompite-en.png)

- [Check the robot between matches](../pits/index.md#before-every-match): Pit checklist
- [Know what to do when something breaks](../pits/index.md#something-broke): Pit: something broke
- [Charge or test a battery](../baterias/index.md): Batteries

### Editing it with AI?

Do you use Claude or another AI to edit the wiki? Ask it to read `CLAUDE.md` and `MAP.md` first, in the root of the repository.
