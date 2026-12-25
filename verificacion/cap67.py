"""Capítulo 67: redes de relaciones."""
from itertools import combinations, product

from comun import *  # noqa: F403

ANA, BETO, CARLA, DINA, EDU, FINA, GUS = range(7)
RED = [(ANA, BETO), (ANA, CARLA), (BETO, CARLA), (CARLA, DINA), (DINA, EDU), (EDU, FINA), (EDU, GUS), (FINA, GUS)]


def vecinos(n, red):
    v = [set() for _ in range(n)]
    for a, b in red:
        v[a].add(b), v[b].add(a)
    return v


def caminos(v, a, b):
    """Todos los caminos más cortos, escritos enteros."""
    lista = [[a]]
    while lista and not any(c[-1] == b for c in lista):
        lista = [c + [w] for c in lista for w in v[c[-1]] if w not in c]
        assert len(lista) < 5000
    return [c for c in lista if c[-1] == b]


def medidas(n, red):
    v, enmedio, pasos = vecinos(n, red), [F(0)] * n, [0] * n
    for a, b in combinations(range(n), 2):
        cs = caminos(v, a, b)
        if not cs:
            continue
        k = min(map(len, cs))
        cs = [c for c in cs if len(c) == k]
        pasos[a] += k - 1
        pasos[b] += k - 1
        for c in cs:
            for w in c[1:-1]:
                enmedio[w] += F(1, len(cs))
    return enmedio, pasos


g = [len(x) for x in vecinos(7, RED)]
B, P = medidas(7, RED)

# Densidad y contactos
assert sum(g) == 16 == 2 * len(RED) and max(g) == 3
cerca(F(16, 7), 2.3, .02), cerca(100 * F(8, 21), 38, .1), cerca(100 * F(80, 2415), 3.3, .02), cerca(100 * F(5, 19), 26, .4), cerca(100 * F(5, 199), 2.5, .02)
cerca(F(8, 21) / F(80, 2415), 11.5, .05)
assert 70 * 69 / 2 == 2415 and F(26, 100) * 199 < 52 and .26 * 199 > 51
comprueba("densidad-red", 100 * F(18, 45), F(36, 10))

# Contactos de los contactos
d = [4, 1, 1, 1, 1]
listas = [x for x in d for _ in range(x)]
m, va = F(sum(d), 5), F(sum(x * x for x in d), 5) - F(8, 5)**2
assert m == F(16, 10) and va == F(144, 100) and F(sum(listas), len(listas)) == F(5, 2) == m + va / m
assert 6 + F(36, 6) == 12 and F(1 + 4 * 4, 5) == F(34, 10)
for red in combinations(list(combinations(range(5), 2)), 5):
    v = vecinos(5, red)
    if all(v):
        x = [len(q) for q in v]
        cada = sum(F(sum(x[j] for j in v[i]), x[i]) for i in range(5)) / 5
        assert F(sum(q * q for q in x), sum(x)) >= F(sum(x), 5) and cada >= F(sum(x), 5)
comprueba("amigos-amigos", F(34, 10), 8 + F(24, 8))

# Centralidad
assert P[DINA] == 10 and P[CARLA] == P[EDU] == 11 and {P[i] for i in (ANA, BETO, FINA, GUS)} == {15}
cerca(F(6, 11), .55, .005), cerca(F(6, 15), .40, .001)
_, est = medidas(9, [(0, i) for i in range(1, 9)])
assert est[1] == 15 and est[0] == 8
comprueba("centralidad", F(8, est[1]))

# Intermediación
assert B == [0, 0, 8, 9, 8, 0, 0] and sum(B) == 25 == sum(P) / 2 - 21
B2, P2 = medidas(7, RED + [(ANA, FINA)])
assert B2[DINA] == 2 and B2[CARLA] == F(5, 2) and B2[ANA] == 4 and sum(B2) == 15 == sum(P2) / 2 - 21
assert medidas(4, [(0, 1), (1, 2), (2, 3), (3, 0)])[0] == [F(1, 2)] * 4 and medidas(9, [(0, i) for i in range(1, 9)])[0][0] == 8 * 7 / 2
puente = [(a, b) for a, b in combinations(range(4), 2)] + [(3, 4), (4, 5), (5, 6)]
assert medidas(7, puente)[0][4] == 4 * 2
comprueba("intermediacion", 12 * 5, 100 * F(18, 45))

