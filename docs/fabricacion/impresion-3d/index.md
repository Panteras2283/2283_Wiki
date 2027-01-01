# Impresión 3D: holguras, barrenos y fuerza

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/impresion-3d/)

Lo que dibujas no sale igual que lo que imprimes. Aquí está cuánto agregar y cómo acostar la pieza para que aguante.

Los números son para impresoras de filamento con boquilla de 0.4 mm. Son tu primer intento: imprime una prueba chica y ajusta.

<!-- menu: Holgura -->

## Cuánto espacio dejar entre dos piezas

La holgura es **el total**: el diámetro del agujero menos el del eje. En los dos dibujos el eje mide 10.0 mm y el agujero 10.3 mm.

![Un eje de 10.0 mm en un agujero de 10.3 mm. Centrado quedan 0.15 mm de cada lado. Pegado a una pared se juntan los 0.3 mm: ese es el total](img/imtotal-es.png)

- **Al centro:** la mitad de cada lado.
- **Pegado a una pared:** ahí ves el total.

Escoge cómo quieres que quede. Son holguras para **dibujar**: ya cuentan con que el plástico encoge, así que no les sumes lo de la sección de barrenos. El espacio rojo está exagerado para que se vea.

![A presión: 0 a 0.1 mm en total. Desliza: 0.3 mm en total. Flojo: 0.4 mm o más en total. Impreso ya armado: 0.5 mm de aire en cada pared](img/imholgura-es.png)

- **A presión:** no se mueve.
- **Desliza:** entra y sale con la mano.
- **Flojo:** gira libre.
- **Impreso ya armado:** aquí los 0.5 mm van en cada pared, no en total. Con menos se pueden pegar.

<!-- vista: detalle -->

