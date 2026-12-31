# Wiring: routing, securing and repair

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/cables/)

How to run wires so nothing pulls on them, nothing snags them and you can fix them quickly between matches.

<!-- menu: The idea -->

## The pull never reaches the connector

![Wrong: every pull reaches the connector. Right: a zip tie takes the pull and a loose curve is left](img/jalon-en.png)

- **Wrong:** the wire goes straight in, and the connector comes out or breaks.
- **Right:** hold the wire near the connector and leave a loose curve between the two. This is called strain relief.

<!-- menu: Plan -->

## Plan the route before you cut

![Six steps: put everything in place, move the mechanism, pick a path, measure with string, label and secure](img/planea-en.png)

1. **Place everything first.** Mount controllers, motors and sensors before wiring.
2. **Move every mechanism.** With the robot off, move it by hand from end to end. Mark where it passes.
3. **Pick a path.** Follow the frame, away from chains, gears, sharp edges and the floor.
4. **Measure with string.** Follow the whole route and add a little so you can redo an end.
5. **Label both ends.** Write the motor’s name and its ID or channel.
6. **Secure it last.** Check that everything works, then add the zip ties.

<!-- menu: Wire size -->

## Which wire goes where

![Six wires to scale, 4 to 22 AWG, and what each one connects](img/grosor-en.png)

The copper is to scale. In AWG, a smaller number is a thicker wire.

<!-- vista: detalle -->

| Circuit | Minimum |
|---|---|
| Battery, main breaker and power distribution | 6 AWG |
| 31 to 40 A breaker | 12 AWG |
| 21 to 30 A breaker | 14 AWG |
| 6 to 20 A breaker | 18 AWG |
| Breaker of 5 A or less | 22 AWG |
| Signals, including CAN | 28 AWG |

These are the minimums in 2026 rules R609 and R622. For CAN, use 22 AWG, because thinner wire breaks easily.

### Our battery uses 4 AWG

![4 AWG wire loses 0.16 V and 6 AWG 0.26 V, per meter at 200 A](img/cuatro-en.png)

We use silicone wire, one step thicker than the minimum. It has worked very well for us.

<!-- vista: detalle -->

| | 6 AWG | 4 AWG |
|---|---|---|
| Resistance per meter | 1.30 mΩ | 0.82 mΩ |
| Voltage lost at 200 A, per meter | 0.26 V | 0.16 V |

- **Less resistance:** the thicker copper has 37% less, so more voltage reaches the motors when they pull hard. Count the red and the black wire when you measure the length.
- **Easier to route:** silicone wire bends easily. That comes from its fine strands and soft jacket. The lower resistance comes only from the thicker copper.
- **Protect it:** silicone cuts more easily than regular insulation. Keep it away from sharp edges and don’t over-tighten the zip ties.

To make the change:

- **Lugs:** use 4 AWG lugs and a crimper with a 4 AWG die. A 6 AWG lug doesn’t fit, and cutting off strands to make it fit loses the advantage.
- **Battery connector:** we use the SB50 with 4 AWG contacts. Standard contacts only go up to 6 AWG, so check the size before you crimp. Keep the housing red or pink so you can still borrow batteries and chargers.
- **REV distribution (PDH):** it takes bare 4 AWG stranded wire with no ferrule. Strip 20 mm (3/4″).
- **Copper only:** check that the wire says copper and not CCA, which is copper-coated aluminum and has more resistance.

> A loose lug wastes more voltage than you gain with thicker wire. Check the crimps and nuts first.

### Colors

![Positive: red, yellow, white, brown or black with a stripe. Negative: black or blue](img/colores-en.png)

Positive: red, yellow, white, brown or black with a stripe. Negative: black or blue. This is rule R624.

> These are 2026 rules. Check the 2027 manual when it comes out on January 9.

<!-- menu: Moving parts -->

## Wires on something that moves

The wire should always bend in a wide curve, never at a point.

![Elevator with cable chain, arm with the wire next to the pivot, and a radius of 10 times the wire’s thickness](img/mueve-en.png)

### Elevator

Use cable chain. One end is fixed to the frame and the other to the carriage.

### Arm or turret

Cross as close to the pivot as you can. The wire’s length barely changes there.

### How wide

The curve’s radius should be at least 10 times the wire’s thickness. For a 4 mm wire, that is 4 cm.

> Secure the wire on both sides of the moving part. Then move it by hand from end to end, with the robot off, and look for where it stretches or snags.

<!-- menu: Secure -->

## What to hold them with

![Zip tie, hook-and-loop strap, braided sleeve, cable chain and rubber grommet](img/sujetar-en.png)

- **Zip ties:** almost everything. Cut the tail flush, because it leaves a sharp edge.
- **Hook-and-loop straps:** wires you remove often.
- **Braided sleeve:** several wires together, or where something may rub.
- **Cable chain:** elevators and long straight movements.
- **Rubber grommet:** holes in metal that a wire goes through.

![Right: zip tie near the connector, separate bundle, SB50 secured and lights visible](img/sujetasi-en.png)

<!-- vista: si -->

