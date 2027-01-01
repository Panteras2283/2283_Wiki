# Complementos de Onshape para FRC

[Read this page in English](https://panteras2283.github.io/2283_Wiki/en/onshape/complementos/)

Onshape solo no sabe qué es un Kraken ni un tubo de 2 x 1. Estos complementos sí, y son gratis.

<!-- menu: Qué son -->

## Hay de dos tipos

![A la izquierda, una app: un panel con piezas junto a tu diseño. A la derecha, un FeatureScript: un botón nuevo en la barra que hace una flecha hexagonal](img/completipos-es.png)

### App | Un panel con piezas

Se abre junto a tu diseño y trae piezas y herramientas. La instalas una vez en tu cuenta.

### Función | Un botón nuevo

Aparece en la barra de tu Part Studio, igual que **Extrude**. En inglés se llama **custom feature** o FeatureScript.

<!-- menu: Instala -->

## Instala uno: FRCDesignApp

Junta en un panel las piezas que se compran, funciones para FRC y un ayudante de versiones. La hacen voluntarios de FRCDesign.org y es gratis.

![Seis pasos: abrir FRCDesignApp en la App Store, Subscribe y Get for Free, recargar el documento, abrir su ícono en el panel derecho, autorizar y, si queda en blanco, borrar las cookies](img/compleinstala-es.png)

1. **Abre su página.** Entra a tu cuenta y abre [FRCDesignApp en la App Store de Onshape](https://cad.onshape.com/appstore/apps/Manufacturers%20Models/6004ec5e83c40b107c183347).
2. **Consíguela.** Oprime **Subscribe** (suscribirte) y luego **Get for Free** (obtener gratis).
3. **Recarga tus documentos.** Los que ya tenías abiertos no la ven hasta que los recargas.
4. **Busca su ícono.** Está en el panel de la derecha de tu documento.
5. **Autorízala.** Solo te lo pide la primera vez.
6. **¿Se queda en blanco?** Borra las cookies del sitio en tu navegador y autorízala otra vez.

> Pruébala antes en la red de la escuela: el filtro puede bloquear frcdesign.org. No funciona en la app del celular.

### Qué trae adentro

![Cinco herramientas: piezas, funciones, versiones, tornillos automáticos y reparto del peso](img/completrae-es.png)

- **Parts.** La biblioteca FRCDesignLib: motores, baleros, engranes, swerve y electrónica.
- **FeatureScripts.** Botones para tubos, flechas, bandas y placas ligeras.
- **Version Manager.** Pasa versiones nuevas entre documentos conectados.
- **Auto Assembly.** Pone rápido los tornillos de un ensamble.
- **Mass Analysis.** Te enseña dónde está el peso del robot.

También puedes ver el catálogo sin cuenta en [app.frcdesign.org](https://app.frcdesign.org/app/featurescripts).

<!-- menu: Escoge -->

## ¿Qué quieres hacer?

Toca lo que necesitas. En casi todos los dibujos, lo azul es lo que hace el complemento.

![Catorce cosas que puedes hacer: tubo, placa ligera, flecha, separador, banda, engranes, cadena, tira de tuercas, varias barras, pieza comprada, tornillos, caja en láser, pieza para imprimir y bumpers](img/complequiero-es.png)

<!-- vista: complemento -->

| Quiero | Usa | Cómo | Dónde está |
|---|---|---|---|
| Un tubo con agujeros | Robot frame | Haz una línea o escoge una orilla. Te da el tubo, canal o ángulo ya perforado. **Tie holes to end** deja los agujeros pegados a la punta si cambias el largo. | FRCDesignApp, en FeatureScripts |
| Aligerar una placa | Quick rib y Robot lighten | Quick rib dibuja las costillas, que son lo que se queda. Robot lighten quita lo demás. Hazlo al final. | FRCDesignApp, en FeatureScripts |
| Una flecha | Robot shaft | Escoge la forma y el largo. Una flecha es la barra que gira y mueve algo. | FRCDesignApp, en FeatureScripts |
| Un separador | Robot spacer | Es el tubito que guarda la distancia entre dos piezas. | FRCDesignApp, en FeatureScripts |
| Una banda | Robot belt | Hace bandas GT2, HTD y RT25 y las acomoda en tu modelo. Con tres poleas o más, usa también Robot belt tuner. | FRCDesignApp, en FeatureScripts |
| Engranes | Robot gear | Hace engranes rectos, cónicos y cremalleras, que son engranes derechos. | FRCDesignApp, en FeatureScripts |
| Una cadena | Belt & Chain Gen | Dibuja el camino en un boceto y te hace la cadena encima. Es lento: apágalo con **Suppress** mientras trabajas. | [Su documento](https://cad.onshape.com/documents/53c0b14cad92676c14e04e97/w/1271c254ccb0a79563210195/e/7394c4a86d8d6c35c9a12041). No viene en la app |
| Una tira de tuercas | Robot nut strip | Es una barra con roscas que va dentro del tubo, para atornillar una placa. Escoge una orilla, una cara o los agujeros. | FRCDesignApp, en FeatureScripts |
| Varias barras de un boceto | Multi extrude | Le da grosor a cada cuadro del boceto como pieza aparte, aunque se toquen. | FRCDesignApp, en FeatureScripts |
| Una pieza comprada | FRCDesignLib | Búscala por nombre o por número de parte y métela al ensamble. | FRCDesignApp, en Parts |
| Tornillos | Standard content | En el ensamble: **Insert parts and assemblies**, pestaña **Standard content**. Toca el ícono de tamaño automático, luego el agujero, y **Insert**. | Ya viene en Onshape. Auto Assembly, de la app, los pone más rápido |
| Una caja en láser | Laser Joint | Corta los dientes donde se cruzan dos placas. Su **allowance** es qué tan justo entra, no lo que quema el láser. | [Su documento](https://cad.onshape.com/documents/578830e4e4b0e65410f9c34e/w/d04a088a0a8ab8361a2aa65c/e/dfd5effddfd7f2ecce4b0246) |
| Una pieza para imprimir | Prepare to Print | Corta en ángulo la orilla de abajo y hace los agujeros en forma de gota. Va justo antes de exportar. | [Su documento](https://cad.onshape.com/documents/3d229481157d09791716a020/w/9b3c175afd3c46f55642ca74/e/1c46aa80ade794cd2ae678d1) |
| Bumpers | Onshape Bumper FS | Hace el bumper con número. Su última versión revisa las reglas de 2026: espera el manual del 9 de enero. | [En Chief Delphi](https://www.chiefdelphi.com/t/onshape-bumper-fs/475233) |

<!-- menu: Mete una pieza -->

## Mete un motor de verdad

![Cinco pasos: abrir la app en un ensamble, buscar Kraken, escoger la versión ligera, Insert y clic derecho para favoritos](img/compleinserta-es.png)

1. **Abre la app en un ensamble.** Toca su ícono en el panel de la derecha.
2. **Busca “Kraken”.** También sirve el número de parte que viene en la página de la tienda.
3. **Escoge la ligera.** Si hay una versión **simplified** (simplificada), usa esa. El robot abre más rápido.
4. **Insert.** La mete al ensamble. Algunas piezas traen **Insert and Fasten**, que además la fija en su lugar.
5. **Clic derecho.** Ahí la metes de un jalón o la guardas en favoritos.

> Antes de cortar, compara las medidas importantes con el plano del fabricante. La biblioteca ha tenido errores que ya se corrigieron.

<!-- menu: Otro botón -->

## Agrega un FeatureScript con su enlace

Para los que no vienen en la app. Se agregan a tu cuenta, así que cada quien agrega los suyos. Con la cuenta gratis alcanza.

### Desde su documento

![Tres pasos: abrir el documento con tu cuenta, oprimir Custom features arriba y escoger](img/compleagrega-es.png)

1. **Abre el enlace.** Primero entra a tu cuenta de Onshape.
2. **Custom features.** Es el botón de arriba.
3. **Escoge.** Haz clic en cada función que quieras y cierra con la X.

### Desde tu Part Studio

![Tres pasos: último ícono de la barra, pegar el enlace y escoger la función, que ya queda en la barra](img/compleparte-es.png)

1. **Último ícono de la barra.** Se llama **Add custom features**.
2. **Pega el enlace.** Va en el cuadro de búsqueda.
3. **Escoge.** Haz clic en el documento y luego en la función. Ya queda en tu barra.

### Actualiza o quita

![Guardar una versión antes, clic derecho y Update linked document, y clic derecho en la barra y Remove](img/compleactualiza-es.png)

- **Primero crea una versión.** Así puedes regresar si algo se rompe.
- **Actualiza.** Un ícono azul de eslabones avisa que hay algo nuevo. Clic derecho en la función y **Update linked document**.
- **Quita.** Clic derecho en su ícono de la barra y **Remove**. Las piezas que ya hiciste se quedan.

<!-- menu: Lista -->

## Los que revisamos

![Verde, activo: su autor lo cambió o contestó en 2026. Amarillo, en uso: hay equipos que lo usan, sin cambios. Gris, viejo: última noticia en 2022](img/compleestado-es.png)

| Complemento | Qué hace | Estado | De quién |
|---|---|---|---|
| [Origin Cube](https://cad.onshape.com/documents/321c197a842fc5f1a29e6621/w/fc3cdd5ca7edcd93e02f13cc/e/c66db2b954da7f29d438195a) | Pone un cubo en el origen para unir ahí todas tus piezas | En uso, dic 2026 | FRCDesign.org |
| [Belt & Chain Gen](https://cad.onshape.com/documents/53c0b14cad92676c14e04e97/w/1271c254ccb0a79563210195/e/7394c4a86d8d6c35c9a12041) | Bandas y cadenas sobre tu boceto. Viene del de Joshua Wang | Activo, jul 2026 | FRCDesign.org |
| [Laser Joint](https://cad.onshape.com/documents/578830e4e4b0e65410f9c34e/w/d04a088a0a8ab8361a2aa65c/e/dfd5effddfd7f2ecce4b0246) | Dientes para armar cajas de MDF o acrílico | En uso, 2025 | Arul Suresh |
| [Auto Layout](https://cad.onshape.com/documents/576e01dbe4b0cc2e7f46a55d/w/b7cb6876d1121a6c249f59c7/e/887d6e2324589bfd2058c3e1) | Acomoda piezas planas en una hoja, por grosor | Activo, sep 2026 | Arul Suresh |
| [Kerf Compensation](https://cad.onshape.com/documents/57df36a88f63301089e8ac78/w/d336a806a8a6f0460f7bd440/e/157268905828b0fc910e365b) | Agranda la pieza lo que el láser quema. No lo uses si el taller ya lo hace | Viejo, mar 2022 | Arul Suresh |
| [Prepare to Print](https://cad.onshape.com/documents/3d229481157d09791716a020/w/9b3c175afd3c46f55642ca74/e/1c46aa80ade794cd2ae678d1) | Deja la pieza lista para la impresora 3D | Activo, feb 2026 | JacobGH |
| [3D Printed Mass](https://cad.onshape.com/documents/95c00401c440b44ad8799ef5/w/1f1ebce01a3b8eb6fa102975/e/7f62400703032fab9a7a3320) | Peso real según material, relleno y paredes | En uso, dic 2026 | dydx |
| [Onshape Bumper FS](https://www.chiefdelphi.com/t/onshape-bumper-fs/475233) | Bumpers con número. No hay versión para 2027 | Activo, ene 2026 | UnnaturalTwilight |
| [0xWire](https://cad.onshape.com/documents/25f309aba22b9028cf698573/w/7b9a88fa77d9396009c1bf49/e/c85219609fcc82d9d440ac87) | Dibuja los cables y dice a qué largo cortarlos | En uso, sep 2026 | DDePauw |
| [Extrude Individual, Tube Converter y Fillet All Edges](https://cad.onshape.com/documents/95c00401c440b44ad8799ef5/w/1f1ebce01a3b8eb6fa102975/e/7f62400703032fab9a7a3320) | Barras separadas, tubos perforados y esquinas redondas | En uso, dic 2026 | dydx |
| [Part Lighten](https://cad.onshape.com/documents/028ca8fb10baf53e1f6fce96/w/b1250a450d0ba88f0a8b1811/e/a8b9e45297aac9f5688c871d) | Aligera placas. Está en la carpeta **Lightening Gen** | En uso, abr 2026 | FRC 2471 |

Los dos últimos renglones son los que enseña el curso de FRCDesign. En la app ya hay parecidos: Multi extrude, Robot frame y Robot lighten.

<!-- menu: Seguro -->

## ¿Es seguro?

Un FeatureScript, sí. Una app pide más confianza.

![Bien: solo toca tu Part Studio, no manda nada a su autor y se queda en su versión hasta que actualizas](img/complesi-es.png)

<!-- vista: si -->

- **Un FeatureScript solo toca el Part Studio donde lo usas.** No ve tus otros documentos.
- **No le manda nada a su autor.** Lo peor que hace es ponerlo lento o cambiar esa pieza.
- **No cambia solo.** Se queda en su versión hasta que tú lo actualizas.

![Mal: instalar una app desconocida, aceptar sin leer y actualizar a media temporada](img/compleno-es.png)

<!-- vista: no -->

- **Instalar cualquier app.** Una app sí pide acceso a tus documentos. Instala las de esta página, con tu mentor.
- **Aceptar sin leer.** Antes de autorizar, lee qué pide.
- **Actualizar a media temporada** sin haber creado una versión.

> Para quitarle el permiso a una app: tu cuenta, **My account**, **Applications**, **Revoke**.

<!-- menu: Todavía no -->

## Estos no, o todavía no

![MKCad dice Deprecated, Render Studio hace fotos y no viene en la cuenta escolar, FRCShaper está en beta, y un video viejo](img/completodavia-es.png)

<!-- vista: no -->

- **MKCad.** La biblioteca anterior. La misma app le pone “Deprecated”: ya nadie la cuida.
- **Render Studio.** Hace imágenes bonitas, pero no viene en los planes escolares.
- **FRCShaper.** Extensión del navegador que mete y une piezas. Está en beta: que decida tu mentor.
- **Tutoriales viejos.** Si usan MKCad, la idea sirve, pero busca las piezas en FRCDesignApp.

<!-- menu: Router -->

## Solo si tienes router CNC

Un router corta con una broca que gira y necesita un programa, que se hace con CAM. El láser no necesita nada de esto: le basta un [DXF](../taller/index.md).

![PenguinCAM necesita la configuración de tu máquina; CAM Studio se activa con el código de tu equipo](img/complecam-es.png)

### PenguinCAM | Pocos botones

[Es una app](https://cad.onshape.com/appstore/apps/CAM/6939eaf505d3df4aeac54600) del equipo 6238 para placas y tubos. Pon tu propia configuración: si no, usa la de la máquina de ellos.

### CAM Studio | El de Onshape

Gratis para equipos de FRC. Pide un código que el coach principal ve en su página de FIRST, en **Passwords/Voucher Codes**. Luego, la persona dueña del Classroom del equipo llena [este formulario](https://www.onshape.com/en/education/cam-for-first).

> Antes de cortar: mira el programa en pantalla y córrelo una vez en el aire, sin tocar el material, con un adulto a un lado.

<!-- menu: Sigue -->

## Para seguir

- [Tu primera pieza](../pieza/index.md): la placa de motor, paso a paso.
- [Tu primer ensamble](../ensamble/index.md): junta la placa, el tubo y el motor.
- [Al taller](../taller/index.md): qué archivo pide cada máquina.
- [FRCDesignLib](https://frcdesign.org/resources/frcdesignlib/): cómo instalar la app, de FRCDesign.org. En inglés.
- [Lista de FeatureScripts](https://frcdesign.org/resources/featurescripts/): los que recomienda FRCDesign.org. En inglés.
- [Novedades de la app](https://www.chiefdelphi.com/t/major-update-to-the-frcdesignapp-and-support-for-ftc/524090): septiembre de 2026, en Chief Delphi. En inglés.
- [FeatureScripts nuevos de Alex Kempen](https://www.chiefdelphi.com/t/alexs-featurescripts-2026/525430): Robot frame, Robot lighten y más, octubre de 2026. En inglés.
- [Custom features](https://cad.onshape.com/help/Content/PartStudio/add_custom_features.htm): agregar, actualizar y qué pueden tocar, de Onshape. En inglés.
- [Permisos de las apps](https://cad.onshape.com/help/Content/Plans/my_account_applications.htm): cómo quitarlos, de Onshape. En inglés.
- [Standard content](https://cad.onshape.com/help/Content/Assembly/standard_content.htm): los tornillos de Onshape. En inglés.
- [PenguinCAM 2.0](https://www.chiefdelphi.com/t/penguincam-2-0-full-release/522388): qué hace y qué no, en Chief Delphi. En inglés.

> Revisamos la lista el 31 de diciembre de 2026, en la ayuda de Onshape y en páginas públicas. No probamos cada clic: si un botón cambió de lugar, avísanos.
