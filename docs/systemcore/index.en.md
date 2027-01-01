# Systemcore setup cheat sheet

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/systemcore/)

Feed it battery voltage, plug a laptop into LINK or join its own Wi-Fi, open **robot.local**, update, set your team number. You don't need a robot radio until you're on a field.

![Front of the Systemcore with every port labelled in its real position](img/dev-en.png)

<!-- menu: Basics -->

## Six things to know before you touch a wire

![Battery to PDH to Systemcore, 7 to 26 V, no VRM and 40 W at most; 120 ohms are built in and you add the ones at the other end; Smart I/O gives 3.3 V, not 5 V, with 1 A for all; USB-C on LINK is data only; gold with gold, not tin with gold; OS image, WPILib and Driver Station on 2027.1, not the old NI Driver Station](img/scseis-en.png)

### 7–26 V | Straight from the battery circuit

Don't put a regulator or VRM in front of it. Some can't supply enough at full load. It draws up to 40 W.

### 120 Ω | Already inside every CAN port

You can't switch it off, so Systemcore is always one end of the bus. You add the terminator at the other end.

### 3.3 V | Not 5 V

Smart I/O and I2C supply 3.3 V and share about 1 A in total. Analog reads 0 to 3.3 V only.

### Data only | The USB-C LINK port

A laptop on LINK will not power Systemcore. You always need a battery or supply on PWR/BRIDGE.

### Gold | Contacts must match

Every port uses gold contacts. Tin crimps in a gold socket can corrode, so buy or crimp gold.

### 2027.1 | Three versions, one family

The OS image, WPILib and the FIRST Driver Station must all be 2027.1. The old NI Driver Station won't work.

<!-- menu: First boot -->

## First boot, from box to enabled

Install the software while you still have internet. Joining Systemcore's Wi-Fi takes your laptop offline.

<!-- vista: arranque -->

