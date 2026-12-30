# Screws: sizes, types and thread pitch

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/tornillos/)

How to read a size, which drill to use and how to pick the right length. The tables are meant to be open while you work in the shop.

<!-- menu: Read a size -->

## What #10-32 × 1" means

![Number 10 is the diameter, 32 is the threads per inch and 1 inch is the length, measured from under the head](img/medida-en.png)

In inch sizes, the second number is how many threads fit in one inch: bigger means finer. The # is a chart number, not a measurement.

### Metric works the other way

**M5 × 0.8 × 20** is 5 mm in diameter, 0.8 mm from one thread to the next, and 20 mm long. Here smaller means finer. If the pitch isn’t written, it is the standard one.

<!-- menu: Which to use -->

## The sizes you will run into

### #10-32 | Most of the robot

Structure, plates and the face of Kraken and NEO Vortex motors. All of REV’s ION system uses this size.

### 1/4-20 | Heavy loads

Bumpers and joints that carry a lot.

### M3 | Small things

550-size motors, sensors and electronics.

> The fewer sizes the robot uses, the fewer tools and spares you need in the pit. When you can, use #10-32.

<!-- menu: Drills -->

## Which drill to use

There are two kinds of hole. A **tap** hole is smaller, because you cut threads into it. A **clearance** hole is bigger, so the screw passes through without grabbing.

| Screw | Tap | Close fit | Free fit | Diameter | Pitch |
|---|---|---|---|---|---|
| #4-40 | #43 (0.089") | #32 (0.116") | #30 (0.129") | 2.84 mm | 0.64 mm |
| #6-32 | #36 (0.107") | #27 (0.144") | #25 (0.150") | 3.51 mm | 0.79 mm |
| #8-32 | #29 (0.136") | #18 (0.170") | #16 (0.177") | 4.17 mm | 0.79 mm |
| #10-32 | #21 (0.159") | #9 (0.196") | #7 (0.201") | 4.83 mm | 0.79 mm |
| 1/4-20 | #7 (0.201") | F (0.257") | H (0.266") | 6.35 mm | 1.27 mm |
| M3 | 2.5 mm | 3.15 mm | 3.3 mm | 3 mm | 0.5 mm |
| M4 | 3.3 mm | 4.2 mm | 4.4 mm | 4 mm | 0.7 mm |
| M5 | 4.2 mm | 5.25 mm | 5.5 mm | 5 mm | 0.8 mm |
| M6 | 5 mm | 6.3 mm | 6.6 mm | 6 mm | 1 mm |

### Which key fits

| Screw | Socket cap | Button head | Nut |
|---|---|---|---|
| #8-32 | 9/64" | 3/32" | 11/32" |
| #10-32 | 5/32" | 1/8" | 3/8" |
| 1/4-20 | 3/16" | 5/32" | 7/16" |
| M3 | 2.5 mm | 2 mm | 5.5 mm |
| M4 | 3 mm | 2.5 mm | 7 mm |
| M5 | 4 mm | 3 mm | 8 mm |
| M6 | 5 mm | 4 mm | 10 mm |

> Don’t use a 3 mm key in a 1/8" screw. It goes in, but it is loose and will strip the head.

<!-- menu: Don’t mix -->

## They look alike, but they aren’t

![Four threads to scale: #10-24, #10-32, M5 and 1/4-20](img/roscas-en.png)

Ten millimeters of each thread, at the same scale. You can barely tell #10-32 and M5 apart by eye.

| Easy to mix up | What happens |
|---|---|
| #10-32 and M5 | The pitch is almost the same: 0.79 and 0.80 mm. The M5 is thicker, so it jams in a #10-32 hole. The other way around, it goes in loose and pulls out. |
| #10-32 and #10-24 | Same diameter, different pitch. It goes in about a turn and jams. |
| #8-32 and M4 | Similar diameters, different pitch. It jams. |
| 1/4-20 and M6 | M6 is thinner with a different pitch. It starts, then damages the thread. |

**Try it with your fingers.** The right screw goes in several turns without a tool. If it doesn’t, take it out and check. Never force it with a drill.

<!-- menu: Heads -->

## Head types

![Socket cap, button, flat and hex heads; length is measured from under the head, except on flat heads](img/cabezas-en.png)

The red line is the length printed on the bag. On a flat head, it includes the head.

### Socket cap

First choice. It takes the biggest key and can be tightened the most.

### Button

Lower, for places where something passes close by. The key is smaller, so it strips more easily.

### Flat

Sits flush, but needs a countersink: 82° for inch and 90° for metric.

### Hex

Tightened with a wrench or socket. Good for 1/4-20 and up.

<!-- menu: Length -->

## Pick the length

![Right: the screw sticks out of the nut a little. Short: it doesn’t reach the nylon. Long: it bottoms out and the head doesn’t clamp](img/largo-en.png)

A screw that is too long for a blind hole feels tight but holds nothing.

### With a nut

Add the material, the nut and two threads. For two 1/8" plates with a #10-32 lock nut: 1/4 + 11/64 + 1/16 ≈ 1/2".

### In tapped aluminum

Aim for at least 1.5 times the diameter. For #10-32 that is about 7 mm. In steel, one time is enough.

### In a Kraken

The holes are only 1/4" deep. WCP recommends 1/4" screws for a 1/16" plate, 3/8" for a 1/8" plate and 1/2" for a 1/4" plate.

> Before screwing into any motor or controller, check its manual for the maximum screw depth. One that is too long can damage it inside.

<!-- menu: Keep them tight -->

## So they don’t come loose

<!-- vista: si -->

- Use nylon lock nuts whenever you can. The screw must go all the way through the nylon.
- Replace the nut once it spins all the way on by hand.
- In tapped metal holes, use a drop of blue (medium) threadlocker.
- Draw a marker line from the screw to the part. If it moves, you see it right away.

<!-- vista: no -->

- Don’t use red threadlocker. It takes heat to remove.
- Don’t put liquid threadlocker near polycarbonate, because it can crack it.
- Don’t overtighten with a drill. Finish by hand.

<!-- menu: Problems -->

## When something goes wrong

| What happened | What to do |
|---|---|
| The head is stripped | Tap in a slightly larger Torx bit. If that fails, cut a slot and use a flat screwdriver. |
| The thread is stripped | Drill through and use a nut, add a threaded insert, or tap to the next size up. |
| The nut and screw spin together | Hold one with a wrench and turn the other. |
| It broke off inside | If some sticks out, turn it with pliers. If not, ask a mentor. |
| It loosens every match | It needs a lock nut or threadlocker, or the joint is moving and needs more screws. |

> Wear safety glasses whenever you drill, cut or remove a damaged screw.

<!-- menu: Next -->

## Keep going

- [Wiring: routing, securing and repair](../cables/index.md): how to run wires so they don’t snag or come loose.
- [Full drill chart](https://medesign.seas.upenn.edu/index.php/Guides.TapDrillChart): more inch and metric sizes, from the University of Pennsylvania.
- [REV ION hardware](https://docs.revrobotics.com/ion-build-system/structure/hardware): available lengths and tips for using them.
- [Mounting a Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60): hole pattern and screw length.
