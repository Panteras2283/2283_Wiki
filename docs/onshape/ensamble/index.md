# Tu primer ensamble

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/onshape/ensamble/)

Aquí juntas la placa que hiciste en [tu primera pieza](../pieza/index.md) con un tubo y un motor, y aprendes a hacer que algo se mueva.

<!-- menu: La idea -->

## Las piezas se juntan con mates

![A la izquierda, tubo, placa y motor separados. A la derecha, los tres juntos con sus tornillos](img/ensambleidea-es.png)

Un **Assembly** (ensamble) es la pestaña donde juntas piezas. Un **mate** es la unión entre dos piezas: dice qué se queda quieto y qué se puede mover.

<!-- menu: Pasos -->

## Placa, tubo y motor

![Nueve pasos: crear el ensamble, insertar el tubo en el origen, insertar placa y motor, fijar el tubo, unir la placa, unir el motor, poner un tornillo, copiarlo y arrastrar para probar](img/ensamblepasos-es.png)

1. **Crea el ensamble.** Abajo a la izquierda, toca **+** y escoge **Create Assembly**.
2. **Mete primero el tubo.** Presiona `I` o toca **Insert** (insertar). Búscalo en **Other documents** (otros documentos) y toca la palomita verde sin hacer clic en el espacio de trabajo. Así cae justo en el origen, el punto cero.
3. **Mete la placa y el motor.** Tu placa está en **Current document** (este documento). El motor sale de otro documento o de la [FRCDesignApp](../complementos/index.md). Una pieza de otro documento necesita una versión, que es una foto guardada. Si no tiene, Onshape te ofrece crearla.
4. **Fija una sola pieza.** Haz clic derecho en el tubo y escoge **Fix** (fijar). Todo lo demás se une a él.
5. **Une la placa al tubo.** Presiona `M` para un **Fastened mate** (unión fija). Haz clic en la orilla de un agujero por atrás de la placa, en la cara que toca el tubo. Luego en el agujero de afuera del tubo. Si queda al revés, presiona `A`.
6. **Une el motor a la placa.** Otra vez `M`. Haz clic en el círculo del centro del motor, donde toca la placa, y luego en la orilla del agujero grande de la placa. Si los agujeros chicos no coinciden, gira el motor 30° con **Offset**.
7. **Pon un tornillo.** En **Insert** abre **Standard content** (tornillería). Escoge el tornillo, toca el ícono **Auto-size** (medida automática) y luego el agujero. Eso pone qué tan grueso es. El largo lo escoges tú.
8. **Copia el tornillo.** Abre **Replicate** (replicar), escoge **Match individual edges** y haz clic solo en los otros tres agujeros de la base. El primer tornillo debe tener su mate y no estar en un grupo. Haz igual los del motor, aparte: #10-32, de 0.5 in de largo.
9. **Jala las piezas.** Arrástralas con el mouse. Si nada se separa, quedó bien.

¿Qué tornillo lleva? Búscalo en [Tornillos](../../tornillos/index.md). Las 0.5 in del motor son [la medida de WCP](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60) para una placa de 0.25 in.

<!-- menu: Mates -->

## Qué mate escoger

Pregúntate cómo se mueve la pieza en la vida real. Casi siempre basta un mate por cada par de piezas.

![Ocho uniones: fija, que gira, que desliza, que desliza y gira, que se mueve sobre una cara, de rótula, de engranes y de cremallera](img/ensamblemates-es.png)

### Fastened | nada se mueve

Une dos piezas atornilladas, como la placa en el tubo. Es el que más vas a usar.

### Revolute | gira

Da vueltas sobre un eje, como un brazo o una llanta.

### Slider | desliza

Va y viene en línea recta, como un elevador.

### Cylindrical | desliza y gira

Las dos cosas a la vez, como un espaciador en una flecha.

### Planar | se mueve sobre una cara

Se desliza y gira sin despegarse, como una caja sobre una placa.

### Ball | gira hacia todos lados

Es una rótula, como la punta de una varilla (rod end).

### Gear | un giro mueve a otro

Esta es una **relation** (relación): une dos Revolute con un número. Si uno tiene el doble de dientes, da la mitad de vueltas.

### Rack and pinion | un giro mueve algo recto

También es una relación: une un Revolute con un Slider, como un engrane sobre una cremallera.

<!-- menu: Topes -->

## Ponle topes a lo que se mueve

![Una torreta que gira entre dos topes y un elevador que sube y baja entre dos topes](img/ensambletopes-es.png)

- **En un giro:** la torreta no puede dar vueltas sin fin porque los cables se enredan. Prende **Limits** (límites) en el Revolute y escribe los dos ángulos.
- **En una línea recta:** el elevador para arriba y abajo. En el Slider, los límites son distancias.

Usa los topes que tendrá el robot de verdad, no los que se vean bien.

<!-- menu: El punto -->

## Los tres ejes que aparecen

