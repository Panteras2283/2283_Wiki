# Competition robot code

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/codigo/)

Our robot code by season, with direct links to each mechanism, the controls and the autos. The 2026 and 2025 links open the competition version, not later changes.

<!-- menu: Quick look -->

## Open the code in one click

![Our three robots and their results: 2026 Hurakán, with a turret, rank 9 and 9-6 at Laguna; 2025 Reefscape, with an elevator, rank 16 and 6-6 at Monterrey, rank 5, 10-8 and finalists at León; 2024 Ocelote, with a tilting shooter, rank 26 and 7-8 at Laguna, rank 34 and 4-7 at Bayou](img/cotemporadas-en.png)

- **2026 Hurakán.** [Laguna version](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner). [Open 2026](https://github.dev/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27) in the browser. Laguna: rank 9, 9-6.
- **2025 Reefscape.** [León version](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025), [before Monterrey](https://github.com/Panteras2283/2283-FRC-2025/tree/78dde2dbfe8c5e0d4ad2c77b9803076673b0e955). [Open 2025](https://github.dev/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53) in the browser. Monterrey: rank 16, 6-6. León: rank 5, 10-8, finalists.
- **2024 Ocelote.** [February version](https://github.com/Panteras2283/Ocelote2024/tree/main/Bobot2024). [Open 2024](https://github.dev/Panteras2283/Ocelote2024) in the browser. Laguna: rank 26, 7-8. Bayou: rank 34, 4-7.

![Browser editor, github.dev: a magnifier searches every file for "kicker" and a button asks you to sign in](img/coeditor-en.png)

The browser editor is VS Code with search across every file. It asks you to sign in to GitHub. The Laguna version is the last one uploaded during the regional, and the León one was uploaded ten days after it. Results from [The Blue Alliance](https://www.thebluealliance.com/team/2283/history).

<!-- menu: 2026 Hurakán -->

## 2026: Hurakán

It picks balls up off the floor, feeds them through a spindexer and shoots them from a turret that aims itself, even while the robot is moving.

![Path of the ball through Hurakán: intake, spindexer, kicker and turret](img/hurakan-en.png)

The path of the ball and the CAN ID of each motor. The drawing is not to scale.

![Hurakán on the field at the 2026 Laguna Regional](img/hurakan-foto.jpg)

### Where everything is

![Hurakán with a number on each part: 1 turret and shooter, 2 shooting on the move, 3 intake, 4 spindexer, 5 vision. Below, what is only in the code: 6 buttons, 7 when it shoots, 8 driving to a position, 9 numbers, 10 autos, 11 explanation](img/codonde26-en.png)

On the website, tap a number to open its class.

1. Turret and shooter: [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java), [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java), [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java)
2. Shooting on the move: [ShootingPhysics](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingPhysics.java), [ShootingTables](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingTables.java)
3. Intake: [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java), [ShakeFeeder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/ShakeFeeder.java)
4. Spindexer and jams: [Spindexer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Spindexer.java), [RobotUnjam](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/RobotUnjam.java)
5. Vision: [VisionSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/VisionSubsystem.java)
6. Buttons and subsystems: [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java)
7. When it shoots: [Superstructure](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Superstructure.java)
8. Driving itself to a position: [Fast_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Fast_DriveToPose_cmd.java), [Precise_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Precise_DriveToPose_cmd.java), [PID_Autopilot_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/PID_Autopilot_cmd.java)
9. Numbers and positions: [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java), [TunerConstants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/generated/TunerConstants.java)
10. Autos: [PathPlanner folder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/deploy/pathplanner)
11. Full explanation: [Repo wiki](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki): [subsystems](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Subsystems), [commands](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Commands), [vision](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Vision-and-Odometry)

### Driver controls

![2026 driver controller, port 0. Left stick moves, right stick turns. Start resets which way is forward. A brakes with the wheels in an X. B points the wheels with the stick. LB drives fast and RB precisely to a saved position. D-pad up drives fast to another one](img/copiloto26-en.png)

It goes in port 0 of the Driver Station. Start is one press; everything else works while you hold it. [Print this controller](img/copiloto26-en.png).

<!-- vista: detalle -->

| Button | What it does |
|---|---|
| Sticks | Left moves, right turns |
| Start | Resets which way is forward |
| A | Brakes with the wheels in an X |
| B | Points the wheels where the stick points |
| LB | Drives fast to a saved position |
| RB | Drives precisely to a saved position |
| D-pad up | Drives fast to another saved position |

### Operator controls

![2026 operator controller, port 1. LB is idle and RB is shooting: both stay on until you press them again. Y shoots without the checks. X and Start run the spindexer backwards. A shakes the intake. The left stick nudges the aim. D-pad: up spits out, left raises the intake, down collects](img/cooperador26-en.png)

It goes in port 1. LB, RB and D-pad left are one press; everything else works while you hold it. [Print this controller](img/cooperador26-en.png).

<!-- vista: detalle -->

| Button | What it does |
|---|---|
| LB | Idle on or off: the turret tracks the target without shooting |
| RB | Shooting on or off |
| Y | Shoots without waiting for the checks |
| X | Runs the spindexer backwards |
| A | Shakes the intake to free balls |
| Start | Runs the spindexer backwards but, unlike X, doesn’t stop the shooter or kicker |
| Left stick | Nudges the aim up to 10° each way while shooting |
| D-pad | Down collects, up spits out, left raises the intake |

![LB and RB stay on when you disable. On enabling again the turret moves, the shooter spins, the robot can shoot and the intake drops. Hands off. Turn off LB and RB before you disable, or restart the code](img/comueve-en.png)

<!-- vista: peligro -->

> **It can move by itself.** Going by the code, LB and RB stay on when you disable: on enabling again the turret moves, the shooter spins and it can shoot. Turn them off before you disable, or restart the code. The intake goes down when you enable and when you let go of A or Start. Hands off.

### The idea worth reusing

A ball only leaves when the turret is within 2° of the target and the shooter has reached its speed.

![A gate with two conditions: turret within 2 degrees and shooter at its speed. If one is missing, the ball waits. With both, it leaves](img/copuerta-en.png)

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

![Three notes: Start runs the spindexer backwards but does not shake the intake; the climber was off at Laguna; on the dashboard, Auto Mode starts on None, no auto](img/conotas-en.png)

- **Start doesn’t shake the intake.** In the Laguna code, `RobotUnjam` creates that action but never runs it. In 2027 Preseason the code does run it, but we haven’t confirmed it on a robot.
- **The climber was turned off at Laguna.** Its code is in the repo.
- **Pick the auto.** It is on the dashboard, under **Auto Mode**. If you touch nothing it stays on **None** and the robot runs no auto. Pick one before every match.

<!-- menu: 2025 Reefscape -->

## 2025: Reefscape

An elevator with a claw that scores coral on all four levels and removes algae, with two Limelights to line up with the reef.

![Height of the 2025 elevator at each level, in motor rotations](img/elevador-en.png)

Real positions from the code, in rotations of the left motor. The right motor uses nearly the same numbers, negative.

### Where everything is

![2025 robot in front of the reef with a number on each part: 1 elevator and claw, 2 scoring coral, 3 algae, 4 lining up, 5 climber and funnel, 6 swerve. Below, what is only in the code: 7 buttons, 8 numbers, 9 autos](img/codonde25-en.png)

On the website, tap a number to open its class.

1. Elevator and claw: [Elevator](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Elevator.java), [Claw](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Claw.java)
2. Scoring coral: [ScoreCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/ScoreCoral.java), [FeedCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedCoral.java)
3. Algae: [FeedAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedAlgae.java), [PickAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/PickAlgae.java), [Net](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Net.java)
4. Lining up with the reef: [AlignLeft](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignLeft.java), [AlignCenter](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignCenter.java), [AlignRight](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignRight.java)
5. Climber and funnel: [Climber](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Climber.java), [Embudo](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Embudo.java), [Climb](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Climb.java)
6. Swerve: [Swerve](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Swerve.java), [SwerveModule](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/SwerveModule.java)
7. Buttons and subsystems: [RobotContainer](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/RobotContainer.java)
8. Numbers and positions: [Constants](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/Constants.java)
9. Autos: [PathPlanner folder](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/deploy/pathplanner)

### Driver controls

![2025 driver controller, port 0. Left stick moves, right stick turns. Back resets the gyro. Start uses the front of the robot while held. X, Y and B line up with the left, center or right of the reef. LB climbs and RB reverses the climber](img/copiloto25-en.png)

It goes in port 0. [Print this controller](img/copiloto25-en.png).

<!-- vista: detalle -->

| Button | What it does |
|---|---|
| Sticks | Left moves, right turns |
| Back | Resets the gyro |
| Start | While held, drives relative to the front of the robot |
| X, Y, B | Lines up with the left, center or right of the reef |
| LB, RB | Climber: LB climbs, RB reverses |

### Operator controls

![2025 operator controller, port 1. A, B, Y and X score coral on L1, L2, L3 and L4. LB removes high algae and RB low algae. D-pad: up picks up algae, left releases coral, right takes in coral, down releases algae. Back grips with the claw and Start scores in the net. Pressing the sticks: right lowers the elevator, left zeroes its encoders](img/cooperador25-en.png)

It goes in port 1. [Print this controller](img/cooperador25-en.png).

<!-- vista: detalle -->

| Button | What it does |
|---|---|
| A, B, Y, X | Scores coral on L1, L2, L3 or L4 |
| RB, LB | Removes low or high algae |
| D-pad | Right takes in coral, left releases it, up picks up algae, down releases it |
| Start, Back | Start scores in the net, Back grips with the claw |
| Stick clicks | Right lowers the elevator, left zeroes its encoders |

![RobotContainer has new PathPlannerAuto("AUTO 2") written in it, so it always runs the same one. To change it: edit the name and deploy again](img/coauto2-en.png)

> In this version the auto is fixed in the code: it always runs **AUTO 2**. To use another one you have to change it in RobotContainer and deploy again.

<!-- menu: 2024 Ocelote -->

## 2024: Ocelote

A Crescendo robot with a feeder, a shooter and one Limelight to aim at the speaker.

![Ocelote2024 was saved on February 28 and is missing Laguna and Bayou. Offseason2024 is from October, with climber, lights and long shots: study it](img/coocelote-en.png)

- **[Ocelote2024](https://github.com/Panteras2283/Ocelote2024).** The only saved version is from February 28, before Laguna and Bayou. Changes made at those regionals are not on GitHub.
- **[Offseason2024](https://github.com/Panteras2283/Offseason2024).** The October version, finished a day before the Mexico All-Star in León. It adds a climber, lights and long shots. It is the better one to study.

<!-- menu: What changed -->

## What changed from year to year

![Three columns, 2024, 2025 and 2026: swerve goes from a template to one generated with Phoenix Tuner X; vision, from one Limelight to knowing where it is; logic, from one command per button to one brain for everything; autos, from fixed to chosen on the dashboard; and each year’s WPILib version](img/cocambio-en.png)

<!-- vista: detalle -->

|  | 2024 | 2025 | 2026 |
|---|---|---|---|
| Swerve | BaseTalonFXSwerve template | BaseTalonFXSwerve template | Generated with Phoenix Tuner X |
| Vision | One Limelight for aiming | Two Limelights for lining up | Limelight and Arducam to know where it is on the field |
| Logic | One command per button | One command per button | One state machine coordinates everything |
| Autos | PathPlanner | PathPlanner, fixed in the code | PathPlanner, chosen on the dashboard |
| WPILib | 2024.1.1 | 2025.2.1 | 2026.2.1 |

<!-- menu: Open it -->

## Open it on your laptop

![Four steps: the Code button and the HTTPS address; Ctrl, Shift and P with Git: Clone; the inner folder for each year; and the WPILib from the same year as the code](img/coabrir-en.png)

1. **Copy the link.** In the GitHub repo, click **Code** and copy the HTTPS address.
2. **Clone it.** In WPILib VS Code, press `Ctrl+Shift+P`, choose **Git: Clone** and paste the address.
3. **Open the inner folder.** The project is one level down: `SwerveWithPathPlanner` for 2026, `Panteras FRC 2025` for 2025 and `Bobot2024` for 2024. If you open the outer one, WPILib does not recognize it.
4. **Use that year of WPILib.** 2026 code builds with WPILib 2026. You can have several years installed at once.

> First time? Follow the guide to [your first day](../primer-dia/index.md). This code is for the roboRIO. It does not run on [Systemcore](../systemcore/index.md) until it is moved to WPILib 2027.

<!-- menu: More code -->

## Preseason and testing

![Six repositories: Hurakán with AdvantageKit, where 6328 is changed to 2283; Systemcore, a draft not tested on a robot; Laguna with QuestNav not connected; elevator, claw and new swerve; a base with vision and tests; and a program that tests motors](img/coextra-en.png)

- **[2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit).** 2027 preseason, finished in December 2026. The Hurakán mechanisms rewritten with AdvantageKit. The swerve already simulates; the classes to simulate the mechanisms exist but are not connected yet. It still uses WPILib 2026 and the template’s team number, 6328: change it before you deploy to a robot. It doesn’t have Hurakán’s autos, lights or climber.
- **[Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2).** The same robot for Systemcore, with WPILib 2027.1 beta and every mechanism simulated. It’s in a draft pull request and nobody has tested it on a robot. It has no autos yet, because PathPlanner isn’t out for that version.
- **[2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason).** Laguna’s code with a QuestNav class, which locates the robot with a Meta Quest headset. It isn’t connected yet.
- **[2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26).** 2025-2026 preseason. An elevator and claw with the newer CTRE swerve.
- **[2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner).** The 2026 swerve base with PathPlanner, vision and a test intake and shooter.
- **[2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester).** A simple program for testing motors and mechanisms.

Not sure which one to open? The [maps](../mapas/index.md) compare every repository.
