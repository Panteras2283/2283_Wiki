# CAN: how it works, how to wire it, how to fix it

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/can/)

Two wires connect the robot controller to every motor and sensor. If one fails, half the robot can stop responding.

<!-- menu: How it works -->

## Everyone listens, one acts

![The controller sends a message for ID 27; everyone gets it and only 27 uses it](img/escuchan-en.png)

Every device shares the same two wires. Each message carries a number, the ID, and only the device with that ID acts on it.

### 2 | Wires, twisted together

Yellow is CAN High and green is CAN Low.

### 1 | Different ID per device

Use 1 to 62. Many come from the factory set to 0, so change it before installing them.

### 2 | Terminators, one at each end

They are 120 Ω resistors. Without them the signal bounces back and corrupts messages.

<!-- menu: Two wires -->

## Why two wires

![Noise moves CAN High and CAN Low equally, so the difference between them doesn’t change](img/senal-en.png)

Motors make a lot of electrical noise. Because the wires are twisted, noise hits both almost equally. Devices only look at the difference, and that doesn’t change.

<!-- menu: Wire it -->

## How to wire it

![Right: controller, three devices in a line and a terminator at the end](../systemcore/img/good-en.png)

**Right.** One line, from each device to the next, with a terminator at each end.

![Wrong: devices in a star, no terminator and a repeated ID](../systemcore/img/bad-en.png)

**Wrong.** A star with long branches, no terminator and a repeated ID. It may work on the bench and fail in a match.

### Step by step

![Plan the order, set the ID on the bench, make connectors, connect in a line, add the terminator and measure 60 ohms](img/cablea-en.png)

1. **Plan the order.** Draw the shortest path that passes through every device, with no branches.
2. **Set IDs on the bench.** Connect one device at a time, set its ID, update its firmware and put a label on it.
3. **Make the connectors.** Use 22 AWG twisted pair and tug each wire on its own. If it comes out, crimp it again.
4. **Connect in a line.** Yellow to yellow and green to green, from one device to the next.
5. **Terminate the end.** Put the terminator after the last device.
6. **Measure before power-on.** You should read about 60 Ω between yellow and green.

> On SPARK MAX and Kraken, CAN in and CAN out are joined inside. The bus keeps going even if the device has no power. Unplug it, though, and the bus is cut.

<!-- menu: Ends -->

## Where each terminator is

![Systemcore and roboRIO have it inside, the PDH has a switch, the CANivore uses software, and the rest need a resistor](img/terminador-en.png)

- **Systemcore:** inside every port, always on. At one end.
- **roboRIO:** built in, always on. At one end.
- **REV Power Distribution Hub:** built in, can be switched on or off. On if it is the other end, off if in the middle.
- **CANivore:** built in, set in software. On if it is an end.
- **Any other ending:** none. Add a 120 Ω resistor or a ready-made terminator.

<!-- menu: Measure -->

## The meter tells you what’s wrong

Turn the robot off, set the meter to ohms and measure between yellow and green anywhere on the bus.

![60 ohms: two terminators. 120: one missing. 40: one too many. 0: short. OL: open](img/ohms-en.png)

### 60 Ω | Good

You see both terminators. The problem is something else.

### 120 Ω | One missing

There is a broken wire, or one end has no terminator.

### 40 Ω | One too many

There are three terminators. Check the one in the power distribution.

### Near 0 Ω | Short

Yellow and green are touching. Look for a pinched wire or a bad crimp.

### No reading | Open

You see no terminator at all. Check that your probes are touching the bus.

<!-- menu: Debug -->

## Find the fault

![IDs 1, 2 and 3 answer and 4 and 5 are missing: the break is between 3 and 4](img/corte-en.png)

A broken wire usually takes out everything after it. Look between the last device that answers and the first one missing.

![Look at the lights, list devices, check power, measure 60 ohms, split the bus and wiggle the wires](img/busqueda-en.png)

1. **Look at the lights.** Note which devices show a CAN error. Below you can see what each one means.
2. **List the devices.** Open Phoenix Tuner X for CTRE devices and REV Hardware Client 2 for REV ones. Compare with your ID list.
3. **Rule out power.** If only one is missing and it is dark, check its breaker and its red and black wires.
4. **Measure.** Power off and look for 60 Ω.
5. **Split the bus in half.** Disconnect it in the middle and measure each half. Each should read 120 Ω. The half that doesn’t has the fault. Repeat on that half.
6. **Wiggle the wires.** With the robot on and disabled, wiggle each connector and watch the lights. If one blinks red, you found it.

<!-- menu: Symptoms -->

## What you see and what it means

![The bus drawn in seven cases, with a red circle where the fault is](img/sintomascan-en.png)

- **Nothing shows up:** a short, yellow and green swapped, or the bus is unplugged from the controller.
- **Everything is missing past one point:** a broken wire or connector right there.
- **Only one is missing:** it has no power, its connector is loose, or it has a different ID.
- **You have two but see only one:** they have the same ID. Connect them one at a time and change one.
- **It fails when the robot gets hit:** a loose connector or a bad crimp.
- **It shows in the tool but not in code:** the code has a different ID or bus.
- **Everything is there, with errors now and then:** a missing terminator, or the bus is too full.

