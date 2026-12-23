---
en: variance of a linear combination, covariance matrix
simbolos: ["a'Σa", Σ]
alias: [matriz de covarianzas, matriz de varianzas y covarianzas, varianza de una combinación, error estándar de una diferencia, sigma mayúscula, forma cuadrática, vcov, propagación del error]
preguntas: ["¿Cuál es el error estándar de una diferencia?", "¿Qué es la matriz de covarianzas?"]
respuesta: "Para sumar o restar estimaciones no basta con sus varianzas: hace falta la covarianza. La matriz guarda todo y una sola cuenta lo resuelve."
formula: "V(\\mathbf a'\\mathbf x)=\\mathbf a'\\Sigma\\,\\mathbf a"
figura: var-combinacion
calculadora: var-combinacion
apuesta:
  p: "Dos estimaciones tienen varianza de 5 y covarianza de 3. ¿Cuál es la varianza de su diferencia?"
  o: ["4", "10", "16"]
  x: "5 + 5 − 2 × 3. Lo que comparten se cancela al restar."
confunde:
  - [covarianza, "Allá son dos variables. Aquí, cualquier cantidad, y cualquier combinación, con una sola fórmula."]
---
## Notación
- $\mathbf x$ | **Varias variables o estimaciones** al azar, en una lista. | confianza en dos instituciones
- $\mathbf a$ | **La combinación** que te interesa. | $(1,-1)$: la diferencia
- $\sigma_{ij}$ | **La covarianza** entre la $i$ y la $j$. Con $i=j$ es la varianza. | $3$
- $\Sigma$ | **La matriz de covarianzas,** con todas en su lugar. | $\begin{pmatrix}5&3\\3&5\end{pmatrix}$
- $A$ | **Varias combinaciones a la vez,** una por fila. |

## Definición y supuestos
$$\mathbf a'\mathbf x=a_1x_1+a_2x_2+\dots+a_kx_k$$
Los $a_i$ son números fijos. Los $x_i$ varían de muestra a muestra o de persona a persona. La diagonal de $\Sigma$ tiene las varianzas, y afuera están las covarianzas. Es **simétrica**: $\sigma_{ij}=\sigma_{ji}$.

