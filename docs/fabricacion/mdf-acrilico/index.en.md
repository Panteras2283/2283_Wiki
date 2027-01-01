# MDF and acrylic on a laser: slots that fit

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/fabricacion/mdf-acrilico/)

Measure the sheet, measure what your laser burns, then use the [calculator](#slot-and-tab-that-fit). Here **t** is the real thickness of the sheet, measured with a caliper. Everything is in millimeters and is for CO2 lasers.

<!-- menu: Never laser -->

## What never goes in the laser

<!-- vista: peligro -->

> **Never put in the laser** PVC, vinyl, fake leather, polycarbonate (Lexan), ABS, polystyrene foam, fiberglass, carbon fiber or a plastic nobody can name. Some give off poisonous gas and others catch fire. Don't turn the laser on without smoke extraction and never leave it alone while it cuts. The full list and what to do in a fire are in [Safety](../seguridad/index.md).

![Not in the laser: PVC and vinyl, polycarbonate, ABS, foam, fiberglass or carbon fiber, and a plastic with no name](img/mdnunca-en.png)

<!-- vista: no -->

- **PVC and vinyl.** They give off hydrogen chloride, a poisonous acid gas. Fake leather is almost always PVC.
- **Polycarbonate.** It burns and gives off toxic smoke. Cut it with a router, saw or drill.
- **ABS.** It melts, catches fire and gives off hydrogen cyanide, a poisonous gas.
- **Polystyrene and other foam.** One of the top causes of laser fires.
- **Fiberglass or carbon fiber.** The resin that holds them gives off toxic smoke.
- **Plastic with no name.** No label and no safety data sheet, no laser.

![Two clear sheets that look the same. The film on one says PMMA, which is acrylic and can go in. The other says PC, which is polycarbonate and never goes in](img/mdgemelos-en.png)

They look the same. Read the film or the invoice, don't guess.

<!-- menu: Measure the sheet -->

## "3 mm" doesn't measure 3 mm

![A 3 mm sheet can measure 2.8 to 3.2 in MDF, 2.85 to 3.15 in extruded acrylic and 2.3 to 3.7 in cast acrylic](img/mdtres-en.png)

### 2.8 to 3.2 | MDF

Usually close, but not exact.

### 2.85 to 3.15 | Extruded acrylic

The most even one. Buy it if you are going to make slots.

### 2.3 to 3.7 | Cast acrylic

The one that changes most. It engraves white and looks better.

### The other sheets

![Real thickness of 3, 6, 9 and 12 mm sheets, to scale. The light part goes from the minimum to the maximum. 12 mm cast acrylic goes from 10.4 to 13.6](img/mdgrueso-en.png)

To scale. The light part is what can change. Measure your sheet in three places and use that number, not the one on the label.

<!-- vista: detalle -->

| Material | 3 mm | 6 mm | 9 mm | 12 mm | Where it comes from |
|---|---|---|---|---|---|
| MDF | 2.8 to 3.2 | 5.8 to 6.2 | 8.8 to 9.2 | 11.8 to 12.2 | Maker: [Alfa Wood](https://en.alfawood.gr/files/technical/Alfa_Wood_Medium_Density_Fiberboard_en.pdf), which cites EN 324. Imported sheet can vary more |
| Extruded acrylic | 2.85 to 3.15 | 5.7 to 6.3 | No data | 11.4 to 12.6 | Standard: [ISO 7823-2](https://standards.iteh.ai/catalog/standards/iso/1faa389a-6ef7-4b9f-8848-17a8acb3fbee/iso-7823-2-2003), ±5 % |
| Cast acrylic | 2.3 to 3.7 | 5.0 to 7.0 | 7.7 to 10.3 | 10.4 to 13.6 | Standard: ISO 7823-1, in the table from [ACRYLITE](https://www.acrylite.co/technology-center/cast-thickness-tolerance/) |

<!-- menu: Kerf -->

## Kerf: the width the laser burns

![The laser burns a band centered on the line you draw, half on each side. With a 0.2 kerf, a 40 part comes out 39.8 and a 40 opening comes out 40.2](img/mdkerf-en.png)

The band is exaggerated so you can see it. Start with 0.2 mm, then use your own number.

![For a part that comes out 40, draw 40.2. For an opening that comes out 40, draw 39.8](img/mdcompensa-en.png)

- **Outside, add the kerf.** Outlines and tabs.
- **Inside, take it away.** Holes, openings and slots.

### Measure yours

![Draw 10 strips in a frame, cut them, push them to one side and measure the gap. 2.2 divided by 11 cuts is 0.2](img/mdtiras-en.png)

1. **Draw 10 strips side by side.** They go inside a frame. That makes 11 cut lines. It is ready to cut: [DXF](../prueba/kerf.dxf) or [SVG](../prueba/kerf.svg).
2. **Cut.** Use the same sheet, power and speed as your part.
3. **Push them all to one side.** The gap that is left adds up the 11 cuts.
4. **Measure and divide by 11.** If the gap measures 2.2, your kerf is 0.2. Repeat it with the strips turned, because it can change.

<!-- vista: detalle -->

| What | Size | Where it comes from |
|---|---|---|
| Kerf to start with | 0.2 mm | Shop: [Ponoko](https://help.ponoko.com/en/articles/4442594-how-much-material-does-the-laser-burn-away). University: [Stanford](https://bdml.stanford.edu/pmwiki/pmwiki.php/Main/AddingOffsetForKerf) |
| Published kerf in 3 mm | 0.1 to 0.45 mm | University: [Carnegie Mellon](https://courses.ideate.cmu.edu/99-353/s2018a3/wp-content/uploads/2017/09/kerf_and_joins.pdf). Weak number: it changes with every machine |
| 40 part, not compensated | 39.8 mm | Shop: [Ponoko](https://help.ponoko.com/en/articles/4442594-how-much-material-does-the-laser-burn-away), with a 0.2 kerf |
| 40 opening, not compensated | 40.2 mm | The same shop |
| Test with 10 strips | 2.2 ÷ 11 = 0.2 mm | Method: [Ponoko](https://www.ponoko.com/blog/ponoko/figuring-out-kerf-for-precision-parts/). The numbers are our own math |

> Ask the shop: "do you compensate the kerf in MDF and acrylic?". If they say no, you do it in the drawing. If they say yes, draw the finished size.

<!-- menu: Calculator -->

## Slot and tab that fit

Type what you measured. It tells you what to draw.

![Example: 2.8 sheet, 0.2 kerf and a 15 tab that slides. Draw the slot 2.8 wide by 15.0 long and the tab 15.2](img/mdranura-en.png)

<!-- vista: ranura -->

| What | Millimeters | Where it comes from |
|---|---|---|
| Measured thickness | 2.8 | Your caliper |
| Kerf | 0.2 | Your strip test |
| Tab you want | 15 | You choose it |
| Slides | +0.2 | University: [Carnegie Mellon](https://courses.ideate.cmu.edu/16-223/f2022/text/reference/joinery.html). Only one source |
| Snug | 0 | University: [Pennsylvania](https://medesign.seas.upenn.edu/index.php/Guides/LaserCuttingFits) |
| Press, MDF only | −0.1 | University: [Pennsylvania](https://medesign.seas.upenn.edu/index.php/Guides/LaserCuttingFits). It goes from −0.1 to −0.2 |
| Slot width, drawn | 2.8 | Our math: thickness + clearance − kerf |
| Slot length, drawn | 15.0 | Our math: tab + clearance − kerf |
| Tab, drawn | 15.2 | Our math: tab + kerf |

The laser doesn't cut the thickness of the tab, so there is no kerf there. First cut one slot and one tab in a scrap of the same sheet.

![Slides: a small gap on each side. Snug: they touch. Press: the tab is bigger than the slot](img/mdajuste-en.png)

### +0.2 | Slides

It goes in by hand. In acrylic, always use this one.

### 0 | Snug

It goes in when you push with your fingers. For MDF you are going to glue.

### −0.1 to −0.2 | Press

MDF only, because it squeezes a little. Acrylic doesn't squeeze: it breaks.

<!-- menu: Distances -->

## How much to leave between cuts

![In 6 mm sheet: 9 mm from the edge of the hole to the edge of the part, a 6 hole and a 6 mm bridge between two cuts](img/mddist-en.png)

To scale, in 6 mm sheet. Measure from the edge of the hole, not from its center.

<!-- vista: detalle -->

| Sheet | Bridge, 1 × t | Edge of the hole to edge of the part, 1.5 × t | Comfortable hole, 1 × t | Smallest hole, 0.5 × t |
|---|---|---|---|---|
| 3 mm | 3 mm | 4.5 mm | 3 mm | 1.5 mm |
| 6 mm | 6 mm | 9 mm | 6 mm | 3 mm |
| 9 mm | 9 mm | 13.5 mm | 9 mm | 4.5 mm |
| 12 mm | 12 mm | 18 mm | 12 mm | 6 mm |
| Where it comes from | Shop: [Sculpteo](https://info.sculpteo.com/hubfs/Material%20comparisons/Laser%20cutting%20materials%20design%20guidelines.pdf) and [Pololu](https://www.pololu.com/docs/0j24/3) | Shop: [SendCutSend](https://sendcutsend.com/materials/acrylic), for acrylic | Our own choice, safer than the minimum | Shop: [SendCutSend](https://sendcutsend.com/faq/what-are-best-practices-for-minimum-geometry/), general rule |

![Right next to wrong: a thick bridge against a burned one, a hole far from the edge against one that broke the edge, and a hole as wide as the sheet is thick against one that is too small](img/mdreglas-en.png)

### 1 × t | Bridge

What is left between two cuts. Any narrower and it burns or snaps.

### 1.5 × t | Edge

Any closer and the screw breaks the edge.

### 1 × t | Hole

This is the diameter. A smaller one comes out burned and tapered. For the hole your screw needs, see [the drill table](../../tornillos/index.md#which-drill-to-use).

<!-- menu: Acrylic -->

## Acrylic only: keep it from cracking

![Square inside corner: the crack starts there. With a radius of 1.6 mm or more, it doesn't](img/mdesquina-en.png)

- **Wrong:** a square corner is where the crack starts.
- **Right:** a radius of 1.6 mm or more. In slots, at least 0.5.

![6 mm acrylic with an M5 screw in a 6 hole: 9 mm of material to the edge, which is 12 mm from the center](img/mdtornillo-en.png)

To scale, with an M5 screw in 6 mm sheet. There are two rules and the bigger result wins. Tighten only until the part stops rattling.

<!-- vista: detalle -->

| Rule | Size | Where it comes from |
|---|---|---|
| Radius in inside corners | 1.6 mm or more | Shop: [Pololu](https://www.pololu.com/docs/0j24/3) |
| Radius in slots | 0.5 mm or more | Shop: [Ponoko](https://www.ponoko.com/blog/how-to-make/how-to-make-laser-cut-interlocking-acrylic-designs/) |
| Center of the hole to the edge | 1.5 × the hole diameter. With 6 mm that is 9 | Maker: [ACRYLITE](https://www.acrylite.co/resources/fabrication-manuals/drilling-acrylite-acrylic-sheet) |
| Edge of the hole to the edge | 1.5 × t. With 6 mm that is 9 | Shop: [SendCutSend](https://sendcutsend.com/materials/acrylic) |
| M5 example, center to edge | 12 mm | Our math: 9 + 3, the one that asks for more |
| Hole in a small part | Screw + 0.5 to 1 mm | Our math, from the rule below |
| Hole in a big panel | Screw + 5 mm for each meter of panel | Maker: [PLEXIGLAS](https://www.zenit.cz/public/media/Plasty/Zenit_Montaz_Plasty_Plexiglas_EN.pdf), because it grows with heat |
| Anneal, cast | 80 °C, t ÷ 3 hours and at least 2 | Maker: [PLEXIGLAS](https://www.zenit.cz/public/media/Plasty/Zenit_Montaz_Plasty_Plexiglas_Zpracovani_AJ.pdf) |
| Anneal, extruded | 70 °C, t ÷ 3 hours and at least 2 | The same maker |

![Water and mild soap, yes. Alcohol, window cleaner and liquid threadlocker, no: they crack acrylic](img/mdlimpia-en.png)

- **Water and mild soap.** With a cloth that doesn't scratch.
- **No alcohol or acetone.** The laser cut edge fills with cracks.
- **No window cleaner.** It does the same.
- **No liquid threadlocker.** Use a locknut.

Annealing is heating the part in an oven to take the stress out. A mentor does it, before gluing, in a ventilated oven that is not used for food and measuring the temperature. It cools slowly with the oven closed.

<!-- menu: Trapped nut -->

## Join two sheets with a screw and a nut

![T shaped slot for M3: the screw channel is 3 wide and the nut pocket is 5.5 by 2.4](img/mdtrampa-en.png)

To scale, for M3 in 3 mm sheet. The nut can't turn, so you tighten with just one key. Draw these sizes as they are, without taking the kerf away.

<!-- vista: detalle -->

| Screw | Screw channel | Nut pocket | Where it comes from |
|---|---|---|---|
| M3 | 3 mm | 5.5 × 2.4 mm | University: [York](https://uoy.atlassian.net/wiki/x/OYDcAg), in 3 mm acrylic |
| M4 | 4 mm | 7 × 3.2 mm | The same one. Only one source: test on scrap |
| M5 | 5 mm | 8 × 4 mm | The same one |

![Slide the nut sideways into the T, put the two sheets together and drive the screw through the other sheet](img/mdarma-en.png)

1. **Put the nut in.** It goes sideways into the T.
2. **Put the sheets together.** The hole in one lines up with the channel in the other.
3. **Tighten gently.** In acrylic, round the corners of the T: that is where it breaks if you overtighten.

<!-- menu: Cutting -->

## When you cut: power and order

![The thickest each laser cuts: 40 W, acrylic 6 and MDF 3. 60 W, acrylic 6 and MDF 3. 80 to 100 W, acrylic 9.5 and MDF 6. 130 W, acrylic 12 and MDF 6](img/mdpotencia-en.png)

This is a guide to the thickest sheet each CO2 laser cuts. Your machine has the last word: test on scrap.

<!-- vista: detalle -->

| Laser | Acrylic | MDF | Where it comes from |
|---|---|---|---|
| 40 W | 6 mm, slow and with a rough edge | 3 mm | Maker: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) |
| 60 W | 6 mm | 3 mm. 6 only if your test comes out | Makers: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) says no to 6, [Trotec](https://www.troteclaser.com/en/resources/faqs/optimal-laser-power) says yes |
| 80 to 100 W | 9.5 mm | 6 mm | Maker: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) |
| 130 W | 12 mm | 6 mm | Makers: the same ones. The 12 comes from the rule below |
| Clean edge in acrylic | 10 W for each mm | Doesn't apply | Maker: [Trotec](https://www.troteclaser.com/en/resources/faqs/optimal-laser-power) |
| 9 and 12 MDF | Doesn't apply | Ask the shop | Maker: [Trotec](https://troteclaser.com/en/laserable-materials/laser-cutting-mdf) says up to 15 mm. Weak number |
| 18 MDF | Doesn't apply | Router | We found nobody who cuts it with a laser |

![First engrave, then cut the holes and slots, and the outline last](img/mdorden-en.png)

1. **Engrave.** Text and logos, while the sheet is still whole.
2. **Cut what is inside.** Holes and slots.
3. **Cut the outline last.** If it goes first, the part moves and the holes come out crooked.

<!-- menu: MDF -->

## MDF only: for quick tests

![MDF: good for prototypes, it swells with water and its dust has to be vacuumed](img/mdsolo-en.png)

### Prototypes

Test shape, holes and reach before you spend aluminum. It also works for templates.

### Keep it dry

It soaks up water, swells and loses strength.

### Smoke and dust

Its glue gives off harmful smoke: some schools don't allow cutting it. Ask first. When you sand, use a vacuum and the mask that [Safety](../seguridad/index.md) names.

### Cuts that let it bend

![3 mm MDF with rows of staggered cuts. Bent to 90 degrees, the inside radius is 44 mm or more](img/mdbisagra-en.png)

Rows of short cuts, each one shifted by half a line. It is a prototype detail, not a robot one.

| What | Size | Where it comes from |
|---|---|---|
| Inside radius, 3 mm MDF at 90° | 44 mm or more | One calculation from [defproc](https://www.defproc.co.uk/analysis/lattice-hinge-design-minimum-bend-radius/), with no test. It is the weakest number on this page |

<!-- menu: Which one -->

## Which material for what

We found no FRC rule that bans acrylic. This is advice from guides and teams: [Game Manual 0](https://game-manual-0.readthedocs.io/en/stable/docs/materials-guide.html) and [The Blue Alliance](https://blog.thebluealliance.com/2018/12/27/crash-course-frc-materials-suppliers/).

![MDF for the prototype, acrylic for display and polycarbonate on the robot, cut with a router](img/mdmaterial-en.png)

### MDF for the prototype

Cheap and fast. On the robot it breaks at the worst moment.

### Acrylic for display

Signs, display cases and boxes nobody hits. One hit and it breaks into sharp pieces.

### Polycarbonate on the robot

It bends and doesn't break. With a router, saw or drill, never a laser. Ours is 6 mm, from our Onshape variables.

<!-- menu: Next -->

## Keep going

Sources read on December 31, 2026. We have not tested these sizes on a laser of ours yet.

- [Safety when making parts](../seguridad/index.md): what doesn't go in the laser and what to do in a fire.
- [Laser cut metal](../laser/index.md): tolerances and distances for aluminum and steel.
- [Holes and fits](../barrenos/index.md): screws, rivets and bearings.
- [Approved and banned materials](https://fablab.cs.washington.edu/wp-content/uploads/2023/02/Laser-Cutter-Approved-Materials-2022.12.29.pdf): the list from the University of Washington.
- [Polycarbonate, from REV](https://docs.revrobotics.com/ion-build/structure/polycarbonate-sheet): how to cut it and why not with a laser.
- [Cleaning acrylic, from PLEXIGLAS](https://www.trinseo.com/solutions/acrylic-extruded-sheets/fabrication-guidelines-faqs): water, soap and no solvents.
- [Loctite 243](https://datasheets.tdx.henkel.com/LOCTITE-243-SG-en_GL.pdf): why liquid threadlocker cracks plastic.
