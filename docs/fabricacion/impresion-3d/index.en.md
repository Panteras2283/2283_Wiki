# 3D printing: gaps, holes and strength

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/impresion-3d/)

What you draw isn't what comes out of the printer. Here is how much to add and which way to lay the part so it holds.

The numbers are for filament printers with a 0.4 mm nozzle. They are your first try: print a small test and adjust.

<!-- menu: Gap -->

## How much space to leave between two parts

The gap is **the total**: hole diameter minus shaft diameter. In both drawings the shaft is 10.0 mm and the hole is 10.3 mm.

![A 10.0 mm shaft in a 10.3 mm hole. Centered, 0.15 mm is left on each side. Pushed against one wall, all 0.3 mm come together: that is the total](img/imtotal-en.png)

- **Centered:** half on each side.
- **Against one wall:** there you see the total.

Choose how you want it to fit. These are gaps to **draw**: they already count on the plastic shrinking, so don't add the ones from the holes section. The red space is exaggerated so you can see it.

![Press fit: 0 to 0.1 mm in total. Slides: 0.3 mm in total. Loose: 0.4 mm or more in total. Print in place: 0.5 mm of air at each wall](img/imholgura-en.png)

- **Press fit:** it doesn't move.
- **Slides:** goes in and out by hand.
- **Loose:** it turns freely.
- **Print in place:** here the 0.5 mm go at each wall, not in total. With less, they can fuse.

<!-- vista: detalle -->