- Put a zip tie near every connector and on both sides of every moving part.
- Gather extra wire in a small bundle and tie it separately.
- Use a zip tie or clip on connectors that can pop loose, like the battery’s SB50.
- Keep the lights on the controllers visible.

![Wrong: zip tie too tight, too many zip ties, and a wire tied to something that spins](img/sujetano-en.png)

<!-- vista: no -->

- Don’t tighten a zip tie so much that it dents the wire.
- Don’t tie it every inch. It makes repairs much slower.
- Don’t tie a wire to something that spins.

<!-- menu: Ends -->

## Strip the right amount

How much to strip depends on the connector. The copper is to the same scale in all five.

![How much to strip: PDH motor channel 12 mm, PDH battery input 20 mm, Wago 221 11 mm, CAN on the roboRIO 8 mm and CAN on the PDH 9 mm](img/largos-en.png)

PDH is REV’s Power Distribution Hub. In Wago’s bigger series, 221-6xx, it is 12 to 14 mm: it is printed on the side.

![On a PDH motor channel. Good: all the copper inside. Too much: copper shows outside. Too little: it clamps the plastic](img/pelado-en.png)

- **Good:** all the copper is inside the connector.
- **Too much:** the copper outside can touch another wire.
- **Too little:** the terminal clamps the plastic and makes no contact.

**Tug every wire** after connecting it. If it comes out on the bench, it would have come out in a match. Also check that no loose copper strand is sticking out.

<!-- menu: Repair -->

## Repair a damaged wire

> Turn the robot off and unplug the battery before touching any wire.

![Find the sharp edge, cut out the damage, add a piece, join, tug and insulate, and secure both sides](img/repara-en.png)

1. **Find out why it happened.** If you don’t remove what cut it, it will be cut again.
2. **Cut out the damage.** Go back to clean, shiny copper on both sides.
3. **If it is too short, add a piece.** Use the same size or thicker, and the same colors.
4. **Join it.** Use a lever connector (Wago 221), a crimped splice or an Anderson connector, sized for your wire.
5. **Tug and insulate.** Test the joint and cover all the copper. Slide the heat shrink on before joining.
6. **Secure both sides.** That way nothing pulls on the joint. Then test the mechanism.

### In a hurry, between matches

A lever connector is the fastest fix.

![Power off and strip 11 mm, insert the wires with the levers up, close, tug and secure both sides](img/rapida-en.png)

1. **Power off and strip.** 11 mm on each end, for the Wago 221.
2. **Insert the wires.** Levers up, wire all the way in, levers down.
3. **Tug, secure and write it down.** It goes on the pit list: do the permanent repair at the end of the day.

### If it is a CAN wire

![Right: yellow to yellow and green to green, each in its own connector](img/cansi-en.png)

<!-- vista: si -->

- Join yellow to yellow and green to green, and keep the pair twisted. The [CAN guide](../can/index.md) explains how to find the break.

![Wrong: yellow and green swapped. Wrong: wires twisted and taped](img/canno-en.png)

<!-- vista: no -->

- Don’t swap yellow and green.
- Never join any wire by just twisting and taping it. It loosens with vibration, heats up, and the tape peels off.

<!-- menu: Faults -->

## What the fault tells you

![Five faults: a wire that stretches, a connector half in, a burnt terminal, a bigger breaker and a loose thick wire](img/fallacable-en.png)

- **It fails only when the mechanism moves:** a wire that stretches, or is broken inside the plastic right where it bends.
- **It fails after a hit:** a connector that is half in or not secured.
- **The plastic is hot, brown or melted:** a loose terminal or a wire that is too thin. Replace it, don’t reuse it.
- **The breaker keeps tripping:** a jammed mechanism, or copper touching metal. Don’t put in a bigger breaker.
- **The whole robot shuts off:** the thick wire connections: battery, main breaker and distribution. You shouldn’t be able to turn them by hand.

<!-- menu: Checklist -->

## Before every match

![Move the mechanism, tug the connectors, check that the battery cables don’t rotate and look for broken zip ties](img/antes-en.png)

- **Move** each mechanism by hand, powered off, and watch the wires.
- **Tug** the motor and CAN connectors gently.
- **Check** that the battery cables don’t rotate.
- **Look** for broken zip ties and hanging wires.

<!-- menu: Next -->

## Keep going

- [CAN](../can/index.md): how it works, how to wire it and how to find a fault.
- [Screws](../tornillos/index.md): sizes, drills and lengths.
- [WPILib wiring best practices](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/wiring-best-practices.html): the official wiring guide.
- [How to wire a robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): step by step, with photos.
- [Bend radius](https://www.igus.com/info/energy-chains-select-bend-radius-cable-carrier-ca): how to choose a cable chain, from igus.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): wire, lugs and SB50, from WPILib.
- [PDH wiring](https://docs.revrobotics.com/ion-control/pdh/gs/wiring): which wire fits each terminal, from REV.
- [Wago 221](https://www.wago.com/us/wire-splicing-connectors/221): how to open and close each lever, from Wago.
- [Wire table](https://hyperphysics.gsu.edu/hbase/Tables/wirega.html): the resistance of each size.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): the full electrical rules, section 8.
