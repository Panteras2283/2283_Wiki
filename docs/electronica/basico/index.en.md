# The basics: volts, amps and ohms

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/basico/)

Three words explain almost everything on the board. Think of water.

![A water tank: the height is the voltage, the water going through is the current and the narrow part of the pipe is the resistance](img/agua-en.png)

The battery is the tank. The wires are the pipes.

<!-- menu: Words -->

## Three words and one formula

![Voltage: the multimeter reads 12.7 V on the battery. Current: 0.1 A for a sensor, 40 A for a motor. Resistance: a tight lug and a loose one that gets hot. 100 A times 0.01 Ω is 1 V](img/palabras-en.png)

### V | Voltage, in volts

How hard the battery pushes. Ours is 12 V. Full, it reads 12.7 to 13.5 V.

### A | Current, in amps

How much electricity goes through. A sensor asks for less than 0.1 A. A motor pushing hard, 40 A or more.

### Ω | Resistance, in ohms

How much the path gets in the way. A good wire hardly does. A loose lug does.

### V = A × Ω | The only formula

It says how much voltage is lost along a path. With a loose lug of 0.01 Ω and 100 A, 1 V is lost there.

<!-- menu: The path -->

## Where the current goes

It leaves through the red wire and comes back through the black one. The numbers match the steps.

![The full loop: battery, main breaker, distribution, controller and motor through the red wire, and back through the black one](img/lavuelta-en.png)

![The five parts of the path: battery, 120 A main breaker, distribution with its breakers, controller and motor](img/partes-en.png)

1. **Battery.** It stores the energy. The [Batteries](../../baterias/index.md) guide says how to look after it.
2. **Main breaker.** The red button turns everything off. It also trips by itself if too much current goes through for too long.
3. **Distribution.** It shares out the current. Each output has its breaker or its fuse.
4. **Controller.** It gives the motor the part the code asks for. In a Kraken it is built in.
5. **Motor.** It uses the current to turn and sends it back through the black wire.

Current always goes all the way around:

![With the full loop the motor turns. With the black wire cut, it doesn’t](img/cortado-en.png)

- **Complete:** the motor turns.
- **Cut:** if the red or the black is cut anywhere, that whole path goes dead.

<!-- menu: Two wires -->

## Two kinds of wire

![Thick: red and black to a motor. Thin: the yellow and green CAN pair, and the three wires of a sensor](img/doscables-en.png)

### Thick | Carries power

Red and black. It feeds motors and devices. The more amps, [the thicker](../../cables/index.md#which-wire-goes-where).

### Thin | Carries information

Yellow and green for [CAN](../../can/index.md), or three wires together for a sensor. It hardly carries any current.

<!-- menu: Short -->

## What a short is

There is almost no resistance, so the current shoots up and the wire gets hot in seconds.

![Short: red touches black. Short: both touch the metal. Almost a short: only red touches the metal](img/corto-en.png)

- **It is a short:** red touches black with nothing in between.
- **It is a short too:** both touch the robot’s metal.
- **One mistake away from a short:** only one touches the metal. Fix it now.

The breaker cuts the current before the wire burns.

![The breaker protects the wire, not the person. Don’t swap a 40 for a 60. There is no breaker between the battery and the main breaker](img/elbreaker-en.png)

- **It protects the wire, not you.**
- **Never swap it for a bigger one.** The wire could burn before the breaker trips.
- **Careful here:** between the battery and the main breaker, no breaker will save you.

<!-- menu: Stay safe -->

## How not to get hurt

![A wrench touching both battery terminals gets red hot. Take off rings and bracelets](img/quema-en.png)

<!-- vista: peligro -->

> **12 V won’t shock you, but it will burn you.** A ring or a wrench touching both battery terminals gets red hot. Take off rings and bracelets.

![Right: main breaker off and battery unplugged, glasses, calling out before turning on, and covered terminals](img/cuidasi-en.png)

<!-- vista: si -->

- Turn off the main breaker and unplug the battery before you touch a wire.
- Wear glasses when you cut, crimp or solder.
- Call it out loud before you turn the robot on.
- Cover the battery terminals. They are always live.

![Wrong: a tool on the battery, bare wires hanging, and a device when you don’t know which wire is red](img/cuidano-en.png)

<!-- vista: no -->

- Don’t rest tools on the battery.
- Don’t work with bare wires hanging.
- Don’t plug something in if you don’t know which one is red. [Measure it](../voltaje/index.md) first.

<!-- menu: Next -->

## Keep going

- [Measure voltage](../voltaje/index.md) and [measure resistance](../resistencia/index.md): animated tutorials.
- [Connectors](../conectores/index.md): how to make an end that holds.
- [Circuit lab](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab): build a circuit and short it without burning anything, from PhET. Free.
- [FIRST safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): batteries, glasses and what to do in an accident.

> Checked on December 31, 2026.