| Fit | Gap | Where it comes from |
|---|---|---|
| Press fit | 0 to 0.1 mm in total | University: [UAL London](https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance-yC5). It varies a lot: another printer in the same lab needed more |
| Slides | 0.3 mm in total | University: [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr). Maker: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Loose | 0.4 mm or more in total | University: [UAL London](https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance-yC5) |
| Print in place | 0.5 mm between walls | University: [table at Michigan](https://storytelling.robotics.umich.edu/assets/images/designrulesfor3dprinting.pdf). Weak number: print a test |

<!-- menu: Holes -->

## Holes come out smaller

![In CAD you drew 5.0 mm. Printed, it comes out at 4.75 to 4.9 mm, because the plastic squeezes inward](img/imchico-en.png)

- **In CAD:** a 5.0 mm circle.
- **Printed:** 0.1 to 0.25 mm less.

### How much to add for each plastic

It's the same for a small hole and a big one. Don't scale the whole part.

![For a hole that ends up at 5.0 mm, draw 5.2 in PLA, 5.3 in PETG or nylon and 5.4 in ABS, ASA or TPU](img/imsuma-en.png)

- **PLA:** +0.2 mm.
- **PETG and nylon:** +0.3 mm.
- **ABS, ASA and TPU:** +0.4 mm.

### In CAD or in the slicer, never both

![Right: you add in CAD and the slicer stays at 0. Right: you draw the real size and add in the slicer. Wrong: you add in both and it ends up loose. Exact hole: print it small and run a drill through it](img/imunavez-en.png)

- **Only in CAD:** the tables on this page are made this way.
- **Only in the slicer:** in Bambu Studio the number is per wall, so it's half.
- **In both:** it adds up twice and ends up loose.
- **Exact hole:** print it small and run the drill through.

### So a screw goes through

![Hole to draw in CAD. M3: 3.4 mm in PLA and 3.5 in PETG. M4: 4.4 and 4.5. M5: 5.4 and 5.5. Number 10-32: 5.2 and 5.3](img/imtornillos-en.png)

To scale. Millimeters to draw in CAD.

<!-- vista: detalle -->

| What | PLA | PETG | Where it comes from |
|---|---|---|---|
| Hole for M3 | 3.4 mm | 3.5 mm | Ours: screw + plastic + 0.2, with the rules from [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads), a shop |
| Hole for M4 | 4.4 mm | 4.5 mm | Same sum. Weak number: it comes from one shop only |
| Hole for M5 | 5.4 mm | 5.5 mm | Same sum. Weak number: it comes from one shop only |
| Hole for #10-32 | 5.2 mm | 5.3 mm | Same sum. Weak number: it comes from one shop only |
| How much to add | +0.2 mm | +0.3 mm | Shop: [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads). [Bambu](https://wiki.bambulab.com/en/knowledge-sharing/3d-prints-shrinkage), a maker, uses 0.1 less |
| How much it shrinks | 0.1 to 0.25 mm | no data | University: [study with 12 parts](https://mdpi.com/2076-3417/13/1/41) and [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr) |
| Accuracy of a well tuned printer | ±0.2 mm | no data | Maker: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Accuracy you can promise | ±0.5 mm | ±0.5 mm | Shop: [Hubs](https://hubs.com/knowledge-base/dimensional-accuracy-3d-printed-parts) |

<!-- menu: Inserts and nuts -->

## Metal threads: inserts and nuts

The brass insert goes in hot, into a hole smaller than itself. The melted plastic grips it.

![M3 insert cut in half: 4.0 mm hole, boss 9 mm on the outside, and depth equal to the insert length plus 1 to 1.6 mm](img/iminserto-en.png)

To scale for an M3 insert. **Buy the insert first and read its sheet**: another brand may ask for another hole. Draw that number as it is, without adding anything.

![Right: wide boss, with thick plastic all around. Wrong: thin boss, it splits. Wrong: the hole in the other part is bigger than the insert and the screw pulls it out](img/imcaja-en.png)

- **Wide boss:** it holds.
- **Thin boss:** it splits when the insert goes in.
- **It pulls out:** the hole in the other part must be bigger than the screw and smaller than the insert.

<!-- vista: detalle -->

| Thread | Hole | Boss, outside | Where it comes from |
|---|---|---|---|
| M3 | 4.0 mm | 9 mm | Maker: [CNC Kitchen, at QIDI](https://qidi3d.com/blogs/guides/heat-set-inserts-3d-prints) and [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin) |
| M4 | 5.6 to 5.7 mm | 11 mm | Maker: [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin). Shop: [Xometry](https://community.xometry.com/kb/articles/725-inserts) |
| M5 | 6.4 to 6.5 mm | 12 mm | Maker: [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin). Shop: [Xometry](https://community.xometry.com/kb/articles/725-inserts) |
| #10-32, straight hole | 6.35 mm | 12 mm | Shop: [Xometry](https://community.xometry.com/kb/articles/725-inserts). It changes with the brand |
| Depth, all of them | insert + 1 to 1.6 mm | doesn't apply | Maker: [CNC Kitchen](https://www.cnckitchen.com/blog/tipps-amp-tricks-fr-gewindeeinstze-im-3d-druck-3awey) and [SPIROL](https://uk.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-uk.pdf) |

The boss is our own sum: at least 2 mm of plastic around the insert, which is what [Stratasys](https://www.stratasys.com/siteassets/sdm/content---website-storage/design-guides/dg_sdm_fdm_0725a.pdf) asks for.

### Pocket for a nut

![The pocket is the nut plus 0.2 mm across the flats: 5.7 mm for M3. Its depth is the nut thickness plus 0.4 mm](img/imtuerca-en.png)

- **Width:** measure from flat side to flat side, not from point to point.
- **Depth:** measure your nut. This number comes from one shop only, [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads).

<!-- menu: Which way to lay it -->

## Lay it so the layers don't peel apart

A print is a stack of layers. The weak spot is between one layer and the next.

![If you pull along the layers, you use all the strength. If you pull them apart, count on one third](img/imjala-en.png)

- **Along them:** all the strength.
- **Pulling layers apart:** count on one third. Tests gave 29 to 90 %.

### An L bracket, right and wrong

![Right: the bracket on its side, with the L drawn on the bed; the lines go around the corner. Wrong: standing up, the layer at the corner opens](img/imescuadra-en.png)

- **On its side:** you see the L from above. The lines go around the corner.
- **Standing up:** the load opens a layer right at the corner.

<!-- vista: detalle -->

| What | How much | Where it comes from |
|---|---|---|
| Strength when pulling layers apart | one third, to be safe | Independent test: [CNC Kitchen](https://www.cnckitchen.com/blog/comparing-pla-petg-amp-asa-feat-prusament), 29 to 55 %. Maker: [Bambu PLA](https://cdn.shopify.com/s/files/1/0380/5149/files/Bambu_PLA_Basic_Technical_Data_Sheet.pdf), 90 % |

<!-- menu: Walls -->

## Walls first, infill after

![Right: 4 to 6 wall lines and 20 to 40 % infill. Wrong: few walls and all infill](img/imparedes-en.png)

- **More walls:** the strength is at the outside.
- **More infill:** you spend plastic and time, and it helps less.

### How thick to make the wall

![Wall that carries load: 2 mm or more. The thinnest that prints: 0.9 mm, which is two lines](img/imgrueso-en.png)

- **If it carries load:** 2 mm or more.
- **If it only covers:** 0.9 mm is the minimum.

<!-- vista: detalle -->

| What | How much | Where it comes from |
|---|---|---|
| Wall lines | 4 to 6 | Forum: [pulleys on Chief Delphi](https://www.chiefdelphi.com/t/slicer-settings-for-3d-printed-pulleys/413372), several people |
| Infill | 20 to 40 % | Forum: [parts on Chief Delphi](https://www.chiefdelphi.com/t/designing-and-producing-3d-printed-parts/466812) |
| Wall that carries load | 2 mm or more | University: [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr) |
| Thinnest wall | 0.9 mm | University: [Louisville](https://louisville.edu/amist/amist-print-farm/design-rules-for-fff-3d-printing-cheat-sheet). Maker: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |

<!-- menu: No supports -->

## Draw it so it prints without supports

![Right on the left, wrong on the right. A slope up to 45 degrees from vertical prints; flatter than that, it hangs. A 5 mm bridge comes out clean; a 10 mm one hangs. A sideways hole with a point on top prints; a round one hangs from its roof](img/imforma-en.png)

### 45° | Slope, from vertical

0° is a straight wall. Past 45° it hangs.

### 5 mm | Clean bridge

Up to 10 mm it prints, but it hangs a little.

### Teardrop | Sideways hole

The point goes up, at 90°. The screw rests on the round part.

### The bottom edge

The first layer gets squashed against the bed and grows outward. People call it elephant's foot.

![Wrong: square edge, the first layer is squashed and sticks out. Right: a 0.3 to 0.5 mm chamfer at 45 degrees, and the squashed plastic fits there](img/impie-en.png)

- **Square edge:** it doesn't sit flat and it closes the holes.
- **With a chamfer:** the squashed plastic fits there. Add one at the mouth of holes that touch the bed too.

<!-- vista: detalle -->

| What | How much | Where it comes from |
|---|---|---|
| Slope without support | 45° or less from vertical | Shop: [Hubs](https://www.hubs.com/knowledge-base/how-design-parts-fdm-3d-printing/?host-redirect=3dhubs). Maker: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Clean bridge | 5 mm or less | Shop: [Hubs](https://www.hubs.com/knowledge-base/how-design-parts-fdm-3d-printing/?host-redirect=3dhubs) |
| Bridge that hangs a little | 10 mm or less | University: [Louisville](https://louisville.edu/amist/amist-print-farm/design-rules-for-fff-3d-printing-cheat-sheet) |
| Point of the teardrop | 90° | Ours: that keeps the roof at 45°. FRC: [FRCDesign](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing) uses one too |
| Bottom chamfer | 0.3 to 0.5 mm at 45° | Maker: [QIDI](https://qidi3d.com/blogs/news/fix-3d-print-elephant-foot) |

<!-- menu: Bearings and hex -->

## Bearings and hex shaft: print a test

There is no reliable number here: nobody publishes a tested one. Print a strip with several sizes and keep the one that fits well.

![Three test strips. 1.125 inch bearing: 28.55, 28.65, 28.75 and 28.85 mm. 608 bearing: 22.0, 22.1, 22.2 and 22.3 mm. Half inch hex: 12.8 to 13.3 mm, in steps of 0.1](img/imtiras-en.png)

To scale, in millimeters. Ready to print: [1.125"](../prueba/balero-impreso.stl), [608](../prueba/balero-608.stl) and [hex](../prueba/hexagonal.stl). One dot is the smallest.

![1: print the strip lying the same way as the part. 2: push the bearing with your thumb. 3: use in your part the number that went in firmly](img/imprueba-en.png)

1. **Print it** with the same filament, the same layers and lying the same way as your part.
2. **Push with your thumb.** Keep the one that goes in firmly.
3. **Use that number** in your part and write it down.

### Let metal do the work

![Right: a metal plate covers the rim of the bearing so it can't come out. Right: the hex shaft goes in a metal insert, not in the plastic](img/imsujeta-en.png)

- **Bearing:** the plastic only locates it. A plate holds it in.
- **Shaft that drives something:** use a metal hex insert. In bare plastic, the hex rounds out.

<!-- vista: detalle -->

| Strip | Sizes | Where it comes from |
|---|---|---|
| 28.575 mm bearing | 28.55, 28.65, 28.75, 28.85 mm | Ours. Weak number: it's for testing, not a size |
| 608 bearing, 22 mm | 22.0, 22.1, 22.2, 22.3 mm | Ours. Weak number: it's for testing, not a size |
| 1/2" hex | 12.8 to 13.3 mm | Forum: [pulleys on Chief Delphi](https://www.chiefdelphi.com/t/3dp-pulleys-advice-tips-successes/455441), two people |
| Metal hex insert | on every shaft that drives something | FRC: [FRCDesign](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing). Forum: [gears on Chief Delphi](https://www.chiefdelphi.com/t/onyx-3d-printed-gears-hex-wear/395167) |

<!-- menu: Heat -->

## A car in the sun bends PLA

![A car dashboard in the sun reached 69 degrees. PLA softens at 55, PETG at 69 and ASA at 100](img/imcalor-en.png)

Don't leave PLA parts in the car. If they may spend hours in the sun, use ASA.

<!-- vista: detalle -->

| What | Temperature | Where it comes from |
|---|---|---|
| PLA softens | 55 °C | Maker: [Prusa](https://cdn.shopify.com/s/files/1/1745/6181/files/PRUSA_PLA_TechSheet_ENG.pdf) |
| Dashboard in the sun, one hour | 69 °C | University: [Arizona State](https://news.asu.edu/20180516-discoveries-asu-study-hot-cars-can-hit-deadly-temperatures-within-one-hour), with more than 37 °C outside |
| PETG softens | 69 °C | Maker: [Bambu](https://cdn1.bambulab.com/filament/a5e185aed14e6/filament-guide-en-4.pdf) |
| ASA softens | 100 °C | Maker: [Bambu](https://cdn1.bambulab.com/filament/a5e185aed14e6/filament-guide-en-4.pdf) |

<!-- menu: Which plastic -->

## Which plastic for which part

![Prototype: PLA. Spacer: PETG. Bracket: PETG. Next to a motor: ASA. Pulley: PETG. Gear: carbon fiber nylon with a metal center. Wheel: TPU. Bumper mount: don't print it](img/implastico-en.png)

- **Prototype:** PLA. Easy and cheap, to see if it fits.
- **Spacer:** PLA or PETG.
- **Sensor or cable bracket:** PETG. PLA breaks when it gets hit.
- **Next to a motor:** ASA or carbon fiber nylon.
- **Pulley with a light load:** PETG, 4 walls or more. Not PLA: on a shooter it bursts.
- **Gear:** carbon fiber nylon with a metal hex center. Better, buy it.
- **Roller or wheel skin:** TPU over a hard center.
- **Bumper mount:** don't print it. Make it in steel or aluminum.

<!-- vista: detalle -->

| Part | Where it comes from |
|---|---|
| Prototype, spacer, bracket | Forum: [PLA or PETG, on Chief Delphi](https://www.chiefdelphi.com/t/pla-vs-petg/522335) |
| Next to a motor | Forum: [filaments by team, on Chief Delphi](https://www.chiefdelphi.com/t/3d-printing-what-filaments-does-your-team-use-and-why/504557), and the heat table |
| Pulley | Forum: [pulleys, on Chief Delphi](https://www.chiefdelphi.com/t/slicer-settings-for-3d-printed-pulleys/413372) |
| Gear | Forum: [gears, on Chief Delphi](https://www.chiefdelphi.com/t/onyx-3d-printed-gears-hex-wear/395167) |
| Skin or wheel | Forum: [TPU wheels, on Chief Delphi](https://www.chiefdelphi.com/t/3d-printed-tpu-wheels/426351) |
| Bumper mount | Our own rule, for safety |

<!-- menu: Safety -->

## Before you press print

<!-- vista: peligro -->

> The nozzle and the bed burn: don't touch them while it prints or heats up. Hot plastic gives off fumes and particles you can't see. Print in a ventilated room, away from where people sit. ABS and ASA, only in a closed printer with ventilation.

![Window open and people far away. Don't touch the nozzle or the bed. ABS and ASA in a closed printer. Someone nearby, never alone at night](img/imcuida-en.png)

- **Air:** window open and you far away. Don't lean in to watch the first layer.
- **Heat:** wait until it cools down to take the part out.
- **ABS and ASA:** closed printer, with ventilation.
- **With someone nearby:** don't leave it all night in an empty school.

A paper mask doesn't stop those fumes. The rest is in [Safety in the shop](../seguridad/index.md).

<!-- menu: Next -->

## Sources and keep going

Everything was read on December 31, 2026. None of this has been measured on our own printers yet.

- [Holes](../barrenos/index.md): distance to the edge and fits in metal.
- [Screws](../../tornillos/index.md): sizes, drills and keys.
- [Designing for 3D printing](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing): made for FRC, from FRCDesign.
- [Modeling with printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135): from Prusa, with drawings.
- [3D printers in schools](https://cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf): the NIOSH safety guide, where the red notice comes from.
- [Safe 3D printing at school](https://ehs.osu.edu/sites/default/files/documents/3D-Printer-School-Safety-2020.pdf): from Ohio State University.
