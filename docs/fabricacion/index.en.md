# Making parts: sizes that work

[Lee esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/)

Look for the size here before you draw the part. To know why it is that one, open its guide.

<!-- menu: Sizes -->

## Find your size

![Examples to scale. Laser in 3.2 mm aluminum: hole 3.2, edge 6.4, slot 3.2 and #10 screw at 10 mm. Bent 1.6 mm 5052: flange of 10, hole 6.4 from the bend and relief of 1.6 by 3.7. 6 mm MDF or acrylic: hole 6, edge 9 and bridge 6. PLA print: add 0.2 to the hole, M3 is 3.4, #10 is 5.2 and 0.3 to slide](img/fbmedidas-en.png)

These are minimums, in millimeters. Bigger is always easier to make.

### Laser in metal

<!-- vista: fabrica -->

| Sheet | Hole and bridge | Hole edge to part edge | Slot | #10 screw, center to edge |
|---|---|---|---|---|
| 1.6 mm | 1.6 mm | 3.2 mm | 2 mm | 10 mm |
| 2.3 mm | 2.3 mm | 4.6 mm | 2.3 mm | 10 mm |
| 3.2 mm | 3.2 mm | 6.4 mm | 3.2 mm | 10 mm |
| 4.8 mm | 4.8 mm | 9.6 mm | 4.8 mm | 12 mm |
| 6.35 mm | 6.4 mm | 12.7 mm | 6.4 mm | 15 mm |

### Bent 5052

<!-- vista: fabrica -->

| Sheet | Minimum flange | Hole to bend line | Relief width | Relief depth |
|---|---|---|---|---|
| 1.6 mm | 10 mm | 6.4 mm | 1.6 mm | 3.7 mm |
| 2.3 mm | 12 mm | 9.2 mm | 2.3 mm | 5.1 mm |
| 3.2 mm | 14 mm | 12.8 mm | 3.2 mm | 6.9 mm |

### MDF and acrylic

<!-- vista: fabrica -->

| Sheet | Bridge | Hole edge to part edge | Hole |
|---|---|---|---|
| 3 mm | 3 mm | 4.5 mm | 3 mm |
| 6 mm | 6 mm | 9 mm | 6 mm |
| 9 mm | 9 mm | 13.5 mm | 9 mm |
| 12 mm | 12 mm | 18 mm | 12 mm |

### 3D printing

<!-- vista: fabrica -->

| Plastic | Add to the hole | M3 screw | #10 screw | Slides |
|---|---|---|---|---|
| PLA | 0.2 mm | 3.4 mm | 5.2 mm | 0.3 mm |
| PETG | 0.3 mm | 3.5 mm | 5.3 mm | 0.3 mm |

> The **10 mm** flange is a team rule and it is enough for 1.6 mm sheet. In thicker sheet the shop's die decides: [Bent sheet](lamina/index.md).

<!-- menu: Guides -->

## Open the guide for your process

![Six guides: holes, laser in metal, bent sheet, MDF and acrylic, 3D printing and safety](img/fbguias-en.png)

- [Holes](barrenos/index.md): what size, and how far from the edge.
- [Laser in metal](laser/index.md): what can be cut and how to send the file.
- [Bent sheet](lamina/index.md): flanges, radii and reliefs.
- [MDF and acrylic](mdf-acrilico/index.md): slots that fit and what not to cut.
- [3D printing](impresion-3d/index.md): gaps, walls and inserts.
- [Safety](seguridad/index.md): read it before you turn on a machine.

<!-- menu: Tolerance -->

## What a tolerance is

![You ask for 50 mm with ±0.3. The part arrives between 49.7 and 50.3, and all of that counts as well made](img/fbtol-en.png)

No machine gives the exact size. The tolerance says how far off it can be and still work.

### Ask for little precision

Only where something fits: bearings, shafts, tabs. For the rest, leave what the shop normally does.

### Leave room

If two parts can each be off by 0.3 mm, the screw hole has to take both.

<!-- menu: Sources -->

## Where each number comes from

![Three sheets: an ISO standard, a shop and a forum conversation](img/fbfuentes-en.png)

- **Standard:** the industry agreed on it, like ISO or ASME. It works at any shop.
- **Shop or manufacturer:** what whoever cuts or makes the part asks for. Another shop may ask for more.
- **Forum:** what worked for other teams on Chief Delphi. Try it first.

Each table in the guides says which of the three it is. If the shop asks for something else, the shop wins.

<!-- menu: Test your machine -->

## Test your machine first

Every laser and every printer comes out different. Cut a small part and use **your** number.

![Four test pieces: strips to measure the kerf, slots of several widths, a plate with four bearing holes and a printed part with holes and a shaft](img/fbprueba-en.png)

- **Kerf:** push the 10 strips to one side, measure the gap and divide it by 11. [DXF](prueba/kerf.dxf) · [SVG](prueba/kerf.svg)
- **Slots:** put your sheet in each one and keep the one that goes in by hand. 3 mm: [DXF](prueba/ranuras-3mm.dxf) · [SVG](prueba/ranuras-3mm.svg). 6 mm: [DXF](prueba/ranuras-6mm.dxf) · [SVG](prueba/ranuras-6mm.svg)
- **Bearing in plate:** try which one is a press fit. [DXF](prueba/balero-metal.dxf) · [SVG](prueba/balero-metal.svg)
- **Printing:** try the gap with the 10 mm shaft, and the bearing in its part. [Gap](prueba/holgura-impresa.stl) · [1.125" bearing](prueba/balero-impreso.stl) · [608](prueba/balero-608.stl) · [Hex](prueba/hexagonal.stl)

For kerf and slots, turn off the laser compensation; for the printed one, the hole compensation. Otherwise you measure the program and not the machine. The bearing plate is the other way around: have the shop cut it to size, like any part.

### Which size is each hole

Count the dots: one dot is the first size. On the slots, the round hole is on the side of the narrowest one.

| Part | Sizes, in order |
|---|---|
| 3 mm slots | 2.2, 2.4, 2.6, 2.8, 3.0, 3.2 and 3.4 mm |
| 6 mm slots | 5.0, 5.2, 5.4, 5.6, 5.8, 6.0 and 6.2 mm |
| Bearing in plate | 28.45, 28.50, 28.55 and 28.60 mm |
| Printed gap | 10.0, 10.1, 10.2, 10.3, 10.4 and 10.5 mm |
| Printed 1.125" bearing | 28.55, 28.65, 28.75 and 28.85 mm |
| Printed 608 bearing | 22.0, 22.1, 22.2 and 22.3 mm |
| Printed 1/2" hex | 12.8, 12.9, 13.0, 13.1, 13.2 and 13.3 mm |

The 1.125" bearing measures 28.575 mm outside. These are the drawing sizes: without compensation, each slot comes out wider because of the kerf.

<!-- vista: peligro -->

> **Do not leave the cutter alone while it cuts, and do not put PVC in it.** MDF and acrylic catch fire, and PVC gives off chlorine. Read [Safety](seguridad/index.md) before the first part.

<!-- menu: What is missing -->

## What is missing

- Measure the kerf and the gaps on the machines the team uses.
- Confirm with the shop its die, its bend radius and its tolerance.
- Cut and assemble the test pieces: nobody has made them yet.

Sources read on December 31, 2026. The sizes have not been tried on our robot.
