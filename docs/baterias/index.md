# Baterías: carga, prueba y cuidado

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/baterias/)

Cómo tener siempre una batería lista, saber cuáles son buenas y no lastimarte ni dañarlas.

<!-- menu: Ciclo -->

## De un partido al siguiente

Cada batería hace siempre este recorrido. Nunca te saltes un paso.

![Cambiarla, dejarla enfriar, cargarla a 6 A o menos, probarla y ponerle bandera](img/recorrido-es.png)

1. **Cámbiala.** Ponle una cargada al robot antes de cada partido, aunque la anterior parezca buena.
2. **Déjala enfriar.** Unos 15 minutos. La caja no debe sentirse tibia.
3. **Cárgala.** Usa un cargador para plomo-ácido de 12 V, de 6 A o menos.
4. **Pruébala.** Con el Battery Beak, como se explica abajo.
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

Con el **Battery Beak** de CTR Electronics. No lleva pila: funciona con la misma batería que prueba.

![Reposar 15 minutos, conectar el SB50, presionar el botón, presionarlo otra vez, leer la pantalla y desconectar](img/beak-es.png)

1. **Déjala reposar.** Cargada y sin usar, unos 15 minutos. Recién salida del cargador casi todas marcan 130%.
2. **Conéctala.** Mete su SB50 en la parte de abajo. El negro queda del lado del − y el rojo del +. La pantalla sigue apagada.
3. **Presiona el botón verde.** Suéltalo cuando aparezca el nombre.
4. **Presiónalo otra vez.** Hace la prueba en menos de un segundo.
5. **Lee los dos renglones amarillos.** Status dice si está sana. Charge dice si está llena.
6. **Desconéctala.** Si la dejas, se apaga sola en un minuto. Para repetir la prueba espera 5 segundos.

### Qué dice cada renglón

![Pantalla de ejemplo: Status Good, Charge 130%, V0 13.456 a 0 A, V1 13.443 a 1 A, V2 13.153 a 18 A y Rint 0.017 ohms](img/pantalla-es.png)

Es el ejemplo de WPILib. Status sale de la resistencia interna, y Charge del voltaje en reposo.

### Qué haces con ella

![Good con 110% va a partido, Good con menos va a cargar, Fair a práctica, Charge Battery a cargar y Bad dos veces se retira](img/destino-es.png)

- **Good y 110% o más:** a partidos.
- **Good con menos de 110%:** está sana pero le falta carga. Cárgala, déjala reposar y repite.
- **Fair:** solo práctica. Ya tiene más resistencia de lo normal.
- **Charge Battery:** casi vacía. Cárgala y repite.
- **Bad:** revisa sus terminales y su SB50, cárgala y repite. Si vuelve a salir Bad, retírala y recíclala.

### Los números de resistencia

Anota el Rint de cada batería cuando es nueva y compárala siempre con el mismo Beak. Mide también el cable y el conector, así que otros equipos ven 0.017 o 0.018 Ω en una MK sana. CTRE no publica sus límites. Estos son los nuestros:

<!-- vista: detalle -->

| Resistencia | Se pierde a 200 A | Úsala para |
|---|---|---|
| 0.011 Ω | 2.2 V | Partidos. Así es una nueva. |
| Hasta 0.015 Ω | 3.0 V | Partidos |
| 0.015 a 0.020 Ω | 3 a 4 V | Práctica |
| Más de 0.020 Ω | Más de 4 V | Pruebas en el taller, o retírala |

Una vez al año haz la prueba de capacidad con un analizador, a 7.5 A. Tarda unas dos horas. Una batería de competencia debe dar al menos 11.5 Ah. El Beak no hace esta prueba.

<!-- menu: Etiqueta -->

## Etiqueta y registra cada una

Escribe esto en la batería, con letra permanente:

![Etiqueta con el equipo, el año y el nombre de la batería](img/etiqueta-es.png)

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

![Correa por debajo, desconectar jalando el SB50 y apartar la que se cae](img/levantar-es.png)

- **Levántala** con las dos manos por debajo o con una correa.
- **Desconéctala** jalando el conector SB50, no el cable.
- **Si se cae**, apártala. Puede tener una grieta que no se ve y gotear después.

