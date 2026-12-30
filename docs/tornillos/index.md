# Tornillos: medidas, tipos y paso de rosca

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/tornillos/)

Cómo leer una medida, qué broca usar y cómo escoger el largo correcto. Las tablas están pensadas para tenerlas abiertas en el taller.

<!-- menu: Leer la medida -->

## Qué significa #10-32 × 1"

![Número 10 es el diámetro, 32 son los hilos por pulgada y 1 pulgada es el largo, medido desde abajo de la cabeza](img/medida-es.png)

En pulgadas, el segundo número dice cuántos hilos caben en una pulgada: más grande es más fino. El # es un número de tabla, no una medida.

### En métrico es al revés

**M5 × 0.8 × 20** es 5 mm de diámetro, 0.8 mm entre un hilo y el siguiente, y 20 mm de largo. Aquí más chico es más fino. Si no dice el paso, es el normal.

<!-- menu: Cuáles usamos -->

## Las medidas que vas a encontrar

### #10-32 | Casi todo el robot

Estructura, placas y la cara de los motores Kraken y NEO Vortex. Todo el sistema ION de REV usa esta medida.

### 1/4-20 | Carga pesada

Bumpers y uniones que cargan mucho.

### M3 | Cosas chicas

Motores tipo 550, sensores y electrónica.

> Mientras menos medidas use el robot, menos herramientas y refacciones necesitas en el pit. Si puedes, usa #10-32.

<!-- menu: Brocas -->

## Qué broca usar

Hay dos tipos de barreno. **Para machuelear** es más chico, porque ahí cortas la rosca. **De paso** es más grande, para que el tornillo entre sin agarrar.

| Tornillo | Machuelear | De paso, justo | De paso, holgado | Diámetro | Paso de rosca |
|---|---|---|---|---|---|
| #4-40 | #43 (0.089") | #32 (0.116") | #30 (0.129") | 2.84 mm | 0.64 mm |
| #6-32 | #36 (0.107") | #27 (0.144") | #25 (0.150") | 3.51 mm | 0.79 mm |
| #8-32 | #29 (0.136") | #18 (0.170") | #16 (0.177") | 4.17 mm | 0.79 mm |
| #10-32 | #21 (0.159") | #9 (0.196") | #7 (0.201") | 4.83 mm | 0.79 mm |
| 1/4-20 | #7 (0.201") | F (0.257") | H (0.266") | 6.35 mm | 1.27 mm |
| M3 | 2.5 mm | 3.15 mm | 3.3 mm | 3 mm | 0.5 mm |
| M4 | 3.3 mm | 4.2 mm | 4.4 mm | 4 mm | 0.7 mm |
| M5 | 4.2 mm | 5.25 mm | 5.5 mm | 5 mm | 0.8 mm |
| M6 | 5 mm | 6.3 mm | 6.6 mm | 6 mm | 1 mm |

### Qué llave le queda

| Tornillo | Cabeza cilíndrica | Cabeza de botón | Tuerca |
|---|---|---|---|
| #8-32 | 9/64" | 3/32" | 11/32" |
| #10-32 | 5/32" | 1/8" | 3/8" |
| 1/4-20 | 3/16" | 5/32" | 7/16" |
| M3 | 2.5 mm | 2 mm | 5.5 mm |
| M4 | 3 mm | 2.5 mm | 7 mm |
| M5 | 4 mm | 3 mm | 8 mm |
| M6 | 5 mm | 4 mm | 10 mm |

> No uses una llave de 3 mm en un tornillo de 1/8". Entra, pero queda floja y barre la cabeza.

<!-- menu: No los mezcles -->

## Se parecen, pero no son iguales

