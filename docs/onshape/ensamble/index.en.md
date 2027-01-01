# Your first assembly

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/onshape/ensamble/)

Here you join the plate you made in [your first part](../pieza/index.md) to a tube and a motor, and learn to make something move.

<!-- menu: The idea -->

## Parts are joined with mates

![On the left, tube, plate and motor apart. On the right, the three together with their screws](img/ensambleidea-en.png)

An **Assembly** is the tab where you put parts together. A **mate** is the joint between two parts: it says what stays still and what can move.

<!-- menu: Steps -->

## Plate, tube and motor

![Nine steps: create the assembly, insert the tube at the origin, insert plate and motor, fix the tube, join the plate, join the motor, add one screw, copy it, and drag to test](img/ensamblepasos-en.png)

1. **Create the assembly.** At the bottom left, press **+** and choose **Create Assembly**.
2. **Bring in the tube first.** Press `I` or click **Insert**. Find it in **Other documents** and click the green check without clicking the canvas. It lands exactly on the origin, the zero point.
3. **Bring in the plate and the motor.** Your plate is under **Current document**. The motor comes from another document or from the [FRCDesignApp](../complementos/index.md). A part from another document needs a version, which is a saved snapshot. If it has none, Onshape offers to create it.
4. **Fix only one part.** Right-click the tube and choose **Fix**. Everything else gets joined to it.
5. **Join the plate to the tube.** Press `M` for a **Fastened mate**. Click the edge of a hole on the back of the plate, the face that touches the tube. Then click the hole on the outside of the tube. If it comes out backwards, press `A`.
6. **Join the motor to the plate.** `M` again. Click the center circle of the motor, where it touches the plate, and then the edge of the big hole in the plate. If the small holes do not line up, turn the motor 30° with **Offset**.
7. **Add one screw.** In **Insert**, open **Standard content**. Choose the screw, click the **Auto-size** icon, then click the hole. That sets how thick it is. You choose the length.
8. **Copy the screw.** Open **Replicate**, choose **Match individual edges** and click only the other three holes of the base. The first screw must have its mate and must not be in a group. Do the motor screws the same way, on their own: #10-32, 0.5 in long.
9. **Pull on the parts.** Drag them with the mouse. If nothing comes apart, you did it right.

Which screw goes there? Look it up in [Screws](../../tornillos/index.md). The 0.5 in for the motor is [WCP’s number](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60) for a 0.25 in plate.

<!-- menu: Mates -->

## Which mate to choose

Ask yourself how the part moves in real life. One mate for each pair of parts is almost always enough.

![Eight joints: fixed, turning, sliding, sliding and turning, moving on a face, ball, gears, and rack and pinion](img/ensamblemates-en.png)

### Fastened | nothing moves

Joins two parts that are bolted together, like the plate on the tube. You will use this one the most.

### Revolute | it turns

Goes around an axis, like an arm or a wheel.

### Slider | it slides

Goes back and forth in a straight line, like an elevator.

### Cylindrical | it slides and turns

Both at once, like a spacer on a shaft.

### Planar | it moves on a face

Slides and turns without lifting off, like a box on a plate.

### Ball | it turns every way

It is a ball joint, like a rod end.

### Gear | one turn moves another

This one is a **relation**: it joins two Revolutes with a number. If one has twice the teeth, it makes half the turns.

### Rack and pinion | a turn moves something straight

Also a relation: it joins a Revolute and a Slider, like a gear on a rack.

<!-- menu: Limits -->

## Give moving parts an end stop

![A turret that turns between two stops and an elevator that goes up and down between two stops](img/ensambletopes-en.png)

- **On a turn:** the turret cannot spin forever because the wires get tangled. Turn on **Limits** in the Revolute and type the two angles.
- **On a straight line:** the elevator stops at the top and at the bottom. In the Slider, limits are distances.

Use the stops the real robot will have, not the ones that look good.

<!-- menu: The point -->

## The three axes that show up