1. **Install software.** [WPILib 2027.1](https://github.com/wpilibsuite/allwpilib/releases), the [FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/releases), your vendor tools, and [Limelight Hardware Manager](https://docs.limelightvision.io/docs/resources/downloads) for recovery.
2. **Power it.** Battery through your power distribution into PWR/BRIDGE. Wait for PWR to turn solid green.
3. **Connect a laptop.** Use a USB-C data cable to LINK, or join **SYSTEMCORE-…** Wi-Fi with the password on its screen.
4. **Open the dashboard.** Go to [`http://robot.local`](http://robot.local). The top bar shows voltage and temperature.
5. **Update the OS.** In Configure & Update, select the [.llupdate file](https://github.com/LimelightVision/systemcore-os-public/releases/latest) and click Flash Update. Keep all settings. It takes a few minutes, then reboots.
6. **Set team number and Wi‑Fi.** On the same page, click Change Team Number. Then set your own Wi-Fi name and password, and your country code.
7. **Match the Driver Station.** Enter the same team number in its [Settings tab](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-introduction.html). Robot Ping and Connection should light up. Without a radio, Radio Ping stays off.
8. **Deploy, then enable.** Create a 2027 project with your team number and deploy it. Wheels off the ground. MODE goes from solid to blinking yellow when enabled.

![Printed labels on the ports: beta file, for beta and production units. No labels: alpha file](img/scimagen-en.png)

> **Which image do I download?** If the ports have printed labels, use the **[beta](https://github.com/LimelightVision/systemcore-os-public/releases)** file, including on production units from the kit. If there are no labels, it's an alpha unit and needs the **[alpha](https://github.com/LimelightVision/systemcore-os-public/releases)** file.

<!-- menu: Wiring -->

## The whole robot on one page

Follow the power from the battery to Systemcore and the radio. Two CAN buses are shown, and you have five.

![Wiring diagram: battery to main breaker to power distribution, which feeds Systemcore and the radio; CAN runs from Systemcore through motor controllers to a terminator; Ethernet runs from Systemcore to the radio’s RIO port, or to AUX2 on a V1](img/wire-en.png)

Motor and motor controller power is left out for clarity. The bus split is an example. Pick your own by subsystem.

![Red to + and black to − on PWR/BRIDGE with 18 AWG wire, and PWR stays off if swapped; radio with 12 V PoE and the 12 V connector from the same source is fine, 18 V PoE with the 12 V connector never; signal light on the 10 V RSL port; Smart I/O can’t feed a servo, a powered hub can](img/sccablea-en.png)

### Systemcore power

18 AWG into PWR/BRIDGE, red to + and black to −. The input is reverse-polarity protected, and PWR stays dark if you swap them.

### Radio power

On a [VH-109](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio), use 12 V into its connector, passive PoE into the RIO port, or both from the same source and voltage. A [REV Radio Power Module](https://www.revrobotics.com/rev-11-1856/) puts out 18 V, so **never combine it with the 12 V input**. In 2026, REV says it is only legal with the previous radio, the OM5P. A VH-109 V1 needs one more precaution: it is in [Radio](../electronica/radio/index.md).

### Robot signal light

It has its own RSL port: 10 V, about 100 mA. A short shuts the output off and it retries within a second.

### Servos

Smart I/O can't power them. Use a powered hub or injector, such as the [REV Servo Hub](https://www.revrobotics.com/rev-11-1855/) or [Servo Power Module](https://www.revrobotics.com/rev-11-1144/).

<!-- menu: Pinouts -->

## What goes in each plug

Cable ends, wire side up. Check the pin letters printed beside each port before you push anything in. Part numbers are in the [cable specifications](https://downloads.limelightvision.io/documents/systemcore_motioncore_cable_specifications.pdf).

![What goes in each plug](img/plugs-en.png)

<!-- vista: plugs -->

- **PWR/BRIDGE:** Pins 1 to 4: CAN L, CAN H, +, −, in two rows, as you see them on the port. Micro-Fit+. Power 18 AWG, CAN 20 AWG.
- **CAN bus:** Pins 1 to 2: High, Low. Molex SL, 22 AWG twisted pair.
- **Smart I/O:** Pins 1 to 3: −, 3.3 V, Signal. Molex SL, 22 AWG. PWM, digital, analog, LED, encoder.
- **I2C:** Pins 1 to 4: −, 3.3 V, SDA, SCL. Molex SL, 22 AWG. Qwiic order.
- **RSL:** Pins 1 to 2: −, 10 V. Molex SL, 22 AWG.

![The roboRIO cable goes −, 3.3 V, SCL, SDA. Systemcore uses −, 3.3 V, SDA, SCL: swap the last two](img/sci2c-en.png)

> **Reusing roboRIO I2C cables?** SDA and SCL are reversed. Systemcore follows the Qwiic pinout, so swap those two wires first.

<!-- menu: CAN -->

## CAN: one line, two ends, 60 ohms

![Right: Systemcore, three devices in a line and a 120 ohm terminator at the far end. Wrong: devices branching out in a star, with a repeated ID and no terminator](img/sccadena-en.png)

**Right.** A single daisy chain with a 120 Ω terminator after the last device. **Wrong.** A star with long branches and no terminator. It may work on the bench, then drop out in a match.

![The meter reads 60 with both terminators, 120 if one is missing or a wire is broken, and 40 with one too many; with the arm wire cut on S2, the drivetrain on S1 keeps going; the CAN pins in PWR/BRIDGE and S0 are one bus; Kraken and SPARK share a classic port, but a classic device on an FD port causes errors](img/sccanes-en.png)

### 60 Ω | Check with a meter

With power off, measure between yellow and green. About 60 is right, 120 means a missing end or a broken wire, and 40 means one terminator too many.

### Split by subsystem

See the [CAN guide](../can/index.md) for wiring and debugging. S0 to S4 are separate buses, so a cut wire on the arm doesn't take out the drivetrain. In code, every CAN device now needs its port as well as its ID.

### S0 is shared

The CAN pins in PWR/BRIDGE are the same bus as S0. Don't plan them as two buses.

### Keep FD and classic apart

All five ports start in classic CAN, so Krakens and SPARKs can share one. If you turn on CAN FD for a port, keep only devices that support it there: a classic-only one causes errors. As of December 30, 2026, CTRE’s CAN FD on Systemcore is [experimental and only works on S2](https://api.ctr-electronics.com/changelog).

<!-- menu: Connect -->

## You can test without a robot radio

Any of the first three links is enough to open the dashboard, deploy code and drive from the Driver Station.

<!-- vista: conexiones -->

- **USB-C to LINK:** Best for first setup. `172.26.0.1` on Windows, `172.27.0.1` on Mac or Linux. Your laptop can stay on shop Wi-Fi for internet.
- **Systemcore Wi-Fi:** Untethered, no radio. `172.30.0.1`. Your laptop loses internet unless it has another link.
- **Ethernet, direct:** Fastest cable, no radio. The address is self-assigned and starts with 169.254, so just use `robot.local`.
- **Robot radio:** Fields, and full-range practice. `10.TE.AM.2`, handed out by the radio. For practice, the radio maker recommends [a second VH-109 as the access point](https://frc-radio.vivid-hosting.net/access-points/setting-vh-109-to-access-point-mode).

![USB-C or Ethernet to upload code and Wi-Fi to drive close by; Systemcore only has its own network and can’t join the shop’s; robot on blocks and a hand on the spacebar; Systemcore to the RIO port, or to AUX2 with PoE off on a V1 with 12 V, and Enable SystemCore Mode on](img/scsinradio-en.png)

### Which one for the shop?

Use USB-C or Ethernet for repeated deploys, and Wi-Fi for untethered driving at short range. Wi-Fi also takes a little longer to appear after power-up.

### Wi-Fi limits

It only broadcasts its own network, and can't join your shop's. The 5 GHz band is rated for indoor use. [Posters on Chief Delphi](https://www.chiefdelphi.com/t/systemcore-motioncore-rollout-questions-frc-ftc/508694) say it's tuned for FTC field sizes, not FRC.

### Untethered means it can drive away

Put the robot on blocks for the first enable. Keep someone's hand by the spacebar, which is E-Stop, and expect range to run out sooner than with a radio.

### Setting up the radio

Plug Systemcore into the port marked RIO. If your VH-109 is a V1 and uses the 12 V connector, plug it into AUX2 with its PoE off. In the [VH-109 setup page](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home), turn on **Enable SystemCore Mode** so `robot.local` gets the right address.

### Your robot's addresses

<!-- vista: calculadora -->

| Device | Team 2283 |
|---|---|
| Radio | `10.22.83.1` |
| Systemcore | `10.22.83.2` |
| Other devices, static | `10.22.83.6 to .19` |

<!-- menu: Apps -->

## Run your tools from the robot

Systemcore can host apps itself. Open **robot.local**, click a tile, and the app opens in your browser with nothing to install on the laptop.

![Elastic, AdvantageScope Lite and REV Hardware Client 2 run on Systemcore and open in a browser on any laptop or tablet; REV Hardware Client 2 also reaches motor controllers over CAN](img/appmap-en.png)

Systemcore hosts the apps and your browser opens them. REV Hardware Client 2 reaches devices through the robot's CAN buses.

![Elastic opens from Home; AdvantageScope Lite shows graphs, field and logs; REV Hardware Client 2 installs from Local Devices with Install; Add Package installs an .ipk and stops your code](img/scapp4-en.png)

### [Elastic](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/Elastic.md)

Driver dashboard, nearly the same as on desktop. Look for its tile on the Home page.

### [AdvantageScope Lite](https://docs.advantagescope.org/more-features/advantagescope-lite)

Live graphs, field views and logs. Comes with recent OS images. Upload field and robot models separately.

### [REV Hardware Client 2](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md)

You install this one. In the desktop client, open Local Devices and click Install next to your Systemcore.

### Anything else

Click Add Package on the Home page and choose the vendor's **.ipk** file. This stops robot code while it installs, so do it in the pit.

### Why bother

![Any laptop or tablet opens the apps; SPARKs updated over CAN with no USB; graphs with no internet](img/scporque-en.png)

<!-- vista: si -->

- Any laptop, tablet or Chromebook can help in the pit.
- Update and test REV devices over CAN, without plugging USB into each one.
- Look at live data and logs with no internet and no robot radio.

### When to use the desktop version

![Dashboard on the Driver Station laptop; desktop AdvantageScope with more tabs than Lite](img/scescritorio-en.png)

- In matches. Run your dashboard on the Driver Station laptop, so it doesn't have to load from the robot.
- For deep log review. AdvantageScope Lite leaves out some tabs and log formats.

<!-- menu: Lights -->

## Read the lights first

<!-- vista: leds -->

| Light | Meaning |
|---|---|
| **PWR: Solid green** | Good power |
| **PWR: Off** | No power, or + and − swapped |
| **MODE: Solid yellow** | On and disabled |
| **MODE: Blinking yellow** | Enabled. Stand clear |
| **MODE: Off** | No power, or an internal fault |
| **STATUS: Off** | No faults |
| **STATUS: Solid red** | Hardware fault not cleared |
| **STATUS: Fast blinking red** | CAN fault, or very fast for brownout. The screen says which |
| **STATUS: Red blinks, then a pause** | Screen hardware fault |

### Brownout: what happens as voltage drops

<!-- vista: voltaje -->

| Voltage | State |
|---|---|
| < 4.5 V | May shut off |
| 4.5–6.75 V | Outputs off |
| 6.75–7.5 V | After a brownout, outputs stay off until voltage rises above 7.5 V |
| > 7.5 V | Normal |

![Voltage drops below 6.75 V and outputs turn off: motors and pneumatics stop until it climbs above 7.5 V](img/scbrown-en.png)

Below 6.75 V Systemcore disables motors and pneumatics to save itself. They come back once you're above 7.5 V. Both limits can be [changed in code](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html).

Seeing it often? Check the battery and main connections, then add current limits to your motors.

### On the screen

![Systemcore screen: voltage, team number, Wi-Fi address, Ethernet address and CAN faults; after P: the generated password](img/scpantalla-en.png)

The screen shows voltage, team number, each network's address, and CAN and I/O faults. Until you set a Wi-Fi password, it shows the generated one after **P:**.

<!-- menu: Fix it -->

## Can't connect? Work down this list

Start at the top and go to the number you land on.

![Flowchart: if PWR isn’t solid green, step 1; if it won’t start up, step 7; if robot.local won’t open, step 2, then 3 or 4; if the Driver Station won’t connect, step 5; if your code isn’t running, step 6; still not working, step 8](img/scflujo-en.png)

![Eight faults: PWR off even with USB-C; the three addresses you can type; turn off VPN, proxy and other Wi-Fi; adapter on automatic and the address after Eth; same team number, 2027.1 and firewall; Robot Program Log in System; recovery with CONF in six steps; Support Bundle to Limelight Tools](img/scfalla-en.png)

1. **The PWR light is off.** No power or reversed wires. USB-C alone won't light it.
2. **robot.local won't load.** Type the address for your link: `172.26.0.1` USB on Windows, `172.27.0.1` USB on Mac or Linux, `172.30.0.1` Wi-Fi.
3. **The address works, the name doesn't.** Another network is answering for .local names. [Turn off other adapters](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html), VPNs and proxies.
4. **Neither works.** Set the laptop adapter to Automatic (DHCP). For Ethernet, the screen should show an address after **Eth:**, not dots.
5. **The dashboard loads, the Driver Station doesn't connect.** Match team numbers in both places, check all versions are 2027.1, then check the [Windows firewall](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/windows-firewall-configuration.html).
6. **Connected, "No Robot Code".** Open System, then Robot Program Log in the dashboard. It shows why code failed to start.
7. **Won't boot, or an update failed.** **Recovery:** remove power, connect LINK to a laptop running [Limelight Hardware Manager](https://docs.limelightvision.io/docs/resources/downloads), hold CONF, apply power, release, then flash the full .zip image. Alpha units enter this mode when USB-C is connected before power.
8. **Still stuck.** Generate a Support Bundle from the dashboard and upload it to [Limelight Tools](https://tools.limelightvision.io). It includes your robot program unless you tick the box to leave it out.

<!-- menu: Best practices -->

## Best practices

### Do

![Your own password, not written down on the robot; CAN pairs twisted and tagged; 13 mm of loose wire; tug and tie down; M4, M3 or #8 screws with LINK in reach; everything updated together; frozen versions on a USB drive](img/scsi-en.png)

<!-- vista: si -->

- Set your own Wi-Fi password on day one, and keep it off the robot and out of your code.
- Twist CAN pairs, yellow for high and green for low, and tag each bus with its own color.
- Leave about 13 mm of loose wire behind each plug so crimps don't carry the strain.
- Tug-test every connector and tie cables down close to the port.
- Mount with M4, M3 or #8 screws where you can see the screen and reach LINK.
- Update vendor libraries and device firmware along with the OS.
- Freeze versions before an event, and carry the image and installers on a USB drive.

### Don't

![No relays, SPI or 5 V; one power input on alpha; pull-down is not pull-up; Systemcore doesn’t go in the middle; no Edit I/O Types while driving; don’t cut power during an update](img/scno-en.png)

<!-- vista: no -->

- Drive relays, or plug in SPI sensors or 5 V analog sensors. They [aren't supported](https://docs.wpilib.org/en/latest/docs/yearly-overview/removed-features.html).
- Use both power inputs on an alpha unit.
- Assume old limit switch wiring works on alpha units. They pull down, while production units pull up like a roboRIO.
- Put Systemcore in the middle of a CAN bus.
- Use Edit I/O Types while driving. It pauses robot code.
- Cut power during an update.

### Before every match

![Charged battery, PWR green and STATUS off; Ethernet at both ends; address 10.22.83.2; no CAN or I/O faults; USB-C unplugged](img/scantes-en.png)

<!-- vista: si -->

- Fresh battery, PWR green, STATUS off
- Ethernet clicked in at both ends
- Screen shows your 10.TE.AM.2 address
- No CAN or I/O faults on screen
- USB-C laptop cable removed

<!-- menu: Links -->

## Downloads and links

### Download

- [WPILib](https://github.com/wpilibsuite/allwpilib/releases): Pick the newest 2027.1 installer
- [FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/releases): Replaces the NI Driver Station
- [Systemcore OS, latest beta image](https://github.com/LimelightVision/systemcore-os-public/releases/latest): For labeled and production units
- [All Systemcore OS images](https://github.com/LimelightVision/systemcore-os-public/releases): Alpha images are here
- [Limelight Hardware Manager and CAD](https://docs.limelightvision.io/docs/resources/downloads): For recovery flashing
- [REV Hardware Client 2](https://rhc2.revrobotics.com/download/download.html): Can also run on Systemcore
- [REVLib and SPARK firmware](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md): 2027 versions and notes
- [CTRE Phoenix 6](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/CTR-Phoenix.md): 2027 versions and CANivore package

### Set up

- [Systemcore datasheet](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): Pinouts, limits, light codes
- [WPILib setup guide](https://docs.wpilib.org/en/latest/docs/zero-to-motion/index.html): Install to first deploy
- [Updating the OS](https://docs.wpilib.org/en/latest/docs/zero-to-motion/imaging-your-systemcore.html): With screenshots
- [Web dashboard](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-web-dashboard.html): What each page does
- [Driver Station guide](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-introduction.html): Tabs, keys, settings
- [Driver Station laptop tips](https://docs.wpilib.org/en/latest/docs/software/firstdriverstation/first-driver-station-best-practices.html): Hardware and Windows setup
- [New for 2027](https://docs.wpilib.org/en/latest/docs/yearly-overview/yearly-changelog.html): What changed from the roboRIO

### Wire and connect

- [Cable specifications](https://downloads.limelightvision.io/documents/systemcore_motioncore_cable_specifications.pdf): Connectors, crimps, tools
- [Molex FIRST portal](https://www.molex.com/en-us/experience/first-robotics): Official connector parts
- [CAN devices](https://docs.wpilib.org/en/latest/docs/software/can-devices/using-can-devices.html): WPILib overview
- [Radio wiring](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): VH-109 power and ports
- [Radio programming](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home): Includes SystemCore Mode
- [Practicing at home](https://frc-radio.vivid-hosting.net/overview/practicing-at-home): Access point options
- [IP addresses](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/ip-configurations.html): Field, pit and home
- [Network troubleshooting](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): Step by step

### Hardware and help

- [Systemcore at AndyMark](https://andymark.com/products/limelight-systemcore): Product page
- [REV Power Distribution Hub](https://www.revrobotics.com/rev-11-1850/): [PDH documentation](https://docs.revrobotics.com/ion-control/pdh/overview)
- [REV Radio Power Module](https://www.revrobotics.com/rev-11-1856/): 18 V PoE. In 2026, REV lists it only for the OM5P
- [REV Servo Hub](https://www.revrobotics.com/rev-11-1855/): Powered servo control
- [Robot Radio V2](https://wcproducts.com/products/frc-radio-v2): Product page
- [Systemcore testing notes](https://github.com/wpilibsuite/SystemcoreTesting): Version matching, known issues
- [Limelight Tools](https://tools.limelightvision.io): Log and support bundle analysis
- [FIRST season materials](https://www.firstinspires.org/resources/library/frc/season-materials): 2027 manual, from January 9

<!-- menu: Rules -->
<!-- vista: aviso -->

## Check these after kickoff on January 9, 2027

The [2027 game manual](https://www.firstinspires.org/resources/library/frc/season-materials) isn't out yet. Follow it if it disagrees with this page. As of December 29, 2026, these are still open:

![Three open questions: breaker and channel on the PDH, Wi-Fi at events and radio wiring](img/scfalta-en.png)

- The breaker size and channel for Systemcore.
- Whether its Wi-Fi must be off at events.
- Final radio wiring rules.

FIRST has already previewed:

![18 motors at most, no relays, CANivore in 2027 and a Windows laptop](img/scyasabe-en.png)

- An [18-motor limit](https://www.chiefdelphi.com/t/frc-blog-2027-event-robot-rule-preview-part-1/523740).
- [Relays leaving the legal parts list](https://www.chiefdelphi.com/t/frc-blog-2027-event-robot-rules-preview-part-2/525524).
- CANivore staying legal as an extra bus for 2027 only.
- At events, the Driver Station laptop must run Windows.
