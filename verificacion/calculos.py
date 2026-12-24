"""Los cálculos ajenos con un error (:::calculo): cada igualdad escrita se cumple, y el error y su corrección dan lo que se dice."""
import re
from math import sqrt

from comun import FICHAS, cerca


def python(tex):
    t = tex.replace(r"\,", "").replace(r"\times", "*").replace("^", "**")
    return re.sub(r"\\sqrt\{([^{}]*)\}", r"sqrt(\1)", t)


n = 0
for a in sorted(FICHAS.glob("*.md")):
    for bloque in re.findall(r"^:::calculo \d+\n(.*?)^:::$", a.read_text(encoding="utf8"), re.S | re.M):
        n += 1
        for cuenta in re.findall(r"\$([^$]*=[^$]*)\$( %)?", bloque):
            izquierda, derecha = python(cuenta[0]).split("=")
            decimales, sale = len(derecha.partition(".")[2]), eval(izquierda)
            # "50/200 = 25 %" se escribe en porcentaje, y "0.70 × 25 + 0.30 × 60 = 35.5 %" ya lo está.
            veces = 100 if cuenta[1] and sale < 1 else 1
            # Cada línea parte del número redondeado de la anterior.
            assert abs(sale * veces - float(derecha)) <= 0.0101 + 0.51 * 10**-decimales * (decimales < 2), f"{a.stem}: {cuenta[0]} sale {sale * veces}"

# El resultado de quien se equivocó y el correcto, sin redondear en el camino.
for sale, dice in [
    (1.96 * sqrt(0.6 * 225 / 90 + 0.4 * 400 / 60), 4.00), (1.96 * sqrt(0.36 * 225 / 90 + 0.16 * 400 / 60), 2.75),
    (2.8 * sqrt(225 / 600), 1.71), (2.8 * sqrt(225 / 300 + 225 / 300), 3.43),
    (100 * 7 / 30, 23), (100 * 5 / 30, 17),
    (80000 * 230 / 500, 36800), (80000 * (0.7 * 50 / 200 + 0.3 * 180 / 300), 28400),
    (1.96 * 0.6 * 0.75, 0.88), (1.96 * 0.6 * sqrt(0.75), 1.02),
]:
    cerca(sale, dice, 0.5 if dice > 10 else 0.0051)
print(f"Cálculos con un error: {n}, con sus líneas y correcciones rehechas.")
