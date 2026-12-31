# Your first day in programming

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/primer-dia/)

Today you will drive Hurakán on your laptop, change its code and send your change to the team. You don’t need a robot or any Java.

<!-- menu: Before -->

## Before you start

![Download WPILib, 2.4 GB, at home and bring it to the shop. WPILib 2026 is for Hurakán and 2027 for the other robot, both on the same laptop. You can crash in the simulator and nothing happens to the real robot](img/pdantes-en.png)

### 2.4 GB | Download it at home

The WPILib installer is large. Have it ready before you get to the shop.

### 2026 | Today’s WPILib

Every year has its own version, and Hurakán uses 2026. You will install another one for the 2027 robot, and both can live on the same laptop.

### 0 | Robots you can break

Everything happens in a simulator and in your own copy of the code. Experiment freely.

<!-- menu: Install -->

## Install the tools

![Five steps: Sign up on github.com and get invited to Panteras2283; turn on Keep my email addresses private and copy the address; install Git without changing options; type your username and address in PowerShell; mount the .iso file and pick Everything and Install for this User](img/pdinstala-en.png)

1. **Create your GitHub account.** Sign up at [github.com](https://github.com/signup). Ask whoever runs the organization to invite you to [Panteras2283](https://github.com/Panteras2283).
2. **Hide your email.** On GitHub, open [Settings, Emails](https://github.com/settings/emails) and turn on **Keep my email addresses private**. It shows an address ending in `noreply.github.com`: copy it for step 4.
3. **Install Git.** Get it from [git-scm.com](https://git-scm.com/downloads) and keep the default options.
4. **Tell Git who you are.** Open PowerShell and run the two commands below with your username and the address from step 2.
5. **Install WPILib 2026.** Download [version 2026.2.1](https://github.com/wpilibsuite/allwpilib/releases/tag/v2026.2.1). On Windows, right-click the file, choose **Mount** and open WPILibInstaller. Pick **Everything** and **Install for this User**. When it asks about VS Code, choose **Download for this computer only**.

```powershell
git config --global user.name "your-username"
git config --global user.email "your-address@users.noreply.github.com"
```

![Not the regular VS Code. Always use 2026 WPILib VS Code](img/pdcual-en.png)

> The installer adds its own VS Code, named **2026 WPILib VS Code**. Always use that one for the robot, even if you already have another. The [official guide](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-2/wpilib-setup.html) covers Mac and Linux.

<!-- menu: The code -->

## How the robot thinks

All the code follows the same path: something happens on the controller and ends at a motor.

![From button to motor: controller, RobotContainer, subsystem and motors](img/camino-en.png)

A real example from Hurakán: the operator presses D-pad down, and the intake lowers and spins.

To get to know a robot, open its files in this order. Tap each one to see it on GitHub.

![Order for reading the code: 1 RobotContainer, 2 the subsystems folder, where Kicker is the shortest, 3 the commands folder and 4 Constants](img/pdorden-en.png)

<!-- vista: detalle -->

| File | What it tells you |
|---|---|
| [RobotContainer](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/RobotContainer.java) | What each button does and which parts the robot has. Always start here. |
| Folder [subsystems](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/main/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems) | One file per mechanism. The shortest and easiest to read is [Kicker](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Kicker.java). |
| Folder [commands](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/tree/main/SwerveWithPathPlanner/src/main/java/frc/robot/commands) | Actions that combine one or more mechanisms. |
| [Constants](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/main/SwerveWithPathPlanner/src/main/java/frc/robot/Constants.java) | Motor IDs, positions and other numbers. |

<!-- menu: Simulate -->

## Drive Hurakán on your laptop

![Eight steps: Fork and Create fork; Code and Git: Clone; open the SwerveWithPathPlanner folder; Change Desktop Support Enabled Setting with Yes; Simulate Robot Code with Sim GUI; drag Keyboard 0 to Joystick 0; NetworkTables, SmartDashboard, Field; Teleoperated and W A S D](img/pdsimula-en.png)

1. **Make your copy.** Open the [2026 repo](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna), click **Fork**, then **Create fork**. That copy is yours, so change whatever you like.
2. **Get it on your laptop.** In your copy, click **Code** and copy the address. In WPILib VS Code press `Ctrl+Shift+P`, choose **Git: Clone** and paste it.
3. **Open the right folder.** Use **File, Open Folder** and pick `SwerveWithPathPlanner`, inside the folder you downloaded. If it asks about a repository in the parent folder, accept.
4. **Turn on simulation.** Press `Ctrl+Shift+P`, choose **WPILib: Change Desktop Support Enabled Setting** and answer yes. It comes turned off in this project.
5. **Simulate.** Press `Ctrl+Shift+P`, choose **WPILib: Simulate Robot Code** and leave **Sim GUI** checked. The first time is slow because it downloads libraries.
6. **Connect the keyboard.** In the new window, drag **Keyboard 0** from System Joysticks to **Joystick[0]**. If you can’t see System Joysticks, turn it on in the **DS** menu.
7. **Open the field.** In the **NetworkTables** menu, choose **SmartDashboard**, then **Field**.
8. **Drive.** Click **Teleoperated** and move the robot with `W` `A` `S` `D`.

![With the keyboard the robot moves but doesn’t turn. With an Xbox controller, the left stick moves it and the right one turns it](img/pdgira-en.png)

> The keyboard moves the robot but doesn’t turn it, because the code uses the right stick for turning. With an Xbox controller plugged in over USB you can do both.

<!-- menu: Change it -->

## Make your first change

You are going to make a slow mode, like the one you’d use for someone’s first time driving. It is a single line.

![In RobotContainer.java, the MaxSpeed line goes from TunerConstants.kSpeedAt12Volts to 1.0, and top speed drops from 5.51 to 1.0 meters per second](img/pdlinea-en.png)

### Find this line in RobotContainer.java

```java
private double MaxSpeed = TunerConstants.kSpeedAt12Volts.in(MetersPerSecond);
```

### Change it to this

```java
private double MaxSpeed = 1.0;
```

That number is the top speed in meters per second. It used to be 5.51.

![Close the simulator window, press Ctrl+S and choose WPILib: Simulate Robot Code again](img/pdotra-en.png)

1. **Close the simulator.** If it stays open, it runs the old code.
2. **Save.** Press `Ctrl+S`.
3. **Simulate again.** With **WPILib: Simulate Robot Code**, like before.

![In two seconds the robot moves 10.5 meters with the original code and 1.8 with the change](img/carrera-en.png)

What we measured in the simulator holding `W` for two seconds, including the distance it takes to stop.

<!-- menu: Send it -->

## Send your change to the team

![Your copy, your branch and the pull request to the team repo](img/envio-en.png)

Nothing reaches the team’s code until someone reviews and accepts it.

![Six steps: main at the bottom left and Create new branch; Source Control and the plus sign only on RobotContainer.java; message and Commit; Publish Branch; Compare and pull request and Create draft pull request; someone reviews it and closes it without merging](img/pdenvia-en.png)

1. **Create a branch.** Click `main` at the bottom left, choose **Create new branch** and name it `practice-your-username`.
2. **Choose what to save.** Open **Source Control**, the branch icon on the left. Check the red and green lines, then click **+** only on `RobotContainer.java`. Leave `build.gradle` alone: it changed when you turned on simulation.
3. **Save it with a message.** Write what you did and why, such as “Slow mode for practice”, and click **Commit**.
4. **Upload it.** Click **Publish Branch** and sign in to GitHub in the browser if it asks.
5. **Open a pull request.** In your copy on GitHub, click **Compare & pull request**. Open the menu next to the green button and choose **Create draft pull request**.
6. **Ask for a review.** Send the link to someone in programming. Since this is practice, they will comment and close it without merging.

<!-- menu: Problems -->

## If something doesn’t work

![Five problems: what you see at the top of each drawing and what to do at the bottom](img/pdfallas-en.png)

- **The WPILib commands are missing.** You opened the outer folder or regular VS Code. Use 2026 WPILib VS Code and open `SwerveWithPathPlanner`.
- **The robot doesn’t move.** Check that it says Teleoperated and that Keyboard 0 is on Joystick[0], then click the simulator window before pressing keys.
- **Joystick axis 0 on port 1 not available.** This is normal. The code expects a second controller for the operator.
- **BUILD FAILED.** Find the first line that says `error:`. It gives the file and line number. It is usually a missing `;` or parenthesis.
- **Git asks for a name and email.** You skipped [step 4 of the install](#install-the-tools).

<!-- menu: Rules -->

## When it’s a real robot

![Right: a mentor with you when you deploy, the robot on blocks with its wheels in the air, and calling it out with someone ready on Disable](img/pdsi-en.png)

<!-- vista: si -->

- Only deploy to the robot with a mentor or programming lead there.
- Put the robot up on blocks, wheels in the air, the first time you try something.
- Call it out before enabling, and have someone ready to disable.

![Wrong: passwords or emails in the code, changes straight to main, and deploying something you haven’t tried](img/pdno-en.png)

<!-- vista: no -->

- Don’t write passwords or personal information in the code.
- Don’t change `main` directly. Always use a branch and a pull request.
- Don’t send anything you haven’t tried in the simulator.

<!-- menu: Next -->

## What’s next

- [Useful commands](../comandos/index.md): Git and WPILib from the terminal, to copy and paste.
- [Maps](../mapas/index.md): which repository to open and where everything is.
- [Competition robot code](../codigo/index.md): robots from other years, with links to each mechanism.
- [Tune a mechanism](../ajuste/index.md): what kP, kV and the rest are, and how to find them.
- [Set up Systemcore](../systemcore/index.md): the new 2027 controller and its version of WPILib.
- [Command-based programming](https://docs.wpilib.org/en/2026/docs/software/commandbased/what-is-command-based.html): the official explanation of subsystems and commands.
- [Simulator guide](https://docs.wpilib.org/en/latest/docs/software/wpilib-tools/robot-simulation/simulation-gui.html): everything the simulator can show.
