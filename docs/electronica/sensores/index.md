# Sensores y LEDs: cuál usar y cuál ya no sirve

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/sensores/)

Systemcore da 3.3 V a los sensores. El roboRIO daba 5 V, así que algunos de los que tenemos ya no funcionan igual.

![Sensor de barrera: sin pieza, la luz llega y la señal está en alto. Con una pieza en medio, la luz no llega y la señal baja](img/barrera-es.png)

Un sensor digital solo dice dos cosas: alto o bajo.

<!-- menu: Cuál uso -->

## Qué quieres saber

| Pregunta | Usa |
|---|---|
| ¿Ya llegó al tope? | Limit switch, o uno magnético si se golpea mucho |
| ¿Hay una pieza adentro? | Sensor de barrera, de un lado al otro |
| ¿Qué tan lejos está? | CANrange, por CAN |
| ¿En qué ángulo está el brazo? | CANcoder o encoder absoluto |
| ¿Hacia dónde ve el robot? | Pigeon 2, por CAN |
| ¿De qué color es? | Sensor de color de REV, a menos de 10 cm |

El encoder del motor olvida dónde está al apagarse. Por eso un brazo necesita uno absoluto.

<!-- menu: 3.3 V -->

## Funciona con 3.3 V

| Sensor | Pide | En Smart I/O |
|---|---|---|
| Limit switch mecánico | Nada | Sí |
| Limit switch magnético de REV | 3.3 a 5 V | Sí. Es NO: un cable roto parece “no tocado” |
| Barrera de Adafruit, 5 mm | 3.3 a 5.5 V | Sí |
| Through Bore Encoder de REV | 3.3 a 5 V | Sí |
| Sensor de color V3 de REV | 3.3 V | Sí, en el puerto I2C |
| Infrarrojo E18-D80NK | 5 V | No |
| Banner QS18 | 10 a 30 V | No |
| CANcoder, CANrange, Pigeon 2 | 12 V | No van ahí: van a CAN y a la distribución |

Lee la etiqueta del tuyo. En 2024 y 2025 usamos sensores infrarrojos con el roboRIO, y el código no dice el modelo. Revísalos antes de contar con ellos.

> Si un sensor pide 5 o 12 V, lo más fácil es un [CANdi](https://store.ctr-electronics.com/products/candi): lo alimenta, lo lee y manda el dato por CAN.

<!-- menu: Conéctalo -->

## Conecta un limit switch

1. **Quita la corriente.** Siempre primero.
2. **Usa dos cables.** En el switch, C (o COM) va a − y NC va a señal. NO y 3.3 V quedan libres.
3. **¿Por qué NC?** Si el cable se rompe, el robot lee lo mismo que si llegó al tope. Tu código debe detener el motor.
4. **Pruébalo con la mano.** Mira el valor en la Driver Station o en AdvantageScope antes de mover el motor.
5. **Escribe qué quiere decir.** Con NC, tocado se lee `true`. Ponlo en un comentario del código.

<!-- menu: Letras -->

## Qué quieren decir NPN, PNP, NO y NC

### NPN | Sirve

Jala la señal hacia abajo. Systemcore la mantiene arriba, así que nota el cambio. Debe funcionar también con 3.3 V.

### PNP | No lo compres

Empuja la señal hacia arriba, donde ya está. Nunca cambia. Solo sirve con un CANdi.

### NO | Abierto

Se cierra al tocarlo. Un cable roto parece “no tocado”.

### NC | Cerrado

Se abre al tocarlo. Un cable roto parece “tocado”. Úsalo en los topes.

> Esto sale de cómo está hecho el puerto: una resistencia de 1.8 kΩ que sube la señal. Las unidades alpha la tienen al revés. Todavía no lo probamos en la mesa.

<!-- menu: LEDs -->

## LEDs: los datos de un lado, la energía de otro

| Cuántos LEDs | Normal | Todos en blanco, al máximo |
|---|---|---|
| 30 | 0.6 A | 1.8 A |
| 60 | 1.2 A | 3.6 A |
| 144 | 2.9 A | 8.6 A |

Es cálculo nuestro: 20 mA por LED en uso normal y 60 mA como máximo.

1. **Alimenta la tira con un regulador de 5 V.** Nunca del pin de 3.3 V: todos los puertos juntos dan 0.85 A seguros. Escoge uno que dé más amperes que tu tira, o baja el brillo.
2. **Une los negros.** El − del regulador y el − del puerto Smart I/O deben estar conectados.
3. **Manda los datos por la señal.** Usa una tira WS2812B. WPILib no soporta WS2815 ni DotStar.
4. **¿Parpadea?** Pon un adaptador de nivel cerca del primer LED. Systemcore manda 3.3 V y algunas tiras piden 3.5 V.

<!-- menu: Sí y no -->

## Antes de comprar o montar

<!-- vista: si -->

- Cuenta los puertos: Smart I/O tiene 6. Un encoder de cuadratura usa dos.
- Deja el sensor donde no lo golpeen y donde puedas ver su luz.
- Dale un tirón de reserva al cable. Mira [Cables](../../cables/index.md).

<!-- vista: no -->

- No conectes un servo a Smart I/O. Necesita su [propia alimentación](../../systemcore/index.md#servos).
- No reutilices un cable I2C del roboRIO sin revisarlo: dos hilos van cruzados.
- No uses SPI. Systemcore no lo tiene.

<!-- menu: Sigue -->

## Para seguir

- [Systemcore](../../systemcore/index.md#que-va-en-cada-conector): los pines de cada puerto.
- [Conectores](../conectores/index.md): qué terminal llevan los sensores.
- [Entradas digitales](https://docs.wpilib.org/en/latest/docs/hardware/sensors/digital-inputs-hardware.html): de WPILib. En inglés.
- [LEDs](https://docs.wpilib.org/en/latest/docs/software/hardware-apis/misc/addressable-leds.html): tiras, energía y código, de WPILib. En inglés.
- [Hoja de datos de Systemcore](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): voltajes y corrientes. En inglés.
- [Guía de NeoPixel](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels): cómo alimentar una tira, de Adafruit. En inglés.
- [NPN o PNP](https://www.balluff.com/en-us/blog/npn-vs-pnp-sensing): con dibujos, de Balluff. En inglés.
- [Lo que se quitó en 2027](https://docs.wpilib.org/en/latest/docs/yearly-overview/removed-features.html): de WPILib. En inglés.

> Revisado el 30 de diciembre de 2026.
