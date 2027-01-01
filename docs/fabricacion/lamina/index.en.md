# Bent sheet metal: no cracks, no short flanges

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/lamina/)

On this page, **t** is the real thickness of your sheet (measure it) and **R** is the inside radius of the bend.

<!-- menu: Minimum flange -->

## 10 mm: our minimum flange

![Bent part in 1.63 mm aluminum, 14 gauge. The flange is 10 mm or more, measured on the outside: from the outer face to the edge](img/doceja-en.png)

It is the team's rule for our 1.63 mm (14 gauge) aluminum sheet. Draw every flange 10 mm or longer, measured on the outside.

![Right: a 10 mm flange rests on both sides of the V die. Wrong: a flange that is too short falls into the V](img/dodado-en.png)

- **Right:** the sheet rests on both sides of the V until the end.
- **Wrong:** the flange is too short, falls into the V and comes out crooked.

### On thicker sheet, 10 mm is not enough

![Minimum flange shops ask for, to scale: 8.5 mm in 1.6 sheet, 12 in 2.3, 14 in 3.2, 22 in 4.8 and 35 in 6.35. The 10 mm line only covers 1.6. A hand brake asks for 25 mm](img/dobarras-en.png)

Your 10 mm covers our sheet. From 2.3 mm up, or on a hand brake, make the flange longer. Ask which die opening (V) they use: with a 16 mm one, even our sheet needs 11.

<!-- vista: detalle -->

