# Pneumatics: moving things with air

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/neumatica/)

A compressor fills a tank and the air pushes a cylinder. It is all here: safety, rules, wiring, leaks and lights.

> Hurakán, the 2026 robot, has no pneumatics. This guide is for when a robot does.

<!-- menu: Safety -->

## First, don’t get hurt

<!-- vista: peligro -->

> **Stored air hurts even with the robot off.** Wear safety glasses. Before you touch any part, disable the robot, unplug the battery, open the vent valve and wait until both gauges read 0. Never drill, file or modify a part.

![Two gauges: the tanks reach 120 psi at most and the working air 60 psi](img/presiones-en.png)

These are the maximums in the rules. 120 psi is about 827 kPa and 60 psi about 413 kPa.

![Safety glasses, vent down to 0 psi, no drilling, and hands away from the cylinder](img/seguro-en.png)

- **Glasses, always.** A leak can throw dirt into your eyes.
- **Vent before you touch.** Both gauges at 0.
- **Don’t modify anything.** A drilled part can break under pressure.
- **Hands and face away.** A cylinder can move on its own, even with the robot disabled.

<!-- menu: The air -->

## Where the air goes

Tap a part to see what it does and which rule asks for it.

![From the compressor to the cylinder: relief valve, sensor, gauge, vent valve, tank, regulator, second gauge and solenoid valve](img/circuito-en.png)

Orange is the air in the tanks, blue is the working air and gray is the air going out. The colors are ours, not from the rules.

<!-- vista: circuito -->

| Part | What it does | 2026 rule |
|---|---|---|
| Compressor | Makes the air. It gets hot: don’t touch it or let the tubing get close. | R806: only one, mounted on the robot, 1.1 cfm at most |
| Relief valve | If everything else fails, it opens by itself and lets the air out. It is very loud. | R811: opens at 125 psi. It goes on the compressor, or joined to it with rigid fittings, never with tubing |
| Pressure sensor | Tells the Pneumatic Hub when to stop the compressor. It can be a Nason switch or REV’s analog sensor. | R805 and R812: before the regulator, wired to the Pneumatic Hub |
| Tank gauge | Shows how much pressure is stored. | R807: 120 psi at most. R810: easy to see |
| Vent valve | You open it by hand and all the stored air leaves. | R813: easy to see and to reach |
| Tank | Stores air for the match. You can use more than one. | R802: made for 125 psi or more |
| Regulator | Lowers the pressure for the cylinders. Turning the knob changes the force. | R808: one main regulator, relieving, 60 psi at most |
| Working gauge | Shows the pressure that reaches the valves. | R808: 60 psi at most. R810: easy to see |
| Solenoid valve | With electricity, it sends the air to one side or the other. Air goes in at 1 and out at 2 or 4. | R804: ports of 1/8″ at most. R814: don’t join the outputs of two valves |
| Cylinder | Pushes and pulls. | R803: don’t drill, file or paint it |

### Single or double

The difference matters when the power goes away or the robot is disabled.

![Single valve: with no power a spring sends the cylinder back. Double valve: with no power it stays where it was](img/valvulas-en.png)

- **Single:** one coil and one spring. When you disable, the cylinder goes back by itself while there is air. It uses one channel.
- **Double:** two coils. It stays in its last position while there is air. It uses two channels.

> With no air, neither one holds. A load can fall.

<!-- menu: Rules -->

## What the rules ask for

![The eight things the rules ask for: compressor, relief valve, sensor, vent, two gauges, regulator, tubing and part ratings](img/pide-en.png)

- **One compressor, on the robot.** It is the only source of air. **R806**
- **Relief valve at 125 psi.** Next to the compressor. **R811**
- **Sensor or switch.** Wired to the Pneumatic Hub. **R812**
- **Vent valve.** Easy to see and to reach. **R813**
- **Two gauges.** 120 psi in the tanks, 60 psi working. **R807, R808, R810**
- **One main regulator.** All the working air goes through it. **R808**
- **Tubing of 1/4″ or less.** That is the outside size. **R804**
- **Parts made for the pressure.** 125 psi before the regulator and 70 psi after it. **R802**

