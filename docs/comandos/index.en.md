# Useful commands

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/comandos/)

Commands to copy and paste in the shop. Paste them in the WPILib VS Code terminal: **Terminal** menu, **New Terminal**. Java is already set up there.

![Terminal menu, New Terminal, and the command below. In yellow, what you change: my-change for your branch and PATH/FILE.java for your own. In red, read the notice first](img/cmdterminal-en.png)

<!-- vista: peligro -->

> **Red means careful.** The command moves the robot or deletes work. Read the whole notice before you paste it.

Change `my-change` to your branch name, and anything in CAPITALS to your own.

<!-- menu: Everyday Git -->
<!-- vista: comandos -->

## Your change, start to finish

![From main to your branch, to a commit, to GitHub, and back to main with a pull request](img/flujogit-en.png)

You always go around the same loop. Branch names, commits and pull requests are in English.

![Four strips: bring the newest main and start your branch there; status lists files and diff lists lines; commit saves on your laptop and not on GitHub; push sends the branch and you open a Draft pull request](img/cmddia-en.png)

### Start from the newest code

```bash
git switch main
git pull --ff-only
git switch -c my-change
```

Updates `main` and creates your branch there.

### See what you changed

```bash
git status
git diff
```

New files only show up in `status`. To leave a long view, press `q`.

### Save

```bash
git add .
git commit -m "Lower shooter speed to 3000 rpm"
```

Saves everything you changed in this folder. It only stays on your laptop.

### Send it to GitHub

```bash
git push -u origin my-change
```

After the first time, `git push` is enough. Then open the link Git prints and create the pull request as a **draft**.

<!-- menu: Git to the rescue -->
<!-- vista: comandos -->

## Git: when something goes wrong

Blue is your branch, green is `main`, gray is someone else’s and the yellow ring is what’s new.

![Thirteen strips with the branches before and after each command: join main, cancel, fix a conflict, rejected push, put work in the stash and take it out, move commits from main to your branch, undo a commit, revert it, rescue it, try a pull request, mark a version and throw changes away](img/cmdgit-en.png)

### Bring what’s new on main into your branch

```bash
git fetch origin
git merge --no-edit origin/main
```

Commit your own work first.

### There’s a conflict and you want to cancel

```bash
git merge --abort
```

You go back to how things were before the merge.

### There’s a conflict and you’ll fix it

**Before you paste:** open the marked files and keep only the right lines. Yours is above `=======` and `main` is below. Build before you push.

```bash
git add .
git commit --no-edit
```

### Your push was rejected

```bash
git pull --no-rebase --no-edit
git push
```

Someone pushed to the same branch. This joins both changes. Never fix it with `--force`.

### Put half-done work aside and switch branch

```bash
git stash push -u -m "half-done intake"
git switch main
```

### Go back to your half-done work

```bash
git switch my-change
git stash pop
```

If there’s a conflict, here your half-done work is **below** `=======`. Fix the files and run `git add .`. Git keeps the copy, so nothing is lost.

### You committed on main by mistake

```bash
git switch -c my-change
git fetch origin
git branch -f main origin/main
```

Moves your commits to a new branch and leaves `main` as it is on GitHub. Only if you haven’t pushed it yet.

### Undo the last commit

```bash
git reset --soft HEAD~1
```

Your changes stay. Only if you haven’t pushed it yet.

### Undo a commit you already pushed

```bash
git log --oneline -5
git revert --no-edit COMMIT-ID
git push
```

Run `git log` first and copy the ID on the left. It adds a commit that does the opposite, without erasing history. To undo a whole pull request, use the **Revert** button on its GitHub page.

### You lost a commit or a branch

```bash
git reflog
git branch rescue COMMIT-ID
```

`reflog` lists where you’ve been. Copy the ID from before the mistake. It only rescues work that was committed, on that same laptop.

### Try someone’s pull request

```bash
git fetch origin pull/2/head:pr-2
git switch pr-2
```

Change both `2`s to the pull request’s number. If it gets new commits: `git pull --ff-only origin pull/2/head`.

