# Radio y cámaras: que no se apaguen en el partido

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/radio/)

Si el radio pierde la energía un instante, el robot se queda sin conexión mientras vuelve a arrancar. Muchas veces es un cable flojo.

![De un canal de 10 A de la distribución, cable 18 AWG va directo al conector verde del radio. Un cable Ethernet va del radio a Systemcore](img/radio-es.png)

Directo quiere decir sin reguladores ni empalmes en medio.

<!-- menu: Cuál es -->

## Cuál radio tienes

| Radio | Aguanta | Qué cuidar |
|---|---|---|
| VH-109 V1 | 4.5 a 19 V | Puede regresar 12 V por el puerto RIO. No conectes ahí a Systemcore si usas el conector verde |
| VH-109 V1.5 | 4.5 a 19 V | Ya no regresa esos 12 V |
| VH-109 V2 | 4.5 a 60 V | El puerto RIO se llama ROBOT. AUX da PoE activo, no 12 V |

Mira la etiqueta. Con un V1 y el conector verde, conecta Systemcore a AUX2 y deja apagado su interruptor de PoE.

<!-- menu: Energía -->

## Dale energía directa

1. **Apaga el robot y desconecta la batería.** Siempre primero.
2. **Usa el canal 20, 21 o 22 del PDH.** Son de fusible y no se apagan por código.
3. **Pon un fusible de 10 A.** Empújalo hasta el fondo. No debe salir con los dedos.
4. **Lleva cable 18 AWG hasta el conector verde.** Pela unos 8 mm. Rojo en + y negro en −.
5. **Jala los dos cables.** En la distribución y en el radio.

**Respaldo, solo con un mentor.** También puedes darle PoE pasivo por el puerto RIO, con un inyector y de la misma fuente. Al revés, el inyector mete 12 V a Systemcore y puede dañarlo.

> En 2026, REV dice que su Radio Power Module solo es legal con el radio anterior, el OM5P. No lo uses con el VH-109 en competencia. Revisa la regla de 2027 el 9 de enero.

<!-- menu: Puertos -->

## Qué va en cada puerto

Esta tabla es para V1 y V1.5.

| Puerto | Conecta | Energía |
|---|---|---|
| RIO | Systemcore, menos con un V1 y el conector verde | Recibe PoE |
| AUX1 y AUX2 | Cámara o computadora | Puede dar PoE. Viene apagado |
| DS | Tu laptop, para configurarlo | No |

Los interruptores de AUX mandan el mismo voltaje que alimenta al radio. Enciéndelos solo si el aparato lo acepta.

<!-- menu: Cámaras -->

## Cuánto pide cada aparato

| Aparato | Voltaje | Máximo, a 12 V | Breaker |
|---|---|---|---|
| Limelight 4 | 5 a 26 V | 1.0 A | 5 o 10 A |
| Limelight 3 | 4.1 a 16 V | 0.6 A | 5 A |
| Limelight 3G | 4.1 a 16 V | 0.3 A | 5 A |
| Orange Pi 5 | Solo 5 V | 1.8 A | Con regulador |
| Quest, con QuestNav | 5 V, con cable USB-A a USB-C | 1.6 A | Con regulador o batería USB |
| Radio VH-109 | 12 V | 0.5 A | 10 A |

Los amperes son cálculo nuestro con los watts máximos del fabricante. Los Limelight 3 y 3G con botón rojo aguantan hasta 24 V. Para los de botón blanco, Limelight recomienda mucho un regulador VRM.

<!-- vista: peligro -->

> **Nunca conectes 12 V a un Orange Pi.** Es de 5 V y se quema al instante. Usa un regulador de 5 V y al menos 4 A, como el [Zinc-V](https://reduxroboticsdocs.pages.dev/zinc-v/electrical-specs), y mide su salida antes de conectarlo.

<!-- menu: Se reinicia -->

## El radio se reinicia: revisa en este orden

Apaga el robot y desconecta la batería antes de tocar los cables.

1. **Jala los dos cables de energía.** Es lo más fácil de revisar.
2. **Empuja el fusible.** Uno a medio entrar corta y conecta con los golpes.
3. **Quita lo que esté en medio.** Cada empalme o módulo es otro lugar que puede fallar.
4. **Cambia el Ethernet.** Si el clip está roto, se sale solo.
5. **Actualiza su firmware.** Las versiones anteriores a 1.2.5 podían quedarse reiniciando. Con Systemcore conviene la [2.0.0 o más nueva](https://docs.wpilib.org/en/latest/docs/yearly-overview/known-issues.html), que arregla la dirección que le da.
6. **Muévelo.** Alto, lejos de motores y sin caja, para que no se caliente.
7. **Sacude el robot.** Conectado con cable y deshabilitado, mueve los cables y mira que las luces no cambien.

<!-- menu: Sí y no -->

## Para que aguante

<!-- vista: si -->

- Sujeta cada Ethernet cerca de las dos puntas.
- Lleva un radio configurado de repuesto, si tienes otro.
- Pon la cámara en su propio canal, no junto con el radio.

<!-- vista: no -->

- No uses un switch de red si alcanzan los puertos del radio.
- No conectes un switch al puerto RIO: puede recibir energía de regreso y dañarse.
- No alimentes un Orange Pi con el USB de Systemcore. No alcanza.

<!-- menu: Sigue -->

## Para seguir

- [Systemcore](../../systemcore/index.md#como-configurar-el-radio): cómo configurar el radio y qué dirección tiene cada cosa.
- [Diagnóstico](../diagnostico/index.md): si la Driver Station no conecta.
- [Cableado del radio](https://frc-radio.vivid-hosting.net/overview/wiring-your-radio): del fabricante. En inglés.
- [Puertos del radio](https://frc-radio.vivid-hosting.net/tech-specs/ports): del fabricante. En inglés.
- [Reinicios del radio](https://frc-radio.vivid-hosting.net/overview/support/known-issues/1-flash-memory-corruption-causes-bootloop): la falla que arregla el firmware 1.2.5. En inglés.
- [Cómo cablear un robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): el radio paso a paso, de WPILib. En inglés.
- [Limelight 4](https://docs.limelightvision.io/docs/docs-limelight/getting-started/limelight-4): voltaje y cableado. En inglés.
- [PhotonVision](https://docs.photonvision.org/en/latest/docs/quick-start/wiring.html): cómo alimentar un Orange Pi. En inglés.
- [Radio Power Module](https://docs.revrobotics.com/ion-control/rpm/gs): con qué radio es legal, de REV. En inglés.

> Revisado el 30 de diciembre de 2026. Las reglas son de 2026.
