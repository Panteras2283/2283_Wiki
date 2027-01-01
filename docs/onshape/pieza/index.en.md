# Your first part: a motor plate

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/onshape/pieza/)

You are going to make a plate like the ones on a real robot: it holds a Kraken X60 motor on a 2 x 1 inch tube.

<!-- menu: The plan -->

## What you will make

![The finished plate, bolted to a 2 x 1 tube, with the motor behind it](img/piezaidea-en.png)

### The dimensions

![Front view: 4 by 1 in base, motor center 2 in from the side and 2.375 in up, a 2.5 in circle on top, a 1.25 in hole, six 0.196 in holes on a 2 in circle and four in the base](img/piezaplano-en.png)

This outline is our own exercise. The motor numbers come from FRCDesign.org and from WCP, the company that makes the Kraken.

<!-- vista: detalle -->

| Part | Size |
|---|---|
| Base | 4 in wide (101.6 mm), 1 in tall (25.4 mm) |
| Motor center | 2 in from the side (50.8 mm) and 2.375 in up (60.3 mm) |
| Circle on top | 2.5 in (63.5 mm) |
| Center hole | 1.25 in (31.75 mm) |
| Motor holes | 6 of 0.196 in (5 mm), on a 2 in circle (50.8 mm), every 60° |
| Base holes | 4 of 0.196 in (5 mm), 0.5 in up, and 0.5, 1.5, 2.5 and 3.5 in from the side |
| Thickness | 0.25 in (6.35 mm) |

A 0.196 in hole lets a #10 screw through. See [Screws](../../tornillos/index.md).

### The Kraken skips one hole

![On the left, one hole of the plate lands where the motor has no hole. On the right, with the motor turned, all six match](img/piezakraken-en.png)

The Kraken has eleven holes, one every 30°. Number twelve is missing. If a hole of your plate lands there, turn the motor one place.

<!-- menu: Sketch -->

## Draw the outline

A **Sketch** is a flat drawing. Type each dimension as soon as you draw: that way the shape does not twist later.

![Nine steps: create the document, units, Front plane, rectangle, circle, two tangent lines, trim the extra, center hole, and check every dimension](img/piezaboceto-en.png)

1. **Create a document.** Click **Create**, **Document**, and name it.
2. **Set it to inches.** Open the document menu, **Workspace units**, and choose **Inch**.
3. **Start a sketch.** Press `Shift` + `S` and pick the **Front** plane. Then `N` to see it straight on.
4. **Make the base.** Press `G`. Click the origin, the point in the middle, and then up and to the right. Press `D`, pick each side and type 4 and 1.
5. **Make the motor circle.** Press `C`. It goes above the base. With `D`, type 2.5 on the circle, and place its center 2 in from the left side and 2.375 in from the bottom.
6. **Join the sides.** With `L`, draw a line from each top corner to the upper, outer side of the circle. Press `Esc` after each one. Pick the line and the circle and press `T`: they become tangent, which means they touch without crossing.
7. **Remove the extra.** With `M`, click the bottom part of the circle. Then pick the top line of the base and press `Q`: it becomes a guide and no longer splits the part in two.
8. **Make the center hole.** With `C`, start at the center of the big circle. With `D`, type 1.25.
9. **Check the dimensions.** There are six: 4, 1, 2, 2.375, 2.5 and 1.25. Everything should be black. If something is still blue, it is missing one.

> If you make a mistake, `Ctrl` + `Z` undoes it.

<!-- menu: Colors -->

## The colors talk to you

![Blue: it moves. Black: it is fixed. Red: one rule too many. Filled means closed, empty means open](img/piezacolores-en.png)

- **Blue:** it can still move. It needs a dimension.
- **Black:** it is fixed.
- **Red:** two dimensions contradict each other. Remove one.
- **Gray fill:** the shape is closed. If it does not fill, there is a gap in the outline.

<!-- menu: Thickness -->

## Give it thickness and holes

![Five steps: Extrude 0.25 in, five points on the face, Hole on the four in the base, another Hole for the motor, and repeat it six times](img/piezagrosor-en.png)

1. **Give it thickness.** Press `Shift` + `E`: that is **Extrude**. Pick the gray area, without the center circle. Set **Solid**, **New** and 0.25 in.
2. **Mark where the holes go.** Start another sketch on the face of the plate. In there, `Shift` + `S` places points. Put 4 in the base and only 1 for the motor: 2 in from the side and 3.375 in from the bottom. Dimension all five with `D`.
3. **Make the base holes.** Open **Hole** and pick the 4 points, one by one. Set **Simple**, **Clearance**, **Inch**, **#10** and **Through all**, which goes through the whole plate. The diameter must say 0.196 in. If it does not, try **Close** in **Fastener fit**.
4. **Make the motor hole.** Open another **Hole**, same settings, with only that point. It goes on its own so you can repeat it.
5. **Repeat it 6 times.** Open **Circular pattern**, choose **Feature** and the second **Hole**. For the axis, pick the center hole. Set 6.

> Why **Hole** and not a circle? Because when you assemble, the screws read their size from it.

<!-- menu: Weight -->

## Name, material and weight

![Rename with Shift N, choose 6061 aluminum with Assign material and read the weight, 0.23 lb](img/piezapeso-en.png)

