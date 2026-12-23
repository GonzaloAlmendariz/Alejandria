---
en: delta method, linearization
simbolos: ["g'(θ)", "∇g"]
alias: [método delta, delta method, linealización de varianza, taylor linearization, error estándar de una razón, error estándar de un logaritmo, error del logit, propagación de errores, varianza de un cociente]
preguntas: ["¿Cuál es el error estándar de un logaritmo o de un cociente?", "¿Qué es la linealización de Taylor?"]
respuesta: "Si transformas un estimador, su error se transforma con la pendiente. En un cociente, basta calcular el error de un residuo por persona."
formula: "\\text{EE}\\bigl(g(\\hat\\theta)\\bigr)\\approx|g'(\\theta)|\\,\\text{EE}(\\hat\\theta)"
figura: delta
calculadora: delta
apuesta:
  p: "Un promedio de 50 tiene error estándar de 2. ¿Cuál es, más o menos, el de su logaritmo?"
  o: ["0.04", "0.69", "2"]
  x: "La pendiente del logaritmo en 50 es 1/50. Es un error relativo de 4 %."
confunde:
  - [replicas, "Las réplicas sacan el mismo error repitiendo el cálculo muchas veces, sin derivar nada."]
---
## Notación
- $\hat\theta$ | **Un estimador** cuyo error conoces. | $\hat p=0.30$
- $g$ | **La transformación.** | el logit
- $g'(\theta)$ | **Su pendiente** en el valor real. En la práctica, en el estimado. | $4.76$
- $\hat R=\bar y/\bar x$ | **Una razón** de dos promedios. | $0.6$
- $e_i=y_i-\hat Rx_i$ | **El residuo** de la razón. |
- $\nabla g,\ \Sigma$ | Con varios estimadores: **las pendientes** y su matriz de covarianzas. |

## Definición y supuestos
**Linealizar** es cambiar $g(\hat\theta)$ por su recta de Taylor alrededor de $\theta$, y calcular la varianza de esa recta.

Supuestos:
1. $\hat\theta$ cae casi siempre cerca de $\theta$: la muestra es grande.
1. $g$ tiene derivada en $\theta$, y no es cero.
1. La varianza de partida ya incluye el diseño: estratos, conglomerados y pesos.

## Teorema
### a. Una variable
$$V\bigl(g(\hat\theta)\bigr)\approx g'(\theta)^2\,V(\hat\theta)$$
### b. Varias
$$V\bigl(g(\hat{\boldsymbol\theta})\bigr)\approx\nabla g'\,\Sigma\,\nabla g$$
### c. Una razón
$$V(\hat R)\approx\frac1{\mu_x^2}\,V(\bar e),\qquad e_i=y_i-Rx_i$$

## Demostración
### 1. Cambiar la curva por su recta
$$g(\hat\theta)\approx g(\theta)+g'(\theta)(\hat\theta-\theta)$$
Lo que sobra es del tamaño de $(\hat\theta-\theta)^2$. Si el error estándar baja como $1/\sqrt n$, lo que sobra baja como $1/n$: con muestras grandes no cuenta.
:::usa taylor
La recta falla, a lo más, en $\tfrac12Mh^2$.
:::
### 2. La varianza de una recta
$g(\theta)$ y $g'(\theta)$ son números fijos. Sumar una constante no cambia la varianza, y multiplicar por otra la multiplica por su cuadrado. **Queda probado (a).**
:::cuenta El logit de 30 %
La derivada es $1/(0.3\cdot0.7)=4.76$. El error de $\hat p$ con 600 casos es 0.0187. El del logit: $4.76\cdot0.0187=0.0891$.
:::
### 3. Con varias
La recta es ahora $g(\boldsymbol\theta)+\nabla g'(\hat{\boldsymbol\theta}-\boldsymbol\theta)$. Es una combinación lineal de estimadores. **Queda probado (b).**
:::usa var-combinacion
La varianza de una combinación es $\mathbf a'\Sigma\mathbf a$.
:::
### 4. La razón
Con $g(\bar y,\bar x)=\bar y/\bar x$, las derivadas parciales en $(\mu_y,\mu_x)$ son $\dfrac1{\mu_x}$ y $-\dfrac{\mu_y}{\mu_x^2}=-\dfrac R{\mu_x}$. La recta queda
$$\hat R\approx R+\frac1{\mu_x}\bigl[(\bar y-\mu_y)-R(\bar x-\mu_x)\bigr]$$
Como $\mu_y=R\mu_x$, el corchete es $\bar y-R\bar x=\bar e$. **Queda probado (c).**
:::nota Un truco que sirve siempre
Un estimador complicado se vuelve el promedio de un residuo por persona. Con ese residuo se usa la fórmula del diseño, la que sea.
:::

## Un ejemplo resuelto
**Cuatro aulas enteras.** Es el porcentaje de la ficha de [[replicas|réplicas]]: 60 síes entre 100 alumnos, y $\hat R=0.6$.

| Aula | Síes | Alumnos | $e=\text{síes}-0.6\cdot\text{alumnos}$ |
|---|---|---|---|
| 1 | 14 | 20 | 2 |
| 2 | 15 | 30 | −3 |
| 3 | 8 | 20 | −4 |
| 4 | 23 | 30 | 5 |

