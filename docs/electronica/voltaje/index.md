# Mide voltaje: ¿está llena la batería?

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/voltaje/)

Seis pasos con el multímetro. Míralo una vez y luego hazlo tú.

![Cómo medir voltaje en seis pasos: negro en COM y rojo en VΩ, perilla en volts, negro con negro, rojo con rojo, leer 12.8 y sacar las puntas](img/medirvolts-es.gif)

Antes, desconecta la batería del robot. Espera 30 minutos si la acabas de usar, o 4 horas si la acabas de cargar: si no, el número engaña.

<!-- menu: Pasos -->

## Hazlo tú

1. **Conecta los cables.** Negro en COM y rojo en VΩ. Nunca en 10A.
2. **Gira la perilla a volts.** Es la V con una raya y puntos, o dice DCV. Si tiene números, escoge 20.
3. **Negro con negro.** Mete la punta en el conector de la batería hasta tocar el metal.
4. **Rojo con rojo.** Toca el otro contacto. Que las puntas nunca se toquen entre sí: hacen chispa.
5. **Lee la pantalla.** Espera a que el número se quede quieto.
6. **Saca las puntas.** Una a la vez.

<!-- menu: Qué dice -->

## Qué quiere decir el número

| Marca | Qué pasa |
|---|---|
| 12.7 a 13.5 V | Está llena |
| Más de 13.5 V | Acaba de salir del cargador. Déjala descansar |
| Menos de 12.7 V | Cárgala |
| Casi 0 | Una punta no toca el metal, o la perilla no está en volts. Mide otra vez |
| Un signo menos, como −12.8 | Tus puntas están al revés. Si no, la batería está mal cableada: no la conectes y avisa |

<!-- menu: Sigue -->

## Para seguir

- [Mide resistencia](../resistencia/index.md): el otro tutorial, para saber si un cable está roto.
- [Multímetro](../multimetro/index.md#escoge-que-mides-y-escribe-lo-que-marco): escribe lo que marcó y te dice qué sigue.
- [Baterías](../../baterias/index.md): cómo cargarla y saber si todavía es buena.
- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): de WPILib, de donde sale 12.7 a 13.5 V. En inglés.

> Revisado el 30 de diciembre de 2026.
