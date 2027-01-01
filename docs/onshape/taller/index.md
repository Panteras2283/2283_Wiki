# De Onshape al taller

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/onshape/taller/)

Tu pieza ya está en Onshape. Ahora hay que sacarla, y cada máquina pide un archivo distinto.

<!-- menu: Qué archivo -->

## Qué archivo pide cada máquina

![De tu diseño salen: DXF para láser o router, STL o 3MF para impresora 3D, STEP y plano en PDF para un taller de máquinas, CSV para compras y glb para programadores](img/tallerarchivos-es.png)

<!-- vista: detalle -->

| Para | Archivo | Qué lleva |
|---|---|---|
| Láser o router | DXF | Las líneas de una cara plana |
| Impresora 3D | STL o 3MF | La pieza completa. El 3MF también lleva color y material |
| Taller de máquinas | STEP y un plano en PDF | La pieza completa y sus medidas |
| Compras | CSV | La lista de piezas, que se abre en una hoja de cálculo |
| Programadores | glb | El robot en 3D para AdvantageScope |

<!-- menu: Láser -->

## DXF para láser

Es un dibujo de puras líneas. El láser las sigue tal cual.

![Seis pasos: clic en la cara plana, clic derecho y Export as DXF/DWG, formato DXF versión Release 14, dos casillas, decir las unidades y contar los agujeros](img/tallerlaser-es.png)

1. **Haz clic en la cara plana.** La cara, no la pieza completa ni una orilla.
2. **Clic derecho.** Escoge **Export as DXF/DWG** (exportar).
3. **Formato y unidades.** Format **DXF**, Version **Release 14**, y las unidades en que quieres el archivo.
4. **Revisa dos casillas.** Apaga la de **splines as polylines**, que parte las curvas en rayitas. Prende **Set z-height to zero and normals to positive**, que lo deja plano.
5. **Di las unidades.** Escríbelas al taller: si leen milímetros en vez de pulgadas, la pieza sale 25.4 veces más chica.
6. **Ábrelo y revisa.** Cuenta los agujeros y mide algo que ya conoces, como la base de 4 in (101.6 mm).