1. **Varianza de los residuos:** $(4+9+16+25)/3=18$.
1. **De su promedio,** con 4 aulas: $18/4=4.5$.
1. **Dividir entre $\bar x^2=25^2$:** $4.5/625=0.0072$.
1. **Error estándar:** 0.085. Las réplicas daban 0.087.

**El logit de una proporción.** 30 % aprueba, con 600 casos. En logit, el intervalo es $-0.847\pm1.96\cdot0.0891$. De vuelta a porcentaje va de 26.5 a 33.8. El directo va de 26.3 a 33.7. El primero nunca se sale de 0 a 100, y eso ayuda con porcentajes muy chicos.

**Gasto entre ingreso.** Promedios de 14 y 40 soles, desviaciones de 6 y 20, correlación de 0.8 y 400 hogares. La razón es 0.35:
$$\frac{36-2(0.35)(96)+0.35^2(400)}{400\cdot1600}=0.0000278$$
El error es 0.0053. Si trataras el ingreso como un número fijo, dirías 0.0075.

## Problemas
### Un cuadrado
$\hat\theta=10$ con error estándar de 0.5. ¿Cuál es el de $\hat\theta^2$?
:::respuesta 10
Correcto. La pendiente de $x^2$ en 10 es 20.
:::
:::si 0.25
No se eleva el error al cuadrado. Se multiplica por la pendiente.
:::
:::si 5
La pendiente es $2\cdot10$.
:::
:::pista
$20\cdot0.5$.
:::
:::solución
10.
:::
### Volver de un logaritmo
Un coeficiente en logaritmo es 0.20 con error de 0.05. ¿Cuál es el error estándar de $e^{0.20}$?
:::respuesta 0.061
Correcto. Para el intervalo, conviene calcularlo en logaritmo y después transformar los extremos.
:::
:::si 0.05
Falta multiplicar por la pendiente, que es $e^{0.20}$.
:::
:::pista
$1.221\cdot0.05$.
:::
:::solución
0.061.
:::
### Una razón
Diez conglomerados tienen en promedio 40 personas. Los residuos $e$ tienen varianza de 160. ¿Cuál es el error estándar de la razón?
:::respuesta 0.1
Correcto.
:::
:::si 4
Falta dividir entre $\bar x$.
:::
:::si 0.32
Falta dividir la varianza entre los 10 conglomerados.
:::
:::pista
$\sqrt{160/10}/40$.
:::
:::solución
$4/40=0.1$.
:::
### ¿Dónde no sirve?
Quieres el error de $\hat p(1-\hat p)$ y $\hat p=0.5$. El método delta da cero. ¿Por qué?
:::opciones
- Ahí la pendiente es cero :: Correcto. Es una cima: la recta es plana y no ve lo que dobla. Hace falta la parábola.
- La muestra es muy chica :: Pasa con cualquier tamaño.
- El error de verdad es cero :: Con 100 casos es de 0.0035. Todas las muestras caen hacia abajo.
:::
:::pista
Deriva $p(1-p)$.
:::
:::solución
$1-2p=0$ en 0.5.
:::
### Más parecidas, menos error
En el ejemplo del gasto y el ingreso, ¿por qué el error de la razón es menor que si el ingreso fuera fijo?
:::pista
¿Qué pasa con las dos muestras cuando te toca gente de ingresos altos?
:::
:::solución
Si te toca gente con más ingreso, también gasta más. Arriba y abajo suben juntos y la razón casi no cambia. En la fórmula es el término $-2R\operatorname{Cov}$. Si la correlación fuera cero, el error subiría en vez de bajar.
:::

## Cuándo no vale
- **Donde la pendiente es cero,** como se vio.
- **Con muestras chicas,** o si el denominador puede quedar cerca de cero. La distribución sale torcida.
- **No arregla el diseño.** Si la varianza de partida ignora los conglomerados, la transformada también.

## En R
```r
p <- 0.30; ee <- sqrt(p * (1 - p) / 600)
ee / (p * (1 - p))                               # 0.0891
plogis(qlogis(p) + c(-1, 1) * 1.96 * 0.0891)     # 0.265 0.338

si <- c(14, 15, 8, 23); n <- c(20, 30, 20, 30)
e <- si - sum(si) / sum(n) * n
sqrt(var(e) / 4) / mean(n)                       # 0.085

library(survey)                                  # lo hace solo
svyratio(~si, ~n, svydesign(~1, data = data.frame(si, n)))
```

## Para el informe
"El error estándar del ratio se estimó por linealización de Taylor, tomando el aula como unidad primaria."

## De vuelta a Lohr
- @lohr(9.1) es esta ficha: linealización para cualquier función de totales.
- @lohr(4.1) usa el caso de la razón.

Un <a href="https://arxiv.org/pdf/2206.15310" target="_blank" rel="noreferrer">tutorial del método delta con código en R</a>, en inglés.

## Explícalo sin mirar
1. Por qué el error se multiplica por la pendiente.
1. Qué residuo se calcula en una razón.
1. Dónde falla, y por qué.
