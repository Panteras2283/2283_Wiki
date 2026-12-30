# Cables: ruta, sujeción y reparación

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/cables/)

Cómo llevar los cables para que no se jalen, no se atoren y se puedan arreglar rápido entre partidos.

<!-- menu: La idea -->

## El jalón nunca llega al conector

![Mal: el cable va directo al conector, que recibe cada jalón. Bien: un cincho recibe el jalón y queda cable flojo antes del conector](img/alivio-es.png)

Sujeta el cable cerca del conector y deja una curva floja entre los dos. En inglés se llama “strain relief”.

<!-- menu: Planea -->

## Planea la ruta antes de cortar

1. **Pon todo en su lugar.** Monta controladores, motores y sensores antes de cablear.
2. **Mueve cada mecanismo.** Con el robot apagado, llévalo a mano de tope a tope. Marca por dónde pasa.
3. **Escoge un camino.** Sigue la estructura, lejos de cadenas, engranes, orillas filosas y del piso.
4. **Mide con un hilo.** Sigue la ruta completa y suma un poco para rehacer una punta.
5. **Etiqueta las dos puntas.** Pon el nombre del motor y su ID o canal.
6. **Sujeta al final.** Prueba que todo funcione y luego pon los cinchos.

<!-- menu: Grosor -->

## Qué cable va en cada lugar

![Seis cables a escala, de 4 a 22 AWG, con su uso](img/calibres-es.png)

El cobre está a escala. En AWG, un número más chico es un cable más grueso.

| Circuito | Mínimo |
|---|---|
| Batería, interruptor principal y distribución | 6 AWG |
| Breaker de 31 a 40 A | 12 AWG |
| Breaker de 21 a 30 A | 14 AWG |
| Breaker de 6 a 20 A | 18 AWG |
| Breaker de 5 A o menos | 22 AWG |
| Señales, incluido CAN | 28 AWG |

Son los mínimos de las reglas R609 y R622 de 2026. Para CAN usa 22 AWG, porque uno más delgado se rompe fácil.

### Nuestra batería usa 4 AWG

Usamos cable de silicón 4 AWG de la batería a la distribución, un paso más grueso que el mínimo. Nos ha funcionado muy bien.

| | 6 AWG | 4 AWG |
|---|---|---|
| Resistencia por metro | 1.30 mΩ | 0.82 mΩ |
| Voltaje perdido a 200 A, por metro | 0.26 V | 0.16 V |

- **Menos resistencia:** el cobre más grueso tiene 37% menos, así que llega más voltaje a los motores cuando jalan fuerte. Al medir el largo cuenta el cable rojo y el negro.
- **Más fácil de acomodar:** el cable de silicón se dobla fácil. Eso viene de sus hilos finos y su forro suave. La menor resistencia viene solo del cobre más grueso.
- **Protégelo:** el silicón se corta más fácil que un forro normal. Aléjalo de los filos y no aprietes de más los cinchos.

Para hacer el cambio:

- **Terminales:** usa terminales de ojo 4 AWG y una ponchadora con dado de 4 AWG. En una de 6 AWG no cabe, y cortar hilos para que entre quita la ventaja.
- **Conector de la batería:** usamos el SB50 con contactos 4 AWG. Los estándar solo llegan hasta 6 AWG, así que revisa la medida antes de ponchar. Conserva la carcasa roja o rosa para poder pedir prestadas baterías y cargadores.
- **Distribución de REV (PDH):** acepta cable 4 AWG de hilos, pelado y sin puntera. Pela 20 mm (3/4″).
- **Solo cobre:** revisa que el cable diga cobre y no CCA, que es aluminio cubierto de cobre y tiene más resistencia.

> Una terminal floja desperdicia más voltaje del que ganas con cable grueso. Revisa primero los ponchados y las tuercas.

### Colores

Positivo: rojo, amarillo, blanco, café o negro con raya. Negativo: negro o azul. Es la regla R624.

> Son reglas de 2026. Revisa el manual de 2027 cuando salga el 9 de enero.

<!-- menu: Lo que se mueve -->

## Cables en algo que se mueve

![Elevador: una cadena portacables forma una curva que baja y sube con el carro. Brazo: el cable cruza pegado al eje de giro](img/cadena-es.png)

El cable debe doblarse siempre en una curva amplia, nunca en un punto.

### Elevador

Usa cadena portacables. Una punta va fija a la estructura y la otra al carro.

### Brazo o torreta

Cruza lo más cerca posible del eje. Ahí el cable casi no cambia de largo.

### Qué tan amplia

La curva debe tener un radio de al menos 10 veces el grueso del cable. Para uno de 4 mm, son 4 cm.

> Sujeta el cable en los dos lados de la parte que se mueve. Luego llévala a mano de tope a tope, con el robot apagado, y busca dónde se estira o se atora.

