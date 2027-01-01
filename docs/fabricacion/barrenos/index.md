# Barrenos: orilla, tornillos, remaches y baleros

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/barrenos/)

Dónde poner cada barreno y de qué tamaño, para que la placa no se rompa y todo entre. Las medidas son para metal. En los dibujos, D es el diámetro del tornillo y t es el grueso de la lámina.

<!-- menu: Orilla -->

## Deja 10 mm del centro a la orilla

![Bien: del centro del barreno a la orilla hay 10 mm, para un tornillo #10 o un remache de 3/16 de pulgada. Mal: el barreno está a 5 mm de la orilla y el metal se rasga hacia afuera](img/hoorilla-es.png)

Es la medida para un #10 o un remache de 3/16", que son casi todo el robot. Mide desde el **centro** del barreno.

![A escala, del centro a la orilla: M3 6 mm, M4 8 mm, M5 10 mm, número 10 10 mm, M6 12 mm y 1/4 de pulgada 13 mm](img/hotamanos-es.png)

La regla para todos: 2 veces el diámetro del tornillo. Hacia donde jala la pieza, deja todavía más.

<!-- vista: detalle -->

| Tornillo o remache | Del centro a la orilla | Nunca menos de | De dónde sale |
|---|---|---|---|
| Regla para todos | 2 × D | 1.5 × D | [Manual de tornillos de la NASA](https://www-eng.lbl.gov/~shuman/NEXT/MATERIALS&COMPONENTS/Pressure_vessels/NASA_fastener_design_manual_1990.pdf). Fabricante: [POP](https://www.stanleyengineeredfastening.com/-/media/Web/SEF/Resources/Docs/POP/POP-Rivet-Catalog.pdf) pide lo mismo |
| **#10 o remache de 3/16"** | **10 mm** | **7.5 mm** | Cuenta nuestra con la regla |
| M3 | 6 mm | 4.5 mm | Cuenta nuestra |
| M4 | 8 mm | 6 mm | Cuenta nuestra |
| M5 | 10 mm | 7.5 mm | Cuenta nuestra |
| M6 | 12 mm | 9 mm | Cuenta nuestra |
| #8 | 8.5 mm | 6.5 mm | Cuenta nuestra |
| 1/4" | 13 mm | 10 mm | Cuenta nuestra |
| Remache de 1/8" | 6.5 mm | 5 mm | Cuenta nuestra |
| Remache de 5/32" | 8 mm | 6 mm | Cuenta nuestra |

<!-- menu: Dos medidas -->

## Son dos medidas: usa la más grande

![Fuerza: del centro del barreno a la orilla, 2 × D o más. Corte: de la orilla del barreno a la orilla de la placa, 2 × t o más](img/homedidas-es.png)

- **Fuerza.** Del **centro** a la orilla. Depende del tornillo.
- **Corte.** De la **orilla del barreno** a la orilla de la placa. Depende del grueso, para que el láser no la deforme.

### Para un #10, según tu placa

![A escala, del centro del barreno a la orilla: 10 mm en placa de 1.6, 2.3 y 3.2 mm, donde manda la fuerza; 12 mm en 4.8 mm y 15 mm en 6.35 mm, donde manda el corte](img/hoplaca-es.png)

En placa gruesa manda el corte. En 6.35 mm, 10 mm ya aguantan: pregunta al taller si acepta menos de 15.

<!-- vista: detalle -->

| Placa | Pide la fuerza | Pide el corte | Usa, desde el centro | De dónde sale |
|---|---|---|---|---|
| Regla | 2 × D | 2 × t, más medio barreno | La más grande | Fuerza: NASA. Corte, taller: [SendCutSend](https://sendcutsend.com/materials/5052-aluminum/) |
| 1.6 mm | 9.7 mm | 5.7 mm | 10 mm | Cuenta nuestra, barreno de 4.98 mm |
| 2.3 mm | 9.7 mm | 7.1 mm | 10 mm | Cuenta nuestra |
| 3.2 mm | 9.7 mm | 8.9 mm | 10 mm | Cuenta nuestra |
| 4.8 mm | 9.7 mm | 12.1 mm | 12 mm | Cuenta nuestra |
| 6.35 mm | 9.7 mm | 15.2 mm | 15 mm | Cuenta nuestra |

Lo demás del corte está en [Corte láser de metal](../laser/index.md).

<!-- menu: Separación -->

## Qué tan separados van

![A escala, de centro a centro en un tornillo #10: 14.5 mm es lo mínimo, 3 × D, y 19.5 mm es cómodo, 4 × D](img/hosepara-es.png)

De centro a centro, 3 veces el diámetro como mínimo. Con 4 es más cómodo.

### El patrón de 1/2" tiene de sobra

![Patrón con barrenos cada 12.7 mm. Los tornillos van en uno sí y uno no, a 25.4 mm](img/hopatron-es.png)

Los tubos y placas de FRC traen barrenos cada 12.7 mm para que escojas. Llena uno sí y uno no.

<!-- vista: detalle -->

| Entre centros | Regla | En #10 | De dónde sale |
|---|---|---|---|
| Mínimo | 3 × D | 14.5 mm | Revista de aviación: [Aviation Pros](https://www.aviationpros.com/home/article/10389028/aircraft-riveting-review). La medida es cuenta nuestra |
| Cómodo | 4 × D | 19.5 mm | NASA, el mismo manual. La medida es cuenta nuestra |
| Patrón de FRC | 12.7 mm (1/2") | 12.7 mm | Fabricante: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards) |
| Patrón, uno sí y uno no | 2 × 12.7 mm | 25.4 mm | Cuenta nuestra, ninguna fuente lo dice así |

<!-- menu: Un solo barreno -->

## Un barreno para el #10 y el remache

![Barreno de 4.98 mm: el tornillo #10 de 4.83 mm entra, el remache de 3/16 de 4.76 mm entra. Si el taller lo entrega en 4.68 mm, el tornillo no entra](img/houno-es.png)

- **Tornillo #10:** entra justo, casi sin juego.
- **Remache de 3/16":** es el barreno más grande que acepta. Si carga mucho, pide 4.7 y pásale una broca de 4.9.
- **Taller de ±0.3 mm:** puede llegar de 4.68 y el tornillo ya no entra. Dibuja 5.2 mm, o pásale una broca #9.

Para los demás tornillos usa la [tabla de brocas](../../tornillos/index.md#que-broca-usar).

<!-- vista: detalle -->

| Barreno | Para qué | De dónde sale |
|---|---|---|
| 4.98 mm (0.196") | #10 justo y remache de 3/16" | Universidad: [Florida](https://web.mae.ufl.edu/designlab/Lab%20Assignments/EML2322L%20Fastener%20Reference%20Guide.pdf). Fabricante: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards). Juntar los dos: foro, [Chief Delphi](https://www.chiefdelphi.com/t/construction-with-gussets-and-bolts/144417) |
| 5.11 mm (0.201") | #10 holgado. No para remache | Foro: [Chief Delphi](https://www.chiefdelphi.com/t/close-fit-or-free-fit-best-practice/413045) |
| 5.2 mm | #10 en un taller de ±0.3 mm | Cuenta nuestra |

<!-- vista: peligro -->

> **Antes de taladrar o rimar.** Sujeta la pieza a la mesa con prensas, y la lámina entre dos maderas. Nunca la detengas con la mano: cuando la broca sale por abajo se atora, y la lámina gira como navaja. Lentes puestos, pelo recogido, sin guantes, anillos ni cordones. Empuja suave al final. Mide y quita rebaba con el taladro apagado y parado. Lee [Seguridad al fabricar](../seguridad/index.md).

<!-- menu: Remaches -->

## Remaches: barreno y agarre

![A escala, broca para cada remache: 1/8 de pulgada, 3.3 mm; 5/32, 4.1 mm; 3/16, 4.9 mm](img/horemache-es.png)

Con esas brocas entras en lo que pide el fabricante.

<!-- vista: detalle -->

| Remache | Barreno | Broca | De dónde sale |
|---|---|---|---|
| 1/8" | 3.28 a 3.38 mm | #30 o 3.3 mm | Fabricante: [POP](https://www.stanleyengineeredfastening.com/-/media/Web/SEF/Resources/Docs/POP/POP-Rivet-Catalog.pdf). Broca, proveedor: [McMaster](https://www.mcmaster.com/products/structural-blind-rivets) |
| 5/32" | 4.06 a 4.17 mm | #20 o 4.1 mm | Los mismos |
| 3/16" | 4.88 a 4.98 mm | #11 o 4.9 mm | Los mismos |

### Suma las láminas antes de comprar

![Bien: placa de 3.2 mm más tubo de 1.6 mm son 4.8 mm y están dentro del agarre del remache. Remache corto: no se forma la cabeza de atrás. Remache largo: queda flojo y no aprieta](img/hoagarre-es.png)

- **Bien:** 3.2 + 1.6 = 4.8 mm. Ese número está dentro del agarre (grip range) que dice la bolsa.
- **Corto:** no alcanza a formar la cabeza de atrás.
- **Largo:** se forma lejos de la lámina y no aprieta.

<!-- menu: Baleros -->

## Baleros: corta chico, rima y prueba

![Balero con ceja para hexagonal de 1/2 pulgada: cuerpo de 28.575 mm, ceja de 31.1 mm de diámetro y 1.6 mm de grueso, 7.95 mm de grueso total](img/hobalero-es.png)

El balero con ceja para flecha hexagonal de 1/2". Estas medidas ya están en nuestras variables de Onshape.

<!-- vista: detalle -->

| Medida | mm | Nuestra variable de Onshape | De dónde sale |
|---|---|---|---|
| Diámetro del cuerpo | 28.575 (1.125") | | Fabricante: [AndyMark](https://cdn.andymark.com/products/0-5-in-hex-id-1-125-in-od-shielded-flanged-bearing-fr8zz-hexhd) y [REV](https://docs.revrobotics.com/ion-build-system/motion/bearings-bearing-blocks) |
| Diámetro de la ceja | 31.1 (1.225") | `BearingFlangeDiaHex` | Nuestra. Coincide con el [plano de REV](https://revrobotics.com/content/docs/REV-21-1916-DR.pdf) |
| Grueso total | 7.95 (0.313") | `BearingWidhtHex`, escrita así | Nuestra. Coincide con AndyMark y REV |
| Grueso de la ceja | 1.6 (0.063") | Ancho de la ceja | Nuestra. Coincide con AndyMark y REV |
| Flecha hexagonal redondeada | 13.75 (0.541") | `ThunderHexDia` | Nuestra. Coincide con [WCP](https://docs.wcproducts.com/welcome/frc-build-system/system-standards) |
| Separador (standoff) | 11.1 (0.4375") | `StandoffDiameter` | Nuestra |

### El láser solo no alcanza

![Un barreno pedido de 28.575 mm a un láser de más o menos 0.13 llega entre 28.45 y 28.70 mm. A presión solo sirve de 28.54 a 28.56 mm](img/holaser-es.png)

Dibujado exacto puede llegar chico, justo o flojo. No lo dejes a la suerte.

### Hazlo en tres pasos

![Uno: corta el barreno a 27.94 mm. Dos: pasa una rima de 28.54 mm. Tres: prueba el balero en un pedazo que sobre](img/horima-es.png)

1. **Corta chico.** Dibuja 27.94 mm (1.100").
2. **Rima.** Usa una rima de 28.54 mm (1.1235") y luego quita la rebaba.
3. **Prueba.** Primero en un sobrante de la misma placa. Si entra bien, haz la pieza.

<!-- vista: peligro -->

> **Una rima de este tamaño jala fuerte.** Prensa la placa en dos puntos, usa la velocidad más baja del taladro de banco, nunca un taladro de mano, y pide que un mentor esté contigo. Lentes puestos y sin guantes. Lee [Seguridad al fabricar](../seguridad/index.md).

### A presión o deslizado

![A presión: barreno de 28.54 a 28.56 mm, el balero entra con prensa y se queda. Deslizado: barreno de 28.575 a 28.596 mm, entra con la mano y lo detienen su ceja y una placa](img/hopresion-es.png)

- **A presión:** 28.54 a 28.56 mm. Entra con prensa y se queda.
- **Deslizado:** 28.575 a 28.596 mm. Entra con la mano, así que detenlo entre su ceja y otra placa.

<!-- vista: detalle -->

| Medida | mm | De dónde sale |
|---|---|---|
| Barreno antes de rimar | 27.94 (1.100") | Foro: [equipo 1678](https://www.chiefdelphi.com/t/omio-cnc-tips-tricks-and-questions/359882?page=22) y [otro tema](https://www.chiefdelphi.com/t/machining-tolerances-for-hex-bearings/451819) |
| Rima que queda justa | 28.54 (1.1235") | Foro: [Chief Delphi](https://www.chiefdelphi.com/t/bearing-reamer-fit/413052) |
| Rima que queda floja | 28.60 (1.126") | Foro, el mismo tema |
| A presión | 28.54 a 28.56 | Cuenta nuestra con el estándar [ISO 286](https://simplybearings.co.uk/shop/Info-Pages-ISO-Limits/c4746_4779/index.html) y [el foro](https://www.chiefdelphi.com/t/press-fit/122445). **Dato débil:** ningún fabricante publica este barreno |
| Deslizado | 28.575 a 28.596 | Estándar: ISO 286, H7 |
| Láser de ±0.13 mm | 28.45 a 28.70 | Cuenta nuestra. Tolerancia, taller: [SendCutSend](https://sendcutsend.com/faq/what-is-your-cut-tolerance/) |

<!-- menu: Tira de prueba -->

## Haz una tira de prueba

![Tira con cuatro barrenos marcados 28.45, 28.50, 28.55 y 28.60 mm. El balero se prueba en cada uno y se anota el que quedó bien](img/hotira-es.png)

1. **Corta la tira.** La misma máquina y la misma placa. Aquí está el [DXF](../prueba/balero-metal.dxf): un punto es la más chica.
2. **Prueba el balero.** Empieza por el más grande.
3. **Anota el ganador.** Escribe máquina, material y fecha. Ese número solo vale para esa máquina.

<!-- vista: detalle -->

| Barrenos de la tira | De dónde sale |
|---|---|
| 28.45, 28.50, 28.55 y 28.60 mm | Las medidas son nuestras. La idea de probar varias, foro: [Chief Delphi](https://www.chiefdelphi.com/t/frc-machining-bearing-holes/512544) |

Para una pieza impresa las medidas son otras: ve [Impresión 3D](../impresion-3d/index.md).

<!-- menu: Roscas -->

## Roscas en placa

![En acero, el tornillo agarra 1 × D o más. En aluminio, 1.5 × D o más, y mejor 2 × D. En placa de 3.2 mm, un #10-32 solo agarra 4 hilos](img/horosca-es.png)

- **En acero:** 1 × D. Un #10-32 necesita 4.8 mm de rosca.
- **En aluminio:** 1.5 × D, que son 7.2 mm. Con 2 × D, 9.7 mm, aguanta todo lo que puede.
- **En placa de 3.2 mm:** 4 hilos. Son muy pocos, mejor no la machuelees.

### En placa delgada, usa otra cosa

![En placa delgada usa tuerca, remache o inserto](img/hodelgada-es.png)

- **Tuerca** de seguridad, si alcanzas por atrás.
- **Remache**, si no lo vas a quitar.
- **Inserto**, si lo vas a quitar y no alcanzas por atrás.

<!-- vista: detalle -->

| Rosca adentro | Mínimo | En #10-32 | De dónde sale |
|---|---|---|---|
| Acero | 1 × D | 4.8 mm | Fabricante: [Nord-Lock](https://www.nord-lock.com/insights/bolting-tips/2015/the-experts-thread-engagement-in-a-tapped-hole/) |
| Aluminio | 1.5 × D | 7.2 mm | Taller: [SendCutSend](https://sendcutsend.com/guidelines/tapping) |
| Aluminio, toda la fuerza | 2 × D | 9.7 mm | Fabricante: Nord-Lock. Universidad: [Florida](https://web.mae.ufl.edu/designlab/Lab%20Assignments/EML2322L%20Fastener%20Reference%20Guide.pdf) |
| Placa de 3.2 mm | No alcanza | 4 hilos | Cuenta nuestra. En el [foro](https://www.chiefdelphi.com/t/construction-with-gussets-and-bolts/144417) hay quien sí lo hace |

<!-- menu: H7, g6, p6 -->

## Qué quieren decir H7, g6 y p6

![Para 28.6 mm. El barreno H7 mide de 0 a 21 micras de más. La flecha g6 mide de 7 a 20 de menos y se desliza. La h6, de 0 a 13 de menos y entra justa. La p6, de 22 a 35 de más y entra a presión](img/homicras-es.png)

Mayúscula es el **barreno**, minúscula es la **flecha**. El número dice qué tan exacto: más chico, más exacto. Una micra es 0.001 mm.

- **H7 y g6:** gira y se desliza, casi sin juego.
- **H7 y h6:** entra con la mano, justo.
- **H7 y p6:** entra con prensa y se queda.

<!-- vista: detalle -->

| Letra | A 12 mm, en micras | A 28.6 mm, en micras | De dónde sale |
|---|---|---|---|
| Barreno H7 | 0 a +18 | 0 a +21 | Estándar: [ISO 286](https://simplybearings.co.uk/shop/Info-Pages-ISO-Limits/c4746_4779/index.html). Qué se siente: [Fractory](https://fractory.com/limits-and-fits/) |
| Barreno N7, a presión ligera | −23 a −5 | −28 a −7 | Estándar: ISO 286 |
| Barreno P7, a presión | −29 a −11 | −35 a −14 | Estándar: ISO 286 |
| Flecha g6 | −17 a −6 | −20 a −7 | Estándar: ISO 286 |
| Flecha h6 | −11 a 0 | −13 a 0 | Estándar: ISO 286 |
| Flecha p6 | +18 a +29 | +22 a +35 | Estándar: ISO 286 |

### Si el plano no dice tolerancia

![ISO 2768-m: hasta 6 mm, más o menos 0.1; hasta 30 mm, 0.2; hasta 120 mm, 0.3; hasta 400 mm, 0.5](img/hogeneral-es.png)

Si un plano dice ISO 2768-m, es esta lista. Un taller de láser promete la suya, casi siempre más floja en lo chico: pídesela. Ninguna alcanza para un barreno de balero.

<!-- vista: detalle -->

| Tamaño | Tolerancia | De dónde sale |
|---|---|---|
| Hasta 6 mm | ±0.1 mm | Estándar: [ISO 2768-m](https://cdn2.starrapid.com/wp-content/uploads/2023/09/General_Tolerances-DIN-ISO-2768.pdf), valores de 1989 |
| Hasta 30 mm | ±0.2 mm | El mismo |
| Hasta 120 mm | ±0.3 mm | El mismo |
| Hasta 400 mm | ±0.5 mm | El mismo |

En noviembre de 2026 salió [otra edición](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+2768-2026.pdf). No pudimos ver sus valores.

<!-- menu: Engranes -->

## Engranes y bandas: distancia entre centros

![Engranes: distancia calculada más 0.076 mm. Bandas: la distancia calculada, sin sumar nada](img/hocentros-es.png)

- **Engranes de 20 DP:** suma 0.076 mm (0.003") a la distancia calculada. Nunca restes: se atoran.
- **Bandas:** usa la distancia calculada, sin sumar.

<!-- vista: detalle -->

| Entre centros | Suma | De dónde sale |
|---|---|---|
| Engranes de 20 DP | +0.076 mm (+0.003") | Foro: [6 personas](https://www.chiefdelphi.com/t/gear-spacing/165836). No es un estándar |
| Bandas | 0 | Foro: [Chief Delphi](https://www.chiefdelphi.com/t/chains-belts-and-gears-adders-spacing/386702). Fabricante: [WCP](https://docs.wcproducts.com/welcome/frc-build-system/belts-chain-and-gears/belts-and-pulleys) |

<!-- menu: Fuentes -->

## Qué tan seguro es cada dato

Leímos las fuentes el 31 de diciembre de 2026. Son medidas de otros: todavía no las comprobamos en piezas nuestras.

| Qué tan seguro | Cuáles |
|---|---|
| Muy seguro: varias fuentes dicen lo mismo | Orilla de 2 × D, separación de 3 × D, barreno de 4.98 mm, remaches, H7 y sus letras |
| Seguro, pero es costumbre de FRC | Cortar chico y rimar, engranes de 20 DP |
| Débil: haz una prueba | Barreno a presión del balero, tira de prueba, llenar uno sí y uno no |

### Para seguir

- [Corte láser de metal](../laser/index.md): qué puedes pedir y cómo mandar el archivo.
- [Lámina doblada](../lamina/index.md): qué tan lejos del doblez va un barreno.
- [Tornillos](../../tornillos/index.md): medidas, brocas, llaves y largo.
- [Seguridad al fabricar](../seguridad/index.md): antes de prender cualquier máquina.
