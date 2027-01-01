"""Convierte cada artículo en Markdown al diseño de Panteras.

Los artículos se escriben en Markdown normal y se leen bien en GitHub.
En el sitio, estos comentarios cambian cómo se ve lo que sigue:
  <!-- menu: Luces -->   nombre corto de la sección en el menú (antes de un ##)
  <!-- vista: pronto --> pone en gris algo que todavía no está listo
  <!-- vista: lista --> vuelve la lista siguiente una lista para palomear
  <!-- vista: leds -->   dibuja la lista o tabla siguiente con otro diseño
  <!-- vista: peligro --> pone en rojo la cita siguiente: mueve el robot o borra trabajo
  <!-- vista: bateria --> calculadora de voltaje con los números de la tabla siguiente
  <!-- vista: multimetro --> pregunta lo que marcó el multímetro y contesta con la tabla siguiente
  <!-- vista: diagnostico --> hace las preguntas de la tabla siguiente, una a la vez
  <!-- vista: robot -->    hace que el dibujo de arriba muestre la tabla siguiente al tocar cada pieza
  <!-- vista: destaca --> antes de un ##, resalta la sección completa
  <!-- vista: tornillo --> botones para escoger un tornillo; su ficha lee las tablas de la página
  <!-- vista: circuito --> lo mismo que robot, con las piezas de la neumática
  <!-- vista: ranura --> calculadora de ranura y pestaña; lee sus números de la tabla siguiente
  <!-- vista: fabrica --> escoge proceso y lámina; su dibujo lee las cuatro tablas de la página
  <!-- vista: detalle --> guarda la tabla siguiente, que repite un dibujo, y la abre al tocar
  <!-- vista: comandos --> antes de un ##, acomoda los bloques de código en dos columnas
Un bloque de código con su nombre en negritas arriba (ver PESTANAS) se junta con el
siguiente, y el sitio muestra solo el que escoge quien lee.
Las imágenes que tienen versión animada (ver FIGS) se reemplazan por ella.
"""
import hashlib
import re
from pathlib import Path
from bs4 import BeautifulSoup, Comment, NavigableString

FIGS = {"dev", "wire", "good", "bad", "appmap", "hurakan", "elevador", "camino", "carrera", "envio", "velocidad", "posicion", "bus", "senal", "busca",
        "medida", "cadena",
        "cualrepo", "robot", "flujogit",
        "voltaje", "ciclo", "levanta", "borne",
        "vuelta", "equipo", "cero", "decide",
        "caida", "mapa", "metro", "canal", "ponchado", "soldadura", "medirvolts", "resistencia",
        "agua", "kraken", "barrera", "placa", "placacorte"}
