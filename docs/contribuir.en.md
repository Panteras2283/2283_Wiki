# How to contribute

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/contribuir/)

You don't need to install anything. You can do all of this on GitHub.

## Correct an article

1. Open the article's file in the `docs` folder.
2. Click the pencil to edit it.
3. Click **Commit changes**, choose to create a new branch, and open a pull request.
4. Ask someone else on the team to review it.

## Write a new article

1. Create a folder in `docs` with an `index.md` file. That is the Spanish article.
2. For the English version, add `index.en.md` in the same folder. Without it, the site shows the Spanish version.
3. Add the article to `nav` in `mkdocs.yml` and to the list on the home page.
4. Keep images in an `img` folder next to the article.
5. If you have the wiki on your laptop, run `python3 tools/wiki_map.py` in its folder (on Windows, `py tools/wiki_map.py`). It updates the repository map and warns you if something is missing.

## Make it look good

The site lays out your article for you: each `##` is a section, `###` headings become columns, and quotes with `>` become highlighted notices. If you want more:

- **Big numbered steps:** in a `1.` list, start each step with its title in bold.
- **Big fact:** write `### 120 Ω | Terminator` and whatever comes before `|` is shown large.
- **Short menu name:** put `<!-- menu: Lights -->` on a line before the `##`.
- **Tick lists:** put `<!-- vista: lista -->` before the list. The ticks are saved on each person's phone.
- **Do and don't lists:** put `<!-- vista: si -->` or `<!-- vista: no -->` before the list, with a blank line between them.
- **Red notice:** put `<!-- vista: peligro -->` before a `>` quote if the step moves the robot or deletes work.
- **Command per system:** write **Windows** in bold and its code block, then **Mac and Linux** and its own. The site joins them into tabs. It also works with **roboRIO, 2026** and **Systemcore, 2027**.
- **Commands in two columns:** put `<!-- vista: comandos -->` before the `##`.

The animated drawings are in `theme/assets/figuras.js`. The [Systemcore article](systemcore/index.md) and the [useful commands](comandos/index.md) use all of this, so they're good examples.

## Rules

- **Never write down passwords, keys or tokens**, in text or in screenshots.
- Don't post students' personal information.
- Link the source and add the date for anything that can change, such as rules or versions.
- Say what was tested on a real robot and what wasn't.
