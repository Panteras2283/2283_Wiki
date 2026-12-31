# Neumática: mover cosas con aire

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/neumatica/)

Un compresor llena un tanque y el aire empuja un cilindro. Aquí está todo: seguridad, reglas, conexión, fugas y luces.

> Hurakán, el robot de 2026, no usa neumática. Esta guía es para cuando un robot sí la lleve.

<!-- menu: Seguridad -->

## Primero, no te lastimes

<!-- vista: peligro -->

> **El aire guardado lastima aunque el robot esté apagado.** Ponte lentes de seguridad. Antes de tocar cualquier parte, deshabilita el robot, desconecta la batería, abre la válvula de purga y espera a que los dos manómetros marquen 0. Nunca perfores, limes ni modifiques una pieza.

![Dos manómetros: los tanques llegan a 120 psi como máximo y el aire de trabajo a 60 psi](img/presiones-es.png)

Son los máximos del reglamento. 120 psi son unos 827 kPa y 60 psi unos 413 kPa.

![Lentes de seguridad, vaciar hasta 0 psi, no perforar y manos lejos del cilindro](img/seguro-es.png)

- **Lentes siempre.** Una fuga puede aventar basura a los ojos.
- **Vacía antes de tocar.** Los dos manómetros en 0.
- **No modifiques nada.** Una pieza perforada se puede romper con la presión.
- **Manos y cara lejos.** Un cilindro se puede mover solo, incluso con el robot deshabilitado.

<!-- menu: El aire -->

## Por dónde pasa el aire

Toca una pieza para saber qué hace y qué regla la pide.

![Del compresor al cilindro: válvula de alivio, sensor, manómetro, válvula de purga, tanque, regulador, segundo manómetro y válvula solenoide](img/circuito-es.png)

Naranja es el aire de los tanques, azul el de trabajo y gris el que sale. Los colores son nuestros, no del reglamento.

<!-- vista: circuito -->

| Pieza | Qué hace | Regla de 2026 |
|---|---|---|
| Compresor | Hace el aire. Se calienta: no lo toques ni le acerques la manguera. | R806: uno solo, montado en el robot, de 1.1 cfm como máximo |
| Válvula de alivio | Si todo lo demás falla, se abre sola y saca el aire. Hace mucho ruido. | R811: abre a 125 psi. Va en el compresor, o unida a él con conexiones rígidas, nunca con manguera |
| Sensor de presión | Le avisa al Pneumatic Hub cuándo parar el compresor. Puede ser un interruptor Nason o el sensor analógico de REV. | R805 y R812: va antes del regulador, conectado al Pneumatic Hub |
| Manómetro de tanques | Muestra cuánta presión hay guardada. | R807: 120 psi como máximo. R810: a la vista |
| Válvula de purga | La abres con la mano y se vacía todo el aire guardado. | R813: a la vista y fácil de alcanzar |
| Tanque | Guarda aire para el partido. Puedes poner más de uno. | R802: hecho para 125 psi o más |
| Regulador | Baja la presión para los cilindros. Al girar la perilla cambias la fuerza. | R808: uno principal, que libere el exceso, a 60 psi como máximo |
| Manómetro de trabajo | Muestra la presión que llega a las válvulas. | R808: 60 psi como máximo. R810: a la vista |
| Válvula solenoide | Con electricidad, manda el aire a un lado o al otro. El aire entra por 1 y sale por 2 o 4. | R804: puertos de 1/8″ como máximo. R814: no juntes las salidas de dos válvulas |
| Cilindro | Empuja y jala. | R803: no lo perfores, limes ni pintes |

### Sencilla o doble

La diferencia importa cuando se va la corriente o se deshabilita el robot.

![Válvula sencilla: sin corriente un resorte regresa el cilindro. Válvula doble: sin corriente se queda donde estaba](img/valvulas-es.png)

- **Sencilla:** una bobina y un resorte. Al deshabilitar, el cilindro regresa solo mientras quede aire. Usa un canal.
- **Doble:** dos bobinas. Se queda en su última posición mientras quede aire. Usa dos canales.

