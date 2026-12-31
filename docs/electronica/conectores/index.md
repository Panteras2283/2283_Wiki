# Conectores: ponchar, soldar y probar

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/conectores/)

La mayoría de las fallas están en la punta del cable, no en medio. Aquí está cómo hacer una que aguante todo el regional.

![Tres ponchados. Bien: el cobre llena el barril y asoma un poco. Mal: hilos fuera. Mal: aprieta el plástico](img/ponchado-es.png)

Ponchar es apretar una terminal de metal contra el cobre con una herramienta especial. Unas pinzas normales no sirven.

<!-- menu: Cuál va -->

## Qué conector va en cada lugar

| Dónde | Conector | Cable | Pela |
|---|---|---|---|
| Batería | SB50 de Anderson | 6 AWG. Con 4 AWG, usa [contactos de esa medida](../../cables/index.md#que-cable-va-en-cada-lugar) | 14 mm |
| Motores | Powerpole PP45 | 14 a 10 AWG | 9.5 mm |
| Aparatos medianos | Powerpole PP30 | 16 a 12 AWG | 9.5 mm |
| Aparatos chicos | Powerpole PP15 | 20 a 16 AWG | 9.5 mm |
| Unir o reparar | Wago 221 de 4 mm², hasta 20 A. En un motor de 40 A usa PP45 | 24 a 12 AWG. No le cabe 10 AWG | 11 mm |
| Tornillos del Kraken | Terminal de ojo #6 | 10 AWG recomendado | La que pida la terminal |
| Distribución de REV, motores | Ninguno, va el cobre directo | 24 a 8 AWG | 12 mm |
| CAN y sensores de Systemcore | Molex SL, contactos de oro | 24 a 22 AWG | La que pida la terminal |

Los tornillos de corriente del Kraken X60 van a 0.9 N·m y los de CAN a 0.6 N·m. Usa los que trae: uno más largo puede dañarlo.

<!-- menu: Ponchar -->

## Haz un Powerpole paso a paso

1. **Pela 9.5 mm.** No cortes ningún hilito. Si cortaste varios, empieza otra vez.
2. **Junta los hilos.** Tuércelos un poco con los dedos para que entren todos. No les pongas soldadura.
3. **Mete el cobre en el contacto.** Escoge el contacto de tu grosor. El plástico queda afuera, pegado al barril, el tubito donde entra el cobre.
4. **Poncha.** Usa el hueco de tu medida y aprieta hasta que la herramienta se abra sola.
5. **Mete el contacto en la carcasa.** Empuja hasta oír un clic.
6. **Jálalo.** Si se sale con la mano, se iba a salir en el partido.

> Rojo con rojo y negro con negro, siempre. Antes de conectar un aparato nuevo, [mide su enchufe](../multimetro/index.md#escoge-que-mides-y-escribe-lo-que-marco): al revés, un SPARK MAX se daña para siempre.

<!-- menu: Systemcore -->

## Para Systemcore, compra los cables hechos

### US$496 | La ponchadora oficial

Es lo que pide DigiKey por la de Molex SL. Para el conector de energía se necesita otra. Los cables ya ponchados salen mucho más baratos.

### Oro | No estaño

Los puertos son de oro. Revisa que tus terminales también lo sean, porque mezclados se pueden corroer.

### Pines | Revísalos con el multímetro

Un cable comprado puede traer otro orden. Compáralo con [los pines de Systemcore](../../systemcore/index.md#que-va-en-cada-conector) antes de conectarlo.

<!-- menu: Soldar -->

## Suelda solo placas y sensores

![Tres soldaduras. Bien: forma de volcán. Fría: una bola que no se pegó. Puente: une dos puntos](img/soldadura-es.png)

Los cables de energía del robot se ponchan. La soldadura es para placas, tiras de LEDs y cables delgados de sensores.

1. **Prepárate.** Lentes, ventana abierta o extractor, y nada de comida en la mesa.
2. **Calienta el cautín.** Empieza en 350 °C con soldadura de plomo o en 370 °C sin plomo.
3. **Limpia y moja la punta.** Pásala por la esponja y ponle un poco de soldadura.
4. **Calienta las dos partes.** Toca el cable y la placa al mismo tiempo, dos o tres segundos.
5. **Acerca la soldadura a la unión.** No a la punta del cautín. Deja que fluya y retírala.
6. **No lo muevas.** Espera a que se enfríe y mira si quedó como volcán.
7. **Lávate las manos.** Sobre todo si usaste soldadura con plomo.

> Las temperaturas son un punto de partida nuestro. Los fabricantes piden de 315 a 427 °C según la soldadura. ¿Te quemaste? Agua fresca de la llave por 20 minutos, sin cremas, y avisa a un adulto.

<!-- menu: Probar -->

## Prueba tu ponchado antes de confiar en él

Haz uno de muestra con el mismo cable y la misma herramienta. Cuélgale peso o jálalo con una báscula de maleta. Si aguanta lo de la tabla, ya puedes hacer los del robot.

| Cable | Debe aguantar |
|---|---|
| 22 AWG | 3.6 kg |
| 18 AWG | 9 kg |
| 14 AWG | 23 kg |
| 12 AWG | 32 kg |
| 10 AWG | 36 kg |
| 6 AWG | 45 kg |

Son los mínimos de la norma UL 486A, tomados de Cirris y Checkline porque la norma se vende. Párate a un lado, no enfrente, por si se suelta.

> Nunca jales así un cable que ya está en el robot. A esos dales solo un jalón firme con la mano.

<!-- menu: Sí y no -->

## Lo que hace la diferencia

<!-- vista: si -->

- Usa el contacto, el hueco de la ponchadora y el cable de la misma medida.
- Mete el termofit antes de unir. Escoge el más grande que se encoja bien sobre tu cable.
- Etiqueta las dos puntas.
- Lleva al regional cables ya hechos y probados.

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
- [Portal FIRST de Molex](https://www.molex.com/en-us/experience/first-robotics): la familia SL. Las terminales que lista son de estaño; para Systemcore pide las de oro, 16-02-0103 o 16-02-0115. En inglés.
- [Guía para soldar](https://learn.adafruit.com/adafruit-guide-excellent-soldering): fotos de soldaduras buenas y malas, de Adafruit. En inglés.
- [Prueba de jalón](https://cirris.com/crimp-pull-testers-pullout-force-per-wire-size/): la tabla de fuerzas, de Cirris. En inglés.
- [Quemaduras](https://www.nhs.uk/conditions/burns-and-scalds/treatment/): qué hacer, del NHS. En inglés.

> Revisado el 30 de diciembre de 2026. Los precios y las reglas cambian: la R618 es de 2026.
