# Cómo contribuir

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/contribuir/)

No necesitas instalar nada. Todo se puede hacer desde GitHub.

## Corregir un artículo

![Abre el archivo en docs, toca el lápiz, elige Commit changes con una rama nueva y Create pull request, y pide que lo revisen](img/ctcorrige-es.png)

1. **Abre el archivo.** Está en la carpeta `docs`, en la del artículo.
2. **Edítalo.** Haz clic en el lápiz.
3. **Manda tu cambio.** Haz clic en **Commit changes**, elige crear una rama nueva y abre un pull request.
4. **Pide que lo revisen.** Lo revisa otra persona del equipo.

## Escribir un artículo nuevo

![Una carpeta nueva en docs con index.md, su versión index.en.md, el artículo en el menú y en la página de inicio, sus imágenes en img y el mapa actualizado](img/ctnuevo-es.png)

1. **Crea su carpeta.** Va en `docs` y lleva un archivo `index.md`. Ese es el artículo en español.
2. **Agrega el inglés.** Es `index.en.md`, en la misma carpeta. Si no existe, el sitio muestra la versión en español.
3. **Ponlo en el menú.** Agrega el artículo a `nav` en `mkdocs.yml` y a la lista de la página de inicio.
4. **Guarda las imágenes.** Van en una carpeta `img` junto al artículo.
5. **Actualiza el mapa.** Si tienes la wiki en tu laptop, corre `python3 tools/wiki_map.py` en su carpeta (en Windows, `py tools/wiki_map.py`). Actualiza el mapa del repositorio y avisa si falta algo.

## Hacer que se vea bien

![Cada ## es una sección, cada ### una columna y cada cita con > un aviso](img/ctbase-es.png)

El sitio acomoda tu artículo solo: cada `##` es una sección, los `###` se ponen en columnas y las citas con `>` se vuelven avisos destacados.

Si quieres más:

![Lo que escribes y lo que se ve con cada formato: pasos, dato grande, nombre en el menú, lista para palomear, sí y no, aviso rojo, pestañas y dos columnas](img/ctformato-es.png)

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

![Sin contraseñas, sin datos de estudiantes, con enlace y fecha, y diciendo qué se probó](img/ctreglas-es.png)

- **Nunca escribas contraseñas, llaves ni tokens**, ni en texto ni en capturas de pantalla.
- No publiques datos personales de los estudiantes.
- Pon el enlace a la fuente y la fecha cuando algo pueda cambiar, como reglas o versiones.
- Di qué se probó en un robot real y qué no.