> Sin aire, ninguna de las dos sostiene. Una carga se puede caer.

<!-- menu: Reglas -->

## Qué pide el reglamento

![Las ocho cosas que pide el reglamento: compresor, válvula de alivio, sensor, purga, dos manómetros, regulador, manguera y presión de las piezas](img/pide-es.png)

- **Un compresor, en el robot.** Es la única fuente de aire. **R806**
- **Válvula de alivio a 125 psi.** Junto al compresor. **R811**
- **Sensor o interruptor.** Conectado al Pneumatic Hub. **R812**
- **Válvula de purga.** A la vista y fácil de alcanzar. **R813**
- **Dos manómetros.** 120 psi en tanques, 60 psi en trabajo. **R807, R808, R810**
- **Un regulador principal.** Todo el aire de trabajo pasa por él. **R808**
- **Manguera de 1/4″ o menos.** Es la medida de afuera. **R804**
- **Piezas para esa presión.** 125 psi antes del regulador y 70 psi después. **R802**

### Lo que no se puede

![Mal: perforar un cilindro, juntar dos válvulas, llenar con un compresor de fuera y usar el tanque blanco AVT-PP-41](img/prohibido-es.png)

<!-- vista: no -->

- **Modificar piezas.** Ni perforar, ni limar, ni pintar. Cortar la manguera sí se vale. **R803**
- **Juntar las salidas** de dos válvulas en un cilindro. **R814**
- **Traer aire de fuera.** Ni del taller, ni de otro compresor. **R806**
- **El tanque blanco de Clippard,** AVT-PP-41. **R804**

> Antes del regulador solo van compresor, válvula de alivio, sensor, purga, manómetro, tanques, manguera, filtros y conexiones. Es la regla R809 del manual de 2025. No pudimos leer su texto de 2026.

