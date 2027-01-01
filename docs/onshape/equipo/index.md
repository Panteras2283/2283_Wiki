# Diseña el robot en equipo

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/onshape/equipo/)

Cómo se reparte un robot para que diez personas trabajen a la vez y nadie le rompa el trabajo a otra.

<!-- menu: Documentos -->

## Un documento por mecanismo

![El layout alimenta a Drivetrain, Intake y Shooter, y los tres entran con una versión al robot completo](img/equipodocs-es.png)

El **layout** es el dibujo que manda. Cada mecanismo tiene su documento y todos se juntan en el del robot completo.

![Un documento chico carga rápido, un error se queda en su documento, y para una clase basta un documento con pestañas](img/equipoporque-es.png)

- **Carga más rápido.** Abres solo lo que vas a usar.
- **Un error no se pasa a los demás.** Si el intake se rompe, el tirador y el robot siguen bien.
- **Para un ejercicio de clase, usa uno.** Con una placa, un tubo y un motor no hace falta separar.

<!-- menu: Layout -->

## Primero el dibujo que manda

![Robot de lado con chasis, bumpers, llantas, intake con su giro, tirador, altura máxima, meta y camino de la pieza](img/equipolayout-es.png)

Es un boceto sencillo del robot, visto de lado. El robot del dibujo es un ejemplo. Los mecanismos lo traen con **Derived** (derivado): una copia ligada al original.

### Siempre va

![El mismo robot con una parte en azul: chasis, llantas, camino de la pieza, límites y meta](img/equiposiempre-es.png)

<!-- vista: si -->

- **El chasis**, con su largo y su altura.
- **Las llantas**, donde las dejó el prototipo.
- **El camino de la pieza de juego**, desde que entra hasta que sale.
- **Los límites** de altura y de cuánto te puedes salir.
- **Lo que hay en la cancha**, como la meta.

### A veces va

![Una banda entre dos poleas y el contorno de un motor](img/equipoaveces-es.png)

- **Engranes y bandas**, si deciden dónde queda una flecha.
- **Motores**, si el espacio está muy justo.

### Nunca va

![Contorno de placa, escuadra y agujeros de montaje](img/equiponunca-es.png)

<!-- vista: no -->

- **La forma de las placas.** Cambia muchas veces.
- **Las escuadras** (gussets), las placas que unen tubos.
- **Los agujeros para atornillar.** Van en el mecanismo.

<!-- menu: Origen -->

## Todos empiezan en el mismo punto

![Desde arriba, el origen está al centro del chasis. De lado, está al nivel del piso](img/equipoorigen-es.png)

El origen va al centro del chasis y al nivel del piso, igual en todos los documentos. Así cada mecanismo cae en su lugar solo.

![Origin Cube como primera operación, el mismo punto en el código y dos personas que acuerdan el frente](img/equipocero-es.png)

- **El primer paso es el Origin Cube.** Pon ese cubo antes que nada en cada Part Studio. Sale de [un complemento](../complementos/index.md).
- **El código usa el mismo punto.** Sirve para las cámaras y para ver el robot en AdvantageScope.
- **Acuerden cuál es el frente.** Decídanlo con programación antes de dibujar.

<!-- menu: Orden -->

## El orden de trabajo

![Diez pasos: prototipo, layout, Part Studio, bandas, tubos y placas, flechas, ensamble, revisión, aligerar y exportar](img/equipoorden-es.png)

