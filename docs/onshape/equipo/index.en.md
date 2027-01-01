# Design the robot as a team

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/onshape/equipo/)

How to split up a robot so ten people can work at once without breaking each other's work.

<!-- menu: Documents -->

## One document per mechanism

![The layout feeds Drivetrain, Intake and Shooter, and all three go into the whole robot with a version](img/equipodocs-en.png)

The **layout** is the drawing in charge. Each mechanism has its own document, and they all come together in the one for the whole robot.

![A small document loads fast, an error stays in its own document, and one document with tabs is enough for a class](img/equipoporque-en.png)

- **It loads faster.** You open only what you need.
- **An error does not spread.** If the intake breaks, the shooter and the robot are still fine.
- **For a class exercise, use one.** With a plate, a tube and a motor there is no need to split.

<!-- menu: Layout -->

## First, the drawing in charge

![Robot from the side with frame, bumpers, wheels, intake and its swing, shooter, height limit, goal and game piece path](img/equipolayout-en.png)

It is a simple sketch of the robot from the side. The robot in the drawing is an example. Mechanisms bring it in with **Derived**: a copy tied to the original.

### Always in it

![The same robot with one part in blue: frame, wheels, game piece path, limits and goal](img/equiposiempre-en.png)

<!-- vista: si -->

- **The frame**, with its length and height.
- **The wheels**, where the prototype put them.
- **The game piece path**, from where it enters to where it leaves.
- **The limits** on height and on how far you can reach out.
- **What is on the field**, like the goal.

### Sometimes in it

![A belt between two pulleys and the outline of a motor](img/equipoaveces-en.png)

- **Gears and belts**, if they decide where a shaft goes.
- **Motors**, if space is very tight.

### Never in it

![Plate outline, gusset and mounting holes](img/equiponunca-en.png)

<!-- vista: no -->

- **The shape of the plates.** It changes many times.
- **Gussets**, the plates that join tubes.
- **Mounting holes.** They go in the mechanism.

<!-- menu: Origin -->

## Everyone starts at the same point

![From above, the origin is at the center of the frame. From the side, it is at floor level](img/equipoorigen-en.png)

The origin goes at the center of the frame and at floor level, the same in every document. That way each mechanism lands in its place by itself.

![Origin Cube as the first feature, the same point in the code, and two people agreeing on the front](img/equipocero-en.png)

- **The first step is the Origin Cube.** Add that cube before anything else in every Part Studio. It comes from [an add-on](../complementos/index.md).
- **The code uses the same point.** It helps with cameras and to see the robot in AdvantageScope.
- **Agree on which way is the front.** Decide it with the programmers before you draw.

<!-- menu: Order -->

## The order of work

![Ten steps: prototype, layout, Part Studio, belts, tubes and plates, shafts, assembly, review, lightening and export](img/equipoorden-en.png)