Las presiones y los números de regla están confirmados con la [lista de inspección 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf) de FIRST. El detalle de R803 a R806 viene de una [copia del manual 2026](https://www.frcmanual.com/2026/robot-construction-rules-(r)). Que el sensor vaya antes del regulador y que la purga esté a la vista viene del [manual de 2025](https://firstfrc.blob.core.windows.net/frc2025/Manual/Sections/2025GameManual-08ROBOTConstruction.pdf). FIRST dijo que en 2027 [no habrá cambios grandes](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-1) en neumática. El manual del 9 de enero decide.

<!-- menu: Conectar -->

## Conecta el Pneumatic Hub

El Pneumatic Hub de REV, o PH, prende el compresor y mueve las válvulas.

> Vacía el aire y desconecta la batería antes de conectar o quitar un cable.

![Pneumatic Hub visto desde arriba: voltaje y compresor abajo a la izquierda, sensor arriba, válvulas arriba y abajo, corriente y CAN a la derecha](img/hub-es.png)

Los números son los pasos de abajo.

![Siete pasos: escoger 12 o 24 V, compresor, sensor en el puerto 0, válvulas, CAN, corriente en el canal 20 y pelar 9 mm](img/conectaph-es.png)

1. **Escoge 12 o 24 V.** Lee la etiqueta de tus válvulas y mueve el interruptor. Todas deben ser del mismo voltaje.
2. **Compresor.** Rojo en + y negro en −, con cable 18 AWG o más grueso. Según REV, no sirve con los compresores Thomas 215.
3. **Sensor.** El analógico de REV va en ANALOG **0**, nunca en el 1. El interruptor Nason va en DIGITAL y sus dos cables no tienen orden.
4. **Válvulas.** Cada bobina en su canal: rojo con rojo, negro con negro. Una válvula doble usa dos.
5. **CAN.** Amarillo en H y verde en L, un par entra y el otro sale. El PH no trae terminador, así que va en medio del bus.
6. **Corriente al final.** Cable 18 AWG al canal 20, 21 o 22 del PDH, con fusible de **20 A**, el amarillo. El rojo es de 10 A. Sigue los signos + y − impresos junto al canal. Nunca al 23, que se puede apagar.
7. **Pela, mete y jala.** Son 9 mm de cobre en el PH y 8 mm en el PDH. Aprieta el botón, mete el cable, suelta y jala.

<!-- vista: detalle -->

| Conexión | Dónde | Cable |
|---|---|---|
| Corriente | PDH, canal 20, 21 o 22, fusible de 20 A | 18 AWG |
| Compresor | COMPRESSOR, hasta 15 A continuos | 18 AWG o más grueso |
| Sensor analógico REV-11-1107 | ANALOG 0 | Su propio cable |
| Interruptor Nason | DIGITAL | 24 a 20 AWG |
| Válvulas | Canales 0 a 15, hasta 200 mA cada uno y 1.5 A entre todas a 12 V, o 3.2 A a 24 V | 24 a 20 AWG |
| CAN | H y L | 24 a 18 AWG |

### 20 A | Un solo fusible así

Los canales 20 a 22 llevan 15 A como máximo. La regla R620 permite uno de 20 A, solo para el PH. Si se quema seguido, REV dice que lo pases a un canal grande con breaker de 20 A.

### No le creas al PDH

En los canales 20 a 23 el PDH mide mal arriba de 15.94 A: 20 A se leen como unos 4 A. REV [lo tiene apuntado como falla](https://docs.revrobotics.com/ion-control/pdh/troubleshooting).

<!-- menu: Llenar y vaciar -->

## Llénalo y vacíalo sin riesgo

### Llenar por primera vez

Una persona se queda junto al interruptor principal, lista para apagar.

<!-- vista: peligro -->

> **Si el manómetro de tanques pasa de 125 psi y no estás probando la válvula de alivio, apaga ya.** Abre la purga y no lo vuelvas a llenar hasta encontrar por qué no paró.

![Seis pasos: lentes y avisar, arrancar, ver que pare en 120, subir el regulador a 60, probar la válvula de alivio y vaciar](img/llenar-es.png)

1. **Lentes y avisa.** Cierra la purga, afloja la perilla del regulador y aleja a todos de los cilindros.
2. **Habilita.** El compresor arranca solo, porque no hay presión. Las válvulas también se pueden mover.
3. **Mira que pare.** Debe parar solo entre 110 y 120 psi. Si no llega a 110, hay una fuga grande.
4. **Sube el regulador.** Poco a poco, hasta 60 psi como máximo.
5. **Prueba la válvula de alivio.** Avisa que va a sonar fuerte. Con el robot habilitado, mantén MODE 7 segundos: el compresor sigue mientras lo aprietas. Debe abrir cerca de 125 psi. Si llega a 130, suelta y apaga.
6. **Vacía al terminar.** Nunca guardes el robot con aire.

> No lo dejes trabajar sin parar, porque se quema. El [VIAIR 90C](https://viaircorp.com/products/90c-compressor) a 100 psi solo aguanta el 9 % del tiempo, unos 5 minutos por hora.

El [manual de neumática de FIRST](https://www.firstinspires.org/hubfs/web/program/frc/resources/pneumatics-manual.pdf?hsLang=en) explica cómo ajustar la válvula de alivio.

### Vaciar

![Cinco pasos: bajar lo levantado, deshabilitar, apagar y desconectar la batería, abrir la purga y ver los dos manómetros en 0](img/vaciar-es.png)

1. **Baja o apoya lo que esté levantado.** Sin aire, un brazo se cae. Quita las manos.
2. **Deshabilita.** Si sigue habilitado, el compresor lo vuelve a llenar.
3. **Apaga y desconecta.** Interruptor principal y luego la batería.
4. **Abre la purga.** Apunta la salida lejos de la cara y de la gente.
5. **Lee los dos manómetros.** Los dos en 0. Si uno no baja, no toques nada y llama a un mentor.

<!-- menu: Fugas -->

## Encuentra una fuga

![Seis pasos: llenar y desconectar la batería, escuchar, revisar el regulador, poner agua con jabón, vaciar antes de apretar y esperar 30 minutos](img/fugas-es.png)

1. **Llena, deshabilita y desconecta la batería.** Con lentes. El aire se queda guardado: nada de manos cerca de los cilindros.
2. **Escucha.** Un silbido, o una aguja que ves bajar, es una fuga grande.
3. **Revisa lo común.** Regulador al revés, purga abierta, un tapón que falta o manguera a medio entrar. La flecha del regulador apunta hacia las válvulas.
4. **Agua con jabón.** 4 partes de agua y 1 de jabón de trastes. Tapa la electrónica primero. Donde salen burbujas está la fuga.
5. **Vacía antes de apretar.** Nunca aflojes ni aprietes una conexión con presión.
6. **Espera 30 minutos.** Debe perder menos de 10 psi. Repite con los cilindros del otro lado. Para moverlos, aléjense todos, conecta y habilita.

### La manguera

Casi todas las fugas chicas empiezan en un corte chueco.

![Cinco pasos: cortar derecho, meter hasta que pare, jalar para probar, apretar el collarín para sacarla y cortar la punta marcada](img/manguera-es.png)

1. **Corta derecho.** A 90°, con cortador de manguera. SMC pide no usar pinzas ni tijeras.
2. **Mete hasta el fondo.** Derecha y despacio, hasta que se detenga.
3. **Jala suave.** Si se sale ahora, se iba a salir con presión.
4. **Para sacarla, vacía primero.** Luego empuja el collarín hacia la conexión, sostenlo y jala.
5. **Corta la punta rayada.** Hazlo antes de volver a usarla. Deja un poco de holgura para que nada la jale de lado.

### El sellador en las roscas

![Tres pasos: dejar libre la primera rosca, dar una capa de cinta y no ponerla en la manguera](img/teflon-es.png)

1. **Empieza en la segunda rosca.** Así ningún pedacito de cinta entra a las válvulas.
2. **Una capa.** Encima la mitad de la cinta en cada vuelta. Enróllala en el sentido en que la rosca la aprieta al atornillar, no en el que la desenrolla.
3. **Nunca en la manguera.** Tampoco en las conexiones rápidas. Solo en roscas cónicas, las NPT.

> VIAIR pide sellador líquido, no cinta, en su [compresor 90C](https://viaircorp.com/products/90c-compressor). Sigue siempre al fabricante del tuyo.

<!-- menu: Luces -->

## Qué dice la luz del PH

Dos círculos quieren decir que la misma luz cambia entre esos dos colores.

![Las luces de estado del Pneumatic Hub: verde fijo es bueno, magenta que parpadea es sin controlador y naranja con otro color es una falla](img/lucesph-es.png)

<!-- vista: detalle -->

| Luz | Qué significa | Qué haces |
|---|---|---|
| Verde fijo | Habla con el robot | Nada |
| Cian fijo | Conectado a REV Hardware Client | Nada |
| Magenta, parpadea | No oye al controlador, salidas apagadas | Revisa CAN, ID y corriente |
| Rojo y naranja | Protección, salidas apagadas | Revisa que el controlador esté prendido y el CAN |
| Naranja y amarillo | Falla de CAN | Revisa H, L y el terminador |
| Naranja y azul | Batería baja | Cambia la batería |
| Naranja y cian | Falla del aparato | Apaga y prende. Si sigue, pregunta a REV |
| Naranja y magenta | Una válvula jala de más | Revisa su cable y los 12 o 24 V |
| Naranja y verde | El compresor jala de más | Revisa si hay un corto o está atorado |
| Rojo, muy rápido | Prueba de la válvula de alivio | Suelta MODE para parar |
| Azul, muy rápido, 1.5 s | Se borraron las fallas guardadas | Nada |
| Blanco y azul | Actualizando | No cortes la corriente |
| Azul o blanco fijo | Se trabó | Apaga y prende. Si sigue, reinstala el firmware |
| Apagada | Sin corriente | Revisa el fusible y que + y − no estén al revés |

El compresor y cada canal tienen su propia luz: verde es encendido. La tabla es de [REV](https://docs.revrobotics.com/ion-control/ph/status-led). [WPILib](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/status-lights-ref.html) dice algo distinto en dos: naranja con azul es falla del aparato, y azul fijo es que todavía no hay comunicación.

![Tres fallas: el canal prende y la válvula no hace clic, hace clic y el manómetro de trabajo está en 0, y el sensor en el puerto equivocado](img/fallasph-es.png)

### Luz verde y no hace clic

Revisa el cable de la válvula y el interruptor de 12 o 24 V, con la corriente apagada.

### Hace clic y no se mueve

Mira el manómetro de trabajo. Luego revisa que el aire entre por el puerto 1.

### El compresor no arranca

Revisa que el robot esté habilitado y que el sensor esté en ANALOG 0. Un interruptor Nason con un cable suelto se lee como tanque lleno.

<!-- menu: 2027 -->

## Con Systemcore, en 2027

![Systemcore por S0 al Pneumatic Hub y de ahí al PDH, que va en la punta con su terminador; el PDH le da corriente al PH con un fusible de 20 A](img/sceros-es.png)

Es nuestra propuesta del [mapa del robot](../robot/index.md). Nadie en el equipo la ha armado.

### S0 | El puerto

El PH comparte el bus con el PDH. En el código ahora escribes el puerto antes del ID.

### 1 | El ID de fábrica

El PDH también trae 1. No chocan, porque son aparatos distintos.

### 26.1.4 | El firmware

REV todavía [no publica uno de 2027](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/REV.md) para el PH y pide usar el último de 2026. Revisado el 30 de diciembre.

### Por confirmar

WPILib [dice que funciona](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/wiring-pneumatics-ph.html) con Systemcore. No encontramos una prueba en un robot real ni qué color muestra su luz.

El sensor analógico usa 5 V y va en el PH, nunca en Smart I/O. Debajo de 6.75 V, Systemcore apaga la neumática hasta subir de 7.5 V. FIRST avisó que en 2027 salen de las reglas los relevadores, así que el compresor va con un PH o un PCM.

### El código mínimo

Leímos cada función en el código de WPILib. No lo hemos compilado ni probado.

**roboRIO, 2026**

```java
import edu.wpi.first.wpilibj.Compressor;
import edu.wpi.first.wpilibj.DoubleSolenoid;
import edu.wpi.first.wpilibj.PneumaticsModuleType;

Compressor compressor = new Compressor(1, PneumaticsModuleType.REVPH);
DoubleSolenoid claw = new DoubleSolenoid(1, PneumaticsModuleType.REVPH, 0, 1);

compressor.enableAnalog(90, 115); // psi: solo con el sensor en ANALOG 0
claw.set(DoubleSolenoid.Value.kForward);
```

**Systemcore, 2027**

```java
import org.wpilib.hardware.bus.CANPort;
import org.wpilib.hardware.pneumatic.Compressor;
import org.wpilib.hardware.pneumatic.DoubleSolenoid;
import org.wpilib.hardware.pneumatic.PneumaticsModuleType;

CANPort bus = CANPort.CAN_S0;
Compressor compressor = new Compressor(bus, 1, PneumaticsModuleType.REV_PH);
DoubleSolenoid claw = new DoubleSolenoid(bus, 1, PneumaticsModuleType.REV_PH, 0, 1);

compressor.enableAnalog(90, 115); // psi: solo con el sensor en ANALOG 0
claw.set(DoubleSolenoid.Value.FORWARD);
```

90 y 115 son un ejemplo: prende debajo de 90 y para en 115. Con el interruptor Nason borra esa línea.

<!-- menu: Inspección -->

## Lista para inspección

Hazla en orden, con lentes. Las marcas se guardan en tu celular.

![Ocho revisiones: manómetros a la vista, purga, válvula de alivio, manguera, arranque, 120 psi, 60 psi y todo en 0](img/inspecciona-es.png)

<!-- vista: lista -->

- Los dos manómetros se ven sin quitar nada (R810)
- La purga se ve y se alcanza (R813)
- La válvula de alivio va en el compresor, sin manguera (R811)
- Manguera de 1/4″ o menos, y a la mano el papel que lo dice (R804)
- Sin presión, el compresor arranca al habilitar
- Para solo en 120 psi o menos (R807)
- La presión de trabajo no pasa de 60 psi (R808)
- Robot apagado, purga abierta: los dos en 0 (R813)

<!-- menu: ¿Cuándo? -->

## ¿Neumática o motor?

![El cilindro solo tiene dos posiciones; el motor llega a cualquier posición](img/airemotor-es.png)

- **Neumática:** dos posiciones, fuerza sin engranes y puede quedarse empujando sin quemarse. Bueno para garras y seguros.
- **Motor:** cualquier posición, con velocidad controlada. Bueno para brazos, torretas y elevadores.

Desde el primer cilindro ya necesitas compresor, tanque, regulador y válvulas. Conviene más si vas a usar varios.

### Lo que ha usado el equipo

El código de 2024 usaba un PH de REV, con ID 2. El de 2025 usaba el módulo de CTRE, el PCM, para la garra y el embudo. Hurakán no trae ninguno.

### Ayúdanos a confirmarlo

Todavía no sabemos qué módulo tiene el equipo, ni de cuántos volts son las válvulas. Mira sus etiquetas y [corrige la página](../../contribuir.md).

<!-- menu: Sigue -->

## Para seguir

- [El robot completo](../robot/index.md): dónde va el PH en el robot de 2027.
- [CAN](../../can/index.md): cómo pasar el cable de un aparato al siguiente.
- [Cables](../../cables/index.md): grosor, colores y puntas.
- [Manual de neumática](https://www.firstinspires.org/hubfs/web/program/frc/resources/pneumatics-manual.pdf?hsLang=en): armado, fugas y válvula de alivio con fotos, de FIRST. En inglés.
- [Manual de seguridad](https://info.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): lentes y cómo apagar el robot, de FIRST. En inglés.
- [Manual 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026GameManual.pdf): reglas de neumática, sección 8.8. En inglés.
- [Lista de inspección 2026](https://firstfrc.blob.core.windows.net/frc2026/Manual/2026FRCInspectionChecklist.pdf): lo que revisa el inspector, de FIRST. En inglés.
- [Cablear el Pneumatic Hub](https://docs.wpilib.org/en/latest/docs/hardware/hardware-basics/wiring-pneumatics-ph.html): de WPILib. En inglés.
- [Conexiones del PH](https://docs.revrobotics.com/ion-control/ph/gs/wiring): qué cable cabe en cada borne, de REV. En inglés.
- [Límites del PH](https://docs.revrobotics.com/ion-control/ph/specs): corriente, voltaje y sensores, de REV. En inglés.
- [Fallas del PH](https://docs.revrobotics.com/ion-control/ph/troubleshooting): y cómo probar el compresor con MODE, de REV. En inglés.
- [Presión en el código](https://docs.wpilib.org/en/latest/docs/software/hardware-apis/pneumatics/pressure.html): sensor y compresor, de WPILib. En inglés.
- [Conexiones rápidas](https://www.smcworld.com/upfiles/manual/en-jp/files/KQx-OMR0015.pdf): cómo cortar, meter y sacar la manguera, de SMC. En inglés.
- [Avance de reglas 2027, parte 2](https://www.firstinspires.org/community-blog/2026-event-robot-rule-preview-for-2027-season-part-2): salen los relevadores, de FIRST. En inglés.

> Revisado el 31 de diciembre de 2026. Nada de esta página se ha probado en un robot nuestro.
