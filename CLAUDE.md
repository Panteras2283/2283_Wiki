# Panteras 2283 · Team wiki

**English** · [Español](CLAUDE.es.md)

FRC team wiki, in Spanish and English. MkDocs with its own design. Every merge to `main` publishes to <https://panteras2283.github.io/2283_Wiki/> right away. High-school students read it in the shop, mostly on their phones.

**Before exploring, read [`MAP.md`](MAP.md)**: every article, its sections, their links and which file changes what.

## Rules

1. **Branch and draft pull request.** Never push to `main`: it is live in minutes. Someone else reviews it.
2. **Both languages, same commit.** `index.md` is Spanish and `index.en.md` is English, with the same sections, tables and code. Commits and pull requests are in English.
3. **Do not rename or move pages, or change a `##` title** without looking for links to it. Articles link to each other with `#anchors` made from the title, and to their other language with the full web address.
4. **Do not make up numbers.** Every ID, value or command comes from the team's code, a measurement or official documentation. Link the source, and add the date if it can change.
5. **Say what was tested on a robot and what was not.**
6. **Do not say something is on `main` while it is still in a pull request.**
7. **Public repository.** No passwords, keys, tokens or student data, not even in screenshots.
8. **Red notice** (`<!-- vista: peligro -->`) for anything that moves the robot or deletes work.

## How to write

- Short sentences, spoken to the reader. Say what to do first and why after.
- One idea per `###`. They become columns, so keep each one to a few lines.
- 2026 (roboRIO) and 2027 (Systemcore) are different. Say which one. Links to WPILib 2026 use `/en/2026/`; `/en/stable/` and `/en/latest/` already show 2027.
- Special formats are in [how to contribute](docs/contribuir.en.md).

## Ask → Do