### Mark the competition version

```bash
git tag -a leon-day-1 -m "Code used at Leon, day 1"
git push origin leon-day-1
```

That way you can always go back to the exact code on the robot. Commit first.

### Throw away the changes in one file

<!-- vista: peligro -->

> **Deletes work.** Anything that wasn’t committed is gone for good. If you’re not sure, use `git stash`.

```bash
git restore PATH/FILE.java
```

<!-- menu: Build -->
<!-- vista: comandos -->

## Build and simulate

Run these in the folder that has the `gradlew` file. The [repository map](../mapas/index.md) says which one it is in each project. None of this touches the robot.

> **2027 Preseason uses a roboRIO.** Its name says 2027, but it’s a WPILib 2026 project: follow what says **roboRIO, 2026**.

![Seven strips: a build ends in BUILD SUCCESSFUL or BUILD FAILED; simulating 2026 and 2027 moves a robot on the screen and not the real one; stacktrace shows the full error; clean deletes the build folder and not src; try it without Wi-Fi; and tick Sim GUI](img/cmdcompila-en.png)

### Build

**Windows**

```powershell
.\gradlew build
```

**Mac and Linux**

```bash
sh gradlew build
```

In VS Code: `Ctrl+Shift+P`, **WPILib: Build Robot Code**.

### Simulate a roboRIO project, 2026

**Windows**

```powershell
.\gradlew simulateJava
```

**Mac and Linux**

```bash
sh gradlew simulateJava
```

### Simulate a Systemcore project, 2027

**Windows**

```powershell
.\gradlew run
```

**Mac and Linux**

```bash
sh gradlew run
```

`simulateJava` no longer exists in 2027.

### See the full error

**Windows**

```powershell
.\gradlew build --stacktrace
```

**Mac and Linux**

```bash
sh gradlew build --stacktrace
```

### Start clean

**Windows**

```powershell
.\gradlew clean
```

**Mac and Linux**

```bash
sh gradlew clean
```

Deletes the `build` folder and nothing else. Build again afterwards.

### Check that it builds without internet

**Windows**

```powershell
.\gradlew build --offline
```

**Mac and Linux**

```bash
sh gradlew build --offline
```

Before an event, build with internet, turn Wi-Fi off and run this. It must say BUILD SUCCESSFUL.

### The simulator didn’t open?

In AdvantageKit projects the window is off by default. Use `Ctrl+Shift+P`, **WPILib: Simulate Robot Code** and check **Sim GUI**.

<!-- menu: To the robot -->
<!-- vista: comandos -->

## Deploy code to the robot

<!-- vista: peligro -->

> **Replaces the robot’s code and restarts it.** Do it with a mentor or programming lead present. Disable, move everyone away and put the robot on blocks the first time. Don’t cut power while it deploys.

![Before you deploy: a mentor with you, the robot Disabled, everyone away, the robot on blocks and the battery connected until it finishes](img/cmddeploy-en.png)

![Six strips: deploy sends the code and the robot restarts; the same without Wi-Fi; change 6328 to 2283; find the roboRIO; find the Systemcore; and event branches, which make an automatic commit that does not go to GitHub](img/cmdsube-en.png)

### Deploy

**Windows**

```powershell
.\gradlew deploy
```

**Mac and Linux**

```bash
sh gradlew deploy
```

In VS Code: `Shift+F5`.

### Deploy without internet

**Windows**

```powershell
.\gradlew deploy --offline
```

**Mac and Linux**

```bash
sh gradlew deploy --offline
```

VS Code already does it this way.

### Deploy when the project has another team number

**Windows**

```powershell
.\gradlew deploy -PteamNumber=2283
```

**Mac and Linux**

```bash
sh gradlew deploy -PteamNumber=2283
```

The roboRIO project in 2027 Preseason still says 6328, the template’s number.

### Can it find the roboRIO?

**Windows**

```powershell
.\gradlew discoverRoborio
```

**Mac and Linux**

```bash
sh gradlew discoverRoborio
```

