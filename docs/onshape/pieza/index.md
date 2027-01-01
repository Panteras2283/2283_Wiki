# Tu primera pieza: una placa de motor

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/onshape/pieza/)

Vas a hacer una placa como las de un robot de verdad: sujeta un motor Kraken X60 a un tubo de 2 x 1 pulgadas.

<!-- menu: El plano -->

## Lo que vas a hacer

![La placa terminada, atornillada a un tubo de 2 x 1, con el motor detrás](img/piezaidea-es.png)

### Las medidas

![Plano de frente: base de 4 por 1 in, centro del motor a 2 in del lado y 2.375 in de abajo, arriba un círculo de 2.5 in, agujero de 1.25 in, seis agujeros de 0.196 in en un círculo de 2 in y cuatro en la base](img/piezaplano-es.png)

Este contorno es un ejercicio nuestro. Las medidas del motor vienen de FRCDesign.org y de WCP, la marca del Kraken.

<!-- vista: detalle -->

| Parte | Medida |
|---|---|
| Base | 4 in de ancho (101.6 mm), 1 in de alto (25.4 mm) |
| Centro del motor | a 2 in del lado (50.8 mm) y a 2.375 in de abajo (60.3 mm) |
| Círculo de arriba | 2.5 in (63.5 mm) |
| Agujero del centro | 1.25 in (31.75 mm) |
| Agujeros del motor | 6 de 0.196 in (5 mm), en un círculo de 2 in (50.8 mm), cada 60° |
| Agujeros de la base | 4 de 0.196 in (5 mm), a 0.5 in de abajo, y a 0.5, 1.5, 2.5 y 3.5 in del lado |
| Grosor | 0.25 in (6.35 mm) |

Un agujero de 0.196 in deja pasar un tornillo #10. Mira [Tornillos](../../tornillos/index.md).

### El Kraken tiene un hueco

![A la izquierda, un agujero de la placa cae donde el motor no tiene agujero. A la derecha, con el motor girado, coinciden los seis](img/piezakraken-es.png)

El Kraken tiene once agujeros, uno cada 30°. Falta el número doce. Si un agujero de tu placa cae ahí, gira el motor un lugar.

<!-- menu: Boceto -->

## Dibuja la silueta

Un boceto (**Sketch**) es un dibujo plano. Escribe cada medida en cuanto dibujes: así la forma no se te tuerce después.

![Nueve pasos: crear el documento, unidades, plano Front, rectángulo, círculo, dos líneas tangentes, cortar lo que sobra, agujero del centro y revisar todas las medidas](img/piezaboceto-es.png)

1. **Crea un documento.** Haz clic en **Create**, **Document**, y ponle nombre.
2. **Ponlo en pulgadas.** Abre el menú del documento, **Workspace units**, y escoge **Inch**.
3. **Empieza un boceto.** Presiona `Shift` + `S` y escoge el plano **Front**. Luego `N` para verlo de frente.
4. **Haz la base.** Presiona `G`. Haz clic en el origen, el punto del centro, y luego arriba a la derecha. Presiona `D`, escoge cada lado y escribe 4 y 1.
5. **Haz el círculo del motor.** Presiona `C`. Va arriba de la base. Con `D`, ponle 2.5 al círculo, y deja su centro a 2 in del lado izquierdo y a 2.375 in de abajo.
6. **Une los lados.** Con `L`, traza una línea de cada esquina de arriba al lado de afuera del círculo, en la parte alta. Presiona `Esc` después de cada una. Escoge la línea y el círculo y presiona `T`: quedan tangentes, o sea, se tocan sin cruzarse.
7. **Quita lo que sobra.** Con `M`, haz clic en la parte de abajo del círculo. Luego escoge la línea de arriba de la base y presiona `Q`: se vuelve guía y ya no parte la pieza en dos.
8. **Haz el agujero del centro.** Con `C`, empieza en el centro del círculo grande. Con `D`, ponle 1.25.
9. **Revisa las medidas.** Son seis: 4, 1, 2, 2.375, 2.5 y 1.25. Todo debe estar negro. Si algo sigue azul, le falta una.

> Si te equivocas, `Ctrl` + `Z` lo deshace.

<!-- menu: Colores -->

## Los colores te hablan

