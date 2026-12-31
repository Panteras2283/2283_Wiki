# Mapas: dónde está cada cosa

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/mapas/)

Qué repositorio abrir, qué motor es cada ID y qué página de la wiki contesta tu pregunta.

<!-- menu: Qué abrir -->

## ¿Qué código abro?

![Con roboRIO: Laguna o 2027 Preseason. Con Systemcore: Systemcore_Playground, que sigue en borrador](img/cualrepo-es.png)

Empieza por el controlador que trae el robot. Los proyectos de uno no funcionan en el otro.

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
- **Cuidado:** trae el número de equipo 6328. Cámbialo antes de subir el código al robot, con `Ctrl+Shift+P`, **WPILib: Set Team Number**.

### Systemcore_Playground

Ábrelo para probar Systemcore. Es un borrador y nadie lo ha probado en un robot.

- **Repositorio:** el de 2027 Preseason, en el [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2)
- **Carpeta:** `Systemcore_Playground`
- **WPILib:** 2027.1 beta, para Systemcore

> Abre siempre la carpeta de adentro. Si abres la de afuera, WPILib no reconoce el proyecto. Los [comandos útiles](../comandos/index.md) también se corren ahí.

<!-- menu: Repositorios -->

## Todos los repositorios

### Robots que compitieron

