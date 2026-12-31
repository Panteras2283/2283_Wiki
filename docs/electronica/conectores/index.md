# Conectores: ponchar, soldar y probar

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/conectores/)

La mayoría de las fallas están en la punta del cable, no en medio. Aquí está cómo hacer una que aguante todo el regional.

![Tres ponchados. Bien: el cobre llena el barril y asoma un poco. Mal: hilos fuera. Mal: aprieta el plástico](img/ponchado-es.png)

Ponchar es apretar una terminal de metal contra el cobre con una herramienta especial.

![Bien: ponchadora con huecos de varias medidas. Mal: pinzas normales](img/herramienta-es.png)

- **Ponchadora:** tiene un hueco para cada medida.
- **Pinzas normales:** no sirven. Aplastan la terminal y el cable se puede salir.

<!-- menu: Cuál va -->

## Qué conector va en cada lugar

Arriba está el conector y abajo cuánto pelar. El cobre pelado está a la misma escala en todos.

![Diez conectores con su largo de pelado: SB50 14 mm, Powerpole PP45, PP30 y PP15 9.5 mm, Wago 221 11 mm, terminal de ojo según la terminal, PDH 12 mm, Molex SL 2.5 a 3.2 mm, Micro-Fit+ 2.5 a 2.9 mm y puntera 8 mm](img/cualva-es.png)

