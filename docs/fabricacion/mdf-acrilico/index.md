# MDF y acrílico en láser: ranuras que sí entran

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/mdf-acrilico/)

Mide la lámina, mide lo que quema tu láser y usa la [calculadora](#ranura-y-pestana-que-entran). Aquí **t** es el grueso real de la lámina, medido con vernier. Todo está en milímetros y es para láser de CO2.

<!-- menu: Nunca al láser -->

## Lo que nunca entra al láser

<!-- vista: peligro -->

> **Nunca metas al láser** PVC, vinil, piel sintética, policarbonato (Lexan), ABS, unicel, fibra de vidrio, fibra de carbono ni un plástico que nadie sepa qué es. Unos dan gases venenosos y otros se incendian. No prendas el láser sin extracción de humo y nunca lo dejes solo mientras corta. La lista completa y qué hacer si hay fuego están en [Seguridad](../seguridad/index.md).

![No al láser: PVC y vinil, policarbonato, ABS, unicel, fibra de vidrio o de carbono, y un plástico sin nombre](img/mdnunca-es.png)

<!-- vista: no -->

- **PVC y vinil.** Dan cloruro de hidrógeno, un gas ácido venenoso. La piel sintética casi siempre es PVC.
- **Policarbonato.** Se quema y da humo tóxico. Córtalo con router, sierra o broca.
- **ABS.** Se derrite, se prende y da cianuro de hidrógeno, un gas venenoso.
- **Unicel y foam.** Son de lo que más incendios causa en un láser.
- **Fibra de vidrio o de carbono.** La resina que las une da humo tóxico.
- **Plástico sin nombre.** Sin etiqueta ni hoja de seguridad, no entra.

![Dos láminas transparentes iguales. La película de una dice PMMA, que es acrílico y sí entra. La otra dice PC, que es policarbonato y nunca entra](img/mdgemelos-es.png)

A simple vista son iguales. Lee la película o la factura, no adivines.

<!-- menu: Mide la lámina -->

## "3 mm" no mide 3 mm

![Una lámina de 3 mm puede medir de 2.8 a 3.2 en MDF, de 2.85 a 3.15 en acrílico extruido y de 2.3 a 3.7 en acrílico colado](img/mdtres-es.png)

### 2.8 a 3.2 | MDF

Casi siempre cerca, pero no exacto.

### 2.85 a 3.15 | Acrílico extruido

El más parejo. Cómpralo si vas a hacer ranuras.

### 2.3 a 3.7 | Acrílico colado

El que más cambia. Se graba blanco y se ve mejor.

### Las demás láminas

![Grueso real de láminas de 3, 6, 9 y 12 mm, a escala. La parte clara va del mínimo al máximo. El acrílico colado de 12 va de 10.4 a 13.6](img/mdgrueso-es.png)

A escala. La parte clara es lo que puede cambiar. Mide tu lámina en tres lugares y usa esa medida, no la de la etiqueta.

<!-- vista: detalle -->

| Material | 3 mm | 6 mm | 9 mm | 12 mm | De dónde sale |
|---|---|---|---|---|---|
| MDF | 2.8 a 3.2 | 5.8 a 6.2 | 8.8 a 9.2 | 11.8 a 12.2 | Fabricante: [Alfa Wood](https://en.alfawood.gr/files/technical/Alfa_Wood_Medium_Density_Fiberboard_en.pdf), que cita EN 324. El importado puede variar más |
| Acrílico extruido | 2.85 a 3.15 | 5.7 a 6.3 | Sin dato | 11.4 a 12.6 | Estándar: [ISO 7823-2](https://standards.iteh.ai/catalog/standards/iso/1faa389a-6ef7-4b9f-8848-17a8acb3fbee/iso-7823-2-2003), ±5 % |
| Acrílico colado | 2.3 a 3.7 | 5.0 a 7.0 | 7.7 a 10.3 | 10.4 a 13.6 | Estándar: ISO 7823-1, en la tabla de [ACRYLITE](https://www.acrylite.co/technology-center/cast-thickness-tolerance/) |

<!-- menu: Kerf -->

## Kerf: el ancho que quema el láser

![El láser quema una banda centrada en la línea que dibujas, mitad de cada lado. Con kerf de 0.2, una pieza de 40 sale de 39.8 y un hueco de 40 sale de 40.2](img/mdkerf-es.png)

La banda está exagerada para que se vea. Empieza con 0.2 mm y luego usa el tuyo.

![Para que la pieza salga de 40, dibuja 40.2. Para que el hueco salga de 40, dibuja 39.8](img/mdcompensa-es.png)

- **Por fuera, suma el kerf.** Contornos y pestañas.
- **Por dentro, réstalo.** Barrenos, huecos y ranuras.

### Mide el tuyo

![Dibuja 10 tiras en un marco, córtalas, empújalas a un lado y mide el hueco. 2.2 entre 11 cortes es 0.2](img/mdtiras-es.png)

1. **Dibuja 10 tiras juntas.** Van dentro de un marco. Son 11 líneas de corte. Ya está hecho: [DXF](../prueba/kerf.dxf) o [SVG](../prueba/kerf.svg).
2. **Corta.** Usa la misma lámina, potencia y velocidad que tu pieza.
3. **Empuja todas a un lado.** El hueco que queda junta los 11 cortes.
4. **Mide y divide entre 11.** Si el hueco mide 2.2, tu kerf es 0.2. Repítelo con las tiras giradas, porque puede cambiar.

<!-- vista: detalle -->

| Qué | Medida | De dónde sale |
|---|---|---|
| Kerf para empezar | 0.2 mm | Taller: [Ponoko](https://help.ponoko.com/en/articles/4442594-how-much-material-does-the-laser-burn-away). Universidad: [Stanford](https://bdml.stanford.edu/pmwiki/pmwiki.php/Main/AddingOffsetForKerf) |
| Kerf publicado en 3 mm | 0.1 a 0.45 mm | Universidad: [Carnegie Mellon](https://courses.ideate.cmu.edu/99-353/s2018a3/wp-content/uploads/2017/09/kerf_and_joins.pdf). Número débil: cambia con cada máquina |
| Pieza de 40 sin compensar | 39.8 mm | Taller: [Ponoko](https://help.ponoko.com/en/articles/4442594-how-much-material-does-the-laser-burn-away), con kerf de 0.2 |
| Hueco de 40 sin compensar | 40.2 mm | El mismo taller |
| Prueba con 10 tiras | 2.2 ÷ 11 = 0.2 mm | Método: [Ponoko](https://www.ponoko.com/blog/ponoko/figuring-out-kerf-for-precision-parts/). Los números son cuenta nuestra |

> Pregunta al taller: "¿ustedes compensan el kerf en MDF y acrílico?". Si dicen que no, lo haces tú en el dibujo. Si dicen que sí, dibuja la medida final.

<!-- menu: Calculadora -->

## Ranura y pestaña que entran

Escribe lo que mediste. Te dice qué dibujar.

![Ejemplo: lámina de 2.8, kerf de 0.2 y pestaña de 15 que desliza. Dibuja la ranura de 2.8 de ancho por 15.0 de largo y la pestaña de 15.2](img/mdranura-es.png)

<!-- vista: ranura -->

| Qué | Milímetros | De dónde sale |
|---|---|---|
| Grueso medido | 2.8 | Tu vernier |
| Kerf | 0.2 | Tu prueba de tiras |
| Pestaña que quieres | 15 | Tú la escoges |
| Desliza | +0.2 | Universidad: [Carnegie Mellon](https://courses.ideate.cmu.edu/16-223/f2022/text/reference/joinery.html). Una sola fuente |
| Justa | 0 | Universidad: [Pensilvania](https://medesign.seas.upenn.edu/index.php/Guides/LaserCuttingFits) |
| A presión, solo MDF | −0.1 | Universidad: [Pensilvania](https://medesign.seas.upenn.edu/index.php/Guides/LaserCuttingFits). Va de −0.1 a −0.2 |
| Ancho de la ranura, dibujado | 2.8 | Cuenta nuestra: grueso + holgura − kerf |
| Largo de la ranura, dibujado | 15.0 | Cuenta nuestra: pestaña + holgura − kerf |
| Pestaña, dibujada | 15.2 | Cuenta nuestra: pestaña + kerf |

El grueso de la pestaña no lo corta el láser, por eso ahí no lleva kerf. Corta primero una ranura y una pestaña en un sobrante de la misma lámina.

![Desliza: queda un huequito de cada lado. Justa: tocan. A presión: la pestaña es más grande que la ranura](img/mdajuste-es.png)

### +0.2 | Desliza

Entra con la mano. En acrílico usa siempre esta.

### 0 | Justa

Entra apretando con los dedos. Para MDF que vas a pegar.

### −0.1 a −0.2 | A presión

Solo MDF, porque se aplasta un poco. El acrílico no se aplasta: se rompe.

<!-- menu: Distancias -->

## Cuánto dejar entre cortes

![En lámina de 6 mm: 9 mm del borde del barreno a la orilla, barreno de 6 y 6 mm de puente entre dos cortes](img/mddist-es.png)

A escala, en lámina de 6 mm. La orilla se mide desde el borde del barreno, no desde el centro.

<!-- vista: detalle -->

| Lámina | Puente, 1 × t | Borde del barreno a la orilla, 1.5 × t | Barreno cómodo, 1 × t | Barreno mínimo, 0.5 × t |
|---|---|---|---|---|
| 3 mm | 3 mm | 4.5 mm | 3 mm | 1.5 mm |
| 6 mm | 6 mm | 9 mm | 6 mm | 3 mm |
| 9 mm | 9 mm | 13.5 mm | 9 mm | 4.5 mm |
| 12 mm | 12 mm | 18 mm | 12 mm | 6 mm |
| De dónde sale | Taller: [Sculpteo](https://info.sculpteo.com/hubfs/Material%20comparisons/Laser%20cutting%20materials%20design%20guidelines.pdf) y [Pololu](https://www.pololu.com/docs/0j24/3) | Taller: [SendCutSend](https://sendcutsend.com/materials/acrylic), para acrílico | Criterio nuestro, más seguro que el mínimo | Taller: [SendCutSend](https://sendcutsend.com/faq/what-are-best-practices-for-minimum-geometry/), regla general |

![Bien junto a mal: puente grueso contra uno quemado, barreno lejos de la orilla contra uno que rompió la orilla, y barreno del grueso de la lámina contra uno muy chico](img/mdreglas-es.png)

### 1 × t | Puente

Lo que queda entre dos cortes. Más angosto, se quema o se quiebra.

### 1.5 × t | Orilla

Más cerca, el tornillo rompe la orilla.

### 1 × t | Barreno

Es el diámetro. Más chico sale quemado y cónico. Para saber qué barreno lleva tu tornillo, ve [la tabla de brocas](../../tornillos/index.md#que-broca-usar).

<!-- menu: Acrílico -->

## Solo acrílico: que no se agriete

![Esquina interior cuadrada: ahí empieza la grieta. Con radio de 1.6 mm o más, no](img/mdesquina-es.png)

- **Mal:** en una esquina cuadrada empieza la grieta.
- **Bien:** radio de 1.6 mm o más. En ranuras, al menos 0.5.

![Acrílico de 6 mm con tornillo M5 en barreno de 6: 9 mm de material hasta la orilla, que son 12 mm desde el centro](img/mdtornillo-es.png)

A escala, con tornillo M5 en lámina de 6 mm. Hay dos reglas y ganas con la más grande. Aprieta solo hasta que la pieza ya no baile.

<!-- vista: detalle -->

| Regla | Medida | De dónde sale |
|---|---|---|
| Radio en esquinas interiores | 1.6 mm o más | Taller: [Pololu](https://www.pololu.com/docs/0j24/3) |
| Radio en ranuras | 0.5 mm o más | Taller: [Ponoko](https://www.ponoko.com/blog/how-to-make/how-to-make-laser-cut-interlocking-acrylic-designs/) |
| Del centro del barreno a la orilla | 1.5 × el diámetro del barreno. Con 6 mm son 9 | Fabricante: [ACRYLITE](https://www.acrylite.co/resources/fabrication-manuals/drilling-acrylite-acrylic-sheet) |
| Del borde del barreno a la orilla | 1.5 × t. Con 6 mm son 9 | Taller: [SendCutSend](https://sendcutsend.com/materials/acrylic) |
| Ejemplo M5, centro a orilla | 12 mm | Cuenta nuestra: 9 + 3, la que más pide |
| Barreno en pieza chica | Tornillo + 0.5 a 1 mm | Cuenta nuestra, de la regla de abajo |
| Barreno en panel grande | Tornillo + 5 mm por cada metro de panel | Fabricante: [PLEXIGLAS](https://www.zenit.cz/public/media/Plasty/Zenit_Montaz_Plasty_Plexiglas_EN.pdf), porque crece con el calor |
| Recocer, colado | 80 °C, t ÷ 3 horas y mínimo 2 | Fabricante: [PLEXIGLAS](https://www.zenit.cz/public/media/Plasty/Zenit_Montaz_Plasty_Plexiglas_Zpracovani_AJ.pdf) |
| Recocer, extruido | 70 °C, t ÷ 3 horas y mínimo 2 | El mismo fabricante |

![Agua y jabón suave sí. Alcohol, limpiavidrios y fijador de roscas líquido no: agrietan el acrílico](img/mdlimpia-es.png)

- **Agua y jabón suave.** Con un trapo que no raye.
- **Nada de alcohol ni acetona.** La orilla cortada con láser se llena de grietas.
- **Nada de limpiavidrios.** Hace lo mismo.
- **Nada de fijador líquido.** Usa tuerca de seguridad.

Recocer es calentar la pieza en un horno para quitarle tensión. Lo hace un mentor, antes de pegar, en un horno ventilado que no se use para comida y midiendo la temperatura. Se enfría despacio con el horno cerrado.

<!-- menu: Tuerca atrapada -->

## Une dos láminas con tornillo y tuerca

![Ranura en forma de T para M3: el canal del tornillo mide 3 de ancho y el hueco de la tuerca 5.5 por 2.4](img/mdtrampa-es.png)

A escala, para M3 en lámina de 3 mm. La tuerca no puede girar, así que aprietas con una sola llave. Dibuja estas medidas tal cual, sin restarles el kerf.

<!-- vista: detalle -->

| Tornillo | Canal del tornillo | Hueco de la tuerca | De dónde sale |
|---|---|---|---|
| M3 | 3 mm | 5.5 × 2.4 mm | Universidad: [York](https://uoy.atlassian.net/wiki/x/OYDcAg), en acrílico de 3 mm |
| M4 | 4 mm | 7 × 3.2 mm | La misma. Una sola fuente: prueba en un sobrante |
| M5 | 5 mm | 8 × 4 mm | La misma |

![Mete la tuerca de lado en la T, junta las dos láminas y mete el tornillo por la otra lámina](img/mdarma-es.png)

1. **Mete la tuerca.** Entra de lado en la T.
2. **Junta las láminas.** El barreno de una queda frente al canal de la otra.
3. **Atornilla suave.** En acrílico, redondea las esquinas de la T: ahí se rompe si aprietas de más.

<!-- menu: Cortar -->

## Al cortar: potencia y orden

![Lo más grueso que corta cada láser: 40 W, acrílico 6 y MDF 3. 60 W, acrílico 6 y MDF 3. 80 a 100 W, acrílico 9.5 y MDF 6. 130 W, acrílico 12 y MDF 6](img/mdpotencia-es.png)

Es una guía de lo más grueso que corta cada láser de CO2. Tu máquina manda: prueba en un sobrante.

<!-- vista: detalle -->

| Láser | Acrílico | MDF | De dónde sale |
|---|---|---|---|
| 40 W | 6 mm, lento y con orilla fea | 3 mm | Fabricante: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) |
| 60 W | 6 mm | 3 mm. El de 6, solo si tu prueba sale | Fabricantes: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) dice que 6 no, [Trotec](https://www.troteclaser.com/en/resources/faqs/optimal-laser-power) dice que sí |
| 80 a 100 W | 9.5 mm | 6 mm | Fabricante: [Thunder Laser](https://www.thunderlaserusa.com/knowledge/parameter-comparison) |
| 130 W | 12 mm | 6 mm | Fabricantes: los mismos. El 12 sale de la regla de abajo |
| Orilla bonita en acrílico | 10 W por cada mm | No aplica | Fabricante: [Trotec](https://www.troteclaser.com/en/resources/faqs/optimal-laser-power) |
| MDF de 9 y 12 | No aplica | Pregunta al taller | Fabricante: [Trotec](https://troteclaser.com/en/laserable-materials/laser-cutting-mdf) dice que hasta 15 mm. Número débil |
| MDF de 18 | No aplica | Router | No encontramos quien lo corte con láser |

![Primero graba, luego corta los barrenos y las ranuras, y al final el contorno](img/mdorden-es.png)

1. **Graba.** Texto y logos, con la lámina todavía completa.
2. **Corta lo de adentro.** Barrenos y ranuras.
3. **Corta el contorno al final.** Si va primero, la pieza se mueve y los barrenos salen chuecos.

<!-- menu: MDF -->

## Solo MDF: para probar rápido

![MDF: sirve para prototipos, se hincha con agua y su polvo se aspira](img/mdsolo-es.png)

### Prototipos

Prueba forma, barrenos y alcance antes de gastar aluminio. También sirve para plantillas.

### No lo mojes

Absorbe agua, se hincha y pierde fuerza.

### Humo y polvo

Su pegamento da humo dañino: algunas escuelas no lo dejan cortar. Pregunta antes. Al lijar, usa aspiradora y la mascarilla que dice [Seguridad](../seguridad/index.md).

### Se dobla con cortes

![MDF de 3 mm con filas de cortes alternados. Doblado a 90 grados, el radio de adentro es de 44 mm o más](img/mdbisagra-es.png)

Filas de cortes cortos, cada una recorrida media línea. Es un detalle de prototipo, no de robot.

| Qué | Medida | De dónde sale |
|---|---|---|
| Radio de adentro, MDF de 3 mm a 90° | 44 mm o más | Una cuenta de [defproc](https://www.defproc.co.uk/analysis/lattice-hinge-design-minimum-bend-radius/), sin prueba. Es el número más débil de la página |

<!-- menu: Cuál uso -->

## Qué material para qué

No encontramos una regla de FRC que prohíba el acrílico. Es consejo de guías y de equipos: [Game Manual 0](https://game-manual-0.readthedocs.io/en/stable/docs/materials-guide.html) y [The Blue Alliance](https://blog.thebluealliance.com/2018/12/27/crash-course-frc-materials-suppliers/).

![MDF para el prototipo, acrílico para exhibir y policarbonato en el robot, cortado con router](img/mdmaterial-es.png)

### MDF para el prototipo

Barato y rápido. En el robot se rompe en el peor momento.

### Acrílico para exhibir

Letreros, vitrinas y cajas que nadie golpea. Con un golpe se hace pedazos filosos.

### Policarbonato en el robot

Se dobla y no se rompe. Con router, sierra o broca, nunca con láser. El nuestro es de 6 mm, según nuestras variables de Onshape.

<!-- menu: Sigue -->

## Para seguir

Fuentes leídas el 31 de diciembre de 2026. Todavía no hemos probado estas medidas en un láser nuestro.

- [Seguridad al fabricar](../seguridad/index.md): qué no entra al láser y qué hacer si hay fuego.
- [Láser en metal](../laser/index.md): tolerancias y distancias para aluminio y acero.
- [Barrenos y ajustes](../barrenos/index.md): tornillos, remaches y baleros.
- [Materiales aprobados y prohibidos](https://fablab.cs.washington.edu/wp-content/uploads/2023/02/Laser-Cutter-Approved-Materials-2022.12.29.pdf): la lista de la Universidad de Washington. En inglés.
- [Policarbonato, de REV](https://docs.revrobotics.com/ion-build/structure/polycarbonate-sheet): cómo cortarlo y por qué no con láser. En inglés.
- [Limpiar acrílico, de PLEXIGLAS](https://www.trinseo.com/solutions/acrylic-extruded-sheets/fabrication-guidelines-faqs): agua, jabón y nada de solventes. En inglés.
- [Loctite 243](https://datasheets.tdx.henkel.com/LOCTITE-243-SG-en_GL.pdf): por qué el fijador líquido agrieta el plástico. En inglés.
