# Pit checklist

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/pits/)

What to check between matches, who does it and what to do when something breaks. Open it on your phone and tick things off.

<!-- menu: Time -->

## Use the time well

![A 20 minute example: 2 to swap the battery, 5 to check, 7 to fix, 4 to test and 2 to go](img/vuelta-en.png)

An example with 20 minutes between matches. If you have less, cut the fixing, never the testing.

![Ask the driver, swap the battery, check, repair and test on blocks](img/regreso-en.png)

1. **Ask.** When the robot returns, the driver says what felt wrong on the field.
2. **Swap the battery.** Always, before anything else.
3. **Check.** Each area does its list at the same time.
4. **Fix.** First what stops you driving, then what stops you scoring.
5. **Test.** Move everything with the robot on blocks. Nothing repaired leaves untested.

<!-- menu: Who -->

## Everyone has a job

![The robot in the middle with four roles: mechanical, electrical, programming and pit lead](img/equipo-en.png)

One person per area and one who decides. Everyone else leaves room around the robot.

> Only one person enables the robot, and they shout “Robot on!” first. Nobody reaches in until it’s off.

<!-- menu: Checklist -->

## Before every match

Your ticks are saved on your phone. They aren’t shared with anyone else.

### Mechanical

<!-- vista: lista -->

- Bumpers tight and in the alliance color
- Frame and swerve module screws tight
- Wheels not worn, nothing stuck in them
- Chains and belts tight, no damaged teeth
- Intake and turret move by hand without catching
- Nothing bent, loose or about to fall off

### Electrical

<!-- vista: lista -->

- Charged battery, flagged, and secured to the robot
- SB50 connector fully in, with a zip tie
- Battery and main breaker lugs don’t turn
- Tug each power and CAN wire: none come out
- Radio network and power cables secure
- No metal shavings on the electronics

### Programming

<!-- vista: lista -->

- The right code is on the robot
- Every CAN device shows up, with no faults
- Cameras can see and their lenses are clean
- Auto chosen with the driver
- Changes saved to GitHub

### Test on blocks

<!-- vista: lista -->

- Everyone warned, hands out
- All four wheels spin and point correctly
- Each mechanism runs through its full travel
- No odd noises, smells or hot motors

### Driver station

<!-- vista: lista -->

- Laptop charged, with its charger on the cart
- Sleep and updates turned off
- Controllers plugged in, in the right order
- Only Driver Station and the dashboard open

### Leaving and on the field

<!-- vista: lista -->

- Safety glasses for the whole drive team
- Tools and zip ties on the cart
- Robot in its starting position and within size
- Robot on, with communication and code green
- The right auto on the dashboard
- Main breaker covered or protected

<!-- menu: Hurakán -->

## Hurakán: position it before power-on

![Right: turret on its mark and intake down at power-on. Wrong: turret turned or intake raised](img/cero-en.png)

Both take wherever they are as zero when the code starts.

![Turret on its mark, intake down, then turn it on](img/encero-en.png)

1. **Center the turret.** Line it up with its mark. If it has none, add one.
2. **Lower the intake.** In the code, zero is the collecting position.
3. **Turn it on.** Then raise the intake with the controller, if you need it up.

Do the same every time you deploy or restart the code. Otherwise the turret aims crooked and the intake can hit its stop. See [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java) and [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java).

<!-- menu: It broke -->

## Something broke

![If it doesn’t drive, fix that first. If there is time, fix and test. If not, turn it off, tie it down and play](img/decide-en.png)

A robot that only drives still helps its alliance. One that stays in the pit doesn’t.

![Tell the alliance, ask Pit Admin for the part and go back to inspection](img/roto-en.png)

### Tell your alliance

Tell them what isn’t working before the match, so they can change the plan.

### Ask for help

Pit Admin can announce the part you need. Other teams almost always lend it.

### Do you need re-inspection?

Yes, if you added or changed something that wasn’t inspected. Changing screws or zip ties normally doesn’t count. That is 2026 rule I104. If in doubt, ask.

<!-- menu: Problems -->

## Common problems

Start at the top and go down until you answer yes. Tap the answer to open its guide.

![Eight questions, from it won’t turn on to the same thing comes loose; each yes says what to check first and opens its guide](img/flujofallas-en.png)

<!-- vista: detalle -->

| What happens | Check first | Guide |
|---|---|---|
| It won’t turn on | SB50, main breaker and its lugs | [Wiring](../cables/index.md) |
| It restarts when hit | Loose lugs at the battery or breaker | [Batteries](../baterias/index.md) |
| It loses communication | Network cable with a broken clip, and radio power | [Systemcore](../systemcore/index.md) |
| One motor doesn’t respond | Its light, its breaker and its CAN wires | [CAN](../can/index.md) |
| Several motors don’t respond | The CAN wire between the last one that works and the next | [CAN](../can/index.md) |
| Hurakán shoots crooked | Turret not centered at power-on, or a dirty camera | [Code](../codigo/index.md) |
| Driving direction feels rotated | Point the robot forward and press Start | [Controls](../codigo/index.md) |
| The same thing loosens every match | It needs a locknut or threadlocker | [Screws](../tornillos/index.md) |

<!-- menu: What to bring -->

## What to bring to the pit

### Tools

- Hex keys, inch and metric
- 3/8" and 7/16" wrenches
- Drill with charged batteries
- Multimeter and battery tester
- Wire strippers, crimpers and pliers
- Flashlight

### Spares

- Screws and locknuts, #10-32
- One of each motor and controller
- Breakers, fuses and a main breaker
- Wire, connectors, Wagos and heat shrink
- Network and USB cables
- A swerve module, or its wear parts

### Everything else

- Zip ties, lots, and electrical tape
- Blocks to lift the robot
- Extra safety glasses
- First aid kit and battery spill kit
- A spare laptop with everything installed

<!-- menu: Log -->

## Write down every problem

| Match | What failed | What we did | Did it come back? |
|---|---|---|---|
| Example: Q12 | Weak intake | Tightened the chain | No |
| Example: Q18 | It restarted | Tightened the main breaker | Yes, in Q21 |

Anything that repeats needs a real fix that same night. After the regional, add it to this page.

<!-- menu: Next -->

## Keep going

- [Preemptive troubleshooting](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/preemptive-troubleshooting.html): the problems most often seen at events, from WPILib.
- [Driver station best practices](https://docs.wpilib.org/en/2026/docs/software/driverstation/driver-station-best-practices.html): how to set up the laptop, from WPILib.
- [Safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): rules for working in the pit, from FIRST.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): inspection, section 9. Check the 2027 one when it comes out on January 9.
