# Panteras 2283 · Wiki del equipo

[English](CLAUDE.md) · **Español**

Wiki del equipo de FRC, en español e inglés. MkDocs con diseño propio. Todo lo que entra a `main` se publica de inmediato en <https://panteras2283.github.io/2283_Wiki/>. La leen alumnos de prepa en el taller, casi siempre en el celular.

**Antes de explorar, lee [`MAP.es.md`](MAP.es.md)**: cada artículo, sus secciones, sus enlaces y qué archivo cambia qué.

## Reglas

1. **Rama y pull request en borrador.** Nunca subas a `main`: en minutos está en internet. Lo revisa otra persona.
2. **Los dos idiomas, en el mismo commit.** `index.md` es español e `index.en.md` es inglés, con las mismas secciones, tablas y código. Commits y pull requests van en inglés.
3. **No renombres ni muevas páginas, ni cambies un título `##`** sin buscar quién lo enlaza. Los artículos se enlazan con `#anclas` que salen del título, y a su otro idioma con la dirección completa.
4. **No inventes números.** Cada ID, valor o comando sale del código del equipo, de una medición o de documentación oficial. Enlaza la fuente y pon la fecha si puede cambiar.
5. **Di qué se probó en un robot y qué no.**
6. **No digas que algo está en `main` si sigue en un pull request.**
7. **Repositorio público.** Sin contraseñas, llaves, tokens ni datos de alumnos, tampoco en capturas.
8. **Aviso rojo** (`<!-- vista: peligro -->`) para todo lo que mueve el robot o borra trabajo.

## Cómo escribir

- Frases cortas, de tú. Primero qué hacer y luego por qué.
- Una idea por `###`. Se vuelven columnas, así que cada una lleva pocas líneas.
- 2026 (roboRIO) y 2027 (Systemcore) son distintos. Di cuál. Los enlaces a WPILib 2026 usan `/en/2026/`; `/en/stable/` y `/en/latest/` ya muestran 2027.
- Los formatos especiales están en [cómo contribuir](docs/contribuir.md).

## Piden → Haz