### What the lights say

The boxes under each drawing are the rhythm: that is how the light changes over time.

![Lights on Kraken and Falcon, CANcoder, SPARK MAX and PDH with their color and rhythm](img/lucescan-en.png)

- **Kraken, Falcon. Alternating red:** no CAN signal.
- **Kraken, Falcon. Alternating orange:** CAN is there, but no program using Phoenix.
- **Kraken, Falcon. Both orange together:** all good, robot disabled.
- **CANcoder. Slow, bright red:** lost CAN.
- **SPARK MAX, SPARK Flex. Red and yellow, one second each:** CAN fault, the motor stopped.
- **REV Power Distribution Hub. Orange and yellow:** CAN fault.

<!-- menu: Traffic -->

## The bus can fill up too

### Over 90% | Danger

CTRE warns that above this the bus can behave unpredictably. In 2026 you can see it in the Driver Station’s CAN/Power tab. In 2027, open `http://robot.local` in your browser and go to **System**.

### Ask for less | In code

Lower the rate of data you don’t use. In Phoenix 6, `optimizeBusUtilization()` turns off what you didn’t ask for.

### Spread out | In the wiring

Use more than one bus. Systemcore has five, and a break in one doesn’t affect the others.

<!-- menu: Code -->

## Get a warning when a device is missing

Add this to the `periodic()` of each subsystem with a Kraken and show it on the dashboard. If it is red before the match, there is still time to fix it.

**roboRIO, 2026**

```java
SmartDashboard.putBoolean("CAN/Shooter", motor.isConnected());
```

**Systemcore, 2027**

```java
Telemetry.log("CAN/Shooter", motor.isConnected()); // import org.wpilib.telemetry.Telemetry;
```

The ID isn’t enough: the code must also say which bus it is on. On Hurakán, the swerve uses the `Drivetrain` bus and everything else uses the roboRIO’s. In WPILib 2027 the port is required, and the order depends on the brand: `new TalonFX(27, new CANBus(CANPort.CAN_S1))`, but `new SparkMax(CANPort.CAN_S1, 32, MotorType.kBrushless)`.

<!-- menu: Hurakán -->

## Hurakán’s map

![Hurakán from above: swerve IDs in each corner, gyro in the center and the mechanisms on the other bus](img/robot-en.png)

In each corner: drive motor, steer motor and encoder (E). The positions don’t show where the wire runs.

The 23 devices the Laguna code used, on two buses. Make a list like this for every robot and tape it inside. They are grouped by mechanism, not in wiring order.

| Bus | ID | Device | Type |
|---|---|---|---|
| Drivetrain | 10, 11, 20 | Front left: drive, steer, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 13, 12, 21 | Front right: drive, steer, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 15, 14, 18 | Back left: drive, steer, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 16, 17, 19 | Back right: drive, steer, encoder | TalonFX, TalonFX, CANcoder |
| Drivetrain | 22 | Gyro | Pigeon 2 |
| roboRIO | 23, 30 | Intake pivots | TalonFX |
| roboRIO | 31, 33 | Intake rollers | TalonFX |
| roboRIO | 25 | Turret | TalonFX |
| roboRIO | 26 | Kicker | TalonFX |
| roboRIO | 32 | Kicker roller | SPARK MAX |
| roboRIO | 27, 29 | Shooter | TalonFX |
| roboRIO | 28 | Spindexer | SPARK Flex |

SPARKs show up in REV Hardware Client 2 and everything else in Phoenix Tuner X. On Systemcore, use Phoenix Tuner X Preview. TalonFX is the controller inside Krakens and Falcons.

### On Systemcore

The IDs are the same. In [Systemcore_Playground](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), which is still a draft, the swerve stays on the CANivore and the mechanisms are split across three ports, by job: S1, S3 and S4. It is drawn in [the whole robot](../electronica/robot/index.md). It still has to be confirmed against the wiring.

<!-- menu: Rules -->

<!-- vista: destaca -->

## Keep it working at events

![Label, zip tie near the connector, 60 ohms with the list, and a spares box](img/compsi-en.png)

<!-- vista: si -->

- Label every device with its ID and bus.
- Secure the wires near each connector so nothing pulls on it.
- Check for 60 Ω and go through the device list when you arrive and after every repair.
- Bring a spare terminator and ready-made cables.

![ID 0, CAN next to motor wires, and a SPARK on a CAN FD bus](img/compno-en.png)

<!-- vista: no -->

- Don’t leave devices on ID 0.
- Don’t run CAN right along motor wires, or through moving parts without protection.
- Don’t put classic-only devices on a CAN FD bus.

<!-- menu: Next -->

## Keep going

- [Set up Systemcore](../systemcore/index.md): its five CAN ports and which connector each one uses.
- [CAN wiring in WPILib](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/can-wiring-basics.html): the official guide with photos.
- [CAN troubleshooting from CTRE](https://v6.docs.ctr-electronics.com/en/stable/docs/troubleshooting/canbus-troubleshooting.html): two ways to isolate a problem.
- [SPARK MAX lights](https://docs.revrobotics.com/brushless/spark-max/status-led): every pattern.
- [Lights on other devices](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/status-lights-ref.html): the official 2026 reference.
