# Tu primer día en programación

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/primer-dia/)

Hoy vas a manejar a Hurakán en tu laptop, cambiar su código y mandar tu cambio al equipo. No necesitas un robot ni saber Java.

<!-- menu: Antes -->

## Antes de empezar

![Descarga WPILib, de 2.4 GB, en casa y llega con él al taller. WPILib 2026 es para Hurakán y el de 2027 para el otro robot, los dos en la misma laptop. En el simulador puedes chocar y al robot real no le pasa nada](img/pdantes-es.png)

### 2.4 GB | Descárgalo en casa

El instalador de WPILib es pesado. Tenlo listo antes de llegar al taller.

### 2026 | El WPILib de hoy

Cada año tiene su propia versión, y Hurakán usa la de 2026. Para el robot de 2027 vas a instalar otra, y las dos pueden estar en la misma laptop.

### 0 | Robots que puedes romper

Todo pasa en un simulador y en tu propia copia del código. Experimenta con confianza.

<!-- menu: Instalar -->

## Instala las herramientas

![Cinco pasos: Sign up en github.com e invitación a Panteras2283; activar Keep my email addresses private y copiar la dirección; instalar Git sin cambiar opciones; escribir tu usuario y tu dirección en PowerShell; montar el archivo .iso y elegir Everything e Install for this User](img/pdinstala-es.png)

