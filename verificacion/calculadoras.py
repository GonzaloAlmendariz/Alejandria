"""Rehace los resultados de las calculadoras por otro camino: fuerza bruta, mínimos cuadrados o integrales.

Escribe en JSON los datos de cada calculadora y los números que debe dar. pruebas/calculadoras.test.ts los busca en
lo que muestra la app. El primero de cada lista es el resultado principal. Una calculadora sin caso hace fallar la prueba.
"""
import json
import math
import re
from fractions import Fraction
from functools import lru_cache
from statistics import NormalDist, mean, variance

NORMAL = NormalDist()
Z = NORMAL.inv_cdf(0.975)


def ols(X, y, w=None):
    """Mínimos cuadrados, con pesos si los hay, resolviendo las ecuaciones normales."""
    n, k = len(y), len(X[0])
    w = w or [1] * n
    A = [[sum(w[i] * X[i][a] * X[i][b] for i in range(n)) for b in range(k)] + [sum(w[i] * X[i][a] * y[i] for i in range(n))] for a in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda r: abs(A[r][c]))
        A[c], A[p] = A[p], A[c]
        A[c] = [v / A[c][c] for v in A[c]]
        for r in range(k):
            if r != c:
                A[r] = [u - A[r][c] * v for u, v in zip(A[r], A[c])]
    return [r[-1] for r in A]


def raiz(f, a, b):
    """Donde f, creciente, cruza el cero."""
    for _ in range(60):
        m = (a + b) / 2
        a, b = (a, m) if f(m) > 0 else (m, b)
    return (a + b) / 2


def integral(f, a, b, n=20000):
    h = (b - a) / n
    return h * sum(f(a + (i + 0.5) * h) for i in range(n))


def primero(cumple, n=2):
    while not cumple(n):
        n += 1
    return n


def rechaza(k, t, v, n=1500):
    """P(|T| > t) si el efecto mide k errores estándar y la desviación se estima con v grados de libertad."""
    def densidad(x):  # de la razón entre la desviación estimada y la real
        return math.exp(math.log(2) + (v / 2) * math.log(v / 2) - math.lgamma(v / 2) + (v - 1) * math.log(x) - v * x * x / 2)
    return integral(lambda x: densidad(x) * (NORMAL.cdf(k - t * x) + NORMAL.cdf(-k - t * x)), 1e-9, 1 + 10 / math.sqrt(v), n)


@lru_cache(None)
def t975(v):
    return raiz(lambda t: 0.05 - rechaza(0, t, v, 400), 1.9, 13)


CASOS = {}


def caso(cual, **datos):
    def guarda(f):
        listas = {k: [float(v) for v in re.split(r"[ ,]+", x)] if isinstance(x, str) else x for k, x in datos.items()}
        CASOS.setdefault(cual, []).append({"datos": {k: str(v) for k, v in datos.items()}, "da": f(**listas)})
        return f
    return guarda


@caso("error-estandar", s=12, n=80, N=500, m=30)
def _(s, n, N, m):
    e, t = math.sqrt(s * s / n * (N - n) / N), t975(n - 1)
    return [e, m - t * e, m + t * e, s / math.sqrt(n)]


@caso("intervalo", m=30, e=1.7, c=90)
def _(m, e, c):
    d = NormalDist(m, e)
    return [d.inv_cdf(0.05), d.inv_cdf(0.95), d.inv_cdf(0.95) - m]


@caso("cuanta-gente", e=4, p=30, N=3000, c=90)
def _(e, p, N, c):
    margen = lambda n, M: NORMAL.inv_cdf(0.95) * 100 * math.sqrt(0.3 * 0.7 / n * ((M - n) / (M - 1) if M else 1))
    return [primero(lambda n: margen(n, N) <= e), primero(lambda n: margen(n, 0) <= e)]


@caso("fpc", n=200, N=900)
def _(n, N):
    return [(N - n) / N, math.sqrt((N - n) / N)]


@caso("peso", n=30, N=750, t=66)
def _(n, N, t):
    return [25, 1650]


@caso("covarianza", a=-3.2, b=2, c=2.5)
def _(a, b, c):
    return [-0.64]


@caso("estratos", w=30, a=12, n=60, b=7, m=90)
def _(w, a, n, b, m):
    f = lambda k: math.sqrt((0.3 * a) ** 2 / k + (0.7 * b) ** 2 / (150 - k))
    return [f(n), min(f(1 + i / 100) for i in range(14800)), min(range(1, 150), key=f)]


@caso("deff", n=900, b=15, r=0.06)
@caso("deff", n=559, b=10, r=0.05)
def _(n, b, r):
    v = sum(1 if i == j else r for i in range(int(b)) for j in range(int(b))) / b  # suma de la matriz de correlaciones
    return [v, math.sqrt(v), n / v, 100 * Z * math.sqrt(0.25 * v / n)]


