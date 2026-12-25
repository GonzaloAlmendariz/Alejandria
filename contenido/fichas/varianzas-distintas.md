---
en: Welch's ANOVA, Levene's test
simbolos: []
alias: [anova de Welch, Welch ANOVA, prueba de Levene, Levene test, homogeneidad de varianzas, homocedasticidad, varianzas desiguales, Brown-Forsythe, igualdad de varianzas]
preguntas: ["Un grupo varía mucho más que los otros. ¿Puedo usar el análisis de varianza?", "¿Tengo que hacer la prueba de Levene?"]
respuesta: "Si los grupos tienen tamaños y variaciones distintas, el análisis de varianza común puede dar seis veces las falsas alarmas prometidas. La versión de Welch lo evita."
formula: |
  $$\n{1}{5\,\%}\;\text{prometido}\qquad\n{2}{29\,\%}\;\text{real}$$
  1 arriba | las falsas alarmas que se aceptan
  2 abajo | las que da la versión común en un mal caso
  lee | cinco por ciento prometido y veintinueve por ciento real.
figura: varianzas-distintas
confunde:
  - [anova, "La versión común junta la variación de todos los grupos en un solo número. Welch le deja a cada uno la suya."]
  - [kruskal, "**\"Si las varianzas son distintas, paso a rangos.\"** Los rangos también se alteran. En el mismo caso, Kruskal-Wallis dio 15 % de falsas alarmas y Welch, 5 %."]
---
## La idea
El análisis de varianza común supone que todos los grupos varían igual, y calcula una sola variación con todos. **Esa cuenta la dominan los grupos con más gente.** Si el grupo chico es el que más varía, su promedio salta mucho y la prueba cree que es muy preciso.

| Quién varía más | Qué hace la versión común |
|:--|:--|
| El grupo más chico | Demasiadas falsas alarmas |
| El grupo más grande | Demasiado pocas: deja pasar diferencias reales |
| Tamaños iguales | Falla poco |

**Welch pesa cada promedio según su propia precisión.** Un grupo chico y disperso pesa poco. Cuando las variaciones sí son iguales, casi no se pierde nada. Por eso conviene como opción de siempre, igual que con [[dos-medias|dos grupos]].

**¿Y la prueba de Levene?** Pregunta si las variaciones son iguales: calcula cuánto se aleja cada persona del centro de su grupo y compara esas distancias. Sirve si la pregunta es esa, por ejemplo si un método deja resultados más parejos que otro. **No sirve para elegir la prueba.** Con pocos casos no detecta el problema, que es cuando más daño hace.

## Un ejemplo resuelto
Se simuló 8 mil veces una encuesta en tres distritos con **el mismo promedio real.** Las desviaciones eran 5, 10 y 20. Toda diferencia encontrada es una falsa alarma:

| Personas por distrito | Común | Welch | Kruskal-Wallis |
|:--|--:|--:|--:|
| 60, 30 y 10 | 29 % | 5 % | 15 % |
| 30, 30 y 30 | 7 % | 5 % | 6 % |
| 10, 30 y 60 | 1 % | 5 % | 2 % |

:::anota
$$\frac{\n{1}{29}}{\n{2}{5}}\approx6$$
1 arriba | falsas alarmas de la versión común
2 abajo | las que promete
:::

En la primera fila, el distrito con más variación tiene solo 10 personas. En la última, el que más varía tiene 60, y la versión común se vuelve ciega: casi nunca encuentra nada.

## Problemas
### Falsas alarmas esperadas
Un equipo hace 200 comparaciones donde no hay diferencias, y su prueba da 29 % de falsas alarmas en lugar de 5 %. ¿Cuántas falsas alarmas de más tendrá?
:::respuesta 48 0.5
Correcto.
:::
:::si 58
Esas son todas. Se esperaban 10.
:::
:::si 24
Esos son los puntos de más, y falta aplicarlos a 200.
:::
:::pista
$200\cdot(0.29-0.05)$.
:::
:::solución
$58-10=48$.
:::
### Precisión de un promedio
Un distrito tiene 10 entrevistas y desviación de 20. ¿Cuál es el error estándar de su promedio?
:::respuesta 6.32 0.03
Correcto.
:::
:::si 2
Dividiste entre 10. Se divide entre su raíz.
:::
:::si 40
Esa es la varianza del promedio. Falta la raíz.
:::
:::pista
$20/\sqrt{10}$.
:::
:::solución
$20/3.162=6.32$. El de 60 entrevistas y desviación 5 tiene un error de 0.65, casi diez veces menor.
:::
### Levene no salió
Con grupos de 12, 15 y 40 personas, la prueba de Levene da $p=0.20$. ¿Qué análisis se usa?
:::opciones
- El de Welch, igual :: Correcto. Con grupos chicos, Levene puede no ver una diferencia importante.
- El común, porque las varianzas son iguales :: No encontrar una diferencia no prueba que no exista.
- Kruskal-Wallis :: Cambia la pregunta y no resuelve lo de las variaciones.
:::
:::pista
¿Qué significa que una prueba no salga significativa con 12 personas?
:::
:::solución
Decidir con una prueba previa agrega otra fuente de error. Se elige Welch desde el plan.
:::

## Cuándo no vale
- **Con menos de unos 10 casos por grupo** y datos muy inclinados, Welch también falla. Se usa [[permutacion]].
- **Si la variación crece con el promedio,** como en los gastos, muchas veces conviene comparar en [[log|logaritmos]].
- **Con pesos o conglomerados** se usa una regresión con el diseño, que ya da a cada grupo su error.
- **Si lo que importa es la dispersión,** se compara y se informa: dos programas con el mismo promedio pueden ser muy distintos.

## En R
```r
set.seed(1); g <- factor(rep(1:3, c(60, 30, 10)))
prueba <- function() { y <- rnorm(100) * rep(c(5, 10, 20), c(60, 30, 10))
  c(comun = anova(lm(y ~ g))[1, 5], welch = oneway.test(y ~ g)$p.value) }
rowMeans(replicate(4000, prueba()) < 0.05)       # cerca de 0.29 y 0.05
# car::leveneTest(y ~ g) compara las variaciones
```

## Para el informe
"Los promedios se compararon con el análisis de varianza de Welch, que no supone la misma variación en todos los distritos."

## Dónde leerlo
Kroeger y otros simulan el problema en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7948897" target="_blank" rel="noreferrer">un artículo sobre nutrición</a> y muestran que cambiar a rangos no lo corrige. El manual del <a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda35a.htm" target="_blank" rel="noreferrer">NIST</a> explica la prueba de Levene. En inglés.
