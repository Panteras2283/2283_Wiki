# Lámina doblada: que no se rompa ni quede corta

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/lamina/)

En esta página, **t** es el grueso real de tu lámina (mídelo) y **R** es el radio por dentro del doblez.

<!-- menu: Ceja mínima -->

## 10 mm: nuestra ceja (flange) mínima

![Pieza doblada de aluminio de 1.63 mm, calibre 14. La ceja mide 10 mm o más, medida por fuera: de la cara de afuera a la orilla](img/doceja-es.png)

Es la regla del equipo para nuestra lámina de aluminio de 1.63 mm (calibre 14). Dibuja cada ceja de 10 mm o más, medida por fuera.

![Bien: la ceja de 10 mm se apoya en los dos lados del dado en V. Mal: una ceja muy corta se cae dentro de la V](img/dodado-es.png)

- **Bien:** la lámina se apoya en los dos lados de la V hasta el final.
- **Mal:** la ceja es muy corta, se cae en la V y sale chueca.

### Si la lámina es más gruesa, 10 mm no alcanzan

![Ceja mínima que piden los talleres, a escala: 8.5 mm en lámina de 1.6, 12 en 2.3, 14 en 3.2, 22 en 4.8 y 35 en 6.35. La línea de 10 mm solo cubre la de 1.6. Una dobladora de mano pide 25 mm](img/dobarras-es.png)

Tus 10 mm cubren nuestra lámina. De 2.3 mm para arriba, o en una dobladora de mano, haz la ceja más larga. Pregunta qué abertura de dado (V) usan: con una de 16 mm, hasta nuestra lámina pide 11.

<!-- vista: detalle -->