![La placa con marcas de tres ejes en agujeros, esquinas y orillas, y una marca en grande con sus ejes X, Y y Z](img/ensamblepunto-es.png)

Al hacer un mate aparecen marcas chicas de tres ejes en agujeros, orillas y caras. Cada una es un **mate connector** (punto de unión). Onshape junta el punto de una pieza con el de la otra y alinea sus ejes.

¿No hay marca donde la necesitas? Crea una con `Ctrl+M`.

![Con la tecla A el motor pasa al lado correcto. Al reorientar el otro eje, la placa acostada queda derecha](img/ensamblevoltea-es.png)

- **Quedó del otro lado:** presiona `A`, **Flip primary axis** (voltear el eje principal).
- **Quedó girada:** usa **Reorient secondary axis** (girar el segundo eje) hasta que quede derecha.

<!-- menu: Grupos -->

## Junta lo que no se mueve

Mientras menos mates tengas, menos se rompe. Agrupa cada parte que se mueve como un solo bloque.

![Bien: tubo, placa y motor en un grupo, y el grupo unido al cubo de origen](img/ensamblesi-es.png)

<!-- vista: si -->

- **Un grupo por bloque.** Escoge las piezas que nunca se mueven entre ellas y usa **Group** (agrupar).
- **El grupo, unido al Origin Cube.** Es un cubo de 2 in (51 mm) que marca el origen y nadie borra. Te decimos de dónde sale en [complementos](../complementos/index.md).

![Mal: un mate en cada tornillo, y un mate a una placa que alguien borró](img/ensambleno-es.png)

<!-- vista: no -->

- **Un mate en cada agujero.** Uno ya une la placa. Los demás solo estorban.
- **Todo colgado de la pieza vecina.** Si alguien la cambia o la borra, el mate se rompe.

<!-- menu: Choques -->

## Revisa que nada choque

![Cinco pasos: abrir la detección de choques, escoger piezas, ver en rojo lo encimado, mover el mecanismo y cortar la vista](img/ensamblechoque-es.png)

1. **Abre la herramienta.** Abajo a la derecha toca **Show analysis tools** (herramientas de análisis) y luego **Interference detection** (detectar choques).
2. **Escoge las piezas.** Los tornillos solo cuentan si prendes **Include standard content**.
3. **Busca el rojo.** Es material de dos piezas en el mismo lugar. En el taller no va a entrar.
4. **Mueve el mecanismo.** Llévalo de tope a tope y revisa otra vez en cada punta.
5. **Mira por dentro.** Con `Shift+X` haces una **Section view** (vista cortada). Ahí ves si la tuerca cabe.

<!-- menu: Se rompió -->

## Si algo se rompe

![Un mate en rojo, piezas flotando, una pieza que arrastra todo y una versión vieja](img/ensambleroto-es.png)

- **Un mate en rojo:** su pieza cambió o ya no está. Edita el mate y escoge la cara otra vez. Empieza por los rojos de los ensambles más chicos.
- **Todo flota:** falta el **Fix** en una pieza, o falta un mate.
- **Una pieza arrastra todo el robot:** nada está fijo. Ponle **Fix** al chasis.
- **La pieza sigue igual que antes:** el ensamble usa una versión vieja. [Así se actualiza](../equipo/index.md#cambie-la-pieza-y-el-robot-sigue-igual).

<!-- menu: Sigue -->

## Para seguir

- [Diseña el robot en equipo](../equipo/index.md): cómo se reparte un robot completo.
- [Complementos para FRC](../complementos/index.md): tubos, motores y bandas ya hechos.
- [Al taller](../taller/index.md): archivos para cortar e imprimir.

De aquí sale la información (en inglés):

- [Insertar piezas](https://cad.onshape.com/help/Content/Assembly/insert_parts_and_assemblies.htm): los tres lugares de donde sale una pieza.
- [Mates](https://cad.onshape.com/help/Content/Assembly/mates.htm): todos los tipos, sus límites y Group.
- [Mate connector](https://cad.onshape.com/help/Content/Assembly/assembly_mate_connector.htm): cómo se hace y se voltea.
- [Relaciones](https://cad.onshape.com/help/Content/relations.htm): engranes, cremallera y las demás.
- [Tornillería](https://cad.onshape.com/help/Content/Assembly/standard_content.htm) y [Replicate](https://cad.onshape.com/help/Content/Assembly/replicate.htm): poner un tornillo y copiarlo.
- [Detectar choques](https://cad.onshape.com/help/Content/View/interference_detection.htm): qué cuenta y qué no.
- [Buenas prácticas de ensamble](https://www.frcdesign.org/best-practices/assembly-setup/), de FRCDesign: grupos y Origin Cube.

Lo revisamos el 31 de diciembre de 2026 en la ayuda de Onshape y en páginas públicas. No probamos cada clic: si un botón cambió de lugar, avísanos.
