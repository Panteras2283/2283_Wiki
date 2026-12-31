# Battery: why the robot gets weak

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/bateria/)

Every amp the motors pull takes voltage away from the battery. Below 6.75 V, Systemcore turns the motors off. That is called a brownout.

![Of the battery’s 12.7 V, 3.3 V stay inside it and 0.4 V in the cables and breaker. Systemcore gets 9.0 V, above the 6.75 V limit](img/caida-en.png)

Calculated example: the robot asks for 165 A with a used battery and 4 AWG cable.

<!-- menu: The idea -->

## Most of it is lost inside the battery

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
| New battery | 15 | WPILib’s ideal is under 15 |
| Used battery | 20 | Above 20, WPILib suggests keeping it out of matches |
| Old battery | 30 | Team 2619 measured 23 to 32 at 5 to 6 years |
| 4 AWG cable | 0.98 | 1.2 m, counting red and black |
| 6 AWG cable | 1.56 | 1.2 m, counting red and black |
| SB50 connector | 0.40 | [Anderson datasheet](https://www.mouser.com/datasheet/2/22/DS-SB50(5)[1]-1158116.pdf), two contacts |
| 120 A main breaker | 0.70 | [Team 4068](https://www.chiefdelphi.com/t/improving-the-efficiency-of-power-circuits-in-frc-robots/419618?page=9) measured 0.70 to 0.94 on new ones |
| Four lugs | 0.40 | Our estimate |

The math is voltage = 12.7 − amps × mΩ ÷ 1000. One mΩ is a thousandth of an ohm. It adds 5 A for Systemcore, radio and lights, which is an assumption.

> This is the best case, and we haven’t compared it with one of our robots yet. A loose lug or several seconds of pushing lowers the voltage more. WPILib warns that 240 A for more than a second or two is likely to cause trouble, even with a fresh battery.

<!-- menu: Two currents -->

## The motor and the battery don’t see the same current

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

<!-- menu: Measure -->

## Measure your battery with a multimeter

1. **Unplug it and let it rest.** Wait 30 minutes after using it, or about 4 hours after charging it. Before that, the voltage is misleading.
2. **Set up the multimeter.** Black lead in COM and red in V. Turn the dial to V⎓, not V~. If there are numbers, pick 20. **Never** put red in A or 10A: you would make a short.
3. **Touch the two contacts.** Red probe to red and black to black, inside the battery connector. Never let the probes touch each other.
4. **Read and compare.** Use the table below and write the number down with the date.

| What you measure | Good | What to do if not |
|---|---|---|
| Voltage, alone and at rest | 12.7 V or more | Under 12.7 V: charge it and measure again |
| Voltage, in an idle robot | Above 12.5 V | 12.5 V or less: swap it |
| Internal resistance | Under 15 mΩ | Over 20 mΩ: keep it for practice |

A multimeter can’t measure internal resistance. Use a tester such as the Battery Beak. Compare each battery with its own readings, always on the same tester.

<!-- menu: Charge -->

## Charge it and rotate it

### 15 min | Let it cool first

A battery straight from a match is hot. Let it cool before you plug it in.

### 6 A | The most the rules allow

That is R604 from 2026. Don’t go over what your battery says: the MK ES17-12 takes 5.4 A and the EnerSys NP18-12B about 4.3 A.

### 1 name | For each battery

Write the team, year and number on it. Then you know which one always fails and which one to save for the finals.

<!-- vista: si -->

- Put a plastic cap in the connector of the charged ones.
- First use the one that has been charged the longest and is already cool.
- Run a capacity test every year. To compete it should give at least 11.5 Ah at 7.5 A.
- Charge them upright, in a ventilated place and with someone nearby. Store them charged.

<!-- menu: Care -->

## It weighs 13 pounds and can spark

<!-- vista: si -->

- Lift it with both hands, from below.
- Cover the terminals completely. A short goes past 500 A.
- Keep safety glasses, acid-resistant gloves and baking soda nearby.
- Check that the nuts don’t turn by hand.

<!-- vista: no -->

- Don’t lift it by the cables.
- Don’t use one that was dropped. It can be cracked inside without showing.
- Don’t leave metal tools on top.
- Don’t put a washer between the lug and the battery. They must touch copper to copper.

> Leaking or broken? Don’t touch it, and tell an adult. If acid touches skin, take off the wet clothes and rinse with plenty of water. If it gets in the eyes, rinse for 15 minutes without stopping, under the eyelids too, and get medical help right away.

<!-- menu: In the pit -->

## The robot is jerky: check in this order

Look at the Systemcore STATUS light. Very fast red means a brownout or a CAN fault, and its screen says which. If everything went dark, start at step 2.

1. **Swap the battery.** It is the fastest step and helps the most. Try again with one you know is good.
2. **Look for a loose joint.** Turn off the main breaker and unplug the battery. Wiggle the lugs on the battery, main breaker and distribution. If one turns, tighten it. If it looks brown, replace it.
3. **Move the mechanism by hand.** Still with no battery. If it is stiff, something is jammed and the motor pulls too much.
4. **Lower the supply limit.** Ask programming. Start with the mechanism that was moving when it cut out.
5. **Don’t move everything at once.** Keep the swerve from accelerating while the shooter spins up.

<!-- menu: Next -->

## Keep going

- [Multimeter](../multimetro/index.md): how to measure the battery and four more things.
- [Diagnosis](../diagnostico/index.md): if it was not the battery, start here.
- [Wiring](../../cables/index.md): why we use 4 AWG and how to check a lug.
- [Systemcore](../../systemcore/index.md): what each light says and the voltage limits.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): voltages, resistance, lugs and tests, from WPILib.
- [Systemcore brownouts](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): the limits and how to budget current.
- [Current limits](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/improving-performance-with-current-limits.html): stator and supply, from CTRE.
- [MK ES17-12 datasheet](https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf): charging, storage and capacity.
- [Tests on 28 batteries](https://the-charge.com/uploads/3/5/3/0/35304458/testing_and_analysis_of_first_robotics_batteries__2018_.pdf): how they age, from team 2619, 2018.
- [FIRST safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): damaged batteries and spills, section 3.5.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): rules R601 to R612.

> Checked on December 30, 2026. The rules are from 2026: check the 2027 manual when it comes out on January 9.
