# Connectors: crimp, solder and test

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/conectores/)

Most faults are at the end of the wire, not in the middle. Here is how to make one that lasts the whole regional.

![Three crimps. Right: the copper fills the barrel and goes no further. Wrong: strands outside. Wrong: it clamps the plastic](img/ponchado-en.png)

Crimping is squeezing a metal terminal onto the copper with a special tool.

![Right: a crimper with slots of several sizes. Wrong: regular pliers](img/herramienta-en.png)

- **Crimper:** it has a slot for each size.
- **Regular pliers:** they don’t work. They flatten the terminal and the wire can come out.

<!-- menu: Which one -->

## Which connector goes where

The connector is on top and how much to strip is below. The bare copper is to the same scale in all of them.

![Ten connectors with their strip length: SB50 14 mm, Powerpole PP45, PP30 and PP15 9.5 mm, Wago 221 11 mm, ring terminal as the terminal asks, PDH 12 mm, Molex SL 2.5 to 3.2 mm, Micro-Fit+ 2.5 to 2.9 mm and ferrule 8 mm](img/cualva-en.png)

- **Battery: SB50.** With 6 AWG wire. With 4 AWG, use [contacts of that size](../../cables/index.md#which-wire-goes-where).
- **Motors: Powerpole PP45.** 14 to 10 AWG. Its contact is an open U.
- **Medium devices: PP30.** 16 to 12 AWG.
- **Small devices: PP15.** 20 to 16 AWG. The housing is the same, the contact changes.
- **Join or repair: Wago 221.** Up to 20 A. On a 40 A motor use PP45. 10 AWG doesn’t fit.
- **Kraken screws: #6 ring terminal.** Strip what the terminal asks for. 10 AWG recommended.
- **REV distribution: nothing.** Bare copper goes in.
- **CAN and sensors on Systemcore: Molex SL.** 24 to 22 AWG, with gold contacts.
- **Systemcore power: Micro-Fit+.** The length is for the CAN wire, 20 AWG. The one for power, 18 AWG, is to be confirmed.
- **Small button connectors, like the CANivore’s: ferrule.** It is a little tube that keeps the strands together. It is optional.

<!-- vista: detalle -->

| Where | Connector | Wire | Strip |
|---|---|---|---|
| Battery | Anderson SB50 | 6 AWG. With 4 AWG, use [contacts of that size](../../cables/index.md#which-wire-goes-where) | 14 mm |
| Motors | Powerpole PP45 | 14 to 10 AWG | 9.5 mm |
| Medium devices | Powerpole PP30 | 16 to 12 AWG | 9.5 mm |
| Small devices | Powerpole PP15 | 20 to 16 AWG | 9.5 mm |
| Join or repair | 4 mm² Wago 221, up to 20 A. On a 40 A motor use PP45 | With 2, 3 or 5 levers on the same side: 24 to 12 AWG. Inline, 221-2401: 18 to 12 AWG stranded. 10 AWG fits in none | 11 mm |
| Kraken screws | #6 ring terminal | 10 AWG recommended | What the terminal asks for |
| REV distribution, motors | None, bare copper goes in | 24 to 8 AWG | 12 mm |
| CAN and sensors on Systemcore | Molex SL, gold contacts | 24 to 22 AWG | 2.5 to 3.2 mm |
| Systemcore power | Micro-Fit+ | 18 AWG for power, 20 AWG for CAN | 2.5 to 2.9 mm on 20 AWG. On 18 AWG, to be confirmed |
| Small button connectors (Weidmüller) | Ferrule, optional | 24 to 16 AWG | 8 mm |

Use the screws the Kraken X60 comes with: a longer one can damage it. The power ones take 0.9 N·m and the CAN ones 0.6 N·m.

![Back of a Kraken: two large screws for red and black, at 0.9 N·m, and two small ones for CAN, at 0.6 N·m](../motores/img/kraken-en.png)

<!-- menu: Crimp -->

## Make a Powerpole step by step

![Strip 9.5 mm, twist the strands, put the copper in the contact, crimp, push the contact into the housing until it clicks and tug](img/powerpole-en.png)

1. **Strip 9.5 mm.** Don’t cut any strand. If you cut several, start over.
2. **Gather the strands.** Twist them a little with your fingers. Don’t put solder on them.
3. **Put the copper in the contact.** Pick the one for your wire size. The plastic stays outside, right against the barrel, the little tube the copper goes in.
4. **Crimp.** Use the slot for your size and squeeze until the tool opens by itself.
5. **Push it into the housing.** The edge with the hook faces the flat spring. Push until you hear a click.
6. **Tug it.** If it comes out by hand, it was going to come out in the match.

**The PP45 is different.** Its barrel is an open U: put the contact in the crimper first, with the U facing up, and then put the copper in.

![Right: red to red and black to black. Wrong: crossed. The housings slide onto each other](img/unepp-en.png)

- **Right:** red to red and black to black, always.
- **Wrong:** backwards, a SPARK MAX is damaged for good.
- **To join two housings, slide them.** If you snap them together, they break.

> Before you connect a new device, [measure its plug](../multimetro/index.md#pick-what-you-measure-and-type-what-it-read).

<!-- menu: Systemcore -->

## For Systemcore, buy the cables ready made

![The crimper costs US$496 and the ready made cable is the better buy. Gold with gold is right, tin with gold is wrong. A multimeter checks which pin each wire goes to](img/sccables-en.png)

### US$496 | The official crimper

That is what DigiKey asks for the Molex SL one. The power connector needs two more, one for 18 AWG and one for 20 AWG. Cables that come crimped are far cheaper.

### Gold | Not tin

The ports are gold. Check that your terminals are too, because mixed they can corrode.

### Pins | Check them with the multimeter

A bought cable can have another order. Use continuity to find which pin each wire goes to and compare it with [Systemcore’s pins](../../systemcore/index.md#what-goes-in-each-plug) before you plug it in.

<!-- menu: Solder -->

## Solder only boards and sensors

![Three solder joints. Right: volcano shape. Cold: a ball that didn’t stick. Bridge: it joins two points](img/soldadura-en.png)

![Solder: boards, LED strips and sensors. Don’t solder: power wires](img/sueldaono-en.png)

- **Solder these:** boards, LED strips and thin sensor wires.
- **Don’t solder these, crimp them:** the robot’s power wires.

![Get ready, heat the iron to 350 or 370 °C, clean the tip, heat both parts, bring the solder, wait and wash your hands](img/soldar-en.png)

1. **Get ready.** Glasses, an open window or a fume extractor, and no food on the table.
2. **Heat the iron.** Start at 350 °C with leaded solder or 370 °C with lead-free.
3. **Clean and wet the tip.** Wipe it on the sponge and put a little solder on it.
4. **Heat both parts.** Touch the wire and the board at the same time, two or three seconds.
5. **Bring the solder to the joint.** Not to the iron’s tip. Let it flow and take it away.
6. **Don’t move it.** Wait for it to cool and see if it looks like a volcano.
7. **Wash your hands.** Above all if you used leaded solder.

![Manufacturers ask for 315 to 427 °C, we start at 350 or 370. A burn goes under the tap for 20 minutes](img/calorquema-en.png)

- **Temperature:** 350 and 370 °C are our own starting point. Manufacturers ask for 315 to 427 °C depending on the solder.
- **Burned yourself?** Cool tap water for 20 minutes, no creams, and tell an adult.

<!-- menu: Test -->

## Test your crimp before you trust it

![Make a sample, hang weight from it, stand to one side, and on the robot only tug by hand](img/prueba-en.png)

- **Make a sample** with the same wire and the same tool.
- **Hang weight from it** or pull it with a luggage scale. If it holds what is shown below, you can make the robot’s.
- **Stand to one side,** not in front, in case it lets go.
- **Never pull like that on a wire that is already on the robot.** Give those only a firm tug by hand.

![What it should hold: 22 AWG 3.6 kg, 18 AWG 9 kg, 14 AWG 23 kg, 12 AWG 32 kg, 10 AWG 36 kg and 6 AWG 45 kg](img/aguanta-en.png)

<!-- vista: detalle -->

| Wire | It should hold |
|---|---|
| 22 AWG | 3.6 kg |
| 18 AWG | 9 kg |
| 14 AWG | 23 kg |
| 12 AWG | 32 kg |
| 10 AWG | 36 kg |
| 6 AWG | 45 kg |

These are the minimums in the UL 486A standard, taken from Cirris and Checkline because the standard is sold.

<!-- menu: Do and don’t -->

## What makes the difference

![Right: contact, slot and wire of the same size, heat shrink before joining, a label on both ends and spare cables](img/confsi-en.png)

<!-- vista: si -->

- Use a contact, a crimper slot and a wire of the same size.
- Slide the heat shrink on before you join. Pick the largest one that shrinks well onto your wire.
- Label both ends.
- Take cables to the regional that are already made and tested.

![Wrong: solder on a wire you are going to crimp, two wires in one terminal, and squeezing a bad crimp again](img/confno-en.png)

<!-- vista: no -->

- Don’t put solder on a wire you are going to crimp.
- Don’t put two wires in the same terminal of the distribution. 2026 rule R618 allows one.
- Don’t fix a bad crimp by squeezing it again. Cut it and make another.

<!-- menu: Next -->

## Keep going

- [Wiring](../../cables/index.md): which size to use, how much to strip and how to repair one.
- [Multimeter](../multimetro/index.md): how to know if your cable came out right.
- [Powerpole](https://www.farnell.com/datasheets/3046063.pdf): contacts and sizes, from Anderson.
- [How to crimp a Powerpole](https://www.westmountainradio.com/pdf/PWRcrimpmanual.pdf): with drawings, from West Mountain Radio.
- [Anderson connectors](https://docs.revrobotics.com/brushless/tips/anderson-connectors): tips from REV.
- [Kraken X60 wiring](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity): screws and torque, from WCP.
- [Molex SL strip length](https://static.chipdip.ru/lib/280/DOC011280319.pdf): the sheet for the 63811-8700 crimper, from Molex.
- [WPILib basic wiring](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-1/basic-robot-wiring.html): button connectors and ferrules.
- [Molex FIRST portal](https://www.molex.com/en-us/experience/first-robotics): the SL family. The terminals it lists are tin; for Systemcore ask for the gold ones, 16-02-0103 or 16-02-0115.
- [Soldering guide](https://learn.adafruit.com/adafruit-guide-excellent-soldering): photos of good and bad joints, from Adafruit.
- [Pull test](https://cirris.com/crimp-pull-testers-pullout-force-per-wire-size/): the force table, from Cirris.
- [Burns](https://www.nhs.uk/conditions/burns-and-scalds/treatment/): what to do, from the NHS.

> Checked on December 31, 2026. Prices and rules change: R618 is from 2026.