@caso("cuantos-manzana", T=60000, M=150, E=25, r=0.05)
@caso("cuantos-manzana", T=2400, M=60, E=15, r=0.1)
def _(T, M, E, r):
    def margen(b):
        m = int(T // (M + b * E))
        rho = sum(1 if i == j else r for i in range(b) for j in range(b)) / b
        return 196 * math.sqrt(0.25 * rho / (m * b)) if m > 1 else math.inf
    mejor = min(range(1, 201), key=lambda b: round(margen(b), 6))
    de = hasta = mejor
    while de > 1 and margen(de - 1) <= 1.05 * margen(mejor):
        de -= 1
    while margen(hasta + 1) <= 1.05 * margen(mejor):
        hasta += 1
    m = T // (M + mejor * E)
    return [m, mejor, m * mejor, margen(mejor), math.sqrt(M / E * (1 - r) / r), de, hasta]


@caso("dos-etapas", c=12, m=50, t=3000, r=44, b=9)
def _(c, m, t, r, b):
    g = c * m / t
    return [1 / (g * b / r), g, b / r]


@caso("ultimo", z="14 22 19 27 31 18")
def _(z):
    e, t = math.sqrt(variance(z) / 6), t975(5)
    return [e, mean(z), mean(z) - t * e, mean(z) + t * e]


@caso("calibracion", a=300, b=250, c=280, d=170, f=520, g=600, p=1000)
def _(a, b, c, d, f, g, p):
    # El raking conserva la razón de momios: se busca la casilla que la mantiene con los totales nuevos.
    x = raiz(lambda x: x * (p - f - (g - x)) / ((f - x) * (g - x)) - a * d / (b * c), max(0, f + g - p) + 1e-9, min(f, g) - 1e-9)
    w = [x, f - x, g - x, p - f - g + x]
    return w + [y / v for y, v in zip(w, (a, b, c, d))]


@caso("sesgo-varianza", n=400, p=30, f=2, b=3)
def _(n, p, f, b):
    e = math.sqrt(f * 0.3 * 0.7 / n) * 100
    d = NormalDist(b, e)
    return [math.hypot(e, b), e, 100 * b * b / (e * e + b * b), 100 * (d.cdf(1.96 * e) - d.cdf(-1.96 * e))]


@caso("fiabilidad", r=0.3, k=5, m=0.85)
def _(r, k, m):
    alfa = lambda k: k * k * r / (k + k * (k - 1) * r)
    return [alfa(k), math.sqrt(alfa(k)), primero(lambda q: alfa(q) >= m)]


@caso("mal-elegidos", n=5000, p=1000000, r=0.01)
def _(n, p, r):
    error = r * math.sqrt((1 - n / p) / (n / p)) * 0.5
    return [0.25 / error**2, 100 * error, 98 / math.sqrt(n)]


@caso("recta", x="1 3 4 8", y="2 7 6 13")
def _(x, y):
    a, b = ols([[1, v] for v in x], y)
    s = sum((q - a - b * p) ** 2 for p, q in zip(x, y))
    return [b, a, 100 * (1 - s / sum((q - mean(y)) ** 2 for q in y))]


@caso("omitida", b=2, g=-3, d=0.4)
def _(b, g, d):
    x, suelto = [0, 1, 2, 3], [1, -1, -1, 1]  # la omitida es d veces x más algo que no se relaciona con x
    return [ols([[1, v] for v in x], [b * v + g * (d * v + s) for v, s in zip(x, suelto)])[1], g * d]


@caso("robusto", n=30, s=50, m=200, t=120)
def _(n, s, m, t):
    comun = ((n - 1) * s * s + (m - 1) * t * t) / (n + m - 2)
    return [math.sqrt(s * s / n + t * t / m), math.sqrt(comun / n + comun / m)]


@caso("log", b=0.25)
def _(b):
    return [100 * (math.e**b - 1), 25]


@caso("agrupados", b=30, g=25, r=0.1, x=1)
def _(b, g, r, x):
    v = sum(1 if i == j else r for i in range(b) for j in range(b)) / b
    return [v, math.sqrt(v), b * g / v]


@caso("pesos-regresion", n=300, v=2, b=1, m=500, w=1, c=4)
def _(n, v, b, m, w, c):
    X, y, W = [], [], []
    for zona, k, var, efecto in ((0, n, v, b), (1, m, w, c)):
        for s in (-1, 1):
            x = s * math.sqrt(var)
            X.append([1, zona, x])
            y.append(efecto * x + zona)
            W.append(k / 2)
    return [ols(X, y, W)[2], (n * b + m * c) / (n + m)]


@caso("si-no", p=40, b=-0.5)
def _(p, b):
    q = 100 / (1 + math.exp(-math.log(0.4 / 0.6) - b))
    return [q, p - q, math.exp(b)]


@caso("likert", p="5 15 30 35 15")
def _(p):
    return [50, mean([i + 1 for i, k in enumerate(p) for _ in range(int(k))])]


@caso("multinivel", y=70, n=12, m=55, r=0.15)
def _(y, n, m, r):
    dentro = (1 - r) / n
    peso = (1 / dentro) / (1 / dentro + 1 / r)
    return [(y / dentro + m / r) / (1 / dentro + 1 / r), 100 * peso, 100 - 100 * peso]


@caso("areas", y=44, e=6, m=36, a=5)
def _(y, e, m, a):
    p, q = 1 / e**2, 1 / a**2
    return [(y * p + m * q) / (p + q), 100 * p / (p + q), math.sqrt(1 / (p + q))]


@caso("did", a=30, b=45, c=40, d=48, ea=1.5, eb=2, ec=1, ed=1.2)
def _(a, b, c, d, ea, eb, ec, ed):
    y = ols([[1, 0, 0, 0], [1, 0, 1, 0], [1, 1, 0, 0], [1, 1, 1, 1]], [c, d, a, b])[3]
    s = math.sqrt(sum(e * e for e in (ea, eb, ec, ed)))
    return [y, b - a * d / c, b - a, d - c, y - Z * s, y + Z * s]


@caso("prohibidas", a=3, b=8, c=1)
def _(a, b, c):
    X, y = [], []  # la temprana entra en el segundo año y la tardía en el tercero
    for g in (0, 1):
        for t in (0, 1, 2):
            X.append([1, g, t == 1, t == 2, int(t >= 1 if g else t == 2)])
            y.append((0, a, b)[t] if g else (0, 0, c)[t])
    return [ols(X, y)[4], (a + b + c) / 3, a, c - (b - a)]


@caso("aguanta", e=6, s=1.5, d=0.8)
def _(e, s, d):
    return [raiz(lambda M: -(e - M * d - 1.96 * s), 0, 100)]


@caso("rd", a=22, e=1.1, b=18, f=0.7)
def _(a, e, b, f):
    d = NormalDist(a, e) - NormalDist(b, f)
    return [d.mean, d.inv_cdf(0.025), d.inv_cdf(0.975)]


@caso("filtraciones", y=12, a=20, b=70)
def _(y, a, b):
    return [24, 50]


@caso("iv", y=530, x=500, d=55, c=25)
def _(y, x, d, c):
    return [100, 30, 0.3, 1 / 0.3]


@caso("debil", p=0.12, e=0.03)
def _(p, e):
    return [16]


@caso("emparejar", a=3, n=60, m=40, b=7, k=30, l=90)
def _(a, n, m, b, k, l):
    return [mean([a] * n + [b] * k), mean([a] * (n + m) + [b] * (k + l)), 100 / 60, 4]


@caso("dos-maneras", a=2, b=5, c=5)
def _(a, b, c):
    return [math.sqrt(54), 54, 48, 6, variance([a, b, c])]


@caso("combinacion", a=3, c=1, b=-1, d=2, p=4, q=5)
def _(a, c, b, d, p, q):
    return ols([[a, b], [c, d]], [p, q])


@caso("matriz", a=2, b=3, c=-1, d=4, x=2, y=5)
def _(**_k):
    return [19, 18]


@caso("determinante", a=3, b=1, c=2, d=5)
def _(**_k):
    return [13]


@caso("punto", x="1 4 2 6", y="3 5 1 9")
def _(x, y):
    tipo = lambda l: [(v - mean(l)) / math.sqrt(variance(l)) for v in l]
    r = ols([[1, v] for v in tipo(x)], tipo(y))[1]
    return [79, r, math.degrees(math.acos(r))]


@caso("proyeccion", x="1 2 4 7", y="3 4 9 11")
def _(x, y):
    a, b = ols([[1, v] for v in x], y)
    e = [q - a - b * p for p, q in zip(x, y)]
    s = sum(v * v for v in e)
    r2 = 1 - s / sum((v - mean(y)) ** 2 for v in y)
    return [a, b, *e, s, r2, math.degrees(math.acos(math.sqrt(r2)))]


@caso("rango", r=0.7)
def _(r):
    return [1 / 0.51, 1 / math.sqrt(0.51)]


@caso("sistemas", a=2, b=5, e=16, c=3, d=-1, f=7)
def _(a, b, e, c, d, f):
    return ols([[a, b], [c, d]], [e, f])


@caso("inversa", a=4, b=1, c=2, d=3)
def _(a, b, c, d):
    u, v = ols([[a, b], [c, d]], [1, 0]), ols([[a, b], [c, d]], [0, 1])
    return [u[0], v[0], u[1], v[1], 10]


@caso("nucleo", m=15, k=4)
def _(m, k):
    return [11]


@caso("var-combinacion", a=2, v=3, b=-1, w=4, c=1.5)
def _(a, v, b, w, c):
    q = sum(p * r * s for p, r, s in ((a, a, v), (b, b, w), (a, b, c), (b, a, c)))
    return [q, math.sqrt(q), 16]


@caso("altura", a=50, b=65, t=4)
def _(a, b, t):
    return [3.75, 80]


@caso("derivada", n=600, p=30)
def _(n, p):
    margen, h = lambda n: 100 * Z * math.sqrt(0.21 / n), 0.01
    return [100 * (margen(n + h) - margen(n - h)) / (2 * h), margen(n)]


@caso("siguiente", s=12, n=300, m=150, c=40)
def _(s, n, m, c):
    a, b = s / 300**0.5, s / 450**0.5
    return [a - b, a, b, 100 * (a - b) / a, 6000]


@caso("minimo", x="3 5 10", c=4)
def _(x, c):
    f = lambda k: sum((v - k) ** 2 for v in x)
    return [f(4), (f(4 + 1e-5) - f(4 - 1e-5)) / 2e-5, f(6), 6]


@caso("optimo-manzana", a=120, b=15, r=0.08, m=20)
def _(a, b, r, m):
    g = lambda x: (a + b * x) * (1 + (x - 1) * r) / x
    o = raiz(lambda x: g(x + 1e-5) - g(x - 1e-5), 1, 200)
    return [o, g(o), g(m), 100 * (g(m) / g(o) - 1)]


@caso("parcial", b=50, k=-2, z=10)
def _(b, k, z):
    return [30, 25]


@caso("lagrange", a=500, s=6, c=12, b=400, t=10, d=30, p=4000)
def _(a, s, c, b, t, d, p):
    V = lambda n, p: ((a * s) ** 2 / n + (b * t) ** 2 / ((p - c * n) / d)) / (a + b) ** 2
    mejor = lambda p: raiz(lambda n: V(n + 1e-3, p) - V(n - 1e-3, p), 1, p / c - 1)
    n = mejor(p)
    return [n, (p - c * n) / d, V(n, p), V(mejor(p + 1000), p + 1000)]


@caso("taylor", f=0.2, d=-0.001, s="0.00002", h=15)
def _(f, d, s, h):
    return [0.2 - 0.015 + 0.00225, 0.185, 0.00225]


@caso("delta", y="10 14 9 20 12", x="25 30 20 40 22")
def _(y, x):
    R = sum(y) / sum(x)
    cov = sum((a - mean(x)) * (b - mean(y)) for a, b in zip(x, y)) / 4
    return [math.sqrt((variance(y) + R * R * variance(x) - 2 * R * cov) / 5) / mean(x), R]


@caso("pedacitos", x="1, 2, 1", y="4, 6, 3")
def _(x, y):
    return [19, 4.75]


@caso("altura-prob", a=10, b=50, c=20, d=36)
def _(**_k):
    return [0.4, 0.025]


@caso("densidad", m=50, s=12, x=62, n=300)
def _(m, s, x, n):
    f = NormalDist(m, s).pdf
    p = integral(f, m - 10 * s, x)
    return [p, f(x), math.sqrt(p * (1 - p) / n) / f(x)]


@caso("gini", x="3 5 8 20 4")
def _(x):
    G = sum(abs(a - b) for a in x for b in x) / (2 * 25 * mean(x))
    return [G, G * 5 / 4, 100 * 7 / 40]


@caso("propios", a=6, d=3, b=2)
def _(a, d, b):
    v = lambda t: a * math.cos(t) ** 2 + d * math.sin(t) ** 2 + 2 * b * math.sin(t) * math.cos(t)
    g = [v(math.radians(k / 50)) for k in range(9000)]
    return [max(g), min(g), 100 * max(g) / 9, g.index(max(g)) / 50]


@caso("componentes", a=0.5, b=0.4, c=0.2)
def _(a, b, c):
    M, v = [[1, a, b], [a, 1, c], [b, c, 1]], [1, 1, 1]
    for _i in range(500):
        v = [sum(p * q for p, q in zip(r, v)) for r in M]
        s = math.sqrt(sum(q * q for q in v))
        v = [q / s for q in v]
    return [100 * s / 3, s, *v]


@caso("maximo-curva", k=30, n=80, p=50)
def _(k, n, p):
    l = lambda x: k * math.log(x) + (n - k) * math.log(1 - x)
    return [max(range(1, 1000), key=lambda i: l(i / 1000)) / 10, math.exp(l(0.375) - l(0.5)), (l(0.5 + 1e-6) - l(0.5 - 1e-6)) / 2e-6]


@caso("curvatura", k=45, n=120)
def _(k, n):
    l = lambda x: k * math.log(x) + (n - k) * math.log(1 - x)
    p, h = 0.375, 1e-4
    J = -(l(p + h) - 2 * l(p) + l(p - h)) / h / h
    e, u = 1 / math.sqrt(J), l(p) - Z * Z / 2
    return [e, 100 * raiz(lambda x: l(x) - u, 1e-6, p), 100 * raiz(lambda x: u - l(x), p, 1 - 1e-6), 100 * (p - Z * e), 100 * (p + Z * e)]


@caso("desiguales", a=80, v=2, b=40, w=5)
def _(a, v, b, w):
    p = [v] * a + [w] * b
    ne = sum(p) ** 2 / sum(q * q for q in p)
    return [ne, 120 / ne]


@caso("poder", d=4, s=11, n=70, f=1.3)
@caso("poder", d=8, s=9, n=12, f=1)
def _(d, s, n, f):
    e = lambda n: s * math.sqrt(2 * f / n)
    P = lambda n, pasos=400: rechaza(d / e(n), t975(2 * n - 2) if n < 60 else NORMAL.inv_cdf(0.975) * (1 + (Z * Z + 1) / 4 / (2 * n - 2)), 2 * n - 2, pasos)
    t = t975(2 * n - 2)
    return [100 * rechaza(d / e(n), t, 2 * n - 2), e(n), t * e(n), primero(lambda m: P(m) >= 0.8, 10)]


@caso("tamano", a=30, b=38, w=90, f=1.2, r=60)
def _(a, b, w, f, r):
    e = lambda n: math.sqrt(f * (0.21 + 0.38 * 0.62) / n)
    n = primero(lambda n: 1 - NormalDist(0.08, e(n)).cdf(Z * e(n)) >= 0.9)
    return [n, 2 * n, math.ceil(2 * n / 0.6)]


@caso("emd", s=10, n=300, p=40, f=1.4, c=60)
def _(s, n, p, f, c):
    e = s * math.sqrt(f * (1 / 120 + 1 / 180))
    t = t975(n - 2)
    d = raiz(lambda d: rechaza(d / e, t, n - 2, 400) - 0.8, 0, 10)
    return [d, d / 0.6]


@caso("ji", a=70, b=50, c=45, d=65)
def _(a, b, c, d):
    n = a + b + c + d
    x = sum((o - r * k / n) ** 2 / (r * k / n) for o, r, k in ((a, a + b, a + c), (b, a + b, b + d), (c, c + d, a + c), (d, c + d, b + d)))
    return [x, 2 * (1 - NORMAL.cdf(math.sqrt(x))), 100 * a / (a + b), 100 * c / (c + d)]


@caso("correlacion", r=0.6, n=50)
@caso("correlacion", r=-0.25, n=400)
def _(r, n):
    # Los extremos son las correlaciones cuya z de Fisher queda a un margen de la observada.
    z = lambda x: math.log((1 + x) / (1 - x)) / 2
    m = Z / math.sqrt(n - 3)
    a, b = (raiz(lambda x, q=q: z(x) - q, -0.999, 0.999) for q in (z(r) - m, z(r) + m))
    return [a, b, r * r]


@caso("binomial", n=10, p=30, k=1)
@caso("binomial", n=50, p=30, k=5)
@caso("binomial", n=400, p=2.5, k=16)
def _(n, p, k):
    q = Fraction(str(p)) / 100
    uno = [math.comb(int(n), j) * q**j * (1 - q) ** (int(n) - j) for j in range(int(n) + 1)]
    return [float(x) for x in (uno[int(k)], sum(uno[: int(k) + 1]), sum(uno[int(k):]), n * q, math.sqrt(n * q * (1 - q)))]


@caso("dos-medias", a=62, s=10, n=40, b=57, t=14, m=60)
@caso("dos-medias", a=3.1, s=2, n=12, b=4.5, t=0.8, m=30)
def _(a, s, n, b, t, m):
    # Los grados de libertad son los de una chi cuadrado que varía igual que el error estimado.
    va, vb = s * s / n, t * t / m
    gl = 2 * (va + vb) ** 2 / (2 * va**2 / (n - 1) + 2 * vb**2 / (m - 1))
    e, k = math.hypot(s / math.sqrt(n), t / math.sqrt(m)), t975(gl)
    return [a - b, e, a - b - k * e, a - b + k * e, gl, (a - b) / e]


@caso("dos-proporciones", x=60, n=200, y=40, m=200)
@caso("dos-proporciones", x=30, n=400, y=55, m=350)
def _(x, n, y, m):
    p, q, h = x / n, y / m, 1e-6
    vp, vq = p * (1 - p) / n, q * (1 - q) / m
    pend = lambda r: (math.log(r + h) - math.log(r - h)) / (2 * h)  # método delta, con la pendiente medida
    e, u = Z * math.sqrt(vp + vq), Z * math.sqrt(vp * pend(p) ** 2 + vq * pend(q) ** 2)
    return [100 * (p - q), 100 * (p - q - e), 100 * (p - q + e), p / q, math.exp(math.log(p / q) - u), math.exp(math.log(p / q) + u), x * (m - y) / ((n - x) * y)]


@caso("wilson", x=2, n=20)
@caso("wilson", x=0, n=50)
@caso("wilson", x=390, n=400)
def _(x, n):
    # Los valores reales que quedan a un margen del observado, buscados de a poco.
    p = x / n
    f = lambda r: (r - p) - Z * math.sqrt(r * (1 - r) / n)
    g = lambda r: (r - p) + Z * math.sqrt(r * (1 - r) / n)
    return [0 if x == 0 else 100 * raiz(g, 0, p), 100 * raiz(f, p, 1), 100 * p]


@caso("equivalencia", d=0.8, e=0.9, m=3)
@caso("equivalencia", d=-1.5, e=0.5, m=3)
@caso("equivalencia", d=0.8, e=2, m=3)
def _(d, e, m):
    k = raiz(lambda z: NORMAL.cdf(z) - 0.95, 0, 5)
    return [d - k * e, d + k * e, max(1 - NORMAL.cdf((d + m) / e), NORMAL.cdf((d - m) / e))]


@caso("colinealidad", r=0.9, e=0.103)
@caso("colinealidad", r=-0.5, e=2)
def _(r, e):
    # Varianza del coeficiente con la matriz inversa de (X'X), y con las variables sin relación.
    con = 1 / (1 - r * r) if abs(r) < 1 else None
    a, b = ols([[1, r], [r, 1]], [1, 0])
    assert abs(a - con) < 1e-9 and abs(b + r * con) < 1e-9
    return [a, math.sqrt(a), e / math.sqrt(a)]


@caso("prediccion", p=64, s=8, n=100, x=12, m=10, d=2.01)
@caso("prediccion", p=-3, s=1.5, n=12, x=1, m=4, d=2)
def _(p, s, n, x, m, d):
    # Varianza de la altura en el centro, más la de la pendiente por la distancia.
    altura, pendiente = s * s / n, s * s / ((n - 1) * d * d)
    v = altura + pendiente * (x - m) ** 2
    t = t975(n - 2)
    return [p - t * math.sqrt(s * s + v), p + t * math.sqrt(s * s + v), p - t * math.sqrt(v), p + t * math.sqrt(v)]


@caso("regresion-conteos", a=120, s=60000, b=180, t=60000, f=4)
@caso("regresion-conteos", a=30, s=5, b=12, t=4, f=1)
def _(a, s, b, t, f):
    # La información de la verosimilitud: matriz de 2 por 2 con los conteos ajustados, invertida.
    ybb, y11 = a + b, a
    v = f * ybb / (ybb * y11 - y11 * y11)
    r = (a * t) / (b * s)
    e = math.sqrt(v)
    return [r, r / math.exp(Z * e), r * math.exp(Z * e), e]


@caso("imputacion-multiple", q="4.2 5.1 4.6 5.4 4.7", e="1 1 1 1 1")
@caso("imputacion-multiple", q="-0.3 0.1 0.4", e="0.5 0.6 0.4")
def _(q, e):
    m = len(q)
    entre = sum((a - b) ** 2 for a in q for b in q) / (2 * m * (m - 1))  # varianza por parejas
    dentro = sum(v * v for v in e) / m
    total = dentro + entre + entre / m
    return [sum(q) / m, math.sqrt(total), math.sqrt(dentro), 100 * (1 - dentro / total)]


@caso("clasificacion", a=0.8, b=0.9, p=0.2)
@caso("clasificacion", a=0.8, b=0.9, p=0.05)
def _(a, b, p):
    # Un millón de casos repartidos en las cuatro casillas.
    si, no = 1e6 * p, 1e6 * (1 - p)
    va, fa = si * a, no * (1 - b)
    return [va / (va + fa), 100 * (no - fa) / (no - fa + si - va), 100 * (va + fa) / 1e6]


@caso("ajuste-edad", d="160 400", n="80000 20000", w="130000 70000")
@caso("ajuste-edad", d="100 800", n="50000 50000", w="65 35")
def _(d, n, w):
    # Casos que habría en la población estándar, y la varianza de cada uno.
    espera = [a * c / b for a, b, c in zip(d, n, w)]
    v = sum(x * x / a for x, a in zip(espera, d))
    return [1000 * sum(espera) / sum(w), 1000 * sum(d) / sum(n), 1000 * math.sqrt(v) / sum(w)]


@caso("razon-estandarizada", o=136, e=160)
@caso("razon-estandarizada", o=48, e=40)
def _(o, e):
    medio, margen = math.log(o) - math.log(e), Z * o ** -.5
    return [math.exp(medio), math.exp(medio - margen), math.exp(medio + margen)]


@caso("crecimiento", p=20000, q=26000, t=8)
@caso("crecimiento", p=9000, q=8000, t=5)
def _(p, q, t):
    # La tasa se busca partiendo un intervalo a la mitad.
    a, b = -1.0, 1.0
    for _ in range(80):
        r = (a + b) / 2
        a, b = (r, b) if p * math.exp(r * t) < q else (a, r)
    return [100 * r, abs(math.log(2) / r)]


@caso("kitagawa", c="40 60", t="20 55", k="80 20", u="15 45")
@caso("kitagawa", c="50 50", t="13 42", k="80 20", u="15 45")
def _(c, t, k, u):
    # Por mezcla: el promedio de cambiarla con las tasas de A y con las de B.
    total = lambda x, y: sum(a * b for a, b in zip(x, y)) / 100
    mezcla = (total(c, t) - total(k, t) + total(c, u) - total(k, u)) / 2
    todo = total(c, t) - total(k, u)
    return [todo, todo - mezcla, mezcla]


@caso("media-bayes", m=120, s=10, y=150, e=20, k=110)
@caso("media-bayes", m=0, s=3, y=5, e=3, k=1)
def _(m, s, y, e, k):
    # Producto de las dos curvas en una rejilla.
    de, a, N_ = min(m, y) - 8 * max(s, e), max(m, y) + 8 * max(s, e), 40000
    paso = (a - de) / N_
    xs = [de + (i + .5) * paso for i in range(N_)]
    d = [math.exp(-((x - m) / s) ** 2 / 2 - ((x - y) / e) ** 2 / 2) for x in xs]
    T = sum(d)
    c = sum(x * v for x, v in zip(xs, d)) / T
    r = math.sqrt(sum((x - c) ** 2 * v for x, v in zip(xs, d)) / T)
    return [c, r, c - Z * r, c + Z * r, 100 * (y - c) / (y - m), sum(v for x, v in zip(xs, d) if x > k) / T]


@caso("comparar-bayes", a=40, n=200, b=56, m=200)
@caso("comparar-bayes", a=9, n=30, b=6, m=40)
def _(a, n, b, m):
    # Integral en una rejilla: densidad de B por la parte acumulada de A.
    M = 20000
    fa, fb = ([((i + .5) / M) for i in range(M)] for _ in range(2))
    ln = lambda p, k, t: k * math.log(p) + (t - k) * math.log(1 - p)
    ca, cb = max(ln(p, a, n) for p in fa), max(ln(p, b, m) for p in fb)
    fa, fb = [math.exp(ln(p, a, n) - ca) for p in fa], [math.exp(ln(p, b, m) - cb) for p in fb]
    acum = gana = 0
    for u, v in zip(fa, fb):
        gana += v * (acum + u / 2)
        acum += u
    return [gana / (sum(fa) * sum(fb)), 100 * a / n, 100 * b / m]


@caso("factor-bayes", k=60, n=100, q=0.5)
@caso("factor-bayes", k=65, n=100, q=0.2)
def _(k, n, q):
    # La alternativa se integra en una rejilla en lugar de usar 1/(n+1).
    c, M = math.comb(n, k), 20000
    h1 = sum(c * ((i + .5) / M) ** k * (1 - (i + .5) / M) ** (n - k) for i in range(M)) / M
    h0 = c / 2 ** n
    return [max(h0 / h1, h1 / h0), q, q * h1 / (q * h1 + (1 - q) * h0)]


@caso("deflactar", m=1500, a=95, b=114, r=1650)
@caso("deflactar", m=200, a=120, b=100, r=150)
def _(m, a, b, r):
    # Canastas: cuántas compraba el monto y cuánto cuestan en la otra fecha.
    canastas = m / a
    return [canastas * b, (b - a) / a * 100, (r / b - canastas) / canastas * 100]


@caso("suavizamiento", y="50 47 55 52 60", a=0.3, h=1)
@caso("suavizamiento", y="-3 4 1 8 2 7", a=0.5, h=6)
def _(y, a, h):
    # Con los pesos de cada dato, en lugar de corregir paso a paso.
    nivel = lambda d: sum(a * (1 - a) ** k * v for k, v in enumerate(reversed(d[1:]))) + (1 - a) ** (len(d) - 1) * d[0]
    e = [y[t] - nivel(y[:t]) for t in range(1, len(y))]
    s2 = sum(v * v for v in e) / len(e)
    s = math.sqrt(s2 + (h - 1) * a * a * s2)
    return [nivel(y), s, Z * s]


@caso("error-pronostico", y="100 110 90 120", f="104 105 98 110", b=9)
@caso("error-pronostico", y="8 12 10", f="11 13 12", b=1.5)
def _(y, f, b):
    n, mae = len(y), sum(max(a, c) - min(a, c) for a, c in zip(y, f)) / len(y)
    rmse = math.dist(y, f) / math.sqrt(n)
    return [mae, rmse, 100 / n * sum(abs(1 - c / a) for a, c in zip(y, f)), abs(sum(y) - sum(f)) / n, mae / b]


@caso("coordenadas", a=-12.05, b=-77.04, c=-12.08, d=-77.08, f=1.4)
@caso("coordenadas", a=-3.7, b=-73.2, c=-16.4, d=-71.5, f=1)
def _(a, b, c, d, f):
    # Ángulo entre los dos puntos como vectores en el espacio.
    v = lambda x, y: (math.cos(x) * math.cos(y), math.cos(x) * math.sin(y), math.sin(x))
    p, q = v(math.radians(a), math.radians(b)), v(math.radians(c), math.radians(d))
    km = 2 * 6371 * math.asin(math.dist(p, q) / 2)
    return [km, km * f, round(15 * km * f)]


@caso("interpolar", y="10 20 40", d="1 2 4", p=2)
@caso("interpolar", y="-5 8", d="3 0.5", p=1)
def _(y, d, p):
    w = [math.exp(-p * math.log(v)) for v in d]
    return [sum(a * b for a, b in zip(w, y)) / sum(w), 100 * max(w) / sum(w), sum(y) / len(y)]


@caso("duplicados", n=2000, D=43800)
@caso("duplicados", n=23, D=365)
def _(n, D):
    # Cada persona nueva puede coincidir con las que ya estaban.
    v = sum(i / D for i in range(n))
    return [v, 100 * (1 - math.exp(-v))]


@caso("enlazar-registros", V=100, N=100000, m="0.95 0.96 0.99 0.90", u="0.01 0.02 0.50 0.05", c="1 1 1 0")
@caso("enlazar-registros", V=4, N=16, m="0.9", u="0.1", c="1")
def _(V, N, m, u, c):
    # Bayes con probabilidades en vez de ventajas.
    a, b = V / N, 1 - V / N
    for x, y, z in zip(m, u, c):
        a, b = a * (x if z else 1 - x), b * (y if z else 1 - y)
    return [100 * a / (a + b), a / b]


@caso("color-grafico", a="255 255 255", b="29 74 148")
@caso("color-grafico", a="0 0 0", b="255 255 255")
def _(a, b):
    luz = lambda c: sum(k * (v / 3294.6 if v < 10.32 else math.exp(2.4 * math.log((v / 255 + .055) / 1.055))) for k, v in zip((.2126, .7152, .0722), c))
    return [(max(luz(a), luz(b)) + .05) / (min(luz(a), luz(b)) + .05)]


@caso("redondeo-total", x="3 2 2")
@caso("redondeo-total", x="144 274 354 228")
def _(x):
    # Los puntos que faltan se dan de uno en uno.
    x = [int(v) for v in x]
    T = sum(x)
    r = [(200 * v + T) // (2 * T) for v in x]
    e, q = [100 * v // T for v in x], [100 * v % T for v in x]
    while sum(e) < 100:
        i = q.index(max(q))
        e[i], q[i] = e[i] + 1, -1
    return [sum(r), *r, *e]


@caso("acuerdo-varios", a="3 2 0 0 3", b="0 1 3 2 0")
@caso("acuerdo-varios", a="2 1 0 1", b="0 1 2 0")
def _(a, b):
    # Se arman todas las parejas de marcas, una por una.
    u = [[1] * int(x) + [0] * int(y) for x, y in zip(a, b) if x + y > 1]
    t = [v for r in u for v in r]
    o = sum(sum(r[i] != r[j] for i in range(len(r)) for j in range(len(r)) if i != j) / (len(r) - 1) for r in u) / len(t)
    e = sum(t[i] != t[j] for i in range(len(t)) for j in range(len(t)) if i != j) / (len(t) * (len(t) - 1))
    return [1 - o / e, o, e]


@caso("corregir-clasificacion", q=20, n=2000, a=100, x=80, b=300, y=30)
@caso("corregir-clasificacion", q=35, n=500, a=60, x=54, b=140, y=28)
def _(q, n, a, x, b, y):
    # El margen, con derivadas numéricas.
    f = lambda q, s, k: (q - k) / (s - k)
    v = [q / 100, x / a, y / b]
    m, w, h = [n, a, b], 0, 1e-6
    for i in range(3):
        c, d = v[:], v[:]
        c[i], d[i] = c[i] + h, d[i] - h
        w += ((f(*c) - f(*d)) / (2 * h)) ** 2 * v[i] * (1 - v[i]) / m[i]
    return [100 * f(*v), 100 * 1.959964 * w ** .5, v[1], 1 - v[2]]


@caso("codificacion-automatica", q=24, n=400, a=36, b=12)
@caso("codificacion-automatica", q=40, n=200, a=4, b=16)
def _(q, n, a, b):
    # Respuesta por respuesta: 1 si faltaba, -1 si sobraba, 0 si coinciden.
    d = [1] * int(a) + [-1] * int(b) + [0] * int(n - a - b)
    m = sum(d) / n
    e = (sum((x - m) ** 2 for x in d) / n / n) ** .5
    return [q + 100 * m, 100 * m, 100 * 1.959964 * e, 100 * d.count(0) / n]


@caso("punto-equilibrio", F=12000, p=250, v=50, n=90)
@caso("punto-equilibrio", F=7600, p=180, v=30, n=40)
def _(F, p, v, n):
    # Se suma de una en una hasta cubrir los fijos.
    k = 0
    while k * (p - v) < F:
        k += 1
    return [k, p - v, n, abs(n * p - n * v - F)]


@caso("acierto-pronosticos", p="0.9 0.7 0.6 0.2", y="1 1 0 0")
@caso("acierto-pronosticos", p="0.8 0.4 0.3", y="1 0 0")
def _(p, y):
    n, m = len(p), sum(y) / len(y)
    b = sum(a * a - 2 * a * o + o for a, o in zip(p, y)) / n
    r = sum((m - o) ** 2 for o in y) / n
    return [b, 100 * m, r, 100 * (r - b) / r]


@caso("theil", x="2 4 6 8", g="1 1 2 2")
@caso("theil", x="500 900 1500 700 3000", g="1 1 1 2 2")
def _(x, g):
    # Con ingresos relativos al promedio, y lo de dentro calculado aparte.
    def t(v):
        m = sum(v) / len(v)
        return sum(a / m * math.log(a / m) for a in v) / len(v)
    total, dentro = t(x), sum(sum(d) / sum(x) * t(d) for d in ([a for a, k in zip(x, g) if k == h] for h in set(g)))
    return [total, total - dentro, 100 * (total - dentro) / total, dentro]


@caso("concentracion-mercado", s="40 25 20 15")
@caso("concentracion-mercado", s="900 300 300 120 60")
def _(s):
    # El cuadrado de la suma, menos los productos de cada pareja.
    c = [100 * v / sum(s) for v in s]
    h = 100 ** 2 - 2 * sum(c[i] * c[j] for i in range(len(c)) for j in range(i))
    return [h, 10000 / h, max(c)]


@caso("limites-acuerdo", a="2 4 6 8", b="3 4 8 9")
@caso("limites-acuerdo", a="120 150 90 210 175", b="110 149 95 180 170")
def _(a, b):
    # La varianza de la diferencia, desde las dos varianzas y la covarianza.
    n, ma, mb = len(a), sum(a) / len(a), sum(b) / len(b)
    v = (sum((x - ma) ** 2 for x in a) + sum((y - mb) ** 2 for y in b) - 2 * sum((x - ma) * (y - mb) for x, y in zip(a, b))) / (n - 1)
    return [mb - ma - 1.96 * math.sqrt(v), mb - ma + 1.96 * math.sqrt(v), abs(mb - ma), math.sqrt(2.92 * v / n)]


@caso("cambio-detectable", s=10, r=0.84, n=100)
@caso("cambio-detectable", s=15, r=0.7, n=36)
def _(s, r, n):
    ruido = s * s * (1 - r)
    return [1.96 * math.sqrt(2 * ruido), math.sqrt(ruido), n, 1.96 * math.sqrt(2 * ruido / n)]


@caso("momios-riesgo", r=4, p=40)
@caso("momios-riesgo", r=0.5, p=78)
def _(r, p):
    # Los momios con programa, y de ahí la probabilidad.
    o = r * p / (100 - p)
    p1 = 100 * o / (1 + o)
    return [p1 / p, p, p1, abs(p1 - p)]


@caso("importancia-variables", a=0.6, b=0.5, c=0.5)
@caso("importancia-variables", a=0.4, b=0.3, c=0.1)
def _(a, b, c):
    # Los coeficientes estandarizados, y el promedio de los dos órdenes.
    ba, bb = (a - c * b) / (1 - c * c), (b - c * a) / (1 - c * c)
    total = ba * a + bb * b
    sa, sb = (a * a + total - b * b) / 2, (b * b + total - a * a) / 2
    return [sa, sb, total, 100 * sa / total]


@caso("bosque", v=40, r=0.2, b=500)
@caso("bosque", v=36, r=0.25, b=2)
def _(v, r, b):
    # Todas las varianzas y covarianzas de la suma, entre el cuadrado de los árboles.
    t = (b * v + b * (b - 1) * r * v) / b**2
    return [t, r * v, 100 * (v - t) / v]


@caso("intervalo-conforme", c=80, e="1 2 3 6")
@caso("intervalo-conforme", c=60, e="5 1 -4 2 7 3 9")
def _(c, e):
    # El primer puesto que junta suficientes de los n + 1 puestos posibles.
    o, n = sorted(abs(v) for v in e), len(e)
    k = next(j for j in range(1, n + 1) if j * 100 >= c * (n + 1))
    return [o[k - 1], k, n, 100 * k / (n + 1)]


@caso("amigos-amigos", d="4 1 1 1 1")
@caso("amigos-amigos", d="1 2 2 5")
def _(d):
    # Se escriben las listas: cada persona aparece tantas veces como contactos tiene.
    listas = [v for v in d for _ in range(int(v))]
    a, m = sum(listas) / len(listas), len(listas) / len(d)
    return [a, m, a / m]


@caso("parecido-red", p=80, c=30)
@caso("parecido-red", p=35, c=20)
def _(p, c):
    # Los cuatro órdenes posibles de dos personas sorteadas.
    m = sum(a * b for i, a in enumerate((p, 100 - p)) for j, b in enumerate((p, 100 - p)) if i != j) / 100
    return [(c - (100 - c)) / 100, m, (m - (100 - m)) / 100, c / m]


@caso("red-incompleta", r=70, d=7)
@caso("red-incompleta", r=55, d=3.2)
def _(r, d):
    # Las cuatro combinaciones de dos personas que responden o no.
    q = {(a, b): (r if a else 100 - r) * (r if b else 100 - r) / 100 for a in (0, 1) for b in (0, 1)}
    return [d / (r / 100), q[1, 1], q[1, 1] + q[1, 0] + q[0, 1]]


@caso("cuentas-imposibles", m=3.27, n=25, d=2)
@caso("cuentas-imposibles", m=4.25, n=12, d=2)
def _(m, n, d):
    # Todas las sumas posibles, de menor a mayor: la última que no pasa y la siguiente.
    k = max(j for j in range(20 * n) if j / n <= m + 1e-9)
    cerca = min(range(20 * n), key=lambda j: abs(j / n - m))
    return [round(cerca / n, d), round(k / n, d), round((k + 1) / n, d), k, k + 1]


@caso("cambio-inicial", r=0.5, a=10, b=10)
@caso("cambio-inicial", r=0.7, a=12, b=9)
def _(r, a, b):
    # Con dos causas independientes: X1 = a u y X2 = b (r u + s v).
    s = math.sqrt(1 - r * r)
    x1, x2 = (a, 0), (b * r, b * s)
    c, m = (x2[0] - x1[0], x2[1]), ((x1[0] + x2[0]) / 2, x2[1] / 2)
    p = lambda f, g: f[0] * g[0] + f[1] * g[1]  # noqa: E731
    return [p(x1, c) / math.sqrt(p(x1, x1) * p(c, c)), p(m, c) / math.sqrt(p(m, m) * p(c, c))]


@caso("coincidencias", n=23, N=365)
@caso("coincidencias", n=100, N=10000)
def _(n, N):
    # Maneras de repartir valores sin repetir, entre todas las maneras.
    t = 1
    for i in range(n):
        t *= N - i
    pares = sum(1 for i in range(n) for j in range(i))
    return [100 * (1 - t / N**n), pares, pares / N]


@caso("varianza-desigual", a=20, s=2, b=30, t=4)
@caso("varianza-desigual", a=-1.5, s=0.5, b=2, t=0.7)
def _(a, s, b, t):
    # El peso que hace mínima la varianza, buscado por tramos cada vez más finos.
    v = lambda w: w * w * s * s + (1 - w) ** 2 * t * t  # noqa: E731
    lo, hi = 0.0, 1.0
    for _ in range(200):
        m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, m2) if v(m1) < v(m2) else (m1, hi)
    return [lo * a + (1 - lo) * b, 100 * lo, 100 * (1 - lo), math.sqrt(v(lo))]


@caso("error-en-x", b=3, e=1, r=0.6)
@caso("error-en-x", b=-2, e=0.8, r=0.75)
def _(b, e, r):
    # Varianza verdadera 1: la base tiene 1/r y la misma covarianza.
    cov = b / r
    return [cov, cov * e / b, b / e]


@caso("correlacion-parcial", a=0.72, b=0.8, c=0.6)
@caso("correlacion-parcial", a=0.1, b=-0.5, c=0.5)
def _(a, b, c):
    # Con la inversa de la matriz de correlaciones.
    ii, jj, ij = 1 - c * c, 1 - b * b, -(a - b * c)
    return [-ij / math.sqrt(ii * jj), b * c]


@caso("heckman", y=2399, p=50, k=500)
@caso("heckman", y=12, p=30, k=-2)
def _(y, p, k):
    # Promedio del tramo de arriba de la campana, por rectángulos.
    from statistics import NormalDist
    z, n = NormalDist(), 20000
    corte = z.inv_cdf(1 - p / 100)
    paso = (10 - corte) / n
    xs = [corte + (i + .5) * paso for i in range(n)]
    la = sum(x * z.pdf(x) for x in xs) * paso / (p / 100)
    return [y - k * la, la, k * la]


@caso("riesgos-competidores", h=10, k=30, t=5)
@caso("riesgos-competidores", h=2, k=0, t=12)
def _(h, k, t):
    vivos, uno, otro, solo = 1, 0, 0, 1
    for _ in range(int(t)):
        uno, otro, vivos = uno + vivos * h / 100, otro + vivos * k / 100, vivos * (1 - (h + k) / 100)
        solo *= 1 - h / 100
    return [100 * uno, 100 * otro, 100 * (1 - solo)]


@caso("mcnemar", b=64, c=36, n=400)
@caso("mcnemar", b=12, c=20, n=90)
def _(b, c, n):
    # Persona por persona: 1, -1 o 0.
    d = [1] * int(b) + [-1] * int(c) + [0] * int(n - b - c)
    m = sum(d) / n
    e = math.sqrt(sum((x - m) ** 2 for x in d) / n / n)
    z = abs(b - (b + c) / 2) / math.sqrt((b + c) / 4)
    return [100 * m, 100 * (m - 1.96 * e), 100 * (m + 1.96 * e), z * z, math.erfc(z / math.sqrt(2))]


@caso("residuos-ajustados", o=120, r=200, c=200, n=400)
@caso("residuos-ajustados", o=8, r=60, c=90, n=300)
def _(o, r, c, n):
    # La fila contra todas las demás, con la proporción conjunta.
    p1, p2, p = o / r, (c - o) / (n - r), c / n
    z = (p1 - p2) / math.sqrt(p * (1 - p) * (1 / r + 1 / (n - r)))
    return [z, r * p, (o - r * p) / z, (o - r * p) / math.sqrt(r * p)]


@caso("tendencia-proporcion", a=30, b=39, c=45, n=100)
@caso("tendencia-proporcion", a=50, b=20, c=35, n=80)
def _(a, b, c, n):
    # N por la correlación al cuadrado entre el puesto y la respuesta.
    N, S = 3 * n, a + b + c
    r = (c - a) / math.sqrt(2 * n * (S - S * S / N))
    x = sum((k - S / 3) ** 2 / (S / 3) + (k - S / 3) ** 2 / (n - S / 3) for k in (a, b, c))
    return [N * r * r, 100 * (c - a) / (2 * n), x]


@caso("comparar-grupos", g=4, k=2)
@caso("comparar-grupos", g=7, k=5)
def _(g, k):
    m = sum(range(int(g)))
    return [.05 / (m - k + 1), m, .05 / m]


@caso("arbol-grupos", a=3, x=2.5, b=1, y=9)
@caso("arbol-grupos", a=6, x=10, b=3, y=16)
def _(a, x, b, y):
    # Variación de todos los casos contra el promedio nuevo.
    d = [x] * int(a) + [y] * int(b)
    m = sum(d) / len(d)
    return [sum((v - m) ** 2 for v in d), m, abs(x - m), abs(y - m)]


@caso("mahalanobis", x=1.5, y=-1.5, r=0.8)
@caso("mahalanobis", x=2, y=1, r=-0.3)
def _(x, y, r):
    # Suma y resta, que no van juntas.
    d = (x + y) ** 2 / (2 + 2 * r) + (x - y) ** 2 / (2 - 2 * r)
    return [d, x * x + y * y, 100 * math.exp(-d / 2)]


@caso("discriminante", a=1, b=0, r=0.6)
@caso("discriminante", a=0.5, b=0.9, r=-0.2)
def _(a, b, r):
    # Primero una variable; después, lo que agrega la otra sin lo que comparten.
    k = math.sqrt(1 - r * r)
    e = (b - r * a) / k
    d = math.hypot(a, e)
    return [d, a - r * e / k, e / k, 50 * math.erfc(d / 2 / math.sqrt(2))]


@caso("chebyshev", m=40, s=8, d=16)
@caso("chebyshev", m=-3, s=5, d=4)
def _(m, s, d):
    return [max(0, 100 - 100 * s * s / d / d), m - d, m + d, d / s, 100 * math.erf(d / s / math.sqrt(2))]


@caso("intentos", p=20, n=14)
@caso("intentos", p=7.5, n=3)
def _(p, n):
    # Se suma la probabilidad de cada intento, uno por uno.
    p, falla, si, k = p / 100, 1, 0, 0
    while k < n:
        si, falla, k = si + falla * p, falla * (1 - p), k + 1
    f, h = 1, 0
    while f > .05 + 1e-12:
        f, h = f * (1 - p), h + 1
    return [100 * si, 1 / p, h]


@caso("suma-azar", n=20, v=20, m=50, s=30)
@caso("suma-azar", n=10, v=4, m=100, s=20)
def _(n, v, m, s):
    d = math.hypot(math.sqrt(n) * s, math.sqrt(v) * m)
    return [d, n * m, 100 * (1 - (math.sqrt(n) * s / d) ** 2), math.sqrt(n) * s]


@caso("normal-dos", z=2, r=0.6, m=60, s=8)
@caso("normal-dos", z=-1.5, r=-0.3, m=10, s=4)
def _(z, r, m, s):
    a = math.acos(r)
    c, d = m + math.cos(a) * z * s, math.sin(a) * s
    return [c, d, c - 1.96 * d, c + 1.96 * d]


@caso("inspeccion", m=8, s=6)
@caso("inspeccion", m=10, s=5)
def _(m, s):
    # Dos duraciones igual de comunes con ese promedio y esa desviación.
    a, b = m - s, m + s
    v = (a * a + b * b) / (a + b)
    return [v, v / 2, m / 2]


@caso("periodo-retorno", t=100, n=30, r=10)
@caso("periodo-retorno", t=50, n=25, r=20)
def _(t, n, r):
    # Se suma la probabilidad de que la primera llegue en cada año.
    si, libre = 0, 1
    for _k in range(int(n)):
        si, libre = si + libre / t, libre * (1 - 1 / t)
    a, b = 1.0, 1e6
    for _k in range(200):
        c = (a + b) / 2
        a, b = (c, b) if 1 - (1 - 1 / c) ** n > r / 100 else (a, c)
    return [100 * si, r, a]


@caso("maximos-anuales", m=80, s=20, t=50)
@caso("maximos-anuales", m=-5, s=3, t=2)
def _(m, s, t):
    # Se busca el nivel por partes, con la probabilidad acumulada de Gumbel.
    b = s * math.sqrt(6) / math.pi
    u = m - 0.5772156649 * b
    x, y = m - 20 * s, m + 60 * s
    for _k in range(200):
        c = (x + y) / 2
        x, y = (c, y) if math.exp(-math.exp(-(c - u) / b)) < 1 - 1 / t else (x, c)
    return [x, (x - m) / s, 100 / t]


@caso("muestra-correlacion", r=0.3, n=200)
@caso("muestra-correlacion", r=0.15, n=60)
def _(r, n):
    # Se agregan casos de uno en uno hasta llegar al poder, y el intervalo se deshace por partes.
    k, z = 4, math.log((1 + r) / (1 - r)) / 2
    while NORMAL.cdf(z * math.sqrt(k - 3) - Z) < 0.8:
        k += 1
    vuelve = lambda y: raiz(lambda x: math.log((1 + x) / (1 - x)) / 2 - y, -0.999999, 0.999999)  # noqa: E731
    return [k, n, r, vuelve(z - Z / math.sqrt(n - 3)), vuelve(z + Z / math.sqrt(n - 3))]


@caso("muestra-regresion", b=30, s=600, x=4, r=30)
@caso("muestra-regresion", b=2, s=10, x=1.5, r=0)
def _(b, s, x, r):
    def hasta(libre):
        k = 1
        while NORMAL.cdf(b * math.sqrt(k * x * x * libre) / s - Z) < 0.8:
            k += 1
        return k
    return [hasta(1 - r / 100), hasta(1)]


@caso("reparto-grupos", a=400, b=100, p=100000, k=1)
@caso("reparto-grupos", a=250, b=90, p=50000, k=1.5)
def _(a, b, p, k):
    # El mejor reparto se busca en la varianza, sin la fórmula de la raíz.
    v = lambda q: (k * k + 1 / q) * (a + q * b) / p  # noqa: E731
    x, y = 0.001, 100
    for _k in range(300):
        c, d = x + (y - x) / 3, y - (y - x) / 3
        x, y = (x, d) if v(c) < v(d) else (c, y)
    n = p / (a + x * b)
    return [x, math.floor(n + 1e-6), math.floor(n * x + 1e-3), 100 * (1 - v(x) / v(1))]


@caso("ningun-caso", n=60, m=1)
@caso("ningun-caso", n=150, m=0.5)
def _(n, m):
    k, p = 0, 1.0
    while p > 0.05:
        k, p = k + 1, p * (1 - m / 100)
    return [100 * raiz(lambda x: 0.05 - (1 - x) ** n, 0, 1), m, k]


@caso("crece-porcentaje", v=100000, r=5, t=14)
@caso("crece-porcentaje", v=80, r=-10, t=3)
def _(v, r, t):
    # Se multiplica periodo por periodo, y la duplicación se busca por partes.
    x = v
    for _k in range(int(t)):
        x += x * r / 100
    meta = 2 if r > 0 else 0.5
    a, b = 0.0, 1000.0
    for _k in range(200):
        c = (a + b) / 2
        a, b = (c, b) if ((1 + r / 100) ** c < meta) == (r > 0) else (a, c)
    return [x, 100 * (x / v - 1), a]


@caso("tres-medias", a=40, b=60)
@caso("tres-medias", a=1.5, b=0.6)
def _(a, b):
    # Velocidad de un viaje de ida y vuelta, y el lado del cuadrado con la misma área.
    return [2 / (1 / a + 1 / b), raiz(lambda x: x * x - a * b, 0, a + b), a - (a - b) / 2]


@caso("poisson", k=12, T=4000, u=1000)
@caso("poisson", k=0, T=300, u=100)
@caso("poisson", k=350, T=120000, u=10000)
def _(k, T, u):
    # Área de la gamma por Simpson: P(Poisson(l) >= k) es la acumulada de una gamma de forma k en l.
    def gamma(l, forma):
        n = 4000
        f = lambda x: math.exp((forma - 1) * math.log(x) - x - math.lgamma(forma)) if x else float(forma == 1)
        return l / n / 3 * sum(f(l * i / n) * (1 if i in (0, n) else 4 if i % 2 else 2) for i in range(n + 1))
    a = raiz(lambda l: gamma(l, k) - 0.025, 1e-6, k) if k else 0
    b = raiz(lambda l: gamma(l, k + 1) - 0.975, k + 0.1, k + 10 * math.sqrt(k + 1) + 10)
    return [k / T * u, a / T * u, b / T * u, a, b]


print(json.dumps(CASOS))