## Teorema
### a. Una combinación
$$V(\mathbf a'\mathbf x)=\sum_i\sum_ja_ia_j\sigma_{ij}=\mathbf a'\Sigma\,\mathbf a$$
### b. Nunca es negativa
$\mathbf a'\Sigma\,\mathbf a\ge0$ para toda $\mathbf a$.
### c. Varias a la vez
$$V(A\mathbf x)=A\,\Sigma\,A'$$

## Demostración
### 1. Abrir el cuadrado
Llama $z_i=x_i-E(x_i)$ a cada desvío. El desvío de la combinación es $\sum a_iz_i$, y su varianza,
$$E\Bigl[\Bigl(\sum_ia_iz_i\Bigr)^2\Bigr]=E\Bigl[\sum_i\sum_ja_ia_jz_iz_j\Bigr]$$
:::usa varianzas
La varianza es la esperanza del desvío al cuadrado.
:::
### 2. Entrar la esperanza
La esperanza reparte sumas y deja afuera los números fijos:
$$\sum_i\sum_ja_ia_jE(z_iz_j)=\sum_i\sum_ja_ia_j\sigma_{ij}$$
### 3. Escribirlo con matrices
La lista $\Sigma\mathbf a$ tiene en su lugar $i$ el número $\sum_j\sigma_{ij}a_j$. Al multiplicarla por $\mathbf a'$ se suma $\sum_ia_i\sum_j\sigma_{ij}a_j$. Es lo mismo. **Queda probado (a).** Como es una varianza, no puede ser negativa. **Queda probado (b).**
:::cuenta Con dos
$\Sigma\mathbf a=\begin{pmatrix}5-3\\3-5\end{pmatrix}=\begin{pmatrix}2\\-2\end{pmatrix}$. Y $1\cdot2+(-1)(-2)=4$.
:::
### 4. Varias a la vez
Si $\mathbf a$ y $\mathbf c$ son dos filas de $A$, los mismos pasos 1 y 2 dan $\operatorname{Cov}(\mathbf a'\mathbf x,\mathbf c'\mathbf x)=\mathbf a'\Sigma\mathbf c$. Esa es justo la casilla de $A\Sigma A'$ en su fila y su columna. **Queda probado (c).**
:::usa producto
Una casilla del producto es fila por columna.
:::

## Un ejemplo resuelto
Preguntas por la confianza en el Congreso y en el Poder Judicial, de 0 a 10. Las varianzas son 5 y la covarianza, 3.

| Combinación | $\mathbf a$ | Varianza |
|---|---|---|
| La suma | $(1,1)$ | $5+5+6=16$ |
| La diferencia | $(1,-1)$ | $5+5-6=4$ |
| El promedio | $(\tfrac12,\tfrac12)$ | $16/4=4$ |

Si olvidas la covarianza, dices 10 para la suma y para la diferencia. Te equivocas hacia abajo en una y hacia arriba en la otra.

**En una encuesta.** Dos distritos con muestras separadas tienen covarianza cero: sus varianzas se suman. Pero dos grupos dentro de las mismas manzanas, o las mismas personas en dos momentos, comparten error. Restar sus errores estándar por separado no sirve: pide la diferencia al programa.

## Problemas
### Otra combinación
Con la misma $\Sigma$, ¿cuál es la varianza de $2x_1-x_2$?
:::respuesta 13
Correcto.
:::
:::si 25
Olvidaste la covarianza.
:::
:::si 37
El término cruzado es negativo: los coeficientes tienen signos distintos.
:::
:::pista
$4\cdot5+1\cdot5+2\cdot2\cdot(-1)\cdot3$.
:::
:::solución
$20+5-12=13$.
:::
### Un índice de tres
Tres preguntas tienen varianza de 4 y covarianza de 1 entre cada par. ¿Cuál es la varianza de la suma?
:::respuesta 18
Correcto.
:::
:::si 12
Faltan las covarianzas.
:::
:::si 15
Cada par aparece dos veces en la matriz.
:::
:::pista
La matriz tiene 9 casillas: 3 en la diagonal y 6 afuera.
:::
:::solución
$3\cdot4+6\cdot1=18$. Con $\mathbf a=(1,1,1)$, es la suma de todas las casillas.
:::
### Las mismas personas
Mides lo mismo antes y después. Cada promedio tiene error estándar de 2, y su correlación es de 0.75. ¿Cuál es el error estándar del cambio?
:::respuesta 1.41
Correcto. Con dos muestras separadas sería 2.83.
:::
:::si 2.83
Eso es con muestras separadas. Aquí la covarianza es 3.
:::
:::si 2
Esa es la varianza. Falta la raíz.
:::
:::pista
Covarianza: $0.75\cdot2\cdot2=3$. Varianza: $4+4-6$.
:::
:::solución
$\sqrt2=1.41$.
:::
### ¿Es posible?
Un colega te da una matriz con varianzas de 4 y 9, y covarianza de 7.
:::opciones
- No, alguna diferencia tendría varianza negativa :: Correcto. La correlación sería 7/6, más de 1.
- Sí, mientras sea simétrica :: Falta que ninguna combinación tenga varianza negativa.
- Sí, si la muestra es grande :: El tamaño de la muestra no cambia esta regla.
:::
:::pista
Con $\mathbf a=(1,-1)$: $4+9-14$.
:::
:::solución
$-1$. Imposible.
:::
### Dos porcentajes de la misma pregunta
Un 40 % va por A y un 35 % por B, con una muestra simple de 1000. ¿Por qué el margen de la ventaja no es el de la ficha técnica?
:::pista
Quien vota por A no vota por B. ¿Qué signo tiene la covarianza?
:::
:::solución
La covarianza entre las dos proporciones es negativa, $-p_Ap_B/n$. Al restar, suma: $\bigl(0.24+0.2275+2\cdot0.14\bigr)/1000=0.000748$. El error es de 2.7 puntos y el margen, de 5.4, casi el doble del de cada porcentaje.
:::

## Cuándo no vale
- **Solo para combinaciones lineales.** Un cociente o un logaritmo no lo son. Primero se aproximan con una recta: es el [[delta|método delta]].
- **La $\Sigma$ que ves es estimada.** Con pocos conglomerados puede estar muy equivocada.
- **Dos intervalos que se tocan** no prueban que la diferencia sea cero. Hay que calcular la de la diferencia.

## En R
```r
S <- matrix(c(5, 3, 3, 5), 2)
a <- c(1, -1)
t(a) %*% S %*% a                  # 4

# Con una encuesta: la diferencia entre dos grupos, con su covarianza
library(survey)
m <- svyby(~confianza, ~sexo, d, svymean, covmat = TRUE)
vcov(m)
svycontrast(m, c(1, -1))
```

## Para el informe
"La diferencia entre los dos años es de 6 puntos, con un margen de ±2.8. El cálculo tiene en cuenta que se entrevistó a las mismas personas."

## Dónde leerlo
- @lohr(4.3) y @lohr(11.3) comparan grupos dentro de una misma encuesta.

## Explícalo sin mirar
1. Qué hay en la diagonal de la matriz y qué hay afuera.
1. Por qué una diferencia puede tener menos varianza que cada parte.
1. Cuándo se puede ignorar la covarianza.
