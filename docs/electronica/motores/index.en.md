# Motors: which one it is, how to wire it and what it can take

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/motores/)

Hurakán uses 16 motors with the controller inside, Kraken or Falcon, and two from REV with a SPARK: a NEO and a Vortex.

![Back of a Kraken: two large screws for red and black, at 0.9 N·m, and two small ones for CAN, at 0.6 N·m](img/kraken-en.png)

The shape is a sketch. − is on the left and + on the right, as in [WCP’s drawing](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity). Check the symbols on yours.

<!-- menu: Which one -->

## Which motor is which

![Six motors at the same scale, with their top torque and turns per minute: Kraken X60, Kraken X44, Falcon 500, NEO Vortex, NEO and NEO 550](img/cual-en.png)

They are all at the same scale. Top torque is with the motor stopped, and that is when it gets hottest.

<!-- vista: detalle -->

| Motor | Controller | Turns per minute, free | Top torque |
|---|---|---|---|
| Kraken X60 | Inside (Talon FX) | 6000 | 7.1 N·m |
| Kraken X44 | Inside (Talon FX) | 7758 | 4.1 N·m |
| Falcon 500 | Inside (Talon FX) | 6380 | 4.7 N·m |
| NEO Vortex | SPARK Flex, bolted to the back | 6784 | 3.6 N·m |
| NEO | SPARK MAX, separate | 5820 | 3.0 N·m |
| NEO 550 | SPARK MAX, separate | 11000 | 0.97 N·m |

These are the maker’s numbers.

### Kraken or Falcon?

Both say Talon FX. Look at the back.

![Falcon: fixed wires and a narrower back. Kraken: four screws to connect the wires](img/krakenofalcon-en.png)

- **Falcon:** its wires come attached and it gets narrower at the back. Green letters.
- **Kraken:** it has four screws to connect the wires. White letters and a blue drawing.

### NEO, NEO 550 or Vortex?

![NEO, 60 mm wide; NEO 550, 35 mm wide; and Vortex with no motor wires and the SPARK Flex on its back](img/neocual-en.png)

- **NEO:** 60 mm wide. Three thick wires and a thin one.
- **NEO 550:** the same wires, but it is 35 mm wide and its shaft is very thin.
- **Vortex:** it has no motor wires. The SPARK Flex is bolted to its back.

<!-- menu: Kraken -->

## Wire a Kraken

![Six steps: cut the power, red on + and black on −, tighten to 0.9 N·m, CAN at 0.6 N·m, tug each wire and set the ID](img/conectakraken-en.png)