| Piden | Haz |
|---|---|
| Artículo nuevo | Carpeta en `docs/` con los dos idiomas → `nav` y `nav_translations` en `mkdocs.yml` → lista de `docs/index.md` y `docs/index.en.md` → `README.md` → una entrada en `portada.js` para su tarjeta, con el nombre de su carpeta (320 × 164, siempre sobre negro) |
| Página nueva dentro de una sección, como Electrónica | `docs/electronica/<página>/`, los dos idiomas → bajo su sección en `nav` → enlázala desde la página de la sección y desde su dibujo `mapa` en `figuras.js` → `README.md` |
| Los números de la calculadora de brownout | Se leen de la tabla de `docs/electronica/brownout`: tres baterías, dos cables, y lo demás se suma. Conserva ese orden. Las barras de `caminoohm`, en `brownout.js`, los repiten |
| Mapa del robot completo | Las dos tablas de `docs/electronica/robot` contestan al tocar cada pieza, en el orden de `ORDEN` en `robot.js`. Los IDs salen del código |
| La ficha de tornillos, referencia rápida | Lee sus números de las tres tablas de `docs/tornillos`, en ese orden: brocas, llaves y las que se confunden. Nunca escribas uno en `tornillos.js`. Si cambias una tabla, exporta otra vez `img/ficha-es.png` e `img/ficha-en.png`: es lo que muestra GitHub |
| Fabricar piezas: medidas | El selector de `docs/fabricacion` dibuja las cuatro tablas marcadas con `<!-- vista: fabrica -->`, en el orden de `PLANT` en `fabrica.js`; ahí nunca se escribe un número. La misma medida vive también en su guía con su fuente: cambia las dos. Cada número dice si es estándar, taller o foro. La ceja de 10 mm es regla del equipo |
| Calculadora de ranuras | Lee la tabla marcada con `<!-- vista: ranura -->` en `docs/fabricacion/mdf-acrilico` |
| Piezas de prueba para cortar o imprimir | Las listas de arriba de `tools/test_pieces.py`, y córrelo: escribe `docs/fabricacion/prueba` y revisa que cada STL esté cerrado. Las medidas también están en tablas en `docs/fabricacion` |
| Los rangos del multímetro | Se leen de la segunda tabla de `docs/electronica/multimetro`: `< 7 V`, `7 – 26 V`, `> 26 V`. Gana la primera fila que cumple. La primera tabla dice cómo medir, y los nombres deben ser iguales |
| Las preguntas del diagnóstico | Se leen de la tabla de `docs/electronica/diagnostico`. Una celda que empieza con `→ A4` manda a ese paso; lo demás es la solución |
| Los rangos del multímetro | Se leen de la segunda tabla de `docs/electronica/multimetro`: `< 7 V`, `7 – 26 V`, `> 26 V`. Gana la primera fila que cumple. La primera tabla dice cómo medir, y los nombres deben ser iguales. En `multimetro.js`, `rangos` repite los números, `MED` trae un dibujo por medición y `LEC` uno por renglón, en el orden de las tablas |
| Las preguntas del diagnóstico | Se leen de la tabla de `docs/electronica/diagnostico`. Una celda que empieza con `→ A4` manda a ese paso; lo demás es la solución. Los dibujos están en `diagnostico.js`: `PREG` por paso (`A1`) y `FIN` por paso y respuesta (`A2n` es No, `A3s` es Sí). Sin dibujo, sale solo el texto |
| Guías de Onshape | `docs/onshape/<página>/`. Los dibujos comunes (la placa de motor del ejemplo, el tubo, los botones) están en `onshape.js` como `WIKI.CAD`, y cada página tiene su `onshape<página>.js`. Una página nueva también va en `ruta`, en `onshape.js`. Los nombres de los botones van en inglés en los dos idiomas, porque el equipo usa Onshape en inglés |
| Complementos de Onshape, “¿Qué quieres hacer?” | Lee la tabla de `docs/onshape/complementos`, en el orden de `ORDEN` en `onshapecomplementos.js`. Revisa otra vez cada complemento y cambia su fecha antes de cada temporada |
| Tutorial animado, como medir voltaje | `TUTO` en `figuras.js`: cada paso tiene título, una línea y posturas, y una postura dice solo lo que cambia. Sus pasos también van como texto en el artículo. GitHub muestra el GIF de `img/`, que hay que volver a exportar después de un cambio |
| Dibujo nuevo | Función en `figuras.js`, su texto en español en `ES`, su tamaño en `FIG` → nombre en `FIGS` en `hooks.py` → PNG de los dos idiomas en el `img/` del artículo. Con 560 de ancho se lee bien en un celular |
| Dibujo de una pieza real | Las piezas de electrónica (batería MK, PDH, Kraken, SPARK, Systemcore…) están en `piezas.js`: úsalas, para que todas las páginas muestren el mismo robot. Un dibujo que las usa va en un archivo de su tema, como `robot.js`, que termina con `WIKI.pinta()` → su nombre y archivo en `PIEZAS` en `hooks.py`, para que solo lo carguen sus páginas |
| Dibujo que no se lee en el celular o queda muy alto en la laptop | `WIKI.forma('nombre', {cel: [viewBox, función], lap: [viewBox, función]})`: el mismo dibujo acomodado hasta 640 px (`cel`) o desde 1000 px (`lap`). Sin forma se usa el de `FIG`, y GitHub siempre muestra ese. Las compartidas están en `formas.js` y `FORMAS` en `hooks.py` sabe qué páginas las usan; las demás van junto a su dibujo. En el celular, 464 de ancho con letras de 17 o más se lee bien |
| Algo de código, como un botón, una terminal, una rama o un control | `piezas.js` tiene `P.laptop`, `P.ventana`, `P.term`, `P.tecla`, `P.boton`, `P.carpeta`, `P.archivo`, `P.nube`, `P.commit`, `P.rama`, `P.control`, `P.grafica`, `P.carro` y `P.memoria`. Azul es tu rama, verde es `main` o lo correcto, rojo es peligro y amarillo es lo que se presiona. Los comandos quedan igual en los dos idiomas |
| Índice de Mapas, “¿Qué página me sirve?” | Un renglón en la lista de Markdown, `- [lo que quiero](enlace): nombre de la página`, y un dibujo en el mismo lugar de `INDICE` en `mapas.js`. Las cantidades deben coincidir |
| Un dibujo por paso | `WIKI.pasos(nombre, [función por paso], marca)` en el archivo del tema, ver `cables.js`. En Markdown es una imagen justo antes de la lista, con tantos dibujos como renglones; el sitio pone cada uno en su paso. En el celular salen chicos: letras de 26 o más, o `grande`. El quinto argumento es el alto: 100 hace una tira que cabe arriba de un comando. Una tabla que repite un dibujo lleva `<!-- vista: detalle -->` |
| Comando que cambia con el sistema | **Windows** en negritas y su bloque de código, luego **Mac y Linux** y el suyo. Igual con **roboRIO, 2026** y **Systemcore, 2027**. Los nombres están en `PESTANAS`, en `hooks.py` |
| IDs de Hurakán | La fuente es el código, en el commit que enlaza `docs/codigo`. Salen en la tabla de `docs/can`, y en `robot` y `hurakan` de `figuras.js` |
| Algo del repositorio 2027 | Lee primero su [`main`](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit) y sus pull requests abiertos |

## Antes del pull request

```bash
pip install -r requirements.txt
python3 tools/wiki_map.py      # actualiza MAP.md y MAP.es.md, y revisa los dos idiomas
mkdocs build --strict          # lo mismo que corre GitHub
mkdocs serve                   # míralo en ancho de celular, en los dos idiomas
```