# dibujo -> archivo donde está; se carga solo en las páginas que lo usan, junto con piezas.js
_TEMAS = {
    "robot.js": "robot2026 robot2027",
    "cables.js": "jalon planea grosor cuatro colores mueve sujetar sujetasi sujetano largos pelado repara rapida cansi canno fallacable antes",
    "can.js": "escuchan corte cablea terminador ohms busqueda sintomascan lucescan compsi compno",
    "baterias.js": "recorrido beak pantalla destino etiqueta levantar terminales fallabateria derrame batsi batno",
    "multimetro.js": "perilla metrosi metrono medidas rangos ol nopuede voltantes volthazlo voltdice ohmnunca ohmhazlo ohmdice",
    "diagnostico.js": "humo sintomas arreglado descarta statusluz tirones",
    "brownout.js": "umbrales caminoohm corrientes fabrica ojos",
    "pits.js": "flujofallas regreso encero roto",
    "primerdia.js": "pdantes pdinstala pdcual pdorden pdsimula pdgira pdlinea pdotra pdenvia pdfallas pdsi pdno",
    "comandos.js": "cmddia cmdgit cmdcompila cmddeploy cmdsube cmdconecta cmdflujo cmdve cmdlog cmdentra cmdteclas cmdusb cmdreplay cmdmenulib cmdmotor cmdlib cmdmapas cmdanios cmdestop cmdfallas cmdnunca cmdprobado cmdterminal",
    "mapas.js": "maabre maproyectos macarpeta maequipo marobots maaprender maherramientas maprueba maviejos maids mamecanismo masimula mamapa27 mafalta maindice maprograma mafalla macorriente maarma macompite",
    "ajuste.js": "ajidea ajsi ajparo ajno ajvuelta ajclase ajboton ajdash ajvel ajpos ajhurakan ajreduccion ajgrafica ajguarda ajunidades",
    "codigo.js": "cotemporadas coeditor codonde26 copiloto26 cooperador26 comueve copuerta conotas codonde25 copiloto25 cooperador25 coauto2 coocelote cocambio coabrir coextra",
    "systemcore.js": "scseis scimagen sccablea sci2c sccadena sccanes scsinradio scapp4 scporque scescritorio scbrown scpantalla scflujo scfalla scsi scno scantes scfalta scyasabe",
    "contribuir.js": "ctbase ctcorrige ctnuevo ctformato ctreglas",
    "tornillos.js": "ficha medir metrico usos barreno llavefloja roscas confunde dedos cabezas largo suma aprietasi aprietano salemal",
    "neumatica.js": "presiones circuito seguro valvulas pide prohibido hub conectaph llenar vaciar fugas manguera teflon lucesph fallasph sceros airemotor inspecciona",
    "radio.js": "radio radiocual radiopuertos radiopuertos1 radiodip radioenergia radiopoe radionunca radioluces radioritmo radiocasa radiomodo radiopractica radioevento radioantes radiofirm radioreinicia radioswitch radioswitchmal radiosi radiono camaras camvolts camlime camorange campoe camsi camno",
    "componentes.js": "indicepiezas pdhpartes pdhbajos pdherror tiposfusible meterbreaker luzcanal luzpdh cancodercable iman luzcancoder pigeoncable pigeonmide luzpigeon pigeonlugar tbepartes tbesenal tbeconecta tbeno wagotipos wagousa wagosi wagono led2026 led2027 ledno redpuertos",
    "basico.js": "palabras lavuelta partes cortado doscables corto elbreaker quema cuidasi cuidano",
    "conectores.js": "cualva herramienta powerpole unepp sccables sueldaono soldar calorquema prueba aguanta confsi confno",
    "motores.js": "cual krakenofalcon neocual conectakraken conectaspark atornillaflex lucestalon lucesspark limites neolimite motores27",
    "onshape.js": "rutaonshape rutaclases",
    "onshapecuenta.js": "cuentaque cuentaplanes cuentapide cuentamentor cuentapantalla cuentapestanas cuentamover cuentateclas cuentacelsi cuentacelno cuentalento cuentaidioma",
    "onshapepieza.js": "piezaidea piezaplano piezakraken piezaboceto piezacolores piezagrosor piezapeso piezavar piezatabla piezaestudio piezaerrores piezapractica",
    "onshapeensamble.js": "ensambleidea ensamblepasos ensamblemates ensambletopes ensamblepunto ensamblevoltea ensamblesi ensambleno ensamblechoque ensambleroto",
    "onshapeequipo.js": "equipodocs equipoporque equipolayout equiposiempre equipoaveces equiponunca equipoorigen equipocero equipoorden equipoversion equipoactualiza equipocuando equipoatras equipomedidas equipousala equiponombre equiponombresi equiponombreno equiporapido equipolimites equiporevisa equiporobots",
    "onshapecomplementos.js": "completipos compleinstala completrae complequiero compleinserta compleagrega compleparte compleactualiza compleestado complesi compleno completodavia complecam",
    "onshapetaller.js": "tallerarchivos tallerlaser tallerdxf tallerlamina tallerflange tallerimprime tallerplano tallerpapel tallercompras tallermodelo tallerantes",
    "fabrica.js": "fbguias fbmedidas fbtol fbfuentes fbprueba",
    "barrenos.js": "hoorilla hotamanos homedidas hoplaca hosepara hopatron houno horemache hoagarre hobalero holaser horima hopresion hotira horosca hodelgada homicras hogeneral hocentros",
    "laser.js": "laplaca lagrueso lafallas latornillo laerror lakerf laquien lahoja laranura laconica labalero laroscar laalea ladxf lapregunta lallega",
    "lamina.js": "doceja dodado dobarras domat doradio doradmat dolinea dohuevo doranura doalivio dorasga docanal dochoca dopliega doexacto doagrupa dofibra doregresa doplana doonshape",
    "mdf.js": "mdnunca mdgemelos mdtres mdgrueso mdkerf mdcompensa mdtiras mdranura mdajuste mddist mdreglas mdesquina mdtornillo mdlimpia mdtrampa mdarma mdpotencia mdorden mdsolo mdbisagra mdmaterial",
    "impresion.js": "imtotal imholgura imchico imsuma imunavez imtornillos iminserto imcaja imtuerca imjala imescuadra imparedes imgrueso imforma impie imtiras imprueba imsujeta imcalor implastico imcuida",
    "seguridad.js": "sggas sgfuego sgotros sgplastico sgentra sgcorte sgapaga sgojos sgguantes sgmetal sgdobla sgpolvo sgimprime sgrobot",
    "sensores.js": "cualsensor olvida volts candi conectalimit letras ledcable cuantosleds tiraled sensorsi sensorno",
}
PIEZAS = {n: f for f, ns in _TEMAS.items() for n in ns.split()}
# el mismo nombre en dos lugares pondría el dibujo de otra página: que no compile
if repetidos := [n for ns in _TEMAS.values() for n in ns.split() if n in FIGS or sum(n in x.split() for x in _TEMAS.values()) > 1]:
    raise ValueError(f"Drawing name used twice: {sorted(set(repetidos))}")
