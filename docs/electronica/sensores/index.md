# Sensores y LEDs: cuál usar y cuál ya no sirve

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/sensores/)

Systemcore da 3.3 V a los sensores. El roboRIO daba 5 V, así que algunos de los que tenemos ya no funcionan igual.

![Sensor de barrera: sin pieza, la luz llega y la señal está en alto. Con una pieza en medio, la luz no llega y la señal baja](img/barrera-es.png)

Un sensor digital solo dice dos cosas: alto o bajo.

<!-- menu: Cuál uso -->

## Qué quieres saber

![Seis sensores: limit switch, barrera, CANrange, encoder absoluto, Pigeon 2 y sensor de color](img/cualsensor-es.png)

- **¿Ya llegó al tope?** Limit switch, o uno magnético si se golpea mucho.
- **¿Hay una pieza adentro?** Sensor de barrera, de un lado al otro.
- **¿Qué tan lejos está?** CANrange, por CAN.
- **¿En qué ángulo está el brazo?** CANcoder o encoder absoluto.
- **¿Hacia dónde ve el robot?** Pigeon 2, por CAN.
- **¿De qué color es?** Sensor de color de REV, a menos de 10 cm.

### Por qué un brazo necesita un encoder absoluto

![Al prender, con el brazo a 40 grados: el encoder del motor dice 0 y el absoluto dice 40](img/olvida-es.png)

- **Encoder del motor:** olvida dónde está al apagarse. Prende en cero.
- **Encoder absoluto:** al prender ya sabe el ángulo.

<!-- menu: 3.3 V -->

## Funciona con 3.3 V

![Ocho sensores y el voltaje que piden, comparados con los 3.3 V de Systemcore: cinco funcionan, dos no, y los de CAN se alimentan con 12 V](img/volts-es.png)

<!-- vista: detalle -->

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

### Si pide 5 o 12 V, usa un CANdi

![Un sensor de 5 o 12 V conectado a un CANdi, que lo alimenta, lo lee y manda el dato por CAN a Systemcore](img/candi-es.png)

Es lo más fácil. El [CANdi](https://store.ctr-electronics.com/products/candi) tiene dos entradas y da hasta 0.3 A en total a sus sensores.

<!-- menu: Conéctalo -->

## Conecta un limit switch

![Cinco pasos: quitar la corriente, C a − y NC a señal, un cable roto también detiene el motor, probar con la mano y anotarlo en el código](img/conectalimit-es.png)

1. **Quita la corriente.** Siempre primero.
2. **Usa dos cables.** En el switch, C (o COM) va a − y NC va a señal. NO y 3.3 V quedan libres.
3. **¿Por qué NC?** Si el cable se rompe, el robot lee lo mismo que si llegó al tope. Tu código debe detener el motor.
4. **Pruébalo con la mano.** Mira el valor antes de mover el motor: en la página System del [panel de Systemcore](https://docs.wpilib.org/en/stable/docs/software/systemcore-info/systemcore-web-dashboard.html), o en AdvantageScope si tu código lo publica.
5. **Escribe qué quiere decir.** Con NC, tocado se lee `true`. Ponlo en un comentario del código.

<!-- menu: Letras -->

## Qué quieren decir NPN, PNP, NO y NC

![NPN baja la señal. PNP la deja igual. NO está abierto y se cierra al tocarlo. NC está cerrado y se abre al tocarlo](img/letras-es.png)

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

![La distribución alimenta un regulador de 5 V y este a la tira. Systemcore manda solo los datos. El − del regulador y el de Systemcore van unidos](img/ledcable-es.png)

![Corriente de 30, 60 y 144 LEDs, en uso normal y todos en blanco. Casi siempre pasa de los 0.85 A que da Systemcore](img/cuantosleds-es.png)

<!-- vista: detalle -->

| Cuántos LEDs | Normal | Todos en blanco, al máximo |
|---|---|---|
| 30 | 0.6 A | 1.8 A |
| 60 | 1.2 A | 3.6 A |
| 144 | 2.9 A | 8.6 A |

Es cálculo nuestro: 20 mA por LED en uso normal y 60 mA como máximo.

![Cuatro pasos: regulador de 5 V, unir los negros, datos por la señal y adaptador de nivel si parpadea](img/tiraled-es.png)

1. **Alimenta la tira con un regulador de 5 V.** Nunca del pin de 3.3 V: todos los puertos juntos dan 0.85 A seguros. Escoge uno que dé más amperes que tu tira, o baja el brillo.
2. **Une los negros.** El − del regulador y el − del puerto Smart I/O deben estar conectados.
3. **Manda los datos por la señal.** Usa una tira WS2812B. WPILib no soporta WS2815 ni DotStar.
4. **¿Parpadea?** Pon un adaptador de nivel cerca del primer LED. Systemcore manda 3.3 V y algunas tiras piden 3.5 V.

<!-- menu: Sí y no -->

## Antes de comprar o montar

![Bien: contar los seis puertos, proteger el sensor con su luz a la vista y dejar una curva floja en el cable](img/sensorsi-es.png)

<!-- vista: si -->

- Cuenta los puertos: Smart I/O tiene 6. Un encoder de cuadratura usa dos.
- Deja el sensor donde no lo golpeen y donde puedas ver su luz.
- Dale un tirón de reserva al cable. Mira [Cables](../../cables/index.md).

![Mal: un servo en Smart I/O, un cable I2C del roboRIO con dos hilos cruzados, SPI, y el + tocando el −](img/sensorno-es.png)

<!-- vista: no -->

- No conectes un servo a Smart I/O. Necesita su [propia alimentación](../../systemcore/index.md#servos).
- No reutilices un cable I2C del roboRIO sin revisarlo: dos hilos van cruzados.
- No uses SPI. Systemcore no lo tiene.
- No dejes que el + toque el −. Un corto apaga el 3.3 V de todos los sensores.

<!-- menu: Sigue -->

## Para seguir

- [Systemcore](../../systemcore/index.md#que-va-en-cada-conector): los pines de cada puerto.
- [Componentes](../componentes/index.md): CANcoder, Pigeon 2.0 y Through Bore, con sus cables y sus luces.
- [Conectores](../conectores/index.md): qué terminal llevan los sensores.
- [Entradas digitales](https://docs.wpilib.org/en/latest/docs/hardware/sensors/digital-inputs-hardware.html): de WPILib. En inglés.
- [LEDs](https://docs.wpilib.org/en/latest/docs/software/hardware-apis/misc/addressable-leds.html): tiras, energía y código, de WPILib. En inglés.
- [Hoja de datos de Systemcore](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): voltajes y corrientes. En inglés.
- [Guía de NeoPixel](https://learn.adafruit.com/adafruit-neopixel-uberguide/powering-neopixels): cómo alimentar una tira, de Adafruit. En inglés.
- [NPN o PNP](https://www.balluff.com/en-us/blog/npn-vs-pnp-sensing): con dibujos, de Balluff. En inglés.
- [Lo que se quitó en 2027](https://docs.wpilib.org/en/latest/docs/yearly-overview/removed-features.html): de WPILib. En inglés.

> Revisado el 31 de diciembre de 2026.
