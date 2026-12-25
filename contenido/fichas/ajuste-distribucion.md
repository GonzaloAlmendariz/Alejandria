---
en: Q-Q plot, goodness of fit
simbolos: ["O_k", "E_k"]
alias: [gráfico de cuantiles, gráfico Q-Q, QQ plot, gráfico de probabilidad normal, bondad de ajuste, prueba de normalidad, Shapiro-Wilk, Kolmogorov-Smirnov]
preguntas: ["¿Cómo sé si mis datos son normales?", "¿Hace falta una prueba de normalidad?"]
respuesta: "Para saber si unos datos siguen una distribución se comparan sus cuantiles con los de ella. Si forman una recta, se parecen. La forma del desvío dice qué falla."
formula: |
  $$\n{1}{y_{(i)}}\quad\text{contra}\quad\n{2}{F^{-1}}\Bigl(\n{3}{\frac{i-0.5}n}\Bigr)$$
  1 abajo | el dato número $i$, ya ordenados
  2 arriba | el cuantil de la distribución teórica
  3 abajo | qué parte de los datos queda por debajo
  lee | cada dato ordenado se dibuja contra el cuantil que tendría en la distribución teórica.
figura: ajuste-distribucion
confunde:
  - [forma-datos, "**\"Primero hago una prueba de normalidad y según eso elijo.\"** Es una mala regla. Con pocos casos la prueba no detecta nada y con miles rechaza por diferencias que no importan. Se mira el gráfico."]
  - [ji, "La chi cuadrado de esa ficha compara dos preguntas de una tabla. Aquí compara un conteo con una distribución teórica, con la misma cuenta."]
---
## La idea
Casi todo modelo dice algo sobre la forma: residuos normales, conteos de [[poisson|Poisson]], ingresos [[lognormal|lognormales]]. Hay dos maneras de revisarlo.

**Con números continuos, el gráfico de cuantiles.** Ordena los datos. El más chico de 20 debería estar cerca del percentil 2.5 de la distribución; el siguiente, cerca del 7.5; y así. Se dibuja cada dato contra ese valor.

| Lo que se ve | Lo que indica |
|:--|:--|
| Una recta | la forma coincide, con cualquier media y desviación |
| El extremo derecho sube sobre la recta | cola a la derecha |
| Los dos extremos se apartan, abajo a la izquierda y arriba a la derecha | más valores lejanos que en una normal |
| Escalones | pocos valores distintos, o respuestas redondeadas |

Los puntos de los extremos siempre bailan un poco. Conviene mirar también unas muestras simuladas de la distribución teórica, con el mismo tamaño, para saber cuánto baile es normal.

**Con conteos, observados contra esperados:**
:::anota
$$\chi^2=\sum_k\frac{(\n{1}{O_k}-\n{2}{E_k})^2}{E_k}$$
1 arriba | cuántos casos hubo con ese conteo
2 abajo | cuántos daría la distribución
:::

Los grados de libertad son las categorías, menos 1, menos lo que se estimó con los datos.

## Un ejemplo resuelto
En 100 días hubo 2 reclamos por día, en promedio. ¿Siguen una Poisson?

| Reclamos | 0 | 1 | 2 | 3 | 4 | 5 o más |
|:--|--:|--:|--:|--:|--:|--:|
| Días observados | 30 | 25 | 15 | 10 | 8 | 12 |
| Días esperados | 13.5 | 27.1 | 27.1 | 18.0 | 9.0 | 5.3 |

La suma da $\chi^2=37.9$. Con $6-1-1=4$ grados de libertad, lo que pasa de 9.5 es raro. No es Poisson.

La tabla dice además por qué: sobran días sin reclamos y días con muchos. Es la huella de la [[binomial-negativa|dispersión extra]]. Quizá los reclamos vienen juntos cuando falla el servicio.

## Problemas
### Ceros esperados
En 200 hogares, los episodios de diarrea por hogar tienen media 1. Si fuera una Poisson, ¿en cuántos hogares no habría ninguno?
:::respuesta 73.6 0.5
Correcto.
:::
:::si 0.37
Esa es la proporción. Falta multiplicar por 200.
:::
:::si 126.4
Esos son los hogares con al menos un episodio.
:::
:::pista
$e^{-1}=0.368$.
:::
:::solución
$200\cdot e^{-1}=73.6$ hogares. Si hay 120 sin episodios, la Poisson no describe esos datos.
:::
### Grados de libertad
Se compara el número de hijos (0, 1, 2, 3, 4 o más) con una Poisson cuya media se estimó con los mismos datos. ¿Cuántos grados de libertad tiene la prueba?
:::respuesta 3
Correcto.
:::
:::si 4
Falta restar uno más, por la media que se estimó con los datos.
:::
:::si 5
Esas son las categorías.
:::
:::pista
Categorías, menos 1, menos lo estimado.
:::
:::solución
$5-1-1=3$.
:::
### Prueba con miles de casos
Los residuos de un modelo con 8000 personas forman casi una recta en el gráfico de cuantiles. La prueba de normalidad da $p<0.001$. ¿Qué se hace?
:::opciones
- Se sigue con el modelo y se muestra el gráfico :: Correcto. Con 8000 casos, la prueba detecta desvíos mínimos. Los promedios y coeficientes casi no dependen de ellos.
- Se descarta el modelo :: La prueba dice que la forma no es exactamente normal. No dice que el desvío cambie el resultado.
- Se quitan casos hasta que la prueba no rechace :: Eso cambia los datos para que la prueba calle.
:::
:::pista
¿Qué mide un valor p cuando la muestra es enorme?
:::
:::solución
Ninguna variable real es exactamente normal, y con suficientes casos cualquier prueba lo nota. Lo que importa es si el desvío cambia el intervalo. Con 8000 casos, el límite central se encarga de los promedios. En predicciones para una persona, en cambio, la forma sí importa.
:::

## Cuándo no vale
- **No probar que algo es normal no demuestra que lo sea.** Con 15 casos casi ninguna forma se rechaza.
- **Con pesos de encuesta,** el gráfico simple describe a la muestra, no a la población.
- **Las casillas con menos de 5 casos esperados** hacen poco confiable la chi cuadrado. Se juntan.
- **Que dos distribuciones se parezcan en el centro** no dice nada de las colas, que es donde están los casos más caros.
- **Para comparar dos muestras entre sí** está [[kolmogorov]]. Antes de una prueba t, esta revisión no hace falta: [[probar-normalidad]].

## En R
```r
set.seed(3); y <- exp(rnorm(200, 7, 0.7))
qqnorm(y); qqline(y)               # se curva hacia arriba
qqnorm(log(y)); qqline(log(y))     # una recta
O <- c(30, 25, 15, 10, 8, 12)
E <- 100 * c(dpois(0:4, 2), 1 - ppois(4, 2))
sum((O - E)^2 / E)                 # 37.9
pchisq(37.9, 4, lower.tail = FALSE)
```

## Para el informe
"La normalidad de los residuos se revisó con un gráfico de cuantiles, en el anexo. Hay un leve exceso de valores altos, que no cambia las conclusiones: con errores robustos, los intervalos son casi iguales."

## Dónde leerlo
<a href="https://www.itl.nist.gov/div898/handbook/eda/section3/normprpl.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.3.21, en inglés: cómo se construye y se lee el gráfico de probabilidad normal.