1. **Cut the power.** Main breaker off and battery unplugged.
2. **Put red on + and black on −.** Use the 10 AWG wire with ring lugs that comes with the motor.
3. **Tighten to 0.9 N·m.** Torx T10 bit. Use the screws it comes with: a longer one can damage it.
4. **Add CAN.** Yellow to yellow and green to green. T8 bit, at 0.6 N·m.
5. **Tug each wire.** None should turn or move.
6. **Give it its ID.** Do it in Phoenix Tuner X before you mount it. Check that [no one else uses it](../../mapas/index.md#which-motor-is-each-id).

<!-- menu: SPARK -->

## Wire a SPARK MAX

![Five steps: cut the power and USB, red to V+ and black to V−, three wires to A, B and C, encoder cable, and the magenta or cyan light of Brushless](img/conectaspark-en.png)

1. **Cut the power.** Main breaker off, battery and USB unplugged. If you measured something, turn it off again.
2. **Red to V+ and black to V−.** Backwards, it is damaged for good.
3. **Connect the motor’s three wires.** Red to A, black to B and white to C.
4. **Plug in the thin encoder cable.** Without it, a NEO motor won’t turn.
5. **Pick Brushless before you run it.** Its light must be magenta or cyan. In Brushed, the motor, the SPARK or both can be damaged. Change it in REV Hardware Client and save it. REV suggests doing it with the motor unplugged.

### SPARK Flex with a Vortex

There are no motor wires: it bolts on.

![Two steps: join the SPARK Flex and the Vortex, and tighten both M3 screws all the way](img/atornillaflex-en.png)

1. **Put the two parts together.** Always with battery and USB unplugged.
2. **Tighten both screws all the way.** Loose ones can damage the system.

<!-- menu: Lights -->

## What the motor’s light says

The strip shows the rhythm: when it turns on and when it turns off.

### Kraken and Falcon

They have two lights on the back. Each one has its own strip.

![Ten patterns of the two lights on a Kraken or Falcon, with their rhythm and what they mean](img/lucestalon-en.png)

<!-- vista: detalle -->

| Lights | Means | Do this |
|---|---|---|
| Off | No power | Check the breaker, the red and the black |
| Red, taking turns | No CAN reaches it | Check yellow and green, and that the controller is on |
| Orange, taking turns | CAN reaches it, but the code isn’t running Phoenix | Deploy the code. If it is there, check the wire |
| Orange, together | Good, robot disabled | Nothing. If the robot is enabled, the code isn’t sending it an order |
| Steady orange | Enabled, not moving | Nothing |
| Green, together | Turning forward. The faster it blinks, the more power | Nothing |
| Red, together | Turning in reverse. The faster it blinks, the more power | Nothing |
| Red, short flashes taking turns | It reached a limit | Move it the other way |
| Orange, short flashes taking turns | It shut off because of heat | Let it cool and lower its stator limit |
| Red and orange, taking turns | Damaged | Run the Self Test in Phoenix Tuner X and write to CTRE |

### SPARK MAX and SPARK Flex

They have a single light. Two strips mean that it can be either color.

![Ten patterns of a SPARK’s light, with their rhythm and what they mean](img/lucesspark-en.png)

<!-- vista: detalle -->

| Light | Means | Do this |
|---|---|---|
| Magenta or cyan, slow | Good, robot disabled. Magenta is Coast, it spins freely. Cyan is Brake, it stops itself | Nothing |
| Magenta or cyan, steady | Enabled, not moving | Nothing |
| Green, fast or steady | Turning forward. Steady is full power | Nothing |
| Red, fast or steady | Turning in reverse. Steady is full power | Nothing |
| White and green, or white and red | It reached a limit | Move it the other way |
| Yellow or blue | It is in Brushed | With a NEO, don’t run it: change it to Brushless |
| Blue and orange | It gets less than 5 V, as with only USB | Plug in the battery and check the breaker |
| Red and yellow | CAN fault | Check the wires and the [resistors at the ends](../../can/index.md#where-each-terminator-is) |
| Orange and magenta | Motor sensor fault | Check the encoder cable |
| Orange and cyan | Short circuit or too much current | Turn it off and look for loose copper at A, B and C |

<!-- menu: Limits -->

## The limits Hurakán has

![Current limit of each mechanism as bars: 150 A on intake rollers and shooter, 120 A on drive, 60 A on steering, pivots and turret, and three not set in the code](img/limites-en.png)

<!-- vista: detalle -->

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

They come from the [Laguna code](../../codigo/index.md), not from the robot. This is the motor’s current, stator. The battery’s is a different one: see [Brownout](../brownout/index.md#the-motor-and-the-battery-dont-see-the-same-current).

![REV suggests 20 to 40 A for the NEO 550 and 40 to 60 A for the NEO; from the factory it is 80 A. A jammed NEO 550 burns in 2 s at 80 A, 5.5 s at 60 A and 27 s at 40 A; at 20 A it lasted 220 s](img/neolimite-en.png)

<!-- vista: peligro -->

> **A NEO 550 jammed at 80 A burns out in about 2 seconds.** It is a REV test. At 40 A it lasted 27 seconds, and at 20 A it did not fail. REV suggests 20 to 40 A for the NEO 550, and 40 to 60 A for the NEO. The kicker roller, ID 32, is a NEO and has the factory 80 A: lower it to what REV suggests and check that it still pushes.

<!-- menu: 2027 -->

## What changes in 2027

![18 motors and not one more; firmware 27 on Systemcore yes and on roboRIO no; Talon, Victor SP and relays crossed out](img/motores27-en.png)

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
- [Kraken and Falcon lights](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/): every pattern, from CTRE.
- Lights of the [SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/status-led) and the [SPARK Flex](https://docs.revrobotics.com/brushless/spark-flex/status-led): every pattern, from REV.
- [Vortex measurements](https://docs.revrobotics.com/brushless/neo/vortex) and [Brushed or Brushless](https://docs.revrobotics.com/brushless/spark-max/operating-modes): from REV.
- [NEO motors compared](https://docs.revrobotics.com/brushless/neo/compare), [NEO 550](https://docs.revrobotics.com/brushless/neo/550) and [the limits REV suggests](https://docs.revrobotics.com/brushless/home/faq): from REV.
- [SPARK MAX connections](https://docs.revrobotics.com/brushless/spark-max/specs/power-and-motor-connections): from REV.
- [Jammed motor test](https://docs.revrobotics.com/brushless/neo/locked-rotor-testing): how long each NEO lasts, from REV.
- [Phoenix 6 versions](https://api.ctr-electronics.com/changelog): which firmware each one needs, from CTRE.
- [2027 rules preview, part 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) and [part 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): from FIRST.

> Checked on December 31, 2026.
