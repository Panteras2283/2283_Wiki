# Batteries: charging, testing and care

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/baterias/)

How to always have a battery ready, know which ones are good, and avoid hurting yourself or them.

<!-- menu: Cycle -->

## From one match to the next

Every battery always follows this path. Never skip a step.

![Swap it, let it cool, charge it at 6 A or less, test it and flag it](img/recorrido-en.png)

1. **Swap it.** Put a charged one in the robot before every match, even if the last one seems fine.
2. **Let it cool.** About 15 minutes. The case shouldn’t feel warm.
3. **Charge it.** Use a 12 V lead-acid charger rated 6 A or less.
4. **Test it.** With the Battery Beak, as explained below.
5. **Flag it.** Put a flag in the connector. A flag means charged, no flag means not charged.

> At 6 A, putting back half the charge takes at least an hour and a half. Playoffs leave less time between matches, so arrive with every battery charged.

<!-- menu: Voltage -->

## What the voltage tells you

![Voltage scale: charged from 12.7 to 13.5 V, swap at 12.5 V, motors cut out at 6.75 V and the roboRIO restarts at 4.5 V](img/voltaje-en.png)

Voltage drops when the motors pull hard and recovers when they let go.

| Reading | What it means |
|---|---|
| 12.7 to 13.5 V, disconnected | Charged. |
| 12.5 V or less, robot sitting still | Swap it before the match. |
| Under 6.75 V, driving | The roboRIO 2 and Systemcore cut the motors until it’s back over 7.5 V. The [roboRIO 1](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-brownouts.html) cuts them at 6.3 V. |
| Under 4.5 V | The controller may restart mid-match. |

A bad battery can also read 13 V at rest. Voltage tells you whether it’s charged, not whether it’s healthy.

<!-- menu: Health -->

## How to know if it’s good

With the **Battery Beak** from CTR Electronics. It has no battery inside: it runs on the one it tests.

![Rest 15 minutes, plug in the SB50, press the button, press it again, read the screen and unplug](img/beak-en.png)

1. **Let it rest.** Charged and unused, about 15 minutes. Right off the charger almost all of them read 130%.
2. **Plug it in.** Push its SB50 into the bottom. Black goes on the − side and red on the + side. The screen stays off.
3. **Press the green button.** Let go when the name shows up.
4. **Press it again.** It runs the test in less than a second.
5. **Read the two yellow lines.** Status says if it is healthy. Charge says if it is full.
6. **Unplug it.** If you leave it, it turns off by itself in a minute. Wait 5 seconds before you repeat the test.

### What each line says

![Sample screen: Status Good, Charge 130%, V0 13.456 at 0 A, V1 13.443 at 1 A, V2 13.153 at 18 A and Rint 0.017 ohms](img/pantalla-en.png)

This is WPILib’s sample. Status comes from the internal resistance, and Charge from the voltage at rest.

### What you do with it

![Good with 110% goes to a match, Good with less goes to charge, Fair to practice, Charge Battery to charge and Bad twice is retired](img/destino-en.png)

- **Good and 110% or more:** matches.
- **Good with less than 110%:** healthy, but it needs charge. Charge it, let it rest and repeat.
- **Fair:** practice only. Its resistance is already higher than normal.
- **Charge Battery:** almost empty. Charge it and repeat.
- **Bad:** check its lugs and SB50, charge it and repeat. If it reads Bad again, retire it and recycle it.

### The resistance numbers

Write down each battery’s Rint when it is new, and always compare with the same Beak. It also measures the wire and the connector, so other teams see 0.017 or 0.018 Ω on a healthy MK. CTRE doesn’t publish its limits. These are ours:

<!-- vista: detalle -->

| Resistance | Lost at 200 A | Use it for |
|---|---|---|
| 0.011 Ω | 2.2 V | Matches. This is a new one. |
| Up to 0.015 Ω | 3.0 V | Matches |
| 0.015 to 0.020 Ω | 3 to 4 V | Practice |
| Over 0.020 Ω | Over 4 V | Shop testing, or retire it |

Once a year, run a capacity test with a battery analyzer at 7.5 A. It takes about two hours. A competition battery should give at least 11.5 Ah. The Beak doesn’t do this test.

<!-- menu: Labels -->

## Label and log every one

Write this on the battery, in permanent marker:

![Label with the team, the year and the battery’s name](img/etiqueta-en.png)

- **Team:** 2283
- **Year:** when it was bought
- **Name:** one that is never repeated, like 26-A

