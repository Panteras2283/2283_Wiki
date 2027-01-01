# From Onshape to the shop

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/onshape/taller/)

Your part is in Onshape. Now it has to get out, and each machine asks for a different file.

<!-- menu: Which file -->

## Which file each machine asks for

![From your design come: DXF for a laser or router, STL or 3MF for a 3D printer, STEP and a drawing in PDF for a machine shop, CSV for shopping and glb for programmers](img/tallerarchivos-en.png)

<!-- vista: detalle -->

| For | File | What it holds |
|---|---|---|
| Laser or router | DXF | The lines of one flat face |
| 3D printer | STL or 3MF | The whole part. 3MF also carries color and material |
| Machine shop | STEP and a drawing in PDF | The whole part and its sizes |
| Shopping | CSV | The parts list, which opens in a spreadsheet |
| Programmers | glb | The robot in 3D for AdvantageScope |

<!-- menu: Laser -->

## DXF for the laser

It is a drawing made only of lines. The laser follows them exactly.

![Six steps: click the flat face, right-click and Export as DXF/DWG, format DXF version Release 14, two boxes, say the units and count the holes](img/tallerlaser-en.png)

1. **Click the flat face.** The face, not the whole part and not an edge.
2. **Right-click.** Choose **Export as DXF/DWG**.
3. **Format and units.** Format **DXF**, Version **Release 14**, and the units you want in the file.
4. **Check two boxes.** Turn off **splines as polylines**, which breaks curves into tiny lines. Turn on **Set z-height to zero and normals to positive**, which leaves it flat.
5. **Say the units.** Write them to the shop: if they read millimeters instead of inches, the part comes out 25.4 times smaller.
6. **Open it and check.** Count the holes and measure something you know, like the 4 in (101.6 mm) base.