FIGS |= PIEZAS.keys()
# dibujos de figuras.js con otro acomodo en el celular (formas.js)
FORMAS = set("levanta borne voltaje cero vuelta equipo decide camino carrera envio velocidad posicion senal hurakan dev wire cualrepo flujogit elevador robot good bad".split())
DROP = {"plugs", "banner"}           # el sitio ya dibuja estas de otra forma
HALF = {"good", "bad", "appmap", "leds"}   # ocupan media página
# nombre en negritas -> (grupo, opción); el mismo comando para dos sistemas o dos controladores
PESTANAS = {"Windows": ("so", "win"), "Mac y Linux": ("so", "mac"), "Mac and Linux": ("so", "mac"),
            "roboRIO, 2026": ("robot", "rio"), "Systemcore, 2027": ("robot", "sys")}


def on_config(config):
    """Cambia la dirección de los css y js cuando cambian, para que nadie vea una copia vieja."""
    data = b"".join(f.read_bytes() for f in sorted(Path(__file__).parent.glob("theme/assets/*.*s*")) if f.suffix in (".css", ".js"))
    config.extra["v"] = hashlib.sha1(data).hexdigest()[:8]
    return config


def on_page_content(html, page, config, files):
    soup = BeautifulSoup(html, "html.parser")
    new = lambda name, cls=None, **a: soup.new_tag(name, attrs={**({"class": cls} if cls else {}), **a})

    def figure(img):
        name = re.sub(r"(-(es|en))?\.\w+$", "", img["src"].split("/")[-1])
        if name in DROP:
            return None
        fig = new("figure", **{"data-name": name})
        if name in FIGS:
            box = new("div", "scroll " + name + (" dib" if name in PIEZAS else ""))
            box.append(new("svg", **{"data-fig": name, "role": "img", "aria-label": img.get("alt", "")}))
            ns = new("noscript"); ns.append(img.extract()); box.append(ns)
            fig.append(box)
        else:
            fig.append(img.extract())
        return fig

    sections = [{"id": None, "menu": "", "cls": "", "nodes": []}]
    menu = vista = pest = None
    for n in list(soup.contents):
        if isinstance(n, Comment):
            m = re.match(r"\s*(menu|vista):\s*(.+?)\s*$", n)
            if m and m[1] == "menu": menu = m[2]
            elif m: vista = m[2]
            continue
        if isinstance(n, NavigableString):
            continue
        n.extract()
        if n.name == "h2":
            if pest: sections[-1]["nodes"].append(pest[1])
            sections.append({"id": n.get("id"), "menu": menu or n.get_text(), "cls": vista or "", "nodes": [n]})
            menu = vista = pest = None
            continue
        nodes = sections[-1]["nodes"]
        if pest:
            if n.name == "pre" or n.find("pre"):
                (grupo, valor), rotulo = pest
                previo = nodes[-1] if nodes else None
                if previo is None or previo.get("data-grupo") != grupo or previo.find(attrs={"data-opcion": valor}):
                    previo = new("div", "pestanas", **{"data-grupo": grupo}); nodes.append(previo)
                caja = new("div", **{"data-opcion": valor}); caja.append(rotulo); caja.append(n); previo.append(caja)
                pest = None
                continue
            nodes.append(pest[1]); pest = None
        if n.name == "p":
            kids = [c for c in n.contents if str(c).strip()]
            if len(kids) == 1 and getattr(kids[0], "name", None) == "strong" and kids[0].get_text() in PESTANAS:
                pest = PESTANAS[kids[0].get_text()], n
                continue
            if len(kids) == 1 and getattr(kids[0], "name", None) == "img":
                n = figure(kids[0])
                if n is None: continue
            elif len(kids) == 1 and kids[0].name == "a" and re.match(r"(Read this page in|Leer esta página en)", kids[0].get_text()):
                continue      # el sitio ya tiene el botón de idioma
            elif nodes and nodes[-1].name == "figure" and not nodes[-1].find("figcaption"):
                n.name = "figcaption"; nodes[-1].append(n); continue
        if vista:
            n["data-vista"] = vista; vista = None
        if n.name == "ol":
            items = n.find_all("li", recursive=False)
            for i, li in enumerate(items, 1):
                num = new("span", "n"); num.string = str(i)
                first = next((c for c in li.contents if str(c).strip()), None)
                if getattr(first, "name", None) == "strong":
                    first.name = "h3"; first.string = first.get_text().rstrip("."); first.insert(0, num)
                    p = new("p"); [p.append(c.extract()) for c in list(first.next_siblings)]; li.append(p)
                    n["class"] = "steps"
                else:
                    d = new("div"); [d.append(c.extract()) for c in list(li.contents)]; li.extend([num, d]); n["class"] = "nums"
        if n.name == "ul" and "data-vista" not in n.attrs:
            items = n.find_all("li", recursive=False)
            if items and all(re.match(r"<a [^>]*>.*?</a>:", li.decode_contents().strip()) for li in items):
                n["class"] = "ln"
                for li in items:
                    a = li.find("a"); d = new("span", "mut")
                    [d.append(c.extract()) for c in list(a.next_siblings)]
                    if isinstance(d.contents[0], NavigableString): d.contents[0].replace_with(d.contents[0].lstrip(": "))
                    li.append(d)
        if n.name == "table" and "data-vista" not in n.attrs:
            w = new("div", "scroll tabla"); w.append(n); n = w
        nodes.append(n)
    if pest: sections[-1]["nodes"].append(pest[1])

    out = BeautifulSoup("", "html.parser")
    name = lambda n: n.get("data-name") or n.get("data-vista") or ""
    for k, s in enumerate(sections):
        if k == 0:
            box = new("header", "portada")
        else:
            box = new("section", s["cls"] or None, id=s["id"]); del s["nodes"][0]["id"]
        lead, blocks = [], []
        for n in s["nodes"]:
            if n.name == "h3":
                if "|" in n.get_text():
                    a, b = n.get_text().split("|", 1); n.string = b.strip()
                    big = new("span", "big"); big.string = a.strip(); n.insert(0, big)
                d = new("div"); d.append(n); blocks.append(d)
            elif blocks: blocks[-1].append(n)
            else: lead.append(n)
        halves = []
        while lead and name(lead[-1]) in HALF: halves.insert(0, lead.pop())
        [box.append(n) for n in lead]
        if halves:
            g = new("div", "g2"); [g.append(h) for h in halves]
            if len(halves) == 1 and blocks:
                side = new("div", "lado"); [side.append(b) for b in blocks[:2]]; blocks = blocks[2:]; g.append(side)
            box.append(g)
        run = []
        def flush():
            if run:
                g = new("div", "g par" if s["cls"] == "comandos" else "g tres" if len(run) in (3, 6) else "g"); [g.append(b) for b in run]; box.append(g); run.clear()
        for b in blocks:
            if b.find("table") or (b.find("pre") and s["cls"] != "comandos") or b.find("figure") or len(b.get_text()) > 900:
                flush(); b["class"] = "ancho"; box.append(b)
            else: run.append(b)
        flush()
        out.append(box)
    figs = {e["data-fig"] for e in out.select("svg[data-fig]")}
    dib = {PIEZAS[n] for n in figs if n in PIEZAS}
    if any(f.startswith("onshape") for f in dib): dib.add("onshape.js")     # sus piezas comunes; por orden va antes que las demás
    page.meta["dibujos"] = (["formas.js"] if figs & FORMAS else []) + (["piezas.js", *sorted(dib)] if dib else [])
    if out.select_one('[data-vista="articulos"]'):   # las tarjetas del inicio
        page.meta["dibujos"] = ["piezas.js", "portada.js"]
    page.meta["secciones"] = [(s["id"], s["menu"]) for s in sections[1:]]
    return str(out)
