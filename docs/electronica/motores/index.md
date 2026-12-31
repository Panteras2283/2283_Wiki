# Motores: cuál es, cómo se conecta y cuánto aguanta

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/motores/)

Hurakán usa 16 motores con el controlador adentro, Kraken o Falcon, y dos de REV con un SPARK: un NEO y un Vortex.

![Atrás de un Kraken: dos tornillos grandes para el rojo y el negro, a 0.9 N·m, y dos chicos para CAN, a 0.6 N·m](img/kraken-es.png)

La forma es un esquema. El − va a la izquierda y el + a la derecha, como en el [dibujo de WCP](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity). Revisa los símbolos en el tuyo.

<!-- menu: Cuál es -->

## Cuál motor es cuál

![Seis motores a la misma escala, con su fuerza máxima y sus vueltas por minuto: Kraken X60, Kraken X44, Falcon 500, NEO Vortex, NEO y NEO 550](img/cual-es.png)

Todos están a la misma escala. La fuerza máxima es con el motor detenido, y ahí se calienta más.

<!-- vista: detalle -->

| Motor | Controlador | Vueltas por minuto, libre | Fuerza máxima |
|---|---|---|---|
| Kraken X60 | Adentro (Talon FX) | 6000 | 7.1 N·m |
| Kraken X44 | Adentro (Talon FX) | 7758 | 4.1 N·m |
| Falcon 500 | Adentro (Talon FX) | 6380 | 4.7 N·m |
| NEO Vortex | SPARK Flex, atornillado atrás | 6784 | 3.6 N·m |
| NEO | SPARK MAX, aparte | 5820 | 3.0 N·m |
| NEO 550 | SPARK MAX, aparte | 11000 | 0.97 N·m |

Son números del fabricante.

### ¿Kraken o Falcon?

Los dos dicen Talon FX. Mira la parte de atrás.

![Falcon: cables fijos y atrás más angosto. Kraken: cuatro tornillos para conectar los cables](img/krakenofalcon-es.png)

- **Falcon:** sus cables vienen fijos y se hace más angosto atrás. Letras verdes.
- **Kraken:** trae cuatro tornillos para conectar los cables. Letras blancas y dibujo azul.

### ¿NEO, NEO 550 o Vortex?

![NEO de 60 mm de ancho, NEO 550 de 35 mm, y Vortex sin cables de motor, con el SPARK Flex atrás](img/neocual-es.png)

- **NEO:** 60 mm de ancho. Tres cables gruesos y uno delgado.
- **NEO 550:** los mismos cables, pero mide 35 mm de ancho y su flecha es muy delgada.
- **Vortex:** no tiene cables de motor. El SPARK Flex va atornillado atrás.

<!-- menu: Kraken -->

## Conecta un Kraken

![Seis pasos: quitar la corriente, rojo en + y negro en −, apretar a 0.9 N·m, CAN a 0.6 N·m, jalar cada cable y poner el ID](img/conectakraken-es.png)

