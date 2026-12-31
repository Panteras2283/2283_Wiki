# Mapas: dónde está cada cosa

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/mapas/)

Qué repositorio abrir, qué motor es cada ID y qué página de la wiki contesta tu pregunta.

<!-- menu: Qué abrir -->

## ¿Qué código abro?

![¿Qué controlador trae el robot? Con roboRIO y WPILib 2026: 2026 Rebuilt Laguna, que compitió, o 2027 Preseason, para código nuevo. Con Systemcore y WPILib 2027: Systemcore_Playground, un borrador sin probar en un robot](img/maabre-es.png)

Empieza por el controlador que trae el robot. Los proyectos de uno no funcionan en el otro.

![Laguna: roboRIO, WPILib 2026.2.1, carpeta SwerveWithPathPlanner. 2027 Preseason: roboRIO, WPILib 2026.2.1, carpeta AdvantageKit_TalonFXSwerveTemplate, cambia el 6328 por 2283. Systemcore_Playground: Systemcore, WPILib 2027.1 beta, borrador](img/maproyectos-es.png)

### Hurakán en Laguna

Ábrelo para ver lo que compitió en marzo de 2026.

- **Repositorio:** [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna)
- **Carpeta:** `SwerveWithPathPlanner`
- **WPILib:** 2026.2.1, para roboRIO
- **Versión exacta del regional:** [28 de marzo](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner). `main` trae ajustes pequeños posteriores.

### 2027 Preseason

Ábrelo para escribir código nuevo.

- **Repositorio:** [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit)
- **Carpeta:** `AdvantageKit_TalonFXSwerveTemplate`
- **WPILib:** 2026.2.1, para roboRIO
- **Cuidado:** trae el número de equipo 6328. [Cámbialo](#cambia-el-numero-de-equipo) antes de subir el código al robot.

### Systemcore_Playground

Ábrelo para probar Systemcore. Es un borrador y nadie lo ha probado en un robot.

- **Repositorio:** el de 2027 Preseason, en el [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2)
- **Carpeta:** `Systemcore_Playground`
- **WPILib:** 2027.1 beta, para Systemcore

### Abre la carpeta de adentro

![Mal: abrir la carpeta de afuera, 2283_2026_Rebuilt_Laguna. Bien: abrir la de adentro, SwerveWithPathPlanner, donde están build.gradle, gradlew y src](img/macarpeta-es.png)

> Abre siempre la carpeta de adentro. Si abres la de afuera, WPILib no reconoce el proyecto. Los [comandos útiles](../comandos/index.md) también se corren ahí.

### Cambia el número de equipo

Hazlo en 2027 Preseason antes de subir el código al robot. Trae el 6328.

![Tres pasos: presiona Ctrl, Shift y P; escoge WPILib: Set Team Number; cambia 6328 por 2283](img/maequipo-es.png)

1. **Abre el buscador de comandos.** Presiona `Ctrl+Shift+P`.
2. **Busca el comando.** Escoge **WPILib: Set Team Number**.
3. **Escribe el nuestro.** Es 2283.

<!-- menu: Repositorios -->

## Todos los repositorios

### Robots que compitieron

![2026: Hurakán, con torreta. 2025: elevador, garra y tanque de aire. 2024: shooter. 2024 después: shooter, climber y luces](img/marobots-es.png)

- [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna): Hurakán, 2026. Carpeta `SwerveWithPathPlanner`.
- [2283-FRC-2025](https://github.com/Panteras2283/2283-FRC-2025): elevador, garra y neumática, 2025. Carpeta `Panteras FRC 2025`.
- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): el robot de 2024 en febrero, antes de competir. Carpeta `Bobot2024`.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): el de 2024 con climber y luces. Carpeta `BaseTalonFXSwerve-main`. Trae el número de equipo 364, de la plantilla.

### Para aprender y probar

![Hurakán con sus datos en gráficas; Hurakán con un visor QuestNav sin conectar; un swerve con cámara, intake y shooter; un elevador con garra](img/maaprender-es.png)

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): los mecanismos de Hurakán con AdvantageKit. Carpeta `AdvantageKit_TalonFXSwerveTemplate`.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): el código de Laguna con una clase de QuestNav, todavía sin conectar. Carpeta `SwerveWithPathPlanner`.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): un swerve con visión y un intake y shooter de prueba. Carpeta `SwerveWithPathPlanner`.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): un elevador y una garra con el swerve de CTRE. Carpeta `SwerveWithPathPlanner`.

### Herramientas

![Tres motores con un control deslizante cada uno; botonera de 6 por 6 con luces; página web con una gráfica; esta wiki](img/maherramientas-es.png)

- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): mueve hasta tres motores desde el dashboard, sin programar. Carpeta `2026_Prototype_Tester`.
- [2283_USB_ButtonMatrix](https://github.com/Panteras2283/2283_USB_ButtonMatrix): la botonera USB de 6 × 6 con luces, para Arduino. Carpeta `2283USB_Launchpad`.
- [2283_TuningWizard_V1](https://github.com/Panteras2283/2283_TuningWizard_V1): una página web para encontrar ganancias. Abre `index.html`.
- [2283_Wiki](https://github.com/Panteras2283/2283_Wiki): esta wiki.

![Presionas A y los motores arrancan. Sueltas A y siguen girando. Presionas B o deshabilitas y se detienen](img/maprueba-es.png)

<!-- vista: peligro -->

> **El Prototype Tester mueve motores.** A los arranca y, según su código, soltar A no los detiene: presiona B o deshabilita. Sujeta bien el prototipo y aleja las manos.

### Ya no los uses

![Robot con dos torretas; swerve con los IDs 3, 1, 7 y 5; código al que le falta un archivo; carpeta vacía](img/maviejos-es.png)

- [2283_2026_RobotCode_Beta](https://github.com/Panteras2283/2283_2026_RobotCode_Beta): la primera idea, con dos torretas y otro chasis.
- [2283_2026_Hurakkan_AdvantageKit](https://github.com/Panteras2283/2283_2026_Hurakkan_AdvantageKit): solo swerve, y con los IDs de otro chasis, no los de Hurakán.
- [2283_2026_Offseason_AdvantageKit](https://github.com/Panteras2283/2283_2026_Offseason_AdvantageKit): quedó a medias y le falta una clase para compilar. Lo reemplaza 2027 Preseason.
- [PRETEMPORADA](https://github.com/Panteras2283/PRETEMPORADA): vacío.

<!-- menu: CAN -->

## Qué motor es cada ID

![Hurakán desde arriba: IDs del swerve en cada esquina, giroscopio al centro y los mecanismos en el otro bus](../can/img/robot-es.png)

En cada esquina, el primer número es el motor de avance, el segundo el de giro y E es el encoder. Las posiciones no muestran por dónde va el cable.

![El motor 27 es el 27 con roboRIO y con Systemcore. Un ID azul, como el 27, se ve en Phoenix Tuner X. Uno rojo, como el 32, en REV Hardware Client 2](img/maids-es.png)

### Los IDs no cambian con Systemcore

Laguna, 2027 Preseason y Systemcore_Playground usan los mismos 23. Solo cambia dónde se conectan los mecanismos.

### El color dice qué programa usar

Azul se ve en Phoenix Tuner X. En Systemcore, usa Phoenix Tuner X Preview. Rojo se ve en REV Hardware Client 2. Si buscas en el equivocado, parece que falta el motor.

La tabla completa está en la guía de [CAN](../can/index.md#el-mapa-de-hurakan).

<!-- menu: El código -->

## De Laguna a 2027

En 2027 cada mecanismo tiene su propia carpeta.

### Qué hay en la carpeta de un mecanismo

![La carpeta turret: Turret recibe a dónde apuntar; TurretIOReal habla con el motor 25 en el robot; TurretIOSim lo simula en tu laptop; TurretConstants guarda los IDs y las ganancias](img/mamecanismo-es.png)

Adentro, `Real` habla con los motores, `Sim` los simula y `Constants` guarda los IDs y las ganancias.

### Qué se simula hoy

![En 2027 Preseason se simula el swerve, los mecanismos no. En Systemcore_Playground se simulan los dos](img/masimula-es.png)

En 2027 Preseason, los `Sim` de los mecanismos aún no están conectados: solo se simula el swerve. En Systemcore_Playground, todos.

### Dónde quedó cada archivo

![De la clase de Laguna a la carpeta de 2027 Preseason, renglón por renglón; los mismos datos están en la tabla que sigue](img/mamapa27-es.png)

<!-- vista: detalle -->

| En Laguna | En 2027 Preseason |
|---|---|
| `RobotContainer` | `RobotContainer` |
| `Superstructure` | `superstructure/superstructure` |
| `TurretSubsystem` | `turret/` |
| `Shooter` | `shooter/` |
| `Kicker` | `kicker/` |
| `Spindexer` | `spindexer/` |
| `Intake` | `Intake/` |
| `CommandSwerveDrivetrain` | `drive/` |
| `VisionSubsystem` | `vision/` |
| `ShakeFeeder`, `RobotUnjam` | `commands/IntakeCommands` |
| `Constants` | `Constants` de cada mecanismo |
| `TunerConstants` | `generated/TunerConstants` |
| El puerto CAN de los mecanismos | `CanBuses`, solo en Systemcore_Playground |

### Lo que 2027 Preseason no tiene

![No trae los autónomos de Hurakán, ni luces, ni climber](img/mafalta-es.png)

<!-- vista: no -->

- Los autónomos de Hurakán.
- Luces.
- Climber.

[Abre sus carpetas en GitHub](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/tree/main/AdvantageKit_TalonFXSwerveTemplate/src/main/java/frc/robot).

<!-- menu: La wiki -->

## ¿Qué página me sirve?

![Toca lo que necesitas: programar, algo falla en el robot, corriente y cables, estoy armando el robot, día de competencia](img/maindice-es.png)

### Quiero programar

![Laptop con código, un comando, el control con sus botones, una gráfica de ajuste, Systemcore encendido, laptop conectada al robot y una hoja con lápiz](img/maprograma-es.png)

- [Programar por primera vez](../primer-dia/index.md): Primer día
- [Copiar un comando](../comandos/index.md): Comandos útiles
- [Ver qué hace cada botón](../codigo/index.md#2026-hurakan): Código: 2026
- [Encontrar kP y kV](../ajuste/index.md): Ajuste
- [Encender Systemcore por primera vez](../systemcore/index.md#primer-arranque-de-la-caja-a-habilitado): Systemcore: primer arranque
- [Conectar la laptop al robot](../systemcore/index.md#puedes-probar-sin-el-radio-del-robot): Systemcore: conexión
- [Corregir esta wiki](../contribuir.md): Contribuir

### Algo falla en el robot

![Un motor que no aparece en el bus, un motor con luz verde o naranja, un robot cuyo voltaje se cae, un cable de corriente cortado y un radio sin conexión](img/mafalla-es.png)

- [Saber por qué no aparece un motor](../can/index.md#encuentra-la-falla): CAN: encuentra la falla
- [Saber qué dice una luz de un motor](../can/index.md#que-ves-y-que-significa): CAN: síntomas
- [Saber por qué el robot da tirones](../electronica/brownout/index.md#el-robot-da-tirones-revisa-en-este-orden): Brownout: el robot da tirones
- [Encontrar una falla eléctrica](../electronica/diagnostico/index.md): Diagnóstico
- [Saber por qué no conecta el radio](../electronica/radio/index.md#no-conecta-contesta-una-pregunta-a-la-vez): Radio: no conecta

### Corriente y cables

![Volts, amperes y ohms; tres grosores de cable; un cable cortado; una terminal y un cautín; el multímetro en la batería; el multímetro en un cable; un multímetro](img/macorriente-es.png)

- [Entender volts, amperes y ohms](../electronica/basico/index.md): Lo básico
- [Escoger un cable](../cables/index.md#que-cable-va-en-cada-lugar): Cables: grosor
- [Arreglar un cable cortado](../cables/index.md#repara-un-cable-danado): Cables: reparar
- [Ponchar o soldar un cable](../electronica/conectores/index.md): Conectores
- [Medir voltaje por primera vez](../electronica/voltaje/index.md): Medir voltaje
- [Medir resistencia por primera vez](../electronica/resistencia/index.md): Medir resistencia
- [Usar el multímetro](../electronica/multimetro/index.md): Multímetro

### Estoy armando el robot

![El robot con sus piezas; un motor y sus cables; PDH, CANcoder, Pigeon y Wago; sensor de luz y LEDs; tanque y cilindro; una cámara; el radio; una broca](img/maarma-es.png)

- [Ver todo lo que trae el robot](../electronica/robot/index.md): El robot completo
- [Conectar un motor o ver su límite](../electronica/motores/index.md): Motores
- [Conectar el PDH, un CANcoder, el Pigeon o un Wago](../electronica/componentes/index.md): Componentes
- [Escoger un sensor o poner LEDs](../electronica/sensores/index.md): Sensores y LEDs
- [Usar cilindros y aire a presión](../electronica/neumatica/index.md): Neumática
- [Alimentar una cámara](../electronica/camaras/index.md): Cámaras
- [Conectar o configurar el radio](../electronica/radio/index.md): Radio
- [Escoger una broca](../tornillos/index.md#que-broca-usar): Tornillos: brocas

### Día de competencia

![Una lista palomeada junto al robot, un bumper roto con una llave y una batería cargada](img/macompite-es.png)

- [Revisar el robot entre partidos](../pits/index.md#antes-de-cada-partido): Lista de pits
- [Saber qué hacer si algo se rompe](../pits/index.md#algo-se-rompio): Pits: algo se rompió
- [Cargar o probar una batería](../baterias/index.md): Baterías

### ¿La vas a editar con IA?

¿Usas Claude u otra IA para editar la wiki? Pídele que lea primero `CLAUDE.md` y `MAP.md`, en la raíz del repositorio.
