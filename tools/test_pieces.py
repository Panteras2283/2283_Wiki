#!/usr/bin/env python3
"""Writes the test pieces of docs/fabricacion/prueba: DXF and SVG for the laser, STL for the 3D printer.

  python3 tools/test_pieces.py

Everything is in millimetres and 1:1. Nothing is compensated here. Cut kerf and ranuras with the
laser compensation off; the shop cuts balero-metal to size, with its own compensation.
To change a size, change the lists below and run it again. Uses only the standard library.
"""
import math
import struct
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "docs/fabricacion/prueba"
SLOTS = {3: [2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4], 6: [5.0, 5.2, 5.4, 5.6, 5.8, 6.0, 6.2]}  # drawn width, without the kerf
BEARING_LASER = [28.45, 28.50, 28.55, 28.60]   # 1.125" bearing, metal plate
BEARING_PRINT = [28.55, 28.65, 28.75, 28.85]   # 1.125" bearing, printed
BEARING_608 = [22.0, 22.1, 22.2, 22.3]         # 608 bearing, printed
HEX_PRINT = [12.8, 12.9, 13.0, 13.1, 13.2, 13.3]  # 1/2" hex shaft, across flats, printed
SHAFT = 10.0                                   # printed shaft and its holes: how much total gap you need
GAPS = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5]


# ---- 2D: each cut is one closed shape (or one line), never drawn twice
def rect(x, y, w, h):
    return ("poly", [(x, y), (x + w, y), (x + w, y + h), (x, y + h)])


def dots(x, y, n, r):
    """n small holes side by side: they say which hole is which without any text."""
    return [("circle", (x + (i - (n - 1) / 2) * r * 5, y), r) for i in range(n)]


def kerf():
    """10 strips of 10 mm in a window of 100 mm: 11 cuts. Push them to one side, measure the gap, divide by 11."""
    lines = [("line", (10 + 10 * i, 10), (10 + 10 * i, 40)) for i in range(1, 10)]
    return [*lines, rect(10, 10, 100, 30), rect(0, 0, 120, 50)]


def slots(t):
    """Seven slots to try the real sheet in. The round hole marks the end with the narrowest."""
    step, shapes = t + 9, [("circle", (6 + t / 2, 24), t / 2)]
    for i, w in enumerate(SLOTS[t]):
        cx = 12 + t + step * (i + .5)
        shapes.append(rect(cx - w / 2, 12, w, 24))
    return [*shapes, rect(0, 0, 18 + t + step * len(SLOTS[t]), 48)]


def bearing():
    shapes = []
    for i, d in enumerate(BEARING_LASER):
        cx = 27 + 42 * i
        shapes += [("circle", (cx, 34), d / 2), *dots(cx, 9, i + 1, 2)]
    return [*shapes, rect(0, 0, 180, 60)]


def dxf(shapes):
    out = ["0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSUNITS", "70", "4", "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES"]
    for kind, *d in shapes:
        if kind == "circle":
            (x, y), r = d
            out += ["0", "CIRCLE", "8", "CUT", "10", f"{x:.4f}", "20", f"{y:.4f}", "30", "0.0", "40", f"{r:.4f}"]
        elif kind == "line":
            (x, y), (u, v) = d
            out += ["0", "LINE", "8", "CUT", "10", f"{x:.4f}", "20", f"{y:.4f}", "30", "0.0", "11", f"{u:.4f}", "21", f"{v:.4f}", "31", "0.0"]
        else:
            out += ["0", "POLYLINE", "8", "CUT", "66", "1", "70", "1", "10", "0.0", "20", "0.0", "30", "0.0"]
            for x, y in d[0]:
                out += ["0", "VERTEX", "8", "CUT", "10", f"{x:.4f}", "20", f"{y:.4f}", "30", "0.0"]
            out += ["0", "SEQEND", "8", "CUT"]
    return "\n".join([*out, "0", "ENDSEC", "0", "EOF", ""])


def svg(shapes):
    w, h = shapes[-1][1][2]
    body = ""
    for kind, *d in shapes:  # SVG counts downwards: y is flipped
        if kind == "circle":
            body += f'<circle cx="{d[0][0]:.3f}" cy="{h - d[0][1]:.3f}" r="{d[1]:.3f}"/>'
        elif kind == "line":
            body += f'<path d="M{d[0][0]:.3f} {h - d[0][1]:.3f}L{d[1][0]:.3f} {h - d[1][1]:.3f}"/>'
        else:
            body += '<path d="M' + "L".join(f"{x:.3f} {h - y:.3f}" for x, y in d[0]) + 'z"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}mm" height="{h}mm" viewBox="0 0 {w} {h}">'
            f'<g fill="none" stroke="#f00" stroke-width="0.1">{body}</g></svg>\n')