# Contactos en común
v = vecinos(7, RED)
ang = [len(x) * (len(x) - 1) // 2 for x in v]
cer = [sum(b in v[a] for a, b in combinations(x, 2)) for x in v]
assert sum(ang) == 11 and sum(cer) == 6 and ang[DINA] == 1 and cer[DINA] == 0 and ang[CARLA] == 3 and cer[CARLA] == 1
cerca(100 * F(6, 11), 55, .5), cerca(100 * sum(F(a, b) for a, b in zip(cer, ang)) / 7, 67, .4)
comprueba("contactos-comun", 100 * F(4, 10), 100 * F(15, 30))

# Vínculos entre grupos
mixto = lambda p: 2 * p * (1 - p)  # noqa: E731
for k in range(1, 20):
    p = F(k, 20)
    assert mixto(p) == sum(a * b for (i, a), (j, b) in product(enumerate((p, 1 - p)), repeat=2) if i != j) <= F(1, 2)
    assert 2 * mixto(p) - 1 == -(2 * p - 1)**2
assert mixto(F(8, 10)) == F(32, 100) and mixto(F(9, 10)) == F(18, 100) and 2 * F(60, 200) - 1 == F(-4, 10)
cerca(F(30, 32), .94, .003), cerca(-(2 * .8 - 1)**2, -.36, 1e-9)
comprueba("parecido-red", 100 * mixto(F(7, 10)), 2 * mixto(F(9, 10)) - 1)

# Preguntas para medir una red
c = [2, 3, 3, 4, 5, 7, 10, 14]
t = [min(x, 5) for x in c]
assert sum(c) == 48 and sum(t) == 32 and t.count(5) == 4 and 30 * 29 / 2 == 435
assert F(32, 8) == 4
comprueba("preguntar-red", F(40 * 39, 2), 100 * F(20, 50))

# Red incompleta
s = F(7, 10)
ambos = sum((s if a else 1 - s) * (s if b else 1 - s) for a, b in product((0, 1), repeat=2) if a and b)
uno = sum((s if a else 1 - s) * (s if b else 1 - s) for a, b in product((0, 1), repeat=2) if a or b)
assert ambos * 200 == 98 and uno * 200 == 182 and 2 * F(98, 28) == 7
cerca(100 * F(200, 780), 25.6, .05), cerca(100 * F(98, 378), 25.9, .05), cerca(100 * s**3, 34, .4)
cerca(10 * F(27, 39), 6.92, .005)
comprueba("red-incompleta", F(8, 10)**2 * 300, 100 * (1 - F(4, 10)**2), 6 / F(3, 4))


# Contagio o parecido
def amigo(p1, p2):
    si = F(p1 * p1 + p2 * p2, p1 + p2)
    return si, F(p1 * (100 - p1) + p2 * (100 - p2), 200 - p1 - p2)


cerca(amigo(50, 10)[0], 43, .4), cerca(amigo(50, 10)[1], 24, .3), cerca(amigo(60, 20)[1], 33, .4)
assert 26 + 34 + 34 + 106 == 200 and 1 + 9 + 9 + 81 == 100
comprueba("contagio-parecido", amigo(60, 20)[0])


# Adopción por umbral
def difunde(red, n, inicio, q):
    v, si = vecinos(n, red), set(inicio)
    while True:
        n2 = si | {i for i in range(n) if F(len(v[i] & si), len(v[i])) >= q}
        if n2 == si:
            return si
        si = n2


O2 = {EDU, FINA, GUS}
assert difunde(RED, 7, O2, F(4, 10)) == O2 | {DINA} and len(difunde(RED, 7, O2, F(3, 10))) == 7 == len(difunde(RED, 7, O2 | {ANA}, F(4, 10)))
for q in (F(1, 5), F(3, 10), F(4, 10), F(1, 2), F(6, 10), F(7, 10)):
    for k in range(1, 5):
        for ini in combinations(range(7), k):
            resto = set(range(7)) - set(ini)
            frena = any(all(F(len(v[i] & set(gr)), len(v[i])) > 1 - q for i in gr) for r in range(1, len(resto) + 1) for gr in combinations(resto, r))
            assert frena == (len(difunde(RED, 7, ini, q)) < 7)
comprueba("umbral-red", 100 * (1 - F(1, 4)), min(k for k in range(9) if F(k, 8) >= F(35, 100)))

# Por quién empezar
cerca((11.7 - 8.1) / 8.1, .44, .005)
assert F(160 - 100, 26 - 20) == 10
comprueba("por-quien-empezar", 100 * F(32 - 25, 25), F(130 - 80, 25 - 15))

# Grupos en una red
q = F(7, 8) - F(9, 16)**2 - F(7, 16)**2
cerca(q, .37, .003), cerca(F(9, 16)**2 + F(7, 16)**2, .51, .003)
assert g[ANA] + g[BETO] + g[CARLA] + g[DINA] == 9 and q == F(47, 128)
comprueba("grupos-red", F(16, 20) - 2 * F(1, 4))

# Prueba con una red
mez = [sum((a in x) != (b in x) for a, b in RED) for x in combinations(range(7), 3)]
assert [mez.count(k) for k in range(1, 7)] == [2, 0, 4, 7, 14, 8] and len(mez) == 35
cerca(F(2, 35), .057, .0003), cerca(61 / 5001, .0122, .0001), cerca(1 / 15, .067, .0005)
comprueba("prueba-red", F(60, 5000), len(list(combinations(range(6), 2))))
