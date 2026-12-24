"""Utilidades para rehacer con cálculo exacto lo que afirman las fichas."""
import math
import re
import sys
from fractions import Fraction as F
from itertools import combinations
from math import comb, sqrt
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FICHAS = RAIZ / "contenido" / "fichas"
HECHAS = RAIZ / "verificacion" / ".hechas"


def media(a):
    return sum(a, F(0)) / len(a)


def S2(a):
    m = media(a)
    return sum((x - m) ** 2 for x in a) / (len(a) - 1)


def Sxy(a, b):
    ma, mb = media(a), media(b)
    return sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (len(a) - 1)


def muestras(N, n):
    return list(combinations(range(N), n))


def E(valores, pesos=None):
    """Esperanza exacta: promedio simple, o ponderado por probabilidades."""
    valores = list(valores)
    if pesos is None:
        return sum(valores, F(0)) / len(valores)
    return sum((v * p for v, p in zip(valores, pesos)), F(0))


def Phi(z):
    return 0.5 * math.erfc(-z / sqrt(2))


def cerca(a, b, tol=1e-9):
    assert abs(float(a) - float(b)) <= tol, f"{float(a)} no es {float(b)}"


def respuestas(ficha):
    texto = (FICHAS / f"{ficha}.md").read_text(encoding="utf8")
    return [tuple(float(x) for x in m.split()) for m in re.findall(r"^:::respuesta ([-\d. ]*\d)", texto, re.M)]


def comprueba(ficha, *valores):
    """Compara, en orden, cada respuesta escrita en la ficha con el valor recalculado aquí."""
    escritas = respuestas(ficha)
    assert len(escritas) == len(valores), f"{ficha}: tiene {len(escritas)} respuestas y se recalcularon {len(valores)}"
    for (v, *tol), nuevo in zip(escritas, valores):
        t = tol[0] if tol else max(0.0006, abs(v) * 0.004)
        assert abs(v - float(nuevo)) <= t, f"{ficha}: dice {v} y sale {float(nuevo)}"
    with HECHAS.open("a", encoding="utf8") as f:
        f.write(ficha + "\n")


def dice(ficha, *trozos):
    """La ficha contiene literalmente estos números o fórmulas ya comprobados."""
    texto = (FICHAS / f"{ficha}.md").read_text(encoding="utf8")
    for t in trozos:
        assert str(t) in texto, f"{ficha}: no encuentro {t!r}"


if __name__ == "__main__":
    hechas = set(HECHAS.read_text(encoding="utf8").split()) if HECHAS.exists() else set()
    HECHAS.unlink(missing_ok=True)
    faltan = [a.stem for a in sorted(FICHAS.glob("*.md")) if a.stem not in hechas and "\nborrador: true" not in a.read_text(encoding="utf8")]
    print(f"{len(hechas)} fichas con sus respuestas recalculadas." + (f" Sin comprobar: {', '.join(faltan)}" if faltan else ""))
    sys.exit(1 if faltan else 0)
