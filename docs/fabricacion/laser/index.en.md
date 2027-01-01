# Laser cutting metal: what you can ask for

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/laser/)

A shop cuts the plate and you send the drawing. These measures make the part come out right the first time.

<!-- menu: Measures -->

## The measures that can be cut

Everything comes from one measure: **t**, the thickness of the sheet.

![Plate seen from the front. Hole of at least 1 × t, from its edge to the edge of the plate at least 2 × t, between two holes at least 2 × t, bridge of at least 1 × t, slot at least 1 × t wide and inside radius of at least 0.5 × t](img/laplaca-en.png)

Measure **edge to edge**, not from the center: it is the metal that is left.

<!-- vista: detalle -->

| What you measure | Minimum | Where it comes from |
|---|---|---|
| Hole diameter | 1 × t. A shop you don’t know: 1.5 × t | Shop: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/), [Protolabs](https://www.protolabs.com/services/sheet-metal-fabrication/design-guidelines/) and [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Hole to the edge of the part | 2 × t | Shop: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) |
| Hole to hole | 2 × t | Shop: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/) |
| Bridge between two cuts | 1 × t | Shop: [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/sheet) |
| Slot width | 1 × t, never under 2 mm. Some accept 1 mm: ask | Shop: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) and [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| Radius of an inside corner | 0.5 × t. 3 mm is enough | Shop: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/) and [Xometry](https://xometry.pro/wp-content/uploads/2023/07/EN-Sheet-Cutting-Design-Guide.pdf) |

> This is so it can be **cut**. If a screw that carries load goes there, it needs more edge: use the bigger of the two. It is in [Holes](../barrenos/index.md).

### In millimeters, for your sheet

![To scale, the smallest hole and its distance to the edge. Aluminum 1.6: hole 1.6 and edge 3.2. Aluminum 2.3: 2.3 and 4.6. Aluminum 3.2: 3.2 and 6.4. Aluminum 4.8: 4.8 and 9.6. Aluminum 6.35: 6.4 and 12.7. Steel 1.5: 1.5 and 3. Steel 3: 3 and 6](img/lagrueso-en.png)

All seven are at the same scale. Green is the sheet seen from its side.

<!-- vista: detalle -->

| Sheet | Hole and bridge, also slot from 2 mm up | To the edge and between holes | Where it comes from |
|---|---|---|---|
| Aluminum 1.6 mm | 1.6 mm | 3.2 mm | Ours: 1 × t and 2 × t |
| Aluminum 2.3 mm | 2.3 mm | 4.6 mm | Ours |
| Aluminum 3.2 mm | 3.2 mm | 6.4 mm | Ours |
| Aluminum 4.8 mm | 4.8 mm | 9.6 mm | Ours |
| Aluminum 6.35 mm | 6.4 mm | 12.7 mm | Ours |
| Steel 1.5 mm | 1.5 mm | 3 mm | Ours |
| Steel 3 mm | 3 mm | 6 mm | Ours |

<!-- menu: What fails -->

## What happens if you fall short

![Six pairs, wrong on the left and right on the right: hole too small that clogs, hole against the edge that burns it, holes too close, thin bridge that bends, narrow slot that comes out rough and sharp corner that cracks](img/lafallas-en.png)

- **Hole too small:** it clogs or its edge comes out burnt.
- **Against the edge:** the strip that is left burns and warps.
- **Too close:** the metal in between gets too hot.
- **Thin bridge:** the heat bends it and it is no longer flat.
- **Narrow slot:** it doesn’t cut clean and the tab doesn’t go in.
- **Sharp corner:** the crack starts there. Round it.

<!-- menu: How exact -->

## How exact it comes out

Each shop promises something different. With a #10 screw you notice.

![To scale. The #10 screw is 4.83 mm. A 4.98 hole at ±0.13 arrives between 4.85 and 5.11: it always goes in. The same one at ±0.3 arrives between 4.68 and 5.28: it may not go in. A 5.2 one at ±0.3 arrives between 4.90 and 5.50: it always goes in](img/latornillo-en.png)

Until the shop gives you its number, design with **±0.3 mm** for parts up to 315 mm, and ±0.45 for bigger ones.

<!-- vista: detalle -->

| Shop | Tolerance | Where it comes from |
|---|---|---|
| Online, United States | ±0.13 mm. At SendCutSend, parts under 12" | Shop: [SendCutSend](https://sendcutsend.com/faq/what-is-your-cut-tolerance/), [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/sheet) and [OSH Cut](https://www.oshcut.com/capabilities) |
| European | ±0.2 to 0.45 mm | Shop: [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| Yours, if you don’t know | ±0.3 mm up to a 315 mm part; ±0.45 if bigger | Ours, from the European shops |
| 4.98 hole at ±0.13 | 4.85 to 5.11 mm | Ours |
| 4.98 hole at ±0.3 | 4.68 to 5.28 mm | Ours |
| 5.2 hole at ±0.3 | 4.90 to 5.50 mm | Ours |

### Bigger part, bigger error

![Four parts to scale in 3.2 mm sheet. Up to 35 mm, ±0.25. Up to 125 mm, ±0.25. Up to 315 mm, ±0.3. Up to 1000 mm, ±0.4](img/laerror-en.png)

3.2 mm sheet, parts to scale. It is the table of one European shop: ask yours for its own.

<!-- vista: detalle -->

| Sheet thickness | 10 to 35 mm | 35 to 125 mm | 125 to 315 mm | 315 to 1000 mm | Where it comes from |
|---|---|---|---|---|---|
| Over 1 and up to 3 mm | ±0.2 | ±0.25 | ±0.25 | ±0.35 | Shop: [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| Over 3 and up to 6 mm | ±0.25 | ±0.25 | ±0.3 | ±0.4 | The same one |
| Over 6 and up to 10 mm | ±0.3 | ±0.3 | ±0.35 | ±0.45 | The same one |

<!-- menu: Kerf -->

## Draw the finished size

The laser burns a thin line as it goes: the **kerf**. It should fall on the side you throw away.

![Plate with a hole, not to scale. The red band that the laser burns goes outside the outline and inside the hole. It is 0.15 to 0.4 mm wide](img/lakerf-en.png)

The shop almost always moves the cut for you. Ask: **“Do you compensate for kerf?”**

![You want a 50 part with a 20 hole and the kerf is 0.3. Only the shop compensates: it arrives at 50 and 20. Nobody compensates: it arrives at 49.7 and 20.3. Both compensate: it arrives at 50.3 and 19.7](img/laquien-en.png)

- **Only the shop:** the part arrives as you drew it. The blue line is your drawing; the difference is exaggerated.
- **Nobody:** the part arrives small and the hole big.
- **Both:** the part arrives big and the hole small.

<!-- vista: detalle -->

| What | Measure | Where it comes from |
|---|---|---|
| Kerf in metal | 0.15 to 0.4 mm | Shop: [Fabworks](https://www.fabworks.com/blog/laser-cutting-kerf-explained), [OSH Cut](https://www.oshcut.com/capabilities) and [Xometry](https://xometry.pro/wp-content/uploads/2023/07/EN-Sheet-Cutting-Design-Guide.pdf) |
| Who compensates | The shop. Draw the finished size | Shop: [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/general) |
| Example of 50 and 20 mm with a 0.3 kerf | 49.7 and 20.3, or 50.3 and 19.7 | Ours |

<!-- menu: Real thickness -->

## The sheet isn’t the thickness it says

![Five sheets to scale with their thinnest and thickest size. The 1.6 one measures 1.42 to 1.78. The 2.3 one, 2.17 to 2.63. The 3.2 one, 3.0 to 3.4. The 4.8 one, 4.55 to 5.05. The 6.35 one, 5.71 to 6.99](img/lahoja-en.png)

Measure it with a caliper **before** you draw anything that fits into it.

<!-- vista: detalle -->

| It says | It can measure | Where it comes from |
|---|---|---|
| 1.6 mm | 1.42 to 1.78 mm (±0.18) | Shop: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 2.3 mm | 2.17 to 2.63 mm (+0.33, −0.13) | Shop: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 3.2 mm | 3.0 to 3.4 mm (±0.20) | Shop: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 4.8 mm | 4.55 to 5.05 mm (±0.25) | Shop: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 6.35 mm | 5.71 to 6.99 mm (±0.64) | Shop: [Fabworks](https://www.fabworks.com/resources/materials/sheet/aluminum) |

### Tab and slot

![Three steps: measure the sheet, 3.3 mm in the example. Slot height, 3.3 plus 0.25 is 3.55. Slot length, a 20 tab plus 0.25 is 20.25](img/laranura-en.png)

1. **Measure the sheet.** In this example, 3.3 mm.
2. **Slot height.** What you measured plus 0.25 mm.
3. **Slot length.** The width of the tab plus 0.25 mm.

<!-- vista: detalle -->

| Your shop | Add | Example: 20 tab in 3.3 sheet | Where it comes from |
|---|---|---|---|
| ±0.13 mm | 0.25 mm | Slot of 20.25 × 3.55 mm | Shop: [SendCutSend](https://sendcutsend.com/faq/how-to-design-a-slip-fit-for-mating-parts/). Weak: only one shop |
| ±0.3 mm | 0.6 mm | Slot of 20.6 × 3.9 mm | Ours |

<!-- menu: Bearings and threads -->

## What the laser doesn’t finish

A pressed bearing and a thread need to be more exact. Another tool finishes them.

![Section of the plate, exaggerated. The wall of the hole comes out leaning: one face is narrower and the bearing stops there](img/laconica-en.png)

The wall comes out slightly leaning, and the narrow face can be either one.

### 28.575 mm bearing

![Three steps: order the hole at 27.94 mm, ream it to 28.54 mm with the plate clamped and test the bearing, which presses in](img/labalero-en.png)

1. **Order it small.** 27.94 mm (1.100").
2. **Ream it.** The reamer leaves it round and at 28.54 mm (1.1235").
3. **Test on scrap.** If it presses in, make the good part.

<!-- vista: detalle -->

| What | Measure | Where it comes from |
|---|---|---|
| Hole ordered at 28.575, at ±0.13 | Arrives at 28.45 to 28.70 mm: no fit you can count on | Ours |
| Hole you order for reaming | 27.94 mm (1.100") | Forum: [Chief Delphi](https://www.chiefdelphi.com/t/machining-tolerances-for-hex-bearings/451819). Weak: one person |
| Reamer for a press fit | 28.54 mm (1.1235") | Forum: [Chief Delphi](https://www.chiefdelphi.com/t/bearing-reamer-fit/413052). Weak: one person |
| Lean, sheet under 6.35 mm | Up to 0.05 mm on the diameter | Shop: [SendCutSend](https://sendcutsend.com/faq/will-my-parts-be-tapered/) |
| Lean, 6.35 mm sheet | Up to 0.13 mm on the diameter | Shop: [SendCutSend](https://sendcutsend.com/faq/will-my-parts-be-tapered/) |

<!-- vista: peligro -->

> **The reamer can spin the plate and cut you.** Clamp it to the table, use low speed and safety glasses. No gloves, no loose sleeves and hair tied back. Do it with a mentor. More in [Safety](../seguridad/index.md).

The other bearing fits are in [Holes](../barrenos/index.md).

### Threads

![Three steps for a thread in steel: order the hole smaller, drill it and tap it](img/laroscar-en.png)

1. **Order it smaller.** In steel, the laser can leave a hard edge.
2. **Drill it.** That removes the edge and leaves the hole round.
3. **Tap it.** The drill for each thread is in [Screws](../../tornillos/index.md#which-drill-to-use).

The hard edge comes from a [machining forum](https://www.practicalmachinist.com/vb/general/tapping-laser-cut-holes-a36-179254/) and nobody says how much smaller to order it. Easier: let the shop make the thread. Draw a round hole and write the thread in the order.

<!-- menu: Aluminum -->

## Which aluminum to order

The rule comes from the shops: [Fabworks](https://www.fabworks.com/resources/materials/sheet/aluminum) and [SendCutSend](https://sendcutsend.com/materials/6061-aluminum/).

![5052 aluminum bent, with no cracks. 6061 aluminum flat, and if you bend it, it cracks](img/laalea-en.png)

### 5052-H32 | It bends

Order it if the part has a bend. The measures are in [Bent sheet](../lamina/index.md).

### 6061-T6 | Flat

For plates and gussets that stay flat. It cracks when you bend it.

<!-- menu: Your DXF -->

## Before you send the DXF

![Eight checks: 1 to 1 scale in millimeters, closed outlines, no double lines, only cut lines, letters with bridges, dimensions from a single edge, parts of 25 mm or more and slots up to 8 times their width](img/ladxf-en.png)

<!-- vista: lista -->

- **1:1 scale in millimeters.** Open the file and measure something you know.
- **Closed outlines.** An open line leaves a slit.
- **No double lines.** The laser would go over it twice.
- **Only cut lines.** No dimensions, notes or frame.
- **Letters with bridges.** If not, the center of the O falls out.
- **Dimensions from a single edge.** That way the error doesn’t add up.
- **Parts of 25 mm or more.** Small ones fall through the bed.
- **Slots not too long.** Up to 8 times their width, or the heat closes them.

<!-- vista: detalle -->

| What | Measure | Where it comes from |
|---|---|---|
| File | 1:1, closed, no doubles, letters as outlines | Shop: [SendCutSend](https://sendcutsend.com/blog/take-your-cad-files-from-design-to-production/) and [OSH Cut](https://www.oshcut.com/design-guide/dxf-for-laser-cutting) |
| Bridge in letters | 1 × t | Shop: [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Dimensions from one edge | No number | Shop: [SendCutSend](https://sendcutsend.com/wp-content/uploads/2025/11/5.3.pdf) |
| Smallest part | 25 mm. Some shops accept less | Shop: [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Longest slot | 8 × its width | Shop: [Fabcon](https://fabcon.com/articles/?p=544). Weak: only one shop |

<!-- menu: Ask -->

## Ask your shop

These five answers change your drawing. Get them in writing.

![Five questions: tolerance, kerf, smallest hole, real thickness and threads](img/lapregunta-en.png)

1. **What tolerance do you hold?** For my thickness and my part size.
2. **Do you compensate for kerf?** If they say yes, draw the finished size.
3. **What is your smallest hole?** Some cut down to half the thickness.
4. **How thick is the sheet really?** And which alloy it is.
5. **Do you tap and deburr?** It saves you work at school.

<!-- menu: When it arrives -->

## When the part arrives

<!-- vista: peligro -->

> **A fresh cut edge is a knife.** Wear cut gloves to carry the sheet and glasses to file it. Take the gloves off before you use the drill or any machine that spins: it grabs them along with your hand. More in [Safety](../seguridad/index.md).

![Four steps: carry it with gloves, file both faces, measure with a caliper and test the screw](img/lallega-en.png)

1. **Carry it with gloves.**
2. **Deburr both faces.** Every edge and every hole.
3. **Measure.** One hole, the full length and the thickness.
4. **Test the screw and the tab.** Before you cut more parts.

<!-- menu: Next -->

## Keep going

We read the sources on Dec 31, 2026. No shop in Mexico has its numbers here, and none of this has been tested with a team part.

- [Holes](../barrenos/index.md): edge for screws that carry load, rivets and bearings.
- [Bent sheet](../lamina/index.md): flanges, radii and holes near a bend.
- [MDF and acrylic](../mdf-acrilico/index.md): there you compensate for kerf yourself.
- [To the shop, from Onshape](../../onshape/taller/index.md): how to export the DXF.
- [Safety](../seguridad/index.md): before you cut, file or ream.
- [Fabworks guide](https://www.fabworks.com/resources/guidelines/laser-cutting/general): laser cutting rules.
- [SendCutSend guide](https://sendcutsend.com/blog/basic-tolerances-and-cut-feature-relationships/): tolerances and distances.
