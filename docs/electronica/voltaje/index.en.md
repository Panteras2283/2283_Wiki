# Measure voltage: is the battery full?

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/voltaje/)

Six steps with the multimeter. Watch it once, then do it yourself.

![How to measure voltage in six steps: black in COM and red in VΩ, dial on volts, black to black, red to red, read 12.8 and take the probes out](img/medirvolts-en.gif)

![Used battery: wait 30 minutes. Freshly charged battery: wait 4 hours](img/voltantes-en.png)

First, unplug the battery from the robot. Wait 30 minutes if you just used it, or 4 hours if you just charged it: otherwise the number is misleading.

<!-- menu: Steps -->

## Now you do it

![Black in COM and red in VΩ, dial on V⎓ 20, black to black, red to red, read 12.8 and take the probes out one at a time](img/volthazlo-en.png)

1. **Plug in the leads.** Black in COM and red in VΩ. Never in 10A.
2. **Turn the dial to volts.** It is the V with a line and dots, or it says DCV. If it has numbers, pick 20.
3. **Black to black.** Push the tip into the battery’s connector until it touches metal.
4. **Red to red.** Touch the other contact. Never let the tips touch each other: they spark.
5. **Read the screen.** Wait for the number to settle.
6. **Take the probes out.** One at a time.

<!-- menu: What it says -->

## What the number means

![12.8 is full, 13.9 just charged, 12.3 charge it, 0.00 no contact or wrong dial, −12.8 swapped tips or a miswired battery](img/voltdice-en.png)

<!-- vista: detalle -->

| Reads | What is happening |
|---|---|
| 12.7 to 13.5 V | It is full |
| More than 13.5 V | It just came off the charger. Let it rest |
| Less than 12.7 V | Charge it |
| Almost 0 | A tip isn’t touching metal, or the dial isn’t on volts. Measure again |
| A minus sign, like −12.8 | Your probes are swapped. If not, the battery is wired wrong: don’t plug it in, and tell someone |

> **Still a minus sign with the probes right?** The battery is wired wrong. Don’t plug it in, and tell someone.

<!-- menu: Next -->

## Keep going

- [Measure resistance](../resistencia/index.md): the other tutorial, to know if a wire is broken.
- [Multimeter](../multimetro/index.md#pick-what-you-measure-and-type-what-it-read): type what it read and it tells you what is next.
- [Batteries](../../baterias/index.md): how to charge it and know if it is still good.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): from WPILib, where 12.7 to 13.5 V comes from.

> Checked on December 30, 2026.
