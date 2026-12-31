# Motors: which one it is, how to wire it and what it can take

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/motores/)

Hurakán uses 16 motors with the controller inside, Kraken or Falcon, and two from REV with a SPARK: a NEO and a Vortex.

![Back of a Kraken: two large screws for red and black, at 0.9 N·m, and two small ones for CAN, at 0.6 N·m](img/kraken-en.png)

The shape is a sketch. Look for the + and − symbols on yours.

<!-- menu: Which one -->

## Which motor is which

| Motor | Controller | Turns per minute, free | Top torque |
|---|---|---|---|
| Kraken X60 | Inside (Talon FX) | 6000 | 7.1 N·m |
| Kraken X44 | Inside (Talon FX) | 7758 | 4.1 N·m |
| Falcon 500 | Inside (Talon FX) | 6380 | 4.7 N·m |
| NEO Vortex | SPARK Flex, bolted to the back | 6784 | 3.6 N·m |
| NEO | SPARK MAX, separate | 5820 | 3.0 N·m |
| NEO 550 | SPARK MAX, separate | 11000 | 0.97 N·m |

Kraken or Falcon? The Falcon has its wires attached and gets narrower at the back. The Kraken has four screws to connect them. Both say Talon FX.

These are the maker’s numbers. Top torque is with the motor stopped, and that is when it gets hottest.

<!-- menu: Kraken -->

## Wire a Kraken

1. **Cut the power.** Main breaker off and battery unplugged.
2. **Put red on + and black on −.** Use 10 AWG with a ring lug. It is what comes with the motor.
3. **Tighten to 0.9 N·m.** Torx T10 bit. Use the screws it comes with: a longer one can damage it.
4. **Add CAN.** Yellow to yellow and green to green. T8 bit, at 0.6 N·m.
5. **Tug each wire.** None should turn or move.
6. **Give it its ID.** Do it in Phoenix Tuner X before you mount it. Check that [no one else uses it](../../mapas/index.md#which-motor-is-each-id).

<!-- menu: SPARK -->

## Wire a SPARK MAX

1. **Cut the power.** Main breaker off, battery and USB unplugged. If you measured something, turn it off again.
2. **Red to V+ and black to V−.** Backwards, it is damaged for good.
3. **Connect the motor’s three wires.** Red to A, black to B and white to C.
4. **Plug in the thin encoder cable.** Without it, a NEO motor won’t turn.
5. **Pick Brushless before you run it.** In Brushed, a NEO is damaged for good. Change it in REV Hardware Client and save it.

A SPARK Flex with a Vortex has no motor wires: it bolts on. Tighten both screws all the way, always with battery and USB unplugged.

<!-- menu: Limits -->

## The limits Hurakán has

| Mechanism | ID | Stator limit |
|---|---|---|
| Swerve, drive | 10, 13, 15, 16 | 120 A |
| Swerve, steering | 11, 12, 14, 17 | 60 A |
| Intake, pivots | 23, 30 | 60 A |
| Intake, rollers | 31, 33 | 150 A |
| Turret | 25 | 60 A |
| Shooter | 27, 29 | 150 A |
| Kicker | 26 | Not set in the code |
| Kicker roller, NEO | 32 | Not set: whatever is saved in the SPARK stays. From the factory, 80 A |
| Spindexer | 28 | Not set: REV’s own stays, 80 A |

They come from the [Laguna code](../../codigo/index.md), not from the robot. Stator is the motor’s current and supply is the battery’s: the difference is in [Brownout](../brownout/index.md#the-motor-and-the-battery-dont-see-the-same-current).

<!-- vista: peligro -->

> **A NEO 550 jammed at 80 A burns out in about 2 seconds.** It is a REV test. At 40 A it lasted 27 seconds, and at 20 A it did not fail. REV suggests 20 to 40 A for the NEO 550, and 40 to 60 A for the NEO. The kicker roller, ID 32, is a NEO and has the factory 80 A: lower it to what REV suggests and check that it still pushes.

<!-- menu: 2027 -->

## What changes in 2027

### 18 | Motors at most

Hurakán already has 18 in its code. If you add one, take one off.

### 27 | New firmware

With Systemcore, Krakens need firmware 27.0. For SPARKs, REV publishes 27.0.1. **Don’t put it on a roboRIO robot like Hurakán:** its Krakens may stop responding.

### Out | Original Talon and Victor SP

The Talon FX inside Krakens stays. Relays leave too. BAG and Mini CIM only stay with a 20 A breaker.

> These are previews FIRST published in August and October 2026. The January 9 manual decides.

<!-- menu: Next -->

## Keep going

- [Diagnosis](../diagnostico/index.md): if a motor doesn’t move.
- [CAN](../../can/index.md): how to wire the bus and which ID each motor has.
- [Tuning](../../ajuste/index.md): how to make it get there and stay.
- [Kraken X60 wiring](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity): screws and torque, from WCP.
- [Kraken X60 numbers](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/overview-and-features/motor-performance) and [X44 numbers](https://docs.wcproducts.com/welcome/electronics/kraken-x44/kraken-x44-motor/overview-and-features/motor-performance): from WCP.
- [Falcon 500 manual](https://ctre.download/files/user-manual/Falcon%20500%20v3%20User's%20Guide.pdf): numbers and wires, from CTRE.
- [NEO motors compared](https://docs.revrobotics.com/brushless/neo/compare), [NEO 550](https://docs.revrobotics.com/brushless/neo/550) and [the limits REV suggests](https://docs.revrobotics.com/brushless/home/faq): from REV.
- [SPARK MAX connections](https://docs.revrobotics.com/brushless/spark-max/specs/power-and-motor-connections): from REV.
- [Jammed motor test](https://docs.revrobotics.com/brushless/neo/locked-rotor-testing): how long each NEO lasts, from REV.
- [Phoenix 6 versions](https://api.ctr-electronics.com/changelog): which firmware each one needs, from CTRE.
- [2027 rules preview, part 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) and [part 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): from FIRST.

> Checked on December 30, 2026.