- [2283_2026_Rebuilt_Laguna](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna): Hurakán, 2026. Carpeta `SwerveWithPathPlanner`.
- [2283-FRC-2025](https://github.com/Panteras2283/2283-FRC-2025): elevador, garra y neumática, 2025. Carpeta `Panteras FRC 2025`.
- [Ocelote2024](https://github.com/Panteras2283/Ocelote2024): el robot de 2024 en febrero, antes de competir. Carpeta `Bobot2024`.
- [Offseason2024](https://github.com/Panteras2283/Offseason2024): el de 2024 con climber y luces. Carpeta `BaseTalonFXSwerve-main`. Trae el número de equipo 364, de la plantilla.

### Para aprender y probar

- [2283_2027_Preseason_AdvantageKit](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit): los mecanismos de Hurakán con AdvantageKit. Carpeta `AdvantageKit_TalonFXSwerveTemplate`.
- [2283_2026_Offseason](https://github.com/Panteras2283/2283_2026_Offseason): el código de Laguna con una clase de QuestNav, todavía sin conectar. Carpeta `SwerveWithPathPlanner`.
- [2283_2026_SwerveWithPathplanner](https://github.com/Panteras2283/2283_2026_SwerveWithPathplanner): un swerve con visión y un intake y shooter de prueba. Carpeta `SwerveWithPathPlanner`.
- [2283_Preseason_25-26](https://github.com/Panteras2283/2283_Preseason_25-26): un elevador y una garra con el swerve de CTRE. Carpeta `SwerveWithPathPlanner`.

### Herramientas

- [2283_2026_Prototype_Tester](https://github.com/Panteras2283/2283_2026_Prototype_Tester): mueve hasta tres motores desde el dashboard, sin programar. Carpeta `2026_Prototype_Tester`.
- [2283_USB_ButtonMatrix](https://github.com/Panteras2283/2283_USB_ButtonMatrix): la botonera USB de 6 × 6 con luces, para Arduino. Carpeta `2283USB_Launchpad`.
- [2283_TuningWizard_V1](https://github.com/Panteras2283/2283_TuningWizard_V1): una página web para encontrar ganancias. Abre `index.html`.
- [2283_Wiki](https://github.com/Panteras2283/2283_Wiki): esta wiki.

<!-- vista: peligro -->

> **El Prototype Tester mueve motores.** A los arranca y, según su código, soltar A no los detiene: presiona B o deshabilita. Sujeta bien el prototipo y aleja las manos.

### Ya no los uses

- [2283_2026_RobotCode_Beta](https://github.com/Panteras2283/2283_2026_RobotCode_Beta): la primera idea, con dos torretas y otro chasis.
- [2283_2026_Hurakkan_AdvantageKit](https://github.com/Panteras2283/2283_2026_Hurakkan_AdvantageKit): solo swerve, y con los IDs de otro chasis, no los de Hurakán.
- [2283_2026_Offseason_AdvantageKit](https://github.com/Panteras2283/2283_2026_Offseason_AdvantageKit): quedó a medias y le falta una clase para compilar. Lo reemplaza 2027 Preseason.
- [PRETEMPORADA](https://github.com/Panteras2283/PRETEMPORADA): vacío.

<!-- menu: CAN -->

## Qué motor es cada ID

![Hurakán desde arriba: IDs del swerve en cada esquina, giroscopio al centro y los mecanismos en el otro bus](../can/img/robot-es.png)

En cada esquina, el primer número es el motor de avance, el segundo el de giro y E es el encoder. Las posiciones no muestran por dónde va el cable.

### Los IDs no cambian con Systemcore

Laguna, 2027 Preseason y Systemcore_Playground usan los mismos 23. Solo cambia dónde se conectan los mecanismos.

### El color dice qué programa usar

Azul se ve en Phoenix Tuner X. En Systemcore, usa Phoenix Tuner X Preview. Rojo se ve en REV Hardware Client 2. Si buscas en el equivocado, parece que falta el motor.

La tabla completa está en la guía de [CAN](../can/index.md#el-mapa-de-hurakan).

<!-- menu: El código -->

## De Laguna a 2027

En 2027 cada mecanismo tiene su propia carpeta. Adentro, `Real` habla con los motores, `Sim` los simula y `Constants` guarda los IDs y las ganancias. En 2027 Preseason, los `Sim` de los mecanismos aún no están conectados: solo se simula el swerve. En Systemcore_Playground, todos.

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

2027 Preseason no tiene los autónomos de Hurakán, ni luces, ni climber. [Abre sus carpetas en GitHub](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/tree/main/AdvantageKit_TalonFXSwerveTemplate/src/main/java/frc/robot).

<!-- menu: La wiki -->

## ¿Qué página me sirve?

| Quiero | Página |
|---|---|
| Programar por primera vez | [Primer día](../primer-dia/index.md) |
| Copiar un comando | [Comandos útiles](../comandos/index.md) |
| Ver qué hace cada botón | [Código: 2026](../codigo/index.md#2026-hurakan) |
| Saber por qué no aparece un motor | [CAN: encuentra la falla](../can/index.md#encuentra-la-falla) |
| Saber qué dice una luz de un motor | [CAN: síntomas](../can/index.md#que-ves-y-que-significa) |
| Encontrar kP y kV | [Ajuste](../ajuste/index.md) |
| Encender Systemcore por primera vez | [Systemcore: primer arranque](../systemcore/index.md#primer-arranque-de-la-caja-a-habilitado) |
| Conectar la laptop al robot | [Systemcore: conexión](../systemcore/index.md#puedes-probar-sin-el-radio-del-robot) |
| Revisar el robot entre partidos | [Lista de pits](../pits/index.md#antes-de-cada-partido) |
| Saber qué hacer si algo se rompe | [Pits: algo se rompió](../pits/index.md#algo-se-rompio) |
| Cargar o probar una batería | [Baterías](../baterias/index.md) |
| Saber por qué el robot da tirones | [Brownout: el robot da tirones](../electronica/brownout/index.md#el-robot-da-tirones-revisa-en-este-orden) |
| Ver todo lo que trae el robot | [El robot completo](../electronica/robot/index.md) |
| Encontrar una falla eléctrica | [Diagnóstico](../electronica/diagnostico/index.md) |
| Entender volts, amperes y ohms | [Lo básico](../electronica/basico/index.md) |
| Conectar un motor o ver su límite | [Motores](../electronica/motores/index.md) |
| Usar cilindros y aire a presión | [Neumática](../electronica/neumatica/index.md) |
| Conectar el PDH, un CANcoder, el Pigeon o un Wago | [Componentes](../electronica/componentes/index.md) |
| Escoger un sensor o poner LEDs | [Sensores y LEDs](../electronica/sensores/index.md) |
| Conectar o configurar el radio | [Radio](../electronica/radio/index.md) |
| Saber por qué no conecta el radio | [Radio: no conecta](../electronica/radio/index.md#no-conecta-contesta-una-pregunta-a-la-vez) |
| Alimentar una cámara | [Cámaras](../electronica/camaras/index.md) |
| Medir voltaje o resistencia por primera vez | [Medir voltaje](../electronica/voltaje/index.md) y [Medir resistencia](../electronica/resistencia/index.md) |
| Usar el multímetro | [Multímetro](../electronica/multimetro/index.md) |
| Ponchar o soldar un cable | [Conectores](../electronica/conectores/index.md) |
| Escoger un cable | [Cables: grosor](../cables/index.md#que-cable-va-en-cada-lugar) |
| Arreglar un cable cortado | [Cables: reparar](../cables/index.md#repara-un-cable-danado) |
| Escoger una broca | [Tornillos: brocas](../tornillos/index.md#que-broca-usar) |
| Corregir esta wiki | [Contribuir](../contribuir.md) |

¿Usas Claude u otra IA para editar la wiki? Pídele que lea primero `CLAUDE.md` y `MAP.md`, en la raíz del repositorio.
