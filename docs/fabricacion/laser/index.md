# Corte láser de metal: qué puedes pedir

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/laser/)

Un taller corta la placa y tú le mandas el dibujo. Estas medidas hacen que la pieza llegue bien a la primera.

<!-- menu: Medidas -->

## Las medidas que sí se pueden cortar

Todo sale de una sola medida: **t**, el grueso de la lámina.

![Placa vista de frente. Barreno de al menos 1 × t, de su orilla a la orilla de la placa al menos 2 × t, entre dos barrenos al menos 2 × t, puente de al menos 1 × t, ranura de al menos 1 × t de ancho y radio por dentro de al menos 0.5 × t](img/laplaca-es.png)

Mide de **orilla a orilla**, no desde el centro: es el metal que queda.

<!-- vista: detalle -->

| Qué mides | Mínimo | De dónde sale |
|---|---|---|
| Diámetro del barreno | 1 × t. Taller que no conoces: 1.5 × t | Taller: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/), [Protolabs](https://www.protolabs.com/services/sheet-metal-fabrication/design-guidelines/) y [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Barreno a la orilla de la pieza | 2 × t | Taller: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) |
| Barreno a barreno | 2 × t | Taller: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/) |
| Puente entre dos cortes | 1 × t | Taller: [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/sheet) |
| Ancho de ranura | 1 × t, nunca menos de 2 mm. Algunos aceptan 1 mm: pregunta | Taller: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) y [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| Radio de una esquina por dentro | 0.5 × t. Con 3 mm basta | Taller: [Hubs](https://www.hubs.com/guides/sheet-metal-fabrication/) y [Xometry](https://xometry.pro/wp-content/uploads/2023/07/EN-Sheet-Cutting-Design-Guide.pdf) |

> Esto es para que se pueda **cortar**. Si ahí va un tornillo que carga, necesita más orilla: usa la medida más grande de las dos. Está en [Barrenos](../barrenos/index.md).

### En milímetros, según tu lámina

![A escala, el barreno más chico y su distancia a la orilla. Aluminio 1.6: barreno 1.6 y orilla 3.2. Aluminio 2.3: 2.3 y 4.6. Aluminio 3.2: 3.2 y 6.4. Aluminio 4.8: 4.8 y 9.6. Aluminio 6.35: 6.4 y 12.7. Acero 1.5: 1.5 y 3. Acero 3: 3 y 6](img/lagrueso-es.png)

Los siete están a la misma escala. Verde es la lámina de canto.

<!-- vista: detalle -->

| Lámina | Barreno y puente, también ranura desde 2 mm | A la orilla y entre barrenos | De dónde sale |
|---|---|---|---|
| Aluminio 1.6 mm | 1.6 mm | 3.2 mm | Cuenta nuestra: 1 × t y 2 × t |
| Aluminio 2.3 mm | 2.3 mm | 4.6 mm | Cuenta nuestra |
| Aluminio 3.2 mm | 3.2 mm | 6.4 mm | Cuenta nuestra |
| Aluminio 4.8 mm | 4.8 mm | 9.6 mm | Cuenta nuestra |
| Aluminio 6.35 mm | 6.4 mm | 12.7 mm | Cuenta nuestra |
| Acero 1.5 mm | 1.5 mm | 3 mm | Cuenta nuestra |
| Acero 3 mm | 3 mm | 6 mm | Cuenta nuestra |

<!-- menu: Qué falla -->

## Qué pasa si te quedas corto

![Seis pares, mal a la izquierda y bien a la derecha: barreno muy chico que se tapa, barreno pegado a la orilla que la quema, barrenos muy juntos, puente delgado que se dobla, ranura angosta que sale sucia y esquina picuda que se agrieta](img/lafallas-es.png)

- **Barreno muy chico:** se tapa o la orilla sale quemada.
- **Pegado a la orilla:** la tira que queda se quema y se deforma.
- **Muy juntos:** el metal de en medio se calienta de más.
- **Puente delgado:** el calor lo dobla y ya no queda plano.
- **Ranura angosta:** no corta limpio y la pestaña no entra.
- **Esquina picuda:** ahí empieza la grieta. Redondéala.

<!-- menu: Qué tan exacto -->

## Qué tan exacta llega

Cada taller promete algo distinto. Con un tornillo #10 se nota.

![A escala. El tornillo #10 mide 4.83 mm. Un barreno de 4.98 a ±0.13 llega entre 4.85 y 5.11: siempre entra. El mismo a ±0.3 llega entre 4.68 y 5.28: puede no entrar. Uno de 5.2 a ±0.3 llega entre 4.90 y 5.50: siempre entra](img/latornillo-es.png)

Mientras el taller no te dé su número, diseña con **±0.3 mm** en piezas de hasta 315 mm, y ±0.45 en las más grandes.

<!-- vista: detalle -->

| Taller | Tolerancia | De dónde sale |
|---|---|---|
| En línea, de Estados Unidos | ±0.13 mm. En SendCutSend, piezas de menos de 12" | Taller: [SendCutSend](https://sendcutsend.com/faq/what-is-your-cut-tolerance/), [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/sheet) y [OSH Cut](https://www.oshcut.com/capabilities) |
| Europeo | ±0.2 a 0.45 mm | Taller: [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| El tuyo, si no sabes | ±0.3 mm hasta 315 mm de pieza; ±0.45 más grande | Cuenta nuestra, con los talleres europeos |
| Barreno de 4.98 a ±0.13 | 4.85 a 5.11 mm | Cuenta nuestra |
| Barreno de 4.98 a ±0.3 | 4.68 a 5.28 mm | Cuenta nuestra |
| Barreno de 5.2 a ±0.3 | 4.90 a 5.50 mm | Cuenta nuestra |

### Pieza más grande, más error

![Cuatro piezas a escala en lámina de 3.2 mm. Hasta 35 mm, ±0.25. Hasta 125 mm, ±0.25. Hasta 315 mm, ±0.3. Hasta 1000 mm, ±0.4](img/laerror-es.png)

Lámina de 3.2 mm, piezas a escala. Es la tabla de un taller europeo: pídele la suya al tuyo.

<!-- vista: detalle -->

| Grueso de la lámina | 10 a 35 mm | 35 a 125 mm | 125 a 315 mm | 315 a 1000 mm | De dónde sale |
|---|---|---|---|---|---|
| Más de 1 y hasta 3 mm | ±0.2 | ±0.25 | ±0.25 | ±0.35 | Taller: [247TailorSteel](https://www.247tailorsteel.com/en/cutting-guidelines-for-sheet-metal) |
| Más de 3 y hasta 6 mm | ±0.25 | ±0.25 | ±0.3 | ±0.4 | El mismo |
| Más de 6 y hasta 10 mm | ±0.3 | ±0.3 | ±0.35 | ±0.45 | El mismo |

<!-- menu: Kerf -->

## Dibuja la medida final

El láser quema una rayita al pasar: el **kerf**. Debe caer del lado que se tira.

![Placa con un barreno, sin escala. La banda roja que quema el láser va por fuera del contorno y por dentro del barreno. Mide de 0.15 a 0.4 mm](img/lakerf-es.png)

Casi siempre el taller mueve el corte por ti. Pregunta: **“¿Ustedes compensan el kerf?”**

![Quieres una pieza de 50 con un barreno de 20 y el kerf es 0.3. Solo el taller compensa: llega de 50 y 20. Nadie compensa: llega de 49.7 y 20.3. Compensan los dos: llega de 50.3 y 19.7](img/laquien-es.png)

- **Solo el taller:** la pieza llega como la dibujaste. La línea azul es tu dibujo; la diferencia va exagerada.
- **Nadie:** la pieza llega chica y el barreno grande.
- **Los dos:** la pieza llega grande y el barreno chico.

<!-- vista: detalle -->

| Qué | Medida | De dónde sale |
|---|---|---|
| Kerf en metal | 0.15 a 0.4 mm | Taller: [Fabworks](https://www.fabworks.com/blog/laser-cutting-kerf-explained), [OSH Cut](https://www.oshcut.com/capabilities) y [Xometry](https://xometry.pro/wp-content/uploads/2023/07/EN-Sheet-Cutting-Design-Guide.pdf) |
| Quién compensa | El taller. Dibuja la medida final | Taller: [Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/general) |
| Ejemplo de 50 y 20 mm con kerf de 0.3 | 49.7 y 20.3, o 50.3 y 19.7 | Cuenta nuestra |

<!-- menu: Grueso real -->

## La lámina no mide lo que dice

![Cinco láminas a escala con su grueso más chico y más grande. La de 1.6 mide de 1.42 a 1.78. La de 2.3, de 2.17 a 2.63. La de 3.2, de 3.0 a 3.4. La de 4.8, de 4.55 a 5.05. La de 6.35, de 5.71 a 6.99](img/lahoja-es.png)

Mídela con vernier **antes** de dibujar algo que entre en ella.

<!-- vista: detalle -->

| Dice | Puede medir | De dónde sale |
|---|---|---|
| 1.6 mm | 1.42 a 1.78 mm (±0.18) | Taller: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 2.3 mm | 2.17 a 2.63 mm (+0.33, −0.13) | Taller: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 3.2 mm | 3.0 a 3.4 mm (±0.20) | Taller: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 4.8 mm | 4.55 a 5.05 mm (±0.25) | Taller: [OSH Cut](https://www.oshcut.com/materialdetails/aluminum-6061-t6) |
| 6.35 mm | 5.71 a 6.99 mm (±0.64) | Taller: [Fabworks](https://www.fabworks.com/resources/materials/sheet/aluminum) |

### Pestaña y ranura

![Tres pasos: medir la lámina, 3.3 mm en el ejemplo. Alto de la ranura, 3.3 más 0.25 es 3.55. Largo de la ranura, pestaña de 20 más 0.25 es 20.25](img/laranura-es.png)

1. **Mide la lámina.** En este ejemplo, 3.3 mm.
2. **Alto de la ranura.** Lo que mediste más 0.25 mm.
3. **Largo de la ranura.** El ancho de la pestaña más 0.25 mm.

<!-- vista: detalle -->

| Tu taller | Súmale | Ejemplo: pestaña de 20 en lámina de 3.3 | De dónde sale |
|---|---|---|---|
| ±0.13 mm | 0.25 mm | Ranura de 20.25 × 3.55 mm | Taller: [SendCutSend](https://sendcutsend.com/faq/how-to-design-a-slip-fit-for-mating-parts/). Dato débil: un solo taller |
| ±0.3 mm | 0.6 mm | Ranura de 20.6 × 3.9 mm | Cuenta nuestra |

<!-- menu: Baleros y roscas -->

## Lo que el láser no termina

Un balero a presión y una rosca piden más exactitud. Se acaban con otra herramienta.

![Corte de la placa, exagerado. La pared del barreno sale inclinada: una cara queda más angosta y ahí se detiene el balero](img/laconica-es.png)

La pared sale un poco inclinada, y la cara angosta puede ser cualquiera.

### Balero de 28.575 mm

![Tres pasos: pedir el barreno de 27.94 mm, rimarlo a 28.54 mm con la placa sujeta y probar el balero, que entra a presión](img/labalero-es.png)

1. **Pídelo chico.** 27.94 mm (1.100").
2. **Rímalo.** La rima (reamer) lo deja redondo y a 28.54 mm (1.1235").
3. **Prueba en un retazo.** Si entra a presión, haz la pieza buena.

<!-- vista: detalle -->

| Qué | Medida | De dónde sale |
|---|---|---|
| Barreno pedido a 28.575, a ±0.13 | Llega de 28.45 a 28.70 mm: no hay ajuste seguro | Cuenta nuestra |
| Barreno que pides para rimar | 27.94 mm (1.100") | Foro: [Chief Delphi](https://www.chiefdelphi.com/t/machining-tolerances-for-hex-bearings/451819). Dato débil: una persona |
| Rima para que quede a presión | 28.54 mm (1.1235") | Foro: [Chief Delphi](https://www.chiefdelphi.com/t/bearing-reamer-fit/413052). Dato débil: una persona |
| Inclinación, lámina de menos de 6.35 mm | Hasta 0.05 mm en el diámetro | Taller: [SendCutSend](https://sendcutsend.com/faq/will-my-parts-be-tapered/) |
| Inclinación, lámina de 6.35 mm | Hasta 0.13 mm en el diámetro | Taller: [SendCutSend](https://sendcutsend.com/faq/will-my-parts-be-tapered/) |

<!-- vista: peligro -->

> **La rima puede hacer girar la placa y cortarte.** Sujétala con prensas a la mesa, usa velocidad baja y lentes de seguridad. Sin guantes, sin mangas sueltas y con el pelo recogido. Hazlo con un mentor. Más en [Seguridad](../seguridad/index.md).

Los otros ajustes de balero están en [Barrenos](../barrenos/index.md).

### Roscas

![Tres pasos para una rosca en acero: pedir el barreno más chico, pasar la broca y machuelear](img/laroscar-es.png)

1. **Pídelo más chico.** En acero, el láser puede dejar la orilla dura.
2. **Pasa la broca.** Quita esa orilla y deja el barreno redondo.
3. **Machuelea.** La broca de cada rosca está en [Tornillos](../../tornillos/index.md#que-broca-usar).

Lo de la orilla dura viene de un [foro de maquinado](https://www.practicalmachinist.com/vb/general/tapping-laser-cut-holes-a36-179254/) y nadie dice cuánto más chico pedirlo. Más fácil: que el taller haga la rosca. Dibuja un barreno redondo y escribe la rosca en el pedido.

<!-- menu: Aluminio -->

## Qué aluminio pedir

La regla es de los talleres: [Fabworks](https://www.fabworks.com/resources/materials/sheet/aluminum) y [SendCutSend](https://sendcutsend.com/materials/6061-aluminum/).

![Aluminio 5052 doblado, sin grietas. Aluminio 6061 plano, y si se dobla se agrieta](img/laalea-es.png)

### 5052-H32 | Se dobla

Pídelo si la pieza lleva un doblez. Las medidas están en [Lámina doblada](../lamina/index.md).

### 6061-T6 | Plano

Para placas y refuerzos que se quedan planos. Al doblarlo se agrieta.

<!-- menu: Tu DXF -->

## Antes de mandar el DXF

![Ocho revisiones: escala 1 a 1 en milímetros, contornos cerrados, sin líneas dobles, solo líneas de corte, letras con puentes, medidas desde una sola orilla, piezas de 25 mm o más y ranuras de hasta 8 veces su ancho](img/ladxf-es.png)

<!-- vista: lista -->

- **Escala 1:1 en milímetros.** Abre el archivo y mide algo que conozcas.
- **Contornos cerrados.** Una línea abierta deja una rajada.
- **Sin líneas dobles.** El láser pasaría dos veces.
- **Solo líneas de corte.** Sin medidas, notas ni marco.
- **Letras con puentes.** Si no, se cae el centro de la O.
- **Medidas desde una sola orilla.** Así el error no se va sumando.
- **Piezas de 25 mm o más.** Las chicas se caen por la cama.
- **Ranuras no tan largas.** Hasta 8 veces su ancho, o el calor las cierra.

<!-- vista: detalle -->

| Qué | Medida | De dónde sale |
|---|---|---|
| Archivo | 1:1, cerrado, sin dobles, letras como contorno | Taller: [SendCutSend](https://sendcutsend.com/blog/take-your-cad-files-from-design-to-production/) y [OSH Cut](https://www.oshcut.com/design-guide/dxf-for-laser-cutting) |
| Puente en letras | 1 × t | Taller: [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Medidas desde una orilla | Sin número | Taller: [SendCutSend](https://sendcutsend.com/wp-content/uploads/2025/11/5.3.pdf) |
| Pieza más chica | 25 mm. Algunos talleres aceptan menos | Taller: [Ponoko](https://help.ponoko.com/en/articles/3204835-how-do-i-design-for-laser-cut-metal) |
| Ranura más larga | 8 × su ancho | Taller: [Fabcon](https://fabcon.com/articles/?p=544). Dato débil: un solo taller |

<!-- menu: Pregunta -->

## Pregúntale a tu taller

Estas cinco respuestas cambian tu dibujo. Pídelas por escrito.

![Cinco preguntas: tolerancia, kerf, barreno más chico, grueso real y roscas](img/lapregunta-es.png)

1. **¿Qué tolerancia dan?** Para mi grueso y mi tamaño de pieza.
2. **¿Ustedes compensan el kerf?** Si dicen que sí, dibuja la medida final.
3. **¿Cuál es su barreno más chico?** Algunos cortan hasta la mitad del grueso.
4. **¿Cuánto mide de verdad la lámina?** Y qué aleación es.
5. **¿Hacen roscas y quitan rebaba?** Te ahorra trabajo en la escuela.

<!-- menu: Cuando llega -->

## Cuando llega la pieza

<!-- vista: peligro -->

> **Una orilla recién cortada es un cuchillo.** Usa guantes anticorte para cargar la lámina y lentes para limarla. Quítate los guantes antes de usar el taladro o cualquier máquina que gire: los agarra junto con tu mano. Más en [Seguridad](../seguridad/index.md).

![Cuatro pasos: cargar con guantes, limar las dos caras, medir con vernier y probar el tornillo](img/lallega-es.png)

1. **Cárgala con guantes.**
2. **Quita la rebaba de las dos caras.** De cada orilla y cada barreno.
3. **Mide.** Un barreno, el largo total y el grueso.
4. **Prueba el tornillo y la pestaña.** Antes de cortar más piezas.

<!-- menu: Sigue -->

## Para seguir

Leímos las fuentes el 31 de diciembre de 2026. Ningún taller de México tiene aquí sus números, y nada de esto se ha probado con una pieza del equipo.

- [Barrenos](../barrenos/index.md): orilla para tornillos que cargan, remaches y baleros.
- [Lámina doblada](../lamina/index.md): cejas, radios y barrenos cerca de un doblez.
- [MDF y acrílico](../mdf-acrilico/index.md): ahí el kerf lo compensas tú.
- [Al taller, desde Onshape](../../onshape/taller/index.md): cómo sacar el DXF.
- [Seguridad](../seguridad/index.md): antes de cortar, limar o rimar.
- [Guía de Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/general): reglas de corte láser. En inglés.
- [Guía de SendCutSend](https://sendcutsend.com/blog/basic-tolerances-and-cut-feature-relationships/): tolerancias y distancias. En inglés.