1. **Make a prototype.** Try it with wood and measure how much to squeeze the game piece.
2. **Draw the layout.** The whole robot, in every position it can take.
3. **Open your mechanism.** First the Origin Cube, then the layout with **Derived**.
4. **Place gears, belts and motors.** They decide where the shafts go.
5. **Make tubes, then plates.** On a plate, holes come first and the outline comes last.
6. **Add shafts and spacers.** Nothing should slide out sideways.
7. **Assemble and check.** Move it from stop to stop and [look for clashes](../ensamble/index.md#check-that-nothing-clashes).
8. **Ask for a review.** Someone else sees what you no longer see. If something changes, go back to the step it belongs to.
9. **Lighten last.** Remove material once nobody is going to move the holes.
10. **Make a version and export.** [Here is how](../taller/index.md).

<!-- menu: Versions -->

## I changed the part and the robot looks the same

![If you only change the part, the robot stays on v2. If you make version v3 and press Update, the robot uses it](img/equipoversion-en.png)

It happens to everyone. The whole robot does not use your live work. It uses a **version**: a saved snapshot of the document.

![Five steps: open Versions and history, create the version, name it, see the blue icon, and press Update all](img/equipoactualiza-en.png)

1. **Open the history.** In the part's document, click the **Versions and history** icon.
2. **Create the version.** Click **Create version**.
3. **Give it a name that says what changed.** For example, “v3 intake plates for laser”. Then click **Create**.
4. **Open the whole robot.** An icon with a blue background says there is something newer.
5. **Update.** Click **Update all**.

### When to make a version

This is our suggestion, not a rule.

![A version before a review, before cutting and before an event](img/equipocuando-en.png)

- **Before a review**, so everyone looks at the same thing.
- **Before sending to cut**, so you know which file was cut.
- **Before an event**, so you keep the robot just as it went.

### If something went wrong

![Restore to main goes back to a point in the history. Version Manager works with several documents](img/equipoatras-en.png)

- **Go back in time.** Right-click a point in the history and choose **Restore to main**. Every change is kept there.
- **Many documents?** The FRCDesignApp has a **Version Manager** that pushes and pulls versions between linked documents. We have not tried it yet.

<!-- menu: Numbers -->

## The team's measurements in one place

![Panteras Variables table with six measurements: 14 gauge sheet, 6 mm polycarbonate, smallest flange, bearing, ThunderHex and standoff](img/equipomedidas-en.png)

The team has a **Variable Studio**, a table of measurements, called “Panteras Variables”. It is in the document “Panteras Standards”. It is private: ask your mentor for access.

<!-- vista: detalle -->

| Name | What it is | Size |
|---|---|---|
| `AlSheetg14` | 14 gauge aluminum sheet | 0.0641 in (1.63 mm) |
| `PcSheet6mm` | 6 mm polycarbonate | 0.2362 in (6 mm) |
| `MinFlange` | Shortest bent flange we make | 0.3937 in (10 mm) |
| `BearingFlangeDiaHex` | Flange of the hex bearing | 1.225 in (31.1 mm) |
| `ThunderHexDia` | Diameter of the ThunderHex shaft | 0.541 in (13.7 mm) |
| `StandoffDiameter` | Diameter of the standoff | 0.4375 in (11.1 mm) |

![Wrong: typing 0.4 in in the box. Right: typing #MinFlange](img/equipousala-en.png)

- **The number by hand:** if the size changes, you have to find it part by part.
- **The name with `#`:** you change the table once. How to use it is in [your first part](../pieza/index.md).

<!-- menu: Names -->

## Names people understand

![27-IN-03 Left plate: year, mechanism, number and what it is](img/equiponombre-en.png)

There is no standard among teams. This is our suggestion: choose one way and stick to it. Here `IN` is intake.

![Right: 27-IN-03, and 27-IN-03-V2 when it changes after being cut](img/equiponombresi-en.png)

<!-- vista: si -->

- **Everyone knows what it is**, in Onshape and in the shop.
- **Did it change after the shop had it?** Its name ends in `-V2`.

![Wrong: Part 14, and changing a part's number from 03 to 07](img/equiponombreno-en.png)

<!-- vista: no -->

- **“Part 14”.** Nobody will find it.
- **Changing its number.** The shop would cut the wrong part.

<!-- menu: Fast -->

## Keep it from getting slow

![Detailed motor swapped for a simple one, a version going into the robot, and Lighten at the end of the list](img/equiporapido-en.png)

- **Use simple parts.** For motors, swerve and electronics, choose the ones that say “Simplified”.
- **Insert versions.** They load faster than a document someone is editing.
- **Lighten at the end of the list.** Removing material takes the longest to calculate.

When should you split a Part Studio? When it passes any of these three limits. They are a guide, not a rule.

![Three gauges: 250 features, 20 parts and 10 seconds](img/equipolimites-en.png)

### 250 | features

They are the rows in the list on the left.

### 20 | parts

Keep together only the ones that depend on each other.

### 10 s | to rebuild

It is how long it takes to update after a change.

<!-- menu: Review -->

## Before you send it to be cut

Do it with someone else. The ticks are saved on your phone. We put this list together from several guides.

![Nine checks: sketch in black, Origin Cube, full travel, bearings, shaft with two supports, key that reaches, stock we have, material assigned and version created](img/equiporevisa-en.png)

<!-- vista: lista -->

- Every sketch is black and every part has a name
- The Origin Cube is the first feature
- The mechanism goes from stop to stop with no red clashes
- Bearings and motors fit, and belts have whole teeth
- Every shaft has two supports and cannot slide out sideways
- The key and your hand reach every screw
- Thicknesses and holes match what we have in the shop
- Every part has a material, so you know what it weighs
- Someone else reviewed it and a version was created

<!-- menu: Robots -->

## Robots to borrow ideas from

They are public: open them, spin them around and see how they are organized. We have not opened every one, so one of them may be slow or gone.

![Robot with a turret, simple robot, another turret, tidy folder and list of robots](img/equiporobots-en.png)

- **[Overture 7421](https://cad.onshape.com/documents/469b63a8fed7124363d4312c/w/debbcc39a192be3ae65783aa/e/32037e5420ffe0cdc8032168), from Monterrey:** turret, spindexer and swerve. They also tell the story of [their season](https://www.chiefdelphi.com/t/overture-7421-build-blog-2026-open-alliance/510279).
- **[Everybot 118](https://cad.onshape.com/documents/8eb616666ed66ecac8570ab1/w/299a8a23a355d4bdc239a30c/e/382867d8144206b37420f260):** the best one to start with. It is simple and needs few tools.
- **[Orbit 1690](https://orbit1690.onshape.com/documents/d09a47dbfc1b125f63a78ac7/w/d71d2275472653904f9b717a/e/03166dd8363262636c9f6b66):** another turret. If the whole robot does not load, open its pieces.
- **[Spectrum 3847](https://cad.onshape.com/documents/363f51f69b0f6094e6657347/w/2da37c11ab641d1d095c37e0/e/8be1326937f1025569256854):** look at the order and the names.
- **[Spectrum's list](https://docs.google.com/spreadsheets/d/1acT6PpdR5l3zVhPqrehgamPsnUbk6yg-2JC5FcwIbb4/edit):** about 90 robots from 2026.

<!-- menu: Next -->

## Keep going

- [FRC add-ons](../complementos/index.md): Origin Cube, tubes, belts and bought parts.
- [To the shop](../taller/index.md): files for cutting, printing and buying.
- [Your first assembly](../ensamble/index.md): if mates are still hard for you.

This is where the information comes from:

- [Documents](https://www.frcdesign.org/best-practices/document-setup/), [layout](https://www.frcdesign.org/best-practices/master-sketch-setup/) and [Part Studio](https://www.frcdesign.org/best-practices/feature-tree-setup/), by FRCDesign: how to split a robot and where the origin goes.
- [Versions and history](https://cad.onshape.com/help/Content/Document/versions_and_history.htm) and [updating references](https://cad.onshape.com/help/Content/Assembly/updating_references.htm): Onshape's help.
- [Onshape best practices](https://www.chiefdelphi.com/t/onshape-best-practices-continued/396148): teams explain why they split their documents.
- [How they name their parts](https://www.chiefdelphi.com/t/part-numbering-in-onshape/506529): several teams, several ways.
- [Talk for FRC at the 2025 championship](https://docs.google.com/presentation/d/1LPm7BOuOTFitkaePxw2YparCaiIsPnH1GTIuyaIrjw8/htmlpresent), by Onshape: this is where 250, 20 and 10 seconds come from.

Checked on December 31, 2026 in Onshape's help and public pages. We have not tried every click in Onshape: if a button has moved, tell us.
