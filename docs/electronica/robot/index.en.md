# The whole robot: 2026 and 2027

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/robot/)

Everything on Hurakán, how it connects and what changes with Systemcore. Tap a part to see what it is.

<!-- menu: 2026 -->

## Hurakán, with a roboRIO

![Hurakán 2026: the MK battery goes through the 120 A breaker to the PDH, which powers everything; the roboRIO runs the mechanisms and the CANivore the swerve; the radio shares the network with cameras and lights](img/robot2026-en.png)

Blue is an ID you see in Phoenix Tuner X, and red one from REV Hardware Client. The **?** sign marks something to confirm on the robot.

<!-- vista: robot -->

| Part | What it is and does | Guide |
|---|---|---|
| Battery | MK ES17-12, 12 V. All the power comes from here. | [Batteries](../../baterias/index.md) |
| Main breaker | 120 A. Turns the whole robot off. | [Wiring](../../cables/index.md) |
| PDH | Shares out the power, with one breaker per motor. We haven’t written down yet which channel is whose. | [Wiring](../../cables/index.md) |
| roboRIO | Runs the code. Its CAN bus carries every mechanism. | [Code](../../codigo/index.md) |
| Radio | VH-109. Links the robot to the field. Its version is still to confirm. | [Radio](../radio/index.md) |
| Switch | Shares the network. Its model and what is plugged in are still to confirm. | [Radio](../radio/index.md#network-switch-only-if-you-run-out-of-ports) |
| CANivore | A separate CAN bus, `Drivetrain`, only for the swerve. It goes to the roboRIO by USB. | [CAN](../../can/index.md) |
| Pigeon 2 | The gyro, ID 22. It says which way the robot points. | [Components](../componentes/index.md#pigeon-20-which-way-the-robot-points) |
| Swerve | Eight Talon FX motors, 10 to 17, and four CANcoders, 18 to 21. The code doesn’t say which are Kraken and which Falcon. | [Motors](../motores/index.md) |
| Intake | Four Talon FX. 23 and 30 raise and lower it; 31 and 33 spin the rollers. | [Motors](../motores/index.md) |
| Shooter | Two Talon FX, 27 and 29. | [Motors](../motores/index.md) |
| Kicker | One Talon FX, 26, and a NEO with a SPARK MAX, 32. | [Motors](../motores/index.md) |
| Turret | One Talon FX, 25. | [Motors](../motores/index.md) |
| Spindexer | One NEO Vortex with a SPARK Flex, 28. | [Motors](../motores/index.md) |
| Limelight | The main camera, `limelight-three` in the code. It looks for AprilTags. | [Cameras](../camaras/index.md) |
| Arducam | The second camera, `arducam_left`. It goes to a computer running PhotonVision. | [Cameras](../camaras/index.md) |
| LEDs | A board running WLED. The code asks it for an effect over the network. | [Sensors and LEDs](../sensores/index.md) |

The IDs and names come from the [Laguna code](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot). The drawing doesn’t show where each wire runs: real CAN goes from one device to the next.

<!-- menu: 2027 -->

## How it would look in 2027, with Systemcore

![2027 proposal: Systemcore instead of the roboRIO, mechanisms split between ports S1, S3 and S4, PDH on S0, swerve on the CANivore, cameras straight to the radio and LEDs from Smart I/O](img/robot2027-en.png)

This is a proposal. It follows [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), which is still a draft and already uses these ports. Nobody has built it.

<!-- vista: robot -->

| Part | What changes | Guide |
|---|---|---|
| Battery | Nothing. | [Batteries](../../baterias/index.md) |
| Main breaker | Nothing. | [Wiring](../../cables/index.md) |
| PDH | It stays. Its CAN goes on S0, through the same connector that powers Systemcore. | [Wiring](../../cables/index.md) |
| Systemcore | Replaces the roboRIO. It goes straight to the PDH, with no regulator. | [Systemcore](../../systemcore/index.md) |
| Radio | It stays. Turn on **Enable SystemCore Mode**. On a V1.5 or V2, Systemcore goes in its RIO or ROBOT port. On a V1 powered through its 12 V connector it goes in AUX2, and then there is no port left for both cameras. | [Radio](../radio/index.md) |
| CANivore | It stays in 2027. FIRST said it can’t add buses from 2028 on. | [CAN](../../can/index.md) |
| Pigeon 2 | It stays, with firmware 27. Systemcore also has a gyro inside. | [Components](../componentes/index.md#pigeon-20-which-way-the-robot-points) |
| Swerve | It stays, with firmware 27 on motors and CANcoders. | [Motors](../motores/index.md) |
| Intake | Same IDs, 23, 30, 31 and 33. Port S1. | [Motors](../motores/index.md) |
| Shooter | Same IDs, 27 and 29. Port S3, with the turret. | [Motors](../motores/index.md) |
| Kicker | Same IDs, 26 and 32. Port S4, with the spindexer. The SPARK MAX needs firmware 27.0.1. | [Motors](../motores/index.md) |
| Turret | Same ID, 25. Port S3, with the shooter. | [Motors](../motores/index.md) |
| Spindexer | Same ID, 28. Port S4, with the kicker. The SPARK Flex needs firmware 27.0.1. | [Motors](../motores/index.md) |
| Limelight | Goes straight to the radio’s AUX1 port, with 2027 firmware. | [Cameras](../camaras/index.md) |
| Arducam | Its computer goes straight to AUX2, if the radio is a V1.5 or V2. PhotonVision must be the same version as in the code. | [Cameras](../camaras/index.md) |
| LEDs | No network board: the signal comes from Smart I/O and the power from a 5 V regulator. | [Sensors and LEDs](../sensores/index.md) |
| Pneumatics | Hurakán has none. If the new robot does, REV’s Pneumatic Hub goes on S0, with the PDH. | [Pneumatics](../neumatica/index.md) |

<!-- menu: Ports -->

## One CAN port for each job

Systemcore has five separate CAN ports. If a wire breaks, only that port’s devices fail, and you already know where to look.

### S0 | Power

PDH, and Pneumatic Hub if used. It is the same bus as the CAN pins on PWR/BRIDGE, so it arrives together with the power. The PDH goes at the end with its terminator on.

### S1 | Intake

IDs 23, 30, 31 and 33. It reaches outside the robot, so it is the most exposed to hits. If it breaks, you can still drive and shoot what you carry.

### S2 | Free

The only port where CTRE [is already testing CAN FD](https://api.ctr-electronics.com/changelog). Save it for the swerve, in case the CANivore fails and for 2028.

### S3 | Aiming

Shooter, 27 and 29, and turret, 25.

### S4 | Feeding

Kicker, 26 and 32, and spindexer, 28. Both SPARKs stay together here, and they only use classic CAN. That way the other ports can move to CAN FD later.

### CANivore | Swerve

Eight motors, four CANcoders and the Pigeon, on their own, like in 2026.

> Each port needs its own 120 Ω terminator at the far end: S1, S3, S4 and the CANivore. Measure 60 Ω on each one.

It follows what the [Systemcore](../../systemcore/index.md) page already said: split by subsystem, and keep CAN FD and classic CAN apart. It still has to be tried on the robot, and in code you change it in `CanBuses.java`.

<!-- menu: The change -->

## What stays and what changes

### Stays

Battery, main breaker, PDH, motors, SPARKs, CANcoders, Pigeon 2, CANivore and radio.

### Changes

The roboRIO for Systemcore, the firmware on everything from CTRE and on the SPARKs, and how the LEDs connect.

### Can go

The switch, only if the radio is a V1.5 or V2: Systemcore uses its own port and the two cameras use AUX1 and AUX2. The radio’s maker [advises against one](https://frc-radio.vivid-hosting.net/overview/support/frequently-asked-questions).

On a V1 powered through its 12 V connector there aren’t enough ports: Systemcore takes AUX2, because the RIO port [feeds 12 V back](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html). Keep the switch, or power the radio with a PoE injector, which leaves AUX1 and AUX2 free. **We don’t know yet which version we have:** look at the label.

### 18 | Motors, and that is the limit

Hurakán already has 18. FIRST said that will be the maximum in 2027, so adding one means removing another.

> These are FIRST previews from August and October 2026. The January 9 manual decides.

<!-- menu: Missing -->

## Help us confirm it

The code doesn’t say these. If you are next to the robot, write them down and [fix the page](../../contribuir.md).

- Which PDH channel and breaker each motor uses
- Which Talon FX are Kraken and which are Falcon
- The radio’s version: it is on its label
- The switch’s model and what is in each port
- The LED board, and that its Wi-Fi is off
- The order in which the CAN wire goes through the devices

<!-- menu: Next -->

## Keep going

- [Maps](../../mapas/index.md): the IDs seen from above and which code to open.
- [Diagnosis](../diagnostico/index.md): if something in this drawing doesn’t work.
- [Systemcore](../../systemcore/index.md): how to turn it on for the first time.
- [WLED API](https://kno.wled.ge/interfaces/http-api/): what the code asks the LEDs.
- [2027 rule preview, part 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1): motors and CANivore, from FIRST.

> Checked on December 30, 2026.
