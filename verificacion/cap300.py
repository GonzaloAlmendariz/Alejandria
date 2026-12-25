"""Capítulo 300: valor social de un proyecto. Parámetros del Anexo 11 del MEF, leído en diciembre de 2026."""
from comun import cerca, comprueba

# Con y sin proyecto.
cerca(16000 - 10000, 6000), cerca((16000 - 8000) / 6000 - 1, 1 / 3)
comprueba("con-sin", 210 - 150, 2.6 - 2)

# Precios sociales. Los millones son del caso de agua potable de la nota técnica.
cerca(500000 * .42, 210000), cerca(1 / 1.18, .8475, .0001)
comprueba("precio-social", 200000 * .50 + 118000 / 1.18, 10000 * 3.70 * 1.08)

# Excedente: la fórmula es el rectángulo de los usos de antes más el triángulo de los nuevos.
mitad = lambda p0, p1, q0, q1: (p0 - p1) * (q0 + q1) / 2
cerca(mitad(10, 8, 1000, 1400), 2 * 1000 + 2 * 400 / 2), cerca(mitad(10, 8, 1000, 1400), 2400)
cerca(2 * 1400 / 2400 - 1, .17, .005), cerca(.4 * 100 / 2, 20)
comprueba("excedente", mitad(5, 4, 200, 300), -mitad(2, 2.4, 500, 400))

# Valor del tiempo.
hora = lambda v, a: v * (a + .3 * (1 - a))
cerca(hora(6.81, .4), 3.95, .001), cerca(2000 * .25 * 365, 182500), cerca(182500 * hora(6.81, .4), 721000, 500)
cerca(182500 * 6.81, 1.24e6, 5000), cerca(6.81 / hora(6.81, .4) - 1, .72, .005)
comprueba("valor-tiempo", 1000 * hora(6, 0), 400 * .5 * 250 * 2)

# Valor estadístico de una vida.
cerca(40 / (2 / 100000), 2e6), cerca(40 * 100000, 4e6), cerca(465784.50, 465785, 1)
comprueba("valor-vida", 30 / (1 / 50000), 2 * 465785 - 500000)

# Años de vida ajustados.
cerca(10 * 40 + 2000 * .1, 600), cerca(200 / 600, 1 / 3), cerca(600 * .25, 150), cerca(300000 / 150, 2000), cerca(.60 / .20, 3)
comprueba("avad", 5 * 30 + 800 * .05, 180000 / (2 * 35 + 100 * .2))

# Costo de viaje: el triángulo entre las visitas de hoy y el costo con que nadie va.
cerca(1000 ** 2 / (2 * 20), 25000), cerca(sum(1000 - 20 * (x + .5) for x in range(50)), 25000), cerca(25000 / 1000, 25), cerca(1000 / 20, 50)
comprueba("costo-viaje", 600 ** 2 / (2 * 15), 800 / (2 * 10))

# Precios hedónicos.
cerca(40000 + 2000 * 80 + 15000, 215000), cerca(500 * 15000, 7.5e6)
comprueba("precio-atributo", 30000 + 1500 * 60 + 12000, 12 * .25)

# Precio social del carbono.
cerca(1200 * 30 * 3.70, 133200), cerca(1200 * 7.17 * 3.70, 31835, 1)
comprueba("precio-carbono", 500 * 30 * 3.80, 180000 / 4000)

# Pesos distributivos.
cerca(2 ** 1.3, 2.46, .005), cerca(.5 ** 1.3, .41, .005), cerca(100000 * 2 ** 1.3 - 150000, 96000, 300)
comprueba("pesos-ingreso", 1000 / 250, 100 * 2 - 150 * .5)

# Umbral y alternativas dominadas.
cerca((200 - 100) / (14 - 10), 25), cerca((500 - 200) / (20 - 14), 50), cerca(40 * 4 - 100, 60), cerca(40 * 6 - 300, -60)
comprueba("umbral-costo", (110 - 50) / (8 - 5), 30 * 6 - 120)

# Costo anual: la cuota traída a hoy devuelve la inversión.
cuota = lambda k, r, n: k * r / (1 - (1 + r) ** -n)
cerca(cuota(10000, .08, 5), 2505, .5), cerca(sum(cuota(10000, .08, 5) / 1.08 ** t for t in range(1, 6)), 10000)
cerca(cuota(15000, .08, 10), 2235, .5), cerca(cuota(1, .08, 10), .149, .0005), cerca(2505 + 400, 2905), cerca(2235 + 900, 3135)
assert cuota(15000, .08, 15) + 900 < 2905
comprueba("costo-anual", 20000 * .149, (2235 + 900) - (2505 + 400))
