# Multimeter: what to measure and what to expect

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/multimetro/)

Five measurements find almost any electrical fault on the robot. Here is how to do each one and what it should read.

![Multimeter with the dial on volts. The black lead goes in COM and the red one in VΩ; the 10A socket is crossed out](img/metro-en.png)

Yours may have the symbols in another order. Look for the same three.

**First time?** Watch the animated tutorials: [measure voltage](../voltaje/index.md) and [measure resistance](../resistencia/index.md).

<!-- menu: The dial -->

## Three positions are enough

![The dial on V⎓ for a battery, on Ω for a wire and on ))) to hear a beep](img/perilla-en.png)

### V⎓ | Voltage

How hard the battery pushes, or what reaches a plug. You measure it with power. Sometimes it says DCV. The V with a wave, V~, is for wall outlets: don’t use it.

### Ω | Resistance

How much a path resists the current. **Always without power**, with the battery unplugged.

### ))) | Continuity

It beeps if the wire is whole. Also without power.

<!-- menu: The leads -->

## Black in COM, red in VΩ

![Right: black in COM and red in VΩ, scales of 20 on volts and 200 on Ω, and the tips together read almost 0](img/metrosi-en.png)

<!-- vista: si -->

- Leave the leads there, for all five measurements.
- If your multimeter has numbers on the dial, pick 20 on V⎓ and 200 on Ω.
- Touch the probes together before measuring Ω. It should read almost 0. If not, check the meter’s own leads.

![Wrong: red in 10A, measuring Ω on a battery, and letting the tips touch](img/metrono-en.png)

<!-- vista: no -->

- Don’t put red in A or 10A. There the meter acts like a bare wire, and with the battery it can spark.
- Don’t measure Ω or continuity with the battery plugged in, and never on the battery itself.
- Don’t let the probes touch each other while you measure voltage.

<!-- menu: Measure -->

## Pick what you measure and type what it read

![Where the probes go: 1 battery alone, 2 Systemcore power, 3 chassis, 4 one wire, 5 CAN bus](img/medidas-en.png)

| What you measure | Dial | Where the probes go | First |
|---|---|---|---|
| Battery alone | V⎓ | Red to red and black to black, inside its connector | Unplug it. Wait 30 minutes after use, or 4 hours after charging |
| Systemcore power | V⎓ | In the power plug: red on +, black on − | Take the plug out of Systemcore, then turn the robot on |
| Chassis | Ω | One on the red of the robot’s connector and one on bare metal. Repeat with black | Unplug the battery and leave the main breaker on. Turn it off before you plug the battery back in |
| One wire | Ω | One on each end of the same wire | Unplug the battery and free both ends |
| CAN bus | Ω | One on yellow and one on green | Unplug the battery |

<!-- vista: multimetro -->

| What you measure | Reads | It is | What is next |
|---|---|---|---|
| Battery alone | < 0 V | Bad | Check your probes: red in VΩ and on red. If they are right, the battery is wired backwards. Don’t plug it in, and tell someone. |
| Battery alone | < 12.7 V | Careful | It is not full. Charge it and measure again. |
| Battery alone | 12.7 – 13.5 V | Good | It is full and ready. |
| Battery alone | 13.5 – 15 V | Careful | It just came off the charger. Let it rest and measure again. |
| Battery alone | > 15 V | Careful | A 12 V battery doesn’t read that. Check the dial and the decimal point. |
| Systemcore power | < 0 V | Bad | Red and black are swapped, or your probes are. Don’t plug it in until you know which. |
| Systemcore power | < 7 V | Bad | It is not enough. Unplug the battery, then check its breaker and tug each wire. |
| Systemcore power | 7 – 12 V | Careful | Systemcore turns on, but it is low. Measure the battery and look for a loose joint. |
| Systemcore power | 12 – 15 V | Good | It should almost match what the battery reads. |
| Systemcore power | 15 – 26 V | Careful | A 12 V battery doesn’t give that. Don’t plug it in until you know why. |
| Systemcore power | > 26 V | Bad | It is too much. Don’t plug it in. |
| Chassis | ≤ 120 Ω | Bad | Something touches the metal. Unplug the wires of one device at a time until it goes up: that was it. |
| Chassis | > 120 Ω | Good | It passes 2026 rule R611. OL is fine too. |
| One wire | 0 – 1 Ω | Good | The wire is whole. Move it while you measure to be sure. |
| One wire | > 1 Ω | Bad | It is broken or badly crimped. Check both ends first. |
| CAN bus | < 10 Ω | Bad | Yellow and green are touching. Look for a pinched wire. |
| CAN bus | 10 – 50 Ω | Bad | There is one terminator too many, the 120 Ω resistor at each end. Three together read 40. |
| CAN bus | 50 – 70 Ω | Good | Both terminators are there. The problem is something else. |
| CAN bus | 70 – 110 Ω | Careful | That is not normal. Measure at another point of the bus and move the connectors. |
| CAN bus | 110 – 130 Ω | Bad | A terminator is missing, or a wire is broken in the middle. |
| CAN bus | > 130 Ω | Bad | You don’t see any terminator. Check that your probes touch well. |

![Ranges for the five measurements, with a check mark on the good one](img/rangos-en.png)

Find where your number falls on each bar. ✓ is good, ! means careful and ✕ is bad.

![Three screens: OL, a single 1 on the left, and 100k](img/ol-en.png)

- **OL:** there is no path, or the number doesn’t fit on that scale.
- **A single 1 on the left:** on some meters it is the same as OL.
- **k means thousands:** 100 k is 100000 Ω.

> The 1 Ω limit for a wire is our own calculation: ten meters of the thinnest we use, 22 AWG, have 0.5 Ω. The CAN ranges are ours too, around the 40, 60 and 120 Ω in the [CAN guide](../../can/index.md#the-meter-tells-you-whats-wrong).

<!-- menu: It can’t -->

## What the multimeter doesn’t tell you

![A battery reads 12.7 but drops under load; motor current shows on the laptop; the number jumps when the wire moves](img/nopuede-en.png)

- **Whether the battery holds up.** A bad one can read 12.7 V and drop as soon as the motors pull. For that, measure its [internal resistance](../../baterias/index.md#how-to-know-if-its-good) with a tester.
- **How much current a motor pulls.** Don’t measure it with the multimeter. See it in Phoenix Tuner X, REV Hardware Client 2 or the robot’s log.
- **A fault that comes and goes.** Move the wire while you measure and see if the number jumps.

<!-- menu: Next -->

## Keep going

- [Diagnosis](../diagnostico/index.md): what to measure depending on what the robot does.
- [Batteries](../../baterias/index.md): what to do with the number you got.
- [How to use a multimeter](https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter/all): with photos, from SparkFun.
- [Circuit lab](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab): practice with a virtual voltmeter, from PhET. Free.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): from WPILib, the source of 12.7 to 13.5 V.
- [Systemcore datasheet](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): its 7 to 26 V input.
- [2026 inspection checklist](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): the 120 Ω to the chassis.
- [Wire table](https://hyperphysics.gsu.edu/hbase/Tables/wirega.html): the resistance of each size.

> Checked on December 30, 2026. Rule R611 is from 2026: check the 2027 manual when it comes out on January 9.
