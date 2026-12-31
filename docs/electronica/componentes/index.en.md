# Components: what each part is and how to wire it

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/componentes/)

The parts we use on the board and on the mechanisms. Tap a drawing to go to its section.

![Eight parts: PDH, breakers and fuses, CANcoder, Pigeon 2.0, Through Bore, Wago 221, LEDs and network switch](img/indicepiezas-en.png)

> Turn the robot off and unplug the battery before you connect or remove any part on this page.

<!-- menu: PDH -->

## PDH: shares out the current

REV’s Power Distribution Hub takes the battery and shares it out. Each motor and each device gets its own channel, with its own protection.

![PDH with numbers: channels 0 to 19 on the sides, 20 to 22 and 23 at the bottom left, display, CAN, terminator, STATUS light and battery input](img/pdhpartes-en.png)

With the display at the bottom, black goes on top on the left side and red goes on top on the right side. Follow the colour painted next to each lever.

### What goes in the bottom channels

![Channel 20: roboRIO, 10 A fuse. Channel 21: radio, 10 A. Channel 22: pneumatics, 20 A. Channel 23: LEDs, up to 15 A](img/pdhbajos-en.png)

- **20, 21 and 22:** always have power. One is only for the controller and another only for the radio. The order is an example, because the three are the same.
- **Pneumatics:** only if the robot uses it. It is the only 20 A fuse allowed here.
- **23:** code can turn it off. Good for LEDs.
- **0 to 19:** the motors, each with its own breaker. We haven’t written down yet [which channel each Hurakán motor uses](../robot/index.md#help-us-confirm-it).

### What each channel light says

![Off: there is power. Solid red: no power. Blinking red: it failed earlier](img/luzcanal-en.png)

- **Off:** all good, the channel has power.
- **Solid red:** no power. The breaker or fuse is missing, loose or tripped. On 23, code may also have turned it off.
- **Blinking red:** it failed earlier and is back. Find out why, then press **MODE** to clear the warning.

### What the STATUS light says

![Solid green, solid blue, solid cyan, blinking magenta, orange with blue, and orange with yellow](img/luzpdh-en.png)

- **Solid green:** it is talking to the controller.
- **Solid blue:** it is on, but nobody is talking to it. Check CAN.
- **Solid cyan:** it is talking to REV Hardware Client on the laptop.
- **Blinking magenta:** it lost the controller.
- **Orange and blue:** low battery.
- **Orange and yellow:** CAN fault. Follow the [CAN](../../can/index.md) guide.

On this whole page, the rhythm in the drawings is approximate.

### The usual mistake

![Wrong: the controller on channel 23. Wrong: two wires in one hole. Wrong: 40 A breaker with a thin wire. Right: a Wago joins two wires and only one goes into the PDH](img/pdherror-en.png)

- **Wrong, the controller or the radio on 23:** one line of code can turn them off.
- **Wrong, two wires in one hole:** one of them ends up loose. Rule R618 allows one.
- **Wrong, 40 A with a thin wire:** the wire burns before the breaker protects it.
- **Right, a Wago first:** join the wires outside and put in only one.

### In 2027, with Systemcore

The PDH stays. In our proposal it goes on [port S0](../robot/index.md#one-can-port-for-each-job) with its terminator on. Use channel 20, 21 or 22 for Systemcore. **How many amps its fuse must be is to confirm:** it draws up to 5.2 A, but neither its datasheet nor WPILib says so yet.

> Don’t trust the amps that channels 20 to 23 report above 15.9 A. Because of an error REV already knows about, 20 A reads as about 4 A.

<!-- menu: Breakers -->

## Breakers and fuses

Both cut the current before the wire burns. A breaker cools down and comes back by itself. A fuse breaks and you replace it.

![Breakers of 40 orange, 30 green, 20 yellow and 10 red for channels 0 to 19. Fuses of 10 red, 15 blue and 20 yellow for channels 20 to 23. Below each one, its minimum wire](img/tiposfusible-en.png)

<!-- vista: detalle -->

| Part | Colour | Goes in | Minimum wire |
|---|---|---|---|
| 40 A breaker | Orange | Channels 0 to 19 | 12 AWG |
| 30 A breaker | Green | Channels 0 to 19 | 14 AWG |
| 20 A breaker | Yellow | Channels 0 to 19 | 18 AWG |
| 10 A breaker | Red | Channels 0 to 19 | 18 AWG |
| 10 A fuse | Red | Channels 20 to 23 | 22 AWG |
| 15 A fuse | Blue | Channels 20 to 23 | 18 AWG |
| 20 A fuse | Yellow | Only one, for pneumatics | 18 AWG |

**Read the number, not just the colour.** Yellow and orange look alike in poor light. The big size is called ATO and the small one ATM, and one doesn’t fit where the other goes.

### Put in and take out a breaker

![Turn off and unplug, push straight, check that it doesn’t move and take it out by rocking it upwards](img/meterbreaker-en.png)

1. **Turn off and unplug.** Main breaker off and battery out.
2. **Push it straight in.** Both legs go in at the same time. A new one is a tight fit.
3. **Check that it doesn’t move.** If it wobbles, take it out and put it in again.
4. **To take it out, rock it.** Side to side while you pull up. REV has an [extractor you can 3D print](https://docs.revrobotics.com/ion-control/pdh/troubleshooting).

Fuses are the same: push very firmly, all the way in. One that is halfway in turns off the radio with one hit.

<!-- vista: peligro -->

> **If a breaker trips, don’t fit a bigger one.** It protects the wire, and the wire is still the same. Look for a jammed mechanism or copper touching metal.

These are 2026 rules: R619 to R622. Check the 2027 manual when it comes out on January 9.

<!-- menu: CANcoder -->

## CANcoder: the angle of each wheel

It reads a magnet that turns with the wheel. That way the robot knows where each one points as soon as it turns on. Hurakán has four, IDs 18 to 21.

![CANcoder with a light at the top and four wires: red to the PDH plus, yellow to CAN High, green to CAN Low and black to the PDH minus](img/cancodercable-en.png)

- **Power:** 12 V from the distribution. It takes 6 to 16 V.
- **Protection:** with 22 AWG wire, a fuse of 10 A or less. Which channel ours use is to confirm.
- **CAN:** on the [same bus](../../can/index.md) as the swerve motors.

### What its light says

![Off; slow red; fast green; fast orange; fast red; and fast green but dim](img/luzcancoder-en.png)

- **Off:** it has no power. Check red and black.
- **Slow, bright red:** it lost CAN. Check yellow and green.
- **Fast green:** all good, the magnet is in place.
- **Fast orange or yellow:** it reads the magnet, but not as well. Center it and check the distance.
- **Fast red:** the magnet is missing, too far away or not the right one.
- **Any colour, but dim:** it hasn’t seen CAN since it turned on. The colour still talks about the magnet.

Wait 8 seconds after you turn it on before you trust the colour for the magnet.

### The usual mistake: the magnet

![Right: the magnet at 0.75 to 1.5 mm and centered. Wrong: more than 2.95 mm away. Wrong: off center. Wrong: 3.3 V power](img/iman-en.png)

- **Right:** 0.75 to 1.5 mm between the magnet and the sensor, and centered within 0.25 mm.
- **Wrong, too far:** beyond 2.95 mm it can’t read it.
- **Wrong, off center:** the reading loses accuracy.
- **Wrong, on 3.3 V:** never connect it to Smart I/O. It runs on 12 V.

Use the magnet CTRE asks for, 1/4″ × 1/2″, because it is magnetized sideways. A common one doesn’t work. If the magnet moved, set its zero again in Phoenix Tuner X.

### In 2027, with Systemcore

It stays, with firmware 27. In our proposal it stays on the CANivore. CTRE also sells a version with a gold-plated connector for Systemcore.

<!-- menu: Pigeon -->

## Pigeon 2.0: which way the robot points

It is the gyro. With it, the robot drives straight even when it is turned. Hurakán has one, ID 22.

![Pigeon 2.0 with the X toward the front of the robot. Red and black go to the PDH. Two yellow and green pairs: one comes from the last device and the other goes to the next one](img/pigeoncable-en.png)

- **Power:** 12 V from the distribution. It takes 6 to 28 V. With 22 AWG wire, a fuse of 10 A or less.
- **CAN:** it has two identical pairs. The bus comes in through one and goes on through the other.
- **Front:** the printed X points to the front of the robot. If you mount it another way, run **Mount Calibration** in Phoenix Tuner X.

### What it measures

![Yaw: the robot turns left. Pitch: it tips forward or back. Roll: it leans to one side](img/pigeonmide-en.png)

- **Yaw:** which way it points. It goes up when it turns left.
- **Pitch:** whether the front goes up or down.
- **Roll:** whether it leans to one side.

### What its two lights say

![Off; alternating red; alternating orange; orange together; alternating green; and red with orange](img/luzpigeon-en.png)

- **Off:** it has no power.
- **Red, one and then the other:** no CAN.
- **Orange, one and then the other:** there is CAN, but it doesn’t see a program with Phoenix.
- **Orange, both together:** all good, robot disabled.
- **Green, one and then the other:** all good, robot enabled.
- **Red and orange:** it is damaged. Run **Self Test** in Phoenix Tuner X.

### The usual mistake: where you put it

![Right: screwed to the center of the chassis. Wrong: next to a motor. Wrong: next to a magnet. Wrong: loose](img/pigeonlugar-en.png)

- **Right:** screwed tight to the chassis, near the center.
- **Wrong, next to a motor or iron:** their magnetic field confuses it.
- **Wrong, next to a magnet:** not even the one from a CANcoder. It can ruin its calibration for good.
- **Wrong, loose:** it measures its own shaking.

### In 2027, with Systemcore

It stays, with firmware 27. Systemcore has another gyro inside, with no wires. We found no official comparison between the two, so keep the Pigeon for the swerve.

<!-- menu: Through Bore -->

## Through Bore Encoder: the angle of a shaft

It is from REV. The shaft goes through the middle and the encoder says how far it turned. We found none in our code, so this is for a new mechanism. **Where we use it and which version we have is to confirm.**

![Through Bore Encoder: notch that marks zero, hex hole, switch on A and 6 pin plug. Blue is A, yellow is B and white is ABS](img/tbepartes-en.png)

It runs on 3.3 to 5 V. On the four-plug cable it comes with, blue is A, yellow is B and white is ABS. REV’s page doesn’t write down the power colours: measure them on your cable.

### Choose the signal

![ABS: turn it off and on, and it is still at 60 degrees. A plus B: turn it off and on, and it starts at 0](img/tbesenal-en.png)

- **ABS, absolute:** it remembers the angle when it turns on, within one turn. For arms and wrists.
- **A and B, quadrature:** it counts from zero every time. For speed and distance.

### Where it plugs in

![SPARK MAX with the 3326 adapter, SPARK Flex with the 2853 cable, one Smart I/O port for ABS and two ports for A and B](img/tbeconecta-en.png)

- **SPARK MAX:** with the REV-11-3326 adapter, which only passes ABS.
- **SPARK Flex:** with the REV-11-2853 cable. It passes both signals.
- **Systemcore, ABS:** one Smart I/O port.
- **Systemcore, A and B:** two ports as a pair: 0 and 1, 2 and 3, or 4 and 5. A goes in the lower one.

### Is it V1 or V2?

Look for the number on the box or the label. If you pick the wrong version in code, the angle comes out wrong.

| | V1 | V2 |
|---|---|---|
| REV number | REV-11-1271 | REV-11-3174 |
| In REVLib | `REV_ThroughBoreEncoder` | `REV_ThroughBoreEncoderV2` |
| ABS pulse | 1 to 1024 µs, every 1025 µs | 3.884 to 998.06 µs, every 1000 µs |

### The usual mistake

![Wrong: opening the case. Wrong: the switch on S](img/tbeno-en.png)

<!-- vista: no -->

- Don’t open it. The zero is set at the factory on the notch and can’t be recovered.
- Don’t leave the switch on S if yours has one. It goes on A.

REV’s pages don’t describe any light. To know if it works, turn the shaft by hand and watch the number in REV Hardware Client or on your dashboard.

### In 2027, with Systemcore

It works with the 3.3 V from Smart I/O. You need to change its plug to Molex SL, the one [Systemcore](../../systemcore/index.md#what-goes-in-each-plug) uses. If the motor already has a SPARK, plug it in there and you use no ports.

<!-- menu: Wago -->

## Wago 221: joins wires with levers

It joins wires without crimping and opens again. The one we call “211 inline” is the **221 inline**, 221-2401 or 221-2411. Wago’s 211 series is cable labels.

![Three Wago 221: inline, 20 A, 18 to 12 AWG; small side by side, 20 A, 24 to 12 AWG; and large side by side, 30 A, 20 to 10 AWG](img/wagotipos-en.png)

The amps are from the UL standard, printed on the part. The last number says how many wires fit: 412 is two and 415 is five. On the 221-2411 the wire size changes depending on the Wago sheet, so read yours.

**For a 40 A motor use [Powerpole PP45](../conectores/index.md#which-connector-goes-where).** The [2026 WPILib guide](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html) does put them between the controller and the motor, with 40 A breakers, but we found no rule that approves it by name. If you use one, ask the inspector.

### How to use it

![Strip 11 mm, lift the levers, push the wire past the metal plate, and close and tug](img/wagousa-en.png)

1. **Strip.** 11 mm, or 12 to 14 mm on the large ones. The length is printed on the side.
2. **Lift the lever.** Until it stays up.
3. **Push the wire all the way in.** Through the window, the copper must go past the metal plate.
4. **Close and tug.** The lever lies flat. Then hold both sides with a zip tie.

### Right

![Right: one Wago for red and another for black. Right: a five-way Wago splits one wire into four](img/wagosi-en.png)

<!-- vista: si -->

- One body for red and another for black.
- A five-way one to share a channel between several sensors. Their blacks go in another one just like it.

### Wrong

![Wrong: red and black in the same body. Wrong: two wires in one hole. Wrong: copper outside. Wrong: 22 AWG wire in the inline one](img/wagono-en.png)

<!-- vista: no -->

- Red and black in the same body: inside, everything is joined, so it is a short.
- Two wires in one hole. Use one with more levers.
- Copper showing outside. Cut it to length.
- CAN wire, 22 AWG, in the inline one: it is too thin. Use a 221-412.

To repair a wire in the pit, follow [Wiring: repair](../../cables/index.md#repair-a-damaged-wire). It doesn’t change in 2027: FIRST’s preview asks for store-bought connectors, and this is one.

<!-- menu: LEDs -->

## LEDs: with a WLED board or Systemcore

Hurakán uses a board with WLED, a free program for lights. The code asks it for an effect over the network. **The board model and the strip voltage are to confirm.**

![2026: the PDH feeds a 5 V regulator, the regulator feeds the WLED board and the board feeds the strip. The radio connects by Ethernet and Wi-Fi is off](img/led2026-en.png)

- **5 V strip:** it needs a regulator. If yours is 12 V, it goes without one, at its own voltage.
- **Channel:** 23, with a fuse that fits the strip and never above 15 A. [How many amps it needs](../sensores/index.md#leds-data-from-one-side-power-from-another).
- **Network:** by Ethernet cable.

<!-- vista: peligro -->

> **The board’s Wi-Fi must be off.** Rule R707 of 2026 forbids any other wireless signal on the robot without written permission from FIRST. Plugging in Ethernet doesn’t turn Wi-Fi off: delete the network saved in WLED and use your phone to check that the board no longer shows up.

### In 2027, with Systemcore

![2027: the 5 V regulator feeds the strip, the signal comes from Smart I/O and the negatives are joined](img/led2027-en.png)

The signal can come straight from a Smart I/O port, with no board or network. The steps are in [Sensors and LEDs](../sensores/index.md#leds-data-from-one-side-power-from-another).

### The usual mistake

![Wrong: 12 V into a 5 V strip. Wrong: board with Wi-Fi. Wrong: strip fed with 3.3 V. Wrong: separate negatives](img/ledno-en.png)

<!-- vista: no -->

- 12 V into a 5 V strip. It burns.
- Leaving the board’s Wi-Fi on.
- Feeding the strip from Systemcore’s 3.3 V.
- Separate negatives: the signal makes no sense and the lights fail.

<!-- menu: Switch -->

## Network switch

It adds Ethernet ports when the ones on the radio aren’t enough. **Which model we have and what is plugged into it is to confirm.**

![With two cameras they go straight to the radio. With three devices or more, the switch hangs from AUX2 and Systemcore stays straight on RIO](img/redpuertos-en.png)

- **Up to two devices:** no switch. The radio’s maker recommends not using one.
- **Three or more:** hang it from AUX2. The controller always goes straight to the radio.

The controller’s port changes with a V1 radio. Before you move a cable, look at the [Radio](../radio/index.md) guide.

<!-- menu: Next -->

## Keep going

- [The whole robot](../robot/index.md): where each part goes on Hurakán.
- [CAN](../../can/index.md): how to wire the bus and find a fault.
- [Wiring](../../cables/index.md): thickness, how much to strip and how to repair.
- [REV control system](https://docs.revrobotics.com/docs/ion/getting-started/control-system): the index of their guides.
- [PDH channels and sizes](https://docs.revrobotics.com/ion-control/pdh/specs): from REV. See also [how to wire it](https://docs.revrobotics.com/ion-control/pdh/gs/wiring) and [its lights](https://docs.revrobotics.com/ion-control/pdh/status-led).
- [Known PDH faults](https://docs.revrobotics.com/ion-control/pdh/troubleshooting): the reading of channels 20 to 23 and the extractor, from REV.
- [REV breakers](https://docs.revrobotics.com/ion-control/pdh/specs/rev-ato-auto-resetting-breakers): colours and numbers.
- [How to wire a robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): which channel the controller uses and which the radio, from WPILib.
- [Lights on each device](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/status-lights-ref.html): from WPILib.
- [CANcoder](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/cancoder/index.html): its lights, from CTRE. The magnet and the distance are in [its manual](https://ctre.download/files/user-manual/CANCoder%20User's%20Guide.pdf).
- [Pigeon 2.0](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/pigeon2/index.html): its lights, from CTRE. The wires and axes are in [its manual](https://ctre.download/files/user-manual/Pigeon2%20User's%20Guide.pdf).
- [Through Bore Encoder](https://docs.revrobotics.com/rev-crossover-products/sensors/tbe/specs): its specs, from REV. See also [where it plugs in](https://docs.revrobotics.com/rev-crossover-products/sensors/tbe/application-examples), the [V1](https://www.revrobotics.com/rev-11-1271/) and the [V2](https://www.revrobotics.com/rev-11-3174/).
- [Adapter for SPARK MAX](https://www.revrobotics.com/rev-11-3326): from REV. For SPARK Flex it is [this cable](https://docs.revrobotics.com/brushless/spark-flex/specs/data-port).
- [Wago 221-2401](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/5731/221-2401.pdf): amps and sizes, from Wago. Here is [the whole 221 series](https://cdn.automationdirect.com/static/specs/221serieslevernuts.pdf).
- [WLED over Ethernet](https://kno.wled.ge/features/ethernet-lan/): which boards work and what happens with Wi-Fi.
- [2026 inspection checklist](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): breakers, fuses, radio and wireless signals, from FIRST.
- [Systemcore datasheet](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): voltage and current.

> Checked on December 31, 2026. The rules are from 2026. The drawings are ours and simplified: nobody has compared them yet with the parts in the shop.
