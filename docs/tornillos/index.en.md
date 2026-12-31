# Screws: sizes, types and thread pitch

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/tornillos/)

Tap the size of your screw to see which drill and which key it takes. Further down: how to read a size and pick the length.

<!-- menu: Quick look -->

## Quick reference

<!-- vista: tornillo -->

![Card for #10-32: 4.83 mm wide with a 0.79 mm pitch. Drill #21 to tap, #9 for a close fit and #7 for a free fit. 5/32 key for a socket cap, 1/8 for a button head and 3/8 for the nut. Don’t mix it up with M5 or #10-24](img/ficha-en.png)

Every screw is drawn at the same scale. The dashed circles are M3 and 1/4-20, to compare. Every size is further down: [drills](#which-drill-to-use) and [keys](#which-key-fits).

<!-- menu: Read a size -->

## What #10-32 × 1" means

![Number 10 is the diameter, 32 is the threads per inch and 1 inch is the length, measured from under the head](img/medir-en.png)

In inch sizes, the second number is how many threads fit in one inch: bigger means finer. The # is a chart number, not a measurement.

### Metric works the other way

![M5 is 5 mm in diameter, 0.8 mm is the distance from one thread to the next and 20 mm is the length](img/metrico-en.png)

Smaller means finer. If the pitch isn’t written, it is the standard one.

<!-- menu: Which to use -->

## The sizes you will run into

![#10-32 on the face of a Kraken, 1/4-20 in a bumper and M3 on a 550 motor](img/usos-en.png)

### #10-32 | Most of the robot

Structure, plates and the face of Kraken and NEO Vortex motors. All of REV’s ION system uses this size.

### 1/4-20 | Heavy loads

Bumpers and joints that carry a lot.

### M3 | Small things

550-size motors, sensors and electronics.

> The fewer sizes the robot uses, the fewer tools and spares you need in the pit. When you can, use #10-32.

<!-- menu: Drills -->

## Which drill to use

There are two kinds of hole.

![Tap: the threads grab. Clearance: the screw slides through](img/barreno-en.png)

- A **tap** hole is smaller, because you cut threads into it.
- A **clearance** hole is bigger, so the screw passes through without grabbing.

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

![A 1/8 key fills the socket. A 3 mm key leaves gaps in the corners](img/llavefloja-en.png)

> Don’t use a 3 mm key in a 1/8" screw. It goes in, but it is loose and will strip the head.

<!-- menu: Don’t mix -->

## They look alike, but they aren’t

![Four threads to scale: #10-24, #10-32, M5 and 1/4-20](img/roscas-en.png)

Ten millimeters of each thread, at the same scale, with its pitch below. You can barely tell #10-32 and M5 apart by eye.

![M5 in a #10-32 thread: it jams, and the other way around it is loose. #10-24 in #10-32: one turn and it jams. M4 in #8-32: it jams. M6 in 1/4-20: it damages the thread](img/confunde-en.png)

- **#10-32 and M5:** the M5 is thicker and jams. The other way around, it goes in loose and pulls out.
- **#10-32 and #10-24:** same diameter, different pitch.
- **#8-32 and M4:** similar diameters, different pitch.
- **1/4-20 and M6:** the M6 is thinner. It starts, then damages the thread.

<!-- vista: detalle -->

| Easy to mix up | What happens |
|---|---|
| #10-32 and M5 | The pitch is almost the same: 0.79 and 0.80 mm. The M5 is thicker, so it jams in a #10-32 hole. The other way around, it goes in loose and pulls out. |
| #10-32 and #10-24 | Same diameter, different pitch. It goes in about a turn and jams. |
| #8-32 and M4 | Similar diameters, different pitch. It jams. |
| 1/4-20 and M6 | M6 is thinner with a different pitch. It starts, then damages the thread. |

![Good: the screw goes in when you turn it with your fingers. Wrong: forcing it with a drill](img/dedos-en.png)

- **Try it with your fingers.** The right screw goes in several turns without a tool. If it doesn’t, take it out and check.
- **Never force it with a drill.**

<!-- menu: Heads -->

## Head types

The red line is the length printed on the bag. On a flat head, it includes the head.

![Socket cap, button, flat and hex heads; length is measured from under the head, except on flat heads](img/cabezas-en.png)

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

- **Right:** it goes past the nylon with two threads to spare.
- **Too short:** the nylon can’t grab it and it comes loose.
- **Too long:** it hits the bottom of a blind hole. It feels tight but holds nothing.

![With a nut: 1/4 plus 11/64 plus 1/16 is almost 1/2 inch. In aluminum it goes in 1.5 times the diameter, in steel one time. In a Kraken, the screw depends on how thick the plate is](img/suma-en.png)

### With a nut

Add the material, the nut and two threads. For two 1/8" plates with REV’s low-profile #10-32 lock nut: 1/4 + 11/64 + 1/16 ≈ 1/2". A regular one is taller, 15/64": use the next length.

### In tapped aluminum

Aim for at least 1.5 times the diameter. For #10-32 that is about 7 mm. In steel, one time is enough.

### In a Kraken

The holes are only 1/4" deep. WCP recommends 1/4" screws for a 1/16" plate, 3/8" for a 1/8" plate and 1/2" for a 1/4" plate.

> Before screwing into any motor or controller, check its manual for the maximum screw depth. One that is too long can damage it inside.

<!-- menu: Keep them tight -->

## So they don’t come loose

![Good: the screw goes past the nylon, a new nut, a drop of blue threadlocker and a marker line](img/aprietasi-en.png)

<!-- vista: si -->

- Use nylon lock nuts whenever you can. The screw must go all the way through the nylon.
- Replace the nut once it spins all the way on by hand.
- In tapped metal holes, use a drop of blue (medium) threadlocker.
- Draw a marker line from the screw to the part. If it moves, you see it right away.

![Wrong: red threadlocker, threadlocker near polycarbonate and overtightening with a drill](img/aprietano-en.png)

<!-- vista: no -->

- Don’t use red threadlocker. It takes heat to remove, and a mentor does that, away from the battery and plastic.
- Don’t put liquid threadlocker near polycarbonate, because it can crack it.
- Don’t overtighten with a drill. Finish by hand.

<!-- menu: Problems -->

## When something goes wrong

> Wear safety glasses whenever you drill, cut or remove a damaged screw.

![Stripped head: Torx or a slot. Stripped thread: a nut. They spin together: hold the nut. It broke: pliers. It loosens: more screws or a lock nut](img/salemal-en.png)

- **The head is stripped:** tap in a slightly larger Torx bit. If that fails, cut a slot and use a flat screwdriver.
- **The thread is stripped:** drill through and use a nut, add a threaded insert, or tap to the next size up. Never drill a motor or a controller: ask a mentor.
- **The nut and screw spin together:** hold one with a wrench and turn the other.
- **It broke off inside:** if some sticks out, turn it with pliers. If not, ask a mentor.
- **It loosens every match:** it needs a lock nut or threadlocker, or the joint is moving and needs more screws.

<!-- menu: Next -->

## Keep going

- [Wiring: routing, securing and repair](../cables/index.md): how to run wires so they don’t snag or come loose.
- [Full drill chart](https://medesign.seas.upenn.edu/index.php/Guides.TapDrillChart): more inch and metric sizes, from the University of Pennsylvania.
- [Hex key chart](https://www.eugenefast.com/home/page/resources/socket-screw-torque-hex-key-chart): which key each screw takes, from Eugene Fastener.
- [Blue threadlocker, Loctite 242](https://datasheets.tdx.henkel.com/LOCTITE-THREADLOCKER-BLUE-242-en_US.pdf): where to use it and why not on plastics, from Henkel.
- [REV ION hardware](https://docs.revrobotics.com/ion-build-system/structure/hardware): available lengths and tips for using them.
- [Mounting a Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60): hole pattern and screw length.
