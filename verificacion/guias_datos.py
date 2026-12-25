"""Rehace por otro camino lo que calculan las guías con datos propios.

Escribe en JSON los datos de cada caso, las cifras que debe mostrar la guía y partes que deben estar en su texto.
pruebas/guiasDatos.test.ts los compara con los modelos de src/guias/. Un modelo sin caso hace fallar la prueba.
"""
import json
from fractions import Fraction as F
from math import ceil, sqrt
from statistics import NormalDist

NORMAL = NormalDist()
Z = NORMAL.inv_cdf(0.975)
CASOS = {}


def caso(guia, cifras, dice=(), calla=(), avisos=0, **datos):
    CASOS.setdefault(guia, []).append({"datos": {k: str(v) for k, v in datos.items()}, "cifras": cifras, "dice": list(dice), "calla": list(calla), "avisos": avisos})


# Tamaño de la muestra. Se busca, de uno en uno, el primer tamaño cuyo error cabe en el margen.
def error(n, p, deff, N=None, c=0.95):
    z = NORMAL.inv_cdf((1 + c) / 2)
    return 100 * z * sqrt(p * (1 - p) * deff / n * ((N - n) / (N - 1) if N else 1))


def primero(cabe):
    n = 1
    while not cabe(n):
        n += 1
    return n


def desde_margen(e, p, deff):
    simple = primero(lambda n: error(n, p, 1) <= e)
    return ceil(F(simple) * F(str(deff)))


CASOS_TAMANO = [
    (dict(), 559, "±5", 860),
    (dict(e=3), 1549, "±3", 2384),
    (dict(e=3, b=1), 1068, "±3", 1644),
    (dict(t="50 %"), 559, "±5", 1118),
]
for datos, n, m, v in CASOS_TAMANO:
    e, b = datos.get("e", 5), datos.get("b", 10)
    assert desde_margen(e, 0.5, F(100 + 5 * (b - 1), 100)) == n
    assert ceil(F(n * 100, 50 if "t" in datos else 65)) == v
    caso("cuanta-gente", [n, m, v], [f"{n} entrevistas, con", f"{v} viviendas"], ["regiones"], **datos)

# Con una población de 1200 se corrige el tamaño ya multiplicado por el efecto de diseño.
corregido = primero(lambda n: n * (1 + (558.25 - 1) / 1200) >= 558.25)
caso("cuanta-gente", [corregido, "±5", ceil(corregido / 0.65)], ["en una población de 1200"], N="1,200")
assert corregido == 382

# Desde el presupuesto, con tres regiones.
n = 30000 // 60
n, d = 30000 // 60, 1 + 9 * 0.049
caso("cuanta-gente", [n, f"±{error(n, 0.5, d):.1f}", f"±{error(n // 3, 0.5, d):.1f}", ceil(n / 0.65)], ["3 regiones", "[encuesta de origen]"], ["temas generales"], fijo="presupuesto", k=3, r="0.049")
caso("cuanta-gente", [800, f"±{error(800, 0.5, 1.45):.1f}", 1231], ["el valor más alto del rango de referencia para temas generales del hogar"], ["[encuesta"], fijo="entrevistas", n=800)
# Los valores publicados. El efecto de diseño es el cuadrado del EDIS.
for variable, edis in dict(anemia=1.345, vacunas=1.598, secundaria=1.757, parto=2.109, moderno=2.137, unida=2.243).items():
    d = round(edis**2, 1)
    n = desde_margen(5, 0.5, d)
    caso("cuanta-gente", [n, "±5", ceil(n / 0.65)], [f"efecto de diseño de {d:g}", "ENDES 2018"], ["correlación"], origen="publicado", variable=variable)
# Un margen de 5 no sirve para una proporción de 5 %.
n = desde_margen(5, 0.05, F("1.45"))
caso("cuanta-gente", [n, "±5", ceil(n / 0.65)], avisos=1, p=5)

