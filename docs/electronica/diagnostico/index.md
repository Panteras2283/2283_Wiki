# Diagnóstico: algo falló, ¿qué reviso?

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/electronica/diagnostico/)

Contesta una pregunta a la vez y llega a la falla. Sirve con Systemcore y la distribución de REV (PDH).

<!-- vista: peligro -->

> **¿Humo, chispas u olor a quemado?** Apaga el interruptor principal con su botón rojo, desconecta la batería y aléjate. No lo vuelvas a encender para ver qué pasa. Si no llegas al interruptor sin peligro, llama a un adulto.

![Apaga con el botón rojo, desconecta la batería y aléjate](img/humo-es.png)

<!-- menu: Qué le pasa -->

## ¿Qué le pasa al robot?

Primero mira las luces. Antes de tocar un cable, apaga el interruptor y desconecta la batería.

![Siete síntomas: no prende, se apaga y vuelve, da tirones, un motor no se mueve, varios motores no responden, la Driver Station no conecta y un breaker se bota](img/sintomas-es.png)

| Qué ves | Empieza en |
|---|---|
| No prende nada | A1 |
| Se apaga y vuelve a prender | B1 |
| Da tirones o pierde fuerza | C1 |
| Un motor no se mueve | D1 |
| Varios motores no responden | E1 |
| La Driver Station no conecta | F1 |
| Un breaker se bota | G1 |

<!-- vista: diagnostico -->