<!-- menu: Terminales -->

## Conecta bien las terminales

![Bien: terminal de ojo pegada al borne, con rondana estrella y tuerca de nylon. Mal: una rondana entre los dos](img/borne-es.png)

La terminal de ojo toca directo el borne. La rondana va del lado de la tuerca.

![Una terminal a la vez, cobre con cobre, rondana estrella y tuerca, termofit, y medir la polaridad](img/terminales-es.png)

1. **Una terminal a la vez.** Deja la otra tapada para que una llave no las junte.
2. **Junta los cobres.** Usa un tornillo #10 o M5, sin nada en medio.
3. **Aprieta con seguro.** Rondana estrella y tuerca de nylon. No debe girar con la mano.
4. **Tapa todo.** Termofit sobre la unión completa y cinta si queda cobre a la vista.
5. **Revisa la polaridad.** Mide con el multímetro antes de conectarla al robot o al cargador.

Usamos cable 4 AWG y SB50 con contactos 4 AWG. La [guía de cables](../cables/index.md) explica por qué y qué terminales usar.

<!-- menu: Fallas -->

## Qué puede estar pasando

![Terminales flojas, batería baja, voltaje que cae, terminal caliente y cargador que no termina](img/fallabateria-es.png)

- **El robot se reinicia con un golpe:** terminales flojas en la batería o el interruptor principal.
- **Los motores se cortan al acelerar:** batería baja o gastada. Prueba otra, y luego limita la corriente de los motores.
- **Marca 13 V pero cae muy rápido:** resistencia interna alta. Mídela.
- **Terminal o conector caliente:** ponchado malo o unión floja. Rehazla.
- **El cargador nunca termina:** batería dañada o conexión mala. Prueba con otra batería.

<!-- menu: Seguridad -->

## Si gotea o está rota

> La batería tiene ácido sulfúrico. Si te toca, enjuaga con mucha agua de inmediato y busca atención médica.

![Avisar, lentes y guantes, bicarbonato, recipiente de plástico y reciclar](img/derrame-es.png)

1. **Avisa a un mentor.** No la muevas ni la uses. En un evento avisa también a Pit Admin.
2. **Protégete.** Lentes y guantes resistentes al ácido.
3. **Neutraliza.** Cubre todo lo mojado con bicarbonato de sodio.
4. **Guárdala.** En un recipiente que no gotee y que no sea de metal.
5. **Recíclala.** Casi todas las tiendas de baterías de auto las reciben. Nunca va a la basura.

Ten siempre junto al cargador: bicarbonato, guantes, lentes y el recipiente.

<!-- menu: Lista -->

## Lista rápida

![Lugar ventilado, guardadas y cargadas, recarga cada mes y bien sujeta](img/batsi-es.png)

<!-- vista: si -->

- Carga en un lugar ventilado, limpio y ordenado.
- Guárdalas cargadas, lejos del calor y del frío.
- Recárgalas en vacaciones. Pierden cerca de 0.1 V al mes.
- Sujeta la batería al robot para que no se salga ni volteado.

![Vacía, con herramienta encima, abierta con desarmador y con cargador de 10 A](img/batno-es.png)

<!-- vista: no -->

- No la dejes descargarse por completo.
- No pongas herramientas encima.
- No intentes abrirla ni repararla.
- No uses un cargador de más de 6 A. La regla R604 de 2026 lo prohíbe.

> Son reglas de 2026. Revisa el manual de 2027 cuando salga el 9 de enero.

<!-- menu: Sigue -->

## Para seguir

- [Manual del Battery Beak](https://ctre.download/files/user-manual/Beak-User-Manual.pdf): botón, pantalla y cuándo retirar una batería, de CTRE. En inglés.
- [Batería MK ES17-12](https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf): medidas y carga, del fabricante. En inglés.
- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): la guía oficial de WPILib, de donde salen casi todos los números.
- [Manual de seguridad de FIRST](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): sección 3.5, baterías y derrames.
- [Caídas de voltaje en roboRIO](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-brownouts.html): qué se apaga y cómo repartir la corriente.
- [Caídas de voltaje en Systemcore](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): los límites nuevos y cómo cambiarlos.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): reglas R601 a R609.