![Azul: se mueve. Negro: ya está fija. Rojo: una regla de más. Con relleno está cerrada, sin relleno está abierta](img/piezacolores-es.png)

- **Azul:** todavía se mueve. Le falta una medida.
- **Negro:** ya está fija.
- **Rojo:** hay dos medidas que se contradicen. Quita una.
- **Relleno gris:** la forma está cerrada. Si no se rellena, hay un hueco en la orilla.

<!-- menu: Grosor -->

## Dale grosor y agujeros

![Cinco pasos: Extrude de 0.25 in, cinco puntos en la cara, Hole en los cuatro de la base, otro Hole para el motor, y repetirlo seis veces](img/piezagrosor-es.png)

1. **Dale grosor.** Presiona `Shift` + `E`: es **Extrude** (extruir). Escoge la zona gris, sin el círculo del centro. Pon **Solid**, **New** y 0.25 in.
2. **Marca dónde van los agujeros.** Haz otro boceto en la cara de la placa. Ahí, `Shift` + `S` pone puntos. Pon 4 en la base y solo 1 del motor: a 2 in del lado y a 3.375 in de abajo. Ponles medida a los cinco con `D`.
3. **Haz los de la base.** Abre **Hole** (agujero) y escoge los 4 puntos, uno por uno. Pon **Simple**, **Clearance**, **Inch**, **#10** y **Through all**, que cruza toda la placa. El diámetro debe decir 0.196 in. Si no, prueba **Close** en **Fastener fit**.
4. **Haz el del motor.** Abre otro **Hole**, igual, solo con ese punto. Va aparte para poder repetirlo.
5. **Repítelo 6 veces.** Abre **Circular pattern** (patrón circular), escoge **Feature** y el segundo **Hole**. Como eje, escoge el agujero del centro. Pon 6.

> ¿Por qué **Hole** y no un círculo? Porque al ensamblar, los tornillos leen de ahí su medida.

<!-- menu: Peso -->

## Nombre, material y peso

![Cambiar el nombre con Shift N, escoger aluminio 6061 con Assign material y ver el peso, 0.23 lb](img/piezapeso-es.png)

1. **Ponle nombre.** Escoge la pieza en la lista, presiona `Shift` + `N` y escribe “Placa de motor”.
2. **Dile de qué es.** Clic derecho en la pieza, **Assign material** (material), y busca aluminio 6061.
3. **Pésala.** Abre **Mass properties** (peso), abajo a la derecha. Debe decir cerca de 0.23 lb (106 g).

Ese peso lo calculamos con las medidas de esta placa y aluminio de 2.70 g/cm³. Si el tuyo es muy distinto, revisa el grosor y los agujeros.

> Sin material, Onshape cuenta la pieza como si pesara cero.

<!-- menu: Cámbiala -->

## Cámbiala con un número

Una variable es un número con nombre. La cambias una vez y todo lo que la usa cambia solo.