> Nunca metas PVC ni vinil al láser: suelta un gas venenoso. El policarbonato tampoco va, porque se quema: córtalo con el router. Lo dicen los fabricantes: [Epilog](https://www.epiloglaser.com/how-it-works/faq/laser-machine-unsafe-materials) y [REV](https://docs.revrobotics.com/ion-build/structure/polycarbonate-sheet). En inglés.

### Cuenta los agujeros, siempre

![Bien: el DXF trae los 11 agujeros y la base mide 4 pulgadas. Mal: falta un agujero](img/tallerdxf-es.png)

Hay equipos de FRC que cortan así sus placas. Pero la ayuda de Onshape dice que una cara sale solo con su contorno de afuera, y ninguna fuente que leímos aclara qué pasa con los agujeros. Contarlos te toma diez segundos.

<!-- menu: Doblada -->

## Lámina doblada

La máquina corta la lámina plana y después se dobla. Onshape te calcula la forma plana.

![Cuatro pasos: crear un Sheet metal model, preguntar radio y factor K al taller, ver la pieza extendida y exportarla con su línea de doblez](img/tallerlamina-es.png)

1. **Hazla de lámina.** Usa **Sheet metal model** con una de sus tres formas: **Convert** cambia un sólido, **Extrude** parte de líneas y **Thicken** parte de caras.
2. **Pregunta al taller.** El radio es qué tan redondo queda el doblez. El **K Factor** (factor K) dice cuánto se estira la lámina. Dependen de su máquina.
3. **Ábrela extendida.** La vista plana, o **flat view**, enseña la pieza antes de doblarla.
4. **Exporta la plana.** Clic derecho en ella, exporta en **DXF** y deja prendidas las líneas de doblez.

### 10 mm | La pestaña más corta

![La pestaña doblada mide al menos 10 mm, o 0.394 pulgadas. La variable del equipo es #MinFlange](img/tallerflange-es.png)

La pestaña es la parte que queda parada después del doblez. Regla del equipo: ninguna mide menos de 10 mm (0.394 in). En nuestras variables se llama **#MinFlange**.

<!-- menu: 3D -->

## Impresión 3D

![Cuatro pasos: clic derecho y Export, STL en Fine y milímetros, preparar la pieza y acostarla para que las capas aguanten](img/tallerimprime-es.png)

1. **Clic derecho en la pieza.** Escoge **Export** (exportar).
2. **STL o 3MF.** En STL usa **Fine** (fino) y milímetros.
3. **Prepárala, si quieres.** [Prepare to Print](../complementos/index.md) corta en ángulo la orilla de abajo y hace los agujeros en gota.
4. **Acuéstala.** Una pieza impresa se abre entre capas. Ponla en la cama de modo que la fuerza no las separe.

<!-- menu: Plano -->

## Un plano que se entienda

Un plano es la hoja que lee quien hace la pieza. Si no hay con quién preguntar, debe decirlo todo.

![Cinco pasos: Create drawing, vistas, medidas, datos y PDF](img/tallerplano-es.png)

1. **Crea el plano.** Clic derecho en la pieza y **Create drawing of…** (crear dibujo de).
2. **Pon las vistas.** **Suggested views** (vistas sugeridas) coloca frente, lado y arriba.
3. **Pon las medidas.** Largo, alto, y el tamaño y lugar de cada agujero.
4. **Escribe los datos.** Material, grosor, cantidad y tu nombre.
5. **Exporta en PDF.** Se abre en cualquier teléfono.

### 1:1 | Pruébalo en papel

![La placa impresa en papel a tamaño real, con el motor encima: los seis agujeros coinciden](img/tallerpapel-es.png)

Imprime la cara al 100%, sin “ajustar a la página”. Mide la base con una regla y pon el motor real encima. Si los agujeros no coinciden, solo gastaste una hoja.

<!-- menu: Compras -->

## Lista de materiales

Onshape cuenta las piezas por ti. La lista se llama **BOM**, de “bill of materials”.

![Cuatro pasos: abrir el BOM, abrir los subensambles, escoger Flattened y exportar a CSV](img/tallercompras-es.png)

1. **Abre el BOM.** Es un panel de tu ensamble.
2. **Abre los subensambles.** Si están cerrados, sus piezas no salen en el archivo.
3. **Escoge cómo verla.** **Structured** la separa por mecanismo. **Flattened** junta todo y sirve para comprar.
4. **Export to CSV.** Está en el menú de la lista. Se abre en Google Sheets o Excel.

> Un tornillo que no está en el ensamble tampoco está en la lista, y nadie lo compra.

<!-- menu: Programación -->

## El robot en AdvantageScope

AdvantageScope es el programa donde se ve qué hizo el robot. Con tu modelo, se ve su robot y no uno genérico.

![Seis pasos: exportar STEP, abrir CAD Assistant, guardar en glb, abrir la carpeta de assets, poner model.glb y config.json, y separar lo que se mueve](img/tallermodelo-es.png)

1. **Exporta el robot en STEP.** Clic derecho en el ensamble principal y **Export**. Antes apaga los tornillos con **Suppress**: así pesa menos.
2. **Ábrelo en CAD Assistant.** Es un programa gratis de Open CASCADE.
3. **Guárdalo en glb.** En el engrane, prende **Merge faces within the same part**. Un archivo **.gltf** no sirve.
4. **Haz su carpeta.** En AdvantageScope, menú **App** (en Mac, **AdvantageScope**), **Show Assets Folder**. Crea ahí **Robot_Name**, con el nombre de tu robot en lugar de Name.
5. **Mete dos archivos.** El modelo, llamado **model.glb**, y **config.json**, que dice cómo girarlo y dónde ponerlo.
6. **Separa lo que se mueve.** Torreta e intake van aparte, en **model_0.glb** y **model_1.glb**, y no van en el modelo principal.

En **config.json** arregla primero el giro (**rotations**) y luego el lugar (**position**, en metros). La [guía oficial](https://docs.advantagescope.org/more-features/custom-assets/) trae un ejemplo.

<!-- menu: Antes -->

## Antes de mandarlo

![Siete revisiones: versión creada, boceto en negro, grosor, unidades, agujeros, cantidad y otra persona](img/tallerantes-es.png)

<!-- vista: lista -->

- Versión creada, con un nombre que se entienda
- Boceto en negro: ninguna línea azul suelta
- Material y grosor escritos
- Unidades escritas
- Agujeros contados en el archivo, no en Onshape
- Cantidad escrita
- Otra persona lo revisó

<!-- menu: Sigue -->

## Para seguir

- [Tu primera pieza](../pieza/index.md): de dónde salió esta placa.
- [Diseña en equipo](../equipo/index.md): versiones, variables y revisiones.
- [Complementos](../complementos/index.md): botones para tubos, bandas y cajas en láser.
- [Tornillos](../../tornillos/index.md): qué broca y qué llave le toca a cada uno.
- [Exportar archivos](https://cad.onshape.com/help/Content/File/exporting_files.htm): todos los formatos, de Onshape. En inglés.
- [Cómo exportar un DXF](https://sendcutsend.com/blog/how-to-export-a-dxf-from-onshape/): con fotos, de SendCutSend, actualizado en marzo de 2025. En inglés.
- [Lámina](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_model.htm) y [su vista plana](https://cad.onshape.com/help/Content/PartStudio/sheet_metal_table.htm): de Onshape. En inglés.
- [STL o 3MF](https://www.onshape.com/en/resource-center/tech-tips/stl-vs-3mf-files-additive-manufacturing): cuál escoger, de Onshape, enero de 2025. En inglés.
- [Crear un plano](https://cad.onshape.com/help/Content/Drawing/creating_a_drawing.htm): de Onshape. En inglés.
- [Lista de materiales](https://cad.onshape.com/help/Content/Assembly/working_with_the_bom_table.htm): de Onshape. En inglés.
- [Convertir el robot a glb](https://docs.advantagescope.org/more-features/custom-assets/gltf-convert/): de AdvantageScope. En inglés.

> Lo revisamos el 31 de diciembre de 2026, en la ayuda de Onshape y en páginas públicas. No probamos cada clic: si un botón cambió de lugar, avísanos.