# ---- 3D: triangles of closed solids. The slicer joins solids that overlap
def box(x, y, z, w, d, h):
    p = [(x + a * w, y + b * d, z + c * h) for c in (0, 1) for b in (0, 1) for a in (0, 1)]
    quads = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    return [tri for a, b, c, d_ in quads for tri in ((p[a], p[b], p[c]), (p[a], p[c], p[d_]))]


def plate(holes, cell, h, hexagon=False, n=96):
    """A plate made of square cells, each one with its hole. n points around: 96 lands on the corners of both square and hexagon."""
    tris = []
    for i, d in enumerate(holes):
        cx, cy, half, edge, ring = cell * (i + .5), cell / 2, cell / 2, [], []
        for k in range(n):
            a = 2 * math.pi * k / n
            c, s = math.cos(a), math.sin(a)
            r = half / max(abs(c), abs(s))
            edge.append((cx + r * c, cy + r * s))
            r = d / 2 / (math.cos((a + math.pi / 6) % (math.pi / 3) - math.pi / 6) if hexagon else 1)
            ring.append((cx + r * c, cy + r * s))
        for k in range(n):
            m = (k + 1) % n
            a, b, c, e = edge[k], edge[m], ring[m], ring[k]
            tris += [((*a, h), (*b, h), (*c, h)), ((*a, h), (*c, h), (*e, h)), ((*b, 0), (*a, 0), (*c, 0)), ((*c, 0), (*a, 0), (*e, 0)),
                     ((*e, 0), (*e, h), (*c, h)), ((*e, 0), (*c, h), (*c, 0))]
            side = (k + n // 8) % n // (n // 4)  # 0 right, 1 back, 2 left, 3 front
            if side in (1, 3) or (side == 0 and i == len(holes) - 1) or (side == 2 and i == 0):  # no wall between cells
                tris += [((*a, 0), (*b, 0), (*b, h)), ((*a, 0), (*b, h), (*a, h))]
    return tris


def bumps(cells, cell, h):
    return [t for i in range(len(cells)) for k in range(i + 1) for t in box(cell * (i + .5) + (k - i / 2) * 2 - .6, 1.2, h - .4, 1.2, 1.2, 1)]


def cylinder(cx, cy, d, h, n=128):
    pts = [(cx + d / 2 * math.cos(2 * math.pi * k / n), cy + d / 2 * math.sin(2 * math.pi * k / n)) for k in range(n)]
    tris = []
    for a, b in zip(pts, pts[1:] + pts[:1]):
        tris += [((cx, cy, 0), (*b, 0), (*a, 0)), ((cx, cy, h), (*a, h), (*b, h)), ((*a, 0), (*b, 0), (*b, h)), ((*a, 0), (*b, h), (*a, h))]
    return tris


def stl(tris, name):
    edges = {}
    key = lambda p: tuple(round(v, 5) for v in p)
    for t in tris:
        for a, b in zip(t, t[1:] + t[:1]):
            edges[key(a), key(b)] = edges.get((key(a), key(b)), 0) + 1
    open_edges = [e for e, n in edges.items() if edges.get((e[1], e[0])) != n]
    assert not open_edges, f"{name} is not closed: {len(open_edges)} edges"
    data = struct.pack("<80sI", name.encode(), len(tris))
    for a, b, c in tris:
        u, v = [b[i] - a[i] for i in range(3)], [c[i] - a[i] for i in range(3)]
        m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
        q = math.sqrt(sum(x * x for x in m)) or 1
        data += struct.pack("<12fH", *(x / q for x in m), *a, *b, *c, 0)
    return data


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, shapes in {"kerf": kerf(), "ranuras-3mm": slots(3), "ranuras-6mm": slots(6), "balero-metal": bearing()}.items():
        (OUT / f"{name}.dxf").write_text(dxf(shapes), encoding="ascii", newline="\n")
        (OUT / f"{name}.svg").write_text(svg(shapes), encoding="utf-8", newline="\n")
    holes = [SHAFT + g for g in GAPS]
    (OUT / "holgura-impresa.stl").write_bytes(stl(plate(holes, 18, 8) + bumps(holes, 18, 8) + cylinder(9, 30, SHAFT, 20), "gap test"))
    for name, sizes, cell, hexagon in (("balero-impreso", BEARING_PRINT, 38, False), ("balero-608", BEARING_608, 30, False), ("hexagonal", HEX_PRINT, 22, True)):
        (OUT / f"{name}.stl").write_bytes(stl(plate(sizes, cell, 8, hexagon) + bumps(sizes, cell, 8), name))
    print(*(f"{p.name}: {p.stat().st_size} bytes" for p in sorted(OUT.iterdir())), sep="\n")


if __name__ == "__main__":
    main()
