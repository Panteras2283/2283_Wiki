# Brownout: por qué el robot pierde fuerza

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/brownout/)

Cada amper que jalan los motores le quita voltaje a la batería. Si baja de 6.75 V, Systemcore apaga los motores. Eso se llama brownout. Para cargarla, probarla y cuidarla está la guía de [Baterías](../../baterias/index.md).

![De los 12.7 V de la batería, 3.3 V se quedan dentro de ella y 0.4 V en cables y breaker. A Systemcore llegan 9.0 V, arriba del límite de 6.75 V](img/caida-es.png)

Ejemplo calculado: el robot pide 165 A con una batería usada y cable 4 AWG.

<!-- menu: La idea -->

## Casi todo se pierde dentro de la batería

![Barra de voltaje: llena, debajo de 6.75 V con los motores apagados, y de regreso en 7.5 V con los motores prendidos](img/umbrales-es.png)

### 12.7 V | Llena y en reposo

Cargada, sin nada conectado, marca de 12.7 a 13.5 V.

### 6.75 V | Brownout

Systemcore apaga los motores para no apagarse él. El robot avanza a tirones.

### 7.5 V | Regresan

Los motores vuelven cuando el voltaje sube hasta aquí. Los dos límites se explican en [Systemcore](../../systemcore/index.md).

<!-- menu: Muévele -->

## Muévele y mira cuánto queda

Escoge una batería, cuántos motores empujan y cuántos amperes jala cada uno.

<!-- vista: bateria -->