> Never put PVC or vinyl in the laser: it gives off a poisonous gas. Polycarbonate does not go in either, because it burns: cut it with the router. This is what the makers say: [Epilog](https://www.epiloglaser.com/how-it-works/faq/laser-machine-unsafe-materials) and [REV](https://docs.revrobotics.com/ion-build/structure/polycarbonate-sheet).

### Count the holes, always

![Right: the DXF has all 11 holes and the base measures 4 inches. Wrong: one hole is missing](img/tallerdxf-en.png)

There are FRC teams that cut their plates this way. But Onshape's help says a face exports only its outer outline, and no source we read explains what happens to the holes. Counting them takes ten seconds.

<!-- menu: Bent -->

## Bent sheet metal

The machine cuts the sheet flat, and then it gets bent. Onshape works out the flat shape for you.

![Four steps: make a Sheet metal model, ask the shop for the radius and K factor, see the part flat and export it with its bend line](img/tallerlamina-en.png)

1. **Make it sheet metal.** Use **Sheet metal model** in one of its three ways: **Convert** changes a solid, **Extrude** starts from lines and **Thicken** starts from faces.
2. **Ask the shop.** The radius is how round the bend is. The **K Factor** says how much the sheet stretches. Both depend on their machine.
3. **Open it flat.** The **flat view** shows the part before it is bent.
4. **Export the flat one.** Right-click it, export it as **DXF** and leave the bend lines on.

### 10 mm | The shortest flange

![The bent flange measures at least 10 mm, or 0.394 inches. The team's variable is #MinFlange](img/tallerflange-en.png)

The flange is the part that stands up after the bend. Team rule: none is shorter than 10 mm (0.394 in). In our variables it is called **#MinFlange**.

<!-- menu: 3D -->

## 3D printing

![Four steps: right-click and Export, STL in Fine and millimeters, prepare the part and lay it down so the layers hold](img/tallerimprime-en.png)

1. **Right-click the part.** Choose **Export**.
2. **STL or 3MF.** For STL use **Fine** and millimeters.
3. **Prepare it, if you want.** [Prepare to Print](../complementos/index.md) bevels the bottom edge and makes the holes drop-shaped.
4. **Lay it down.** A printed part splits between layers. Place it on the bed so the force doesn't pull them apart.

<!-- menu: Drawing -->

## A drawing people understand

A drawing is the sheet that whoever makes the part reads. If there is nobody to ask, it has to say everything.

![Five steps: Create drawing, views, sizes, details and PDF](img/tallerplano-en.png)

1. **Create the drawing.** Right-click the part and choose **Create drawing of…**
2. **Add the views.** **Suggested views** places front, side and top.
3. **Add the sizes.** Length, height, and the size and place of each hole.
4. **Write the details.** Material, thickness, quantity and your name.
5. **Export as PDF.** It opens on any phone.

### 1:1 | Try it on paper

![The plate printed on paper at real size with the motor on top: the six holes line up](img/tallerpapel-en.png)

Print the face at 100%, without “fit to page”. Measure the base with a ruler and put the real motor on top. If the holes don't line up, you only spent a sheet of paper.

<!-- menu: Shopping -->

## Parts list

Onshape counts the parts for you. The list is called the **BOM**, from “bill of materials”.

![Four steps: open the BOM, expand the subassemblies, choose Flattened and export to CSV](img/tallercompras-en.png)

1. **Open the BOM.** It is a panel in your assembly.
2. **Expand the subassemblies.** If they are closed, their parts don't go in the file.
3. **Pick how to see it.** **Structured** splits it by mechanism. **Flattened** puts everything together and works for shopping.
4. **Export to CSV.** It is in the list's menu. It opens in Google Sheets or Excel.

> A screw that isn't in the assembly isn't in the list either, and nobody buys it.

<!-- menu: Programming -->

## The robot in AdvantageScope

AdvantageScope is the program that shows what the robot did. With your model, it shows your robot and not a generic one.

![Six steps: export STEP, open CAD Assistant, save as glb, open the assets folder, add model.glb and config.json, and split what moves](img/tallermodelo-en.png)

1. **Export the robot as STEP.** Right-click the main assembly and choose **Export**. Turn the screws off first with **Suppress**, so it weighs less.
2. **Open it in CAD Assistant.** It is a free program from Open CASCADE.
3. **Save it as glb.** Under the gear icon, turn on **Merge faces within the same part**. A **.gltf** file doesn't work.
4. **Make its folder.** In AdvantageScope, **App** menu (**AdvantageScope** on a Mac), **Show Assets Folder**. Create **Robot_Name** there, with your robot's name instead of Name.
5. **Add two files.** The model, called **model.glb**, and **config.json**, which says how to turn it and where to put it.
6. **Split what moves.** Turret and intake go apart, in **model_0.glb** and **model_1.glb**, and stay out of the main model.

In **config.json**, fix the turning first (**rotations**), then the place (**position**, in meters). The [official guide](https://docs.advantagescope.org/more-features/custom-assets/) has an example.

<!-- menu: Before -->

## Before you send it

![Seven checks: version created, sketch in black, thickness, units, holes, quantity and another person](img/tallerantes-en.png)

<!-- vista: lista -->

- Version created, with a name people understand
- Sketch in black: no loose blue lines
- Material and thickness written down
- Units written down
- Holes counted in the file, not in Onshape
- Quantity written down
- Someone else checked it

<!-- menu: Next -->

## Keep going

- [Your first part](../pieza/index.md): where this plate came from.
- [Design as a team](../equipo/index.md): versions, variables and reviews.
- [Add-ons](../complementos/index.md): buttons for tubes, belts and laser-cut boxes.
- [Screws](../../tornillos/index.md): which drill and which key each one takes.
- [Exporting files](https://cad.onshape.com/help/Content/File/exporting_files.htm): every format, from Onshape.
- [How to export a DXF](https://sendcutsend.com/blog/how-to-export-a-dxf-from-onshape/): with pictures, from SendCutSend, updated in March 2025.
- [Sheet metal](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm) and [its flat view](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_table.htm): from Onshape.
- [STL or 3MF](https://www.onshape.com/en/resource-center/tech-tips/stl-vs-3mf-files-additive-manufacturing): which one to choose, from Onshape, January 2025.
- [Creating a drawing](https://cad.onshape.com/help/Content/Drawing/creating_a_drawing.htm): from Onshape.
- [Parts list](https://cad.onshape.com/help/Content/Assembly/working_with_the_bom_table.htm): from Onshape.
- [Converting the robot to glb](https://docs.advantagescope.org/more-features/custom-assets/gltf-convert/): from AdvantageScope.

> We checked this on December 31, 2026, in Onshape's help and public pages. We have not tried every click: if a button has moved, tell us.