It only looks. It changes nothing.

### Can it find the Systemcore?

**Windows**

```powershell
.\gradlew discoverSystemcore
```

**Mac and Linux**

```bash
sh gradlew discoverSystemcore
```

It only looks. It changes nothing.

### Branches that start with `event`

In the AdvantageKit projects, deploying from one of them first commits everything you changed, automatically. It’s useful at a competition, to know what was on the robot. It doesn’t send it to GitHub: afterwards run `git push -u origin BRANCH-NAME`.

<!-- menu: Connect -->
<!-- vista: comandos -->

## Can the laptop see the robot?

![roboRIO 2026: roboRIO-2283-FRC.local, through the radio 10.22.83.2 and by USB 172.22.11.2. Systemcore 2027: robot.local, through the radio 10.22.83.2, by USB 172.26.0.1 on Windows and 172.27.0.1 on Mac or Linux, and on its own Wi-Fi 172.30.0.1. The radio is 10.22.83.1](img/cmdconecta-en.png)

<!-- vista: detalle -->

| Connection | roboRIO, 2026 | Systemcore, 2027 |
|---|---|---|
| By name | `roboRIO-2283-FRC.local` | `robot.local` |
| Radio | `10.22.83.2` | `10.22.83.2` |
| USB on Windows | `172.22.11.2` | `172.26.0.1` |
| USB on Mac or Linux | `172.22.11.2` | `172.27.0.1` |
| Its own Wi-Fi | None | `172.30.0.1` |

The radio is `10.22.83.1`. If the name fails, try the address. Then check in this order:

![1. Does the radio answer? If not, try USB: if it connects, the problem is the radio. 2. Does the robot answer? If not, check the network cable between them. 3. Is the code running? If not, most likely it did not start. If everything answers, all good](img/cmdflujo-en.png)

