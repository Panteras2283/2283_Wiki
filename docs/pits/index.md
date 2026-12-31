# Lista de pits

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/pits/)

Qué revisar entre partidos, quién lo hace y qué hacer cuando algo se rompe. Ábrela en el celular y ve palomeando.

<!-- menu: Tiempo -->

## Usa bien el tiempo

![Ejemplo de 20 minutos: 2 para cambiar la batería, 5 para revisar, 7 para reparar, 4 para probar y 2 para salir](img/vuelta-es.png)

Un ejemplo con 20 minutos entre partidos. Si tienes menos, recorta la reparación, nunca la prueba.

![Preguntar al driver, cambiar la batería, revisar, reparar y probar en bloques](img/regreso-es.png)

1. **Pregunta.** Al regresar, el driver cuenta qué se sintió raro en la cancha.
2. **Cambia la batería.** Siempre, antes que cualquier otra cosa.
3. **Revisa.** Cada área hace su lista al mismo tiempo.
4. **Repara.** Primero lo que impide moverse, luego lo que impide anotar.
5. **Prueba.** Mueve todo con el robot en bloques. Nada reparado sale sin probarse.

<!-- menu: Quién -->

## Cada quien lo suyo

![El robot al centro con cuatro responsables: mecánica, eléctrica, programación y líder de pits](img/equipo-es.png)

Una persona por área y una que decide. Los demás dejan espacio alrededor del robot.

> Solo una persona enciende el robot, y antes grita “¡Robot encendido!”. Nadie mete las manos hasta que lo apaguen.

<!-- menu: Lista -->

## Antes de cada partido

Las marcas se guardan en tu celular. No se comparten con los demás.

### Mecánica

<!-- vista: lista -->

- Bumpers firmes y del color de la alianza
- Tornillos del chasis y de los módulos swerve apretados
- Llantas sin desgaste ni objetos atorados
- Cadenas y bandas tensas, sin dientes dañados
- Intake y torreta se mueven a mano sin atorarse
- Nada doblado, suelto o a punto de caerse

### Eléctrica

<!-- vista: lista -->

- Batería cargada, con bandera, y sujeta al robot
- Conector SB50 hasta el fondo y con cincho
- Terminales de la batería y del interruptor principal no giran
- Jala cada cable de corriente y CAN: ninguno se sale
- Cable de red y corriente del radio firmes
- Sin rebaba de metal sobre la electrónica

### Programación

<!-- vista: lista -->

- Código correcto en el robot
- Todos los dispositivos CAN aparecen, sin fallas
- Las cámaras ven y sus lentes están limpios
- Autónomo escogido con el driver
- Cambios guardados en GitHub

### Prueba en bloques

<!-- vista: lista -->

- Todos avisados y con las manos afuera
- Las cuatro llantas giran y apuntan bien
- Cada mecanismo hace su recorrido completo
- Sin ruidos, olores ni motores calientes

### Estación de manejo

<!-- vista: lista -->

- Laptop cargada y con su cargador en el carrito
- Suspensión y actualizaciones apagadas
- Controles conectados y en el orden correcto
- Solo Driver Station y el dashboard abiertos

### Al salir y en la cancha

<!-- vista: lista -->

- Lentes de seguridad para todo el equipo de cancha
- Herramientas y cinchos en el carrito
- Robot en su posición inicial y dentro de las medidas
- Robot encendido, con comunicación y código en verde
- Autónomo correcto en el dashboard
- Interruptor principal cubierto o protegido

<!-- menu: Hurakán -->

## Hurakán: acomódalo antes de encender

![Bien: torreta en su marca e intake abajo al encender. Mal: torreta girada o intake levantado](img/cero-es.png)

Los dos toman como cero el lugar donde están cuando arranca el código.

![Torreta en su marca, intake abajo y luego encender](img/encero-es.png)

1. **Centra la torreta.** Alinéala con su marca. Si no tiene, pónganle una.
2. **Baja el intake.** En el código, cero es la posición de recoger.
3. **Enciende.** Luego sube el intake con el control, si lo necesitas arriba.

