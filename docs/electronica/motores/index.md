# Motores: cuál es, cómo se conecta y cuánto aguanta

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/motores/)

Hurakán usa 16 motores con el controlador adentro, Kraken o Falcon, y dos de REV con un SPARK: un NEO y un Vortex.

![Atrás de un Kraken: dos tornillos grandes para el rojo y el negro, a 0.9 N·m, y dos chicos para CAN, a 0.6 N·m](img/kraken-es.png)

La forma es un esquema. Busca los símbolos + y − en el tuyo.

<!-- menu: Cuál es -->

## Cuál motor es cuál

| Motor | Controlador | Vueltas por minuto, libre | Fuerza máxima |
|---|---|---|---|
| Kraken X60 | Adentro (Talon FX) | 6000 | 7.1 N·m |
| Kraken X44 | Adentro (Talon FX) | 7758 | 4.1 N·m |
| Falcon 500 | Adentro (Talon FX) | 6380 | 4.7 N·m |
| NEO Vortex | SPARK Flex, atornillado atrás | 6784 | 3.6 N·m |
| NEO | SPARK MAX, aparte | 5820 | 3.0 N·m |
| NEO 550 | SPARK MAX, aparte | 11000 | 0.97 N·m |

¿Kraken o Falcon? El Falcon trae sus cables fijos y se hace más angosto atrás. El Kraken trae cuatro tornillos para conectarlos. Los dos dicen Talon FX.

Son números del fabricante. La fuerza máxima es con el motor detenido, y ahí se calienta más.

<!-- menu: Kraken -->

## Conecta un Kraken

1. **Quita la corriente.** Interruptor apagado y batería desconectada.
2. **Pon el rojo en + y el negro en −.** Usa cable 10 AWG con terminal de ojo. Es el que trae el motor.
3. **Aprieta a 0.9 N·m.** Punta Torx T10. Usa los tornillos que trae: uno más largo puede dañarlo.
4. **Pon CAN.** Amarillo con amarillo y verde con verde. Punta T8, a 0.6 N·m.
5. **Jala cada cable.** Ninguno debe girar ni moverse.
6. **Ponle su ID.** Hazlo en Phoenix Tuner X antes de montarlo. Revisa que [nadie más lo use](../../mapas/index.md#que-motor-es-cada-id).

<!-- menu: SPARK -->

## Conecta un SPARK MAX

1. **Quita la corriente.** Interruptor apagado, batería y USB desconectados. Si mediste algo, apaga otra vez.
2. **Rojo a V+ y negro a V−.** Al revés se daña para siempre.
3. **Conecta los tres cables del motor.** Rojo con A, negro con B y blanco con C.
4. **Conecta el cable delgado del encoder.** Sin él, un motor NEO no gira.
5. **Escoge Brushless antes de moverlo.** En Brushed, un NEO se daña para siempre. Cámbialo en REV Hardware Client y guárdalo.

En un SPARK Flex con Vortex no hay cables de motor: se atornilla. Aprieta los dos tornillos hasta el fondo, siempre sin batería ni USB.

<!-- menu: Límites -->

## Los límites que trae Hurakán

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

Salen del [código de Laguna](../../codigo/index.md), no del robot. Stator es la corriente del motor y supply la de la batería: la diferencia está en [Brownout](../brownout/index.md#el-motor-y-la-bateria-no-ven-la-misma-corriente).

<!-- vista: peligro -->

> **Un NEO 550 atorado a 80 A se quema en unos 2 segundos.** Es una prueba de REV. A 40 A aguantó 27 segundos, y a 20 A no falló. REV recomienda de 20 a 40 A para el NEO 550, y de 40 a 60 A para el NEO. El rodillo del kicker, ID 32, es un NEO y trae los 80 A de fábrica: bájalo a lo que recomienda REV y prueba que todavía empuje.

<!-- menu: 2027 -->

## Qué cambia en 2027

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
- [Comparación de motores NEO](https://docs.revrobotics.com/brushless/neo/compare), [NEO 550](https://docs.revrobotics.com/brushless/neo/550) y [límites que recomienda REV](https://docs.revrobotics.com/brushless/home/faq): de REV. En inglés.
- [Conexiones del SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/specs/power-and-motor-connections): de REV. En inglés.
- [Prueba del motor atorado](https://docs.revrobotics.com/brushless/neo/locked-rotor-testing): cuánto aguanta cada NEO, de REV. En inglés.
- [Versiones de Phoenix 6](https://api.ctr-electronics.com/changelog): qué firmware pide cada una, de CTRE. En inglés.
- [Avance de reglas 2027, parte 1](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) y [parte 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): de FIRST. En inglés.

> Revisado el 30 de diciembre de 2026.