| Paso | Pregunta | Sí | No |
|---|---|---|---|
| A1 | ¿Prende la pantalla de la distribución? | → A4 | → A2 |
| A2 | Desconecta la batería y mídela sola. ¿Marca más de 12.5 V? | → A3 | Cámbiala por una cargada. Si sigue sin prender, regresa y contesta Sí. |
| A3 | ¿El interruptor está encendido, el conector de la batería entró completo y ninguna terminal gira con la mano? | Con la batería desconectada y el interruptor encendido, mide continuidad de rojo a rojo, del conector del robot a la distribución. Luego de negro a negro. Debe pitar. Si no, cambia el interruptor, la terminal o el cable. Si pita, falla la distribución: pide ayuda. Apaga el interruptor antes de conectar la batería. | Arréglalo con la batería desconectada. Si el interruptor se botó solo, no lo enciendas: busca primero el corto con la medición de Chasis en [Multímetro](../multimetro/index.md#escoge-que-mides-y-escribe-lo-que-marco). Luego conecta la batería con el interruptor apagado y enciéndelo. |
| A4 | ¿La luz PWR de Systemcore está en verde? | → A5 | Mira la luz de su canal en la distribución. Roja: su breaker se botó, falta o no entró completo. Apagada: revisa su cable, y que + y − no estén invertidos. |
| A5 | ¿Prende la luz MODE? | → F1 | Espera a que arranque. Si sigue apagada, corta la energía y prueba una vez más. Si no, usa la recuperación de [Systemcore](../../systemcore/index.md#no-conecta-sigue-esta-lista). |
| B1 | Cuando pasa, ¿se apaga la luz PWR de Systemcore? | → B2 | → B3 |
| B2 | ¿Se apaga todo el robot? | La falla está en los cables gruesos. Sin batería, mueve el conector de la batería, las terminales y el interruptor. Aprieta lo que gire y cambia lo que se vea quemado. Las terminales de la batería siempre tienen corriente: destapa y aprieta una a la vez. | Es la energía de Systemcore. Sin batería, jala sus cables y mete su breaker hasta el fondo. |
| B3 | ¿La Driver Station dice “No Robot Code”? | El código se cayó. En el panel web de Systemcore abre System y luego Robot Program Log. Ahí dice por qué. | → B4 |
| B4 | ¿Solo se reinicia el radio? | Revisa su alimentación: debe venir directo de la distribución, con los cables firmes y el fusible hasta el fondo. Cambia el cable Ethernet si su clip está roto. | → C1 |
| C1 | ¿La pantalla de Systemcore o la Driver Station dicen brownout, que el voltaje bajó demasiado? | → C2 | No es la batería. Si alguna luz marca falla de CAN, empieza de nuevo y escoge “Varios motores no responden”. Si no, busca un motor caliente o una llanta floja y lee el registro. |
| C2 | Cambia la batería por una que ya sabes que está bien. ¿Se quitó? | Era la batería. Márcala y [pruébala](../../baterias/index.md#como-saber-si-es-buena): su tabla dice si sirve para partidos, para practicar o ya no. | → C3 |
| C3 | Sin batería, ¿alguna terminal gruesa gira, se ve quemada o se siente caliente? | Apriétala o cámbiala, y prueba otra vez. Las terminales de la batería siempre tienen corriente: destapa y aprieta una a la vez. | → C4 |
| C4 | Sin batería, mueve el mecanismo con la mano. ¿Está duro? | Algo está atorado. Arréglalo antes de tocar el código. | Los motores piden demasiado. Baja su [límite de supply](../brownout/index.md#el-motor-y-la-bateria-no-ven-la-misma-corriente). |
| D1 | ¿La luz de su canal en la distribución está roja fija? | No le llega voltaje. Sin batería, mete su breaker hasta el fondo. Si se vuelve a botar, empieza de nuevo y escoge “Un breaker se bota”. | → D2 |
| D2 | ¿El controlador del motor tiene alguna luz? | → D3 | Está cortado en el camino. Sin batería, mide continuidad del rojo y luego del negro, de la distribución al motor. Si los dos pitan, revisa que no estén invertidos. Si están bien, cambia el controlador. |
| D3 | ¿La luz marca falla de CAN? Kraken: sus dos luces rojas se turnan. SPARK MAX y SPARK Flex: rojo y amarillo. | → E1 | → D4 |
| D4 | Con el robot en bloques y las manos fuera, habilita y manda mover el motor. ¿Toda su luz parpadea o queda fija en verde o en rojo, sin otro color? | Sí recibe la orden. Busca lo mecánico: un tornillo, una banda, un engrane o algo atorado. | Si alterna con naranja o prende de un solo lado, busca ese patrón en las [luces de Kraken](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/) o en las [luces de SPARK](https://docs.revrobotics.com/brushless/spark-max/status-led): puede ser calor, daño o un límite. Si no, el código no le habla: revisa su ID y su bus en [Mapas](../../mapas/index.md#que-motor-es-cada-id). |
| E1 | ¿Los motores que fallan tienen alguna luz prendida? | → E2 | Es la energía, no el CAN. Revisa sus canales en la distribución. |
| E2 | ¿Dejaron de responder todos los de un mismo puerto CAN? | → E3 | Si faltan todos desde cierto punto, el cable está roto ahí: sigue [Encuentra la falla](../../can/index.md#encuentra-la-falla). Si no, revisa el conector y el ID de cada uno. Compáralos con [Mapas](../../mapas/index.md#que-motor-es-cada-id). |
| E3 | Sin batería, mide entre amarillo y verde. ¿Marca cerca de 60 Ω? | El bus está completo. Revisa que amarillo y verde no estén cruzados, el puerto en el código y que no haya dos con el mismo ID. | Hay un cable roto o un terminador de más o de menos. Sigue [Encuentra la falla](../../can/index.md#encuentra-la-falla). |
| F1 | En la Driver Station, ¿prende Robot Ping? | → F2 | → F3 |
| F2 | ¿Prende Robot Code? | Ya hay conexión. Si no habilita, revisa que nadie haya activado el paro de emergencia y lee los mensajes de la Driver Station. | No está corriendo el código. En el panel web de Systemcore abre System y luego Robot Program Log. |
| F3 | Conecta la laptop con USB-C al puerto LINK. ¿Prende ahora? | El robot está bien, es el radio. Revisa que tenga luz, dale un minuto para arrancar y cambia el cable Ethernet. | Sigue la lista de [Systemcore: no conecta](../../systemcore/index.md#no-conecta-sigue-esta-lista). |
| G1 | ¿Se bota de inmediato, sin que el motor gire? | Parece un corto. Sin batería, busca un cable pellizcado o cobre que toca metal. No lo vuelvas a energizar hasta encontrarlo. | → G2 |
| G2 | Sin batería, ¿el mecanismo gira libre con la mano? | El motor jala demasiado por mucho tiempo. Baja su [límite de supply](../brownout/index.md#el-motor-y-la-bateria-no-ven-la-misma-corriente). Nunca pongas un breaker más grande. | Está atorado. Arregla eso primero. |

> Los pasos salen de las guías de los fabricantes y de WPILib. Todavía no los probamos todos en un robot con Systemcore. Si uno no te sirvió, [corrígelo](../../contribuir.md).

<!-- menu: Luces -->

## En la distribución, apagado es bueno

![Tres canales de la distribución: luz apagada, hay voltaje; luz roja fija, no hay voltaje; luz roja parpadeando, falló antes](img/canal-es.png)

Cada canal del PDH tiene su luz. Las demás luces están en [Systemcore](../../systemcore/index.md#primero-mira-las-luces) y las de los motores en [Motores](../motores/index.md#que-dice-la-luz-del-motor).

<!-- menu: Después -->

## Cuando ya lo arreglaste

![Prueba en bloques, sacude el cable, apúntalo y lee el registro](img/arreglado-es.png)

1. **Pruébalo.** Habilita en bloques, con las manos fuera, y repite lo que hacía cuando falló.
2. **Muévelo.** Con el robot deshabilitado, sacude suave el cable que arreglaste y mira que las luces no cambien.
3. **Apúntalo.** Qué viste, qué era y qué cambiaste. Las fallas se repiten: usa la [bitácora de pits](../../pits/index.md#anota-cada-falla).
4. **Lee el registro.** Si pasó en un partido, [ábrelo en AdvantageScope](../../comandos/index.md#mira-que-paso-en-advantagescope) antes del siguiente.

<!-- menu: Sigue -->

## Para seguir

- [Multímetro](../multimetro/index.md): cómo hacer cada medición y qué número esperar.
- [Brownout](../brownout/index.md): por qué baja el voltaje, con calculadora.
- [Lista de pits](../../pits/index.md): qué revisar entre partidos y qué hacer si no da tiempo de reparar.
- [CAN](../../can/index.md): cómo encontrar un cable roto.
- [Cables](../../cables/index.md): cómo reparar uno.
- [Luces del PDH](https://docs.revrobotics.com/ion-control/pdh/status-led): todos los colores, de REV. En inglés.
- [Luces de Kraken y Falcon](https://v6.docs.ctr-electronics.com/en/stable/docs/hardware-reference/talonfx/): todos los patrones, de CTRE. En inglés.
- [Luces de SPARK MAX](https://docs.revrobotics.com/brushless/spark-max/status-led): todos los patrones, de REV. En inglés.
- [Brownouts en Systemcore](https://docs.wpilib.org/en/latest/docs/software/systemcore-info/systemcore-brownouts.html): de WPILib. En inglés.
- [Fallas de red](https://docs.wpilib.org/en/latest/docs/networking/networking-introduction/systemcore-network-troubleshooting.html): paso a paso, de WPILib. En inglés.
- [Manual de seguridad de FIRST](https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf): cómo cortar la energía antes de trabajar. En inglés.

> Revisado el 30 de diciembre de 2026.
