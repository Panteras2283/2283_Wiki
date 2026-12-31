# Measure resistance: is this wire broken?

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/resistencia/)

Six steps to know if a wire works inside, even if it looks fine outside.

![How to measure resistance in six steps: unplug the battery, dial on Ω, touch the tips together, one tip on each end of the wire, almost 0 if it is whole and OL if it is broken](img/resistencia-en.gif)

It doesn’t matter which tip goes where.

<!-- vista: peligro -->

> **Never measure Ω with the battery plugged in.** The number comes out wrong and you can damage the meter.

<!-- menu: Steps -->

## Now you do it

1. **Unplug the battery.** Turn off the main breaker, then pull the connector apart.
2. **Turn the dial to Ω.** If it has numbers, pick 200. The leads stay in COM and VΩ.
3. **Touch the two tips together.** It should read almost 0. If not, the meter or its leads are bad.
4. **One tip on each end of the wire.** Free both ends first, so you measure only that wire.
5. **Almost 0: it is whole.** 1 Ω or less is good. Move it while you measure: if the number jumps, it is breaking inside.
6. **OL: it is broken.** Some meters show a 1 at the far left with no other digits. It means the same.

<!-- menu: What it says -->

## What the number means

| You measure, battery out | Good | Bad |
|---|---|---|
| A wire | 1 Ω or less | More than 1 Ω, or OL |
| CAN, yellow to green | About 60 Ω | Almost 0: there is a short. About 40 or 120 Ω, or OL |
| Chassis, with the main breaker on: from the red of the robot’s connector to bare metal, then from the black | More than 120 Ω, or OL | 120 Ω or less |

The 1 Ω limit is our own calculation. The others come from the [CAN guide](../../can/index.md#the-meter-tells-you-whats-wrong) and 2026 rule R611.

<!-- menu: Next -->

## Keep going

- [Measure voltage](../voltaje/index.md): the other tutorial, to know if the battery is full.
- [Multimeter](../multimetro/index.md#pick-what-you-measure-and-type-what-it-read): type what it read and it tells you what is next.
- [Connectors](../conectores/index.md): how to redo a bad crimp.
- [How to measure resistance](https://learn.adafruit.com/multimeters/resistance): with photos, from Adafruit.

> Checked on December 30, 2026.