| Pieza | mΩ | De dónde sale |
|---|---|---|
| Batería nueva | 11 | La de la tabla de [Baterías](../../baterias/index.md#como-saber-si-es-buena) |
| Batería usada | 20 | El tope para practicar en esa tabla. Para partidos es 15 |
| Batería vieja | 30 | El equipo 2619 midió de 23 a 32 a los 5 o 6 años |
| Cable 4 AWG | 0.98 | 1.2 m, contando rojo y negro |
| Cable 6 AWG | 1.56 | 1.2 m, contando rojo y negro |
| Conector SB50 | 0.40 | [Hoja de datos de Anderson](https://www.mouser.com/datasheet/2/22/DS-SB50(5)[1]-1158116.pdf), dos contactos |
| Interruptor de 120 A | 0.70 | El [equipo 4068](https://www.chiefdelphi.com/t/improving-the-efficiency-of-power-circuits-in-frc-robots/419618?page=9) midió de 0.70 a 0.94 en nuevos |
| Cuatro terminales | 0.40 | Estimado nuestro |

La cuenta es voltaje = 12.7 − amperes × mΩ ÷ 1000. Un mΩ es una milésima de ohm. Suma 5 A para Systemcore, radio y luces, que es una suposición.

![Resistencia de cada pieza en barras: la batería, de 11 a 30 mΩ, pesa mucho más que cables, conector, interruptor y terminales](img/caminoohm-es.png)

> Es el mejor de los casos y todavía no lo comparamos con un robot nuestro. Una terminal floja o varios segundos de esfuerzo bajan más el voltaje. WPILib avisa que 240 A por más de uno o dos segundos probablemente den problemas, aun con batería nueva.

<!-- menu: Dos corrientes -->

## El motor y la batería no ven la misma corriente

![Stator en el motor, supply de la batería, y con 50 % de salida 80 A en el motor son 40 A de la batería](img/corrientes-es.png)

### Stator | La del motor

Es la que da fuerza y la que lo calienta. Limítala para que las llantas no patinen y el motor no se queme.

### Supply | La de la batería

Es la que baja el voltaje y la que bota los breakers. Para evitar un brownout, limita esta.

### La mitad | A media salida

Un motor con 80 A de stator a 50 % de salida le pide solo 40 A a la batería. Supply ≈ stator × salida.

### Qué trae Hurakán

En los motores con Phoenix 6, el código de Laguna solo pone límites de stator. El de supply se queda como viene de fábrica: 70 A, y 40 A después de un segundo en el límite. El kicker no recibe configuración, y los dos motores de REV usan el límite de REV. Para bajarlo en un mecanismo:

```java
config.CurrentLimits.SupplyCurrentLimit = 40;
config.CurrentLimits.SupplyCurrentLimitEnable = true;
motor.getConfigurator().apply(config);
```

El 40 es un ejemplo. Prueba con el tuyo y revisa que el mecanismo todavía cumpla.

![Límite de supply de fábrica: 70 A, y 40 A después de un segundo en el límite. El ejemplo del código es 40 A siempre](img/fabrica-es.png)

<!-- menu: La batería -->

## Primero descarta la batería

![Mide el voltaje, prueba la resistencia y carga con la corriente que pide](img/descarta-es.png)

- **¿Está cargada?** [Mide su voltaje](../voltaje/index.md) y compáralo con [lo que te dice el número](../../baterias/index.md#que-te-dice-el-voltaje).
- **¿Está sana?** Eso lo dice su resistencia interna. El multímetro no la mide: usa un probador y la tabla de [Baterías](../../baterias/index.md#como-saber-si-es-buena). Sus 0.015 Ω son los 15 mΩ de aquí.
- **¿La cargas con poca corriente?** La regla permite 6 A, pero tu batería puede pedir menos: la MK ES17-12 acepta 5.4 A y la EnerSys NP18-12B unos 4.3 A.

> ¿Gotea o está rota? Avisa a un adulto y sigue [estos pasos](../../baterias/index.md#si-gotea-o-esta-rota). Si el ácido cae en los ojos, enjuaga 15 minutos sin parar, también bajo los párpados, y busca atención médica de inmediato.

![Ácido en los ojos: enjuaga, 15 minutos sin parar, y médico de inmediato](img/ojos-es.png)

<!-- menu: En el pit -->

## El robot da tirones: revisa en este orden

Mira la luz STATUS de Systemcore. En rojo rápido es un brownout o una falla de CAN. A simple vista se parecen: su pantalla dice cuál. Si se apagó todo, empieza en el paso 2.

![Luz STATUS: parpadeo muy rápido es brownout, rápido es falla de CAN](img/statusluz-es.png)

![Cambia la batería, busca una terminal que gire, mueve el mecanismo a mano, baja el límite y no muevas todo a la vez](img/tirones-es.png)

1. **Cambia la batería.** Es lo más rápido y lo que más ayuda. Prueba otra vez con una que ya sabes que está bien.
2. **Busca una unión floja.** Apaga el interruptor y desconecta la batería. Mueve las terminales de la batería, del interruptor y de la distribución. Si una gira, apriétala. Si se ve café, cámbiala.
3. **Mueve el mecanismo a mano.** Todavía sin batería. Si está duro, algo está atorado y el motor jala de más.
4. **Baja el límite de supply.** Pídelo a programación. Empieza por el mecanismo que se movía cuando se apagó.
5. **No muevas todo a la vez.** Evita que el swerve acelere mientras arranca el shooter.

<!-- menu: Sigue -->

## Para seguir

- [Multímetro](../multimetro/index.md): cinco mediciones y qué número esperar.
- [Diagnóstico](../diagnostico/index.md): si no era la batería, empieza aquí.
- [Cables](../../cables/index.md): por qué usamos 4 AWG y cómo revisar una terminal.
- [Systemcore](../../systemcore/index.md): qué dice cada luz y los límites de voltaje.
- [Baterías](../../baterias/index.md): cómo cargarla, probarla, levantarla y conectarla.
- [Batería del robot](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/robot-battery.html): voltajes, resistencia, terminales y pruebas, de WPILib. En inglés.
- [Brownouts en Systemcore](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): los límites y cómo repartir la corriente. En inglés.
- [Límites de corriente](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/improving-performance-with-current-limits.html): stator y supply, de CTRE. En inglés.
- [Hoja de datos de la MK ES17-12](https://revrobotics.com/content/docs/ES17-12_User_Guide.pdf): carga, almacenamiento y capacidad. En inglés.
- [Pruebas a 28 baterías](https://the-charge.com/uploads/3/5/3/0/35304458/testing_and_analysis_of_first_robotics_batteries__2018_.pdf): cómo envejecen, del equipo 2619, 2018. En inglés.
- [Manual de seguridad de FIRST](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): baterías dañadas y derrames, sección 3.5. En inglés.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): regla R604, la del cargador. En inglés.

> Revisado el 30 de diciembre de 2026. Las reglas son de 2026: revisa el manual de 2027 cuando salga el 9 de enero.
