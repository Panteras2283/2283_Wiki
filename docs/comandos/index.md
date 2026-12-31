# Comandos útiles

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/comandos/)

Comandos para copiar y pegar en el taller. Pégalos en la terminal de WPILib VS Code: menú **Terminal**, **New Terminal**. Ahí Java ya viene listo.

<!-- vista: peligro -->

> **Rojo significa cuidado.** Ese comando mueve el robot o borra trabajo. Lee el aviso completo antes de pegarlo.

Cambia `my-change` por el nombre de tu rama y lo que esté en MAYÚSCULAS por lo tuyo.

<!-- menu: Git diario -->
<!-- vista: comandos -->

## Tu cambio, de principio a fin

![De main a tu rama, a un commit, a GitHub y de regreso a main con un pull request](img/flujogit-es.png)

Siempre das la misma vuelta. Los nombres de ramas, commits y pull requests van en inglés.

### Empieza desde lo más nuevo

```bash
git switch main
git pull --ff-only
git switch -c my-change
```

Actualiza `main` y crea tu rama ahí.

### Mira qué cambiaste

```bash
git status
git diff
```

Los archivos nuevos solo salen en `status`. Para salir de una vista larga, presiona `q`.

### Guarda

```bash
git add .
git commit -m "Lower shooter speed to 3000 rpm"
```

Guarda todo lo que cambiaste en esta carpeta. Solo queda en tu laptop.

### Súbelo a GitHub

```bash
git push -u origin my-change
```

Las siguientes veces basta con `git push`. Luego abre el enlace que imprime Git y crea el pull request como **draft**.

<!-- menu: Git al rescate -->
<!-- vista: comandos -->

## Git: cuando algo sale mal

### Trae lo nuevo de main a tu rama

```bash
git fetch origin
git merge --no-edit origin/main
```

Haz commit de lo tuyo antes.

### Hay un conflicto y quieres cancelar

```bash
git merge --abort
```

Regresas a como estabas antes de juntar.

### Hay un conflicto y lo vas a resolver

**Antes de pegar:** abre los archivos marcados y deja solo las líneas correctas. Arriba de `=======` está lo tuyo y abajo lo de `main`. Compila antes de hacer push.

```bash
git add .
git commit --no-edit
```

### Tu push fue rechazado

```bash
git pull --no-rebase --no-edit
git push
```

Alguien subió algo a la misma rama. Esto junta los dos cambios. Nunca lo arregles con `--force`.

### Guarda algo a medias y cambia de rama

```bash
git stash push -u -m "half-done intake"
git switch main
```

### Regresa a lo que dejaste a medias

```bash
git switch my-change
git stash pop
```

Si hay conflicto, aquí lo que dejaste a medias está **abajo** de `=======`. Arregla los archivos y corre `git add .`. Git conserva la copia, así que no se pierde nada.

### Hiciste commit en main sin querer

```bash
git switch -c my-change
git fetch origin
git branch -f main origin/main
```

Pasa tus commits a una rama nueva y deja `main` como está en GitHub. Solo si todavía no lo subiste.

### Deshaz el último commit

```bash
git reset --soft HEAD~1
```

Tus cambios se quedan. Solo si todavía no lo subiste.

### Deshaz un commit que ya subiste

```bash
git log --oneline -5
git revert --no-edit ID-DEL-COMMIT
git push
```

Corre primero `git log` y copia el ID que sale a la izquierda. Agrega un commit que hace lo contrario, sin borrar la historia. Para deshacer un pull request completo, usa el botón **Revert** en su página de GitHub.

### Perdiste un commit o una rama

```bash
git reflog
git branch rescue ID-DEL-COMMIT
```

`reflog` lista por dónde pasaste. Copia el ID de antes del error. Solo rescata lo que sí tenía commit, en esa misma laptop.

### Prueba el pull request de alguien

```bash
git fetch origin pull/2/head:pr-2
git switch pr-2
```

Cambia los dos `2` por el número del pull request. Si recibe commits nuevos: `git pull --ff-only origin pull/2/head`.

### Marca la versión de competencia

```bash
git tag -a leon-day-1 -m "Code used at Leon, day 1"
git push origin leon-day-1
```

