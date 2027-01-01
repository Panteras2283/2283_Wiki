# Onshape add-ons for FRC

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/onshape/complementos/)

On its own, Onshape doesn't know what a Kraken or a 2 x 1 tube is. These add-ons do, and they are free.

<!-- menu: What they are -->

## There are two kinds

![On the left, an app: a panel with parts next to your design. On the right, a FeatureScript: a new button in the toolbar that makes a hex shaft](img/completipos-en.png)

### App | A panel with parts

It opens next to your design and brings parts and tools. You install it once in your account.

### Feature | A new button

It shows up in your Part Studio toolbar, just like **Extrude**. It is called a **custom feature** or FeatureScript.

<!-- menu: Install -->

## Install one: FRCDesignApp

One panel with parts you can buy, features for FRC and a version helper. Volunteers from FRCDesign.org make it, and it is free.

![Six steps: open FRCDesignApp in the App Store, Subscribe and Get for Free, reload the document, open its icon in the right panel, authorize it and, if it stays blank, clear the cookies](img/compleinstala-en.png)

1. **Open its page.** Sign in, then open [FRCDesignApp in the Onshape App Store](https://cad.onshape.com/appstore/apps/Manufacturers%20Models/6004ec5e83c40b107c183347).
2. **Get it.** Click **Subscribe**, then **Get for Free**.
3. **Reload your documents.** The ones already open won't see it until you do.
4. **Look for its icon.** It is in the panel on the right of your document.
5. **Authorize it.** It only asks the first time.
6. **Does it stay blank?** Clear the site's cookies in your browser and authorize it again.

> Try it on the school network first: the filter may block frcdesign.org. It doesn't run in the phone app.

### What is inside

![Five tools: parts, features, versions, automatic screws and where the weight is](img/completrae-en.png)

- **Parts.** The FRCDesignLib library: motors, bearings, gears, swerve and electronics.
- **FeatureScripts.** Buttons for tubes, shafts, belts and lighter plates.
- **Version Manager.** Moves new versions between linked documents.
- **Auto Assembly.** Quickly adds the screws of an assembly.
- **Mass Analysis.** Shows you where the robot's weight is.

You can also see the catalog without an account at [app.frcdesign.org](https://app.frcdesign.org/app/featurescripts).

<!-- menu: Pick -->

## What do you want to make?

Tap what you need. In almost every drawing, blue is what the add-on makes.

![Fourteen things you can make: tube, lighter plate, shaft, spacer, belt, gears, chain, nut strip, several bars, bought part, screws, laser-cut box, part to print and bumpers](img/complequiero-en.png)

<!-- vista: complemento -->

| I want | Use | How | Where it is |
|---|---|---|---|
| A tube with holes | Robot frame | Draw a line or pick an edge. You get the tube, channel or angle with its holes. **Tie holes to end** keeps the holes at the tip if the length changes. | FRCDesignApp, under FeatureScripts |
| To lighten a plate | Quick rib and Robot lighten | Quick rib draws the ribs, which are what stays. Robot lighten removes the rest. Do it last. | FRCDesignApp, under FeatureScripts |
| A shaft | Robot shaft | Pick the shape and the length. A shaft is the bar that spins and drives something. | FRCDesignApp, under FeatureScripts |
| A spacer | Robot spacer | It is the little tube that keeps two parts apart. | FRCDesignApp, under FeatureScripts |
| A belt | Robot belt | Makes GT2, HTD and RT25 belts and places them in your model. With three pulleys or more, also use Robot belt tuner. | FRCDesignApp, under FeatureScripts |
| Gears | Robot gear | Makes spur gears, bevel gears and racks, which are straight gears. | FRCDesignApp, under FeatureScripts |
| A chain | Belt & Chain Gen | Draw the path in a sketch and it builds the chain on top. It is slow: turn it off with **Suppress** while you work. | [Its document](https://cad.onshape.com/documents/53c0b14cad92676c14e04e97/w/1271c254ccb0a79563210195/e/7394c4a86d8d6c35c9a12041). Not in the app |
| A nut strip | Robot nut strip | It is a bar with threads that goes inside the tube, so you can screw a plate on. Pick an edge, a face or the holes. | FRCDesignApp, under FeatureScripts |
| Several bars from one sketch | Multi extrude | Gives each box of the sketch its thickness as its own part, even if they touch. | FRCDesignApp, under FeatureScripts |
| A part you buy | FRCDesignLib | Search by name or part number and insert it in the assembly. | FRCDesignApp, under Parts |
| Screws | Standard content | In the assembly: **Insert parts and assemblies**, **Standard content** tab. Click the auto-size icon, then the hole, then **Insert**. | Built into Onshape. Auto Assembly, in the app, is faster |
| A laser-cut box | Laser Joint | Cuts tabs where two plates cross. Its **allowance** is how tight they fit, not what the laser burns away. | [Its document](https://cad.onshape.com/documents/578830e4e4b0e65410f9c34e/w/d04a088a0a8ab8361a2aa65c/e/dfd5effddfd7f2ecce4b0246) |
| A part to print | Prepare to Print | Bevels the bottom edge and makes the holes drop-shaped. Use it right before you export. | [Its document](https://cad.onshape.com/documents/3d229481157d09791716a020/w/9b3c175afd3c46f55642ca74/e/1c46aa80ade794cd2ae678d1) |
| Bumpers | Onshape Bumper FS | Makes the bumper with its number. Its latest version checks the 2026 rules: wait for the manual on January 9. | [On Chief Delphi](https://www.chiefdelphi.com/t/onshape-bumper-fs/475233) |

<!-- menu: Insert a part -->

## Insert a real motor

![Five steps: open the app in an assembly, search Kraken, pick the light version, Insert, and right-click for favorites](img/compleinserta-en.png)

1. **Open the app in an assembly.** Click its icon in the panel on the right.
2. **Search “Kraken”.** The part number from the store page works too.
3. **Pick the light one.** If there is a **simplified** version, use it. The robot opens faster.
4. **Insert.** It puts the part in the assembly. Some parts have **Insert and Fasten**, which also fixes it in place.
5. **Right-click.** From there you can insert it in one go or save it as a favorite.

> Before you cut, compare the important sizes with the maker's drawing. The library has had errors, now fixed.

<!-- menu: Another button -->

## Add a FeatureScript with its link

For the ones that are not in the app. They are added to your account, so each person adds their own. A free account is enough.

### From its document

![Three steps: open the document signed in, click Custom features at the top and pick](img/compleagrega-en.png)

1. **Open the link.** Sign in to Onshape first.
2. **Custom features.** It is the button at the top.
3. **Pick.** Click each feature you want and close with the X.

### From your Part Studio

![Three steps: last icon of the toolbar, paste the link and pick the feature, which stays in the toolbar](img/compleparte-en.png)

1. **Last icon of the toolbar.** It is called **Add custom features**.
2. **Paste the link.** It goes in the search box.
3. **Pick.** Click the document, then the feature. It stays in your toolbar.

### Update or remove

![Save a version first, right-click and Update linked document, and right-click in the toolbar and Remove](img/compleactualiza-en.png)

- **Create a version first.** You can go back if something breaks.
- **Update.** A blue link icon tells you there is something new. Right-click the feature and choose **Update linked document**.
- **Remove.** Right-click its icon in the toolbar and choose **Remove**. The parts you already made stay.

<!-- menu: List -->

## The ones we checked

![Green, maintained: its author changed it or replied in 2026. Yellow, in use: teams use it, no changes. Gray, old: last word in 2022](img/compleestado-en.png)

| Add-on | What it does | Status | By |
|---|---|---|---|
| [Origin Cube](https://cad.onshape.com/documents/321c197a842fc5f1a29e6621/w/fc3cdd5ca7edcd93e02f13cc/e/c66db2b954da7f29d438195a) | Puts a cube at the origin, so every part joins there | In use, Dec 2026 | FRCDesign.org |
| [Belt & Chain Gen](https://cad.onshape.com/documents/53c0b14cad92676c14e04e97/w/1271c254ccb0a79563210195/e/7394c4a86d8d6c35c9a12041) | Belts and chains over your sketch. Based on Joshua Wang's | Maintained, Jul 2026 | FRCDesign.org |
| [Laser Joint](https://cad.onshape.com/documents/578830e4e4b0e65410f9c34e/w/d04a088a0a8ab8361a2aa65c/e/dfd5effddfd7f2ecce4b0246) | Tabs to build boxes of MDF or acrylic | In use, 2025 | Arul Suresh |
| [Auto Layout](https://cad.onshape.com/documents/576e01dbe4b0cc2e7f46a55d/w/b7cb6876d1121a6c249f59c7/e/887d6e2324589bfd2058c3e1) | Lays flat parts on a sheet, by thickness | Maintained, Sep 2026 | Arul Suresh |
| [Kerf Compensation](https://cad.onshape.com/documents/57df36a88f63301089e8ac78/w/d336a806a8a6f0460f7bd440/e/157268905828b0fc910e365b) | Grows the part by what the laser burns away. Skip it if the shop already does it | Old, Mar 2022 | Arul Suresh |
| [Prepare to Print](https://cad.onshape.com/documents/3d229481157d09791716a020/w/9b3c175afd3c46f55642ca74/e/1c46aa80ade794cd2ae678d1) | Gets the part ready for the 3D printer | Maintained, Feb 2026 | JacobGH |
| [3D Printed Mass](https://cad.onshape.com/documents/95c00401c440b44ad8799ef5/w/1f1ebce01a3b8eb6fa102975/e/7f62400703032fab9a7a3320) | Real weight from material, infill and walls | In use, Dec 2026 | dydx |
| [Onshape Bumper FS](https://www.chiefdelphi.com/t/onshape-bumper-fs/475233) | Bumpers with their number. No version for 2027 | Maintained, Jan 2026 | UnnaturalTwilight |
| [0xWire](https://cad.onshape.com/documents/25f309aba22b9028cf698573/w/7b9a88fa77d9396009c1bf49/e/c85219609fcc82d9d440ac87) | Draws the wires and tells you how long to cut them | In use, Sep 2026 | DDePauw |
| [Extrude Individual, Tube Converter and Fillet All Edges](https://cad.onshape.com/documents/95c00401c440b44ad8799ef5/w/1f1ebce01a3b8eb6fa102975/e/7f62400703032fab9a7a3320) | Separate bars, tubes with holes and rounded corners | In use, Dec 2026 | dydx |
| [Part Lighten](https://cad.onshape.com/documents/028ca8fb10baf53e1f6fce96/w/b1250a450d0ba88f0a8b1811/e/a8b9e45297aac9f5688c871d) | Lightens plates. It is in the **Lightening Gen** folder | In use, Apr 2026 | FRC 2471 |

The last two rows are the ones the FRCDesign course teaches. The app already has similar ones: Multi extrude, Robot frame and Robot lighten.

<!-- menu: Safe -->

## Is it safe?

A FeatureScript is. An app asks for more trust.

![Right: it only touches your Part Studio, it sends nothing to its author and it stays at its version until you update](img/complesi-en.png)

<!-- vista: si -->

- **A FeatureScript only touches the Part Studio where you use it.** It can't see your other documents.
- **It sends nothing to its author.** The worst it can do is slow things down or change that part.
- **It doesn't change by itself.** It stays at its version until you update it.

![Wrong: installing an unknown app, accepting without reading and updating in the middle of the season](img/compleno-en.png)

<!-- vista: no -->

- **Installing any app.** An app does ask for access to your documents. Install the ones on this page, with your mentor.
- **Accepting without reading.** Before you authorize, read what it asks for.
- **Updating in the middle of the season** without creating a version first.

> To take an app's permission away: your account, **My account**, **Applications**, **Revoke**.

<!-- menu: Not yet -->

## Not these, or not yet

![MKCad says Deprecated, Render Studio makes pictures and is not in school accounts, FRCShaper is in beta, and an old video](img/completodavia-en.png)

<!-- vista: no -->

- **MKCad.** The previous library. The app itself labels it “Deprecated”: nobody looks after it.
- **Render Studio.** It makes nice pictures, but it is not in the school plans.
- **FRCShaper.** A browser extension that inserts and joins parts. It is in beta: your mentor decides.
- **Old tutorials.** If they use MKCad, the idea still works, but get the parts from FRCDesignApp.

<!-- menu: Router -->

## Only if you have a CNC router

A router cuts with a spinning bit and needs a program, which you make with CAM. A laser needs none of this: a [DXF](../taller/index.md) is enough.

![PenguinCAM needs your machine's configuration; CAM Studio turns on with your team's code](img/complecam-en.png)

### PenguinCAM | Few buttons

[An app](https://cad.onshape.com/appstore/apps/CAM/6939eaf505d3df4aeac54600) from team 6238 for plates and tubes. Set up your own configuration: without it, it uses the one for their machine.

### CAM Studio | Onshape's own

Free for FRC teams. It asks for a code the lead coach sees on their FIRST page, under **Passwords/Voucher Codes**. Then the owner of the team's Classroom fills in [this form](https://www.onshape.com/en/education/cam-for-first).

> Before you cut: preview the program, and run it once in the air, without touching the material, with an adult next to you.

<!-- menu: Next -->

## Keep going

- [Your first part](../pieza/index.md): the motor plate, step by step.
- [Your first assembly](../ensamble/index.md): put the plate, tube and motor together.
- [To the shop](../taller/index.md): which file each machine asks for.
- [FRCDesignLib](https://frcdesign.org/resources/frcdesignlib/): how to install the app, from FRCDesign.org.
- [FeatureScript list](https://frcdesign.org/resources/featurescripts/): the ones FRCDesign.org recommends.
- [What's new in the app](https://www.chiefdelphi.com/t/major-update-to-the-frcdesignapp-and-support-for-ftc/524090): September 2026, on Chief Delphi.
- [Alex Kempen's new FeatureScripts](https://www.chiefdelphi.com/t/alexs-featurescripts-2026/525430): Robot frame, Robot lighten and more, October 2026.
- [Custom features](https://cad.onshape.com/help/Content/PartStudio/add_custom_features.htm): add, update and what they can touch, from Onshape.
- [App permissions](https://cad.onshape.com/help/Content/Plans/my_account_applications.htm): how to remove them, from Onshape.
- [Standard content](https://cad.onshape.com/help/Content/Assembly/standard_content.htm): Onshape's own screws.
- [PenguinCAM 2.0](https://www.chiefdelphi.com/t/penguincam-2-0-full-release/522388): what it does and doesn't do, on Chief Delphi.

> We checked the list on December 31, 2026, in Onshape's help and public pages. We have not tried every click: if a button has moved, tell us.
