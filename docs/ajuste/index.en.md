# Tune a mechanism

[Leer esta página en español](https://panteras2283.github.io/2283_Wiki/ajuste/)

How to get a motor to go where you ask, quickly, and stay there. The examples come from Hurakán, with Kraken motors and Phoenix 6.

<!-- menu: The idea -->

## Predict first, then correct

![For 50 turns per second, kS and kV add up to 6.2 V before anything moves. kP is a spring: from far away it pushes hard, up close gently. kD is the brake: without it the curve overshoots, with it the curve arrives and stays](img/ajidea-en.png)

### kS, kV, kG | The prediction

They tell the motor how much voltage it will need, before there is any error. Once these are right, most of the work is done.

### kP | The correction

The farther from the target, the harder it pushes. It fixes what the prediction missed.

### kD | The brake

Slows down before arriving so it doesn’t overshoot. Mostly used on turrets, arms and elevators.

<!-- menu: Safety -->

## Before anything moves

![Right: robot on blocks, hands away, Enter disables, the space bar is the emergency stop, position and current limits, and a support under the arm](img/ajsi-en.png)

<!-- vista: si -->

- Put the robot on blocks.
- Keep hands, hair and cables away from the mechanism.
- Have someone at the Driver Station. `Enter` disables.
- The space bar is the emergency stop. How to clear it is below.
- Turn on position (soft) limits and current limits before testing a turret, arm or elevator.
- Arms and elevators can drop when you release the button, so support them.

In 2026 the roboRIO must be rebooted after the emergency stop. In 2027 it only works while the robot is enabled, and you clear it with `Esc` + `I` for 1 second.

![To clear the emergency stop: in 2026, reboot the roboRIO. In 2027 it only works while the robot is enabled, and you clear it with Esc plus I for 1 second](img/ajparo-en.png)

![Wrong: starting at 12 volts instead of working up slowly, and keeping on with a motor that shakes or smells burnt](img/ajno-en.png)

<!-- vista: no -->

- Don’t start with big numbers. Work up slowly.
- Don’t keep going if something shakes, smells burnt or sounds wrong. Disable and check.

<!-- menu: Set up -->

## Set up the test code

This lets you change the numbers from the dashboard without deploying again. The motor only moves while you hold a button.

![The test loop: change a number, hold the button, look at Speed, let go and it stops. Repeat without deploying code](img/ajvuelta-en.png)

### 1. In the subsystem

Add this to the class, with your motor in the `motor` variable. If the class already has a constructor or `periodic()`, merge the contents. The `import` lines go at the top of the file.

![Where each part goes in Shooter.java: the imports at the very top, and inside the class the motor controls, the Tune values, testVolts, testGains and periodic](img/ajclase-en.png)

**roboRIO, 2026**

```java
import com.ctre.phoenix6.configs.Slot0Configs;
import com.ctre.phoenix6.controls.VelocityVoltage;
import com.ctre.phoenix6.controls.VoltageOut;
import com.ctre.phoenix6.hardware.TalonFX;
import edu.wpi.first.wpilibj.smartdashboard.SmartDashboard;
import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.SubsystemBase;

private final Slot0Configs gains = new Slot0Configs();
private final VoltageOut volts = new VoltageOut(0);
private final VelocityVoltage velocity = new VelocityVoltage(0);

public Shooter() {
  for (String k : new String[] {"kS", "kV", "kP", "kD", "Volts", "Target"})
    SmartDashboard.putNumber("Tune/" + k, 0);
}

private double read(String k) {
  return SmartDashboard.getNumber("Tune/" + k, 0);
}

public Command testVolts() {
  return runEnd(() -> motor.setControl(volts.withOutput(read("Volts"))), motor::stopMotor);
}

public Command testGains() {
  return startRun(
      () -> motor.getConfigurator().apply(
          gains.withKS(read("kS")).withKV(read("kV")).withKP(read("kP")).withKD(read("kD"))),
      () -> motor.setControl(velocity.withVelocity(read("Target"))))
      .finallyDo(motor::stopMotor);
}

@Override
public void periodic() {
  SmartDashboard.putNumber("Tune/Speed", motor.getVelocity().getValueAsDouble());
}
```

**Systemcore, 2027**

```java
import com.ctre.phoenix6.CANBus;
import com.ctre.phoenix6.configs.Slot0Configs;
import com.ctre.phoenix6.controls.VelocityVoltage;
import com.ctre.phoenix6.controls.VoltageOut;
import com.ctre.phoenix6.hardware.TalonFX;
import org.wpilib.command2.Command;
import org.wpilib.command2.SubsystemBase;
import org.wpilib.hardware.bus.CANPort;
import org.wpilib.telemetry.Telemetry;
import org.wpilib.tunable.TunableDouble;
import org.wpilib.tunable.Tunables;

private final TalonFX motor = new TalonFX(27, new CANBus(CANPort.CAN_S1));

private final Slot0Configs gains = new Slot0Configs();
private final VoltageOut volts = new VoltageOut(0);
private final VelocityVoltage velocity = new VelocityVoltage(0);

private final TunableDouble kS = Tunables.addDouble("Tune/kS", 0);
private final TunableDouble kV = Tunables.addDouble("Tune/kV", 0);
private final TunableDouble kP = Tunables.addDouble("Tune/kP", 0);
private final TunableDouble kD = Tunables.addDouble("Tune/kD", 0);
private final TunableDouble testVoltage = Tunables.addDouble("Tune/Volts", 0);
private final TunableDouble target = Tunables.addDouble("Tune/Target", 0);

public Command testVolts() {
  return runEnd(() -> motor.setControl(volts.withOutput(testVoltage.get())), motor::stopMotor);
}

public Command testGains() {
  return startRun(
      () -> motor.getConfigurator().apply(
          gains.withKS(kS.get()).withKV(kV.get()).withKP(kP.get()).withKD(kD.get())),
      () -> motor.setControl(velocity.withVelocity(target.get())))
      .finallyDo(motor::stopMotor);
}

@Override
public void periodic() {
  Telemetry.log("Tune/Speed", motor.getVelocity().getValueAsDouble());
}
```

In the 2027 version, change the ID and port to yours and delete the `motor` you already had. We checked it against the WPILib 2027.1 beta source, but nobody has run it on a robot.

### 2. In RobotContainer

Use two buttons that are free. When you let go, the motor stops.

![Holding A runs testVolts with your Volts. Holding B runs testGains with kS, kV, kP, kD and Target. When you let go, the motor stops](img/ajboton-en.png)

**roboRIO, 2026**

```java
operator.a().whileTrue(shooter.testVolts());
operator.b().whileTrue(shooter.testGains());
```

**Systemcore, 2027**

```java
operator.faceDown().whileTrue(shooter.testVolts());  // A
operator.faceRight().whileTrue(shooter.testGains()); // B
```

The 2027 version is for a `CommandGamepad`, which names buttons by position.

### 3. On the dashboard

In Elastic, add the values from `SmartDashboard/Tune` and show `Speed` as a graph. In 2027 the values are in `Tunables/Tune` and the speed is in `Telemetry/Tune`. New gains are applied each time you press the button again.

![Dashboard with kS, kV, kP, kD, Volts and Target, and the Speed graph. In 2026 everything is in SmartDashboard/Tune. In 2027, in Tunables/Tune and Telemetry/Tune](img/ajdash-en.png)

<!-- menu: Shooter -->

## Tune a shooter or roller

![Six steps: volts go up 0.05 at a time and the motor turns after 0.25; at 6 V it reaches 48.2; kV is 0.119; without kP it ends at 49.8 out of 50; with kP 0.1, 0.2 and 0.4 it arrives faster and with too much it oscillates; with game pieces the speed drops and recovers](img/ajvel-en.png)

1. **Find kS.** Hold `testVolts` and raise `Volts` 0.05 at a time. The value just before it starts turning is kS.
2. **Measure at 6 volts.** Set `Volts` to 6, wait for the speed to settle and write down `Speed`.
3. **Calculate kV.** kV = (6 − kS) ÷ speed. In our test: (6 − 0.25) ÷ 48.2 = 0.119.
4. **Try it without kP.** Enter kS, kV and a `Target` in rotations per second, then use `testGains`. It should end up very close to the target.
5. **Add kP.** Start at 0.1 and double it until it gets there quickly. If the speed oscillates or the motor buzzes, go back to the previous value.
6. **Test it with game pieces.** Shoot several in a row and check that the speed recovers between them.

![With only kP it reaches 43% of the target. With kS and kV it arrives in 1.1 seconds. Adding kP it arrives in 0.6 seconds](img/velocidad-en.png)

Simulated Kraken motor with a flywheel, target of 50 rotations per second. Times are until it stays within 2% of the target.

> If kV comes out far from 0.12 on a Kraken with no gearing, look for friction or a units mistake before going on.

<!-- menu: Position -->

## Tune a turret, arm or elevator

![Five steps: change velocity to position in the code, kG holds the weight, double kP until it overshoots a little, add kD so it stops overshooting, and Motion Magic limits the speed to half of the top speed](img/ajpos-en.png)

1. **Switch the code to position.** Use `PositionVoltage` and `withPosition` instead of `VelocityVoltage` and `withVelocity`, and publish `getPosition()`. `Target` is now in rotations.
2. **Hold the weight.** On an elevator or arm, find the voltage that holds it still: that is kG. Measure an arm at horizontal. Add it in `testGains` with `withKG`. A turret doesn’t need it.
3. **Raise kP.** Start low, with short moves, and double it until it arrives quickly and overshoots a little.
4. **Add kD.** Start at one hundredth of kP and raise it until it stops overshooting. If it shakes or buzzes, that is too much.
5. **Smooth the motion.** Switch to Motion Magic to limit speed and acceleration. Start at half the top speed and go up from there.

![With kP 10 it is too slow, with kP 300 it overshoots by 13%, and with kP 300 and kD 8 it arrives without overshooting](img/posicion-en.png)

Simulated turret with a 38.9 to 1 reduction, moving a quarter turn. On a real robot, backlash and belts tolerate far less kP, so don’t copy these numbers.

<!-- menu: Hurakán -->

## Hurakán’s numbers

What the robot ran at Laguna. Use them to check you are in the right range, not to copy to another mechanism.

![Shooter, intake rollers, turret and intake pivot, each with its control and its kS, kV, kP and kD](img/ajhurakan-en.png)

<!-- vista: detalle -->

| Mechanism | Control | kS | kV | kP | kD |
|---|---|---|---|---|---|
| [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java) | Velocity | 0 | 0.12 | 0.45 | 0 |
| [Intake rollers](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java) | Velocity | 0 | 0.12 | 0.33 | 0 |
| [Turret](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java) | Motion Magic | 0.5 | 4.67 | 50 | 0.1 |
| [Intake pivot](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java) | Motion Magic | 0.2 | 0.12 | 20 | 0 |

![The motor turns 38.9 times for each turn of the turret: kV 0.12 at the motor times 38.9 is 4.67 at the turret](img/ajreduccion-en.png)

> Why is the turret’s kV so large? Its position is measured after the gearing: 0.12 × 38.9 = 4.67. It is the same motor in different units. The same goes for kP, so never compare numbers without checking the gear ratio.

<!-- menu: Problems -->

## What the graph tells you

The dotted line is the target and the other one is your motor. Find the shape that looks like yours. These curves are simulated.

![Eight graphs: how it should look, stops short, arrives slowly, overshoots and comes back, oscillates, buzzes, runs the wrong way, and worked yesterday. Each one with its fix](img/ajgrafica-en.png)

<!-- vista: detalle -->

| What you see | What to do |
|---|---|
| Stops short and stays there | Check kS, kV and kG. If they are right, raise kP. |
| Gets there, but slowly | Raise kP. If it is already using full voltage, the limit is the motor, the gearing or the current. |
| Overshoots and comes back | Lower kP or add kD. |
| Keeps oscillating | Cut kP in half. |
| Shakes or buzzes | Lower kD. Also check for backlash. |
| Runs the wrong way | Disable. The motor or the encoder is inverted. |
| It worked yesterday, not today | Check the mechanical side first: screws, belts, friction and battery. |

<!-- menu: Save -->

## Save what you found

![The number moves from the dashboard to Constants, testVolts and testGains are deleted, and the commit gives the mechanism, the value before, the value now and what got better](img/ajguarda-en.png)

1. **Move it into the code.** The dashboard numbers are lost on reboot. Write them in `Constants`.
2. **Remove the test code.** That way nobody triggers it by accident in a match.
3. **Explain the change.** In the commit, give the mechanism, the old and new values, and what got better.

### Using a REV SPARK?

The steps are the same, but the units aren’t. In REVLib, kS and kV are in volts and speed is in RPM: a kV of 0.12 in Phoenix is 0.002 there. kP isn’t in volts but in fraction of motor output. See the [REVLib guide](https://docs.revrobotics.com/revlib/spark/closed-loop/feed-forward-control).

![In Phoenix speed is in turns per second and kV is 0.12. In REVLib it is in RPM and kV is 0.12 divided by 60, which is 0.002. kP is in volts in Phoenix and in fraction of motor output in REVLib](img/ajunidades-en.png)

<!-- menu: Next -->

## Keep going

- [Practice on a simulated flywheel](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/tuning-flywheel.html): change the numbers in your browser, no robot needed.
- [Practice on a simulated turret](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/tuning-turret.html): the same, for position control.
- [Gains in Phoenix 6](https://v6.docs.ctr-electronics.com/en/stable/docs/api-reference/device-specific/talonfx/basic-pid-control.html): the official reference for Kraken and Falcon.
- [Motion Magic](https://v6.docs.ctr-electronics.com/en/stable/docs/api-reference/device-specific/talonfx/motion-magic.html): smooth moves with limited speed and acceleration.

<!-- vista: pronto -->

**Tuning Wizard** Coming soon. Our own tool for doing these steps with live graphs.