1. **Haz un prototipo.** Pruébalo con madera y mide cuánto hay que apretar la pieza de juego.
2. **Dibuja el layout.** Todo el robot, en cada posición que puede tomar.
3. **Abre tu mecanismo.** Primero el Origin Cube y luego el layout con **Derived**.
4. **Coloca engranes, bandas y motores.** Ellos deciden dónde van los ejes.
5. **Haz tubos y luego placas.** En la placa, primero los agujeros y al final el contorno.
6. **Agrega flechas y espaciadores.** Nada debe salirse de lado.
7. **Ensambla y revisa.** Muévelo de tope a tope y [busca choques](../ensamble/index.md#revisa-que-nada-choque).
8. **Pide una revisión.** Otra persona ve lo que tú ya no ves. Si algo cambia, regresa al paso que toque.
9. **Aligera al final.** Quita material cuando ya nadie va a mover los agujeros.
10. **Haz una versión y exporta.** [Aquí está cómo](../taller/index.md).

<!-- menu: Versiones -->

## Cambié la pieza y el robot sigue igual

![Si solo cambias la pieza, el robot sigue en v2. Si haces la versión v3 y tocas Update, el robot ya la usa](img/equipoversion-es.png)

A todos les pasa. El robot completo no usa tu trabajo en vivo, usa una **versión**: una foto guardada del documento.

![Cinco pasos: abrir Versions and history, crear la versión, ponerle nombre, ver el ícono azul y tocar Update all](img/equipoactualiza-es.png)

1. **Abre el historial.** En el documento de la pieza, toca el ícono **Versions and history** (versiones e historial).
2. **Crea la versión.** Toca **Create version**.
3. **Ponle un nombre que diga qué cambió.** Por ejemplo, “v3 placas intake para láser”. Luego toca **Create**.
4. **Abre el robot completo.** Un ícono con fondo azul avisa que hay algo más nuevo.
5. **Actualiza.** Toca **Update all** (actualizar todo).

### Cuándo hacer una versión

Es nuestra sugerencia, no una regla.

![Versión antes de una revisión, antes de cortar y antes de un evento](img/equipocuando-es.png)

- **Antes de una revisión**, para que todos vean lo mismo.
- **Antes de mandar a cortar**, para saber qué archivo se cortó.
- **Antes de un evento**, para tener el robot tal como fue.

### Si algo salió mal

![Restore to main regresa a un punto del historial. Version Manager trabaja con varios documentos](img/equipoatras-es.png)

- **Regresa en el tiempo.** Haz clic derecho en un punto del historial y escoge **Restore to main**. Todos los cambios quedan guardados ahí.
- **¿Muchos documentos?** La FRCDesignApp trae **Version Manager**, que manda y trae versiones entre documentos ligados. Todavía no lo hemos probado.

<!-- menu: Medidas -->

## Las medidas del equipo en un solo lugar

![Tabla Panteras Variables con seis medidas: lámina calibre 14, policarbonato de 6 mm, ceja mínima, balero, ThunderHex y standoff](img/equipomedidas-es.png)

El equipo tiene un **Variable Studio** (tabla de medidas) que se llama “Panteras Variables”, dentro del documento “Panteras Standards”. Es privado: pídele acceso a tu mentor.

<!-- vista: detalle -->

| Nombre | Qué es | Medida |
|---|---|---|
| `AlSheetg14` | Lámina de aluminio calibre 14 | 0.0641 in (1.63 mm) |
| `PcSheet6mm` | Policarbonato de 6 mm | 0.2362 in (6 mm) |
| `MinFlange` | Ceja doblada más corta que hacemos | 0.3937 in (10 mm) |
| `BearingFlangeDiaHex` | Pestaña del balero hex | 1.225 in (31.1 mm) |
| `ThunderHexDia` | Diámetro de la flecha ThunderHex | 0.541 in (13.7 mm) |
| `StandoffDiameter` | Diámetro del separador (standoff) | 0.4375 in (11.1 mm) |

![Mal: escribir 0.4 in en la casilla. Bien: escribir #MinFlange](img/equipousala-es.png)

- **El número a mano:** si la medida cambia, hay que buscarla pieza por pieza.
- **El nombre con `#`:** cambias la tabla una vez. Cómo usarlo está en [tu primera pieza](../pieza/index.md).

<!-- menu: Nombres -->

## Nombres que se entienden

![27-IN-03 Placa izquierda: año, mecanismo, número y qué es](img/equiponombre-es.png)

No hay un estándar entre equipos. Esta es nuestra sugerencia: escojan una forma y no la cambien. Aquí `IN` es intake.

![Bien: 27-IN-03, y 27-IN-03-V2 cuando cambia después de cortarla](img/equiponombresi-es.png)

<!-- vista: si -->

- **Todos saben qué es**, en Onshape y en el taller.
- **¿Cambió cuando el taller ya la tenía?** Su nombre termina en `-V2`.

![Mal: Part 14, y cambiarle el número a una pieza de 03 a 07](img/equiponombreno-es.png)

<!-- vista: no -->

- **“Part 14”.** Nadie va a encontrarla.
- **Cambiarle el número.** El taller cortaría la pieza equivocada.

<!-- menu: Rápido -->

## Que no se ponga lento

![Motor detallado cambiado por uno sencillo, versión que entra al robot y Lighten al final de la lista](img/equiporapido-es.png)

- **Usa piezas sencillas.** De motores, swerve y electrónica, escoge las que dicen “Simplified”.
- **Inserta versiones.** Cargan más rápido que un documento que alguien está editando.
- **Aligera al final de la lista.** Quitar material es lo que más tarda en calcular.

¿Cuándo dividir un Part Studio? Cuando pase cualquiera de estos tres límites. Son una guía, no una regla.

![Tres medidores: 250 operaciones, 20 piezas y 10 segundos](img/equipolimites-es.png)

### 250 | operaciones

Son los renglones de la lista de la izquierda.

### 20 | piezas

Deja juntas solo las que dependen entre ellas.

### 10 s | en recalcular

Es lo que tarda en actualizarse después de un cambio.

<!-- menu: Revisión -->

## Antes de mandar a cortar

Hazla con otra persona. Las marcas se guardan en tu celular. Juntamos esta lista de varias guías.

![Nueve revisiones: boceto en negro, Origin Cube, movimiento completo, baleros, flecha con dos apoyos, llave que alcanza, material disponible, material asignado y versión creada](img/equiporevisa-es.png)

<!-- vista: lista -->

- Todos los bocetos están en negro y cada pieza tiene nombre
- El Origin Cube es la primera operación
- El mecanismo llega de tope a tope sin choques en rojo
- Caben baleros y motores, y las bandas tienen dientes completos
- Cada flecha tiene dos apoyos y no se puede salir de lado
- La llave y la mano llegan a todos los tornillos
- Los gruesos y los agujeros son de lo que tenemos en el taller
- Cada pieza tiene material, para saber cuánto pesa
- Otra persona la revisó y hay una versión creada

<!-- menu: Robots -->

## Robots para copiar ideas

Son públicos: ábrelos, dales vueltas y mira cómo están ordenados. No los abrimos todos, así que alguno puede tardar o ya no estar.

![Robot con torreta, robot sencillo, otra torreta, carpeta ordenada y lista de robots](img/equiporobots-es.png)

- **[Overture 7421](https://cad.onshape.com/documents/469b63a8fed7124363d4312c/w/debbcc39a192be3ae65783aa/e/32037e5420ffe0cdc8032168), de Monterrey:** torreta, spindexer y swerve. También cuentan [su temporada](https://www.chiefdelphi.com/t/overture-7421-build-blog-2026-open-alliance/510279) (en inglés).
- **[Everybot 118](https://cad.onshape.com/documents/8eb616666ed66ecac8570ab1/w/299a8a23a355d4bdc239a30c/e/382867d8144206b37420f260):** el mejor para empezar. Es sencillo y usa pocas herramientas.
- **[Orbit 1690](https://orbit1690.onshape.com/documents/d09a47dbfc1b125f63a78ac7/w/d71d2275472653904f9b717a/e/03166dd8363262636c9f6b66):** otra torreta. Si el robot completo no carga, abre sus partes.
- **[Spectrum 3847](https://cad.onshape.com/documents/363f51f69b0f6094e6657347/w/2da37c11ab641d1d095c37e0/e/8be1326937f1025569256854):** fíjate en el orden y en los nombres.
- **[La lista de Spectrum](https://docs.google.com/spreadsheets/d/1acT6PpdR5l3zVhPqrehgamPsnUbk6yg-2JC5FcwIbb4/edit):** unos 90 robots de 2026.

<!-- menu: Sigue -->

## Para seguir

- [Complementos para FRC](../complementos/index.md): Origin Cube, tubos, bandas y piezas compradas.
- [Al taller](../taller/index.md): archivos para cortar, imprimir y comprar.
- [Tu primer ensamble](../ensamble/index.md): si los mates todavía te cuestan.

De aquí sale la información (en inglés):

- [Documentos](https://www.frcdesign.org/best-practices/document-setup/), [layout](https://www.frcdesign.org/best-practices/master-sketch-setup/) y [Part Studio](https://www.frcdesign.org/best-practices/feature-tree-setup/), de FRCDesign: cómo se divide un robot y dónde va el origen.
- [Versiones e historial](https://cad.onshape.com/help/Content/Document/versions_and_history.htm) y [actualizar referencias](https://cad.onshape.com/help/Content/Assembly/updating_references.htm): la ayuda de Onshape.
- [Buenas prácticas en Onshape](https://www.chiefdelphi.com/t/onshape-best-practices-continued/396148): equipos que explican por qué separan los documentos.
- [Cómo nombran sus piezas](https://www.chiefdelphi.com/t/part-numbering-in-onshape/506529): varios equipos, varias formas.
- [Presentación para FRC del campeonato de 2025](https://docs.google.com/presentation/d/1LPm7BOuOTFitkaePxw2YparCaiIsPnH1GTIuyaIrjw8/htmlpresent), de Onshape: de ahí salen 250, 20 y 10 segundos.

Lo revisamos el 31 de diciembre de 2026 en la ayuda de Onshape y en páginas públicas. No probamos cada clic: si un botón cambió de lugar, avísanos.
