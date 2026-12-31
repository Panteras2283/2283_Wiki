# Brownout: why the robot gets weak

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/brownout/)

Every amp the motors pull takes voltage away from the battery. Below 6.75 V, Systemcore turns the motors off. That is called a brownout. To charge it, test it and look after it, go to [Batteries](../../baterias/index.md).

![Of the battery’s 12.7 V, 3.3 V stay inside it and 0.4 V in the cables and breaker. Systemcore gets 9.0 V, above the 6.75 V limit](img/caida-en.png)

Calculated example: the robot asks for 165 A with a used battery and 4 AWG cable.

<!-- menu: The idea -->

## Most of it is lost inside the battery

![Voltage bar: full, below 6.75 V with the motors off, and back at 7.5 V with the motors on](img/umbrales-en.png)

### 12.7 V | Full and at rest

Charged, with nothing connected, it reads 12.7 to 13.5 V.

### 6.75 V | Brownout

Systemcore turns the motors off so that it stays on. The robot moves in jerks.

### 7.5 V | They come back

The motors return once the voltage climbs to here. Both limits are explained in [Systemcore](../../systemcore/index.md).

<!-- menu: Try it -->

## Move it and see what is left

Pick a battery, how many motors are pushing and how many amps each one pulls.

<!-- vista: bateria -->

| Part | mΩ | Where it comes from |
|---|---|---|
| New battery | 11 | The one in the [Batteries](../../baterias/index.md#how-to-know-if-its-good) table |
| Used battery | 20 | The most for practice in that table. For matches it is 15 |
| Old battery | 30 | Team 2619 measured 23 to 32 at 5 to 6 years |
| 4 AWG cable | 0.98 | 1.2 m, counting red and black |
| 6 AWG cable | 1.56 | 1.2 m, counting red and black |
| SB50 connector | 0.40 | [Anderson datasheet](https://www.mouser.com/datasheet/2/22/DS-SB50(5)[1]-1158116.pdf), two contacts |
| 120 A main breaker | 0.70 | [Team 4068](https://www.chiefdelphi.com/t/improving-the-efficiency-of-power-circuits-in-frc-robots/419618?page=9) measured 0.70 to 0.94 on new ones |
| Four lugs | 0.40 | Our estimate |

The math is voltage = 12.7 − amps × mΩ ÷ 1000. One mΩ is a thousandth of an ohm. It adds 5 A for Systemcore, radio and lights, which is an assumption.

![Resistance of each part as bars: the battery, 11 to 30 mΩ, weighs far more than the cables, connector, breaker and lugs](img/caminoohm-en.png)

> This is the best case, and we haven’t compared it with one of our robots yet. A loose lug or several seconds of pushing lowers the voltage more. WPILib warns that 240 A for more than a second or two is likely to cause trouble, even with a fresh battery.

<!-- menu: Two currents -->

## The motor and the battery don’t see the same current

![Stator in the motor, supply from the battery, and at 50% output 80 A in the motor is 40 A from the battery](img/corrientes-en.png)

### Stator | In the motor

It makes the force and the heat. Limit it so the wheels don’t slip and the motor doesn’t burn.

### Supply | From the battery

It lowers the voltage and trips the breakers. To avoid a brownout, limit this one.

### Half | At half output

A motor with 80 A of stator at 50% output asks the battery for only 40 A. Supply ≈ stator × output.

### What Hurakán has

On the Phoenix 6 motors, the Laguna code only sets stator limits. Supply stays at the default: 70 A, then 40 A after one second at the limit. The kicker gets no configuration, and the two REV motors use REV’s own limit. To lower it on one mechanism:

```java
config.CurrentLimits.SupplyCurrentLimit = 40;
config.CurrentLimits.SupplyCurrentLimitEnable = true;
motor.getConfigurator().apply(config);
```

40 is an example. Test yours and check that the mechanism still does its job.

![Factory supply limit: 70 A, then 40 A after one second at the limit. The example in the code is always 40 A](img/fabrica-en.png)

<!-- menu: The battery -->

## Rule out the battery first

![Measure the voltage, test the resistance and charge at the current it asks for](img/descarta-en.png)

- **Is it charged?** [Measure its voltage](../voltaje/index.md) and compare it with [what the number tells you](../../baterias/index.md#what-the-voltage-tells-you).
- **Is it healthy?** Its internal resistance tells you. A multimeter can’t measure it: use a tester and the table in [Batteries](../../baterias/index.md#how-to-know-if-its-good). Its 0.015 Ω are the 15 mΩ here.
- **Is your charging current low enough?** The rule allows 6 A, but your battery may ask for less: the MK ES17-12 takes 5.4 A and the EnerSys NP18-12B about 4.3 A.

> Leaking or broken? Tell an adult and follow [these steps](../../baterias/index.md#if-it-leaks-or-is-broken). If acid gets in the eyes, rinse for 15 minutes without stopping, under the eyelids too, and get medical help right away.

![Acid in the eyes: rinse, 15 minutes without a pause, and see a doctor right away](img/ojos-en.png)

<!-- menu: In the pit -->

## The robot is jerky: check in this order

Look at the Systemcore STATUS light. Fast red means a brownout or a CAN fault. By eye they look alike: its screen says which. If everything went dark, start at step 2.

![STATUS light: very fast blinking is a brownout, fast is a CAN fault](img/statusluz-en.png)

![Swap the battery, look for a lug that turns, move the mechanism by hand, lower the limit and don’t move everything at once](img/tirones-en.png)

1. **Swap the battery.** It is the fastest step and helps the most. Try again with one you know is good.
2. **Look for a loose joint.** Turn off the main breaker and unplug the battery. Wiggle the lugs on the battery, main breaker and distribution. If one turns, tighten it. If it looks brown, replace it.
3. **Move the mechanism by hand.** Still with no battery. If it is stiff, something is jammed and the motor pulls too much.
4. **Lower the supply limit.** Ask programming. Start with the mechanism that was moving when it cut out.
5. **Don’t move everything at once.** Keep the swerve from accelerating while the shooter spins up.

<!-- menu: Next -->

## Keep going

- [Multimeter](../multimetro/index.md): five measurements and what to expect.
- [Diagnosis](../diagnostico/index.md): if it was not the battery, start here.
- [Wiring](../../cables/index.md): why we use 4 AWG and how to check a lug.
- [Systemcore](../../systemcore/index.md): what each light says and the voltage limits.
- [Batteries](../../baterias/index.md): how to charge, test, lift and connect it.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): voltages, resistance, lugs and tests, from WPILib.
- [Systemcore brownouts](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): the limits and how to budget current.
- [Current limits](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/improving-performance-with-current-limits.html): stator and supply, from CTRE.
- [MK ES17-12 datasheet](https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf): charging, storage and capacity.
- [Tests on 28 batteries](https://the-charge.com/uploads/3/5/3/0/35304458/testing_and_analysis_of_first_robotics_batteries__2018_.pdf): how they age, from team 2619, 2018.
- [FIRST safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): damaged batteries and spills, section 3.5.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): rule R604, the one about chargers.

> Checked on December 30, 2026. The rules are from 2026: check the 2027 manual when it comes out on January 9.
