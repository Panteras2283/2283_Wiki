# Multímetro: qué mides y qué número esperar

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/multimetro/)

Con cinco mediciones encuentras casi cualquier falla eléctrica del robot. Aquí está cómo hacer cada una y qué debe marcar.

![Multímetro con la perilla en volts. El cable negro va en COM y el rojo en VΩ; la entrada 10A está tachada](img/metro-es.png)

El tuyo puede tener los símbolos en otro orden. Busca los mismos tres.

**¿Primera vez?** Mira los tutoriales animados: [mide voltaje](../voltaje/index.md) y [mide resistencia](../resistencia/index.md).

<!-- menu: La perilla -->

## Tres posiciones bastan

![La perilla en V⎓ para una batería, en Ω para un cable y en ))) para que pite](img/perilla-es.png)

### V⎓ | Voltaje

Cuánta fuerza trae la batería o llega a un enchufe. Se mide con energía. A veces dice DCV. La V con una onda, V~, es para la pared: no la uses.

### Ω | Resistencia

Qué tanto se opone un camino a la corriente. **Siempre sin corriente**, con la batería desconectada.

### ))) | Continuidad

Pita si el cable está entero. También va sin corriente.

<!-- menu: Los cables -->

## El negro en COM, el rojo en VΩ

![Bien: negro en COM y rojo en VΩ, escalas de 20 en volts y 200 en Ω, y las puntas juntas marcan casi 0](img/metrosi-es.png)

<!-- vista: si -->

- Deja los cables siempre ahí, para las cinco mediciones.
- Si tu multímetro tiene números en la perilla, escoge 20 en V⎓ y 200 en Ω.
- Junta las puntas antes de medir Ω. Debe marcar casi 0. Si no, revisa los cables del multímetro.

![Mal: el rojo en 10A, medir Ω en una batería y que las puntas se toquen](img/metrono-es.png)

<!-- vista: no -->

- No pongas el rojo en A o 10A. Ahí la corriente pasa como por un cable suelto, y con la batería puede sacar chispas.
- No midas Ω ni continuidad con la batería conectada, y nunca en la batería misma.
- No dejes que las puntas se toquen mientras mides voltaje.

<!-- menu: Mide -->

## Escoge qué mides y escribe lo que marcó

![Dónde van las puntas: 1 batería sola, 2 energía de Systemcore, 3 chasis, 4 un cable, 5 bus CAN](img/medidas-es.png)

| Qué mides | Perilla | Dónde van las puntas | Antes |
|---|---|---|---|
| Batería sola | V⎓ | Roja con el rojo y negra con el negro, dentro de su conector | Desconéctala. Espera 30 minutos si la usaste, o 4 horas si la cargaste |
| Energía de Systemcore | V⎓ | En el enchufe de energía: roja en +, negra en − | Saca el enchufe de Systemcore y luego enciende el robot |
| Chasis | Ω | Una en el rojo del conector del robot y otra en metal sin pintura. Repite con el negro | Desconecta la batería y deja el interruptor encendido. Apágalo antes de volver a conectarla |
| Un cable | Ω | Una en cada punta del mismo cable | Desconecta la batería y suelta las dos puntas |
| Bus CAN | Ω | Una en el amarillo y otra en el verde | Desconecta la batería |

<!-- vista: multimetro -->