![The plate with three-axis markers on holes, corners and edges, and one large marker with its X, Y and Z axes](img/ensamblepunto-en.png)

When you make a mate, small three-axis markers show up on holes, edges and faces. Each one is a **mate connector**. Onshape brings the point of one part to the point of the other and lines up their axes.

No marker where you need one? Make it with `Ctrl+M`.

![With the A key the motor moves to the right side. After reorienting the other axis, the plate lying down stands straight](img/ensamblevoltea-en.png)

- **It is on the other side:** press `A`, **Flip primary axis**.
- **It is turned:** use **Reorient secondary axis** until it is straight.

<!-- menu: Groups -->

## Join what does not move

The fewer mates you have, the less can break. Group each moving section as a single block.

![Right: tube, plate and motor in one group, and the group joined to the origin cube](img/ensamblesi-en.png)

<!-- vista: si -->

- **One group per block.** Select the parts that never move between them and use **Group**.
- **The group, joined to the Origin Cube.** It is a 2 in (51 mm) cube that marks the origin, and nobody deletes it. We tell you where it comes from in [add-ons](../complementos/index.md).

![Wrong: a mate on every screw, and a mate to a plate that someone deleted](img/ensambleno-en.png)

<!-- vista: no -->

- **A mate on every hole.** One already joins the plate. The rest only get in the way.
- **Everything hanging from the part next to it.** If someone changes or deletes that part, the mate breaks.

<!-- menu: Clashes -->

## Check that nothing clashes

![Five steps: open interference detection, select parts, see the overlap in red, move the mechanism, and cut the view](img/ensamblechoque-en.png)

1. **Open the tool.** At the bottom right, click **Show analysis tools**, then **Interference detection**.
2. **Select the parts.** Screws only count if you turn on **Include standard content**.
3. **Look for red.** It is material from two parts in the same place. In the shop it will not fit.
4. **Move the mechanism.** Take it from stop to stop and check again at each end.
5. **Look inside.** `Shift+X` makes a **Section view**, a cut through the parts. There you can see if the nut fits.

<!-- menu: It broke -->

## If something breaks

![A mate in red, floating parts, one part dragging everything, and an old version](img/ensambleroto-en.png)

- **A mate in red:** its part changed or is gone. Edit the mate and pick the face again. Start with the red ones in the smallest assemblies.
- **Everything floats:** one part is missing its **Fix**, or a mate is missing.
- **One part drags the whole robot:** nothing is fixed. Give the frame a **Fix**.
- **The part looks the same as before:** the assembly uses an old version. [This is how to update it](../equipo/index.md#i-changed-the-part-and-the-robot-looks-the-same).

<!-- menu: Next -->

## Keep going

- [Design the robot as a team](../equipo/index.md): how to split up a whole robot.
- [FRC add-ons](../complementos/index.md): tubes, motors and belts already made.
- [To the shop](../taller/index.md): files for cutting and printing.

This is where the information comes from:

- [Insert parts](https://cad.onshape.com/help/Content/Assembly/insert_parts_and_assemblies.htm): the three places a part can come from.
- [Mates](https://cad.onshape.com/help/Content/Assembly/mates.htm): every type, their limits, and Group.
- [Mate connector](https://cad.onshape.com/help/Content/Assembly/assembly_mate_connector.htm): how to make one and flip it.
- [Relations](https://cad.onshape.com/help/Content/relations.htm): gears, rack and the others.
- [Standard content](https://cad.onshape.com/help/Content/Assembly/standard_content.htm) and [Replicate](https://cad.onshape.com/help/Content/Assembly/replicate.htm): add one screw and copy it.
- [Interference detection](https://cad.onshape.com/help/Content/View/interference_detection.htm): what counts and what does not.
- [Assembly best practices](https://www.frcdesign.org/best-practices/assembly-setup/), by FRCDesign: groups and the Origin Cube.

Checked on December 31, 2026 in Onshape's help and public pages. We have not tried every click in Onshape: if a button has moved, tell us.