1. **Quita la corriente.** Interruptor apagado y batería desconectada.
2. **Pon el rojo en + y el negro en −.** Usa el cable 10 AWG con terminal de ojo que trae el motor.
3. **Aprieta a 0.9 N·m.** Punta Torx T10. Usa los tornillos que trae: uno más largo puede dañarlo.
4. **Pon CAN.** Amarillo con amarillo y verde con verde. Punta T8, a 0.6 N·m.
5. **Jala cada cable.** Ninguno debe girar ni moverse.
6. **Ponle su ID.** Hazlo en Phoenix Tuner X antes de montarlo. Revisa que [nadie más lo use](../../mapas/index.md#que-motor-es-cada-id).

<!-- menu: SPARK -->

## Conecta un SPARK MAX

![Cinco pasos: quitar la corriente y el USB, rojo a V+ y negro a V−, tres cables a A, B y C, cable del encoder, y luz magenta o cian de Brushless](img/conectaspark-es.png)

1. **Quita la corriente.** Interruptor apagado, batería y USB desconectados. Si mediste algo, apaga otra vez.
2. **Rojo a V+ y negro a V−.** Al revés se daña para siempre.
3. **Conecta los tres cables del motor.** Rojo con A, negro con B y blanco con C.
4. **Conecta el cable delgado del encoder.** Sin él, un motor NEO no gira.
5. **Escoge Brushless antes de moverlo.** Su luz debe ser magenta o cian. En Brushed se puede dañar el motor, el SPARK o los dos. Cámbialo en REV Hardware Client y guárdalo. REV recomienda hacerlo con el motor desconectado.

### SPARK Flex con Vortex

No hay cables de motor: se atornilla.

![Dos pasos: juntar el SPARK Flex con el Vortex y apretar los dos tornillos M3 hasta el fondo](img/atornillaflex-es.png)

1. **Junta las dos partes.** Siempre sin batería ni USB.
2. **Aprieta los dos tornillos hasta el fondo.** Flojos pueden dañar el sistema.

<!-- menu: Luces -->

## Qué dice la luz del motor

La tira muestra el ritmo: cuándo prende y cuándo se apaga.

### Kraken y Falcon

Traen dos luces atrás. Cada una tiene su tira.

![Diez patrones de las dos luces de un Kraken o Falcon, con su ritmo y lo que significan](img/lucestalon-es.png)

<!-- vista: detalle -->

| Luces | Significa | Haz esto |
|---|---|---|
| Apagadas | Sin corriente | Revisa el breaker, el rojo y el negro |
| Rojo, se turnan | No le llega CAN | Revisa amarillo y verde, y que el controlador esté prendido |
| Naranja, se turnan | Le llega CAN, pero el código no usa Phoenix | Sube el código. Si ya está, revisa el cable |
| Naranja, juntas | Bien, robot deshabilitado | Nada. Si el robot está habilitado, al código le falta mandarle una orden |
| Naranja fijo | Habilitado, sin moverse | Nada |
| Verde, juntas | Gira hacia adelante. Más rápido el parpadeo, más fuerza | Nada |
| Rojo, juntas | Gira en reversa. Más rápido el parpadeo, más fuerza | Nada |
| Rojo, destellos cortos que se turnan | Llegó a un límite | Muévelo hacia el otro lado |
| Naranja, destellos cortos que se turnan | Se apagó por calor | Déjalo enfriar y baja su límite de stator |
| Rojo y naranja, se turnan | Dañado | Haz el Self Test en Phoenix Tuner X y escribe a CTRE |

### SPARK MAX y SPARK Flex

Traen una sola luz. Dos tiras quieren decir que puede ser cualquiera de los dos colores.

![Diez patrones de la luz de un SPARK, con su ritmo y lo que significan](img/lucesspark-es.png)

<!-- vista: detalle -->

| Luz | Significa | Haz esto |
|---|---|---|
| Magenta o cian, lento | Bien, robot deshabilitado. Magenta es Coast, gira libre. Cian es Brake, frena | Nada |
| Magenta o cian, fijo | Habilitado, sin moverse | Nada |
| Verde, rápido o fijo | Gira hacia adelante. Fijo es a toda fuerza | Nada |
| Rojo, rápido o fijo | Gira en reversa. Fijo es a toda fuerza | Nada |
| Blanco y verde, o blanco y rojo | Llegó a un límite | Muévelo hacia el otro lado |
| Amarillo o azul | Está en Brushed | Con un NEO, no lo muevas: cámbialo a Brushless |
| Azul y naranja | Le llegan menos de 5 V, como con solo USB | Conecta la batería y revisa el breaker |
| Rojo y amarillo | Falla de CAN | Revisa los cables y las [resistencias de las puntas](../../can/index.md#donde-esta-cada-terminador) |
| Naranja y magenta | Falla del sensor del motor | Revisa el cable del encoder |
| Naranja y cian | Corto o demasiada corriente | Apaga y busca cobre suelto en A, B y C |

<!-- menu: Límites -->

## Los límites que trae Hurakán

![Límite de corriente de cada mecanismo en barras: 150 A en rodillos del intake y shooter, 120 A en avance, 60 A en giro, pivotes y torreta, y tres sin configurar en el código](img/limites-es.png)

<!-- vista: detalle -->

| Mecanismo | ID | Límite de stator |
|---|---|---|
| Swerve, avance | 10, 13, 15, 16 | 120 A |
| Swerve, giro | 11, 12, 14, 17 | 60 A |
| Intake, pivotes | 23, 30 | 60 A |
| Intake, rodillos | 31, 33 | 150 A |
| Torreta | 25 | 60 A |
| Shooter | 27, 29 | 150 A |
| Kicker | 26 | Sin configurar en el código |
| Rodillo del kicker, NEO | 32 | Sin configurar: queda lo guardado en el SPARK. De fábrica, 80 A |
| Spindexer | 28 | Sin configurar: queda el de REV, 80 A |

Salen del [código de Laguna](../../codigo/index.md), no del robot. Es la corriente del motor, stator. La de la batería es otra: mira [Brownout](../brownout/index.md#el-motor-y-la-bateria-no-ven-la-misma-corriente).

![REV recomienda de 20 a 40 A para el NEO 550 y de 40 a 60 A para el NEO; de fábrica trae 80 A. Un NEO 550 atorado se quema en 2 s a 80 A, 5.5 s a 60 A y 27 s a 40 A; a 20 A aguantó 220 s](img/neolimite-es.png)

<!-- vista: peligro -->

> **Un NEO 550 atorado a 80 A se quema en unos 2 segundos.** Es una prueba de REV. A 40 A aguantó 27 segundos, y a 20 A no falló. REV recomienda de 20 a 40 A para el NEO 550, y de 40 a 60 A para el NEO. El rodillo del kicker, ID 32, es un NEO y trae los 80 A de fábrica: bájalo a lo que recomienda REV y prueba que todavía empuje.

<!-- menu: 2027 -->

## Qué cambia en 2027

![18 motores y uno más no; firmware 27 en Systemcore sí y en roboRIO no; Talon, Victor SP y relevadores tachados](img/motores27-es.png)

### 18 | Motores como máximo

Hurakán ya tiene 18 en su código. Si agregas uno, quita otro.

### 27 | Firmware nuevo

Con Systemcore, los Kraken piden firmware 27.0. Para los SPARK, REV publica el 27.0.1. **No lo pongas en un robot con roboRIO, como Hurakán:** sus Kraken pueden dejar de responder.

### Fuera | Talon y Victor SP originales

El Talon FX de los Kraken sí se queda. También salen los relevadores. BAG y Mini CIM solo quedan con breaker de 20 A.

> Son avances que FIRST publicó en agosto y octubre de 2026. El manual del 9 de enero decide.

<!-- menu: Sigue -->

## Para seguir

- [Diagnóstico](../diagnostico/index.md): si un motor no se mueve.
- [CAN](../../can/index.md): cómo cablear el bus y qué ID tiene cada motor.
- [Ajuste](../../ajuste/index.md): cómo hacer que llegue y se quede.
- [Cableado del Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-+-talonfx/overview-and-features/wiring-and-modularity): tornillos y torque, de WCP. En inglés.
- [Números del Kraken X60](https://docs.wcproducts.com/welcome/electronics/kraken-x60/kraken-x60-motor/overview-and-features/motor-performance) y [del X44](https://docs.wcproducts.com/welcome/electronics/kraken-x44/kraken-x44-motor/overview-and-features/motor-performance): de WCP. En inglés.
- [Manual del Falcon 500](https://ctre.download/files/user-manual/Falcon%20500%20v3%20User's%20Guide.pdf): números y cables, de CTRE. En inglés.
- [Luces de Kraken y Falcon](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/): todos los patrones, de CTRE. En inglés.
- Luces del [SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/status-led) y del [SPARK Flex](https://docs.revrobotics.com/brushless/spark-flex/status-led): todos los patrones, de REV. En inglés.
- [Medidas del Vortex](https://docs.revrobotics.com/brushless/neo/vortex) y [Brushed o Brushless](https://docs.revrobotics.com/brushless/spark-max/operating-modes): de REV. En inglés.
- [Comparación de motores NEO](https://docs.revrobotics.com/brushless/neo/compare), [NEO 550](https://docs.revrobotics.com/brushless/neo/550) y [límites que recomienda REV](https://docs.revrobotics.com/brushless/home/faq): de REV. En inglés.
- [Conexiones del SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/specs/power-and-motor-connections): de REV. En inglés.
- [Prueba del motor atorado](https://docs.revrobotics.com/brushless/neo/locked-rotor-testing): cuánto aguanta cada NEO, de REV. En inglés.
- [Versiones de Phoenix 6](https://api.ctr-electronics.com/changelog): qué firmware pide cada una, de CTRE. En inglés.
- [Avance de reglas 2027, parte 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) y [parte 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): de FIRST. En inglés.

> Revisado el 31 de diciembre de 2026.