1. **Crea tu cuenta de GitHub.** Hazla en [github.com](https://github.com/signup). Pide a quien administre la organización que te invite a [Panteras2283](https://github.com/Panteras2283).
2. **Oculta tu correo.** En GitHub, abre [Settings, Emails](https://github.com/settings/emails) y activa **Keep my email addresses private**. Ahí aparece una dirección que termina en `noreply.github.com`: cópiala para el paso 4.
3. **Instala Git.** Descárgalo de [git-scm.com](https://git-scm.com/downloads) y deja las opciones como vienen.
4. **Dile a Git quién eres.** Abre PowerShell y escribe los dos comandos de abajo con tu usuario y la dirección del paso 2.
5. **Instala WPILib 2026.** Baja la [versión 2026.2.1](https://github.com/wpilibsuite/allwpilib/releases/tag/v2026.2.1). En Windows, haz clic derecho en el archivo, elige **Mount** (Montar) y abre WPILibInstaller. Escoge **Everything** e **Install for this User**. Cuando pida VS Code, elige **Download for this computer only**.

```powershell
git config --global user.name "tu-usuario"
git config --global user.email "tu-direccion@users.noreply.github.com"
```

![El VS Code normal no. Usa siempre 2026 WPILib VS Code](img/pdcual-es.png)

> El instalador agrega su propio VS Code, llamado **2026 WPILib VS Code**. Usa siempre ese para el robot, aunque ya tengas otro. La [guía oficial](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-2/wpilib-setup.html) cubre Mac y Linux.

<!-- menu: El código -->

## Cómo piensa el robot

Todo el código sigue el mismo camino: algo pasa en el control y termina en un motor.

![Del botón al motor: control, RobotContainer, subsistema y motores](img/camino-es.png)

Un ejemplo real de Hurakán: el operador presiona abajo en la cruceta y el intake baja y gira.

Para conocer un robot, abre los archivos en este orden. Toca cada uno para verlo en GitHub.

![Orden para leer el código: 1 RobotContainer, 2 la carpeta subsystems, donde Kicker es el más corto, 3 la carpeta commands y 4 Constants](img/pdorden-es.png)

<!-- vista: detalle -->

| Archivo | Qué te dice |
|---|---|
| [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java) | Qué hace cada botón y qué partes tiene el robot. Empieza siempre aquí. |
| Carpeta [subsystems](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/main/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems) | Un archivo por mecanismo. El más corto y fácil de leer es [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java). |
| Carpeta [commands](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/main/SwerveWithPathPlanner/src/main/java/frc/robot/commands) | Acciones que combinan uno o más mecanismos. |
| [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java) | IDs de los motores, posiciones y otros números. |

<!-- menu: Simular -->

## Maneja a Hurakán en tu laptop

![Ocho pasos: Fork y Create fork; Code y Git: Clone; abrir la carpeta SwerveWithPathPlanner; Change Desktop Support Enabled Setting con Yes; Simulate Robot Code con Sim GUI; arrastrar Keyboard 0 a Joystick 0; NetworkTables, SmartDashboard, Field; Teleoperated y W A S D](img/pdsimula-es.png)

1. **Haz tu copia.** Abre el [repositorio de 2026](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna) y haz clic en **Fork**, luego en **Create fork**. Esa copia es tuya y puedes cambiar lo que quieras.
2. **Bájala a tu laptop.** En tu copia, haz clic en **Code** y copia la dirección. En WPILib VS Code presiona `Ctrl+Shift+P`, elige **Git: Clone** y pégala.
3. **Abre la carpeta correcta.** Usa **File, Open Folder** y elige `SwerveWithPathPlanner`, que está dentro de la carpeta que bajaste. Si pregunta por un repositorio en la carpeta de arriba, acepta.
4. **Activa la simulación.** Presiona `Ctrl+Shift+P`, elige **WPILib: Change Desktop Support Enabled Setting** y contesta que sí. En este proyecto viene apagada.
5. **Simula.** Presiona `Ctrl+Shift+P`, elige **WPILib: Simulate Robot Code** y deja marcado **Sim GUI**. La primera vez tarda porque descarga librerías.
6. **Conecta el teclado.** En la ventana nueva, arrastra **Keyboard 0** de System Joysticks a **Joystick[0]**. Si no ves System Joysticks, actívalo en el menú **DS**.
7. **Abre la cancha.** En el menú **NetworkTables**, elige **SmartDashboard** y luego **Field**.
8. **Maneja.** Haz clic en **Teleoperated** y mueve el robot con `W` `A` `S` `D`.

![Con el teclado el robot se mueve pero no gira. Con un control de Xbox, el stick izquierdo lo mueve y el derecho lo gira](img/pdgira-es.png)

> El teclado mueve el robot pero no lo gira, porque el código usa el stick derecho para girar. Con un control de Xbox conectado por USB puedes hacer las dos cosas.

<!-- menu: Cambiar -->

## Haz tu primer cambio

Vas a hacer un modo lento, como el que se usa cuando alguien maneja por primera vez. Es una sola línea.

![En RobotContainer.java, la línea de MaxSpeed pasa de TunerConstants.kSpeedAt12Volts a 1.0, y la velocidad máxima baja de 5.51 a 1.0 metros por segundo](img/pdlinea-es.png)

### Busca esta línea en RobotContainer.java

```java
private double MaxSpeed = TunerConstants.kSpeedAt12Volts.in(MetersPerSecond);
```

### Cámbiala por esta

```java
private double MaxSpeed = 1.0;
```

Ese número es la velocidad máxima en metros por segundo. Antes era 5.51.

![Cierra la ventana del simulador, presiona Ctrl+S y elige otra vez WPILib: Simulate Robot Code](img/pdotra-es.png)

1. **Cierra el simulador.** Si sigue abierto, corre el código anterior.
2. **Guarda.** Presiona `Ctrl+S`.
3. **Simula otra vez.** Con **WPILib: Simulate Robot Code**, como antes.

![En dos segundos el robot avanza 10.5 metros con el código original y 1.8 con el cambio](img/carrera-es.png)

Lo que medimos en el simulador con `W` presionada dos segundos, contando lo que tarda en frenar.

<!-- menu: Enviar -->

## Manda tu cambio al equipo

![Tu copia, tu rama y el pull request hacia el repositorio del equipo](img/envio-es.png)

Nada llega al código del equipo hasta que alguien lo revisa y lo acepta.

![Seis pasos: main abajo a la izquierda y Create new branch; Source Control y el signo más solo en RobotContainer.java; mensaje y Commit; Publish Branch; Compare and pull request y Create draft pull request; alguien lo revisa y lo cierra sin unirlo](img/pdenvia-es.png)

1. **Crea una rama.** Haz clic en `main`, abajo a la izquierda, elige **Create new branch** y ponle `practice-tu-usuario`.
2. **Elige qué guardar.** Abre **Source Control**, el ícono de ramas a la izquierda. Revisa las líneas en rojo y verde y haz clic en **+** solo en `RobotContainer.java`. Deja `build.gradle` como está: cambió cuando activaste la simulación.
3. **Guárdalo con un mensaje.** Escribe qué hiciste y por qué, por ejemplo “Slow mode for practice”, y haz clic en **Commit**.
4. **Súbelo.** Haz clic en **Publish Branch** e inicia sesión en GitHub en el navegador si te lo pide.
5. **Abre un pull request.** En tu copia en GitHub, haz clic en **Compare & pull request**. Abre el menú junto al botón verde y elige **Create draft pull request**.
6. **Pide que lo revisen.** Manda el enlace a alguien de programación. Como es práctica, lo va a comentar y cerrar sin unirlo.

<!-- menu: Fallas -->

## Si algo no funciona

![Cinco fallas: arriba de cada dibujo lo que ves y abajo qué hacer](img/pdfallas-es.png)

- **No aparecen los comandos de WPILib.** Abriste la carpeta de afuera o el VS Code normal. Usa 2026 WPILib VS Code y abre `SwerveWithPathPlanner`.
- **El robot no se mueve.** Revisa que diga Teleoperated, que Keyboard 0 esté en Joystick[0] y haz clic en la ventana del simulador antes de presionar teclas.
- **Joystick axis 0 on port 1 not available.** Es normal. El código espera un segundo control para el operador.
- **BUILD FAILED.** Busca la primera línea que diga `error:`. Trae el archivo y el número de línea. Casi siempre falta un `;` o un paréntesis.
- **Git pide nombre y correo.** Te faltó el [paso 4 de la instalación](#instala-las-herramientas).

<!-- menu: Reglas -->

## Cuando ya sea un robot de verdad

![Bien: un mentor contigo al subir código, el robot sobre bloques con las llantas en el aire, y avisar en voz alta con alguien listo en Disable](img/pdsi-es.png)

<!-- vista: si -->

- Sube código al robot solo con un mentor o líder de programación presente.
- Pon el robot sobre bloques, con las llantas en el aire, la primera vez que pruebes algo.
- Avisa en voz alta antes de habilitar y ten a alguien listo para deshabilitar.

![Mal: contraseñas o correos en el código, cambios directos a main, y subir al robot algo sin probar](img/pdno-es.png)

<!-- vista: no -->

- No escribas contraseñas ni datos personales en el código.
- No cambies `main` directamente. Usa siempre una rama y un pull request.
- No subas nada que no hayas probado en el simulador.

<!-- menu: Sigue -->

## Qué sigue

- [Comandos útiles](../comandos/index.md): Git y WPILib desde la terminal, para copiar y pegar.
- [Mapas](../mapas/index.md): qué repositorio abrir y dónde está cada cosa.
- [Código de competencia](../codigo/index.md): los robots de otros años, con enlaces a cada mecanismo.
- [Ajusta un mecanismo](../ajuste/index.md): qué son kP, kV y las demás, y cómo encontrarlas.
- [Configurar Systemcore](../systemcore/index.md): el controlador nuevo de 2027 y su versión de WPILib.
- [Programación por comandos](https://docs.wpilib.org/en/2026/docs/software/commandbased/what-is-command-based.html): la explicación oficial de subsistemas y comandos, en inglés.
- [Guía del simulador](https://docs.wpilib.org/en/latest/docs/software/wpilib-tools/robot-simulation/simulation-gui.html): todo lo que puede mostrar el simulador, en inglés.
