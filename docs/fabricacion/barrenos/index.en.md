# Holes: edges, screws, rivets and bearings

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/barrenos/)

Where to put each hole and how big, so the plate doesn't tear and everything fits. These sizes are for metal. In the drawings, D is the screw diameter and t is the sheet thickness.

<!-- menu: Edge -->

## Leave 10 mm from the center to the edge

![Right: from the center of the hole to the edge there are 10 mm, for a #10 screw or a 3/16 inch rivet. Wrong: the hole is 5 mm from the edge and the metal tears outward](img/hoorilla-en.png)

That is the distance for a #10 or a 3/16" rivet, which are most of the robot. Measure from the **center** of the hole.

![To scale, from the center to the edge: M3 6 mm, M4 8 mm, M5 10 mm, number 10 10 mm, M6 12 mm and 1/4 inch 13 mm](img/hotamanos-en.png)

The rule for all of them: 2 times the screw diameter. On the side the part is pulled toward, leave even more.

<!-- vista: detalle -->

| Screw or rivet | From the center to the edge | Never less than | Where it comes from |
|---|---|---|---|
| Rule for all | 2 × D | 1.5 × D | [NASA fastener manual](https://www-eng.lbl.gov/~shuman/NEXT/MATERIALS&COMPONENTS/Pressure_vessels/NASA_fastener_design_manual_1990.pdf). Maker: [POP](https://www.stanleyengineeredfastening.com/-/media/Web/SEF/Resources/Docs/POP/POP-Rivet-Catalog.pdf) asks for the same |
| **#10 or 3/16" rivet** | **10 mm** | **7.5 mm** | Ours, from the rule |
| M3 | 6 mm | 4.5 mm | Ours |
| M4 | 8 mm | 6 mm | Ours |
| M5 | 10 mm | 7.5 mm | Ours |
| M6 | 12 mm | 9 mm | Ours |
| #8 | 8.5 mm | 6.5 mm | Ours |
| 1/4" | 13 mm | 10 mm | Ours |
| 1/8" rivet | 6.5 mm | 5 mm | Ours |
| 5/32" rivet | 8 mm | 6 mm | Ours |

<!-- menu: Two measures -->

## There are two measures: use the bigger one

![Strength: from the center of the hole to the edge, 2 × D or more. Cutting: from the edge of the hole to the edge of the plate, 2 × t or more](img/homedidas-en.png)

- **Strength.** From the **center** to the edge. It depends on the screw.
- **Cutting.** From the **edge of the hole** to the edge of the plate. It depends on the thickness, so the laser doesn't warp it.

### For a #10, by plate

![To scale, from the center of the hole to the edge: 10 mm in 1.6, 2.3 and 3.2 mm plate, where strength decides; 12 mm in 4.8 mm and 15 mm in 6.35 mm, where cutting decides](img/hoplaca-en.png)

In thick plate, cutting decides. In 6.35 mm, 10 mm is already strong enough: ask the shop if it takes less than 15.

<!-- vista: detalle -->

| Plate | Strength asks for | Cutting asks for | Use, from the center | Where it comes from |
|---|---|---|---|---|
| Rule | 2 × D | 2 × t, plus half the hole | The bigger one | Strength: NASA. Cutting, shop: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) |
| 1.6 mm | 9.7 mm | 5.7 mm | 10 mm | Ours, for a 4.98 mm hole |
| 2.3 mm | 9.7 mm | 7.1 mm | 10 mm | Ours |
| 3.2 mm | 9.7 mm | 8.9 mm | 10 mm | Ours |
| 4.8 mm | 9.7 mm | 12.1 mm | 12 mm | Ours |
| 6.35 mm | 9.7 mm | 15.2 mm | 15 mm | Ours |

The rest about cutting is in [Laser cut metal](../laser/index.md).

<!-- menu: Spacing -->

## How far apart they go

![To scale, center to center for a #10 screw: 14.5 mm is the minimum, 3 × D, and 19.5 mm is comfortable, 4 × D](img/hosepara-en.png)

Center to center, 3 times the diameter at least. 4 is more comfortable.

### The 1/2" pattern has holes to spare

![Pattern with a hole every 12.7 mm. The screws go in every other hole, 25.4 mm apart](img/hopatron-en.png)

FRC tubes and plates have a hole every 12.7 mm so you can choose. Fill every other one.

<!-- vista: detalle -->

| Between centers | Rule | For a #10 | Where it comes from |
|---|---|---|---|
| Minimum | 3 × D | 14.5 mm | Aviation magazine: [Aviation Pros](https://www.aviationpros.com/home/article/10389028/aircraft-riveting-review). The size is ours |
| Comfortable | 4 × D | 19.5 mm | NASA, the same manual. The size is ours |
| FRC pattern | 12.7 mm (1/2") | 12.7 mm | Maker: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards) |
| Pattern, every other hole | 2 × 12.7 mm | 25.4 mm | Ours, no source puts it this way |

<!-- menu: One hole -->

## One hole for the #10 and the rivet

![4.98 mm hole: the 4.83 mm #10 screw goes in, the 4.76 mm 3/16 rivet goes in. If the shop delivers it at 4.68 mm, the screw doesn't go in](img/houno-en.png)

- **#10 screw:** goes in close, with almost no play.
- **3/16" rivet:** it is the biggest hole it takes. If it carries a lot, order 4.7 and run a 4.9 bit through it.
- **±0.3 mm shop:** it can arrive at 4.68 and the screw won't go in. Draw 5.2 mm, or run a #9 drill through it.

For the other screws use the [drill table](../../tornillos/index.md#which-drill-to-use).

<!-- vista: detalle -->

| Hole | What for | Where it comes from |
|---|---|---|
| 4.98 mm (0.196") | Close fit for #10, and 3/16" rivet | University: [Florida](https://web.mae.ufl.edu/designlab/Lab%20Assignments/EML2322L%20Fastener%20Reference%20Guide.pdf). Maker: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards). One hole for both: forum, [Chief Delphi](https://www.chiefdelphi.com/t/construction-with-gussets-and-bolts/144417) |
| 5.11 mm (0.201") | Free fit for #10. Not for a rivet | Forum: [Chief Delphi](https://www.chiefdelphi.com/t/close-fit-or-free-fit-best-practice/413045) |
| 5.2 mm | #10 at a ±0.3 mm shop | Ours |

<!-- vista: peligro -->

> **Before you drill or ream.** Clamp the part to the table, and sheet between two pieces of wood. Never hold it by hand: when the bit comes out below it grabs, and the sheet spins like a blade. Glasses on, hair tied back, no gloves, rings or cords. Push softly at the end. Measure and deburr with the drill off and stopped. Read [Shop safety](../seguridad/index.md).

<!-- menu: Rivets -->

## Rivets: hole and grip

![To scale, the drill for each rivet: 1/8 inch, 3.3 mm; 5/32, 4.1 mm; 3/16, 4.9 mm](img/horemache-en.png)

Those drills land inside what the maker asks for.

<!-- vista: detalle -->

| Rivet | Hole | Drill | Where it comes from |
|---|---|---|---|
| 1/8" | 3.28 to 3.38 mm | #30 or 3.3 mm | Maker: [POP](https://www.stanleyengineeredfastening.com/-/media/Web/SEF/Resources/Docs/POP/POP-Rivet-Catalog.pdf). Drill, supplier: [McMaster](https://www.mcmaster.com/products/structural-blind-rivets) |
| 5/32" | 4.06 to 4.17 mm | #20 or 4.1 mm | The same |
| 3/16" | 4.88 to 4.98 mm | #11 or 4.9 mm | The same |

### Add up the sheets before you buy

![Right: a 3.2 mm plate plus a 1.6 mm tube is 4.8 mm, inside the grip of the rivet. Short rivet: the back head doesn't form. Long rivet: it stays loose and doesn't clamp](img/hoagarre-en.png)

- **Right:** 3.2 + 1.6 = 4.8 mm. That number is inside the grip range printed on the bag.
- **Short:** it can't form the back head.
- **Long:** the head forms away from the sheet and doesn't clamp.

<!-- menu: Bearings -->

## Bearings: cut small, ream and test

![Flanged bearing for 1/2 inch hex: 28.575 mm body, flange 31.1 mm across and 1.6 mm thick, 7.95 mm thick in all](img/hobalero-en.png)

The flanged bearing for a 1/2" hex shaft. These sizes are already in our Onshape variables.

<!-- vista: detalle -->

| Measure | mm | Our Onshape variable | Where it comes from |
|---|---|---|---|
| Body diameter | 28.575 (1.125") | | Maker: [AndyMark](https://cdn.andymark.com/products/0-5-in-hex-id-1-125-in-od-shielded-flanged-bearing-fr8zz-hexhd) and [REV](https://docs.revrobotics.com/ion-build-system/motion/bearings-bearing-blocks) |
| Flange diameter | 31.1 (1.225") | `BearingFlangeDiaHex` | Ours. Matches the [REV drawing](https://revrobotics.com/content/docs/REV-21-1916-DR.pdf) |
| Total thickness | 7.95 (0.313") | `BearingWidhtHex`, spelled like that | Ours. Matches AndyMark and REV |
| Flange thickness | 1.6 (0.063") | Flange width | Ours. Matches AndyMark and REV |
| Rounded hex shaft | 13.75 (0.541") | `ThunderHexDia` | Ours. Matches [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards) |
| Standoff | 11.1 (0.4375") | `StandoffDiameter` | Ours |

### The laser alone isn't enough

![A 28.575 mm hole ordered from a laser with plus or minus 0.13 arrives between 28.45 and 28.70 mm. A press fit only works from 28.54 to 28.56 mm](img/holaser-en.png)

Drawn exact, it can arrive small, right or loose. Don't leave it to luck.

### Do it in three steps

![One: cut the hole at 27.94 mm. Two: run a 28.54 mm reamer through it. Three: test the bearing in a scrap piece](img/horima-en.png)

1. **Cut small.** Draw 27.94 mm (1.100").
2. **Ream.** Use a 28.54 mm (1.1235") reamer, then deburr.
3. **Test.** First in a scrap of the same plate. If it goes in right, make the part.

<!-- vista: peligro -->

> **A reamer this big pulls hard.** Clamp the plate in two places, use the slowest speed of the drill press, never a hand drill, and have a mentor with you. Glasses on and no gloves. Read [Shop safety](../seguridad/index.md).

### Press or slide

![Press: 28.54 to 28.56 mm hole, the bearing goes in with a press and stays. Slide: 28.575 to 28.596 mm hole, it goes in by hand and its flange and a plate hold it](img/hopresion-en.png)

- **Press:** 28.54 to 28.56 mm. It goes in with a press and stays.
- **Slide:** 28.575 to 28.596 mm. It goes in by hand, so hold it between its flange and another plate.

<!-- vista: detalle -->

| Measure | mm | Where it comes from |
|---|---|---|
| Hole before reaming | 27.94 (1.100") | Forum: [team 1678](https://www.chiefdelphi.com/t/omio-cnc-tips-tricks-and-questions/359882?page=22) and [another topic](https://www.chiefdelphi.com/t/machining-tolerances-for-hex-bearings/451819) |
| Reamer that ends up snug | 28.54 (1.1235") | Forum: [Chief Delphi](https://www.chiefdelphi.com/t/bearing-reamer-fit/413052) |
| Reamer that ends up loose | 28.60 (1.126") | Forum, the same topic |
| Press | 28.54 to 28.56 | Ours, from the standard [ISO 286](https://simplybearings.co.uk/shop/Info-Pages-ISO-Limits/c4746_4779/index.html) and [the forum](https://www.chiefdelphi.com/t/press-fit/122445). **Weak number:** no maker publishes this hole |
| Slide | 28.575 to 28.596 | Standard: ISO 286, H7 |
| ±0.13 mm laser | 28.45 to 28.70 | Ours. Tolerance, shop: [SendCutSend](https://sendcutsend.com/faq/what-is-your-cut-tolerance/) |

<!-- menu: Test strip -->

## Make a test strip

![Strip with four holes marked 28.45, 28.50, 28.55 and 28.60 mm. Try the bearing in each one and write down the one that fits](img/hotira-en.png)

1. **Cut the strip.** Same machine and same plate. Here is the [DXF](../prueba/balero-metal.dxf): one dot is the smallest.
2. **Try the bearing.** Start with the biggest.
3. **Write down the winner.** Machine, material and date. That number is only good for that machine.

<!-- vista: detalle -->

| Holes in the strip | Where it comes from |
|---|---|
| 28.45, 28.50, 28.55 and 28.60 mm | The sizes are ours. The idea of trying several, forum: [Chief Delphi](https://www.chiefdelphi.com/t/frc-machining-bearing-holes/512544) |

For a printed part the sizes are different: see [3D printing](../impresion-3d/index.md).

<!-- menu: Threads -->

## Threads in plate

![In steel, the screw grips 1 × D or more. In aluminum, 1.5 × D or more, and 2 × D is better. In 3.2 mm plate, a #10-32 only grips 4 threads](img/horosca-en.png)

- **In steel:** 1 × D. A #10-32 needs 4.8 mm of thread.
- **In aluminum:** 1.5 × D, which is 7.2 mm. With 2 × D, 9.7 mm, it holds all it can.
- **In 3.2 mm plate:** 4 threads. That is too few, better not to tap it.

### In thin plate, use something else

![In thin plate use a nut, a rivet or an insert](img/hodelgada-en.png)

- **Nut**, a locking one, if you can reach the back.
- **Rivet**, if you won't take it off.
- **Insert**, if you will take it off and can't reach the back.

<!-- vista: detalle -->

| Thread inside | Minimum | For a #10-32 | Where it comes from |
|---|---|---|---|
| Steel | 1 × D | 4.8 mm | Maker: [Nord-Lock](https://www.nord-lock.com/insights/bolting-tips/2015/the-experts-thread-engagement-in-a-tapped-hole/) |
| Aluminum | 1.5 × D | 7.2 mm | Shop: [SendCutSend](https://sendcutsend.com/guidelines/tapping) |
| Aluminum, full strength | 2 × D | 9.7 mm | Maker: Nord-Lock. University: [Florida](https://web.mae.ufl.edu/designlab/Lab%20Assignments/EML2322L%20Fastener%20Reference%20Guide.pdf) |
| 3.2 mm plate | Not enough | 4 threads | Ours. On the [forum](https://www.chiefdelphi.com/t/construction-with-gussets-and-bolts/144417) some people do it anyway |

<!-- menu: H7, g6, p6 -->

## What H7, g6 and p6 mean

![For 28.6 mm. The H7 hole is 0 to 21 microns over. The g6 shaft is 7 to 20 under and slides. The h6 is 0 to 13 under and goes in snug. The p6 is 22 to 35 over and needs a press](img/homicras-en.png)

A capital letter is the **hole**, a small letter is the **shaft**. The number says how exact: smaller is more exact. One micron is 0.001 mm.

- **H7 and g6:** it turns and slides, with almost no play.
- **H7 and h6:** goes in by hand, snug.
- **H7 and p6:** goes in with a press and stays.

<!-- vista: detalle -->

| Letter | At 12 mm, in microns | At 28.6 mm, in microns | Where it comes from |
|---|---|---|---|
| H7 hole | 0 to +18 | 0 to +21 | Standard: [ISO 286](https://simplybearings.co.uk/shop/Info-Pages-ISO-Limits/c4746_4779/index.html). How it feels: [Fractory](https://fractory.com/limits-and-fits/) |
| N7 hole, light press | −23 to −5 | −28 to −7 | Standard: ISO 286 |
| P7 hole, press | −29 to −11 | −35 to −14 | Standard: ISO 286 |
| g6 shaft | −17 to −6 | −20 to −7 | Standard: ISO 286 |
| h6 shaft | −11 to 0 | −13 to 0 | Standard: ISO 286 |
| p6 shaft | +18 to +29 | +22 to +35 | Standard: ISO 286 |

### If the drawing gives no tolerance

![ISO 2768-m: up to 6 mm, plus or minus 0.1; up to 30 mm, 0.2; up to 120 mm, 0.3; up to 400 mm, 0.5](img/hogeneral-en.png)

If a drawing says ISO 2768-m, it is this list. A laser shop promises its own, usually looser on small sizes: ask for it. Neither is good enough for a bearing hole.

<!-- vista: detalle -->

| Size | Tolerance | Where it comes from |
|---|---|---|
| Up to 6 mm | ±0.1 mm | Standard: [ISO 2768-m](https://cdn2.starrapid.com/wp-content/uploads/2023/09/General_Tolerances-DIN-ISO-2768.pdf), 1989 values |
| Up to 30 mm | ±0.2 mm | The same |
| Up to 120 mm | ±0.3 mm | The same |
| Up to 400 mm | ±0.5 mm | The same |

In November 2026 [another edition](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+2768-2026.pdf) came out. We couldn't see its values.

<!-- menu: Gears -->

## Gears and belts: center distance

![Gears: calculated distance plus 0.076 mm. Belts: the calculated distance, nothing added](img/hocentros-en.png)

- **20 DP gears:** add 0.076 mm (0.003") to the calculated distance. Never subtract: they bind.
- **Belts:** use the calculated distance, nothing added.

<!-- vista: detalle -->

| Between centers | Add | Where it comes from |
|---|---|---|
| 20 DP gears | +0.076 mm (+0.003") | Forum: [6 people](https://www.chiefdelphi.com/t/gear-spacing/165836). It isn't a standard |
| Belts | 0 | Forum: [Chief Delphi](https://www.chiefdelphi.com/t/chains-belts-and-gears-adders-spacing/386702). Maker: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/belts-chain-and-gears/belts-and-pulleys) |

<!-- menu: Sources -->

## How sure each number is

We read the sources on Dec 31, 2026. The numbers are other people's: we haven't checked them on our own parts yet.

| How sure | Which |
|---|---|
| Very sure: several sources agree | 2 × D edge, 3 × D spacing, 4.98 mm hole, rivets, H7 and the other letters |
| Sure, but it is FRC habit | Cutting small and reaming, 20 DP gears |
| Weak: run a test | Press hole for the bearing, test strip, filling every other hole |

### Keep going

- [Laser cut metal](../laser/index.md): what you can ask for and how to send the file.
- [Bent sheet](../lamina/index.md): how far from the bend a hole goes.
- [Screws](../../tornillos/index.md): sizes, drills, keys and lengths.
- [Shop safety](../seguridad/index.md): before you turn on any machine.
