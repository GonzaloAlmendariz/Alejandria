"""Los problemas gemelos, con todas sus combinaciones de números, rehechos por otro camino: poblaciones armadas a mano, búsqueda y suma directa."""
import json
import subprocess
from itertools import product
from math import sqrt

from comun import RAIZ, cerca

JS = """import { GEMELOS } from "./src/ejercicios/gemelos.mjs";
const todas = (P) => Object.entries(P).reduce((L, [k, v]) => L.flatMap((o) => v.map((x) => ({ ...o, [k]: x }))), [{}]);
console.log(JSON.stringify(Object.fromEntries(GEMELOS.map((g) => [g.id, todas(g.parametros).filter((p) => !g.valido || g.valido(p)).map((p) => { const c = g.calcula(p); return { p, r: g.respuesta(c), tol: g.tol, e: g.errores.map((e) => e.valor(p, c)) }; })]))));"""
salida = subprocess.run(["node", "--input-type=module", "-e", JS], cwd=RAIZ, capture_output=True, text=True, check=True).stdout


def var_media(N, n, S2):
    """Varianza del promedio de n sorteados de N, sumando varianzas y covarianzas de las indicadoras."""
    p, pp = n / N, n * (n - 1) / (N * (N - 1))
    suma2 = (N - 1) * S2  # suma de cuadrados de una población centrada en cero; las parejas suman −suma2
    return (p * (1 - p) * suma2 - (pp - p * p) * suma2) / n**2


def fpc(N, n):
    return sqrt(var_media(N, n, 1) / var_media(10**12, n, 1))


def cuanta(S, e):
    k = 1
    while 1.96 * S / sqrt(k) > e:
        k += 1
    return k


def estratos(W, n, v):
    G = 10**12
    return sqrt(sum((w * sqrt(var_media(G, n, x))) ** 2 for w, x in zip((W, 1 - W), v)))


def reparto(N, S, n):
    """El reparto entero de menor varianza, probándolos todos."""
    return min(range(1, n), key=lambda a: (N[0] * S[0]) ** 2 / a + (N[1] * S[1]) ** 2 / (n - a))


def manzana(c1, c2, rho):
    """El tamaño que da menos soles por entrevista efectiva, en centésimas."""
    return min((b / 100 for b in range(100, 10000)), key=lambda b: (c1 + c2 * b) * (1 + (b - 1) * rho) / b)


def efectiva(w):
    """n entre 1 más el coeficiente de variación de los pesos al cuadrado."""
    m = sum(w) / len(w)
    return len(w) / (1 + sum((x - m) ** 2 for x in w) / len(w) / m**2)


CAMINOS = {
    "gemelo-fpc": fpc, "gemelo-cuanta-gente": cuanta, "gemelo-estratos": estratos, "gemelo-reparto": reparto,
    "gemelo-conglomerados": lambda M, m, v: sqrt(var_media(M, m, v)), "gemelo-cuantos-manzana": manzana, "gemelo-desiguales": efectiva,
    "gemelo-error-estandar": lambda N, n, v: sqrt(var_media(N, n, v)),
}
n = choques = 0
for quien, casos in json.loads(salida).items():
    assert len(casos) >= 5, f"{quien}: solo {len(casos)} combinaciones"
    for x in casos:
        n += 1
        cerca(x["r"], CAMINOS[quien](**x["p"]), 0.51 if quien == "gemelo-reparto" else 0.006 if quien == "gemelo-cuantos-manzana" else 1e-5)
        for a, b in product(range(len(x["e"])), repeat=2):
            choques += a < b and abs(x["e"][a] - x["e"][b]) < x["tol"]
print(f"Problemas gemelos: {n} combinaciones rehechas por otro camino. La app no usa las {choques} en que dos errores dan el mismo número.")
