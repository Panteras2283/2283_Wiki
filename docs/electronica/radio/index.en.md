# Radio and cameras: keep them on during the match

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/radio/)

If the radio loses power for an instant, the robot is offline while it starts again. Often it is a loose wire.

![From a 10 A channel on the distribution, 18 AWG wire goes straight to the radio’s green connector. An Ethernet cable goes from the radio to Systemcore](img/radio-en.png)

Straight means no regulators and no splices in between.

<!-- menu: Which one -->

## Which radio do you have

| Radio | Takes | Watch out |
|---|---|---|
| VH-109 V1 | 4.5 to 19 V | It can send 12 V back through the RIO port. Don’t plug Systemcore in there if you use the green connector |
| VH-109 V1.5 | 4.5 to 19 V | It no longer sends those 12 V back |
| VH-109 V2 | 4.5 to 60 V | The RIO port is called ROBOT. AUX gives active PoE, not 12 V |

Look at the label. With a V1 and the green connector, plug Systemcore into AUX2 and leave its PoE switch off.

<!-- menu: Power -->

## Give it direct power

1. **Turn the robot off and unplug the battery.** Always first.
2. **Use channel 20, 21 or 22 on the PDH.** They use fuses and code can’t turn them off.
3. **Fit a 10 A fuse.** Push it all the way in. It must not come out with your fingers.
4. **Run 18 AWG wire to the green connector.** Strip about 8 mm. Red on + and black on −.
5. **Tug both wires.** At the distribution and at the radio.

**Backup, only with a mentor.** You can also give it passive PoE through the RIO port, with an injector and from the same source. Backwards, the injector puts 12 V into Systemcore and can damage it.

> In 2026, REV says its Radio Power Module is only legal with the previous radio, the OM5P. Don’t use it with the VH-109 at competition. Check the 2027 rule on January 9.

<!-- menu: Ports -->

## What goes in each port

This table is for V1 and V1.5.

| Port | Plug in | Power |
|---|---|---|
| RIO | Systemcore, except with a V1 and the green connector | Receives PoE |
| AUX1 and AUX2 | Camera or computer | Can give PoE. Off from the factory |
| DS | Your laptop, to set it up | No |

The AUX switches send out the same voltage that feeds the radio. Turn them on only if the device accepts it.

<!-- menu: Cameras -->

## What each device asks for

| Device | Voltage | Most, at 12 V | Breaker |
|---|---|---|---|
| Limelight 4 | 5 to 26 V | 1.0 A | 5 or 10 A |
| Limelight 3 | 4.1 to 16 V | 0.6 A | 5 A |
| Limelight 3G | 4.1 to 16 V | 0.3 A | 5 A |
| Orange Pi 5 | 5 V only | 1.8 A | With a regulator |
| Quest, with QuestNav | 5 V, with a USB-A to USB-C cable | 1.6 A | With a regulator or a USB battery |
| VH-109 radio | 12 V | 0.5 A | 10 A |

The amps are our own calculation from the maker’s top watts. Limelight 3 and 3G units with a red button take up to 24 V. For white-button ones, Limelight strongly recommends a VRM regulator.

<!-- vista: peligro -->

> **Never connect 12 V to an Orange Pi.** It runs on 5 V and burns out instantly. Use a 5 V regulator of at least 4 A, like the [Zinc-V](https://reduxroboticsdocs.pages.dev/zinc-v/electrical-specs), and measure its output before you plug it in.

<!-- menu: It restarts -->

## The radio restarts: check in this order

Turn the robot off and unplug the battery before you touch the wires.

1. **Tug both power wires.** It is the easiest to check.
2. **Push the fuse in.** One that is halfway in cuts out with every hit.
3. **Take out whatever is in between.** Every splice or module is one more place that can fail.
4. **Swap the Ethernet cable.** If the clip is broken, it comes out by itself.
5. **Update its firmware.** Versions before 1.2.5 could get stuck restarting. With Systemcore, [2.0.0 or newer](https://docs.wpilib.org/en/latest/docs/yearly-overview/known-issues.html) is better: it fixes the address it gives it.
6. **Move it.** High, away from motors and with no box, so it doesn’t overheat.
7. **Shake the robot.** Tethered and disabled, move the cables and check that the lights don’t change.

<!-- menu: Do and don’t -->

## To make it last

<!-- vista: si -->

- Hold each Ethernet cable down near both ends.
- Bring a spare radio already set up, if you have another one.
- Put the camera on its own channel, not together with the radio.

<!-- vista: no -->

- Don’t use a network switch if the radio’s ports are enough.
- Don’t plug a switch into the RIO port: power can come back and damage it.
- Don’t power an Orange Pi from Systemcore’s USB. It isn’t enough.

<!-- menu: Next -->

## Keep going

- [Systemcore](../../systemcore/index.md#setting-up-the-radio): how to set up the radio and which address each thing has.
- [Diagnosis](../diagnostico/index.md): if the Driver Station doesn’t connect.
- [Radio wiring](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): from the maker.
- [Radio ports](https://frc-radio.vivid-hosting.net/tech-specs/ports): from the maker.
- [Radio restarts](https://frc-radio.vivid-hosting.net/overview/support/known-issues/1-flash-memory-corruption-causes-bootloop): the fault firmware 1.2.5 fixes.
- [How to wire a robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): the radio step by step, from WPILib.
- [Limelight 4](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4): voltage and wiring.
- [PhotonVision](https://docs.photonvision.org/en/latest/docs/quick-start/wiring.html): how to power an Orange Pi.
- [Radio Power Module](https://docs.revrobotics.com/ion-control/rpm/gs): which radio it is legal with, from REV.

> Checked on December 30, 2026. The rules are from 2026.
