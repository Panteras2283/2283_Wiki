# Cómo contribuir

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/contribuir/)

No necesitas instalar nada. Todo se puede hacer desde GitHub.

## Corregir un artículo

1. Abre el archivo del artículo en la carpeta `docs`.
2. Haz clic en el lápiz para editarlo.
3. Haz clic en **Commit changes**, elige crear una rama nueva y abre un pull request.
4. Pide a otra persona del equipo que lo revise.

## Escribir un artículo nuevo

1. Crea una carpeta en `docs` con un archivo `index.md`. Ese es el artículo en español.
2. Para la versión en inglés, agrega `index.en.md` en la misma carpeta. Si no existe, el sitio muestra la versión en español.
3. Agrega el artículo a `nav` en `mkdocs.yml` y a la lista de la página de inicio.
4. Guarda las imágenes en una carpeta `img` junto al artículo.
5. Si tienes la wiki en tu laptop, corre `python3 tools/wiki_map.py` en su carpeta (en Windows, `py tools/wiki_map.py`). Actualiza el mapa del repositorio y avisa si falta algo.

## Hacer que se vea bien

El sitio acomoda tu artículo solo: cada `##` es una sección, los `###` se ponen en columnas y las citas con `>` se vuelven avisos destacados. Si quieres más:

- **Pasos con número grande:** en una lista `1.`, empieza cada paso con el título en negritas.
- **Dato grande:** escribe `### 120 Ω | Resistencia terminal` y lo que va antes de `|` sale en grande.
- **Nombre corto en el menú:** pon `<!-- menu: Luces -->` una línea antes del `##`.
- **Listas para palomear:** pon `<!-- vista: lista -->` antes de la lista. Las marcas se guardan en el celular de cada quien.
- **Listas de sí y no:** pon `<!-- vista: si -->` o `<!-- vista: no -->` antes de la lista, con una línea en blanco en medio.
- **Aviso rojo:** pon `<!-- vista: peligro -->` antes de una cita con `>` si el paso mueve el robot o borra trabajo.
- **Comando por sistema:** escribe **Windows** en negritas y su bloque de código, luego **Mac y Linux** y el suyo. El sitio los junta en pestañas. También funciona con **roboRIO, 2026** y **Systemcore, 2027**.
- **Comandos en dos columnas:** pon `<!-- vista: comandos -->` antes del `##`.

Los dibujos animados están en `theme/assets/figuras.js`. El [artículo de Systemcore](systemcore/index.md) y los [comandos útiles](comandos/index.md) usan todo esto, así que sirven de ejemplo.

## Reglas

- **Nunca escribas contraseñas, llaves ni tokens**, ni en texto ni en capturas de pantalla.
- No publiques datos personales de los estudiantes.
- Pon el enlace a la fuente y la fecha cuando algo pueda cambiar, como reglas o versiones.
- Di qué se probó en un robot real y qué no.