Así siempre puedes regresar al código exacto que traía el robot. Haz commit antes.

### Tira los cambios de un archivo

<!-- vista: peligro -->

> **Borra trabajo.** Lo que no tenía commit se pierde para siempre. Si dudas, usa `git stash`.

```bash
git restore RUTA/ARCHIVO.java
```

<!-- menu: Compilar -->
<!-- vista: comandos -->

## Compila y simula

Córrelos en la carpeta que tiene el archivo `gradlew`. El [mapa de repositorios](../mapas/index.md) dice cuál es en cada proyecto. Nada de esto toca al robot.

> **2027 Preseason usa roboRIO.** Aunque su nombre dice 2027, es un proyecto de WPILib 2026: sigue lo que dice **roboRIO, 2026**.

### Compila

**Windows**

```powershell
.\gradlew build
```

**Mac y Linux**

```bash
sh gradlew build
```

En VS Code: `Ctrl+Shift+P`, **WPILib: Build Robot Code**.

### Simula un proyecto de roboRIO, 2026

**Windows**

```powershell
.\gradlew simulateJava
```

**Mac y Linux**

```bash
sh gradlew simulateJava
```

### Simula un proyecto de Systemcore, 2027

**Windows**

```powershell
.\gradlew run
```

**Mac y Linux**

```bash
sh gradlew run
```

En 2027 `simulateJava` ya no existe.

### Mira el error completo

**Windows**

```powershell
.\gradlew build --stacktrace
```

**Mac y Linux**

```bash
sh gradlew build --stacktrace
```

### Empieza de cero

**Windows**

```powershell
.\gradlew clean
```

**Mac y Linux**

```bash
sh gradlew clean
```

Borra la carpeta `build` y nada más. Compila otra vez después.

### Revisa que compile sin internet

**Windows**

```powershell
.\gradlew build --offline
```

**Mac y Linux**

```bash
sh gradlew build --offline
```

Antes de un evento, compila con internet, apaga el Wi-Fi y corre esto. Debe decir BUILD SUCCESSFUL.

> **¿No se abrió el simulador?** En los proyectos con AdvantageKit la ventana viene apagada. Usa `Ctrl+Shift+P`, **WPILib: Simulate Robot Code** y marca **Sim GUI**.

<!-- menu: Al robot -->
<!-- vista: comandos -->

## Sube el código al robot

<!-- vista: peligro -->

> **Cambia el código del robot y lo reinicia.** Hazlo con un mentor o líder de programación presente. Deshabilita, aleja a todos y pon el robot sobre bloques la primera vez. No quites la energía mientras sube.

### Súbelo

**Windows**

```powershell
.\gradlew deploy
```

**Mac y Linux**

```bash
sh gradlew deploy
```

En VS Code: `Shift+F5`.

### Súbelo sin internet

**Windows**

```powershell
.\gradlew deploy --offline
```

**Mac y Linux**

```bash
sh gradlew deploy --offline
```

VS Code ya lo hace así.

### Súbelo si el proyecto trae otro número de equipo

**Windows**

```powershell
.\gradlew deploy -PteamNumber=2283
```

**Mac y Linux**

```bash
sh gradlew deploy -PteamNumber=2283
```

El proyecto de roboRIO en 2027 Preseason todavía dice 6328, el número de la plantilla.

### ¿Encuentra al roboRIO?

**Windows**

```powershell
.\gradlew discoverRoborio
```

**Mac y Linux**

```bash
sh gradlew discoverRoborio
```

Solo busca. No cambia nada.

### ¿Encuentra al Systemcore?

**Windows**

```powershell
.\gradlew discoverSystemcore
```

**Mac y Linux**

```bash
sh gradlew discoverSystemcore
```

Solo busca. No cambia nada.

> **Ramas que empiezan con `event`:** en los proyectos con AdvantageKit, subir código desde una de esas ramas primero hace un commit automático de todo lo que cambiaste. Sirve en competencia, para saber qué traía el robot. No lo sube a GitHub: después corre `git push -u origin NOMBRE-DE-LA-RAMA`.

<!-- menu: Conectar -->
<!-- vista: comandos -->

## ¿La laptop ve al robot?

