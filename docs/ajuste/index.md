# Ajusta un mecanismo

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/ajuste/)

Cómo lograr que un motor llegue rápido a donde le pides y se quede ahí. Los ejemplos son de Hurakán, con motores Kraken y Phoenix 6.

<!-- menu: La idea -->

## Primero predice, luego corrige

### kS, kV, kG | La predicción

Le dicen al motor cuánto voltaje va a necesitar, antes de que haya un error. Con esto resuelto, casi todo el trabajo está hecho.

### kP | La corrección

Mientras más lejos esté del objetivo, más empuja. Arregla lo que la predicción no alcanzó.

### kD | El freno

Frena antes de llegar para que no se pase. Se usa sobre todo en torretas, brazos y elevadores.

<!-- menu: Seguridad -->

## Antes de mover algo

<!-- vista: si -->

- Pon el robot sobre bloques y aleja manos, pelo y cables del mecanismo.
- Ten a alguien en la Driver Station. `Enter` deshabilita. La barra espaciadora es el paro de emergencia. En 2026 obliga a reiniciar el roboRIO. En 2027 solo funciona con el robot habilitado, y se quita con `Esc` + `I` durante 1 segundo.
- Activa los límites de posición (soft limits) y de corriente antes de probar una torreta, un brazo o un elevador. Los brazos y elevadores pueden caer al soltar el botón: sostenlos con un soporte.

<!-- vista: no -->

- No empieces con números grandes. Sube poco a poco.
- No sigas si algo vibra, huele a quemado o suena raro. Deshabilita y revisa.

<!-- menu: Preparar -->

## Prepara el código de prueba

Esto te deja cambiar los números desde el dashboard sin volver a subir el código. El motor solo se mueve mientras mantienes presionado un botón.

### 1. En el subsistema

Agrega esto a la clase, con tu motor en la variable `motor`. Si la clase ya tiene constructor o `periodic()`, junta el contenido. Los `import` van hasta arriba del archivo.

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

En la versión de 2027, cambia el ID y el puerto por los tuyos y borra el `motor` que ya tenías. La revisamos contra el código de WPILib 2027.1 beta, pero nadie la ha corrido en un robot.

### 2. En RobotContainer

Usa dos botones que estén libres.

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

La versión de 2027 es para un `CommandGamepad`, que nombra los botones por su posición.

### 3. En el dashboard

En Elastic, agrega los valores de `SmartDashboard/Tune` y pon `Speed` como gráfica. En 2027 los valores están en `Tunables/Tune` y la velocidad en `Telemetry/Tune`. Los cambios de ganancias se aplican cada vez que vuelves a presionar el botón.

<!-- menu: Shooter -->

## Ajusta un shooter o un rodillo

1. **Encuentra kS.** Mantén presionado `testVolts` y sube `Volts` de 0.05 en 0.05. El valor justo antes de que empiece a girar es kS.
2. **Mide a 6 volts.** Pon `Volts` en 6, espera a que la velocidad se estabilice y anota `Speed`.
3. **Calcula kV.** kV = (6 − kS) ÷ velocidad. En nuestra prueba: (6 − 0.25) ÷ 48.2 = 0.119.
4. **Pruébalo sin kP.** Pon kS, kV y un `Target` en vueltas por segundo, y usa `testGains`. Debe quedar muy cerca del objetivo.
5. **Agrega kP.** Empieza en 0.1 y duplícalo hasta que llegue rápido. Si la velocidad oscila o el motor vibra, regresa al valor anterior.
6. **Pruébalo con piezas.** Dispara varias seguidas y revisa que la velocidad se recupere entre una y otra.

![Con solo kP llega al 43 % del objetivo. Con kS y kV llega en 1.1 segundos. Al agregar kP llega en 0.6 segundos](img/velocidad-es.png)

Motor Kraken simulado con un volante, objetivo de 50 vueltas por segundo. Los tiempos son hasta quedarse a menos de 2 % del objetivo.

> Si kV te sale muy lejos de 0.12 en un Kraken sin reducción, busca fricción o un error de unidades antes de seguir.

<!-- menu: Posición -->

## Ajusta una torreta, un brazo o un elevador