<!-- menu: Sujetar -->

## Con qué sujetarlos

| Qué | Dónde sirve |
|---|---|
| Cinchos | Casi todo. Corta la punta al ras, porque deja un filo. |
| Velcro | Cables que quitas seguido. |
| Malla trenzada | Varios cables juntos, o donde algo puede rozar. |
| Cadena portacables | Elevadores y movimientos largos en línea recta. |
| Pasacables de hule | Barrenos en metal por donde pasa un cable. |

<!-- vista: si -->

- Pon un cincho cerca de cada conector y a los dos lados de cada parte móvil.
- Junta el cable sobrante en un rollo pequeño y sujétalo aparte.
- Asegura con cincho o clip los conectores que se pueden soltar, como el SB50 de la batería.
- Deja a la vista las luces de los controladores.

<!-- vista: no -->

- No aprietes tanto que el cincho marque el cable.
- No pongas cinchos cada dos centímetros. Repararlo toma el doble.
- No sujetes un cable a algo que gira.

<!-- menu: Puntas -->

## Pela la punta correcta

![Bien: todo el cobre queda dentro. De más: queda cobre expuesto. De menos: la terminal aprieta el plástico](img/pelar-es.png)

Para los canales de motor del Power Distribution Hub de REV, WPILib indica unos 12 mm. Para CAN, 8 mm en el roboRIO y 9 mm en el Hub.

**Jala cada cable** después de conectarlo. Si se sale en la mesa, se iba a salir en el partido. Revisa también que no quede ningún hilito de cobre afuera.

<!-- menu: Reparar -->

## Repara un cable dañado

> Apaga el robot y desconecta la batería antes de tocar cualquier cable.

1. **Encuentra por qué pasó.** Si no quitas lo que lo cortó, se va a cortar otra vez.
2. **Corta lo dañado.** Llega hasta cobre limpio y brillante en los dos lados.
3. **Si quedó corto, agrega un tramo.** Usa el mismo grosor o uno más grueso, y los mismos colores.
4. **Une.** Usa un conector de palanca (Wago 221), un empalme ponchado o un conector Anderson, del tamaño de tu cable.
5. **Jala y aísla.** Prueba la unión y cubre todo el cobre. Pon el termofit antes de unir.
6. **Sujeta los dos lados.** Así la unión no recibe jalones. Luego prueba el mecanismo.

### En pleno partido, entre rondas

Un conector de palanca es lo más rápido. Apúntalo en la lista del pit y haz la reparación definitiva al final del día.

### Si es un cable de CAN

Mantén el par trenzado y no cruces amarillo con verde. La [guía de CAN](../can/index.md) explica cómo encontrar el corte.

**No solo tuerzas y pongas cinta.** La unión se afloja con la vibración, se calienta y la cinta se despega.

<!-- menu: Fallas -->

## Qué te dice la falla

| Qué ves | Busca |
|---|---|
| Falla solo cuando el mecanismo se mueve | Un cable que se estira, o roto dentro del plástico justo donde se dobla. |
| Falla después de un choque | Un conector a medio entrar o sin sujetar. |
| El plástico está caliente, café o derretido | Una terminal floja o un cable muy delgado. Cámbialo, no lo reutilices. |
| El breaker se bota seguido | Un mecanismo atorado o cobre que toca metal. No pongas un breaker más grande. |
| El robot entero se apaga | Las conexiones del cable grueso: batería, interruptor principal y distribución. No deben girar con la mano. |

<!-- menu: Revisión -->

## Antes de cada partido

<!-- vista: si -->

- Mueve cada mecanismo a mano, apagado, y mira los cables.
- Jala suave los conectores de motores y CAN.
- Revisa que los cables de la batería no giren.
- Busca cinchos rotos y cables colgando.

<!-- menu: Sigue -->

## Para seguir

- [CAN](../can/index.md): cómo funciona, cómo cablearlo y cómo encontrar una falla.
- [Tornillos](../tornillos/index.md): medidas, brocas y largos.
- [Buenas prácticas de WPILib](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/wiring-best-practices.html): la guía oficial de cableado. En inglés.
- [Cómo cablear un robot](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html): paso a paso, con fotos. En inglés.
- [Radio de curva](https://www.igus.com/info/energy-chains-select-bend-radius-cable-carrier-ca): cómo escoger una cadena portacables, de igus. En inglés.
- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): cable, terminales y SB50, de WPILib.
- [Cableado del PDH](https://docs.revrobotics.com/ion-control/pdh/gs/wiring): qué cable cabe en cada terminal, de REV.
- [Tabla de cables](https://hyperphysics.gsu.edu/hbase/Tables/wirega.html): la resistencia de cada grosor.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): las reglas eléctricas completas, sección 8. En inglés.
