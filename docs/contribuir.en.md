# How to contribute

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/contribuir/)

You don't need to install anything. You can do all of this on GitHub.

## Correct an article

![Open the file in docs, tap the pencil, choose Commit changes with a new branch and Create pull request, then ask for a review](img/ctcorrige-en.png)

1. **Open the file.** It is in the `docs` folder, inside the article's own folder.
2. **Edit it.** Click the pencil.
3. **Send your change.** Click **Commit changes**, choose to create a new branch, and open a pull request.
4. **Ask for a review.** Someone else on the team reviews it.

## Write a new article

![A new folder in docs with index.md, its index.en.md version, the article in the menu and on the home page, its images in img and the updated map](img/ctnuevo-en.png)

1. **Create its folder.** It goes in `docs` and has an `index.md` file. That is the Spanish article.
2. **Add the English.** It is `index.en.md`, in the same folder. Without it, the site shows the Spanish version.
3. **Put it in the menu.** Add the article to `nav` in `mkdocs.yml` and to the list on the home page.
4. **Save the images.** They go in an `img` folder next to the article.
5. **Update the map.** If you have the wiki on your laptop, run `python3 tools/wiki_map.py` in its folder (on Windows, `py tools/wiki_map.py`). It updates the repository map and warns you if something is missing.

## Make it look good

![Each ## is a section, each ### a column and each quote with > a notice](img/ctbase-en.png)

The site lays out your article for you: each `##` is a section, `###` headings become columns, and quotes with `>` become highlighted notices.

If you want more:

![What you type and what you see with each format: steps, big fact, menu name, tick list, do and don't, red notice, tabs and two columns](img/ctformato-en.png)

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

![No passwords, no student data, with a link and a date, and saying what was tested](img/ctreglas-en.png)

- **Never write down passwords, keys or tokens**, in text or in screenshots.
- Don't post students' personal information.
- Link the source and add the date for anything that can change, such as rules or versions.
- Say what was tested on a real robot and what wasn't.