| Ask | Do |
|---|---|
| New article | Folder in `docs/` with both languages → `nav` and `nav_translations` in `mkdocs.yml` → list in `docs/index.md` and `docs/index.en.md` → `README.md` → one entry in `portada.js` for its card, named like its folder (320 × 164, always on black) |
| New page inside a section, like Electronics | `docs/electronica/<page>/`, both languages → under its section in `nav` → link it from the section’s own page and from its drawing `mapa` in `figuras.js` → `README.md` |
| Brownout calculator numbers | They are read from the table in `docs/electronica/brownout`: three batteries, two cables, and the rest is added up. Keep that order. The bars in `caminoohm` in `brownout.js` repeat them |
| Whole robot map | The two tables in `docs/electronica/robot` answer each part you tap, in the order of `ORDEN` in `robot.js`. IDs come from the code |
| Screw card, quick reference | The card reads its numbers from the three tables in `docs/tornillos`, in that order: drills, keys and easy to mix up. Never type one in `tornillos.js`. After changing a table, export `img/ficha-es.png` and `img/ficha-en.png` again: GitHub shows those |
| Making parts: sizes | The chooser on `docs/fabricacion` draws the four tables marked `<!-- vista: fabrica -->`, in the order of `PLANT` in `fabrica.js`; never type a number there. The same size also lives in its own guide with its source: change both. Each number says if it is a standard, a shop or a forum. The 10 mm flange is a team rule |
| Slot calculator | It reads the table marked `<!-- vista: ranura -->` in `docs/fabricacion/mdf-acrilico` |
| Test pieces to cut or print | The lists at the top of `tools/test_pieces.py`, then run it: it writes `docs/fabricacion/prueba` and checks that each STL is closed. The sizes are also in tables in `docs/fabricacion` |
| Multimeter ranges | They are read from the second table in `docs/electronica/multimetro`: `< 7 V`, `7 – 26 V`, `> 26 V`. The first row that fits wins. The first table says how to measure, and the names must match |
| Diagnosis questions | They are read from the table in `docs/electronica/diagnostico`. A cell that starts with `→ A4` goes to that step; anything else is the fix |
| Multimeter ranges | They are read from the second table in `docs/electronica/multimetro`: `< 7 V`, `7 – 26 V`, `> 26 V`. The first row that fits wins. The first table says how to measure, and the names must match. In `multimetro.js`, `rangos` repeats the numbers, `MED` has one drawing per measurement and `LEC` one per row, in the order of the tables |
| Diagnosis questions | They are read from the table in `docs/electronica/diagnostico`. A cell that starts with `→ A4` goes to that step; anything else is the fix. The drawings are in `diagnostico.js`: `PREG` by step (`A1`) and `FIN` by step and answer (`A2n` is No, `A3s` is Yes). Without one, only the text shows |
| Onshape guides | `docs/onshape/<page>/`. Shared drawings (the example motor plate, the tube, the buttons) are in `onshape.js` as `WIKI.CAD`, and each page has its own `onshape<page>.js`. A new page also goes in `ruta`, in `onshape.js`. Button names stay in English in both languages, because the team uses Onshape in English |
| Onshape add-ons, “What do you want to do?” | It reads the table in `docs/onshape/complementos`, in the order of `ORDEN` in `onshapecomplementos.js`. Check each add-on again and change its date before every season |
| Animated tutorial, like measuring voltage | `TUTO` in `figuras.js`: each step has a title, a line and poses, and a pose says only what changes. Its steps also go as text in the article. GitHub shows the GIF in `img/`, which has to be exported again after a change |
| New drawing | Function in `figuras.js`, its Spanish text in `ES`, its size in `FIG` → name in `FIGS` in `hooks.py` → PNG for both languages in the article's `img/`. 560 wide reads well on a phone |
| Drawing of a real part | The electronics parts (MK battery, PDH, Kraken, SPARK, Systemcore…) are in `piezas.js`: use them so every page shows the same robot. A drawing that uses them goes in a file for its topic, like `robot.js`, that ends with `WIKI.pinta()` → its name and file in `PIEZAS` in `hooks.py`, so only its pages load it |
| Drawing that is hard to read on a phone or too tall on a laptop | `WIKI.forma('name', {cel: [viewBox, function], lap: [viewBox, function]})`: the same drawing arranged for up to 640 px (`cel`) or from 1000 px (`lap`). Without one, the drawing in `FIG` is used, and GitHub always shows that one. The shared ones are in `formas.js` and each page that uses them is found by `FORMAS` in `hooks.py`; the rest stay next to their drawing. On a phone, 464 wide with letters of 17 or more reads well |
| Anything about code, like a button, a terminal, a branch or a controller | `piezas.js` has `P.laptop`, `P.ventana`, `P.term`, `P.tecla`, `P.boton`, `P.carpeta`, `P.archivo`, `P.nube`, `P.commit`, `P.rama`, `P.control`, `P.grafica`, `P.carro` and `P.memoria`. Blue is your branch, green is `main` or right, red is danger and yellow is what to press. Commands stay the same in both languages |
| Maps index, “Which page do I need?” | One line in the Markdown list, `- [what I want](link): page name`, and one drawing at the same place in `INDICE` in `mapas.js`. The counts must match |
| One drawing per step | `WIKI.pasos(name, [function per step], mark)` in the topic file, see `cables.js`. In Markdown it is one image right before the list, with as many drawings as items; the site puts each one in its step. On a phone they are small: letters of 26 or more, or `grande`. The fifth argument is the height: 100 makes a strip that fits above a command. A table that repeats a drawing takes `<!-- vista: detalle -->` |
| Command that changes with the system | **Windows** in bold and its code block, then **Mac and Linux** and its own. Same with **roboRIO, 2026** and **Systemcore, 2027**. The names are in `PESTANAS` in `hooks.py` |
| Hurakán's IDs | The code is the source, at the commit linked in `docs/codigo`. They appear in the table in `docs/can`, and in `robot` and `hurakan` in `figuras.js` |
| Something about the 2027 repository | Read its [`main`](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit) and its open pull requests first |

## Before the pull request

```bash
pip install -r requirements.txt
python3 tools/wiki_map.py      # updates MAP.md and MAP.es.md, and checks both languages
mkdocs build --strict          # the same thing GitHub runs
mkdocs serve                   # look at it on a phone width, in both languages
```
