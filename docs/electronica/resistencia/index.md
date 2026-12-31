# Mide resistencia: ¿está roto este cable?

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/resistencia/)

Seis pasos para saber si un cable sirve por dentro, aunque por fuera se vea bien.

![Cómo medir resistencia en seis pasos: desconectar la batería, perilla en Ω, juntar las puntas, una punta en cada lado del cable, casi 0 si está entero y OL si está roto](img/resistencia-es.gif)

El orden de las puntas no importa.

<!-- vista: peligro -->

> **Nunca midas Ω con la batería conectada, ni en la batería misma.** El número sale mal, puedes dañar el multímetro y lastimarte.

![Mal: medir Ω con la batería conectada al robot, y medir Ω en los bornes de la batería](img/ohmnunca-es.png)

<!-- vista: no -->

- Con la batería conectada al robot.
- Con las puntas en la batería misma.

<!-- menu: Pasos -->

## Hazlo tú

![Apaga y desconecta, perilla en Ω 200, junta las puntas, una punta en cada lado, 0.3 entero, OL roto](img/ohmhazlo-es.png)

1. **Desconecta la batería.** Apaga el interruptor y luego separa el conector.
2. **Gira la perilla a Ω.** Si tiene números, escoge 200. Los cables se quedan en COM y VΩ.
3. **Junta las dos puntas.** Debe marcar casi 0. Si no, falla el multímetro o sus cables.
4. **Una punta en cada lado del cable.** Antes suelta los dos lados, para medir solo ese cable.
5. **Casi 0: está entero.** 1 Ω o menos está bien. Muévelo mientras mides: si el número brinca, se está rompiendo por dentro.
6. **OL: está roto.** Algunos multímetros muestran un 1 pegado a la izquierda, sin más números. Es lo mismo.

<!-- menu: Qué dice -->

## Qué quiere decir el número

Para el chasis, deja el interruptor encendido y mide desde el rojo y luego desde el negro. Apágalo antes de volver a conectar la batería.

![Un cable: 1 Ω o menos está bien. CAN: cerca de 60 Ω. Chasis: más de 120 Ω](img/ohmdice-es.png)

<!-- vista: detalle -->

| Mides, sin batería | Bien | Mal |
|---|---|---|
| Un cable | 1 Ω o menos | Más de 1 Ω, u OL |
| CAN, de amarillo a verde | Cerca de 60 Ω | Casi 0: hay un corto. Cerca de 40 o de 120 Ω, u OL |
| Chasis, con el interruptor encendido: del rojo del conector del robot al metal sin pintura, y luego del negro | Más de 120 Ω, u OL | 120 Ω o menos |

El límite de 1 Ω es cálculo nuestro. Los demás salen de la [guía de CAN](../../can/index.md#el-multimetro-te-dice-que-pasa) y de la regla R611 de 2026.

<!-- menu: Sigue -->

## Para seguir

- [Mide voltaje](../voltaje/index.md): el otro tutorial, para saber si la batería está llena.
- [Multímetro](../multimetro/index.md#escoge-que-mides-y-escribe-lo-que-marco): escribe lo que marcó y te dice qué sigue.
- [Conectores](../conectores/index.md): cómo rehacer una punta mal ponchada.
- [Cómo medir resistencia](https://learn.adafruit.com/multimeters/resistance): con fotos, de Adafruit. En inglés.

> Revisado el 30 de diciembre de 2026.
