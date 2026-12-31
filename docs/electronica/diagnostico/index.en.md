# Diagnosis: something failed, what do I check?

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/electronica/diagnostico/)

Answer one question at a time and get to the fault. It is for Systemcore and the REV Power Distribution Hub (PDH).

<!-- vista: peligro -->

> **Smoke, sparks or a burning smell?** Turn off the main breaker with its red button, unplug the battery and step back. Don’t turn it on again to see what happens. If you can’t reach the breaker safely, call an adult.

![Turn it off with the red button, unplug the battery and step back](img/humo-en.png)

<!-- menu: What’s wrong -->

## What is the robot doing?

Look at the lights first. Before you touch a wire, turn off the main breaker and unplug the battery.

![Seven symptoms: nothing turns on, it turns off and on, it is jerky, one motor doesn’t move, several motors don’t answer, the Driver Station doesn’t connect, and a breaker trips](img/sintomas-en.png)

| What you see | Start at |
|---|---|
| Nothing turns on | A1 |
| It turns off and on again | B1 |
| It is jerky or weak | C1 |
| One motor doesn’t move | D1 |
| Several motors don’t answer | E1 |
| The Driver Station doesn’t connect | F1 |
| A breaker trips | G1 |

<!-- vista: diagnostico -->

| Step | Question | Yes | No |
|---|---|---|---|
| A1 | Is the power distribution’s screen on? | → A4 | → A2 |
| A2 | Unplug the battery and measure it alone. Does it read more than 12.5 V? | → A3 | Swap it for a charged one. If it still won’t turn on, go back and answer Yes. |
| A3 | Is the main breaker on, the battery connector all the way in, and no lug (the metal end of a thick cable) turns by hand? | With the battery unplugged and the breaker on, check continuity from red to red, from the robot’s connector to the distribution. Then black to black. It should beep. If not, replace the breaker, the lug or the cable. If it beeps, the distribution is at fault: ask for help. Turn the breaker off before you plug in the battery. | Fix it with the battery unplugged. If the main breaker tripped by itself, don’t turn it on: find the short first with the Chassis measurement in [Multimeter](../multimetro/index.md#pick-what-you-measure-and-type-what-it-read). Then plug in the battery with the breaker off, and turn it on. |
| A4 | Is Systemcore’s PWR light green? | → A5 | Look at the light of its channel on the distribution. Red: its breaker tripped, is missing or isn’t all the way in. Off: check its cable, and that + and − aren’t swapped. |
| A5 | Is the MODE light on? | → F1 | Wait for it to start. If it stays off, cut the power and try once more. If not, use the recovery in [Systemcore](../../systemcore/index.md#cant-connect-work-down-this-list). |
| B1 | When it happens, does Systemcore’s PWR light go off? | → B2 | → B3 |
| B2 | Does the whole robot go off? | The fault is in the thick cables. With no battery, wiggle the battery connector, the lugs and the main breaker. Tighten what turns and replace what looks burned. The battery’s own terminals are always live: uncover and tighten one at a time. | It is Systemcore’s power. With no battery, tug its wires and push its breaker all the way in. |
| B3 | Does the Driver Station say “No Robot Code”? | The code crashed. In Systemcore’s web dashboard open System, then Robot Program Log. It says why. | → B4 |
| B4 | Does only the radio restart? | Check its power: it must come straight from the distribution, with firm wires and the fuse all the way in. Replace the Ethernet cable if its clip is broken. | → C1 |
| C1 | Does Systemcore’s screen or the Driver Station say brownout, voltage that dropped too low? | → C2 | It is not the battery. If any light shows a CAN fault, start over and pick “Several motors don’t answer”. If not, look for a hot motor or a loose wheel and read the log. |
| C2 | Swap the battery for one you know is good. Is it gone? | It was the battery. Mark it and [test it](../../baterias/index.md#how-to-know-if-its-good): the table says whether it is good for matches, for practice or for neither. | → C3 |
| C3 | With no battery, does any thick lug turn, look burned or feel hot? | Tighten or replace it, and try again. The battery’s own terminals are always live: uncover and tighten one at a time. | → C4 |
| C4 | With no battery, move the mechanism by hand. Is it stiff? | Something is jammed. Fix it before you touch the code. | The motors ask for too much. Lower their [supply limit](../brownout/index.md#the-motor-and-the-battery-dont-see-the-same-current). |
| D1 | Is the light of its channel on the distribution solid red? | No voltage reaches it. With no battery, push its breaker all the way in. If it trips again, start over and pick “A breaker trips”. | → D2 |
| D2 | Does the motor controller have any light on? | → D3 | It is cut along the way. With no battery, check continuity on red and then on black, from the distribution to the motor. If both beep, check that they aren’t swapped. If they are right, replace the controller. |
| D3 | Does the light show a CAN fault? Kraken: its two red lights take turns. SPARK MAX and SPARK Flex: red and yellow. | → E1 | → D4 |
| D4 | With the robot on blocks and hands clear, enable it and tell the motor to move. Does its whole light blink or stay green or red, with no other color? | It does get the order. Look for something mechanical: a screw, a belt, a gear or something jammed. | If it alternates with orange or lights on one side only, look that pattern up in the [Kraken lights](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/) or the [SPARK lights](https://docs.revrobotics.com/brushless/spark-max/status-led): it can be heat, damage or a limit. If not, the code isn’t talking to it: check its ID and bus in [Maps](../../mapas/index.md#which-motor-is-each-id). |
| E1 | Do the failing motors have any light on? | → E2 | It is the power, not CAN. Check their channels on the distribution. |
| E2 | Did every device on one CAN port stop answering? | → E3 | If all are missing past one point, the wire is broken there: follow [Find the fault](../../can/index.md#find-the-fault). If not, check each one’s connector and ID. Compare them with [Maps](../../mapas/index.md#which-motor-is-each-id). |
| E3 | With no battery, measure between yellow and green. Does it read about 60 Ω? | The bus is whole. Check that yellow and green aren’t swapped, the port in the code, and that no two share an ID. | A wire is broken, or there is one terminator too many or too few. Follow [Find the fault](../../can/index.md#find-the-fault). |
| F1 | On the Driver Station, is Robot Ping on? | → F2 | → F3 |
| F2 | Is Robot Code on? | You are connected. If it won’t enable, check that nobody pressed the emergency stop and read the Driver Station’s messages. | The code isn’t running. In Systemcore’s web dashboard open System, then Robot Program Log. |
| F3 | Connect the laptop to the LINK port with USB-C. Is it on now? | The robot is fine, it is the radio. Check that it has a light, give it a minute to start and swap the Ethernet cable. | Follow the list in [Systemcore: can’t connect](../../systemcore/index.md#cant-connect-work-down-this-list). |
| G1 | Does it trip right away, before the motor turns? | It looks like a short. With no battery, look for a pinched wire or copper touching metal. Don’t power it again until you find it. | → G2 |
| G2 | With no battery, does the mechanism turn freely by hand? | The motor pulls too much for too long. Lower its [supply limit](../brownout/index.md#the-motor-and-the-battery-dont-see-the-same-current). Never fit a bigger breaker. | It is jammed. Fix that first. |

> The steps come from the manufacturers’ guides and WPILib. We haven’t tried all of them on a robot with Systemcore yet. If one didn’t help you, [correct it](../../contribuir.md).

<!-- menu: Lights -->

## On the distribution, off is good

![Three channels of the distribution: light off, there is voltage; solid red, no voltage; blinking red, it failed earlier](img/canal-en.png)

Each PDH channel has its own light. The rest of the lights are in [Systemcore](../../systemcore/index.md#read-the-lights-first) and the motor ones in [Motors](../motores/index.md#what-the-motors-light-says).

<!-- menu: After -->

## Once you fixed it

![Test on blocks, shake the wire, write it down and read the log](img/arreglado-en.png)

1. **Test it.** Enable on blocks, hands clear, and repeat what it was doing when it failed.
2. **Move it.** With the robot disabled, gently shake the wire you fixed and watch that the lights don’t change.
3. **Write it down.** What you saw, what it was and what you changed. Faults come back: use the [pit log](../../pits/index.md#write-down-every-problem).
4. **Read the log.** If it happened in a match, [open it in AdvantageScope](../../comandos/index.md#see-what-happened-in-advantagescope) before the next one.

<!-- menu: Next -->

## Keep going

- [Multimeter](../multimetro/index.md): how to do each measurement and what to expect.
- [Brownout](../brownout/index.md): why the voltage drops, with a calculator.
- [Pit checklist](../../pits/index.md): what to check between matches and what to do when there is no time to fix it.
- [CAN](../../can/index.md): how to find a broken wire.
- [Wiring](../../cables/index.md): how to repair one.
- [PDH lights](https://docs.revrobotics.com/ion-control/pdh/status-led): every color, from REV.
- [Kraken and Falcon lights](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/): every pattern, from CTRE.
- [SPARK MAX lights](https://docs.revrobotics.com/brushless/spark-max/status-led): every pattern, from REV.
- [Systemcore brownouts](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): from WPILib.
- [Network faults](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): step by step, from WPILib.
- [FIRST safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): how to cut the power before you work.

> Checked on December 30, 2026.