> Nothing works? Follow the [Systemcore](../systemcore/index.md#cant-connect-work-down-this-list) troubleshooting list or the [official roboRIO guide](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/roborio-network-troubleshooting.html). Before you change anything, try USB: if USB connects, the problem is on the radio side.

![Four strips: ping goes to the robot and comes back; if the radio answers and the robot does not, the cable; through the radio your address starts with 10.22.83; and port 5810 open means the code is running](img/cmdve-en.png)

### Does it answer?

**roboRIO, 2026**

```bash
ping roboRIO-2283-FRC.local
```

**Systemcore, 2027**

```bash
ping robot.local
```

On Mac and Linux, stop it with `Ctrl+C`.

### Does the radio answer?

```bash
ping 10.22.83.1
```

If the radio answers and the robot doesn’t, check the network cable between them.

### What’s my laptop’s address?

**Windows**

```powershell
ipconfig
```

**Mac and Linux**

```bash
ifconfig
```

Through the radio it should start with `10.22.83`. On Linux, if `ifconfig` is missing, use `ip a`.

### Is the code running?

**Windows**

```powershell
Test-NetConnection 10.22.83.2 -Port 5810
```

**Mac and Linux**

```bash
nc -zv 10.22.83.2 5810
```

If it fails but the ping answers, there’s a connection and most likely the code didn’t start.

<!-- menu: Inside -->
<!-- vista: comandos -->

## Get into the controller

Easy things first: read the code errors. With Systemcore, open `http://robot.local` in your browser and go to **System**, **Robot Program Log**. With roboRIO, use **WPILib: Start RioLog** in VS Code.

![In 2027, the browser at http://robot.local, System, Robot Program Log. In 2026, Ctrl+Shift+P in VS Code and WPILib: Start RioLog](img/cmdlog-en.png)

![Four strips: ssh goes in and exit comes out, without changing the password; how much space is used and free; the logs from the robot’s USB drive to your folder; and the changed key notice, which is normal with another Systemcore and otherwise you tell a mentor](img/cmdentra-en.png)

### Open a session (SSH)

**roboRIO, 2026**

```bash
ssh lvuser@roboRIO-2283-FRC.local
```

**Systemcore, 2027**

```bash
ssh systemcore@robot.local
```

It lets you type commands inside the controller. The [roboRIO](https://docs.wpilib.org/en/2026/docs/software/roborio-info/roborio-ssh.html) comes with no password: press `Enter`. Systemcore’s factory one is in its [official guide](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-ssh.html). Don’t change them: you wouldn’t be able to deploy anymore. To leave, type `exit`.

### Is there space left?

**roboRIO, 2026**

```bash
ssh lvuser@roboRIO-2283-FRC.local "df -h /"
```

**Systemcore, 2027**

```bash
ssh systemcore@robot.local "df -h /"
```

### Copy the logs from the USB drive

**roboRIO, 2026**

```bash
scp -r lvuser@roboRIO-2283-FRC.local:/u/logs .
```

**Systemcore, 2027**

```bash
scp -r systemcore@robot.local:/u/logs .
```

They land in the folder you’re in. Nothing is deleted from the robot.

### “Remote host identification has changed”

**roboRIO, 2026**

```bash
ssh-keygen -R roborio-2283-frc.local
```

**Systemcore, 2027**

```bash
ssh-keygen -R robot.local
```

It’s normal if the system was reinstalled or another Systemcore is on. If it’s neither, don’t run the command and tell a mentor.

<!-- menu: Logs -->

## See what happened in AdvantageScope

![AdvantageScope keys: Ctrl plus K connects to the robot, Ctrl plus Shift plus K to the simulator, Ctrl plus D downloads logs, Ctrl plus O opens a log, Ctrl plus backslash goes to where it was enabled and Ctrl plus E exports to CSV. On a Mac it is Cmd instead of Ctrl](img/cmdteclas-en.png)

<!-- vista: detalle -->

| I want to | Windows and Linux | Mac |
|---|---|---|
| Connect to the robot | `Ctrl+K` | `Cmd+K` |
| Connect to the simulator | `Ctrl+Shift+K` | `Cmd+Shift+K` |
| Download logs from the robot | `Ctrl+D` | `Cmd+D` |
| Open a log | `Ctrl+O` | `Cmd+O` |
| Jump to where it was enabled | `Ctrl+\` | `Cmd+\` |
| Export to CSV | `Ctrl+E` | `Cmd+E` |

In 2026, set the address to `10.22.83.2` in AdvantageScope’s preferences first. In 2027 it already uses `robot.local`.

![With a FAT32 USB drive in the robot there is a log. Without it there is no log](img/cmdusb-en.png)

> **No USB drive, no log.** AdvantageKit projects only record to a FAT32 drive plugged into the robot. Check it before every match.

### Replay a match with today’s code

![1. The log from the USB drive to AdvantageScope. 2. Mode.SIM changes to Mode.REPLAY. 3. replayWatch runs again each time you save. 4. RealOutputs against ReplayOutputs. 5. Back to Mode.SIM, and not in your commit](img/cmdreplay-en.png)

1. **Open the log.** Copy it to your laptop and open it in AdvantageScope.
2. **Change the mode.** In 2027 Preseason, open `src/main/java/frc/robot/Constants.java` and, on the `simMode` line, change `Mode.SIM` to `Mode.REPLAY`.
3. **Run the replay.** Use the command below. It repeats every time you save.
4. **Compare.** `RealOutputs` is what happened and `ReplayOutputs` is what your code would do.
5. **Change the mode back.** Set `Mode.SIM` again and leave it out of your commit.

**Windows**

```powershell
.\gradlew replayWatch
```

**Mac and Linux**

```bash
chmod +x gradlew
sh gradlew replayWatch
```

It only uses the laptop. On 2027 Preseason’s `main`, the mechanisms aren’t ready to be replayed yet, only the swerve.

<!-- menu: Libraries -->
<!-- vista: comandos -->

## Libraries and tools

In VS Code: `Ctrl+Shift+P`, **WPILib: Manage Vendor Libraries**, **Install new libraries (online)**, and paste the address for your year.

![1. Ctrl+Shift+P. 2. WPILib: Manage Vendor Libraries. 3. Install new libraries (online). 4. The address for your year: the 2026 one in a 2026 project and the 2027 one in a 2027 project](img/cmdmenulib-en.png)

<!-- vista: peligro -->

> **Moves the robot.** The **Run** tab in REV Hardware Client and motor control in Tuner X spin the motor. Put the robot on blocks and keep hands away.

![Run in REV Hardware Client and the control in Tuner X spin the motor: robot on blocks and hands away](img/cmdmotor-en.png)

![What to use each year: Phoenix with Tuner X in 2026 and Tuner X Preview in 2027; REVLib with Hardware Client 2 and not 1; AdvantageKit v26.0.2 and v27.0.0-beta-1; PhotonLib is not updated in 2026; PathPlanner has no version for 2027 yet](img/cmdlib-en.png)

### Phoenix 6, from CTRE

**roboRIO, 2026**

```text
https://maven.ctr-electronics.com/release/com/ctre/phoenix6/latest/Phoenix6-frc2026-latest.json
```

**Systemcore, 2027**

```text
https://maven.ctr-electronics.com/release/com/ctre/phoenix6/latest/Phoenix6-frc2027.1-1-latest.json
```

Update firmware with Phoenix Tuner X in 2026 and Phoenix Tuner X **Preview** in 2027.

### REVLib

**roboRIO, 2026**

```text
https://software-metadata.revrobotics.com/REVLib-2026.json
```

**Systemcore, 2027**

```text
https://software-metadata.revrobotics.com/REVLib-2027.json
```

Use REV Hardware Client **2** in both years. Version 1 is no longer supported.

### AdvantageKit

**roboRIO, 2026**

```text
https://github.com/Mechanical-Advantage/AdvantageKit/releases/download/v26.0.2/AdvantageKit.json
```

**Systemcore, 2027**

```text
https://github.com/Mechanical-Advantage/AdvantageKit/releases/download/v27.0.0-beta-1/AdvantageKit.json
```

### PhotonLib

Its address is the same both years and, as of December 30, 2026, it serves the 2027 one. Don’t update it in a 2026 project.

### PathPlanner

As of December 30, 2026 it has no version for WPILib 2027.1.

<!-- menu: Maps -->
<!-- vista: comandos -->

## Update the maps

![Three strips: wiki_map makes the wiki’s map and warns you if a language is missing; repo_map makes the 2027 repository’s and warns you if an ID is repeated; mkdocs serve opens the wiki at 127.0.0.1:8000](img/cmdmapas-en.png)

### This wiki’s map

**Windows**

```powershell
py tools/wiki_map.py
```

**Mac and Linux**

```bash
python3 tools/wiki_map.py
```

Run it in the wiki repository after adding a page or a section. It also warns you if the other language is missing.

### The 2027 repository’s map

**Windows**

```powershell
py tools/repo_map.py
```

**Mac and Linux**

```bash
python3 tools/repo_map.py
```

Run it in that repository’s main folder. It lists folders, CAN IDs and versions, and warns you if an ID is repeated. It comes with [PR 2](https://github.com/Panteras2283/2283_2027_Preseason_AdvantageKit/pull/2), which is still a draft.

### See the wiki on your laptop

**Windows**

```powershell
py -m pip install -r requirements.txt
py -m mkdocs serve
```

**Mac and Linux**

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
```

Run them in the wiki’s folder. Then open `http://127.0.0.1:8000`.

<!-- menu: 2026 or 2027 -->

## What changes between 2026 and 2027

![roboRIO 2026 against Systemcore 2027, line by line: simulate, find the robot, name on the network, SSH user, Driver Station, enable, disable, emergency stop, clear the stop and logs](img/cmdanios-en.png)

<!-- vista: detalle -->

| What | roboRIO, 2026 | Systemcore, 2027 |
|---|---|---|
| Simulate | `simulateJava` | `run` |
| Find the robot | `discoverRoborio` | `discoverSystemcore` |
| Name on the network | `roboRIO-2283-FRC.local` | `robot.local` |
| SSH user | `lvuser` | `systemcore` |
| Driver Station | NI’s | FIRST Driver Station |
| Enable | `[` `]` `\` together | Same |
| Disable | `Enter` | `Enter` |
| Emergency stop | Space bar | Space bar, only while enabled |
| Clear the stop | Reboot the roboRIO | `Esc` + `I` for 1 second |
| AdvantageKit logs | `.wpilog` | `.wpilogxz` |

<!-- vista: peligro -->

> **In an official match these keys do nothing.** To stop the robot, press the red E-Stop button at your driver station.

![In an official match the enable keys, Enter and Space do not work. Press the red E-Stop button at your station](img/cmdestop-en.png)

<!-- menu: Problems -->

## If the command fails

![Eight problems: what the terminal shows on top of each drawing and what to do below](img/cmdfallas-en.png)

- **`Permission denied` with `./gradlew`.** Use `sh gradlew`.
- **`gradlew` is not recognized.** On Windows type `.\gradlew`. If it still fails, you’re in another folder.
- **`The simulateJava task has been removed`.** It’s a Systemcore project. Use `run`.
- **`Missing Target!` or, in 2027, `Target discovery failed`.** It can’t find the robot. Check the connection and the team number. In 2027, also that the Systemcore image matches your WPILib.
- **`Dependency Error!`** Libraries are missing. Connect to the internet, not the robot, and build.
- **Java version error.** Use the terminal in the WPILib VS Code from the same year as the project.
- **`cannot create project inside OneDrive`.** Move the project out of OneDrive.
- **Git opens a black editor.** Press `Esc`, type `:wq` and press `Enter`.

<!-- menu: Never -->

## Better not to use these

![What not to use: push --force deletes other people’s commits; reset --hard throws away half-done work; clean -fd throws away new files; and two commands on one line with &&](img/cmdnunca-en.png)

<!-- vista: no -->

- `git push --force`: deletes other people’s commits from GitHub. If your push was rejected, use `git pull --no-rebase --no-edit`.
- `git reset --hard`: deletes anything not committed, without asking. Use `git stash`.
- `git clean -fd`: deletes new files Git doesn’t know about.
- `&&` in Windows PowerShell: it doesn’t work. Type one command per line.

<!-- menu: Tested -->

## What we tested and where it comes from

As of December 30, 2026:

![Tested: the Git commands on Linux with practice repositories. Not tested: Windows, Mac and the robot](img/cmdprobado-en.png)

- **Tested:** every Git command, on Linux, with practice repositories.
- **Not tested:** Windows, Mac, building, simulating and anything that needs a robot, such as deploying. It comes from the official documentation and WPILib’s source code.

One didn’t work? [Correct this page](../contribuir.md).

- [Git](https://git-scm.com/docs): the official reference for each command.
- [Pull requests on GitHub](https://docs.github.com/en/pull-requests): how to open, review and undo them.
- [Gradle in WPILib 2026](https://docs.wpilib.org/en/2026/docs/software/advanced-gradlerio/gradlew-tasks.html) and [in 2027](https://docs.wpilib.org/en/latest/docs/software/advanced-gradlerio/gradlew-tasks.html): the list of commands.
- [Networking with roboRIO](https://docs.wpilib.org/en/2026/docs/networking/networking-introduction/roborio-network-troubleshooting.html) and [with Systemcore](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): troubleshooting step by step.
- [FIRST Driver Station keys](https://github.com/wpilibsuite/FirstDriverStation-Public/blob/main/docs/KeyboardShortcuts.md): the 2027 list.
- [Replay Watch](https://docs.advantagekit.org/workflows/replay-watch): replay a log with AdvantageKit.
- [AdvantageScope keys](https://docs.advantagescope.org/overview/navigation/keyboard): every shortcut.
- [Libraries for Systemcore](https://github.com/wpilibsuite/SystemcoreTesting): which version works with WPILib 2027. It can lag: as of December 30, 2026 it doesn’t list PhotonLib’s beta.
