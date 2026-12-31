# Competition robot code

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/codigo/)

Our robot code by season, with direct links to each mechanism, the controls and the autos. The 2026 and 2025 links open the competition version, not later changes.

<!-- menu: Quick look -->

## Open the code in one click

| Season | Code | In the browser | Regionals |
|---|---|---|---|
| 2026 Hurakán | [Laguna version](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner) | [Open 2026](https://github.dev/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27) | Laguna: rank 9, 9-6 |
| 2025 Reefscape | [León version](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025), [before Monterrey](https://github.com/Panteras2283/2283-FRC-2025/tree/78dde2dbfe8c5e0d4ad2c77b9803076673b0e955) | [Open 2025](https://github.dev/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53) | Monterrey: rank 16, 6-6. León: rank 5, 10-8, finalists |
| 2024 Ocelote | [February version](https://github.com/Panteras2283/Ocelote2024/tree/main/Bobot2024) | [Open 2024](https://github.dev/Panteras2283/Ocelote2024) | Laguna: rank 26, 7-8. Bayou: rank 34, 4-7 |

The browser editor is VS Code with search across every file. It asks you to sign in to GitHub. The Laguna version is the last one uploaded during the regional, and the León one was uploaded ten days after it. Results from [The Blue Alliance](https://www.thebluealliance.com/team/2283/history).

<!-- menu: 2026 Hurakán -->

## 2026: Hurakán

It picks balls up off the floor, feeds them through a spindexer and shoots them from a turret that aims itself, even while the robot is moving.

![Path of the ball through Hurakán: intake, spindexer, kicker and turret](img/hurakan-en.png)

The path of the ball and the CAN ID of each motor. The drawing is not to scale.

![Hurakán on the field at the 2026 Laguna Regional](img/hurakan-foto.jpg)

### Where everything is

| You want | Where it is |
|---|---|
| Buttons and subsystems | [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java) |
| When it shoots | [Superstructure](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Superstructure.java) |
| Shooting on the move | [ShootingPhysics](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingPhysics.java), [ShootingTables](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Utils/ShootingTables.java) |
| Turret and shooter | [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java), [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java), [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java) |
| Intake | [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java), [ShakeFeeder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/ShakeFeeder.java) |
| Spindexer and jams | [Spindexer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Spindexer.java), [RobotUnjam](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/RobotUnjam.java) |
| Vision | [VisionSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/VisionSubsystem.java) |
| Driving itself to a position | [Fast_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Fast_DriveToPose_cmd.java), [Precise_DriveToPose_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/Precise_DriveToPose_cmd.java), [PID_Autopilot_cmd](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/commands/PID_Autopilot_cmd.java) |
| Numbers and positions | [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java), [TunerConstants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/generated/TunerConstants.java) |
| Autos | [PathPlanner folder](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/deploy/pathplanner) |
| Full explanation | [Repo wiki](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki): [subsystems](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Subsystems), [commands](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Commands), [vision](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/wiki/Vision-and-Odometry) |

### Driver controls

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

<!-- vista: peligro -->

> **It can move by itself.** Going by the code, LB and RB stay on when you disable: on enabling again the turret moves, the shooter spins and it can shoot. Turn them off before you disable, or restart the code. The intake goes down when you enable and when you let go of A or Start. Hands off.

### The idea worth reusing

A ball only leaves when the turret is within 2° of the target and the shooter has reached its speed:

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

> **Start doesn’t shake the intake.** In the Laguna code, `RobotUnjam` creates that action but never runs it. In 2027 Preseason the code does run it, but we haven’t confirmed it on a robot.

> The climber code is in the repo, but it was turned off at Laguna. Autos are chosen on the dashboard under **Auto Mode**. Pick one before every match.

<!-- menu: 2025 Reefscape -->

## 2025: Reefscape

An elevator with a claw that scores coral on all four levels and removes algae, with two Limelights to line up with the reef.

![Height of the 2025 elevator at each level, in motor rotations](img/elevador-en.png)

Real positions from the code, in rotations of the left motor. The right motor uses nearly the same numbers, negative.

### Where everything is

| You want | Where it is |
|---|---|
| Buttons and subsystems | [RobotContainer](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/RobotContainer.java) |
| Elevator and claw | [Elevator](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Elevator.java), [Claw](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Claw.java) |
| Scoring coral | [ScoreCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/ScoreCoral.java), [FeedCoral](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedCoral.java) |
| Algae | [FeedAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/FeedAlgae.java), [PickAlgae](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/PickAlgae.java), [Net](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Net.java) |
| Lining up with the reef | [AlignLeft](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignLeft.java), [AlignCenter](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignCenter.java), [AlignRight](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/AlignRight.java) |
| Climber and funnel | [Climber](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Climber.java), [Embudo](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Embudo.java), [Climb](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/commands/Climb.java) |
| Swerve | [Swerve](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/subsystems/Swerve.java), [SwerveModule](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/SwerveModule.java) |
| Numbers and positions | [Constants](https://github.com/Panteras2283/2283-FRC-2025/blob/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/java/frc/robot/Constants.java) |
| Autos | [PathPlanner folder](https://github.com/Panteras2283/2283-FRC-2025/tree/9e21800565cc97864d3b6b1d3aacb7098e50ec53/Panteras%20FRC%202025/src/main/deploy/pathplanner) |

### Driver controls

| Button | What it does |
|---|---|
| Sticks | Left moves, right turns |
| Back | Resets the gyro |
| Start | While held, drives relative to the front of the robot |
| X, Y, B | Lines up with the left, center or right of the reef |
| LB, RB | Climber: LB climbs, RB reverses |

### Operator controls

| Button | What it does |
|---|---|
| A, B, Y, X | Scores coral on L1, L2, L3 or L4 |
| RB, LB | Removes low or high algae |
| D-pad | Right takes in coral, left releases it, up picks up algae, down releases it |
| Start, Back | Start scores in the net, Back grips with the claw |
| Stick clicks | Right lowers the elevator, left zeroes its encoders |

> In this version the auto is fixed in the code: it always runs **AUTO 2**. To use another one you have to change it in RobotContainer and deploy again.

<!-- menu: 2024 Ocelote -->

## 2024: Ocelote

A Crescendo robot with a feeder, a shooter and one Limelight to aim at the speaker.

- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): the only saved version is from February 28, before Laguna and Bayou. Changes made at those regionals are not on GitHub.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): the October version, finished a day before the Mexico All-Star in León. It adds a climber, lights and long shots. It is the better one to study.

<!-- menu: What changed -->

## What changed from year to year

|  | 2024 | 2025 | 2026 |
|---|---|---|---|
| Swerve | BaseTalonFXSwerve template | BaseTalonFXSwerve template | Generated with Phoenix Tuner X |
| Vision | One Limelight for aiming | Two Limelights for lining up | Limelight and Arducam to know where it is on the field |
| Logic | One command per button | One command per button | One state machine coordinates everything |
| Autos | PathPlanner | PathPlanner, fixed in the code | PathPlanner, chosen on the dashboard |
| WPILib | 2024.1.1 | 2025.2.1 | 2026.2.1 |

<!-- menu: Open it -->

## Open it on your laptop

1. **Copy the link.** In the GitHub repo, click **Code** and copy the HTTPS address.
2. **Clone it.** In WPILib VS Code, press `Ctrl+Shift+P`, choose **Git: Clone** and paste the address.
3. **Open the inner folder.** The project is one level down: `SwerveWithPathPlanner` for 2026, `Panteras FRC 2025` for 2025 and `Bobot2024` for 2024. If you open the outer one, WPILib does not recognize it.
4. **Use that year of WPILib.** 2026 code builds with WPILib 2026. You can have several years installed at once.

> First time? Follow the guide to [your first day](../primer-dia/index.md). This code is for the roboRIO. It does not run on [Systemcore](../systemcore/index.md) until it is moved to WPILib 2027.

<!-- menu: More code -->

## Preseason and testing

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): 2027 preseason, finished in December 2026. The Hurakán mechanisms rewritten with AdvantageKit. The swerve already simulates; the classes to simulate the mechanisms exist but are not connected yet. It still uses WPILib 2026 and the template’s team number, 6328: change it before you deploy to a robot. It doesn’t have Hurakán’s autos, lights or climber.
- [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2): the same robot for Systemcore, with WPILib 2027.1 beta and every mechanism simulated. It’s in a draft pull request and nobody has tested it on a robot. It has no autos yet, because PathPlanner isn’t out for that version.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): Laguna’s code with a QuestNav class, which locates the robot with a Meta Quest headset. It isn’t connected yet.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): 2025-2026 preseason. An elevator and claw with the newer CTRE swerve.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): the 2026 swerve base with PathPlanner, vision and a test intake and shooter.
- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): a simple program for testing motors and mechanisms.

Not sure which one to open? The [maps](../mapas/index.md) compare every repository.
