# Sensors and LEDs: which to use and which no longer work

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/sensores/)

Systemcore gives sensors 3.3 V. The roboRIO gave 5 V, so some of the ones we own won’t work the same.

![Beam sensor: with no piece, the light arrives and the signal is high. With a piece in the way, the light doesn’t arrive and the signal drops](img/barrera-en.png)

A digital sensor only says two things: high or low.

<!-- menu: Which one -->

## What do you want to know

![Six sensors: limit switch, beam sensor, CANrange, absolute encoder, Pigeon 2 and color sensor](img/cualsensor-en.png)

- **Did it reach the end?** Limit switch, or a magnetic one if it takes hits.
- **Is there a piece inside?** Beam sensor, from one side to the other.
- **How far is it?** CANrange, on CAN.
- **What angle is the arm at?** CANcoder or an absolute encoder.
- **Which way is the robot facing?** Pigeon 2, on CAN.
- **What color is it?** REV color sensor, closer than 10 cm.

### Why an arm needs an absolute encoder

![On power-up, with the arm at 40 degrees: the motor’s encoder says 0 and the absolute one says 40](img/olvida-en.png)

- **The motor’s encoder:** it forgets where it is when it turns off. It wakes up at zero.
- **An absolute encoder:** it already knows the angle when it turns on.

<!-- menu: 3.3 V -->

## Does it work on 3.3 V

![Eight sensors and the voltage they need, next to Systemcore’s 3.3 V: five work, two don’t, and the CAN ones run on 12 V](img/volts-en.png)

<!-- vista: detalle -->

| Sensor | Needs | On Smart I/O |
|---|---|---|
| Mechanical limit switch | Nothing | Yes |
| REV magnetic limit switch | 3.3 to 5 V | Yes. It is NO: a broken wire looks like “not touched” |
| Adafruit beam sensor, 5 mm | 3.3 to 5.5 V | Yes |
| REV Through Bore Encoder | 3.3 to 5 V | Yes |
| REV Color Sensor V3 | 3.3 V | Yes, on the I2C port |
| E18-D80NK infrared | 5 V | No |
| Banner QS18 | 10 to 30 V | No |
| CANcoder, CANrange, Pigeon 2 | 12 V | They don’t go there: they go to CAN and the distribution |

Read the label on yours. In 2024 and 2025 we used infrared sensors with the roboRIO, and the code doesn’t say which model. Check them before you count on them.

### If it needs 5 or 12 V, use a CANdi

![A 5 or 12 V sensor wired to a CANdi, which powers it, reads it and sends the data to Systemcore over CAN](img/candi-en.png)

It is the easiest way. The [CANdi](https://store.ctr-electronics.com/products/candi) has two inputs and gives its sensors up to 0.3 A in total.

<!-- menu: Wire it -->

## Wire a limit switch

![Five steps: cut the power, C to − and NC to signal, a broken wire also stops the motor, test by hand and write it in the code](img/conectalimit-en.png)

1. **Cut the power.** Always first.
2. **Use two wires.** On the switch, C (or COM) goes to − and NC goes to signal. NO and 3.3 V stay empty.
3. **Why NC?** If the wire breaks, the robot reads the same as when it reached the end. Your code must stop the motor.
4. **Test it by hand.** Watch the value before you move the motor: on the System page of [Systemcore’s dashboard](https://docs.wpilib.org/en/stable/docs/software/systemcore-info/systemcore-web-dashboard.html), or in AdvantageScope if your code publishes it.
5. **Write down what it means.** With NC, touched reads `true`. Put it in a comment in the code.

<!-- menu: Letters -->

## What NPN, PNP, NO and NC mean

![NPN pulls the signal down. PNP leaves it the same. NO is open and closes when touched. NC is closed and opens when touched](img/letras-en.png)

### NPN | Works

It pulls the signal down. Systemcore holds it up, so it notices the change. It must also run on 3.3 V.

### PNP | Don’t buy it

It pushes the signal up, where it already is. It never changes. It only works with a CANdi.

### NO | Open

It closes when touched. A broken wire looks like “not touched”.

### NC | Closed

It opens when touched. A broken wire looks like “touched”. Use it at the ends of travel.

> This comes from how the port is built: a 1.8 kΩ resistor that holds the signal up. Alpha units have it the other way. We have not tried it on the bench yet.

<!-- menu: LEDs -->

## LEDs: data from one side, power from another

![The distribution feeds a 5 V regulator, which feeds the strip. Systemcore only sends the data. The regulator’s − and Systemcore’s are joined](img/ledcable-en.png)

![Current of 30, 60 and 144 LEDs, in normal use and all white. It is almost always more than the 0.85 A Systemcore gives](img/cuantosleds-en.png)

<!-- vista: detalle -->

| How many LEDs | Normal | All white, at full |
|---|---|---|
| 30 | 0.6 A | 1.8 A |
| 60 | 1.2 A | 3.6 A |
| 144 | 2.9 A | 8.6 A |

It is our own calculation: 20 mA per LED in normal use and 60 mA at most.

![Four steps: 5 V regulator, join the blacks, data on the signal wire and a level shifter if it flickers](img/tiraled-en.png)

1. **Feed the strip from a 5 V regulator.** Never from the 3.3 V pin: all the ports together give a safe 0.85 A. Pick one that gives more amps than your strip needs, or lower the brightness.
2. **Join the blacks.** The regulator’s − and the Smart I/O port’s − must be connected.
3. **Send the data on the signal wire.** Use a WS2812B strip. WPILib doesn’t support WS2815 or DotStar.
4. **Does it flicker?** Put a level shifter near the first LED. Systemcore sends 3.3 V and some strips need 3.5 V.

<!-- menu: Do and don’t -->

## Before you buy or mount

![Right: count the six ports, protect the sensor with its light in view and leave a loose curve in the cable](img/sensorsi-en.png)

<!-- vista: si -->

- Count the ports: Smart I/O has 6. A quadrature encoder uses two.
- Put the sensor where it won’t get hit and where you can see its light.
- Leave some slack in the cable. See [Wiring](../../cables/index.md).

![Wrong: a servo on Smart I/O, a roboRIO I2C cable with two strands swapped, SPI, and + touching −](img/sensorno-en.png)

<!-- vista: no -->

- Don’t plug a servo into Smart I/O. It needs its [own power](../../systemcore/index.md#servos).
- Don’t reuse a roboRIO I2C cable without checking it: two strands are swapped.
- Don’t use SPI. Systemcore doesn’t have it.
- Don’t let + touch −. A short turns off the 3.3 V of every sensor.

<!-- menu: Next -->

## Keep going

- [Systemcore](../../systemcore/index.md#what-goes-in-each-plug): the pins of each port.
- [Components](../componentes/index.md): CANcoder, Pigeon 2.0 and Through Bore, with their wires and lights.
- [Connectors](../conectores/index.md): which terminal sensors use.
- [Digital inputs](https://docs.wpilib.org/en/latest/docs/hardware/sensors/digital-inputs-hardware.html): from WPILib.
- [LEDs](https://docs.wpilib.org/en/latest/docs/software/hardware-apis/misc/addressable-leds.html): strips, power and code, from WPILib.
- [Systemcore datasheet](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): voltages and currents.
- [NeoPixel guide](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels): how to power a strip, from Adafruit.
- [NPN or PNP](https://www.balluff.com/en-us/blog/npn-vs-pnp-sensing): with drawings, from Balluff.
- [What was removed in 2027](https://docs.wpilib.org/en/latest/docs/yearly-overview/removed-features.html): from WPILib.

> Checked on December 31, 2026.