Keep a table with one row per test:

| Date | Battery | Voltage | Resistance | Use |
|---|---|---|---|---|
| Example | 26-A | 13.1 V | 0.012 Ω | Matches |
| Example | 24-C | 13.0 V | 0.019 Ω | Practice |

If one’s resistance climbs between tests, move it to practice before it fails in a match.

<!-- menu: Lifting -->

## Never lift it by the wires

![Wrong: lifting by the wires puts the weight on the terminals. Right: a strap underneath](img/levanta-en.png)

Pulling the wires damages the joint inside, even if you can’t see it.

![A strap under it, unplug by pulling the SB50, and set aside one that was dropped](img/levantar-en.png)

- **Lift it** with both hands underneath or with a strap.
- **Unplug it** by pulling the SB50 connector, not the wire.
- **If it’s dropped**, set it aside. It may have a crack you can’t see and leak later.

<!-- menu: Terminals -->

## Connect the terminals right

![Right: lug flat against the tab, with a star washer and locknut. Wrong: a washer between them](img/borne-en.png)

The lug touches the tab directly. The washer goes on the nut side.

![One terminal at a time, copper to copper, star washer and nut, heat shrink, and check polarity](img/terminales-en.png)

1. **One terminal at a time.** Keep the other one covered so a wrench can’t bridge them.
2. **Put copper on copper.** Use a #10 or M5 bolt, with nothing in between.
3. **Lock it tight.** Star washer and locknut. You shouldn’t be able to turn it by hand.
4. **Cover everything.** Heat shrink over the whole joint, and tape if any copper still shows.
5. **Check the polarity.** Measure with a multimeter before plugging it into the robot or charger.

We use 4 AWG wire and an SB50 with 4 AWG contacts. The [wiring guide](../cables/index.md) explains why and which lugs to use.

<!-- menu: Problems -->

## What might be going on

![Loose lugs, low battery, voltage that drops, hot lug and a charger that never finishes](img/fallabateria-en.png)

- **The robot restarts after a hit:** loose lugs at the battery or main breaker.
- **Motors cut out when accelerating:** A low or worn battery. Try another, then limit motor current.
- **It reads 13 V but drops very fast:** high internal resistance. Measure it.
- **A hot lug or connector:** A bad crimp or loose joint. Redo it.
- **The charger never finishes:** A damaged battery or bad connection. Try another battery.

<!-- menu: Safety -->

## If it leaks or is broken

> The battery contains sulfuric acid. If it touches you, rinse right away with plenty of water and get medical care.

![Tell someone, glasses and gloves, baking soda, plastic container and recycle](img/derrame-en.png)

1. **Tell a mentor.** Don’t move or use it. At an event, tell Pit Admin too.
2. **Protect yourself.** Safety glasses and acid-resistant gloves.
3. **Neutralize it.** Cover everything wet with baking soda.
4. **Contain it.** In a leak-proof container that isn’t metal.
5. **Recycle it.** Most car battery shops take them. It never goes in the trash.

Always keep these by the charger: baking soda, gloves, glasses and the container.

<!-- menu: Checklist -->

## Quick checklist

![Ventilated place, stored charged, recharged every month and well secured](img/batsi-en.png)

<!-- vista: si -->

- Charge somewhere ventilated, clean and tidy.
- Store them charged, away from heat and cold.
- Top them up over the holidays. They lose about 0.1 V a month.
- Secure it so it stays in the robot even upside down.

![Empty, with tools on top, opened with a screwdriver and on a 10 A charger](img/batno-en.png)

<!-- vista: no -->

- Don’t run it all the way down.
- Don’t set tools on top of it.
- Don’t try to open or repair it.
- Don’t charge above 6 A. 2026 rule R604 doesn’t allow it.

> These are 2026 rules. Check the 2027 manual when it comes out on January 9.

<!-- menu: Next -->

## Keep going

- [Battery Beak manual](https://ctre.download/files/user-manual/Beak-User-Manual.pdf): button, screen and when to retire a battery, from CTRE.
- [MK ES17-12 battery](https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf): size and charging, from the maker.
- [Robot battery](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): the official WPILib guide, where most of these numbers come from.
- [FIRST safety manual](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): section 3.5, batteries and spills.
- [roboRIO brownouts](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-brownouts.html): what shuts off and how to budget current.
- [Systemcore brownouts](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): the new limits and how to change them.
- [2026 manual](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): rules R601 to R609.
