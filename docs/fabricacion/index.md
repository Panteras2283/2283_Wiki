# Fabricar piezas: medidas que sí salen

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/fabricacion/)

Busca aquí la medida antes de dibujar la pieza. Si quieres saber por qué es esa, abre su guía.

<!-- menu: Medidas -->

## Busca tu medida

![Ejemplos a escala. Láser en aluminio de 3.2 mm: barreno 3.2, orilla 6.4, ranura 3.2 y tornillo #10 a 10 mm. 5052 de 1.6 mm doblado: ceja de 10, barreno a 6.4 del doblez y alivio de 1.6 por 3.7. MDF o acrílico de 6 mm: barreno 6, orilla 9 y puente 6. Impresión en PLA: súmale 0.2 al barreno, M3 de 3.4, #10 de 5.2 y 0.3 para que deslice](img/fbmedidas-es.png)

Son mínimos, en milímetros. Más grande siempre es más fácil de fabricar.

### Láser en metal

<!-- vista: fabrica -->

| Lámina | Barreno y puente | Borde a la orilla | Ranura | Tornillo #10, centro a orilla |
|---|---|---|---|---|
| 1.6 mm | 1.6 mm | 3.2 mm | 2 mm | 10 mm |
| 2.3 mm | 2.3 mm | 4.6 mm | 2.3 mm | 10 mm |
| 3.2 mm | 3.2 mm | 6.4 mm | 3.2 mm | 10 mm |
| 4.8 mm | 4.8 mm | 9.6 mm | 4.8 mm | 12 mm |
| 6.35 mm | 6.4 mm | 12.7 mm | 6.4 mm | 15 mm |

### 5052 doblado

<!-- vista: fabrica -->

| Lámina | Ceja mínima | Barreno a línea de doblez | Alivio, ancho | Alivio, fondo |
|---|---|---|---|---|
| 1.6 mm | 10 mm | 6.4 mm | 1.6 mm | 3.7 mm |
| 2.3 mm | 12 mm | 9.2 mm | 2.3 mm | 5.1 mm |
| 3.2 mm | 14 mm | 12.8 mm | 3.2 mm | 6.9 mm |

### MDF y acrílico

<!-- vista: fabrica -->

| Lámina | Puente | Borde a la orilla | Barreno |
|---|---|---|---|
| 3 mm | 3 mm | 4.5 mm | 3 mm |
| 6 mm | 6 mm | 9 mm | 6 mm |
| 9 mm | 9 mm | 13.5 mm | 9 mm |
| 12 mm | 12 mm | 18 mm | 12 mm |

### Impresión 3D

<!-- vista: fabrica -->

| Plástico | Súmale al barreno | Tornillo M3 | Tornillo #10 | Desliza |
|---|---|---|---|---|
| PLA | 0.2 mm | 3.4 mm | 5.2 mm | 0.3 mm |
| PETG | 0.3 mm | 3.5 mm | 5.3 mm | 0.3 mm |

> La ceja de **10 mm** es regla del equipo y alcanza en lámina de 1.6 mm. En lámina más gruesa manda el dado del taller: [Lámina doblada](lamina/index.md).

<!-- menu: Guías -->

## Abre la guía de tu proceso

![Seis guías: barrenos, láser en metal, lámina doblada, MDF y acrílico, impresión 3D y seguridad](img/fbguias-es.png)

- [Barrenos](barrenos/index.md): de qué tamaño, y a cuánto de la orilla.
- [Láser en metal](laser/index.md): qué se puede cortar y cómo mandar el archivo.
- [Lámina doblada](lamina/index.md): cejas, radios y alivios.
- [MDF y acrílico](mdf-acrilico/index.md): ranuras que embonan y qué no cortar.
- [Impresión 3D](impresion-3d/index.md): holguras, paredes e insertos.
- [Seguridad](seguridad/index.md): léela antes de prender una máquina.

<!-- menu: Tolerancia -->

## Qué es una tolerancia

![Pides 50 mm con ±0.3. La pieza llega entre 49.7 y 50.3, y todo eso cuenta como bien hecha](img/fbtol-es.png)

Ninguna máquina da la medida exacta. La tolerancia dice cuánto puede fallar y todavía sirve.

### Pide poca precisión

Solo donde algo embona: baleros, ejes, pestañas. En lo demás, deja lo normal del taller.

### Deja espacio

Si dos piezas se pueden mover 0.3 mm cada una, el barreno del tornillo tiene que aguantar las dos.

<!-- menu: Fuentes -->

## De dónde sale cada número

![Tres hojas: una norma ISO, un taller y una conversación de foro](img/fbfuentes-es.png)

- **Estándar:** lo acordó la industria, como ISO o ASME. Sirve en cualquier taller.
- **Taller o fabricante:** lo que pide quien corta o quien hace la pieza. Otro taller puede pedir más.
- **Foro:** lo que les salió a otros equipos en Chief Delphi. Pruébalo antes.

Cada tabla de las guías dice cuál de los tres es. Si el taller te pide algo distinto, gana el taller.

<!-- menu: Prueba tu máquina -->

## Prueba tu máquina primero

Cada láser y cada impresora salen distintos. Corta una pieza chica y usa **tu** número.

![Cuatro piezas de prueba: tiras para medir el kerf, ranuras de varios anchos, placa con cuatro barrenos de balero y pieza impresa con barrenos y eje](img/fbprueba-es.png)

- **Kerf:** junta las 10 tiras de un lado, mide el hueco y divídelo entre 11. [DXF](prueba/kerf.dxf) · [SVG](prueba/kerf.svg)
- **Ranuras:** mete tu lámina en cada una y quédate con la que entra con la mano. 3 mm: [DXF](prueba/ranuras-3mm.dxf) · [SVG](prueba/ranuras-3mm.svg). 6 mm: [DXF](prueba/ranuras-6mm.dxf) · [SVG](prueba/ranuras-6mm.svg)
- **Balero en placa:** prueba cuál entra a presión. [DXF](prueba/balero-metal.dxf) · [SVG](prueba/balero-metal.svg)
- **Impresión:** prueba la holgura con el eje de 10 mm, y el balero en su pieza. [Holgura](prueba/holgura-impresa.stl) · [Balero de 1.125"](prueba/balero-impreso.stl) · [608](prueba/balero-608.stl) · [Hexagonal](prueba/hexagonal.stl)

En kerf y ranuras, apaga la compensación del láser; en la impresa, la de barrenos. Si no, mides el programa y no la máquina. La placa de balero va al revés: que el taller la corte a la medida, como cualquier pieza.

### Qué medida es cada barreno

Cuenta los puntos: un punto es la primera medida. En las ranuras, el barreno redondo está del lado de la más angosta.

| Pieza | Medidas, en orden |
|---|---|
| Ranuras de 3 mm | 2.2, 2.4, 2.6, 2.8, 3.0, 3.2 y 3.4 mm |
| Ranuras de 6 mm | 5.0, 5.2, 5.4, 5.6, 5.8, 6.0 y 6.2 mm |
| Balero en placa | 28.45, 28.50, 28.55 y 28.60 mm |
| Holgura impresa | 10.0, 10.1, 10.2, 10.3, 10.4 y 10.5 mm |
| Balero de 1.125" impreso | 28.55, 28.65, 28.75 y 28.85 mm |
| Balero 608 impreso | 22.0, 22.1, 22.2 y 22.3 mm |
| Hexagonal de 1/2" impresa | 12.8, 12.9, 13.0, 13.1, 13.2 y 13.3 mm |

El balero de 1.125" mide 28.575 mm por fuera. Son las medidas del dibujo: sin compensación, cada ranura sale más ancha por el kerf.

<!-- vista: peligro -->

> **No dejes sola la cortadora mientras corta, y no metas PVC.** MDF y acrílico prenden fuego, y el PVC suelta cloro. Lee [Seguridad](seguridad/index.md) antes de la primera pieza.

<!-- menu: Qué falta -->

## Qué falta

- Medir el kerf y las holguras en las máquinas que usa el equipo.
- Confirmar con el taller su dado, su radio de doblez y su tolerancia.
- Cortar y armar las piezas de prueba: todavía nadie las hace.

Fuentes leídas el 31 de diciembre de 2026. Las medidas no se han probado en nuestro robot.
