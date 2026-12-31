# Cameras: connect them without burning them

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/camaras/)

Each camera takes two cables: one for power, from the distribution, and one for the network, to the [radio](../radio/index.md).

![The Limelight gets 12 V from a 5 A channel and its network cable goes to AUX1. The Orange Pi gets 5 V from a regulator and its network cable goes to AUX2. The other camera plugs into the Orange Pi by USB](img/camaras-en.png)

In the 2026 code Hurakán has two: a Limelight, `limelight-three`, and an Arducam, `arducam_left`, which goes to a computer running PhotonVision. **Which Limelight it is and which computer we use are still to confirm.** The drawing shows an Orange Pi 5 as an example.

<!-- menu: Voltage -->

## What each device asks for

![Limelight 4, 5 to 26 V. Limelight 3 and 3G, 4.1 to 16 V, or 24 V with a red button. Orange Pi 5 and Quest, 5 V only. The battery gives about 12 V](img/camvolts-en.png)

If the green bar crosses the battery strip, it takes that voltage. If it is red, it needs a 5 V regulator.

> **White-button Limelight 3 or 3G?** Run it through a VRM regulator. Swerve motors make voltage spikes when they brake, and [Limelight strongly recommends it](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-3).

<!-- vista: peligro -->

> **Never connect 12 V to an Orange Pi.** It runs on 5 V: 12 V can burn it out. Use a 5 V regulator of at least 4 A, like the [Zinc-V](https://reduxroboticsdocs.pages.dev/zinc-v/electrical-specs), and measure its output before you plug it in.

<!-- vista: detalle -->

| Device | Voltage | Most, at 12 V | Breaker |
|---|---|---|---|
| Limelight 4 | 5 to 26 V | 1.0 A | 5 or 10 A |
| Limelight 3 | 4.1 to 16 V | 0.6 A | 5 A |
| Limelight 3G | 4.1 to 16 V | 0.3 A | 5 A |
| Orange Pi 5 | 5 V only | 1.8 A | With a regulator |
| Quest, with QuestNav | 5 V, with a USB-A to USB-C cable | 1.6 A | With a regulator or a USB battery |
| VH-109 radio | 12 V | 0.5 A | 10 A |

The amps are our own calculation from the maker’s top watts. Limelight 3 and 3G units with a red button take up to 24 V.

<!-- menu: Limelight -->

## Connect a Limelight

![Turn off and unplug, give it a 5 A channel with 18 AWG wire, plug it into AUX1, give it a fixed address and hold both cables down](img/camlime-en.png)

1. **Turn the robot off and unplug the battery.** Always first.
2. **Give it its own channel.** A 5 A breaker and 18 to 20 AWG wire. The Limelight 4 also takes a 10 A one. If it is a white-button 3 or 3G, put the VRM in between.
3. **Plug it into AUX1.** With an Ethernet cable and PoE off.
4. **Give it a fixed address.** Open its page, pick Static and enter `10.22.83.11`, netmask `255.255.255.0` and gateway `10.22.83.1`. Restart the robot and open `10.22.83.11:5801`.
5. **Hold both cables down.** Near the camera and near the radio.

With two Limelights, give each one a different number, from 6 to 19. In 2027 it also needs 2027 firmware.

<!-- menu: PhotonVision -->

## Connect a computer running PhotonVision

![A 5 V regulator of 4 A or more, measure its output, connect the 5 V, plug the network into AUX2 and the camera into USB](img/camorange-en.png)

1. **Add a 5 V regulator.** 4 A or more, between the distribution and the computer. Use the breaker its manual asks for.
2. **Measure its output.** Before you connect anything, the [multimeter](../multimetro/index.md) must read about 5 V.
3. **Connect the power.** An Orange Pi 5 has two USB-C ports and only one takes power: see which one in its [manual](https://cdn.shopify.com/s/files/1/0252/6615/9704/files/OrangePi_5_RK3588S_User_Manual_v0.7.pdf).
4. **Plug it into AUX2.** With an Ethernet cable and PoE off.
5. **Connect the camera.** By USB, to the computer and not to Systemcore.

With a V1 powered through 12V, Systemcore takes AUX2 and you are one port short. See [what goes in each port](../radio/index.md#what-goes-in-each-port) and [when to use a switch](../radio/index.md#network-switch-only-if-you-run-out-of-ports).

<!-- menu: PoE -->

## PoE: leave it off

PoE means sending power through the network cable. Our cameras don’t need it.

![V1 and V1.5 send 12 V through AUX. V2 sends about 54 V](img/campoe-en.png)

### V1 or V1.5 radio

AUX sends the same voltage the radio receives, without asking. It comes off from the factory: the [switches underneath](../radio/index.md#the-switches-underneath) turn it on.

### V2 radio

AUX gives active PoE, [about 54 V](https://www.chiefdelphi.com/t/vivid-hosting-robot-radio-v2/517417?page=2), if the radio is powered through 12V. A PoE adapter made for 12 V no longer works.

The Limelight 4 [no longer takes PoE](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4). Always give it its own power cable.

<!-- menu: Do and don’t -->

## So they don’t fail

![Right: each camera on its own channel, Ethernet held down at both ends and the same version on the computer and in the code](img/camsi-en.png)

<!-- vista: si -->

- Put the camera on its own channel, not together with the radio.
- Hold each Ethernet cable down near both ends.
- Use the same PhotonVision version on the computer and in the code.

![Wrong: 12 V into an Orange Pi, an Orange Pi on Systemcore’s USB, PoE on and 18 V into a camera](img/camno-en.png)

<!-- vista: no -->

- Don’t connect 12 V to an Orange Pi. It can burn out.
- Don’t power an Orange Pi from Systemcore’s USB. It isn’t enough.
- Don’t turn on AUX PoE if you don’t know what voltage the device takes.
- Don’t use REV’s Radio Power Module with PoE on: it sends 18 V to the camera.

<!-- menu: Next -->

## Keep going

- [Radio](../radio/index.md): ports, power, lights and what to do if it doesn’t connect.
- [The whole robot](../robot/index.md): where Hurakán’s two cameras go.
- [Multimeter](../multimetro/index.md): how to measure the regulator’s output.
- [Limelight 4](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4): voltage and wiring.
- [Limelight 3](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-3): voltage, wiring and white or red button.
- [PhotonVision](https://docs.photonvision.org/en/latest/docs/quick-start/wiring.html): how to power an Orange Pi.
- [QuestNav](https://github.com/QuestNav/QuestNav/tree/main/docs): how to power a Quest.
- [IP addresses](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/ip-configurations.html): which ones you can use, from WPILib.

> Checked on December 31, 2026. We haven’t tested these steps on the robot yet.
