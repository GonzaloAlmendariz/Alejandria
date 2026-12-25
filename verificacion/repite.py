"""Rehace los ejemplos con pasos en blanco (:::repite) desde sus datos, y también sus errores previstos."""
import re
from math import ceil, sqrt

from comun import RAIZ

# Por ficha: cuántas filas son datos y, para cada paso, su cuenta. f(d, p): d son los datos y p, los pasos anteriores sin redondear.
CUENTAS = {
    "centro": (4, [lambda d, p: d[1] / d[0], lambda d, p: d[1] - d[2] + d[3], lambda d, p: p[1] / d[0]]),
    "esperanza": (5, [lambda d, p: d[1] * d[2] / d[0], lambda d, p: d[3] * d[4] / d[0], lambda d, p: p[0] + p[1]]),
    "varianzas": (2, [lambda d, p: d[0] - 1, lambda d, p: d[1] / p[0], lambda d, p: sqrt(p[1]), lambda d, p: p[2] / sqrt(d[0])]),
    "covarianza": (4, [lambda d, p: d[1] / (d[0] - 1), lambda d, p: p[0] / sqrt(d[2] * d[3]), lambda d, p: d[2] + d[3] - 2 * p[0]]),
    "fpc": (3, [lambda d, p: 1 - d[1] / d[0], lambda d, p: d[2] / sqrt(d[1]), lambda d, p: p[1] * sqrt(p[0])]),
    "error-estandar": (3, [lambda d, p: 1 - d[1] / d[0], lambda d, p: p[0] * d[2] / d[1], lambda d, p: sqrt(p[1]), lambda d, p: 1.96 * p[2]]),
    "intervalo": (2, [lambda d, p: 1.96 * d[1], lambda d, p: d[0] - p[0], lambda d, p: d[0] + p[0]]),
    "cuanta-gente": (3, [lambda d, p: 1.96**2 * d[0] * (100 - d[0]) / d[1] ** 2, lambda d, p: p[0] / (1 + p[0] / d[2]), lambda d, p: ceil(p[1])]),
    "lista-valores": (3, [lambda d, p: sqrt(d[1] * (1 - d[1]) / d[0]), lambda d, p: 1.96 * p[0], lambda d, p: (d[1] - d[2]) / p[0]]),
    "limite-central": (3, [lambda d, p: sqrt(d[0] / d[1]), lambda d, p: d[2] / p[0], lambda d, p: 1 / p[1] ** 2]),
    "poder": (3, [lambda d, p: d[1] * d[2] / 100, lambda d, p: 0.05 * (d[0] - d[1]), lambda d, p: p[1] / (p[0] + p[1])]),
    "tamano": (4, [lambda d, p: (1.959964 + 0.841621) ** 2 * (d[0] * (100 - d[0]) + d[1] * (100 - d[1])) / (d[0] - d[1]) ** 2, lambda d, p: ceil(p[0] * d[2]), lambda d, p: 2 * p[1], lambda d, p: ceil(p[2] / (d[3] / 100) - 1e-9)]),
    "emd": (3, [lambda d, p: d[2] * (1 - d[2]) * d[1], lambda d, p: d[0] / sqrt(p[0]), lambda d, p: 2.8 * p[1]]),
    "t-no-z": (3, [lambda d, p: d[1] / sqrt(d[0]), lambda d, p: d[2] * p[0]]),
    "ji": (3, [lambda d, p: (d[1] + d[2]) / 2, lambda d, p: d[1] - p[0], lambda d, p: 2 * p[1] ** 2 / p[0] + 2 * p[1] ** 2 / (d[0] - p[0])]),
    "icc": (2, [lambda d, p: d[0] / (d[0] - 1), lambda d, p: p[0] * d[1] / 100, lambda d, p: 1 - p[1]]),
    "deff": (3, [lambda d, p: d[2] - 1, lambda d, p: 1 + p[0] * d[0], lambda d, p: d[1] * d[2] / p[1]]),
    "cuantos-manzana": (2, [lambda d, p: (1 - d[1]) / d[1], lambda d, p: d[0] * p[0], lambda d, p: sqrt(p[1])]),
    "sortear-manzanas": (3, [lambda d, p: d[1] - 1, lambda d, p: 1 + p[0] * d[2], lambda d, p: d[0] * sqrt(p[1])]),
}
# Los errores previstos: (ficha, paso contado desde 0) y la cuenta equivocada de cada línea "si" de ese paso, en su orden.
ERRORES = {
    ("centro", 2): [lambda d, p: (d[1] - d[2]) / (d[0] - 1)],
    ("esperanza", 0): [lambda d, p: d[1] * d[2]], ("esperanza", 1): [lambda d, p: d[3] * d[4]], ("esperanza", 2): [lambda d, p: (p[0] + p[1]) / 2],
    ("varianzas", 1): [lambda d, p: d[1] / d[0]], ("varianzas", 3): [lambda d, p: p[2] / d[0]],
    ("covarianza", 0): [lambda d, p: d[1] / d[0]], ("covarianza", 1): [lambda d, p: p[0] / (d[2] * d[3])], ("covarianza", 2): [lambda d, p: d[2] + d[3], lambda d, p: d[2] + d[3] + 2 * p[0]],
    ("fpc", 0): [lambda d, p: d[1] / d[0]], ("fpc", 2): [lambda d, p: p[1] * p[0]],
    ("error-estandar", 0): [lambda d, p: d[1] / d[0]], ("error-estandar", 1): [lambda d, p: d[2] / d[1]], ("error-estandar", 3): [lambda d, p: 2 * p[3]],
    ("intervalo", 1): [lambda d, p: d[0] - d[1]], ("intervalo", 2): [lambda d, p: d[0] + d[1]],
    ("cuanta-gente", 2): [lambda d, p: p[2] - 1],
    ("lista-valores", 2): [lambda d, p: (d[1] - d[2]) / p[1]],
    ("limite-central", 2): [lambda d, p: 1 / p[1]],
    ("poder", 1): [lambda d, p: 0.05 * d[0]], ("poder", 2): [lambda d, p: p[1] / p[0]],
    ("tamano", 3): [lambda d, p: p[2] * d[3] / 100],
    ("emd", 0): [lambda d, p: d[2] * d[1]], ("emd", 2): [lambda d, p: 1.96 * p[1]],
    ("t-no-z", 1): [lambda d, p: 1.96 * p[0]],
    ("ji", 1): [lambda d, p: d[1] - d[2]], ("ji", 2): [lambda d, p: 2 * p[1] ** 2 / p[0]],
    ("icc", 2): [lambda d, p: 1 - d[1] / 100],
    ("deff", 1): [lambda d, p: 1 + d[2] * d[0]], ("deff", 2): [lambda d, p: d[1] * d[2] * p[1]],
    ("cuantos-manzana", 0): [lambda d, p: d[1] / (1 - d[1])],
    ("sortear-manzanas", 1): [lambda d, p: 1 + d[1] * d[2]], ("sortear-manzanas", 2): [lambda d, p: d[0] * p[1]],
}