| Conexión | roboRIO, 2026 | Systemcore, 2027 |
|---|---|---|
| Por nombre | `roboRIO-2283-FRC.local` | `robot.local` |
| Radio | `10.22.83.2` | `10.22.83.2` |
| USB en Windows | `172.22.11.2` | `172.26.0.1` |
| USB en Mac o Linux | `172.22.11.2` | `172.27.0.1` |
| Su propio Wi-Fi | No tiene | `172.30.0.1` |

El radio es `10.22.83.1`. Si el nombre falla, prueba la dirección.

### ¿Responde?

**roboRIO, 2026**

```bash
ping roboRIO-2283-FRC.local
```

**Systemcore, 2027**

```bash
ping robot.local
```

En Mac y Linux se detiene con `Ctrl+C`.

### ¿Responde el radio?

```bash
ping 10.22.83.1
```

Si el radio responde y el robot no, revisa el cable de red entre los dos.

### ¿Qué dirección tiene mi laptop?

**Windows**

```powershell
ipconfig
```

**Mac y Linux**

```bash
ifconfig
```

Por el radio debe empezar con `10.22.83`. En Linux, si `ifconfig` no existe, usa `ip a`.

### ¿Está corriendo el código?

**Windows**

```powershell
Test-NetConnection 10.22.83.2 -Port 5810
```

**Mac y Linux**

```bash
nc -zv 10.22.83.2 5810
```

Si falla pero el ping responde, hay conexión y lo más probable es que el código no arrancó.