1. **Name it.** Pick the part in the list, press `Shift` + `N` and type “Motor plate”.
2. **Say what it is made of.** Right-click the part, **Assign material**, and look for 6061 aluminum.
3. **Weigh it.** Open **Mass properties**, at the bottom right. It should say about 0.23 lb (106 g).

We calculated that weight from the dimensions of this plate and aluminum at 2.70 g/cm³. If yours is very different, check the thickness and the holes.

> Without a material, Onshape counts the part as if it weighed zero.

<!-- menu: Change it -->

## Change it with one number

A variable is a number with a name. You change it once, and everything that uses it follows.

![Create the variable thickness with 0.25 in, type #thickness in Extrude, and change it to 0.125 in to get a thinner plate](img/piezavar-en.png)

1. **Create it.** Open **Variable**, type the name `thickness` and the value 0.25 in. In the list of steps, move it above **Extrude**.
2. **Use it.** Open the **Extrude** and type `#thickness` instead of 0.25 in.
3. **Change it.** Set the variable to 0.125 in. The plate gets thinner and its holes still work. It now weighs half, and the motor screw gets shorter too: from 0.5 in to 0.375 in. The Kraken’s hole is only 0.25 in deep.

### The team’s variables

![Panteras Variables table: AlSheetg14 0.0641 in, PcSheet6mm 0.2362 in, MinFlange 0.3937 in and StandoffDiameter 0.4375 in](img/piezatabla-en.png)

The team already has a table in its document **Panteras Standards**. It is called **Panteras Variables** and it is a **Variable Studio**, a tab full of variables. That way we all use the same numbers. Here are some of them:

<!-- vista: detalle -->

| Name | Value | What it is |
|---|---|---|
| `#AlSheetg14` | 0.0641 in (1.63 mm) | Thickness of the 14 gauge aluminum sheet |
| `#PcSheet6mm` | 0.2362 in (6 mm) | Thickness of the polycarbonate sheet |
| `#MinFlange` | 0.3937 in (10 mm) | The shortest bend the team uses in sheet metal |
| `#StandoffDiameter` | 0.4375 in (11.1 mm) | Diameter of the standoff |

### Use them in your document

![Create a Variable Studio with the plus button, insert the team’s, tick the box at the bottom and type #AlSheetg14 in Extrude](img/piezaestudio-en.png)

1. **Create the tab.** Click the **+** at the bottom left and choose **Create Variable Studio**.
2. **Bring in the table.** Click **Insert Variable Studio**, then **Other documents**, and find the team’s. That document needs a saved version.
3. **Tick the box at the bottom.** It makes the variables work in your parts and assemblies.
4. **Type the name.** For example, `#AlSheetg14` as the depth of your **Extrude**. Capital letters matter.

<!-- menu: Errors -->

## If something goes wrong

![A gap in the outline, a blue sketch that moves, one dimension too many, a hole that does not cut because of Merge scope, and a 4 mm plate next to a 4 in one](img/piezaerrores-en.png)

- **Extrude has nothing to pick:** there is a gap in the outline. Zoom in on the corners and join the ends.
- **It moves when you drag it:** it is blue. Add the missing dimension.
- **It turned red after a dimension:** that one is extra. Delete it.
- **The hole does not cut:** in **Hole**, add your plate to **Merge scope**, the list of parts it cuts.
- **It came out 25 times too big or too small:** it is the unit. Type `in` or `mm` after the number.

<!-- menu: Practice -->

## Your turn

![A gusset that joins two tubes, the same plate with a question mark, and a spacer made from two circles](img/piezapractica-en.png)

- **A gusset:** a triangle with holes that joins two tubes.
- **The same plate, without looking at the steps:** only with the plan above.
- **A spacer:** one circle inside another, and **Extrude**.

<!-- menu: Next -->

## Keep going

- [Your first assembly](../ensamble/index.md): join your plate with the tube and the motor.
- [To the shop](../taller/index.md): get the file to cut it.
- [Motors](../../electronica/motores/index.md): the ones the team uses.
- [CAD Basics](https://learn.onshape.com/learning-paths/introduction-to-cad): the official course to start from zero. Free, in English.
- [CAD for Robotics](https://learn.onshape.com/learning-paths/cad-for-robotics): the official course for robotics teams. Free, in English.
- [FRCDesign.org Stage 1A](https://www.frcdesign.org/learning-course/): FRC tubes, plates and assemblies. In English.

Checked on December 31, 2026 in Onshape’s help and public pages. We have not tried every click in Onshape: if a button has moved, tell us.

- [FRCDesign.org motor plate](https://www.frcdesign.org/learning-course/stage1/1a/section2-exercise4/): where 1.25, 2, 2.5 and 0.196 in come from. In English.
- [Mounting a Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60): the eleven holes and the screw length, from WCP. In English.
- Onshape help, in English: [sketches](https://cad.onshape.com/help/Content/Sketch/sketch_basics.htm), [colors](https://cad.onshape.com/help/Content/Home/colors.htm), [Extrude](https://cad.onshape.com/help/Content/PartStudio/extrude.htm), [Hole](https://cad.onshape.com/help/Content/PartStudio/hole.htm), [material](https://cad.onshape.com/help/Content/PartStudio/customizing_part_materials.htm), [weight](https://cad.onshape.com/help/Content/View/mass_properties_tool.htm), [Variable](https://cad.onshape.com/help/Content/PartStudio/variable.htm) and [Variable Studio](https://cad.onshape.com/help/Content/VariableStudio/variable_studio.htm).