num = lambda t: float(re.sub(r"[\[\]%\s]", "", t).replace("−", "-"))
decimales = lambda t: len(re.sub(r"[\[\]%\s]", "", t).partition(".")[2])


def lee(ficha):
    b = re.search(r"^:::repite\n(.*?)^:::$", (RAIZ / "contenido" / "fichas" / f"{ficha}.md").read_text(encoding="utf8"), re.S | re.M)[1]
    filas = [[x.strip() for x in l[2:].split(" | ")] for l in b.splitlines() if l.startswith("- ")]
    errores = [[x.strip() for x in l[3:].split(" | ")] for l in b.splitlines() if l.startswith("si ")]
    holgura = {l[4:].split(" | ")[0].strip(): float(l.split(" | ")[1]) for l in b.splitlines() if l.startswith("tol ")}
    return filas, errores, holgura


def revisa(ficha):
    nd, pasos = CUENTAS[ficha]
    filas, errores, holgura = lee(ficha)
    assert len(filas) == nd + len(pasos), f"{ficha}: {len(filas)} filas"
    nombres = [f[0].split(" :: ")[0] for f in filas]
    assert not {e[0] for e in errores} - set(nombres), f"{ficha}: un error previsto nombra una fila que no existe"
    for c in range(1, len(filas[0])):
        d, p, vistos = [num(f[c]) for f in filas[:nd]], [], []
        for k, cuenta in enumerate(pasos):
            t, n = filas[nd + k][c], nombres[nd + k]
            p.append(cuenta(d, p))
            assert abs(num(t) - p[k]) <= 0.5 * 10 ** -decimales(t) + 1e-9, f"{ficha}, caso {c}, {n}: dice {t} y sale {p[k]}"
            vistos.append(num(t))
            if t.startswith("["):  # quien calcula con lo que ve en la tabla, ya redondeado, también acierta
                tol = holgura.get(n, 0.6 * 10 ** -decimales(t))
                assert abs(cuenta(d, vistos[:k]) - num(t)) <= tol + 1e-9, f"{ficha}, caso {c}, {n}: con lo redondeado sale {cuenta(d, vistos[:k])}"
                suyos = [e for e in errores if e[0] == n]
                assert len(suyos) == len(ERRORES.get((ficha, k), [])), f"{ficha}, {n}: errores sin cuenta"
                for e, mal in zip(suyos, ERRORES.get((ficha, k), [])):
                    v = mal(d, p + [0]) if ficha != "error-estandar" or k != 3 else mal(d, p)
                    assert abs(num(e[c]) - v) <= 0.5 * 10 ** -decimales(e[c]) + 1e-9, f"{ficha}, caso {c}, {n}: el error dice {e[c]} y sale {v}"
                    assert abs(num(e[c]) - num(t)) > tol, f"{ficha}, caso {c}, {n}: el error previsto se acepta"


if __name__ == "__main__":
    hay = {a.stem for a in (RAIZ / "contenido" / "fichas").glob("*.md") if ":::repite" in a.read_text(encoding="utf8")}
    assert hay == set(CUENTAS), f"sin cuentas o sin tabla: {hay ^ set(CUENTAS)}"
    for f in CUENTAS:
        revisa(f)
    print(f"Ejemplos con pasos en blanco: {len(CUENTAS)} fichas, sin diferencias.")