| Ajuste | Holgura | De dónde sale |
|---|---|---|
| A presión | 0 a 0.1 mm en total | Universidad: [UAL Londres](https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance-yC5). Cambia mucho: otra impresora del mismo laboratorio necesitó más |
| Desliza | 0.3 mm en total | Universidad: [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr). Fabricante: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Flojo | 0.4 mm o más en total | Universidad: [UAL Londres](https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance-yC5) |
| Impreso ya armado | 0.5 mm entre paredes | Universidad: [tabla en Michigan](https://storytelling.robotics.umich.edu/assets/images/designrulesfor3dprinting.pdf). Dato débil: haz una prueba |

<!-- menu: Barrenos -->

## Los barrenos salen más chicos

![En CAD dibujaste 5.0 mm. Impreso sale de 4.75 a 4.9 mm, porque el plástico se mete hacia adentro](img/imchico-es.png)

- **En CAD:** un círculo de 5.0 mm.
- **Impreso:** de 0.1 a 0.25 mm menos.

### Cuánto agregar según el plástico

Es lo mismo en un barreno chico que en uno grande. No escales la pieza completa.

![Para que un barreno quede en 5.0 mm, dibuja 5.2 en PLA, 5.3 en PETG o nylon y 5.4 en ABS, ASA o TPU](img/imsuma-es.png)

- **PLA:** +0.2 mm.
- **PETG y nylon:** +0.3 mm.
- **ABS, ASA y TPU:** +0.4 mm.

### En CAD o en el slicer, nunca en los dos

![Bien: agregas en CAD y el slicer queda en 0. Bien: dibujas la medida real y agregas en el slicer. Mal: agregas en los dos y queda flojo. Barreno exacto: imprímelo chico y pásale una broca](img/imunavez-es.png)

- **Solo en CAD:** así están hechas las tablas de esta página.
- **Solo en el slicer:** en Bambu Studio el número va por pared, o sea la mitad.
- **En los dos:** se suma doble y queda flojo.
- **Barreno exacto:** imprímelo chico y pásale la broca.

### Para que pase un tornillo

![Barreno para dibujar en CAD. M3: 3.4 mm en PLA y 3.5 en PETG. M4: 4.4 y 4.5. M5: 5.4 y 5.5. Número 10-32: 5.2 y 5.3](img/imtornillos-es.png)

A escala. Milímetros para dibujar en CAD.

<!-- vista: detalle -->

| Qué | PLA | PETG | De dónde sale |
|---|---|---|---|
| Barreno para M3 | 3.4 mm | 3.5 mm | Cuenta nuestra: tornillo + plástico + 0.2, con las reglas de [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads), un taller |
| Barreno para M4 | 4.4 mm | 4.5 mm | La misma cuenta. Dato débil: solo sale de un taller |
| Barreno para M5 | 5.4 mm | 5.5 mm | La misma cuenta. Dato débil: solo sale de un taller |
| Barreno para #10-32 | 5.2 mm | 5.3 mm | La misma cuenta. Dato débil: solo sale de un taller |
| Qué tanto agregar | +0.2 mm | +0.3 mm | Taller: [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads). [Bambu](https://wiki.bambulab.com/en/knowledge-sharing/3d-prints-shrinkage), fabricante, usa 0.1 menos |
| Cuánto se encoge | 0.1 a 0.25 mm | sin dato | Universidad: [estudio con 12 piezas](https://mdpi.com/2076-3417/13/1/41) y [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr) |
| Precisión de una impresora bien ajustada | ±0.2 mm | sin dato | Fabricante: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Precisión que puedes prometer | ±0.5 mm | ±0.5 mm | Taller: [Hubs](https://hubs.com/knowledge-base/dimensional-accuracy-3d-printed-parts) |

<!-- menu: Insertos y tuercas -->

## Roscas de metal: insertos y tuercas

El inserto de latón entra con calor en un agujero más chico que él. El plástico derretido lo agarra.

![Inserto M3 visto en corte: agujero de 4.0 mm, caja de 9 mm por fuera y fondo igual al largo del inserto más 1 a 1.6 mm](img/iminserto-es.png)

A escala para un inserto M3. **Primero compra el inserto y lee su hoja**: otra marca puede pedir otro agujero. Dibuja ese número tal cual, sin sumarle nada.

![Bien: caja ancha, con plástico grueso alrededor. Mal: caja delgada, se abre. Mal: el barreno de la otra pieza es más grande que el inserto y el tornillo lo saca](img/imcaja-es.png)

- **Caja ancha:** aguanta.
- **Caja delgada:** se abre cuando entra el inserto.
- **Se sale:** el barreno de la otra pieza debe ser más grande que el tornillo y más chico que el inserto.

<!-- vista: detalle -->

| Rosca | Agujero | Caja por fuera | De dónde sale |
|---|---|---|---|
| M3 | 4.0 mm | 9 mm | Fabricante: [CNC Kitchen, en QIDI](https://qidi3d.com/blogs/guides/heat-set-inserts-3d-prints) y [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin) |
| M4 | 5.6 a 5.7 mm | 11 mm | Fabricante: [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin). Taller: [Xometry](https://community.xometry.com/kb/articles/725-inserts) |
| M5 | 6.4 a 6.5 mm | 12 mm | Fabricante: [Accu](https://accu-components.com/au/p/488-threaded-insert-hole-size-charts-for-3d-printing-pla-petg-resin). Taller: [Xometry](https://community.xometry.com/kb/articles/725-inserts) |
| #10-32, agujero recto | 6.35 mm | 12 mm | Taller: [Xometry](https://community.xometry.com/kb/articles/725-inserts). Cambia según la marca |
| Fondo, todas | inserto + 1 a 1.6 mm | no aplica | Fabricante: [CNC Kitchen](https://www.cnckitchen.com/blog/tipps-amp-tricks-fr-gewindeeinstze-im-3d-druck-3awey) y [SPIROL](https://uk.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-uk.pdf) |

La caja sale de una cuenta nuestra: al menos 2 mm de plástico alrededor del inserto, que es lo que pide [Stratasys](https://www.stratasys.com/siteassets/sdm/content---website-storage/design-guides/dg_sdm_fdm_0725a.pdf).

### Hueco para una tuerca

![El hueco mide la tuerca más 0.2 mm entre caras planas: 5.7 mm para M3. De fondo, el grueso de la tuerca más 0.4 mm](img/imtuerca-es.png)

- **Ancho:** mide de cara plana a cara plana, no de punta a punta.
- **Fondo:** mide tu tuerca. Este número sale de un solo taller, [Rigid Prints](https://rigid-prints.pages.dev/design-guide/holes-bosses-threads).

<!-- menu: Cómo acostarla -->

## Acuéstala para que las capas no se despeguen

Una impresión es una pila de capas. Entre capa y capa está lo débil.

![Si jalas a lo largo de las capas, usas toda la fuerza. Si jalas para separarlas, cuenta con un tercio](img/imjala-es.png)

- **A lo largo:** toda la fuerza.
- **Separando capas:** cuenta con un tercio. En pruebas salió de 29 a 90 %.

### Una escuadra, bien y mal

![Bien: la escuadra acostada, con la L dibujada en la cama; las líneas dan la vuelta en la esquina. Mal: parada, la capa de la esquina se abre](img/imescuadra-es.png)

- **Acostada:** ves la L desde arriba. Las líneas dan la vuelta en la esquina.
- **Parada:** la carga abre una capa justo en la esquina.

<!-- vista: detalle -->

| Qué | Cuánto | De dónde sale |
|---|---|---|
| Fuerza al separar capas | un tercio, para ir seguro | Prueba independiente: [CNC Kitchen](https://www.cnckitchen.com/blog/comparing-pla-petg-amp-asa-feat-prusament), de 29 a 55 %. Fabricante: [Bambu PLA](https://cdn.shopify.com/s/files/1/0380/5149/files/Bambu_PLA_Basic_Technical_Data_Sheet.pdf), 90 % |

<!-- menu: Paredes -->

## Primero paredes, después relleno

![Bien: de 4 a 6 líneas de pared y relleno de 20 a 40 %. Mal: pocas paredes y todo relleno](img/imparedes-es.png)

- **Más paredes:** la fuerza está en la orilla.
- **Más relleno:** gastas plástico y tiempo, y ayuda menos.

### Qué tan gruesa la pared

![Pared que carga: 2 mm o más. La más delgada que se imprime: 0.9 mm, son dos líneas](img/imgrueso-es.png)

- **Si carga:** 2 mm o más.
- **Si solo tapa:** 0.9 mm es el mínimo.

<!-- vista: detalle -->

| Qué | Cuánto | De dónde sale |
|---|---|---|
| Líneas de pared | 4 a 6 | Foro: [poleas en Chief Delphi](https://www.chiefdelphi.com/t/slicer-settings-for-3d-printed-pulleys/413372), varias personas |
| Relleno | 20 a 40 % | Foro: [piezas en Chief Delphi](https://www.chiefdelphi.com/t/designing-and-producing-3d-printed-parts/466812) |
| Pared que carga | 2 mm o más | Universidad: [Michigan](https://deepblue.lib.umich.edu/data/downloads/8s45qb25h?locale=fr) |
| Pared más delgada | 0.9 mm | Universidad: [Louisville](https://louisville.edu/amist/amist-print-farm/design-rules-for-fff-3d-printing-cheat-sheet). Fabricante: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |

<!-- menu: Sin soportes -->

## Dibújala para que salga sin soportes

![A la izquierda bien y a la derecha mal. Inclinado hasta 45 grados desde la vertical sale; más acostado se cuelga. Un puente de 5 mm sale limpio; uno de 10 mm se cuelga. Un barreno acostado con punta arriba sale; uno redondo se cuelga del techo](img/imforma-es.png)

### 45° | Inclinado, desde la vertical

0° es una pared derecha. Más de 45° se cuelga.

### 5 mm | Puente limpio

Hasta 10 mm sale, pero un poco colgado.

### Gota | Barreno acostado

La punta va hacia arriba, de 90°. El tornillo se apoya en lo redondo.

### La orilla de abajo

La primera capa se aplasta contra la cama y crece hacia afuera. Le dicen pie de elefante.

![Mal: orilla recta, la primera capa se aplasta y sobra. Bien: chaflán de 0.3 a 0.5 mm a 45 grados, y lo aplastado cabe ahí](img/impie-es.png)

- **Orilla recta:** no asienta y tapa los barrenos.
- **Con chaflán:** lo aplastado cabe ahí. Ponlo también en la boca de los barrenos que tocan la cama.

<!-- vista: detalle -->

| Qué | Cuánto | De dónde sale |
|---|---|---|
| Inclinación sin soporte | 45° o menos desde la vertical | Taller: [Hubs](https://www.hubs.com/knowledge-base/how-design-parts-fdm-3d-printing/?host-redirect=3dhubs). Fabricante: [Prusa](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Puente limpio | 5 mm o menos | Taller: [Hubs](https://www.hubs.com/knowledge-base/how-design-parts-fdm-3d-printing/?host-redirect=3dhubs) |
| Puente un poco colgado | 10 mm o menos | Universidad: [Louisville](https://louisville.edu/amist/amist-print-farm/design-rules-for-fff-3d-printing-cheat-sheet) |
| Punta de la gota | 90° | Cuenta nuestra: así el techo queda a 45°. Equipos FRC: [FRCDesign](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing) también la usa |
| Chaflán de abajo | 0.3 a 0.5 mm a 45° | Fabricante: [QIDI](https://qidi3d.com/blogs/news/fix-3d-print-elephant-foot) |

<!-- menu: Baleros y hexagonal -->

## Baleros y flecha hexagonal: imprime una prueba

Aquí no hay un número confiable: nadie lo publica probado. Imprime una tira con varias medidas y quédate con la que entre bien.

![Tres tiras de prueba. Balero de 1.125 pulgadas: 28.55, 28.65, 28.75 y 28.85 mm. Balero 608: 22.0, 22.1, 22.2 y 22.3 mm. Hexagonal de media pulgada: de 12.8 a 13.3 mm, de 0.1 en 0.1](img/imtiras-es.png)

A escala, en milímetros. Listas para imprimir: [1.125"](../prueba/balero-impreso.stl), [608](../prueba/balero-608.stl) y [hexagonal](../prueba/hexagonal.stl). Un punto es la más chica.

![1: imprime la tira acostada igual que la pieza. 2: empuja el balero con el pulgar. 3: usa en tu pieza el número que entró firme](img/imprueba-es.png)

1. **Imprímela** con el mismo filamento, las mismas capas y acostada igual que tu pieza.
2. **Empuja con el pulgar.** Quédate con la que entra firme.
3. **Usa ese número** en tu pieza y apúntalo.

### Que el metal haga la fuerza

![Bien: una placa de metal tapa la orilla del balero para que no se salga. Bien: la flecha hexagonal entra en un inserto de metal, no en el plástico](img/imsujeta-es.png)

- **Balero:** el plástico solo lo ubica. Una placa lo detiene.
- **Flecha que da fuerza:** usa un inserto hexagonal de metal. En plástico solo, el hexágono se barre.

<!-- vista: detalle -->

| Tira | Medidas | De dónde sale |
|---|---|---|
| Balero de 28.575 mm | 28.55, 28.65, 28.75, 28.85 mm | Cuenta nuestra. Dato débil: es para probar, no una medida |
| Balero 608, de 22 mm | 22.0, 22.1, 22.2, 22.3 mm | Cuenta nuestra. Dato débil: es para probar, no una medida |
| Hexagonal de 1/2" | 12.8 a 13.3 mm | Foro: [poleas en Chief Delphi](https://www.chiefdelphi.com/t/3dp-pulleys-advice-tips-successes/455441), dos personas |
| Inserto hexagonal de metal | en toda flecha que da fuerza | Equipos FRC: [FRCDesign](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing). Foro: [engranes en Chief Delphi](https://www.chiefdelphi.com/t/onyx-3d-printed-gears-hex-wear/395167) |

<!-- menu: Calor -->

## Un coche al sol dobla el PLA

![El tablero de un coche al sol llegó a 69 grados. El PLA se ablanda a 55, el PETG a 69 y el ASA a 100](img/imcalor-es.png)

No dejes piezas de PLA en el coche. Si pueden pasar horas al sol, usa ASA.

<!-- vista: detalle -->

| Qué | Temperatura | De dónde sale |
|---|---|---|
| PLA se ablanda | 55 °C | Fabricante: [Prusa](https://cdn.shopify.com/s/files/1/1745/6181/files/PRUSA_PLA_TechSheet_ENG.pdf) |
| Tablero al sol, una hora | 69 °C | Universidad: [Arizona State](https://news.asu.edu/20180516-discoveries-asu-study-hot-cars-can-hit-deadly-temperatures-within-one-hour), con más de 37 °C afuera |
| PETG se ablanda | 69 °C | Fabricante: [Bambu](https://cdn1.bambulab.com/filament/a5e185aed14e6/filament-guide-en-4.pdf) |
| ASA se ablanda | 100 °C | Fabricante: [Bambu](https://cdn1.bambulab.com/filament/a5e185aed14e6/filament-guide-en-4.pdf) |

<!-- menu: Qué plástico -->

## Qué plástico para qué pieza

![Prototipo: PLA. Separador: PETG. Soporte: PETG. Junto a un motor: ASA. Polea: PETG. Engrane: nylon con fibra de carbono y centro de metal. Llanta: TPU. Soporte de bumper: no se imprime](img/implastico-es.png)

- **Prototipo:** PLA. Fácil y barato para ver si queda.
- **Separador:** PLA o PETG.
- **Soporte de sensor o cable:** PETG. El PLA se rompe con los golpes.
- **Junto a un motor:** ASA o nylon con fibra de carbono.
- **Polea de poca carga:** PETG, 4 paredes o más. PLA no: en un shooter truena.
- **Engrane:** nylon con fibra de carbono y centro hexagonal de metal. Mejor, cómpralo.
- **Forro de rodillo o llanta:** TPU sobre un centro duro.
- **Soporte de bumper:** no lo imprimas. Hazlo de acero o aluminio.

<!-- vista: detalle -->

| Pieza | De dónde sale |
|---|---|
| Prototipo, separador, soporte | Foro: [PLA o PETG, en Chief Delphi](https://www.chiefdelphi.com/t/pla-vs-petg/522335) |
| Junto a un motor | Foro: [filamentos por equipo, en Chief Delphi](https://www.chiefdelphi.com/t/3d-printing-what-filaments-does-your-team-use-and-why/504557), y la tabla de calor |
| Polea | Foro: [poleas, en Chief Delphi](https://www.chiefdelphi.com/t/slicer-settings-for-3d-printed-pulleys/413372) |
| Engrane | Foro: [engranes, en Chief Delphi](https://www.chiefdelphi.com/t/onyx-3d-printed-gears-hex-wear/395167) |
| Forro o llanta | Foro: [llantas de TPU, en Chief Delphi](https://www.chiefdelphi.com/t/3d-printed-tpu-wheels/426351) |
| Soporte de bumper | Regla nuestra, por seguridad |

<!-- menu: Seguridad -->

## Antes de darle imprimir

<!-- vista: peligro -->

> La boquilla y la cama queman: no las toques mientras imprime o calienta. El plástico caliente suelta humo y partículas que no se ven. Imprime en un cuarto ventilado, lejos de donde se sientan. ABS y ASA, solo en impresora cerrada y con ventilación.

![Ventana abierta y la gente lejos. No tocar boquilla ni cama. ABS y ASA en impresora cerrada. Alguien cerca, nunca sola de noche](img/imcuida-es.png)

- **Aire:** ventana abierta y tú lejos. No te asomes a ver la primera capa.
- **Calor:** espera a que se enfríe para sacar la pieza.
- **ABS y ASA:** impresora cerrada, con ventilación.
- **Con alguien cerca:** no la dejes toda la noche en una escuela vacía.

Un cubrebocas de papel no detiene ese humo. Lo demás está en [Seguridad en el taller](../seguridad/index.md).

<!-- menu: Sigue -->

## Fuentes y para seguir

Todo se leyó el 31 de diciembre de 2026. Nada de esto se ha medido todavía en nuestras impresoras.

- [Barrenos](../barrenos/index.md): distancias a la orilla y ajustes en metal.
- [Tornillos](../../tornillos/index.md): medidas, brocas y llaves.
- [Diseñar para impresión 3D](https://frcdesign-org.pages.dev/design-handbook/structure/design-for-3d-printing): hecho para FRC, de FRCDesign. En inglés.
- [Diseñar pensando en imprimir](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135): de Prusa, con dibujos. En inglés.
- [Impresoras 3D en escuelas](https://cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf): la guía de seguridad de NIOSH, de donde sale el aviso rojo. En inglés.
- [Impresión 3D segura en la escuela](https://ehs.osu.edu/sites/default/files/documents/3D-Printer-School-Safety-2020.pdf): de la Universidad Estatal de Ohio. En inglés.