> ¿Nada funciona? Sigue la lista de fallas de [Systemcore](../systemcore/index.md#no-conecta-sigue-esta-lista) o la [guía oficial de roboRIO](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/roborio-network-troubleshooting.html). Antes de cambiar algo, prueba con USB: si por USB sí conecta, el problema está en el radio.

<!-- menu: Adentro -->
<!-- vista: comandos -->

## Entra al controlador

Primero lo fácil: lee los errores del código. Con Systemcore, abre `http://robot.local` en el navegador y entra a **System**, **Robot Program Log**. Con roboRIO, usa **WPILib: Start RioLog** en VS Code.

### Abre una sesión (SSH)

**roboRIO, 2026**

```bash
ssh lvuser@roboRIO-2283-FRC.local
```

**Systemcore, 2027**

```bash
ssh systemcore@robot.local
```

Te deja escribir comandos adentro del controlador. El [roboRIO](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-ssh.html) viene sin contraseña: presiona `Enter`. La de fábrica de Systemcore está en su [guía oficial](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-ssh.html). No las cambies: ya no podrías subir código. Para salir, escribe `exit`.

### ¿Queda espacio?

**roboRIO, 2026**

```bash
ssh lvuser@roboRIO-2283-FRC.local "df -h /"
```

**Systemcore, 2027**

```bash
ssh systemcore@robot.local "df -h /"
```

### Copia los logs de la memoria USB

**roboRIO, 2026**

```bash
scp -r lvuser@roboRIO-2283-FRC.local:/u/logs .
```

**Systemcore, 2027**

```bash
scp -r systemcore@robot.local:/u/logs .
```

Quedan en la carpeta donde estás. No borra nada del robot.

### “Remote host identification has changed”

**roboRIO, 2026**

```bash
ssh-keygen -R roborio-2283-frc.local
```

**Systemcore, 2027**

```bash
ssh-keygen -R robot.local
```

Es normal si reinstalaron el sistema o si hay otro Systemcore encendido. Si no es ninguno de esos casos, no corras el comando y avisa a un mentor.

<!-- menu: Logs -->

## Mira qué pasó en AdvantageScope

| Quiero | Windows y Linux | Mac |
|---|---|---|
| Conectarme al robot | `Ctrl+K` | `Cmd+K` |
| Conectarme al simulador | `Ctrl+Shift+K` | `Cmd+Shift+K` |
| Descargar logs del robot | `Ctrl+D` | `Cmd+D` |
| Abrir un log | `Ctrl+O` | `Cmd+O` |
| Ir a donde estuvo habilitado | `Ctrl+\` | `Cmd+\` |
| Exportar a CSV | `Ctrl+E` | `Cmd+E` |

En 2026 pon primero la dirección `10.22.83.2` en las preferencias de AdvantageScope. En 2027 ya usa `robot.local`.

> **Sin memoria USB no hay log.** Los proyectos con AdvantageKit solo graban en una memoria con formato FAT32 puesta en el robot. Revísala antes de cada partido.

### Repite un partido con el código de hoy

1. **Abre el log.** Cópialo a tu laptop y ábrelo en AdvantageScope.
2. **Cambia el modo.** En 2027 Preseason, abre `src/main/java/frc/robot/Constants.java` y en la línea de `simMode` cambia `Mode.SIM` por `Mode.REPLAY`.
3. **Corre la repetición.** Usa el comando de abajo. Se repite cada vez que guardas.
4. **Compara.** `RealOutputs` es lo que pasó y `ReplayOutputs` lo que haría tu código.
5. **Regresa el modo.** Vuelve a poner `Mode.SIM` y no lo incluyas en tu commit.

**Windows**

```powershell
.\gradlew replayWatch
```

**Mac y Linux**

```bash
chmod +x gradlew
sh gradlew replayWatch
```

Solo usa la laptop. En el `main` de 2027 Preseason, los mecanismos todavía no están listos para repetirse, solo el swerve.

<!-- menu: Librerías -->
<!-- vista: comandos -->

## Librerías y herramientas

En VS Code: `Ctrl+Shift+P`, **WPILib: Manage Vendor Libraries**, **Install new libraries (online)** y pega la dirección de tu año.

### Phoenix 6, de CTRE

**roboRIO, 2026**

```text
https://maven.ctr-electronics.com/release/com/ctre/phoenix6/latest/Phoenix6-frc2026-latest.json
```

**Systemcore, 2027**

```text
https://maven.ctr-electronics.com/release/com/ctre/phoenix6/latest/Phoenix6-frc2027.1-1-latest.json
```

Actualiza el firmware con Phoenix Tuner X en 2026 y con Phoenix Tuner X **Preview** en 2027.

### REVLib

**roboRIO, 2026**

```text
https://software-metadata.revrobotics.com/REVLib-2026.json
```

**Systemcore, 2027**

```text
https://software-metadata.revrobotics.com/REVLib-2027.json
```

Usa REV Hardware Client **2** en los dos años. El 1 ya no tiene soporte.

### AdvantageKit

**roboRIO, 2026**

```text
https://github.com/Mechanical-Advantage/AdvantageKit/releases/download/v26.0.2/AdvantageKit.json
```

**Systemcore, 2027**

```text
https://github.com/Mechanical-Advantage/AdvantageKit/releases/download/v27.0.0-beta-1/AdvantageKit.json
```

<!-- vista: peligro -->

> **Mueve el robot.** La pestaña **Run** de REV Hardware Client y el control de motores de Tuner X hacen girar el motor. Pon el robot sobre bloques y aleja las manos.

- **PhotonLib:** su dirección es la misma los dos años y al 30 de diciembre de 2026 entrega la de 2027. No la actualices en un proyecto de 2026.
- **PathPlanner:** al 30 de diciembre de 2026 no tiene versión para WPILib 2027.1.

<!-- menu: Mapas -->
<!-- vista: comandos -->

## Actualiza los mapas

### El mapa de esta wiki

**Windows**

```powershell
py tools/wiki_map.py
```

**Mac y Linux**

```bash
python3 tools/wiki_map.py
```

Córrelo en el repositorio de la wiki después de agregar una página o una sección. También avisa si falta la versión en otro idioma.

### El mapa del repositorio 2027

**Windows**

```powershell
py tools/repo_map.py
```

**Mac y Linux**

```bash
python3 tools/repo_map.py
```

Córrelo en la carpeta principal de ese repositorio. Lista carpetas, IDs de CAN y versiones, y avisa si un ID se repite. Viene en el [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), que sigue en borrador.

### Ve la wiki en tu laptop

**Windows**

```powershell
py -m pip install -r requirements.txt
py -m mkdocs serve
```

**Mac y Linux**

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
```

Córrelos en la carpeta de la wiki. Luego abre `http://127.0.0.1:8000`.

<!-- menu: 2026 o 2027 -->

## Lo que cambia entre 2026 y 2027

| Qué | roboRIO, 2026 | Systemcore, 2027 |
|---|---|---|
| Simular | `simulateJava` | `run` |
| Buscar al robot | `discoverRoborio` | `discoverSystemcore` |
| Nombre en la red | `roboRIO-2283-FRC.local` | `robot.local` |
| Usuario de SSH | `lvuser` | `systemcore` |
| Driver Station | La de NI | FIRST Driver Station |
| Habilitar | `[` `]` `\` juntas | Igual |
| Deshabilitar | `Enter` | `Enter` |
| Paro de emergencia | Barra espaciadora | Barra espaciadora, solo si está habilitado |
| Quitar el paro | Reiniciar el roboRIO | `Esc` + `I` durante 1 segundo |
| Logs de AdvantageKit | `.wpilog` | `.wpilogxz` |

<!-- vista: peligro -->

> **En un partido oficial estas teclas no funcionan.** Para detener el robot, presiona el botón rojo E-Stop de tu estación.

<!-- menu: Fallas -->

## Si el comando falla

| Qué ves | Qué hacer |
|---|---|
| `Permission denied` con `./gradlew` | Usa `sh gradlew`. |
| `gradlew` no se reconoce | En Windows escribe `.\gradlew`. Si sigue, estás en otra carpeta. |
| `The simulateJava task has been removed` | El proyecto es de Systemcore. Usa `run`. |
| `Missing Target!` o, en 2027, `Target discovery failed` | No encuentra al robot. Revisa la conexión y el número de equipo. En 2027, también que la imagen de Systemcore sea la de tu WPILib. |
| `Dependency Error!` | Faltan librerías. Conéctate a internet, no al robot, y compila. |
| Error de versión de Java | Usa la terminal de WPILib VS Code del mismo año que el proyecto. |
| `cannot create project inside OneDrive` | Mueve el proyecto fuera de OneDrive. |
| Git abre un editor negro | Presiona `Esc`, escribe `:wq` y presiona `Enter`. |

<!-- menu: Nunca -->

## Mejor no los uses

<!-- vista: no -->

- `git push --force`: borra de GitHub commits de los demás. Si te rechazó el push, usa `git pull --no-rebase --no-edit`.
- `git reset --hard`: borra lo que no tiene commit y no pregunta. Usa `git stash`.
- `git clean -fd`: borra los archivos nuevos que Git no conoce.
- `&&` en Windows PowerShell: no funciona. Escribe un comando por línea.

<!-- menu: Probado -->

## Qué probamos y de dónde sale

Al 30 de diciembre de 2026:

- **Probado:** todos los comandos de Git, en Linux, con repositorios de práctica.
- **Sin probar:** Windows, Mac, compilar, simular y todo lo que necesita un robot, como subir código. Sale de la documentación oficial y del código fuente de WPILib.

¿Uno no funcionó? [Corrige esta página](../contribuir.md).

- [Git](https://git-scm.com/docs): la referencia oficial de cada comando.
- [Pull requests en GitHub](https://docs.github.com/en/pull-requests): cómo abrirlos, revisarlos y deshacerlos.
- [Gradle en WPILib 2026](https://docs.wpilib.org/en/2026/docs/software/advanced-gradlerio/gradlew-tasks.html) y [en 2027](https://docs.wpilib.org/en/latest/docs/software/advanced-gradlerio/gradlew-tasks.html): la lista de comandos.
- [Red con roboRIO](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/roborio-network-troubleshooting.html) y [con Systemcore](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): fallas paso a paso.
- [Teclas de la FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/blob/main/docs/KeyboardShortcuts.md): la lista de 2027.
- [Replay Watch](https://docs.advantagekit.org/workflows/replay-watch): repetir un log con AdvantageKit.
- [Teclas de AdvantageScope](https://docs.advantagescope.org/overview/navigation/keyboard): todos los atajos.
- [Librerías para Systemcore](https://github.com/wpilibsuite/SystemcoreTesting): qué versión funciona con WPILib 2027. Puede ir atrasada: al 30 de diciembre de 2026 no incluye la beta de PhotonLib.