### What you can’t do

![Wrong: drilling a cylinder, joining two valves, filling from an outside compressor, and using the white AVT-PP-41 tank](img/prohibido-en.png)

<!-- vista: no -->

- **Modify parts.** No drilling, filing or painting. Cutting tubing is fine. **R803**
- **Join the outputs** of two valves into one cylinder. **R814**
- **Bring air from outside.** Not from the shop, and not from another compressor. **R806**
- **The white Clippard tank,** AVT-PP-41. **R804**

> Before the regulator you can only have the compressor, relief valve, sensor, vent, gauge, tanks, tubing, filters and fittings. That is rule R809 in the 2025 manual. We could not read its 2026 text.

The pressures and rule numbers are confirmed with FIRST’s [2026 inspection checklist](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf). The detail of R803 to R806 comes from a [copy of the 2026 manual](https://www.frcmanual.com/2026/robot-construction-rules-(r)). That the sensor goes before the regulator and the vent must be visible comes from the [2025 manual](https://firstfrc.blob.core.windows.net/frc2025/Manual/Sections/2025GameManual-08ROBOTConstruction.pdf). FIRST said there will be [no big changes](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) to pneumatics in 2027. The January 9 manual decides.

<!-- menu: Wiring -->

## Wire the Pneumatic Hub

REV’s Pneumatic Hub, or PH, turns the compressor on and moves the valves.

> Vent the air and unplug the battery before you add or remove a wire.

![Pneumatic Hub from above: voltage and compressor at the bottom left, sensor on top, valves on top and bottom, power and CAN on the right](img/hub-en.png)

The numbers are the steps below.

![Seven steps: choose 12 or 24 V, compressor, sensor on port 0, valves, CAN, power on channel 20, and strip 9 mm](img/conectaph-en.png)

1. **Choose 12 or 24 V.** Read the label on your valves and move the switch. They must all be the same voltage.
2. **Compressor.** Red to + and black to −, with 18 AWG wire or thicker. According to REV, Thomas 215 compressors don’t work with it.
3. **Sensor.** REV’s analog one goes in ANALOG **0**, never in 1. The Nason switch goes in DIGITAL, and its two wires can go either way.
4. **Valves.** Each coil on its channel: red with red, black with black. A double valve uses two.
5. **CAN.** Yellow in H and green in L, one pair in and the other out. The PH has no terminator, so it goes in the middle of the bus.
6. **Power last.** 18 AWG wire to PDH channel 20, 21 or 22, with a **20 A** fuse, the yellow one. Red is 10 A. Follow the + and − printed next to the channel. Never to 23, which can be switched off.
7. **Strip, insert and pull.** 9 mm of copper at the PH and 8 mm at the PDH. Press the button, insert the wire, let go and pull.

<!-- vista: detalle -->

| Connection | Where | Wire |
|---|---|---|
| Power | PDH, channel 20, 21 or 22, 20 A fuse | 18 AWG |
| Compressor | COMPRESSOR, up to 15 A continuous | 18 AWG or thicker |
| Analog sensor REV-11-1107 | ANALOG 0 | Its own cable |
| Nason switch | DIGITAL | 24 to 20 AWG |
| Valves | Channels 0 to 15, up to 200 mA each and 1.5 A for all together at 12 V, or 3.2 A at 24 V | 24 to 20 AWG |
| CAN | H and L | 24 to 18 AWG |

### 20 A | Only one fuse like this

Channels 20 to 22 take 15 A at most. Rule R620 allows one of 20 A, only for the PH. If it blows often, REV says to move the PH to a large channel with a 20 A breaker.

### Don’t trust the PDH here

On channels 20 to 23 the PDH reads wrong above 15.94 A: 20 A shows as about 4 A. REV [lists it as a known problem](https://docs.revrobotics.com/ion-control/pdh/troubleshooting).

<!-- menu: Fill and vent -->

## Fill it and vent it safely

### Fill it for the first time

One person stays next to the main breaker, ready to turn it off.

<!-- vista: peligro -->

> **If the tank gauge goes past 125 psi and you are not testing the relief valve, turn it off now.** Open the vent and don’t fill it again until you find out why it didn’t stop.

![Six steps: glasses and warning, start, check it stops at 120, raise the regulator to 60, test the relief valve, and vent](img/llenar-en.png)

1. **Glasses and warning.** Close the vent, loosen the regulator knob and move everyone away from the cylinders.
2. **Enable.** The compressor starts by itself, because there is no pressure. The valves can move too.
3. **Check that it stops.** It must stop by itself between 110 and 120 psi. If it doesn’t reach 110, there is a big leak.
4. **Raise the regulator.** Little by little, up to 60 psi at most.
5. **Test the relief valve.** Warn people that it will be loud. With the robot enabled, hold MODE for 7 seconds: the compressor keeps going while you hold it. It must open near 125 psi. If it reaches 130, let go and turn it off.
6. **Vent when you finish.** Never store the robot with air in it.

> Don’t let it run without stopping, or it burns out. At 100 psi the [VIAIR 90C](https://viaircorp.com/products/90c-compressor) is rated for only 9% of the time, about 5 minutes per hour.

FIRST’s [pneumatics manual](https://www.firstinspires.org/hubfs/web/program/frc/resources/pneumatics-manual.pdf?hsLang=en) explains how to adjust the relief valve.

### Vent it

![Five steps: lower anything raised, disable, turn off and unplug the battery, open the vent, and see both gauges at 0](img/vaciar-en.png)

1. **Lower or prop up anything raised.** With no air, an arm falls. Keep hands out.
2. **Disable.** If it stays enabled, the compressor fills it again.
3. **Turn off and unplug.** Main breaker, then the battery.
4. **Open the vent.** Point the outlet away from faces and people.
5. **Read both gauges.** Both at 0. If one doesn’t drop, don’t touch anything and call a mentor.

<!-- menu: Leaks -->

## Find a leak

![Six steps: fill and unplug the battery, listen, check the regulator, use soapy water, vent before tightening, and wait 30 minutes](img/fugas-en.png)

1. **Fill, disable and unplug the battery.** With glasses on. The air stays stored, so keep hands away from the cylinders.
2. **Listen.** A hiss, or a needle you can see dropping, is a big leak.
3. **Check the usual places.** Regulator backwards, vent open, a missing plug or tubing halfway in. The arrow on the regulator points to the valves.
4. **Soapy water.** 4 parts water and 1 part dish soap. Cover the electronics first. The leak is where bubbles come out.
5. **Vent before you tighten.** Never loosen or tighten a fitting under pressure.
6. **Wait 30 minutes.** It should lose less than 10 psi. Repeat with the cylinders on the other side. To move them, everyone steps back, then plug in and enable.

### The tubing

Most small leaks start with a crooked cut.

![Five steps: cut it square, push it in until it stops, pull to test, press the collar to take it out, and cut off the marked end](img/manguera-en.png)

1. **Cut it square.** At 90°, with a tubing cutter. SMC asks you not to use pliers or scissors.
2. **Push it all the way in.** Straight and slowly, until it stops.
3. **Pull gently.** If it comes out now, it was going to come out under pressure.
4. **To take it out, vent first.** Then push the collar toward the fitting, hold it and pull.
5. **Cut off the scratched end.** Do it before you use it again. Leave a bit of slack so nothing pulls it sideways.

### Sealing the threads

![Three steps: leave the first thread free, one layer of tape, and none on the tubing](img/teflon-en.png)

1. **Start on the second thread.** This way no bit of tape gets into the valves.
2. **One layer.** Overlap half the tape on each turn. Wrap it in the direction that tightens it when you screw the fitting in, not the one that unwraps it.
3. **Never on the tubing.** Not on quick fittings either. Only on tapered threads, called NPT.

> VIAIR asks for liquid sealant, not tape, on its [90C compressor](https://viaircorp.com/products/90c-compressor). Always follow the maker of yours.

<!-- menu: Lights -->

## What the PH light says

Two circles mean that the same light switches between those two colors.

![The Pneumatic Hub status lights: solid green is good, blinking magenta means no controller, and orange with another color is a fault](img/lucesph-en.png)

<!-- vista: detalle -->

| Light | What it means | What you do |
|---|---|---|
| Solid green | Talking to the robot | Nothing |
| Solid cyan | Connected to REV Hardware Client | Nothing |
| Magenta, blinking | Hears no controller, outputs off | Check CAN, ID and power |
| Red and orange | Fail-safe, outputs off | Check that the controller is on, and CAN |
| Orange and yellow | CAN fault | Check H, L and the terminator |
| Orange and blue | Low battery | Change the battery |
| Orange and cyan | Fault in the hub | Turn it off and on. If it stays, ask REV |
| Orange and magenta | A valve draws too much | Check its wire and the 12 or 24 V |
| Orange and green | The compressor draws too much | Check for a short or a stuck compressor |
| Red, very fast | Relief valve test | Let go of MODE to stop |
| Blue, very fast, 1.5 s | Saved faults were cleared | Nothing |
| White and blue | Updating | Don’t cut the power |
| Solid blue or white | It froze | Turn it off and on. If it stays, reinstall the firmware |
| Off | No power | Check the fuse and that + and − are not swapped |

The compressor and each channel have their own light: green means on. The table is from [REV](https://docs.revrobotics.com/ion-control/ph/status-led). [WPILib](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/status-lights-ref.html) disagrees on two: orange with blue is a fault in the hub, and solid blue means no communication yet.

![Three faults: the channel lights up and the valve doesn’t click, it clicks and the working gauge is at 0, and the sensor is on the wrong port](img/fallasph-en.png)

### Green light but no click

Check the valve’s wire and the 12 or 24 V switch, with the power off.

### It clicks but nothing moves

Look at the working gauge. Then check that the air goes in at port 1.

### The compressor doesn’t start

Check that the robot is enabled and the sensor is on ANALOG 0. A Nason switch with a loose wire looks like a full tank.

<!-- menu: 2027 -->

## With Systemcore, in 2027

![Systemcore through S0 to the Pneumatic Hub and on to the PDH, which goes at the end with its terminator; the PDH powers the PH with a 20 A fuse](img/sceros-en.png)

This is our proposal from the [robot map](../robot/index.md). Nobody on the team has built it.

### S0 | The port

The PH shares the bus with the PDH. In code you now write the port before the ID.

### 1 | The factory ID

The PDH also comes as 1. They don’t clash, because they are different devices.

### 26.1.4 | The firmware

REV [has no 2027 version](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md) for the PH yet and asks you to use the latest from 2026. Checked on December 30.

### To confirm

WPILib [says it works](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/wiring-pneumatics-ph.html) with Systemcore. We found no test on a real robot, and nothing about which color its light shows.

The analog sensor uses 5 V and goes in the PH, never in Smart I/O. Below 6.75 V, Systemcore turns pneumatics off until it is above 7.5 V. FIRST said relays leave the rules in 2027, so the compressor goes with a PH or a PCM.

### The minimum code

We read each function in WPILib’s code. We have not compiled or tested it.

**roboRIO, 2026**

```java
import edu.wpi.first.wpilibj.Compressor;
import edu.wpi.first.wpilibj.DoubleSolenoid;
import edu.wpi.first.wpilibj.PneumaticsModuleType;

Compressor compressor = new Compressor(1, PneumaticsModuleType.REVPH);
DoubleSolenoid claw = new DoubleSolenoid(1, PneumaticsModuleType.REVPH, 0, 1);

compressor.enableAnalog(90, 115); // psi: only with the sensor on ANALOG 0
claw.set(DoubleSolenoid.Value.kForward);
```

**Systemcore, 2027**

```java
import org.wpilib.hardware.bus.CANPort;
import org.wpilib.hardware.pneumatic.Compressor;
import org.wpilib.hardware.pneumatic.DoubleSolenoid;
import org.wpilib.hardware.pneumatic.PneumaticsModuleType;

CANPort bus = CANPort.CAN_S0;
Compressor compressor = new Compressor(bus, 1, PneumaticsModuleType.REV_PH);
DoubleSolenoid claw = new DoubleSolenoid(bus, 1, PneumaticsModuleType.REV_PH, 0, 1);

compressor.enableAnalog(90, 115); // psi: only with the sensor on ANALOG 0
claw.set(DoubleSolenoid.Value.FORWARD);
```

90 and 115 are an example: it starts below 90 and stops at 115. With the Nason switch, delete that line.

<!-- menu: Inspection -->

## Inspection checklist

Do it in order, with glasses on. The ticks are saved on your phone.

![Eight checks: gauges in view, vent, relief valve, tubing, start, 120 psi, 60 psi and everything at 0](img/inspecciona-en.png)

<!-- vista: lista -->

- You can see both gauges without removing anything (R810)
- You can see and reach the vent (R813)
- The relief valve is on the compressor, with no tubing (R811)
- Tubing of 1/4″ or less, and the paper that says so at hand (R804)
- With no pressure, the compressor starts when you enable
- It stops by itself at 120 psi or less (R807)
- Working pressure doesn’t go past 60 psi (R808)
- Robot off, vent open: both at 0 (R813)

<!-- menu: When? -->

## Pneumatics or a motor?

![The cylinder only has two positions; the motor reaches any position](img/airemotor-en.png)

- **Pneumatics:** two positions, force without gears, and it can keep pushing without burning out. Good for claws and locks.
- **Motor:** any position, with controlled speed. Good for arms, turrets and elevators.

From the first cylinder you already need a compressor, tank, regulator and valves. They make more sense if you will use several.

### What the team has used

The 2024 code used a REV PH, with ID 2. The 2025 code used CTRE’s module, the PCM, for the claw and the funnel. Hurakán has neither.

### Help us confirm it

We still don’t know which module the team has, or the voltage of the valves. Look at their labels and [correct the page](../../contribuir.md).

<!-- menu: Next -->

## Keep going

- [The whole robot](../robot/index.md): where the PH goes on the 2027 robot.
- [CAN](../../can/index.md): how to run the cable from one device to the next.
- [Wiring](../../cables/index.md): wire size, colors and ends.
- [Pneumatics manual](https://www.firstinspires.org/hubfs/web/program/frc/resources/pneumatics-manual.pdf?hsLang=en): assembly, leaks and relief valve with photos, from FIRST.
- [Safety manual](https://info.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): glasses and how to turn the robot off, from FIRST.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf): pneumatics rules, section 8.8.
- [2026 inspection checklist](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): what the inspector checks, from FIRST.
- [Wiring the Pneumatic Hub](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/wiring-pneumatics-ph.html): from WPILib.
- [PH connections](https://docs.revrobotics.com/ion-control/ph/gs/wiring): which wire fits in each terminal, from REV.
- [PH limits](https://docs.revrobotics.com/ion-control/ph/specs): current, voltage and sensors, from REV.
- [PH troubleshooting](https://docs.revrobotics.com/ion-control/ph/troubleshooting): and how to test the compressor with MODE, from REV.
- [Pressure in code](https://docs.wpilib.org/en/latest/docs/software/hardware-apis/pneumatics/pressure.html): sensor and compressor, from WPILib.
- [Quick fittings](https://www.smcworld.com/upfiles/manual/en-jp/files/KQx-OMR0015.pdf): how to cut, insert and remove the tubing, from SMC.
- [2027 rules preview, part 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): relays leave, from FIRST.

> Checked on December 31, 2026. Nothing on this page has been tested on a robot of ours.