| Lámina | Ceja mínima, por fuera | ¿Alcanzan 10 mm? | De dónde sale |
|---|---|---|---|
| Nuestra, 1.63 mm | 10 mm | Sí | Equipos FRC: regla nuestra |
| 1.6 mm | 8.5 mm | Sí, con dado V de 12 mm o menos | Taller de corte: [tabla de SendCutSend](https://sendcutsend.com/bending-calculator/) y [Xometry](https://xometry.pro/en-eu/articles/sheet-metal-bending-design-tips/), la que pide más |
| 2.3 mm | 12 mm | No en todos | Las mismas dos. SendCutSend acepta 8.3 porque usa un dado chico |
| 3.2 mm | 14 mm | No | Las mismas dos, con margen |
| 4.8 mm | 22 mm | No | Las mismas dos, entre medidas |
| 6.35 mm | 35 mm | No | Taller de corte: SendCutSend, redondeada hacia arriba |
| Dobladora de mano | 25 mm (1") | No | Fabricante: [Tennsmith](https://www.conklinmetal.com/wp-content/uploads/2019/04/Tennsmith-Box-and-Pan-Hand-Brake-Spec-Sheet.pdf) |

<!-- menu: Qué aluminio -->

## Dobla 5052, nunca 6061

![Bien: el aluminio 5052-H32 dobla parejo. Mal: el 6061-T6 se agrieta por fuera del doblez](img/domat-es.png)

- **5052-H32:** el que se dobla. Úsalo en toda pieza con dobleces.
- **6061-T6:** para placas planas. Si lo doblas, se agrieta por fuera, donde más se estira.

<!-- vista: peligro -->

> **No dobles 6061-T6.** Se puede agrietar antes de llegar a 90° y romperse después, ya en el robot. No lo calientes con soplete para ablandarlo: el aluminio no cambia de color antes de derretirse y el doblez queda más débil. Lee [Seguridad](../seguridad/index.md).

<!-- vista: peligro -->

> **La dobladora aplasta dedos.** La prensa dobladora la usa solo un mentor capacitado, y tú te quedas lejos: la lámina sube de golpe al doblarse. Usa lentes, y guantes solo para cargar la lámina. Lima todas las orillas. Lee [Seguridad](../seguridad/index.md).

<!-- vista: detalle -->

| Aluminio | ¿Se dobla? | De dónde sale |
|---|---|---|
| 5052-H32 | Sí | Taller de corte: [SendCutSend lo recomienda](https://sendcutsend.com/blog/6061-t6-aluminum-laser-cutting-service/) en vez de 6061 |
| 6061-T6 | No: se agrieta | Taller de corte: el mismo. Foro: [equipos de FRC](https://www.chiefdelphi.com/t/which-kind-of-aluminum-is-a-good-choice/145519) dicen lo mismo |

<!-- menu: Radio -->

## El radio se mide por dentro

![Radio por dentro en aluminio 5052, a escala: 1.6 mm en lámina de 1.6, 2.3 en 2.3, 3.2 en 3.2, 7.1 en 4.8 y 9.5 en 6.35](img/doradio-es.png)

R es el círculo que cabe en la esquina de adentro. Mientras más gruesa la lámina, más grande el radio.

![Misma lámina de 1.6 mm en cuatro materiales. 5052: radio de 1.6 mm. Acero suave: 1.6 mm. Inoxidable: 2.4 mm. 6061-T6: 5.6 mm, y aun así puede agrietarse](img/doradmat-es.png)

> Usa estos radios para acomodar barrenos y alivios. Cada taller dobla con el suyo: pregúntalo, y ese es el que escribes en Onshape.

<!-- vista: detalle -->

| Material y lámina | R mínimo para diseñar | De dónde sale |
|---|---|---|
| 5052-H32, 1.6 mm | 1.6 mm (1 × t) | Fabricante: [United Aluminum](https://unitedaluminum.com/?p=859) |
| 5052-H32, 2.3 mm | 2.3 mm (1 × t) | Fabricante: la misma tabla, entre dos medidas |
| 5052-H32, 3.2 mm | 3.2 mm en un taller, 4.8 mm si la doblas en la escuela | Taller de corte: [SendCutSend](https://sendcutsend.com/bending-calculator/). Fabricante: [United Aluminum](https://unitedaluminum.com/?p=859) pide 1.5 × t |
| 5052-H32, 4.8 mm | 7.1 mm (1.5 × t) | Cuenta nuestra, con la regla de 3.2 mm |
| 5052-H32, 6.35 mm | 9.5 mm (1.5 × t) | Cuenta nuestra. Fabricante: [Aircraft Spruce](https://www.aircraftspruce.com/pdf/2026Individual/Cat26041.pdf) da hasta 1.5 × t |
| Aluminio 3003-H14 | 1 × t | Fabricante: [United Aluminum](https://unitedaluminum.com/?p=859) |
| Acero suave | 1 × t | Taller de corte: [Fictiv](https://blog.fictiv.com/specifications/sheet-metal) |
| Inoxidable | 1.5 × t | Taller de corte: [Fictiv](https://blog.fictiv.com/specifications/sheet-metal). Dato débil: sin tabla de fabricante |
| 6061-T6 y T651, si no hay de otra | 5.6 mm en 1.6; 8 mm en 2.3; 12.7 mm en 3.2 | Fabricante: [BIKAR](https://www.bikar.com/fileadmin/Unterlagen_BIKAR/Unterlagen_BIKAR_eng/6061-complete-en.pdf). Dato débil: dobla antes una tira de prueba, a través de la fibra |

<!-- menu: Barrenos -->

## Barrenos: 4 × t hasta la línea de doblez

![Lámina plana y pieza doblada lado a lado. En la plana, de la orilla del barreno a la línea de doblez hay 4 veces el grueso o más. Al doblar, esa línea queda a la mitad de la curva](img/dolinea-es.png)

Mide en la pieza **plana**: de la **orilla** del barreno, no del centro, a la línea de doblez. En lámina de 1.6 mm son 6.4 mm. Sirve con radios de hasta 1.5 × t. Con uno más grande, deja 2.5 × t + R desde la cara de adentro de la otra ceja.

![Bien: barreno lejos del doblez, queda redondo. Mal: barreno pegado al doblez, queda como huevo](img/dohuevo-es.png)

- **Lejos:** el barreno queda redondo.
- **Pegado:** se estira hacia el doblez y el tornillo ya no asienta.

### Las ranuras piden más

![Ranura paralela al doblez. De la cara de adentro de la otra ceja a la orilla de la ranura: 4 veces el grueso más el radio. Es lo mismo que 4 veces el grueso desde donde empieza la curva](img/doranura-es.png)

Una ranura (slot) larga y paralela al doblez se abre más fácil. Aquí la medida es en la pieza **doblada**, desde la cara de adentro. Con 1.6 mm y R de 1.6 son 8 mm.

<!-- vista: detalle -->

| Medida | Mínimo | De dónde sale |
|---|---|---|
| Orilla del barreno a la línea de doblez, en plano | 4 × t | Taller de corte: [Protolabs](https://www.protolabs.com/media/ep0j4h0j/pl_sm_design_essentials_en.pdf) |
| Orilla del barreno a la cara de adentro, con radio grande | 2.5 × t + R | Universidad: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm). Taller de corte: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| La de 4 × t en 1.6, 2.3 y 3.2 mm | 6.4, 9.2 y 12.8 mm | Cuenta nuestra |
| Orilla de la ranura a la cara de adentro, ya doblada | 4 × t + R | Taller de corte: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/). Universidad: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm), sin fecha |
| La ranura en 1.6 mm con R de 1.6 | 8 mm | Cuenta nuestra |

<!-- menu: Alivio -->

## Alivio donde termina el doblez

![Pieza plana con un corte a cada lado de la ceja. Ancho: el grueso o más, mínimo 1.5 mm. Fondo desde la línea de doblez: grueso más radio más 0.5 mm. En lámina de 1.6 mm son 3.7 mm](img/doalivio-es.png)

Si la ceja no va de lado a lado, haz un corte a cada lado de ella. Mide el fondo desde la línea de doblez.

![Bien: con alivio, la esquina sale limpia. Mal: sin alivio, el metal se rasga en las dos puntas del doblez](img/dorasga-es.png)

- **Con alivio:** la esquina sale limpia.
- **Sin alivio:** el metal se rasga en las puntas del doblez.

<!-- vista: detalle -->

| Alivio | Medida | De dónde sale |
|---|---|---|
| Ancho | t o más, mínimo 1.5 mm | Taller de corte: [Xometry](https://xometry.pro/en-eu/articles/sheet-metal-bending-design-tips/). Universidad: [eFunda](https://www.efunda.com/processes/metal_processing/stamping_forming.cfm) da el mínimo |
| Fondo, desde la línea de doblez | t + R + 0.5 mm | Taller de corte: [SendCutSend](https://sendcutsend.com/blog/guide-to-designing-bend-reliefs) |
| Fondo en 1.6 mm con R de 1.6 | 3.7 mm | Cuenta nuestra |

<!-- menu: Canal U -->

## Canal U, dobladillo y Z

![Canal U: la base por dentro mide 2 veces la altura de la ceja o más](img/docanal-es.png)

Haz la base, por dentro, de al menos el doble de la altura de la ceja.

![Bien: con base de 2 a 1 la primera ceja libra el punzón. Mal: con ceja tan alta como la base, choca con el punzón](img/dochoca-es.png)

- **Base ancha:** la primera ceja sube y libra el punzón.
- **Base angosta:** la primera ceja choca con el punzón antes de llegar a 90°.

### Dobladillo y Z

![Dobladillo abierto: hueco por dentro de t o más y regreso de 4 veces t o más, nunca en 6061. Z: escalón de 10 mm o más en lámina de 1.6 mm](img/dopliega-es.png)

El dobladillo quita el filo de una orilla. La Z necesita un escalón tan largo como una ceja, para apoyarse en el dado. No todos los talleres los hacen: pregunta.

<!-- vista: detalle -->

| Forma | Medida | De dónde sale |
|---|---|---|
| Canal U, base por dentro | 2 × la altura de la ceja | Taller de corte: [SendCutSend](https://sendcutsend.com/guidelines/bending/) y [Protolabs](https://www.protolabs.com/media/ep0j4h0j/pl_sm_design_essentials_en.pdf) |
| Dobladillo, hueco por dentro | t o más | Taller de corte: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| Dobladillo, regreso | 4 × t o más | Taller de corte: [HLH](https://hlhrapid.com/knowledge/design-guide-sheet-metal-bending/) |
| Z, escalón | La ceja mínima: 10 mm en 1.6 mm | Cuenta nuestra, con la regla de la ceja. Dato débil: confírmalo con tu taller |

<!-- menu: Exactitud -->

## Qué tan exacto sale un doblez

![Tolerancias: el ángulo sale a 90 grados más o menos 1. De la orilla al doblez, más o menos 0.4 mm. A través de dos dobleces, más o menos 0.8 mm](img/doexacto-es.png)

- **El ángulo:** ±1°.
- **De la orilla a un doblez:** ±0.4 mm.
- **A través de dos dobleces:** ±0.8 mm. Cada doblez más suma ±0.4 mm.

![Bien: los dos barrenos en la misma cara, salen como los corta el láser. Mal: un barreno a cada lado de dos dobleces, se mueven más o menos 0.8 mm](img/doagrupa-es.png)

- **Misma cara:** los barrenos salen tan exactos como el corte.
- **Con dobleces en medio:** la distancia cambia de una pieza a otra. Haz ranuras o taládralos ya doblado.

<!-- vista: detalle -->

| Medida | Tolerancia | De dónde sale |
|---|---|---|
| Ángulo | ±1° | Taller de corte: [SendCutSend](https://sendcutsend.com/guidelines/bending/) y [Protolabs](https://protolabs.com/services/sheet-metal-fabrication/design-guidelines) |
| Orilla a un doblez | ±0.4 mm | Taller de corte: [SendCutSend](https://sendcutsend.com/guidelines/bending/) |
| A través de dos dobleces | ±0.8 mm | Taller de corte: [SendCutSend](https://sendcutsend.com/blog/the-ultimate-guide-to-sheet-metal-plastic-bending/) |
| Cada doblez extra | +0.4 mm | Taller de corte: la misma guía |

<!-- menu: Fibra -->

## La fibra y el regreso

![Bien: la línea de doblez cruza la fibra de la lámina. Mal: la línea va a lo largo de la fibra y se agrieta](img/dofibra-es.png)

- **Cruza la fibra:** las rayas de la lámina atraviesan la línea de doblez.
- **A lo largo de la fibra:** se agrieta más fácil.

### El metal regresa un poco

![Al soltar la lámina, el doblez de 90 grados se abre entre 1.5 y 2.5 grados. El dibujo lo exagera](img/doregresa-es.png)

Dibuja 90°: el taller ya lo compensa. Si doblas tú, haz una tira de prueba y pásate lo que se abra.

<!-- vista: detalle -->

| Qué | Valor | De dónde sale |
|---|---|---|
| Fibra | Dobla a través de ella | Fabricante, revista técnica: [The Fabricator](https://www.thefabricator.com/article/bending/strategies-for-bending-6061-t6-aluminum) |
| Regreso en 5052, con R igual a t | 1.5° a 2.5° | Fabricante, revista técnica: [The Fabricator](https://www.thefabricator.com/article/bending/bending-basics-the-hows-and-whys-of-springback-and-springforward). Dato débil: una sola fuente |

<!-- menu: Largo plano -->

## Cuánto mide la lámina plana

![Ejemplo en 5052 de 1.6 mm: lados de 50 y 30 mm por fuera. Plana mide 50 más 30 menos 2.44, igual a 77.6 mm. La línea de doblez queda a 48.8 mm de la punta del lado de 50](img/doplana-es.png)

Suma los dos lados por fuera y resta lo que la esquina cuenta de más. En este ejemplo son 2.44 mm, con el R de 0.89 mm y el K de 0.42 de un taller real.

### En Onshape no haces la cuenta

![Qué escribir en Onshape. Thickness: #AlSheetg14. Bend radius: el R de tu taller. K Factor: el de tu taller, o 0.42 en aluminio; Onshape trae 0.45. Largo de la ceja: #MinFlange o más](img/doonshape-es.png)

1. **Grueso:** escribe `#AlSheetg14`, la variable del equipo para 1.63 mm (0.0641").
2. **R y K:** los de tu taller, no los de nuestra tabla: con un R que no es el real, la plana sale de otro largo. Sin K, usa 0.42 en aluminio.
3. **Ceja:** `#MinFlange` o más. Revisa que la variable diga 10 mm y mide por fuera.

<!-- vista: detalle -->

| Lados de 50 y 30 mm, 5052 | Se resta | Plana | Línea de doblez, desde la punta de 50 | De dónde sale |
|---|---|---|---|---|
| 1.6 mm | 2.44 mm | 77.6 mm | 48.8 mm | Cuenta nuestra. Lo que se resta: [SendCutSend](https://sendcutsend.com/bending-calculator/), taller de corte |
| 2.3 mm | 3.61 mm | 76.4 mm | 48.2 mm | Cuenta nuestra, misma tabla |
| 3.2 mm | 5.49 mm | 74.5 mm | 47.3 mm | Cuenta nuestra, misma tabla |

K dice a qué profundidad del grueso el metal ni se estira ni se encoge. El valor que trae Onshape está en su [ayuda](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm), de fabricante. El 0.42 es de la tabla de SendCutSend, taller de corte.

<!-- menu: Tabla 5052 -->

## Todo para 5052, por grueso

Medidas en mm, tomadas como en los dibujos de arriba. Las fuentes están en cada sección.

| Lámina | R | Ceja mínima | Barreno a línea | Alivio: ancho | Alivio: fondo | De dónde sale |
|---|---|---|---|---|---|---|
| 1.6 | 1.6 | 10 (taller: 8.5) | 6.4 | 1.6 | 3.7 | Fabricante, taller y cuenta nuestra |
| 2.3 | 2.3 | 12 | 9.2 | 2.3 | 5.1 | Fabricante, taller y cuenta nuestra |
| 3.2 | 3.2 (escuela: 4.8) | 14 | 12.8 | 3.2 | 6.9 (escuela: 8.5) | Fabricante, taller y cuenta nuestra |
| 4.8 | 7.1 | 22 | 19.2 | 4.8 | 12.4 | Taller y cuenta nuestra |
| 6.35 | 9.5 | 35 | 25.4 | 6.4 | 16.4 | Taller y cuenta nuestra |

> En una dobladora de mano, toda ceja mide 25 mm o más, sin importar el grueso. El fondo del alivio usa el R de esta tabla: si tu taller usa otro R, súmalo de nuevo.

<!-- menu: Sigue -->

## Fuentes y para seguir

Leímos las fuentes el 31 de diciembre de 2026. Son guías de talleres, tablas de fabricantes y foros: no leímos ninguna norma pagada. Todavía no medimos estos números en piezas del equipo, así que el taller que dobla tu pieza tiene la última palabra.

- [Guía de doblado de SendCutSend](https://sendcutsend.com/guidelines/bending/): mínimos y tolerancias de un taller. En inglés.
- [Errores comunes al diseñar lámina](https://sendcutsend.com/blog/7-common-mistakes-when-designing-for-sheet-metal-bending/): siete, con su solución. En inglés.
- [Lámina en Onshape](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm): qué hace cada campo. En inglés.
- [Barrenos y ajustes](../barrenos/index.md): distancia a la orilla, remaches y baleros.
- [Corte láser en metal](../laser/index.md): qué revisar antes de mandar tu archivo.
- [Al taller, desde Onshape](../../onshape/taller/index.md): cómo sacar el DXF, el plano y la lámina.
- [Seguridad al fabricar](../seguridad/index.md): antes de tocar cualquier máquina.