- **Batería: SB50.** Con cable 6 AWG. Con 4 AWG, usa [contactos de esa medida](../../cables/index.md#que-cable-va-en-cada-lugar).
- **Motores: Powerpole PP45.** 14 a 10 AWG. Su contacto es una U abierta.
- **Aparatos medianos: PP30.** 16 a 12 AWG.
- **Aparatos chicos: PP15.** 20 a 16 AWG. La carcasa es la misma, cambia el contacto.
- **Unir o reparar: Wago 221.** Hasta 20 A. En un motor de 40 A usa PP45. No le cabe 10 AWG.
- **Tornillos del Kraken: terminal de ojo #6.** Pela lo que pida la terminal. 10 AWG recomendado.
- **Distribución de REV: nada.** El cobre entra directo.
- **CAN y sensores de Systemcore: Molex SL.** 24 a 22 AWG, con contactos de oro.
- **Energía de Systemcore: Micro-Fit+.** El largo es para el cable de CAN, 20 AWG. El de energía, 18 AWG, está por confirmar.
- **Conectores chicos de botón, como los del CANivore: puntera.** Es un tubito que junta los hilos. Es opcional.

<!-- vista: detalle -->

| Dónde | Conector | Cable | Pela |
|---|---|---|---|
| Batería | SB50 de Anderson | 6 AWG. Con 4 AWG, usa [contactos de esa medida](../../cables/index.md#que-cable-va-en-cada-lugar) | 14 mm |
| Motores | Powerpole PP45 | 14 a 10 AWG | 9.5 mm |
| Aparatos medianos | Powerpole PP30 | 16 a 12 AWG | 9.5 mm |
| Aparatos chicos | Powerpole PP15 | 20 a 16 AWG | 9.5 mm |
| Unir o reparar | Wago 221 de 4 mm², hasta 20 A. En un motor de 40 A usa PP45 | De 2, 3 o 5 palancas del mismo lado: 24 a 12 AWG. En línea, 221-2401: 18 a 12 AWG de hilos. A ninguno le cabe 10 AWG | 11 mm |
| Tornillos del Kraken | Terminal de ojo #6 | 10 AWG recomendado | La que pida la terminal |
| Distribución de REV, motores | Ninguno, va el cobre directo | 24 a 8 AWG | 12 mm |
| CAN y sensores de Systemcore | Molex SL, contactos de oro | 24 a 22 AWG | 2.5 a 3.2 mm |
| Energía de Systemcore | Micro-Fit+ | 18 AWG para energía, 20 AWG para CAN | 2.5 a 2.9 mm en 20 AWG. En 18 AWG, por confirmar |
| Conectores chicos de botón (Weidmüller) | Puntera, opcional | 24 a 16 AWG | 8 mm |

Usa los tornillos que trae el Kraken X60: uno más largo puede dañarlo. Los de corriente van a 0.9 N·m y los de CAN a 0.6 N·m.

![Atrás de un Kraken: dos tornillos grandes para el rojo y el negro, a 0.9 N·m, y dos chicos para CAN, a 0.6 N·m](../motores/img/kraken-es.png)

<!-- menu: Ponchar -->

## Haz un Powerpole paso a paso

![Pela 9.5 mm, tuerce los hilos, mete el cobre en el contacto, poncha, empuja el contacto en la carcasa hasta el clic y jala](img/powerpole-es.png)

1. **Pela 9.5 mm.** No cortes ningún hilito. Si cortaste varios, empieza otra vez.
2. **Junta los hilos.** Tuércelos un poco con los dedos. No les pongas soldadura.
3. **Mete el cobre en el contacto.** Escoge el de tu grosor. El plástico queda afuera, pegado al barril, el tubito donde entra el cobre.
4. **Poncha.** Usa el hueco de tu medida y aprieta hasta que la herramienta se abra sola.
5. **Mételo en la carcasa.** La orilla con gancho va hacia el resorte plano. Empuja hasta oír un clic.
6. **Jálalo.** Si se sale con la mano, se iba a salir en el partido.

**El PP45 es distinto.** Su barril es una U abierta: pon primero el contacto en la ponchadora, con la U hacia arriba, y luego mete el cobre.

![Bien: rojo con rojo y negro con negro. Mal: cruzados. Las carcasas se deslizan una sobre la otra](img/unepp-es.png)

- **Bien:** rojo con rojo y negro con negro, siempre.
- **Mal:** al revés, un SPARK MAX se daña para siempre.
- **Para juntar dos carcasas, deslízalas.** Si las encajas a presión, se rompen.

> Antes de conectar un aparato nuevo, [mide su enchufe](../multimetro/index.md#escoge-que-mides-y-escribe-lo-que-marco).

<!-- menu: Systemcore -->

## Para Systemcore, compra los cables hechos

![La ponchadora cuesta US$496 y el cable hecho sale mejor. Oro con oro bien, estaño con oro mal. Un multímetro revisa a qué pin llega cada cable](img/sccables-es.png)

### US$496 | La ponchadora oficial

Es lo que pide DigiKey por la de Molex SL. El conector de energía necesita otras dos, una para 18 AWG y otra para 20 AWG. Los cables ya ponchados salen mucho más baratos.

### Oro | No estaño

Los puertos son de oro. Revisa que tus terminales también lo sean, porque mezclados se pueden corroer.

### Pines | Revísalos con el multímetro

Un cable comprado puede traer otro orden. Busca con continuidad a qué pin llega cada cable y compáralo con [los pines de Systemcore](../../systemcore/index.md#que-va-en-cada-conector) antes de conectarlo.

<!-- menu: Soldar -->

## Suelda solo placas y sensores

![Tres soldaduras. Bien: forma de volcán. Fría: una bola que no se pegó. Puente: une dos puntos](img/soldadura-es.png)

![Se suelda: placas, tiras de LEDs y sensores. No se suelda: cables de energía](img/sueldaono-es.png)

- **Se suelda:** placas, tiras de LEDs y cables delgados de sensores.
- **No se suelda, se poncha:** los cables de energía del robot.

![Prepárate, calienta el cautín a 350 o 370 °C, limpia la punta, calienta las dos partes, acerca la soldadura, espera y lávate las manos](img/soldar-es.png)

1. **Prepárate.** Lentes, ventana abierta o extractor, y nada de comida en la mesa.
2. **Calienta el cautín.** Empieza en 350 °C con soldadura de plomo o en 370 °C sin plomo.
3. **Limpia y moja la punta.** Pásala por la esponja y ponle un poco de soldadura.
4. **Calienta las dos partes.** Toca el cable y la placa al mismo tiempo, dos o tres segundos.
5. **Acerca la soldadura a la unión.** No a la punta del cautín. Deja que fluya y retírala.
6. **No lo muevas.** Espera a que se enfríe y mira si quedó como volcán.
7. **Lávate las manos.** Sobre todo si usaste soldadura con plomo.

![Los fabricantes piden de 315 a 427 °C, nosotros empezamos en 350 o 370. Una quemada va bajo la llave 20 minutos](img/calorquema-es.png)

- **Temperatura:** 350 y 370 °C son un punto de partida nuestro. Los fabricantes piden de 315 a 427 °C según la soldadura.
- **¿Te quemaste?** Agua fresca de la llave por 20 minutos, sin cremas, y avisa a un adulto.

<!-- menu: Probar -->

## Prueba tu ponchado antes de confiar en él

![Haz una muestra, cuélgale peso, párate a un lado, y en el robot solo jala con la mano](img/prueba-es.png)

- **Haz uno de muestra** con el mismo cable y la misma herramienta.
- **Cuélgale peso** o jálalo con una báscula de maleta. Si aguanta lo de abajo, ya puedes hacer los del robot.
- **Párate a un lado,** no enfrente, por si se suelta.
- **Nunca jales así un cable que ya está en el robot.** A esos dales solo un jalón firme con la mano.

![Cuánto debe aguantar: 22 AWG 3.6 kg, 18 AWG 9 kg, 14 AWG 23 kg, 12 AWG 32 kg, 10 AWG 36 kg y 6 AWG 45 kg](img/aguanta-es.png)

<!-- vista: detalle -->

| Cable | Debe aguantar |
|---|---|
| 22 AWG | 3.6 kg |
| 18 AWG | 9 kg |
| 14 AWG | 23 kg |
| 12 AWG | 32 kg |
| 10 AWG | 36 kg |
| 6 AWG | 45 kg |

Son los mínimos de la norma UL 486A, tomados de Cirris y Checkline porque la norma se vende.

<!-- menu: Sí y no -->

## Lo que hace la diferencia

![Bien: contacto, hueco y cable de la misma medida, termofit antes de unir, etiqueta en las dos puntas y cables de repuesto](img/confsi-es.png)

<!-- vista: si -->

- Usa el contacto, el hueco de la ponchadora y el cable de la misma medida.
- Mete el termofit antes de unir. Escoge el más grande que se encoja bien sobre tu cable.
- Etiqueta las dos puntas.
- Lleva al regional cables ya hechos y probados.

![Mal: soldadura en un cable que se va a ponchar, dos cables en una terminal y apretar otra vez un mal ponchado](img/confno-es.png)

<!-- vista: no -->

- No pongas soldadura en un cable que vas a ponchar.
- No metas dos cables en la misma terminal de la distribución. La regla R618 de 2026 permite uno.
- No arregles un mal ponchado apretándolo otra vez. Córtalo y haz otro.

<!-- menu: Sigue -->

## Para seguir

- [Cables](../../cables/index.md): qué grosor usar, cuánto pelar y cómo reparar uno.
- [Multímetro](../multimetro/index.md): cómo saber si tu cable quedó bien.
- [Powerpole](https://www.farnell.com/datasheets/3046063.pdf): contactos y grosores, de Anderson. En inglés.
- [Cómo ponchar un Powerpole](https://www.westmountainradio.com/pdf/PWRcrimpmanual.pdf): con dibujos, de West Mountain Radio. En inglés.
- [Conectores Anderson](https://docs.revrobotics.com/brushless/tips/anderson-connectors): consejos de REV. En inglés.
- [Cableado del Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity): tornillos y torque, de WCP. En inglés.
- [Largo de pelado de Molex SL](https://static.chipdip.ru/lib/280/DOC011280319.pdf): la hoja de la ponchadora 63811-8700, de Molex. En inglés.
- [Cableado básico de WPILib](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-1/basic-robot-wiring.html): conectores de botón y punteras. En inglés.
- [Portal FIRST de Molex](https://www.molex.com/en-us/experience/first-robotics): la familia SL. Las terminales que lista son de estaño; para Systemcore pide las de oro, 16-02-0103 o 16-02-0115. En inglés.
- [Guía para soldar](https://learn.adafruit.com/adafruit-guide-excellent-soldering): fotos de soldaduras buenas y malas, de Adafruit. En inglés.
- [Prueba de jalón](https://cirris.com/crimp-pull-testers-pullout-force-per-wire-size/): la tabla de fuerzas, de Cirris. En inglés.
- [Quemaduras](https://www.nhs.uk/conditions/burns-and-scalds/treatment/): qué hacer, del NHS. En inglés.

> Revisado el 31 de diciembre de 2026. Los precios y las reglas cambian: la R618 es de 2026.
