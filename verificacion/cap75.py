"""Capítulo 75: evaluadores al azar, cambios en cambios, dosis, quienes cumplen, límites sin supuestos y tendencias previas."""
from statistics import NormalDist, mean

from comun import cerca, comprueba

N = NormalDist()

# Evaluadores.
cerca((52000 - 50000) / (.60 - .40), 10000), cerca(.2 * 10000, 2000)
comprueba("evaluador-azar", 100 * (.53 - .48) / (.55 - .30), 5 / 9)

# Cambios en cambios: cada valor va al que ocupa su lugar después.
antes, despues, prog = [400, 600, 800, 1000, 1200], [500, 750, 1000, 1250, 1500], [400, 400, 600, 600, 1000]
k = dict(zip(antes, despues))
assert mean(antes) == 800 and mean(despues) == 1000 and mean(prog) == 600
assert [k[y] for y in prog] == [500, 500, 750, 750, 1250] and mean(k[y] for y in prog) == 750
assert 850 - 750 == 100 and 850 - (600 + 200) == 50 and all(k[y] == 1.25 * y for y in antes)
q = dict(zip([300, 500, 700, 900], [360, 650, 980, 1350]))
assert mean(q.values()) - mean(q) == 235
comprueba("cambios-en-cambios", q[700], mean([800 - q[500], 1400 - q[900]]))

# Dosis.
cerca((40 * 3 + 20 * 4) / 60, 3.33, .005)
comprueba("dosis-doble-resta", 6 - 1.5, (40 * 3 + 10 * 8) / 50)

# Quienes cumplen: se arma una población con los tres grupos y se recupera el promedio por resta.
G = [(.10, 26), (.40, 36), (.50, 26)]
cerca(sum(p * e for p, e in G), 30), cerca((30 - .10 * 26 - .40 * 36) / .50, 26)
cerca(.60 * .60 + .40 * .35, .50), cerca(.60 * .60 / .50, .72)
comprueba("quienes-cumplen", 100 * (1 - .20 - .30), (1200 - .10 * 1500 - .30 * 1000) / .60, 100 * .40 * .30 / .50)


# Límites: se prueba con todos los rellenos extremos.
def limites(p, y1, y0):
    con = [p * y1 + (1 - p) * r for r in (0, 1)]
    sin = [(1 - p) * y0 + p * r for r in (0, 1)]
    e = [a - b for a in con for b in sin]
    return 100 * min(e), 100 * max(e)


for v, w in zip(limites(.3, .6, .4), (-40, 60)):
    cerca(v, w)
for p in (.05, .3, .5, .95):
    a, b = limites(p, .6, .4)
    cerca(b - a, 100)
cerca(limites(.11, .77, .59)[0], -55, 1.1), cerca(limites(.11, .77, .59)[1], 45, 1.1)
comprueba("cotas-sin-supuestos", limites(.5, .7, .5)[0], 45 - 30)

# Tendencias previas.
poder = lambda g: N.cdf(g - 1.96) + N.cdf(-g - 1.96)
cerca(poder(1), .17, .005), cerca(poder(1.96), .5, .001), cerca(poder(2.8), .80, .005)
comprueba("prueba-previas", .8 * 4, 1.96 * 1.5)