| Sheet | Minimum flange, outside | Is 10 mm enough? | Where it comes from |
|---|---|---|---|
| Ours, 1.63 mm | 10 mm | Yes | FRC: our own rule |
| 1.6 mm | 8.5 mm | Yes, with a V die of 12 mm or less | Shop: [SendCutSend's table](https://sendcutsend.com/bending-calculator/) and [Xometry](https://xometry.pro/en-eu/articles/sheet-metal-bending-design-tips/), the stricter one |
| 2.3 mm | 12 mm | Not everywhere | The same two. SendCutSend accepts 8.3 because it uses a small die |
| 3.2 mm | 14 mm | No | The same two, with some margin |
| 4.8 mm | 22 mm | No | The same two, between sizes |
| 6.35 mm | 35 mm | No | Shop: SendCutSend, rounded up |
| Hand brake | 25 mm (1") | No | Maker: [Tennsmith](https://www.conklinmetal.com/wp-content/uploads/2019/04/Tennsmith-Box-and-Pan-Hand-Brake-Spec-Sheet.pdf) |

<!-- menu: Which aluminum -->

## Bend 5052, never 6061

![Right: 5052-H32 aluminum bends evenly. Wrong: 6061-T6 cracks on the outside of the bend](img/domat-en.png)

- **5052-H32:** the one that bends. Use it for every part with bends.
- **6061-T6:** for flat plates. If you bend it, it cracks on the outside, where it stretches the most.

<!-- vista: peligro -->

> **Do not bend 6061-T6.** It can crack before it gets to 90° and break later, on the robot. Do not heat it with a torch to soften it: aluminum does not change color before it melts, and the bend ends up weaker. Read [Safety](../seguridad/index.md).

<!-- vista: peligro -->

> **The brake crushes fingers.** Only a trained mentor runs the press brake, and you stay away from it: the sheet swings up as it bends. Wear safety glasses, and gloves only to carry the sheet. File every edge. Read [Safety](../seguridad/index.md).

<!-- vista: detalle -->

| Aluminum | Does it bend? | Where it comes from |
|---|---|---|
| 5052-H32 | Yes | Shop: [SendCutSend recommends it](https://sendcutsend.com/blog/6061-t6-aluminum-laser-cutting-service/) instead of 6061 |
| 6061-T6 | No: it cracks | Shop: the same one. Forum: [FRC teams](https://www.chiefdelphi.com/t/which-kind-of-aluminum-is-a-good-choice/145519) say the same |

<!-- menu: Radius -->

## The radius is measured on the inside

![Inside radius in 5052 aluminum, to scale: 1.6 mm in 1.6 sheet, 2.3 in 2.3, 3.2 in 3.2, 7.1 in 4.8 and 9.5 in 6.35](img/doradio-en.png)

R is the circle that fits in the inside corner. The thicker the sheet, the bigger the radius.

![The same 1.6 mm sheet in four materials. 5052: 1.6 mm radius. Mild steel: 1.6 mm. Stainless: 2.4 mm. 6061-T6: 5.6 mm, and it can still crack](img/doradmat-en.png)

> Use these radii to place holes and reliefs. Every shop bends with its own: ask for it, and that is the one you type in Onshape.

<!-- vista: detalle -->

| Material and sheet | Smallest R to design with | Where it comes from |
|---|---|---|
| 5052-H32, 1.6 mm | 1.6 mm (1 × t) | Maker: [United Aluminum](https://unitedaluminum.com/?p=859) |
| 5052-H32, 2.3 mm | 2.3 mm (1 × t) | Maker: same table, between two sizes |
| 5052-H32, 3.2 mm | 3.2 mm at a shop, 4.8 mm if you bend it at school | Shop: [SendCutSend](https://sendcutsend.com/bending-calculator/). Maker: [United Aluminum](https://unitedaluminum.com/?p=859) asks for 1.5 × t |
| 5052-H32, 4.8 mm | 7.1 mm (1.5 × t) | Ours, with the 3.2 mm rule |
| 5052-H32, 6.35 mm | 9.5 mm (1.5 × t) | Ours. Maker: [Aircraft Spruce](https://www.aircraftspruce.com/pdf/2026Individual/Cat26041.pdf) gives up to 1.5 × t |
| 3003-H14 aluminum | 1 × t | Maker: [United Aluminum](https://unitedaluminum.com/?p=859) |
| Mild steel | 1 × t | Shop: [Fictiv](https://blog.fictiv.com/specifications/sheet-metal) |
| Stainless | 1.5 × t | Shop: [Fictiv](https://blog.fictiv.com/specifications/sheet-metal). Weak: no maker's table |
| 6061-T6 and T651, if there is no other way | 5.6 mm in 1.6; 8 mm in 2.3; 12.7 mm in 3.2 | Maker: [BIKAR](https://www.bikar.com/fileadmin/Unterlagen_BIKAR/Unterlagen_BIKAR_eng/6061-complete-en.pdf). Weak: bend a test strip first, across the grain |

<!-- menu: Holes -->

## Holes: 4 × t to the bend line

![Flat sheet and bent part side by side. In the flat one, from the edge of the hole to the bend line there are 4 times the thickness or more. Once bent, that line sits in the middle of the curve](img/dolinea-en.png)

Measure on the **flat** part: from the **edge** of the hole, not its center, to the bend line. In 1.6 mm sheet that is 6.4 mm. It works with radii up to 1.5 × t. With a bigger one, leave 2.5 × t + R from the inside face of the other flange.

![Right: hole far from the bend, it stays round. Wrong: hole next to the bend, it turns into an egg](img/dohuevo-en.png)

- **Far:** the hole stays round.
- **Too close:** it stretches toward the bend and the screw no longer sits flat.

### Slots ask for more

![Slot parallel to the bend. From the inside face of the other leg to the edge of the slot: 4 times the thickness plus the radius. It is the same as 4 times the thickness from where the curve starts](img/doranura-en.png)

A long slot parallel to the bend opens up more easily. Here you measure on the **bent** part, from the inside face. With 1.6 mm sheet and an R of 1.6 it is 8 mm.

<!-- vista: detalle -->

| Measure | Minimum | Where it comes from |
|---|---|---|
| Edge of the hole to the bend line, flat | 4 × t | Shop: [Protolabs](https://www.protolabs.com/media/ep0j4h0j/pl_sm_design_essentials_en.pdf) |
| Edge of the hole to the inside face, with a big radius | 2.5 × t + R | University: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm). Shop: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| The 4 × t one in 1.6, 2.3 and 3.2 mm | 6.4, 9.2 and 12.8 mm | Ours |
| Edge of the slot to the inside face, already bent | 4 × t + R | Shop: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/). University: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm), no date |
| The slot in 1.6 mm with an R of 1.6 | 8 mm | Ours |

<!-- menu: Relief -->

## Relief where the bend ends

![Flat part with a cut on each side of the flange. Width: the thickness or more, 1.5 mm at least. Depth from the bend line: thickness plus radius plus 0.5 mm. In 1.6 mm sheet that is 3.7 mm](img/doalivio-en.png)

If the flange does not run from side to side, make a cut on each side of it. Measure the depth from the bend line.

![Right: with relief, the corner comes out clean. Wrong: without relief, the metal tears at both ends of the bend](img/dorasga-en.png)

- **With relief:** the corner comes out clean.
- **Without relief:** the metal tears at the ends of the bend.

<!-- vista: detalle -->

| Relief | Size | Where it comes from |
|---|---|---|
| Width | t or more, 1.5 mm at least | Shop: [Xometry](https://xometry.pro/en-eu/articles/sheet-metal-bending-design-tips/). University: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm) gives the minimum |
| Depth, from the bend line | t + R + 0.5 mm | Shop: [SendCutSend](https://sendcutsend.com/blog/guide-to-designing-bend-reliefs) |
| Depth in 1.6 mm with an R of 1.6 | 3.7 mm | Ours |

<!-- menu: U channel -->

## U channel, hem and Z

![U channel: the base on the inside is 2 times the flange height or more](img/docanal-en.png)

Make the base, on the inside, at least twice the height of the flange.

![Right: with a 2 to 1 base the first flange clears the punch. Wrong: with a flange as tall as the base, it hits the punch](img/dochoca-en.png)

- **Wide base:** the first flange swings up and clears the punch.
- **Narrow base:** the first flange hits the punch before it gets to 90°.

### Hem and Z

![Open hem: inside gap of t or more and return of 4 times t or more, never in 6061. Z: step of 10 mm or more in 1.6 mm sheet](img/dopliega-en.png)

A hem hides a sharp edge. A Z needs a step as long as a flange, so it can rest on the die. Not every shop makes them: ask.

<!-- vista: detalle -->

| Shape | Size | Where it comes from |
|---|---|---|
| U channel, inside base | 2 × the flange height | Shop: [SendCutSend](https://sendcutsend.com/guidelines/bending/) and [Protolabs](https://www.protolabs.com/media/ep0j4h0j/pl_sm_design_essentials_en.pdf) |
| Hem, inside gap | t or more | Shop: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| Hem, return | 4 × t or more | Shop: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| Z, step | The minimum flange: 10 mm in 1.6 mm | Ours, from the flange rule. Weak: check with your shop |

<!-- menu: Accuracy -->

## How exact a bend comes out

![Tolerances: the angle comes out at 90 degrees plus or minus 1. From the edge to the bend, plus or minus 0.4 mm. Across two bends, plus or minus 0.8 mm](img/doexacto-en.png)

- **The angle:** ±1°.
- **From the edge to one bend:** ±0.4 mm.
- **Across two bends:** ±0.8 mm. Each extra bend adds ±0.4 mm.

![Right: both holes on the same face, they come out as the laser cuts them. Wrong: a hole on each side of two bends, they move plus or minus 0.8 mm](img/doagrupa-en.png)

- **Same face:** the holes come out as exact as the cut.
- **With bends in between:** the distance changes from part to part. Use slots, or drill them after bending.

<!-- vista: detalle -->

| Measure | Tolerance | Where it comes from |
|---|---|---|
| Angle | ±1° | Shop: [SendCutSend](https://sendcutsend.com/guidelines/bending/) and [Protolabs](https://protolabs.com/services/sheet-metal-fabrication/design-guidelines) |
| Edge to one bend | ±0.4 mm | Shop: [SendCutSend](https://sendcutsend.com/guidelines/bending/) |
| Across two bends | ±0.8 mm | Shop: [SendCutSend](https://sendcutsend.com/blog/the-ultimate-guide-to-sheet-metal-plastic-bending/) |
| Each extra bend | +0.4 mm | Shop: same guide |

<!-- menu: Grain -->

## Grain and springback

![Right: the bend line crosses the grain of the sheet. Wrong: the line runs along the grain and it cracks](img/dofibra-en.png)

- **Across the grain:** the lines on the sheet go through the bend line.
- **Along the grain:** it cracks more easily.

### The metal springs back a little

![When the sheet is released, the 90 degree bend opens between 1.5 and 2.5 degrees. The drawing exaggerates it](img/doregresa-en.png)

Draw 90°: the shop already corrects it. If you bend it yourself, make a test strip and overbend by as much as it opens.

<!-- vista: detalle -->

| What | Value | Where it comes from |
|---|---|---|
| Grain | Bend across it | Maker, trade magazine: [The Fabricator](https://www.thefabricator.com/article/bending/strategies-for-bending-6061-t6-aluminum) |
| Springback in 5052, with R equal to t | 1.5° to 2.5° | Maker, trade magazine: [The Fabricator](https://www.thefabricator.com/article/bending/bending-basics-the-hows-and-whys-of-springback-and-springforward). Weak: only one source |

<!-- menu: Flat length -->

## How long the flat sheet is

![Example in 1.6 mm 5052: legs of 50 and 30 mm on the outside. Flat it is 50 plus 30 minus 2.44, which is 77.6 mm. The bend line is 48.8 mm from the end of the 50 leg](img/doplana-en.png)

Add the two outside legs and subtract what the corner counts twice. In this example it is 2.44 mm, with a real shop's R of 0.89 mm and K of 0.42.

### In Onshape you don't do the math

![What to type in Onshape. Thickness: #AlSheetg14. Bend radius: your shop's R. K Factor: your shop's, or 0.42 in aluminum; Onshape starts at 0.45. Flange length: #MinFlange or more](img/doonshape-en.png)

1. **Thickness:** type `#AlSheetg14`, the team variable for 1.63 mm (0.0641").
2. **R and K:** your shop's, not the ones in our table: with an R that isn't the real one, the flat comes out the wrong length. Without a K, use 0.42 in aluminum.
3. **Flange:** `#MinFlange` or more. Check that the variable says 10 mm, and measure on the outside.

<!-- vista: detalle -->

| Legs of 50 and 30 mm, 5052 | Subtract | Flat | Bend line, from the 50 end | Where it comes from |
|---|---|---|---|---|
| 1.6 mm | 2.44 mm | 77.6 mm | 48.8 mm | Ours. The part you subtract: [SendCutSend](https://sendcutsend.com/bending-calculator/), shop |
| 2.3 mm | 3.61 mm | 76.4 mm | 48.2 mm | Ours, same table |
| 3.2 mm | 5.49 mm | 74.5 mm | 47.3 mm | Ours, same table |

K says how deep in the sheet the metal neither stretches nor shrinks. The value Onshape starts with is in its [help](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm), from the maker. The 0.42 is from SendCutSend's table, a shop.

<!-- menu: 5052 table -->

## Everything for 5052, by thickness

Sizes in mm, measured as in the drawings above. The sources are in each section.

| Sheet | R | Minimum flange | Hole to line | Relief: width | Relief: depth | Where it comes from |
|---|---|---|---|---|---|---|
| 1.6 | 1.6 | 10 (shop: 8.5) | 6.4 | 1.6 | 3.7 | Maker, shop and ours |
| 2.3 | 2.3 | 12 | 9.2 | 2.3 | 5.1 | Maker, shop and ours |
| 3.2 | 3.2 (school: 4.8) | 14 | 12.8 | 3.2 | 6.9 (school: 8.5) | Maker, shop and ours |
| 4.8 | 7.1 | 22 | 19.2 | 4.8 | 12.4 | Shop and ours |
| 6.35 | 9.5 | 35 | 25.4 | 6.4 | 16.4 | Shop and ours |

> On a hand brake, every flange is 25 mm or more, whatever the thickness. The relief depth uses the R in this table: if your shop uses another R, add it up again.

<!-- menu: Keep going -->

## Sources and keep going

We read the sources on December 31, 2026. They are shop guides, maker tables and forums: we did not read any paid standard. We have not measured these numbers on team parts yet, so the shop that bends your part has the last word.

- [SendCutSend's bending guide](https://sendcutsend.com/guidelines/bending/): minimums and tolerances from a shop.
- [Common mistakes in sheet metal design](https://sendcutsend.com/blog/7-common-mistakes-when-designing-for-sheet-metal-bending/): seven, with the fix.
- [Sheet metal in Onshape](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm): what each field does.
- [Holes and fits](../barrenos/index.md): distance to the edge, rivets and bearings.
- [Laser cutting metal](../laser/index.md): what to check before you send your file.
- [To the shop, from Onshape](../../onshape/taller/index.md): how to export the DXF, the drawing and the sheet.
- [Safety when making parts](../seguridad/index.md): before you touch any machine.