![Crear la variable thickness con 0.25 in, escribir #thickness en Extrude, y cambiarla a 0.125 in para tener una placa más delgada](img/piezavar-es.png)

1. **Créala.** Abre **Variable**, escribe el nombre `thickness` (grosor) y el valor 0.25 in. En la lista de pasos, súbela arriba de **Extrude**.
2. **Úsala.** Abre el **Extrude** y escribe `#thickness` en lugar de 0.25 in.
3. **Cámbiala.** Pon 0.125 in en la variable. La placa se adelgaza y sus agujeros siguen bien. Ahora pesa la mitad, y el tornillo del motor también se acorta: de 0.5 in a 0.375 in. El agujero del Kraken solo tiene 0.25 in de fondo.

### Las variables del equipo

![Tabla Panteras Variables: AlSheetg14 0.0641 in, PcSheet6mm 0.2362 in, MinFlange 0.3937 in y StandoffDiameter 0.4375 in](img/piezatabla-es.png)

El equipo ya tiene una tabla en su documento **Panteras Standards**. Se llama **Panteras Variables** y es un **Variable Studio**, una pestaña llena de variables. Así todos usamos los mismos números. Estos son algunos:

<!-- vista: detalle -->

| Nombre | Valor | Qué es |
|---|---|---|
| `#AlSheetg14` | 0.0641 in (1.63 mm) | Grosor de la lámina de aluminio calibre 14 |
| `#PcSheet6mm` | 0.2362 in (6 mm) | Grosor de la lámina de policarbonato |
| `#MinFlange` | 0.3937 in (10 mm) | El doblez más corto que usa el equipo en lámina |
| `#StandoffDiameter` | 0.4375 in (11.1 mm) | Diámetro del separador |

### Úsalas en tu documento

![Crear un Variable Studio con el botón de más, insertar el del equipo, marcar la casilla de abajo y escribir #AlSheetg14 en Extrude](img/piezaestudio-es.png)

1. **Crea la pestaña.** Haz clic en el **+** de abajo a la izquierda y escoge **Create Variable Studio**.
2. **Trae la tabla.** Haz clic en **Insert Variable Studio**, luego en **Other documents**, y busca la del equipo. Ese documento debe tener una versión guardada.
3. **Marca la casilla de abajo.** Con ella, las variables funcionan en tus piezas y ensambles.
4. **Escribe el nombre.** Por ejemplo, `#AlSheetg14` en el grosor de tu **Extrude**. Respeta las mayúsculas.

<!-- menu: Errores -->

## Si algo no sale

![Un hueco en la orilla, un boceto azul que se mueve, una medida de más, un agujero que no corta por Merge scope, y una placa de 4 mm junto a una de 4 in](img/piezaerrores-es.png)

- **Extrude no deja escoger nada:** hay un hueco en la orilla. Acércate a las esquinas y une las puntas.
- **Se mueve al arrastrarla:** está azul. Ponle la medida que falta.
- **Se puso roja después de una medida:** esa sobra. Bórrala.
- **El agujero no corta:** en **Hole**, agrega tu placa en **Merge scope**, la lista de piezas que corta.
- **Salió 25 veces más grande o más chica:** es la unidad. Escribe `in` o `mm` después del número.

<!-- menu: Practica -->

## Ahora tú

![Una escuadra que une dos tubos, la misma placa con un signo de pregunta, y un separador hecho con dos círculos](img/piezapractica-es.png)

- **Una escuadra:** un triángulo con agujeros que une dos tubos.
- **La misma placa, sin ver los pasos:** solo con el plano de arriba.
- **Un separador:** un círculo dentro de otro, y **Extrude**.

<!-- menu: Sigue -->

## Para seguir

- [Tu primer ensamble](../ensamble/index.md): une tu placa con el tubo y el motor.
- [Al taller](../taller/index.md): saca el archivo para cortarla.
- [Motores](../../electronica/motores/index.md): los que usa el equipo.
- [CAD Basics](https://learn.onshape.com/learning-paths/introduction-to-cad): el curso oficial para empezar de cero. Gratis, en inglés.
- [CAD for Robotics](https://learn.onshape.com/learning-paths/cad-for-robotics): el curso oficial para equipos de robótica. Gratis, en inglés.
- [Etapa 1A de FRCDesign.org](https://www.frcdesign.org/learning-course/): tubos, placas y ensambles de FRC. En inglés.

Revisado el 31 de diciembre de 2026 en la ayuda y las páginas públicas de Onshape. No probamos cada clic: si un botón cambió de lugar, avísanos.

- [Placa de motor de FRCDesign.org](https://www.frcdesign.org/learning-course/stage1/1a/section2-exercise4/): de ahí vienen 1.25, 2, 2.5 y 0.196 in. En inglés.
- [Montar un Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60): los once agujeros y el largo del tornillo, de WCP. En inglés.
- Ayuda de Onshape, en inglés: [bocetos](https://cad.onshape.com/help/Content/Sketch/sketch_basics.htm), [colores](https://cad.onshape.com/help/Content/Home/colors.htm), [Extrude](https://cad.onshape.com/help/Content/PartStudio/extrude.htm), [Hole](https://cad.onshape.com/help/Content/PartStudio/hole.htm), [material](https://cad.onshape.com/help/Content/PartStudio/customizing_part_materials.htm), [peso](https://cad.onshape.com/help/Content/View/mass_properties_tool.htm), [Variable](https://cad.onshape.com/help/Content/PartStudio/variable.htm) y [Variable Studio](https://cad.onshape.com/help/Content/VariableStudio/variable_studio.htm).