# El cuadro del INEI: su error estándar sale del EDIS, la proporción y los casos sin ponderar.
for p, edis, n, ee in [(0.328, 1.345, 21421, 0.004), (0.763, 1.598, 13132, 0.006), (0.803, 1.757, 38777, 0.004), (0.937, 2.109, 23089, 0.003), (0.550, 2.137, 23196, 0.007), (0.555, 2.243, 34996, 0.006)]:
    assert abs(edis * sqrt(p * (1 - p) / n) - ee) <= 0.00051, (p, edis)


# Alumnos por aula. El óptimo se busca probando todos los tamaños de aula con el mismo gasto.
def equivale(n, b, r):
    # Varianza de la media de aulas de b alumnos con correlación r, sumando la matriz de covarianzas.
    por_aula = sum(1 if i == j else r for i in range(b) for j in range(b)) / b**2
    return 1 / (por_aula / (n / b))


def optimo(a, q, r):
    return min(range(1, 400), key=lambda b: (a + q * b) * sum(1 if i == 0 else r for i in range(b)) / b)


def margen(n, d=1.0, p=0.5):
    return 100 * Z * sqrt(p * (1 - p) * d / n)


for datos in (dict(), dict(b=20), dict(r="0.40"), dict(n="1,200", b=8, r="0.05", a=100, q=4)):
    n, b, r, a, q = int(str(datos.get("n", 600)).replace(",", "")), datos.get("b", 10), float(datos.get("r", 0.15)), datos.get("a", 60), datos.get("q", 5)
    vale, mejor = equivale(n, b, r), optimo(a, q, r)
    caso("alumnos-aula", [n // b, round(vale), f"±{margen(vale):.1f}", mejor, f"S/ {n // b * a + n * q}"], [f"equivale a {round(vale)} alumnos", "[encuesta de origen]"], **datos)
assert [c["cifras"][1] for c in CASOS["alumnos-aula"][:3]] == [255, 156, 130]


# Reparto entre regiones: se entrega de una en una la entrevista a quien más lejos está de lo que le toca.
def reparte(N, n, modo, m):
    if modo == "igual":
        toca = [F(n, len(N))] * len(N)
    elif modo == "total":
        toca = [F(n * v, sum(N)) for v in N]
    else:
        # El nivel por habitante con el que los mínimos y lo proporcional suman n.
        orden = sorted(range(len(N)), key=lambda i: N[i])
        for k in range(len(N) + 1):
            fijas, libres = orden[:k], orden[k:]
            nivel = F(n - m * k, sum(N[i] for i in libres)) if libres else F(0)
            if all(nivel * N[i] >= m for i in libres):
                break
        toca = [F(m) if i in fijas else nivel * N[i] for i in range(len(N))]
    e = [int(t) for t in toca]
    while sum(e) < n:
        i = max(range(len(N)), key=lambda i: toca[i] - e[i])
        e[i] += 1
    return e


N = [900000, 420000, 160000, 60000]
for modo in ("ambos", "total", "igual"):
    e = reparte(N, 1200, modo, 150)
    pesos = [v / sum(N) for v in N]
    var = sum(w * w * 0.25 * 1.5 / k for w, k in zip(pesos, e))
    kish = 1200 * sum(k * (w / k) ** 2 for w, k in zip(pesos, e)) / sum(k * (w / k) for w, k in zip(pesos, e)) ** 2
    caso("entre-regiones", [f"±{100 * Z * sqrt(var):.1f}", f"{kish:.2f}", round(1200 / kish / 1.5)], [f"{e[0]} en Costa norte, {e[1]} en Sierra central, {e[2]} en Selva alta y {e[3]} en Selva baja"], prioridad=modo)
    CASOS["entre-regiones"][-1]["filas"] = [[str(k), f"±{margen(k, 1.5):.1f}"] for k in e]
assert CASOS["entre-regiones"][1]["filas"][3] == ["47", "±17.5"] and CASOS["entre-regiones"][0]["filas"][3] == ["150", "±9.8"]
assert [c["cifras"][0] for c in CASOS["entre-regiones"][:2]] == ["±3.6", "±3.5"]


def limpio(x):
    t = f"{x:.1f}"
    return "0.0" if t == "-0.0" else t.replace("-", "−")


def valor_p(z):
    p = 2 * NORMAL.cdf(-abs(z))
    return "Menor que 0.001" if p < 0.001 else f"{p:.3f}"


# Diferencias. La varianza de un 0 o 1 se saca de su definición.
def var(p):
    return p * (1 - p) ** 2 + (1 - p) * p**2


def prueba_poder(d, p, n, f):
    e = sqrt(2 * var(p) * f / n)
    return NORMAL.cdf(d / e - Z)


for datos in (dict(), dict(a=45, na=300, nb=250), dict(a="12.5", b="9", na=2500, nb=2100, f=1, d=2)):
    a, b, na, nb, f, d = (float(datos.get(k, v)) for k, v in dict(a=48, b=41, na=1000, nb=1000, f=1.6, d=5).items())
    pa, pb = a / 100, b / 100
    s = 100 * sqrt(var(pa) * f / na + var(pb) * f / nb)
    casos = next(n for n in range(2, 10**6) if prueba_poder(d / 100, (pa + pb) / 2, n, f) >= 0.8)
    detecta = (Z + NORMAL.inv_cdf(0.8)) * s
    lo, hi = a - b - Z * s, a - b + Z * s
    claro = lo > 0 or hi < 0
    caso("dos-grupos", [limpio(a - b), f"{limpio(lo)} a {limpio(hi)}", valor_p((a - b) / s), limpio(detecta), casos], ["Es estadísticamente significativa" if claro else "ni que sean iguales"], avisos=int(detecta > d), **datos)
caso("dos-grupos", CASOS["dos-grupos"][0]["cifras"], ["[primer grupo]: 48 %"], avisos=1, ga="")
assert CASOS["dos-grupos"][0]["cifras"][1] == "1.5 a 12.5"

for datos in (dict(), dict(quienes="mismas", r="0.6"), dict(quienes="mismas"), dict(quienes="mismas", a=20, b=26, k=400, r="0.5", f="1.3"), dict(a=30, b=41, n=800, m=500, f="1.4")):
    mismas, a, b = datos.get("quienes") == "mismas", datos.get("a", 48) / 100, datos.get("b", 44) / 100
    f, r = float(datos.get("f", 1)), float(datos.get("r", 0))
    if mismas:
        # La tabla de las dos respuestas con esa correlación, y la varianza de la resta persona por persona.
        ambos = a * b + r * sqrt(var(a) * var(b))
        tabla = {0: ambos + (1 - a - b + ambos), 1: b - ambos, -1: a - ambos}
        media = sum(d * p for d, p in tabla.items())
        s = 100 * sqrt(sum((d - media) ** 2 * p for d, p in tabla.items()) * f / datos.get("k", 1000))
    else:
        s = 100 * sqrt(var(a) * f / datos.get("n", 1000) + var(b) * f / datos.get("m", 1000))
    c = 100 * (b - a)
    lo, hi = c - Z * s, c + Z * s
    caso("dos-mediciones", [f"{limpio(c)} ± {Z * s:.1f}", f"{limpio(lo)} a {limpio(hi)}", valor_p(c / s)], ["es estadísticamente significativo" if lo > 0 or hi < 0 else "no se puede afirmar que haya cambiado"], avisos=int(mismas and "r" not in datos), **datos)
assert [c["cifras"][0] for c in CASOS["dos-mediciones"][:2]] == ["−4.0 ± 4.4", "−4.0 ± 2.8"]

# Explicación de un intervalo.
caso("explicar-intervalo", ["41 a 47", "Debajo de la mitad"], ["Entre 41 y 47 de cada 100 personas apoyan la medida.", "no llega a la mitad"])
caso("explicar-intervalo", ["47 a 53", "Incluye la mitad"], ["no se puede afirmar"], ["En cualquier punto"], p=50)
caso("explicar-intervalo", ["62.5 a 67.5", "Encima de 60 %"], ["supera 60 %"], p=65, e="2.5", v=60)

# Ficha técnica.
caso("escribir-ficha", [f"±{margen(1000, 1 + 16 * 0.05):.1f}", 1.8, 6], ["Muestra probabilística", "[tasa de respuesta]", "[encargo y financiación]"], avisos=1)
caso("escribir-ficha", [f"±{margen(2000):.1f}", 1, 6], ["2000 entrevistas"], avisos=1, n="2,000", b=1)
caso("escribir-ficha", ["No se informa", 6], ["no se conoce la probabilidad"], ["±", "95 %"], avisos=1, seleccion="cuotas")
caso("escribir-ficha", ["No se informa", 0], ["participación voluntaria", 'Pregunta: "P".'], ["±", "[", "tasa de respuesta"], seleccion="voluntaria", encargo="A", marco="B", fechas="C", pregunta="P", pesos="sexo")
assert CASOS["escribir-ficha"][0]["cifras"][0] == "±4.2"

# Evaluación de un programa: cada camino lleva a un método.
CAMINOS = {
    "Comparación por sorteo": dict(entrada="sorteo", sorteado="personas", cumplio="si"),
    "Efecto de la oferta": dict(entrada="sorteo", sorteado="personas", cumplio="no"),
    "Sorteo de grupos": dict(entrada="sorteo", sorteado="grupos", cumplio="si"),
    "Efecto de la oferta, por grupos": dict(entrada="sorteo", sorteado="grupos", cumplio="no"),
    "Regresión discontinua": dict(entrada="corte", corte="si"),
    "Discontinuidad difusa": dict(entrada="corte", corte="no"),
    "Sorteo del orden de entrada": dict(entrada="etapas", orden="sorteo"),
    "Diferencias en diferencias por etapas": dict(entrada="etapas", orden="otro", previos="si"),
    "Sin comparación confiable": dict(entrada="etapas", orden="otro", previos="no"),
    "Control sintético": dict(entrada="inscripcion", datos="ambos", lugares="pocos"),
    "Diferencias en diferencias": dict(entrada="inscripcion", datos="ambos", lugares="muchos"),
    "Variable instrumental": dict(entrada="inscripcion", datos="grupo", impulso="si"),
    "Emparejamiento y ponderación": dict(entrada="inscripcion", datos="grupo", impulso="no"),
    "Sin grupo de comparación": dict(entrada="todos", serie="no"),
    "Serie de tiempo interrumpida": dict(entrada="todos", serie="si"),
}
for titulo, camino in CAMINOS.items():
    # Lo respondido antes en otro camino no debe cambiar el resultado.
    for resto in ({}, dict(lugares="pocos", orden="sorteo", cumplio="no", impulso="si", corte="no")):
        caso("funciono", [], **{**resto, **camino})
        CASOS["funciono"][-1]["titulo"] = titulo


# Revisión de la base: se arma la lista de casos y se cuentan los que quedan.
for datos in (dict(), dict(repetidas=0, fuera=0, incompletas=0, recibidas=1000), dict(recibidas="1,250", plan=1200, fuera=1)):
    n, a, b, c, plan = (int(str(datos.get(k, v)).replace(",", "")) for k, v in dict(recibidas=1024, repetidas=12, fuera=8, incompletas=14, plan=1000).items())
    base = ["repetido"] * a + ["fuera"] * b + ["incompleto"] * c + ["bien"] * (n - a - b - c)
    quedan, quita = base.count("bien"), sum(x != "bien" for x in base)
    caso("revisar-base", [quedan, f"{quita} ({limpio(100 * quita / n)} %)", f"{limpio(100 * quedan / plan)} %"], [f"tiene {quedan} casos", "No se excluyó" if quita == 0 else f"{b} por no pertenecer"], avisos=int(quedan < plan), **datos)
assert CASOS["revisar-base"][0]["cifras"][0] == 990

# Muestra sin selección aleatoria: se prueban todas las opiniones posibles del resto, de décima en décima.
for datos in (dict(), dict(p=8, cubre=30, dif=25), dict(p=70, cubre="85", dif=10)):
    p, cubre, dif = (float(datos.get(k, v)) for k, v in dict(p=55, cubre=60, dif=20).items())
    valores = [cubre / 100 * p + (1 - cubre / 100) * r / 10 for r in range(1001) if abs(r / 10 - p) <= dif + 1e-9]
    lo, hi = min(valores), max(valores)
    caso("sin-sorteo", [f"{limpio(lo)} a {limpio(hi)}", limpio(max(p - lo, hi - p))], ["no lleva margen de error", f"entre {limpio(lo)} % y {limpio(hi)} %"], avisos=int(lo < 50 < hi), **datos)
assert CASOS["sin-sorteo"][0]["cifras"][0] == "47.0 a 63.0"

# Comparación por costo: se prueba cada programa contra todos los demás.
def en_soles(x):
    return str(round(x)) if x >= 100 else f"{x:.1f}".removesuffix(".0")


PROGRAMAS = [("Desayuno", 120, 8), ("Tutoría", 300, 10), ("Kits escolares", 80, 4)]
for programas, P, s in ((PROGRAMAS, 60000, 25), (PROGRAMAS, 60000, 5), ([("A", 50, 5), ("B", 60, 5), ("C", 200, 8)], 10000, 25)):
    mejor = min(programas, key=lambda f: F(f[1], f[2]))
    peores = [f for f in programas if any(g != f and g[1] <= f[1] and g[2] >= f[2] for g in programas)]
    siguen = [(F(f[1] - mejor[1], f[2] - mejor[2]), f[0]) for f in programas if f[2] > mejor[2] and f not in peores]
    # El orden es seguro si el primero gana en todas las esquinas: el suyo bajo y el de otro alto.
    seguro = all(mejor[1] / (mejor[2] * (100 - s)) <= f[1] / (f[2] * (100 + s)) for f in programas if f != mejor)
    gente = P // mejor[1]
    caso("comparar-costos", [f"S/ {en_soles(mejor[1] / mejor[2])}", gente, en_soles(gente * mejor[2])] + ([f"S/ {en_soles(float(min(siguen)[0]))}"] if siguen else []),
         [f"{mejor[0]} tiene el menor costo", "se mantiene" if seguro else "podría cambiar"], avisos=int(not seguro) + int(bool(peores)), P=P, s=s, t="\n".join("|".join(map(str, f)) for f in programas))
    CASOS["comparar-costos"][-1].update(titulo=mejor[0], filas=[[en_soles(c / e), str(P // c)] for _, c, e in programas])
assert CASOS["comparar-costos"][0]["cifras"] == ["S/ 15", 500, "4000", "S/ 90"]


# Resultado esperado: se reparte a la población en grupos y se cuentan, con fracciones, los que cambian.
for datos in ({}, dict(m=400), dict(m=""), dict(u=100, m=800), dict(y=75, e=10, m=""), dict(G=500, c=100, u=80, e=30, C=48000, m=390)):
    d = dict(G=10000, c=70, u=50, y=40, e=12, C=630000, m=2000) | datos
    usan = F(d["G"]) * F(d["c"], 100) * F(d["u"], 100)
    con, sin = usan * F(d["y"] + d["e"], 100), usan * F(d["y"], 100)
    por, meta = float(d["C"] / (con - sin)), d["m"]
    corto = bool(meta) and con - sin < meta
    caso("resultado-esperado", [round(usan), round(con - sin), f"S/ {round(por)}" if por >= 100 else f"S/ {por:.1f}", f"{float(100 * (con - sin) / d['G']):.1f} puntos"],
         [f"{round(con)} tendrán el resultado", f"y {round(sin)} lo tendrían también"] + (["no tiene respaldo" if corto else "cabe en este"] if meta else []), [] if meta else ["meta"], avisos=int(corto) + int(d["y"] >= 70), **datos)
assert CASOS["resultado-esperado"][0]["cifras"] == [3500, 420, "S/ 1500", "4.2 puntos"]


# Síntesis: el promedio se busca como el punto con menor suma de cuadrados, y la variación, igualando Q a lo que se espera.
def minimo(E, tau2):
    a, b = min(y for y, _ in E), max(y for y, _ in E)
    for _ in range(200):
        c, d = a + (b - a) / 3, b - (b - a) / 3
        a, b = (a, d) if sum((y - c) ** 2 / (e * e + tau2) for y, e in E) < sum((y - d) ** 2 / (e * e + tau2) for y, e in E) else (c, b)
    return (a + b) / 2


for E in ([(12, 4), (5, 2), (3, 1), (9, 3)], [(4, 2), (5, 2), (4.5, 1.5), (5, 1), (4, 1)], [(-4, 1), (0, 1), (2, 1), (4, 1), (8, 1), (14, 1)], [(0.2, 0.1), (-0.1, 0.1), (0.05, 0.05)]):
    w = [1 / e**2 for _, e in E]
    Q = sum((y - minimo(E, 0)) ** 2 / e**2 for y, e in E)
    # Si los efectos varían con varianza t, Q vale en promedio k - 1 + t por la suma de w(1 - w/S).
    tau2 = max(0, (Q - len(E) + 1) / sum(a * (1 - a / sum(w)) for a in w))
    m, v = minimo(E, tau2), [1 / (e * e + tau2) for _, e in E]
    ee, I = 1 / sqrt(sum(v)), max(0, 100 * (Q - len(E) + 1) / Q) if Q > 1e-9 else 0
    d = 2 if max(abs(m), ee) < 1 else 1
    x = lambda z: f"{0 if abs(z) < 0.5 / 10**d else z:.{d}f}".replace("-", "−")
    lo, hi = m - Z * ee, m + Z * ee
    caso("juntar-estudios", [x(m), f"{x(lo)} a {x(hi)}", x(sqrt(tau2)), f"{round(I)} %"], [f"{len(E)} estudios", "no incluye el cero" if lo > 0 or hi < 0 else "incluye el cero:"], avisos=int(len(E) < 5) + int(I > 75), t="\n".join(f"E{i}|{y}|{e}" for i, (y, e) in enumerate(E)))
    CASOS["juntar-estudios"][-1]["filas"] = [[f"{round(100 * a / sum(v))} %", f"±{x(Z * e)}"] for a, (_, e) in zip(v, E)]

# Revisión de un informe: cuántas observaciones salen y si alguna impide atribuir el resultado.
BIEN = dict(grupo="sorteo", perdida="poca", margen="si", unidad="persona", plan="antes", tamano="si", alcance="medido")
for cambios, titulo in ((dict(), "Sin observaciones en lo revisado"), (dict(margen="no"), "Se puede usar con reservas"), (dict(grupo="voluntario", perdida="pareja", unidad="calla", plan="despues"), "No permite atribuir el resultado al programa"), (dict(perdida="calla", unidad="mal", tamano="no"), "Se puede usar con reservas"),
                        (dict(grupo="antes"), "No permite atribuir el resultado al programa"), (dict(perdida="distinta", unidad="mal"), "No permite atribuir el resultado al programa"), (dict(grupo="metodo", unidad="bien"), "Sin observaciones en lo revisado")):
    quedan = [k for k, v in cambios.items() if v not in ("metodo", "bien")]
    caso("revisar-informe", [len(quedan)], [f"{len(quedan)}) "] if quedan else ["no tiene observaciones"], [f"{len(quedan) + 1}) "], **{**BIEN, **cambios})
    CASOS["revisar-informe"][-1]["titulo"] = titulo
caso("revisar-informe", [4], ["1) una tabla que compare", "4) a quiénes representa"], ["5) "])
CASOS["revisar-informe"][-1]["titulo"] = "No permite atribuir el resultado al programa"
caso("revisar-informe", [7], ["1) datos de un grupo parecido", "7) a quiénes representa"], grupo="antes", perdida="calla", margen="no", unidad="calla", plan="calla", tamano="no", alcance="todos")
CASOS["revisar-informe"][-1]["titulo"] = "No permite atribuir el resultado al programa"

if __name__ == "__main__":
    print(json.dumps(CASOS, ensure_ascii=False))
