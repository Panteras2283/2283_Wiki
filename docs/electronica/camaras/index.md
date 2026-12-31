# Cámaras: conéctalas sin quemarlas

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/camaras/)

Cada cámara lleva dos cables: uno de energía, desde la distribución, y uno de red, al [radio](../radio/index.md).

![La Limelight recibe 12 V de un canal de 5 A y va por red a AUX1. El Orange Pi recibe 5 V de un regulador y va por red a AUX2. La otra cámara va por USB al Orange Pi](img/camaras-es.png)

En el código de 2026 Hurakán trae dos: una Limelight, `limelight-three`, y una Arducam, `arducam_left`, que va a una computadora con PhotonVision. **Falta confirmar qué Limelight es y qué computadora usamos.** El dibujo pone un Orange Pi 5 como ejemplo.

<!-- menu: Voltaje -->

## Cuánto pide cada aparato

![Limelight 4, de 5 a 26 V. Limelight 3 y 3G, de 4.1 a 16 V, o 24 V con botón rojo. Orange Pi 5 y Quest, solo 5 V. La batería da cerca de 12 V](img/camvolts-es.png)

Si la barra verde cruza la franja de la batería, aguanta ese voltaje. Si es roja, necesita un regulador de 5 V.

> **¿Limelight 3 o 3G de botón blanco?** Pásala por un regulador VRM. Los motores del swerve hacen picos de voltaje al frenar, y [Limelight lo recomienda](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-3) mucho.

<!-- vista: peligro -->

> **Nunca conectes 12 V a un Orange Pi.** Es de 5 V: 12 V lo pueden quemar. Usa un regulador de 5 V y al menos 4 A, como el [Zinc-V](https://reduxroboticsdocs.pages.dev/zinc-v/electrical-specs), y mide su salida antes de conectarlo.

<!-- vista: detalle -->

| Aparato | Voltaje | Máximo, a 12 V | Breaker |
|---|---|---|---|
| Limelight 4 | 5 a 26 V | 1.0 A | 5 o 10 A |
| Limelight 3 | 4.1 a 16 V | 0.6 A | 5 A |
| Limelight 3G | 4.1 a 16 V | 0.3 A | 5 A |
| Orange Pi 5 | Solo 5 V | 1.8 A | Con regulador |
| Quest, con QuestNav | 5 V, con cable USB-A a USB-C | 1.6 A | Con regulador o batería USB |
| Radio VH-109 | 12 V | 0.5 A | 10 A |

Los amperes son cálculo nuestro con los watts máximos del fabricante. Los Limelight 3 y 3G con botón rojo aguantan hasta 24 V.

<!-- menu: Limelight -->

## Conecta una Limelight

![Apaga y desconecta, dale un canal de 5 A con cable 18 AWG, conéctala a AUX1, ponle una dirección fija y sujeta los dos cables](img/camlime-es.png)

1. **Apaga el robot y desconecta la batería.** Siempre primero.
2. **Dale su propio canal.** Breaker de 5 A y cable de 18 a 20 AWG. La Limelight 4 también acepta uno de 10 A. Si es una 3 o 3G de botón blanco, pon el VRM en medio.
3. **Conéctala a AUX1.** Con un cable Ethernet y el PoE apagado.
4. **Ponle una dirección fija.** Abre su página, escoge Static y pon `10.22.83.11`, máscara `255.255.255.0` y gateway `10.22.83.1`. Reinicia el robot y abre `10.22.83.11:5801`.
5. **Sujeta los dos cables.** Cerca de la cámara y cerca del radio.

Con dos Limelight, dale a cada una un número distinto, del 6 al 19. En 2027 también necesita firmware de 2027.

<!-- menu: PhotonVision -->

## Conecta una computadora con PhotonVision

![Regulador de 5 V y 4 A o más, mide su salida, conecta los 5 V, conecta la red a AUX2 y la cámara por USB](img/camorange-es.png)

1. **Pon un regulador de 5 V.** De 4 A o más, entre la distribución y la computadora. Usa el breaker que pide el manual del regulador.
2. **Mide su salida.** Antes de conectar nada, el [multímetro](../multimetro/index.md) debe marcar cerca de 5 V.
3. **Conecta la energía.** Un Orange Pi 5 tiene dos puertos USB-C y solo uno recibe energía: mira cuál en su [manual](https://cdn.shopify.com/s/files/1/0252/6615/9704/files/OrangePi_5_RK3588S_User_Manual_v0.7.pdf).
4. **Conéctala a AUX2.** Con un cable Ethernet y el PoE apagado.
5. **Conecta la cámara.** Por USB, a la computadora y no a Systemcore.

Con un V1 alimentado por 12V, Systemcore ocupa AUX2 y falta un puerto. Mira [qué va en cada puerto](../radio/index.md#que-va-en-cada-puerto) y [cuándo usar un switch](../radio/index.md#switch-de-red-solo-si-faltan-puertos).

<!-- menu: PoE -->

## PoE: déjalo apagado

PoE es mandar energía por el cable de red. Nuestras cámaras no lo necesitan.

![V1 y V1.5 mandan 12 V por AUX. V2 manda cerca de 54 V](img/campoe-es.png)

### Radio V1 o V1.5

AUX manda el mismo voltaje que recibe el radio, sin preguntar. Viene apagado: lo prenden los [interruptores de abajo](../radio/index.md#los-interruptores-de-abajo).

### Radio V2

AUX da PoE activo, [cerca de 54 V](https://www.chiefdelphi.com/t/vivid-hosting-robot-radio-v2/517417?page=2), si el radio recibe energía por 12V. Un adaptador PoE hecho para 12 V ya no sirve.

La Limelight 4 [ya no acepta PoE](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4). Dale siempre su cable de energía.

<!-- menu: Sí y no -->

## Para que no fallen

![Bien: cada cámara en su canal, Ethernet sujeto en las dos puntas y la misma versión en la computadora y en el código](img/camsi-es.png)

<!-- vista: si -->

- Pon la cámara en su propio canal, no junto con el radio.
- Sujeta cada Ethernet cerca de las dos puntas.
- Usa la misma versión de PhotonVision en la computadora y en el código.

![Mal: 12 V a un Orange Pi, un Orange Pi en el USB de Systemcore, PoE prendido y 18 V a una cámara](img/camno-es.png)

<!-- vista: no -->

- No conectes 12 V a un Orange Pi. Lo pueden quemar.
- No alimentes un Orange Pi con el USB de Systemcore. No alcanza.
- No prendas el PoE de AUX si no sabes qué voltaje acepta el aparato.
- No uses el Radio Power Module de REV con el PoE prendido: manda 18 V a la cámara.

<!-- menu: Sigue -->

## Para seguir

- [Radio](../radio/index.md): puertos, energía, luces y qué hacer si no conecta.
- [El robot completo](../robot/index.md): dónde van las dos cámaras de Hurakán.
- [Multímetro](../multimetro/index.md): cómo medir la salida del regulador.
- [Limelight 4](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4): voltaje y cableado. En inglés.
- [Limelight 3](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-3): voltaje, cableado y botón blanco o rojo. En inglés.
- [PhotonVision](https://docs.photonvision.org/en/latest/docs/quick-start/wiring.html): cómo alimentar un Orange Pi. En inglés.
- [QuestNav](https://github.com/QuestNav/QuestNav/tree/main/docs): cómo alimentar un Quest. En inglés.
- [Direcciones IP](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/ip-configurations.html): cuáles puedes usar, de WPILib. En inglés.

> Revisado el 31 de diciembre de 2026. Todavía no probamos estos pasos en el robot.