Haz lo mismo cada vez que subas código o lo reinicies. Si no, la torreta apunta chueco y el intake puede golpear el tope. Está en [TurretSubsystem](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java) e [Intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java).

<!-- menu: Se rompió -->

## Algo se rompió

![Si no se mueve, repara eso primero. Si hay tiempo, repara y prueba. Si no, apágalo, amárralo y juega](img/decide-es.png)

Un robot que solo maneja sigue ayudando a su alianza. Uno que se queda en pits, no.

![Avisar a la alianza, pedir la pieza en Pit Admin y volver a inspección](img/roto-es.png)

### Avisa a tu alianza

Diles qué no funciona antes del partido, para que cambien el plan.

### Pide ayuda

Pit Admin puede anunciar qué pieza necesitas. Los otros equipos casi siempre la prestan.

### ¿Hay que volver a inspección?

Sí, si agregaste o cambiaste algo que no pasó la inspección. Cambiar tornillos o cinchos normalmente no cuenta. Es la regla I104 de 2026. Si dudas, pregunta.

<!-- menu: Fallas -->

## Fallas comunes

Empieza arriba y baja hasta que contestes que sí. Toca la respuesta para abrir su guía.

![Ocho preguntas, de no enciende a se afloja lo mismo; cada sí dice qué revisar primero y abre su guía](img/flujofallas-es.png)

<!-- vista: detalle -->

| Qué pasa | Revisa primero | Guía |
|---|---|---|
| No enciende | SB50, interruptor principal y sus terminales | [Cables](../cables/index.md) |
| Se reinicia con los golpes | Terminales flojas en la batería o el interruptor | [Baterías](../baterias/index.md) |
| Pierde comunicación | Cable de red sin seguro y corriente del radio | [Systemcore](../systemcore/index.md) |
| Un motor no responde | Su luz, su breaker y sus cables CAN | [CAN](../can/index.md) |
| Varios motores no responden | El cable CAN entre el último que sí responde y el siguiente | [CAN](../can/index.md) |
| Hurakán tira chueco | Torreta mal centrada al encender o cámara sucia | [Código](../codigo/index.md) |
| El driver siente la dirección girada | Apunta el robot al frente y presiona Start | [Controles](../codigo/index.md) |
| Se afloja lo mismo cada partido | Le falta tuerca de seguridad o fijador | [Tornillos](../tornillos/index.md) |

<!-- menu: Qué llevar -->

## Qué llevar a los pits

### Herramienta

- Llaves Allen en pulgadas y métricas
- Llaves de 3/8" y 7/16"
- Taladro con baterías cargadas
- Multímetro y probador de baterías
- Pelacables, ponchadoras y pinzas
- Linterna

### Refacciones

- Tornillos y tuercas #10-32
- Un motor y un controlador de cada tipo
- Breakers, fusibles y un interruptor principal
- Cable, conectores, Wago y termofit
- Cables de red y USB
- Un módulo swerve o sus piezas de desgaste

### Lo demás

- Cinchos, muchos, y cinta de aislar
- Bloques para levantar el robot
- Lentes de seguridad de sobra
- Botiquín y kit para derrames de batería
- Laptop de repuesto con todo instalado

<!-- menu: Bitácora -->

## Anota cada falla

| Partido | Qué falló | Qué hicimos | ¿Volvió a pasar? |
|---|---|---|---|
| Ejemplo: Q12 | Intake sin fuerza | Tensamos la cadena | No |
| Ejemplo: Q18 | Se reinició | Apretamos el interruptor principal | Sí, en Q21 |

Lo que se repite necesita un arreglo de verdad esa misma noche. Después del regional, pásalo a esta página.

<!-- menu: Sigue -->

## Para seguir

- [Revisión preventiva](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/preemptive-troubleshooting.html): las fallas que más se ven en los regionales, de WPILib.
- [Estación de manejo](https://docs.wpilib.org/en/2026/docs/software/driverstation/driver-station-best-practices.html): cómo preparar la laptop, de WPILib.
- [Manual de seguridad](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): reglas para trabajar en pits, de FIRST.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm): inspección, sección 9. Revisa el de 2027 cuando salga el 9 de enero.