![Cuatro roscas a escala: #10-24, #10-32, M5 y 1/4-20](img/roscas-es.png)

Diez milímetros de cada rosca, a la misma escala. El #10-32 y el M5 casi no se distinguen a simple vista.

| Se confunden | Qué pasa |
|---|---|
| #10-32 y M5 | El paso es casi igual: 0.79 y 0.80 mm. El M5 es más grueso, así que se atora en una rosca #10-32. Al revés, entra flojo y se suelta. |
| #10-32 y #10-24 | Mismo diámetro, distinto paso. Entra una vuelta y se atora. |
| #8-32 y M4 | Diámetros parecidos, pasos distintos. Se atora. |
| 1/4-20 y M6 | El M6 es más delgado y tiene otro paso. Arranca y daña la rosca. |

**Prueba con los dedos.** Un tornillo correcto entra varias vueltas sin herramienta. Si no, sácalo y revisa. Nunca lo fuerces con el taladro.

<!-- menu: Cabezas -->

## Tipos de cabeza

![Cabeza cilíndrica, de botón, plana y hexagonal; el largo se mide desde abajo de la cabeza, excepto en la plana](img/cabezas-es.png)

La línea roja es el largo que dice la bolsa. En la cabeza plana incluye la cabeza.

### Cilíndrica

La primera opción. Usa la llave más grande y aguanta más apriete.

### De botón

Más baja, para donde algo pasa cerca. La llave es más chica y se barre más fácil.

### Plana

Queda al ras, pero necesita un avellanado: 82° en pulgadas y 90° en métrico.

### Hexagonal

Se aprieta con llave o dado. Buena para 1/4-20 y más grandes.

<!-- menu: Largo -->

## Escoge el largo

![Correcto: el tornillo sale un poco de la tuerca. Corto: no llega al nylon. Largo: topa en el fondo y la cabeza no aprieta](img/largo-es.png)

Un tornillo demasiado largo en un barreno ciego se siente apretado, pero no sujeta nada.

### Con tuerca

Suma el material, la tuerca y dos hilos. Para dos placas de 1/8" con tuerca de seguridad #10-32: 1/4 + 11/64 + 1/16 ≈ 1/2".

### En aluminio machueleado

Busca que entre al menos 1.5 veces el diámetro. En #10-32 son unos 7 mm. En acero basta con una vez.

### En un Kraken

Los barrenos miden solo 1/4" de fondo. WCP recomienda 1/4" para placa de 1/16", 3/8" para placa de 1/8" y 1/2" para placa de 1/4".

> Antes de atornillar un motor o un controlador, busca en su manual cuánto puede entrar el tornillo. Uno muy largo puede dañarlo por dentro.

<!-- menu: Que no se suelten -->

## Para que no se suelten

<!-- vista: si -->

- Usa tuercas de seguridad (nylock) siempre que puedas. El tornillo debe pasar por completo el nylon.
- Cambia la tuerca si ya gira con los dedos hasta el fondo.
- En barrenos machueleados en metal, pon una gota de fijador azul (medio).
- Marca con plumón una línea del tornillo a la pieza. Si se mueve, lo ves de inmediato.

<!-- vista: no -->

- No uses fijador rojo. Necesita calor para salir.
- No pongas fijador líquido cerca de policarbonato, porque lo puede agrietar.
- No aprietes de más con el taladro. Termina a mano.

<!-- menu: Problemas -->

## Cuando algo sale mal

| Qué pasó | Qué hacer |
|---|---|
| Se barrió la cabeza | Prueba con una llave Torx un poco más grande, metida a golpes suaves. Si no, corta una ranura y usa un desarmador plano. |
| Se barrió la rosca | Atraviesa el barreno y usa tuerca, pon un inserto, o machuelea a la siguiente medida. |
| La tuerca y el tornillo giran juntos | Detén uno con una llave y gira el otro. |
| Se rompió adentro | Si sobresale, gíralo con pinzas. Si no, pide ayuda a un mentor. |
| Se afloja en cada partido | Falta tuerca de seguridad o fijador, o la unión se está moviendo y necesita más tornillos. |

> Usa lentes de seguridad siempre que taladres, cortes o saques un tornillo dañado.

<!-- menu: Sigue -->

## Para seguir

- [Cables: ruta, sujeción y reparación](../cables/index.md): cómo llevar los cables sin que se atoren ni se suelten.
- [Tabla completa de brocas](https://medesign.seas.upenn.edu/index.php/Guides.TapDrillChart): más medidas en pulgadas y métrico, de la Universidad de Pensilvania. En inglés.
- [Tornillería de REV ION](https://docs.revrobotics.com/ion-build-system/structure/hardware): largos disponibles y consejos para usarlos. En inglés.
- [Montar un Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/how-to-articles/mounting-kraken-x60): barrenos y largo de tornillo. En inglés.