| Qué mides | Marca | Está | Qué sigue |
|---|---|---|---|
| Batería sola | < 0 V | Mal | Revisa tus puntas: roja en VΩ y en el rojo. Si están bien, la batería está cableada al revés. No la conectes y avisa. |
| Batería sola | < 12.7 V | Ojo | No está llena. Cárgala y mide otra vez. |
| Batería sola | 12.7 – 13.5 V | Bien | Está llena y lista. |
| Batería sola | 13.5 – 15 V | Ojo | Acaba de salir del cargador. Déjala descansar y mide otra vez. |
| Batería sola | > 15 V | Ojo | Una batería de 12 V no marca eso. Revisa la perilla y el punto decimal. |
| Energía de Systemcore | < 0 V | Mal | Rojo y negro están invertidos, o tus puntas. No lo conectes hasta saber cuál. |
| Energía de Systemcore | < 7 V | Mal | No le alcanza. Desconecta la batería, y luego revisa su breaker y jala cada cable. |
| Energía de Systemcore | 7 – 12 V | Ojo | Systemcore prende, pero es poco. Mide la batería y busca una unión floja. |
| Energía de Systemcore | 12 – 15 V | Bien | Debe ser casi igual a lo que marca la batería. |
| Energía de Systemcore | 15 – 26 V | Ojo | Una batería de 12 V no da eso. No lo conectes hasta saber por qué. |
| Energía de Systemcore | > 26 V | Mal | Es demasiado. No lo conectes. |
| Chasis | ≤ 120 Ω | Mal | Algo toca el metal. Desconecta los cables de un aparato a la vez hasta que suba: ese era. |
| Chasis | > 120 Ω | Bien | Pasa la regla R611 de 2026. OL también está bien. |
| Un cable | 0 – 1 Ω | Bien | El cable está entero. Muévelo mientras mides para estar seguro. |
| Un cable | > 1 Ω | Mal | Está roto o mal ponchado. Revisa primero las dos puntas. |
| Bus CAN | < 10 Ω | Mal | Amarillo y verde se tocan. Busca un cable pellizcado. |
| Bus CAN | 10 – 50 Ω | Mal | Sobra un terminador, la resistencia de 120 Ω de cada punta. Tres juntos marcan 40. |
| Bus CAN | 50 – 70 Ω | Bien | Los dos terminadores están. El problema es otro. |
| Bus CAN | 70 – 110 Ω | Ojo | No es normal. Mide en otro punto del bus y mueve los conectores. |
| Bus CAN | 110 – 130 Ω | Mal | Falta un terminador, o hay un cable roto en medio. |
| Bus CAN | > 130 Ω | Mal | No ves ningún terminador. Revisa que tus puntas toquen bien. |

![Rangos de las cinco mediciones, con palomita en lo que está bien](img/rangos-es.png)

En cada barra busca dónde cae tu número. ✓ está bien, ! es ojo y ✕ está mal.

![Tres pantallas: OL, un 1 solo a la izquierda y 100k](img/ol-es.png)

- **OL:** no hay camino, o el número no cabe en esa escala.
- **Un 1 solo a la izquierda:** en algunos multímetros es lo mismo que OL.
- **k son miles:** 100 k son 100000 Ω.

> El límite de 1 Ω para un cable es cálculo nuestro: diez metros del más delgado que usamos, 22 AWG, tienen 0.5 Ω. Los rangos de CAN también son nuestros, alrededor de los 40, 60 y 120 Ω de la [guía de CAN](../../can/index.md#el-multimetro-te-dice-que-pasa).

<!-- menu: No puede -->

## Lo que el multímetro no te dice

![Una batería marca 12.7 pero se cae con carga; la corriente del motor se ve en la laptop; el número brinca al mover el cable](img/nopuede-es.png)

- **Si la batería aguanta.** Una mala puede marcar 12.7 V y caerse en cuanto los motores jalan. Para eso mide su [resistencia interna](../../baterias/index.md#como-saber-si-es-buena) con un probador.
- **Cuánta corriente jala un motor.** No la midas con el multímetro. Mírala en Phoenix Tuner X, en REV Hardware Client 2 o en el registro del robot.
- **Una falla que aparece a ratos.** Mueve el cable mientras mides y mira si el número brinca.

<!-- menu: Sigue -->

## Para seguir

- [Diagnóstico](../diagnostico/index.md): qué medir según lo que le pasa al robot.
- [Baterías](../../baterias/index.md): qué hacer con el número que mediste.
- [Cómo usar un multímetro](https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter/all): con fotos, de SparkFun. En inglés.
- [Laboratorio de circuitos](https://phet.colorado.edu/es/simulations/circuit-construction-kit-dc-virtual-lab): practica con un voltímetro virtual, de PhET. En español y gratis.
- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): de WPILib, de donde sale 12.7 a 13.5 V. En inglés.
- [Hoja de datos de Systemcore](https://downloads.limelightvision.io/documents/systemcore_datasheet.pdf): su entrada de 7 a 26 V. En inglés.
- [Lista de inspección 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): los 120 Ω al chasis. En inglés.
- [Tabla de cables](https://hyperphysics.gsu.edu/hbase/Tables/wirega.html): la resistencia de cada grosor. En inglés.

> Revisado el 30 de diciembre de 2026. La regla R611 es de 2026: revisa el manual de 2027 cuando salga el 9 de enero.
