# Lo básico: volts, amperes y ohms

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/basico/)

Con tres palabras entiendes casi todo lo que pasa en el tablero. Piensa en agua.

![Un tanque de agua: la altura es el voltaje, el agua que pasa es la corriente y la parte angosta del tubo es la resistencia](img/agua-es.png)

La batería es el tanque. Los cables son los tubos.

<!-- menu: Palabras -->

## Tres palabras y una cuenta

### V | Voltaje, en volts

Qué tan fuerte empuja la batería. La nuestra es de 12 V. Llena marca de 12.7 a 13.5 V.

### A | Corriente, en amperes

Cuánta electricidad pasa. Un sensor pide menos de 0.1 A. Un motor que empuja fuerte pide 40 A o más.

### Ω | Resistencia, en ohms

Qué tanto estorba el camino. Un buen cable casi no estorba. Una terminal floja sí.

### V = A × Ω | La única cuenta

Dice cuánto voltaje se pierde en un camino. Si una terminal floja tiene 0.01 Ω y pasan 100 A, ahí se pierde 1 V.

<!-- menu: El camino -->

## Por dónde pasa la corriente

1. **Batería.** Guarda la energía. La guía de [Baterías](../../baterias/index.md) dice cómo cuidarla.
2. **Interruptor principal.** Apaga todo con el botón rojo. También se bota solo si pasa demasiada corriente por mucho tiempo.
3. **Distribución.** Reparte la corriente. Cada salida tiene su breaker o su fusible.
4. **Controlador.** Le da al motor la parte que pide el código. En un Kraken viene adentro.
5. **Motor.** Usa la corriente para girar y la regresa por el cable negro.

La corriente siempre da la vuelta completa. Si el rojo o el negro se corta en cualquier punto, todo ese camino se apaga.

<!-- menu: Dos cables -->

## Dos tipos de cable

### Grueso | Lleva fuerza

Rojo y negro. Alimenta motores y aparatos. Mientras más amperes, [más grueso](../../cables/index.md#que-cable-va-en-cada-lugar).

### Delgado | Lleva información

Amarillo y verde para [CAN](../../can/index.md), o tres cables juntos para un sensor. Casi no lleva corriente.

<!-- menu: Corto -->

## Qué es un corto

Es cuando el rojo toca al negro sin nada en medio, o cuando los dos tocan el metal del robot. Casi no hay resistencia, así que la corriente se dispara y el cable se calienta en segundos. Si solo uno toca el metal, arréglalo ya: falta un error para el corto.

El breaker corta la corriente antes de que el cable se queme. **Protege al cable, no a ti.** Por eso nunca se cambia por uno más grande. Y entre la batería y el interruptor principal no hay breaker que te salve.

<!-- menu: Cuídate -->

## Cómo no lastimarte

<!-- vista: peligro -->

> **12 V no te dan toques, pero sí te queman.** Un anillo o una llave que toca los dos polos de la batería se pone al rojo vivo. Quítate anillos y pulseras.

<!-- vista: si -->

- Apaga el interruptor y desconecta la batería antes de tocar un cable.
- Usa lentes cuando cortes, ponches o sueldes.
- Avisa en voz alta antes de encender el robot.
- Tapa las terminales de la batería. Siempre tienen corriente.

<!-- vista: no -->

- No pongas herramientas encima de la batería.
- No trabajes con cables pelados colgando.
- No conectes algo si no sabes cuál es el rojo. [Mídelo](../voltaje/index.md) primero.

<!-- menu: Sigue -->

## Para seguir

- [Mide voltaje](../voltaje/index.md) y [mide resistencia](../resistencia/index.md): tutoriales animados.
- [Conectores](../conectores/index.md): cómo hacer una punta que aguante.
- [Laboratorio de circuitos](https://phet.colorado.edu/es/simulations/circuit-construction-kit-dc-virtual-lab): arma un circuito y haz un corto sin quemar nada, de PhET. En español y gratis.
- [Manual de seguridad de FIRST](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): baterías, lentes y qué hacer en un accidente. En inglés.

> Revisado el 30 de diciembre de 2026.
