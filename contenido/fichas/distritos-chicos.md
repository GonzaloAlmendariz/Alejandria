---
en: small-number problem, funnel plot, rate smoothing
simbolos: ["√(t₀/n)"]
alias: [gráfico de embudo de tasas, funnel plot, problema de los números pequeños, tasas inestables, suavizado de tasas, ranking de distritos, bayes empírico, mapa de tasas]
preguntas: ["¿Por qué los distritos chicos salen siempre primeros y últimos?", "¿Cómo comparo tasas de distritos con muy poca gente?"]
respuesta: "Con poca gente, un caso más o menos cambia mucho la tasa. Por eso los lugares chicos ocupan los dos extremos de casi cualquier lista."
formula: |
  $$t_0\pm1.96\sqrt{\frac{\n{1}{t_0}}{\n{2}{n}}}$$
  1 arriba | la tasa de todos juntos
  2 abajo | la gente del distrito: con menos, más ancho
  lee | la tasa general más y menos 1.96 raíz de la tasa entre la población.
figura: distritos-chicos
confunde:
  - [regresion-media, "**\"El distrito con la tasa más alta es el que tiene más riesgo.\"** Es falso muchas veces: suele ser uno chico con un caso de más. Al año siguiente casi siempre baja, sin que nadie haga nada."]
  - [sesgo-publicacion, "El embudo del metaanálisis tiene la misma forma y otro uso: ahí se busca si faltan estudios."]
---
## La idea
Una enfermedad rara afecta a 5 de cada 10 000 personas al año, igual en todas partes.
- En un distrito de 2 000 habitantes se espera 1 caso. En el 37 % de los años no habrá ninguno: tasa 0, "el mejor del país". Con dos casos, su tasa es 10, el doble del promedio.
- En uno de 200 000 se esperan 100, y casi siempre sale entre 80 y 120. Su tasa se queda entre 4 y 6.

El riesgo es el mismo. Lo que cambia es la gente. Por eso un mapa que pinta las tasas llama la atención sobre distritos grandes en superficie y casi vacíos.

**Dos formas de leerlas mejor:**

**1. Gráfico de embudo.** La población va en el eje horizontal y la tasa en el vertical. Dos curvas marcan hasta dónde llega el azar. Se angostan hacia la derecha. Solo se comenta lo que queda fuera.

**2. Tasa suavizada.** Se acerca cada tasa al promedio, más cuanto menos gente tenga. Es como agregarle al distrito $m$ personas con la tasa general:
:::anota
$$\hat t=\frac{\n{1}{y}+m\,t_0}{\n{2}{n}+m}$$
1 arriba | casos del distrito
2 abajo | su población
:::

Es la misma idea de las [[conjugados|distribuciones conjugadas]]: lo que se sabe del conjunto entra como casos ya vistos.

## Un ejemplo resuelto
Con una tasa general de 5 por 10 000, los límites al 95 % son:

| Población | Margen, por 10 000 | De | A |
|--:|--:|--:|--:|
| 2 000 | 9.8 | 0 | 14.8 |
| 20 000 | 3.1 | 1.9 | 8.1 |
| 200 000 | 1.0 | 4.0 | 6.0 |

Un distrito de 2 000 personas tuvo 4 casos: 20 por 10 000. Queda fuera del embudo. Suavizada con $m=10\,000$:
:::anota
$$\frac{4+\n{1}{5}}{2\,000+10\,000}=\n{2}{7.5}\text{ por 10 000}$$
1 arriba | los casos de 10 000 personas con la tasa general
2 abajo | sigue sobre el promedio, ya no cuatro veces
:::

Un distrito igual con cero casos no baja a 0. Queda en $5/12\,000=4.2$.

## Problemas
### Margen de un distrito mediano
La tasa general es 4 por 1000 y un distrito tiene 10 000 habitantes. ¿Cuál es el margen al 95 %, por 1000?
:::respuesta 1.24 0.006
Correcto.
:::
:::si 0.63
Ese es el error estándar. Falta multiplicarlo por 1.96.
:::
:::pista
$\sqrt{0.004/10\,000}=0.00063$.
:::
:::solución
$1.96\times0.63=1.24$. Las tasas entre 2.8 y 5.2 por mil son lo que se espera del azar.
:::
### Tasa suavizada
Un distrito de 5 000 personas tuvo 20 casos. La tasa general es 2 por 1000 y $m=5\,000$. ¿Cuál es su tasa suavizada, por 1000?
:::respuesta 3
Correcto.
:::
:::si 4
Esa es la tasa sin suavizar.
:::
:::si 2
Sumaste las personas y no los 10 casos que les corresponden.
:::
:::pista
A los 20 casos se les suman $5\,000\times0.002$.
:::
:::solución
$(20+10)/10\,000=3$ por mil. Con $n=m$ queda a mitad de camino entre 4 y 2.
:::
### Escuelas chicas
Las diez escuelas con mejor promedio de una región son chicas. Alguien propone dividir las grandes. ¿Qué falta mirar?
:::opciones
- Las diez peores: es probable que también sean chicas :: Correcto. Con pocos alumnos, el promedio varía más hacia los dos lados.
- Si las escuelas chicas son más caras :: Importa para decidir, y antes hay que saber si de verdad rinden más.
- Nada, el dato es claro :: Mirar solo un extremo de la lista esconde la mitad del dato.
:::
:::pista
¿Qué pasa en el otro extremo?
:::
:::solución
El promedio de una escuela con 20 alumnos cambia mucho por dos alumnos muy buenos o muy malos. Hay que comparar el promedio de todas las chicas con el de todas las grandes.
:::

## Cuándo no vale
- **Si muchos puntos caen fuera del embudo,** el límite está mal: los distritos se diferencian por la edad, la pobreza o la forma de registrar. Primero se ajusta por eso.
- **Suavizar esconde un problema real** en un distrito chico. Para vigilar brotes se miran los casos y no la tasa suavizada.
- **El valor de $m$ no se elige al gusto.** Se estima con lo que varían los distritos entre sí, como en un [[multinivel|modelo multinivel]].
- **Con 1900 distritos,** cerca de 95 quedan fuera del 95 % solo por azar. Se suele agregar un segundo límite, de 99.8 %.
- **En un mapa de colores** el problema no se ve, y además depende de los cortes: [[mapas-coropletas|mapa de colores por zona]]. Para buscar focos hacen falta los vecinos: [[zonas-calientes]].
- **Para seguir un mismo lugar en el tiempo,** cada mes lleva sus propios límites: [[grafico-porcentaje]].

## En R
```r
t0 <- 5e-4; n <- c(2000, 20000, 200000)
round(1e4 * 1.96 * sqrt(t0 / n), 1)                  # 9.8 3.1 1.0
round(dpois(0, 1), 2)                                # 0.37: ningún caso si se espera uno
m <- 10000; round(1e4 * (c(4, 0) + m * t0) / (2000 + m), 1)   # 7.5 4.2
```

## Para el informe
"De los 84 distritos, 5 quedan fuera de los límites de lo que se esperaría por azar para su población. Los demás no se ordenan, porque sus diferencias pueden deberse a que tienen pocos casos."

## Dónde leerlo
<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3254595/" target="_blank" rel="noreferrer">Using funnel plots in public health surveillance</a>, en inglés: por qué no ordenar lugares y cómo se arma el embudo. Sobre el suavizado, <a href="https://generic.wordpress.soton.ac.uk/gah/unit-4/4-3-small-number-problems-and-smoothing/" target="_blank" rel="noreferrer">un curso de la Universidad de Southampton</a>.