1. **Cambia el código a posición.** Usa `PositionVoltage` y `withPosition` en lugar de `VelocityVoltage` y `withVelocity`, y publica `getPosition()`. `Target` ahora es en vueltas.
2. **Sostén el peso.** En un elevador o un brazo, busca el voltaje que lo mantiene quieto: ese es kG. El brazo se mide en horizontal. Agrégalo en `testGains` con `withKG`. Una torreta no lo necesita.
3. **Sube kP.** Empieza bajo, con movimientos cortos, y duplícalo hasta que llegue rápido y se pase un poco.
4. **Agrega kD.** Empieza con una centésima de kP y súbelo hasta que ya no se pase. Si vibra o zumba, es demasiado.
5. **Suaviza el movimiento.** Cambia a Motion Magic para limitar velocidad y aceleración. Empieza con la mitad de la velocidad máxima y sube desde ahí.

![Con kP 10 es demasiado lento, con kP 300 se pasa 13 % y con kP 300 y kD 8 llega sin pasarse](img/posicion-es.png)

Torreta simulada con reducción de 38.9 a 1, moviéndose un cuarto de vuelta. En un robot real la holgura y las bandas aguantan mucho menos kP, así que no copies estos números.

<!-- menu: Hurakán -->

## Los números de Hurakán

Lo que usó el robot en Laguna. Sirven para saber si vas bien, no para copiarlos a otro mecanismo.

| Mecanismo | Control | kS | kV | kP | kD |
|---|---|---|---|---|---|
| [Shooter](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Shooter.java) | Velocidad | 0 | 0.12 | 0.45 | 0 |
| [Rodillos del intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java) | Velocidad | 0 | 0.12 | 0.33 | 0 |
| [Torreta](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/TurretSubsystem.java) | Motion Magic | 0.5 | 4.67 | 50 | 0.1 |
| [Pivote del intake](https://github.com/Panteras2283/2283_2026_Rebuilt_Laguna/blob/bf1bb334775830165524f1f95541d5f4f65d6d27/SwerveWithPathPlanner/src/main/java/frc/robot/subsystems/Intake.java) | Motion Magic | 0.2 | 0.12 | 20 | 0 |

> ¿Por qué la torreta tiene un kV tan grande? Porque su posición se mide después de la reducción: 0.12 × 38.9 = 4.67. Es el mismo motor con otras unidades. Lo mismo pasa con kP, así que nunca compares números sin revisar la reducción.

<!-- menu: Fallas -->

## Qué te dice la gráfica

| Qué ves | Qué hacer |
|---|---|
| Se queda corto y ya no avanza | Revisa kS, kV y kG. Si están bien, sube kP. |
| Llega, pero muy lento | Sube kP. Si ya usa todo el voltaje, el límite es el motor, la reducción o la corriente. |
| Se pasa y regresa | Baja kP o agrega kD. |
| Oscila sin parar | Baja kP a la mitad. |
| Vibra o zumba | Baja kD. Revisa también que no haya holgura. |
| Se va al lado contrario | Deshabilita. El motor o el encoder está invertido. |
| Ayer funcionaba y hoy no | Revisa primero lo mecánico: tornillos, bandas, fricción y batería. |

<!-- menu: Guardar -->

## Guarda lo que encontraste

1. **Pásalo al código.** Los números del dashboard se pierden al reiniciar. Escríbelos en `Constants`.
2. **Quita el código de prueba.** Así nadie lo activa por accidente en un partido.
3. **Explica el cambio.** En el commit pon el mecanismo, los valores anteriores y los nuevos, y qué mejoró.

### ¿Usas un SPARK de REV?

Los pasos son los mismos, pero las unidades no. En REVLib, kS y kV van en volts, y la velocidad en RPM: un kV de 0.12 en Phoenix equivale a 0.002. kP no va en volts sino en fracción de la salida del motor. Consulta la [guía de REVLib](https://docs.revrobotics.com/revlib/spark/closed-loop/feed-forward-control).

<!-- menu: Sigue -->

## Para seguir

- [Practica con un volante simulado](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/tuning-flywheel.html): mueve los números en el navegador, sin robot. En inglés.
- [Practica con una torreta simulada](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/tuning-turret.html): lo mismo, para control de posición. En inglés.
- [Ganancias en Phoenix 6](https://v6.docs.ctr-electronics.com/en/stable/docs/api-reference/device-specific/talonfx/basic-pid-control.html): la referencia oficial para Kraken y Falcon. En inglés.
- [Motion Magic](https://v6.docs.ctr-electronics.com/en/stable/docs/api-reference/device-specific/talonfx/motion-magic.html): movimientos suaves con velocidad y aceleración limitadas. En inglés.

<!-- vista: pronto -->

**Tuning Wizard** Próximamente. Nuestra propia herramienta para hacer estos pasos con gráficas en vivo.
