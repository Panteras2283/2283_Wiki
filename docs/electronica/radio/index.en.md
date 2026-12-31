# Radio: keep it on during the match

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/radio/)

The VH-109 radio is the only link between the robot and the field. If it loses power for an instant, the robot is on its own while it starts again: [about 50 seconds](https://www.chiefdelphi.com/t/robot-connection-problems/514781?page=2), according to other teams. Often it is a loose wire.

![From a 10 A channel on the distribution, power goes straight to the radio’s 12 V connector. An Ethernet cable goes from the radio to Systemcore. The radio talks to the field without a cable](img/radio-en.png)

Straight means no regulators and no splices in between. Looking for the cameras? They have their own page now: [Cameras](../camaras/index.md).

<!-- menu: Which one -->

## Which radio do you have

We don’t know yet which version we have. Look at the side that says **12V**, without unplugging anything.

![V1: nothing above 12V. V1.5: a holographic sticker above 12V. V2: one port says ROBOT](img/radiocual-en.png)

### V1 | It has no sticker

It can send 12 V back through the RIO port. Be careful where you plug Systemcore in.

### V1.5 | A holographic sticker

It is above 12V and changes color in the light. This one no longer sends those 12 V back. If in doubt, treat it as a V1.

### V2 | One port says ROBOT

It is the newest one, and that is the RIO port’s new name.

### What else changes

Do you know which one it is? [Write it down here](../robot/index.md#help-us-confirm-it). The V2 drawing assumes the same port order: still to confirm.

<!-- vista: detalle -->

| | V1 | V1.5 | V2 |
|---|---|---|---|
| Voltage it takes | 4.5 to 19 V | 4.5 to 19 V | 4.5 to 60 V |
| Current at 12 V | 0.5 A | 0.5 A | The maker doesn’t say |
| Sends 12 V back through the controller’s port | Yes | No | The maker doesn’t say |
| Power it gives on AUX | The same it receives, off from the factory | The same it receives, off from the factory | Active PoE, if you power it through 12V |
| Switches underneath | Three | Three | One: which kind of PoE ROBOT receives |
| Port speed | 100 Mbps. DS, 1 Gbps | 100 Mbps. DS, 1 Gbps | 1 Gbps on all |
| Networks | 2.4 and 6 GHz | 2.4 and 6 GHz | 2.4, 5 and 6 GHz |
| Size | 54 × 30 × 115 mm | 54 × 30 × 115 mm | 52 × 32 × 119 mm |

PoE is power through the same network cable. FIRST announced that all three can be used in 2027. The January 9 manual decides.

<!-- menu: Ports -->

## What goes in each port

### With a V1.5 or a V2

![DS: laptop. AUX1: camera. AUX2: the second camera’s computer. RIO: Systemcore. 12V: channel 20, 21 or 22 on the PDH](img/radiopuertos-en.png)

On the V2, RIO is called ROBOT. AUX1 and DS are on the other end of the radio. Which one goes on the left is still to confirm.

### With a V1 powered through 12V

![DS: laptop. AUX1: camera. AUX2: Systemcore. RIO stays empty. There is no port left for a second camera](img/radiopuertos1-en.png)

**Systemcore goes in AUX2 and the RIO port stays empty.** It is what [WPILib asks for the roboRIO](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html) in 2026.

<!-- vista: detalle -->

| Port | Plug in | Power |
|---|---|---|
| RIO or ROBOT | Systemcore, except with a V1 powered through 12V | Receives PoE |
| AUX1 and AUX2 | Camera or computer | Can give PoE. On V1 and V1.5 it comes off |
| DS | Your laptop, to set it up | No |
| 12V | Channel 20, 21 or 22 on the PDH | Receives |

### The switches underneath

![Three switches, all off: 1, PoE on AUX1; 2, PoE on AUX2; 3, 2.4 GHz network](img/radiodip-en.png)

On V1 and V1.5 they come off from the factory, under a sticker. **Leave them that way.** 1 and 2 send out through AUX the same voltage that feeds the radio. 3 does nothing since firmware 2.0.0.

<!-- menu: Power -->

## Give it direct power

![Turn off and unplug, use channel 20, 21 or 22, fit a 10 A fuse, strip 8 mm, connect black to − and red to +, and tug](img/radioenergia-en.png)

1. **Turn the robot off and unplug the battery.** Always first.
2. **Use channel 20, 21 or 22 on the PDH.** They use fuses and code can’t turn them off. It can turn off 23. Follow the + and − printed next to the channel, not the drawing.
3. **Fit a 10 A fuse.** Push it all the way in. It must not come out with your fingers.
4. **Strip 8 mm.** Use 18 AWG wire, red and black, at both ends.
5. **Put the wire into the radio.** Press the white button, push the wire in and let go. Black on − and red on +.
6. **Tug both wires.** At the distribution and at the radio.

### The other way: a PoE injector

![The injector gets 12 V from the PDH. Its plug goes to Systemcore and its socket goes by Ethernet to the RIO port: power goes to the radio](img/radiopoe-en.png)

**Only with a mentor.** The injector puts the power in through the RIO port. This way a V1 keeps AUX1 and AUX2 for the cameras.

- **Use it alone, or as a backup for the 12V connector.** If you use both, they must come from the same source with the same voltage.
- **Check which way the power goes.** Backwards, it puts 12 V into Systemcore and can damage it.
- **Use the Vivid-Hosting cable.** Its plug goes to the controller. REV’s goes [the other way](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html).

### Never connect it like this

![Wrong: 18 V by network and 12 V by the connector. Wrong: something else on the radio’s channel. Wrong: channel 23](img/radionunca-en.png)

<!-- vista: no -->

- **REV’s Radio Power Module with the 12V connector.** One gives 18 V and the other 12 V: [it can damage the radio](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio).
- **Another device on the radio’s channel.** Rule R617 of 2026 wants it alone.
- **Channel 23.** Code can turn it off in the middle of a match.

> In 2026, rule R616 [no longer allows](https://firstfrc.blob.core.windows.net/frc2026/Manual/TeamUpdates/REBUILT_TeamUpdate-Combined.pdf) powering the VH-109 from the Radio Power Module or the VRM. REV says its module is only legal with the previous radio, the OM5P. Check the 2027 rule on January 9.

<!-- menu: Lights -->

## What its lights say

![Five lights, top to bottom: PWR, SYS, 2.4G and RIO in green, and 6G in blue](img/radioluces-en.png)

### SYS tells you what it is doing

![SYS off: starting up. 1 blink per second: it can’t see the field. 20 per second: installing firmware. 50 per second: first start. Steady: it sees the field](img/radioritmo-en.png)

On screen, the two fast ones go slower than in real life, to be easy on the eyes. The bar does show the true rhythm.

> **In the shop, the slow blink is normal.** SYS only goes steady when the radio finds the field or a second radio.

<!-- vista: detalle -->

| Light | Colour | What it does | What it means |
|---|---|---|---|
| PWR | Green | Steady | It has power |
| PWR | | Off | No power |
| SYS | | Off, with PWR steady | It is starting up |
| SYS | Green | 1 blink per second | It can’t reach the address `10.22.83.4`, which is the field or the second radio |
| SYS | Green | 20 per second | It is installing firmware |
| SYS | Green | 50 per second | First start after updating |
| SYS | Green | Steady | It reaches the field or the second radio |
| 2.4G | Green | Steady | 2.4 GHz network on |
| 6G | Blue | Steady | Connected by 6 GHz |
| SYS, 2.4G and 6G | | All three at 20 per second | It is set as an access point and runs on a battery. It turns its network off until you fix that and restart it |
| RIO | Green | On | There is a cable to the controller |

Firmware 2.0.1 added a new SYS rhythm for after the kiosk, and the V2 has redesigned lights. The maker hasn’t published yet what they look like.

<!-- menu: Set it up -->

## Set it up in the shop

![Laptop to the DS port, 12 V power, open radio.local, set Robot Radio Mode and 2283, enter your key and press Configure](img/radiocasa-en.png)

1. **Connect your laptop to the DS port.** With an Ethernet cable.
2. **Turn the radio on.** Turn the robot on: it gets power through its PDH channel, with its 10 A fuse. Never straight to the battery. Wait a minute.
3. **Open [radio.local](http://radio.local/).** Turn off the laptop’s Wi-Fi first.
4. **Pick Robot Radio Mode.** In Team Number type 2283.
5. **Enter your own keys.** 8 to 16 letters or numbers. Don’t write them on the robot or in this wiki.
6. **Press Configure.** SYS should end up blinking slowly.

The factory key and every box are in the [maker’s guide](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home).

**It doesn’t open?** On Windows use the maker’s [Network Assistant](https://frc-radio.vivid-hosting.net/overview/programming-your-radio-at-home/network-assistant-tool). On another computer enter this address by hand: `192.168.69.2`, netmask `255.255.255.0`, and open `http://192.168.69.1`. When you finish, set it back to automatic.

### In 2027, turn on SystemCore Mode

![Mode off: Systemcore gets another address. Mode on: Systemcore gets 10.22.83.2](img/radiomodo-en.png)

- **Off:** the radio expects a roboRIO and doesn’t save its address for Systemcore. Use it like this in 2026.
- **On:** Systemcore gets `10.22.83.2`. It needs firmware 2.0.0 or newer.

It is called **Enable SystemCore Mode** and it is on the same page. Then look at Systemcore’s screen: next to **Eth:** it should say `10.22.83.2`. We haven’t tested it on our radio yet.

### To practice without a cable, use two

![The practice radio goes to a 12 V adapter and the laptop. The robot’s goes to its PDH channel. They talk over 6 GHz, with the same number and key](img/radiopractica-en.png)

- **On the second radio** pick Access Point Mode. Enter the same number, the same suffix and the same key.
- **Use a 12 V wall adapter of at least 1 A, never a battery.** Red to + and black to −. If it detects a battery, it turns its network off. It is for indoor use.
- **Put it high and with a heatsink.** It gets hot if it stays on for a long time.

Only have one? Use [Systemcore’s Wi-Fi](../../systemcore/index.md#you-can-test-without-a-robot-radio) or a cable.

<!-- menu: Event -->

## At the event

![Arrive up to date, program it at the kiosk, don’t change it afterwards, use cable in the pits and set it up again in the shop](img/radioevento-en.png)

1. **Arrive up to date.** In 2026 they asked for version [2.0.1](https://firstfrc.blob.core.windows.net/frc2026/Manual/TeamUpdates/REBUILT_TeamUpdate11.pdf). If yours is old, the kiosk updates it and it takes you longer.
2. **Program it at the kiosk.** It is an event computer that sets your number and that event’s key. You do it at every event.
3. **Don’t change it afterwards.** If you press Configure on your own, the event’s key is erased and it can’t join the field.
4. **In the pits, cable only.** In 2026, Wi-Fi is not allowed in the pits or at the driver station.
5. **Back home, set it up again.** It keeps the event’s key, which you don’t know. Follow [Set it up in the shop](#set-it-up-in-the-shop).

### Before each match

![Lights facing out, fuse and wires firm, Ethernet clip in one piece, and PWR and SYS steady when you enter](img/radioantes-en.png)

- **Look:** its lights must be visible from outside. The [2026 inspection](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf) asks for it.
- **Push** the fuse in and tug both wires.
- **Tug** each Ethernet cable. Its clip must be in one piece.
- **Wait** on the field until PWR and SYS go steady.

<!-- menu: Firmware -->

## Check its version and update it

![Open /status, download Radio Variant, paste the code, press Upload, don’t turn it off for 2 to 3 minutes and wait for the slow blink](img/radiofirm-en.png)

1. **Check the version.** With the address set by hand, open `http://192.168.69.1/status`. Since 1.2.3 it is also at the bottom of its page.
2. **Download the new one.** In [Firmware Releases](https://frc-radio.vivid-hosting.net/overview/firmware-releases) pick **Radio Variant** and the tab for your current version.
3. **Paste the code.** Copy the download’s SHA-256 into the Checksum box.
4. **Pick the file and press Upload.**
5. **Don’t turn it off.** It takes 2 to 3 minutes.
6. **Done.** PWR stays steady and SYS blinks slowly.

<!-- vista: peligro -->

> **Don’t cut the power while it updates.** The radio can be ruined. Use a charged battery and let nobody touch the main breaker.

### 1.2.5 | Stops restarting by itself

Older ones could damage its memory. If the serial number starts with 2401, it is one of the first: update it now.

### 2.0.0 | Works with Systemcore

It brings SystemCore Mode.

### 2.0.1 | The minimum in 2026

The one for 2027 hasn’t been announced yet.

<!-- menu: It restarts -->

## The radio restarts: check in this order

Turn the robot off and unplug the battery before you touch the wires.

![Tug the wires, push the fuse in, take out whatever is in between, swap the Ethernet, update, move it and shake the robot](img/radioreinicia-en.png)

1. **Tug both power wires.** It is the easiest to check.
2. **Push the fuse in.** One that is halfway in cuts out with every hit.
3. **Take out whatever is in between.** Every splice or module is one more place that can fail.
4. **Swap the Ethernet cable.** If the clip is broken, it comes out by itself.
5. **Update its firmware.** Versions before 1.2.5 could get stuck restarting. With Systemcore, [2.0.0 or newer](https://docs.wpilib.org/en/latest/docs/yearly-overview/known-issues.html) is better: it fixes the address it gives it.
6. **Move it.** High, away from motors and with no box, so it doesn’t overheat.
7. **Shake the robot.** Tethered and disabled, move the cables and check that the lights don’t change.

<!-- menu: Won’t connect -->

## It won’t connect: answer one question at a time

| What you see | Start at |
|---|---|
| No light turns on | A1 |
| It restarts over and over | B1 |
| Its page won’t open on the laptop | C1 |
| The radio is on, but I can’t find the robot | D1 |
| It won’t connect to the field or to the other radio | E1 |

<!-- vista: diagnostico -->

| Step | Question | Yes | No |
|---|---|---|---|
| A1 | Look at its channel’s light on the distribution. Is it red? | No power is reaching it. With no battery, push the fuse all the way in. If it is burnt, fit another 10 A one, never a bigger one. If it burns again, look for a short. | → A2 |
| A2 | With no battery, tug both wires at the distribution and at the radio. Did any of them move? | That was it. Strip 8 mm again, push it all the way in and tug it. | → A3 |
| A3 | Is red on + and black on −, at both ends? | Measure the [continuity](../resistencia/index.md) of each wire, with no battery. If both beep, try another radio. | Fix it with no battery and try again. |
| B1 | Does Systemcore turn off too? | It isn’t the radio. Follow [Diagnosis](../diagnostico/index.md) and pick “It turns off and on again”. | → B2 |
| B2 | Does it happen when the robot moves or gets hit? | It is a wire or the fuse. Do steps 1 to 4 of [The radio restarts](#the-radio-restarts-check-in-this-order). | → B3 |
| B3 | Can you open its page before it restarts? | Check its version. If it is older than 1.2.5, update it. If not, check that it isn’t hot or boxed in. | Its memory may be damaged, and [support](https://frc-radio.vivid-hosting.net/overview/support) fixes that remotely. |
| C1 | Is your laptop plugged into the DS port, and is PWR on? | → C2 | Plug it into DS and give the radio power. |
| C2 | Wait a minute and turn off the laptop’s Wi-Fi. Does radio.local open? | You are in. | → C3 |
| C3 | Set the address by hand, as in [Set it up in the shop](#set-it-up-in-the-shop). Does 192.168.69.1 open? | You are in. When you finish, set the laptop back to automatic. | Swap the Ethernet cable. Then turn the Windows firewall off for a moment, try, and turn it back on. |
| D1 | Connect the laptop by USB-C to Systemcore’s LINK port. Does it connect like that? | → D2 | The radio isn’t the fault. Follow the list in [Systemcore: can’t connect](../../systemcore/index.md#cant-connect-work-down-this-list). |
| D2 | On Systemcore’s screen, is there an address after Eth:? | → D3 | It is the network cable. Swap it and check the port: AUX2 on a V1 powered through 12V, RIO or ROBOT on the others. |
| D3 | Is that address 10.22.83.2? | The network is fine. Check that the Driver Station has the number 2283. | Wait a minute for the radio to start. If it doesn’t change, update it to 2.0.0 or newer and turn on SystemCore Mode. |
| E1 | Is the SYS light steady? | The radio already found the field or the other radio. Start over and pick “The radio is on, but I can’t find the robot”. | → E2 |
| E2 | Are you at an event? | Ask at the field if your radio shows as programmed for this event. If not, take it to the kiosk. Don’t set it up yourself. | → E3 |
| E3 | Is there a second radio on, in Access Point Mode? | → E4 | Then it is normal: it has nobody to talk to. Use a cable or Systemcore’s Wi-Fi. |
| E4 | Do both have the same number, suffix and 6 GHz key? | If SYS, 2.4G and 6G blink together on the second radio, it runs on a battery: plug it into the wall and restart it. If not, put it higher and closer. | Set both the same and press Configure. |

> The steps come from the Vivid-Hosting and WPILib guides. We haven’t tested them on our radio yet.

<!-- menu: Switch -->

## Network switch: only if you run out of ports

The maker [recommends avoiding it](https://frc-radio.vivid-hosting.net/overview/support/frequently-asked-questions): it is one more thing that can fail. With a V1.5 or V2 there are enough ports for Systemcore and two cameras.

### If you need it, connect it like this

![Systemcore goes straight to the RIO port. The switch goes in AUX1 and has its own channel on the PDH. The cameras go to the switch](img/radioswitch-en.png)

- **Systemcore goes straight to the radio,** never through the switch.
- **The switch goes in AUX1,** with PoE off.
- **It has its own channel on the PDH.** Check on its label that it takes 12 V and what breaker it asks for.

With a V1 powered through 12V one thing changes: Systemcore goes in AUX2.

### Not like this

![Wrong: the switch is in the RIO port and power can come back into it](img/radioswitchmal-en.png)

**Don’t plug a switch into the RIO port.** Power can come back and damage it. The maker only allows it with an injector in between.

The model of Hurakán’s switch and what is plugged into it are still to confirm.

<!-- menu: Do and don’t -->

## To make it last

![Right: Ethernet held down at both ends, a spare radio, 30 cm clear in front and against a metal tube](img/radiosi-en.png)

<!-- vista: si -->

- Hold each Ethernet cable down near both ends.
- Bring a spare radio already set up, if you have another one.
- Put it high, with the lights facing out and 30 cm clear around it. Something behind it is fine.
- Mount it against a metal tube or plate, which takes heat away. The slots on its sides are for zip ties.

![Wrong: closed in a box, with the lights facing the floor or right next to a motor](img/radiono-en.png)

<!-- vista: no -->

- Don’t close it in a box or a printed case. It heats up and responds slowly.
- Don’t mount it with the lights facing the floor. That is where it sends its signal.
- Don’t put it next to a motor.

<!-- menu: Next -->

## Keep going

- [Cameras](../camaras/index.md): what each one asks for and how to connect it.
- [Systemcore](../../systemcore/index.md#setting-up-the-radio): which address each thing has.
- [Diagnosis](../diagnostico/index.md): if the Driver Station doesn’t connect.
- [Radio quick start](https://frc-radio.vivid-hosting.net/overview/quick-start-guide): from the maker.
- [Radio wiring](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): from the maker.
- [Radio ports](https://frc-radio.vivid-hosting.net/tech-specs/ports): from the maker.
- [Radio lights](https://frc-radio.vivid-hosting.net/overview/led-status-indications): from the maker.
- [Where to mount it](https://frc-radio.vivid-hosting.net/overview/mounting-your-radio): with photos, from the maker.
- [What changed in each firmware](https://frc-radio.vivid-hosting.net/advanced-topics/firmware-changelog): from the maker.
- [Practicing at home](https://frc-radio.vivid-hosting.net/overview/practicing-at-home): from the maker.
- [Turn a V1 into a V1.5](https://frc-radio.vivid-hosting.net/advanced-topics/v1.5-upgrade-instructions): not required, and it takes soldering.
- [Radio restarts](https://frc-radio.vivid-hosting.net/overview/support/known-issues/1-flash-memory-corruption-causes-bootloop): the fault firmware 1.2.5 fixes.
- [V1.5 announcement](https://www.chiefdelphi.com/t/vivid-hosting-2026-product-updates-releases/507400): what changed, from Vivid-Hosting.
- [V2 announcement](https://www.chiefdelphi.com/t/vivid-hosting-robot-radio-v2/517417): what it brings, from Vivid-Hosting.
- [How to wire a robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): the radio step by step, from WPILib.
- [Programming the radio](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/radio-programming.html): from WPILib, for 2027.
- [Radio Power Module](https://docs.revrobotics.com/ion-control/rpm/gs): which radio it is legal with, from REV.

> Checked on December 31, 2026. The rules are from 2026.
