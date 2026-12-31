# Baterías: carga, prueba y cuidado

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/baterias/)

Cómo tener siempre una batería lista, saber cuáles son buenas y no lastimarte ni dañarlas.

<!-- menu: Ciclo -->

## De un partido al siguiente

![La batería pasa del robot a enfriarse, cargarse, probarse y quedar lista con una bandera](img/ciclo-es.png)

Cada batería hace siempre este recorrido. Nunca te saltes un paso.

1. **Cámbiala.** Ponle una cargada al robot antes de cada partido, aunque la anterior parezca buena.
2. **Déjala enfriar.** Unos 15 minutos. La caja no debe sentirse tibia.
3. **Cárgala.** Usa un cargador para plomo-ácido de 12 V, de 6 A o menos.
4. **Pruébala.** Mide el voltaje y la resistencia interna.
5. **Márcala.** Pon una bandera en el conector. Con bandera está cargada, sin bandera no.

> A 6 A, reponer la mitad de la carga toma al menos hora y media. En eliminatorias hay menos tiempo entre partidos, así que llega con todas cargadas.

<!-- menu: Voltaje -->

## Qué te dice el voltaje

![Escala de voltaje: cargada de 12.7 a 13.5 V, cámbiala a 12.5 V, los motores se apagan a 6.75 V y el roboRIO se reinicia a 4.5 V](img/voltaje-es.png)

El voltaje baja cuando los motores jalan fuerte y se recupera al soltar.

| Lectura | Qué significa |
|---|---|
| 12.7 a 13.5 V, desconectada | Cargada. |
| 12.5 V o menos, robot quieto | Cámbiala antes del partido. |
| Menos de 6.75 V, manejando | El roboRIO 2 y Systemcore apagan los motores hasta volver a 7.5 V. El [roboRIO 1](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-brownouts.html) los apaga a 6.3 V. |
| Menos de 4.5 V | El controlador puede reiniciarse a medio partido. |

Una batería mala también puede marcar 13 V en reposo. El voltaje dice si está cargada, no si está sana.

<!-- menu: Salud -->

## Cómo saber si es buena

Mide la resistencia interna con un probador de baterías. Mientras más alta, más voltaje se pierde dentro de la batería.

| Resistencia | Se pierde a 200 A | Úsala para |
|---|---|---|
| 0.011 Ω | 2.2 V | Partidos. Así es una nueva. |
| Hasta 0.015 Ω | 3.0 V | Partidos |
| 0.015 a 0.020 Ω | 3 a 4 V | Práctica |
| Más de 0.020 Ω | Más de 4 V | Pruebas en el taller, o retírala |

Una vez al año haz la prueba de capacidad con un analizador, a 7.5 A. Tarda unas dos horas. Una batería de competencia debe dar al menos 11.5 Ah.

<!-- menu: Etiqueta -->

## Etiqueta y registra cada una

Escribe esto en la batería, con letra permanente:

- **Equipo:** 2283
- **Año:** cuándo se compró
- **Nombre:** uno que no se repita, como 26-A

Lleva una tabla con una fila por prueba:

| Fecha | Batería | Voltaje | Resistencia | Uso |
|---|---|---|---|---|
| Ejemplo | 26-A | 13.1 V | 0.012 Ω | Partidos |
| Ejemplo | 24-C | 13.0 V | 0.019 Ω | Práctica |

Si una sube de resistencia entre pruebas, bájala a práctica antes de que falle en un partido.

<!-- menu: Levantarla -->

## Nunca la levantes de los cables

![Mal: levantarla de los cables carga el peso en las terminales. Bien: una correa por debajo](img/levanta-es.png)

Jalar los cables daña la unión por dentro, aunque no se vea.

- **Levántala** con las dos manos por debajo o con una correa.
- **Desconéctala** jalando el conector SB50, no el cable.
- **Si se cae**, apártala. Puede tener una grieta que no se ve y gotear después.

<!-- menu: Terminales -->

## Conecta bien las terminales

![Bien: terminal de ojo pegada al borne, con rondana estrella y tuerca de nylon. Mal: una rondana entre los dos](img/borne-es.png)

La terminal de ojo toca directo el borne. La rondana va del lado de la tuerca.

1. **Una terminal a la vez.** Deja la otra tapada para que una llave no las junte.
2. **Junta los cobres.** Usa un tornillo #10 o M5, sin nada en medio.
3. **Aprieta con seguro.** Rondana estrella y tuerca de nylon. No debe girar con la mano.
4. **Tapa todo.** Termofit sobre la unión completa y cinta si queda cobre a la vista.
5. **Revisa la polaridad.** Mide con el multímetro antes de conectarla al robot o al cargador.

Usamos cable 4 AWG y SB50 con contactos 4 AWG. La [guía de cables](../cables/index.md) explica por qué y qué terminales usar.

<!-- menu: Fallas -->

## Qué puede estar pasando

| Qué ves | Qué revisar |
|---|---|
| El robot se reinicia con un golpe | Terminales flojas en la batería o el interruptor principal. |
| Los motores se cortan al acelerar | Batería baja o gastada. Prueba otra, y luego limita la corriente de los motores. |
| Marca 13 V pero cae muy rápido | Resistencia interna alta. Mídela. |
| Terminal o conector caliente | Ponchado malo o unión floja. Rehazla. |
| El cargador nunca termina | Batería dañada o conexión mala. Prueba con otra batería. |

<!-- menu: Seguridad -->

## Si gotea o está rota

> La batería tiene ácido sulfúrico. Si te toca, enjuaga con mucha agua de inmediato y busca atención médica.

1. **Avisa a un mentor.** No la muevas ni la uses. En un evento avisa también a Pit Admin.
2. **Protégete.** Lentes y guantes resistentes al ácido.
3. **Neutraliza.** Cubre todo lo mojado con bicarbonato de sodio.
4. **Guárdala.** En un recipiente que no gotee y que no sea de metal.
5. **Recíclala.** Casi todas las tiendas de baterías de auto las reciben. Nunca va a la basura.

Ten siempre junto al cargador: bicarbonato, guantes, lentes y el recipiente.

<!-- menu: Lista -->

## Lista rápida

<!-- vista: si -->

- Carga en un lugar ventilado, limpio y ordenado.
- Guárdalas cargadas, lejos del calor y del frío.
- Recárgalas en vacaciones. Pierden cerca de 0.1 V al mes.
- Sujeta la batería al robot para que no se salga ni volteado.

<!-- vista: no -->

- No la dejes descargarse por completo.
- No pongas herramientas encima.
- No intentes abrirla ni repararla.
- No uses un cargador de más de 6 A. La regla R604 de 2026 lo prohíbe.

> Son reglas de 2026. Revisa el manual de 2027 cuando salga el 9 de enero.

<!-- menu: Sigue -->

## Para seguir

- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): la guía oficial de WPILib, de donde salen casi todos los números.
- [Manual de seguridad de FIRST](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): sección 3.5, baterías y derrames.
- [Caídas de voltaje en roboRIO](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-brownouts.html): qué se apaga y cómo repartir la corriente.
- [Caídas de voltaje en Systemcore](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): los límites nuevos y cómo cambiarlos.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): reglas R601 a R609.
