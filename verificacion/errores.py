"""Rehace cada error previsto de los problemas (:::si) con la cuenta equivocada que dice su explicación.

Las cuentas están en errores.txt, una por línea: ficha, número del problema, valor = cuenta.
Si la cuenta es un solo número, tiene que estar escrito en otra parte de la ficha."""
import math
import re

from comun import FICHAS, Phi


def media(*a):
    return sum(a) / len(a)


def varp(*a):
    """Varianza dividiendo entre n."""
    return sum((x - media(*a)) ** 2 for x in a) / len(a)


def S2(*a):
    """Varianza dividiendo entre n − 1."""
    return varp(*a) * len(a) / (len(a) - 1)


def pend(x, y):
    """Pendiente de la recta de y con x."""
    return sum((p - media(*x)) * (q - media(*y)) for p, q in zip(x, y)) / (varp(*x) * len(x))


def logis(z):
    return 1 / (1 + math.exp(-z))


def encoge(r, n):
    """Peso del promedio de un grupo de n con correlación r."""
    return n * r / (1 + (n - 1) * r)


AYUDAS = {**{k: getattr(math, k) for k in ("sqrt", "exp", "log", "ceil", "comb")}, "sum": sum, "Phi": Phi, "varp": varp, "S2": S2, "pend": pend, "logis": logis, "encoge": encoge}


def previstos():
    """{(ficha, problema, valor): la ficha sin ese bloque}"""
    r = {}
    for a in sorted(FICHAS.glob("*.md")):
        t = a.read_text(encoding="utf8")
        m = re.search(r"^## Problemas\n(.*?)(?=^## |\Z)", t, re.S | re.M)
        for k, p in enumerate(re.split(r"^### ", m[1], flags=re.M)[1:] if m else [], 1):
            for b in re.finditer(r"^:::si (\S+).*?^:::$", p, re.S | re.M):
                r[(a.stem, k, b[1])] = t.replace(b[0], "")
    return r


hay, cuentas, fallas = previstos(), {}, []
for linea in (FICHAS.parent.parent / "verificacion" / "errores.txt").read_text(encoding="utf8").splitlines():
    if not linea.strip():
        continue
    quien, cuenta = linea.split(" = ", 1)
    ficha, k, valor = quien.split()
    clave = (ficha, int(k), valor)
    cuentas[clave] = cuenta
    if clave not in hay:
        fallas.append(f"{quien}: la ficha ya no tiene ese error previsto")
        continue
    decimales = len(valor.partition(".")[2])
    sale = float(eval(cuenta, {"__builtins__": {}}, AYUDAS))
    if abs(sale - float(valor)) > 0.51 * 10**-decimales:
        fallas.append(f"{quien}: con {cuenta} sale {sale:.6g}")
    if re.fullmatch(r"-?[\d.]+", cuenta) and not re.search(rf"(?<![\d.]){re.escape(cuenta.lstrip('-'))}(?![\d]|\.\d)", hay[clave].replace("\u202f", "").replace("−", "-")):
        fallas.append(f"{quien}: {cuenta} no está en otra parte de la ficha; escribe la cuenta de la que sale")
fallas += [f"{' '.join(map(str, c))}: falta su cuenta en verificacion/errores.txt" for c in hay if c not in cuentas]
assert not fallas, "\n" + "\n".join(fallas)
print(f"Errores previstos: {len(hay)} salen de la cuenta que dice su explicación.")
