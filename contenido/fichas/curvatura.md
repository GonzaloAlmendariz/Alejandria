---
en: Fisher information, standard error from the likelihood
simbolos: ["I(θ)", "J"]
alias: [información de fisher, fisher information, curvatura, información observada, matriz hessiana, hessiano, error estándar de máxima verosimilitud, distribución asintótica]
preguntas: ["¿De dónde sale el error estándar de una logística?", "¿Qué es la información de Fisher?"]
respuesta: "Un cerro angosto descarta rápido los valores vecinos: hay poca duda. Uno chato, mucha. El error estándar es uno entre la raíz de la curvatura."
formula: "\\text{EE}(\\hat\\theta)\\approx\\frac1{\\sqrt{-\\ell''(\\hat\\theta)}}"
figura: curvatura
calculadora: curvatura
apuesta:
  p: "Cuadruplicas la muestra y la proporción sale igual. ¿Qué le pasa a la curvatura del cerro?"
  o: ["Es cuatro veces mayor", "Es el doble", "No cambia"]
  x: "Cada dato suma su propia curvatura. El error estándar, uno entre la raíz, baja a la mitad."
confunde:
  - [maximo-curva, "La cumbre dice cuál es la estimación. La curvatura, cuánto confiar en ella."]
---
## Notación
- $\ell(\theta)$ | **El logaritmo de la verosimilitud.** |
- $U=\ell'(\theta)$ | **El puntaje,** su pendiente. |
- $J=-\ell''(\hat\theta)$ | **La información observada:** la curvatura en la cumbre, con signo positivo. | $416.7$
- $I(\theta)=E[-\ell'']$ | **La información de Fisher:** la curvatura promedio. | $n/[p(1-p)]$
- $\theta_0$ | **El valor real.** |

## Definición y supuestos
La **información** mide cuánto se dobla el cerro. Con datos independientes, es la suma de lo que aporta cada uno: $I(\theta)=n\,i(\theta)$.

Supuestos, los mismos de la ficha anterior, y además:
1. La muestra es grande y la cumbre está cerca de $\theta_0$.
1. $\theta_0$ no está en un borde.
1. $\ell$ se parece a una parábola en el tramo que importa.

## Teorema
### a. Dos formas de medir lo mismo
$$V\bigl[U(\theta_0)\bigr]=E\bigl[-\ell''(\theta_0)\bigr]=I(\theta_0)$$
### b. El error estándar
Con muestras grandes, $\hat\theta$ es casi normal alrededor de $\theta_0$, con
$$V(\hat\theta)\approx\frac1{I(\theta_0)}$$
### c. Es el de siempre
Para una proporción, $1/\sqrt J=\sqrt{\hat p(1-\hat p)/n}$.

## Demostración
### 1. Derivar otra vez
Para un dato, $E[f'/f]=0$ para cualquier $\theta$, es decir, $\sum_y(\ln f)'f=0$. Deriva de nuevo con la regla del producto:
$$\sum_y(\ln f)''f+\sum_y(\ln f)'f'=0$$
Como $f'=(\ln f)'f$, el segundo término es $E[((\ln f)')^2]$. Entonces
$$E\bigl[((\ln f)')^2\bigr]=E\bigl[-(\ln f)''\bigr]$$
El puntaje promedia cero, así que a la izquierda está su varianza. Con $n$ datos independientes, las dos partes se multiplican por $n$. **Queda probado (a).**
:::usa maximo-curva
El puntaje promedia cero en el valor real.
:::
### 2. De la pendiente a la distancia
En la cumbre la pendiente es cero. Imita la pendiente con su recta alrededor de $\theta_0$:
$$0=U(\hat\theta)\approx U(\theta_0)+\ell''(\theta_0)(\hat\theta-\theta_0)$$
La curvatura es una suma de $n$ términos, y con muestras grandes se parece a su promedio: $-\ell''\approx I$. Despeja:
$$\hat\theta-\theta_0\approx\frac{U(\theta_0)}{I(\theta_0)}$$
:::usa taylor
Una recta en lugar de la curva.
:::
### 3. Su varianza y su forma
La varianza es $\dfrac{V(U)}{I^2}=\dfrac I{I^2}=\dfrac1I$. Y $U$ es una suma de muchos términos independientes, así que es casi normal. **Queda probado (b).**
:::usa limite-central
Una suma de muchos términos independientes es casi normal.
:::
### 4. En una proporción
$$-\ell''(p)=\frac k{p^2}+\frac{n-k}{(1-p)^2}$$
En $\hat p=k/n$ queda $\dfrac n{\hat p}+\dfrac n{1-\hat p}=\dfrac n{\hat p(1-\hat p)}$. **Queda probado (c).**
:::cuenta 60 de 100
$J=100/0.24=416.7$. La raíz es 20.4. El error estándar es $1/20.4=0.049$.
:::

## Un ejemplo resuelto
60 de 100 aprueban una ordenanza.
1. **Cumbre:** 0.60.
1. **Curvatura:** 416.7.
1. **Error estándar:** 0.049.
1. **Intervalo:** de 0.504 a 0.696.

**¿Qué tan buena es la parábola?** En $p=0.5$ el cerro real baja 2.01 desde la cumbre, y la parábola, $\tfrac12\cdot416.7\cdot0.01=2.08$. Casi iguales.

**Con 6 de 10** la forma es la misma y todo se achica diez veces: la curvatura es 41.7 y el error, 0.155.

**En la escala del logit,** la curvatura es $np(1-p)=24$ y el error, $1/\sqrt{24}=0.204$. Es lo que muestra `glm`, y lo mismo que da el método delta.

## Problemas
### Del cerro al error
La segunda derivada en la cumbre es $-100$. ¿Cuál es el error estándar?
:::respuesta 0.1
Correcto.
:::
:::si 0.01
Falta la raíz.
:::
:::pista
$1/\sqrt{100}$.
:::
:::solución
0.1.
:::
### Proporción chica
20 de 200 dijeron que sí. ¿Cuánto vale la curvatura en la cumbre?
:::respuesta 2222 5
Correcto. El error es 0.021.
:::
:::si 18
Esa es $np(1-p)$, la de la escala del logit.
:::
:::pista
$200/(0.1\cdot0.9)$.
:::
:::solución
2222.
:::
### Un promedio
Con datos normales de desviación 8, cada uno aporta una información de $1/64$ sobre el promedio. Con 256 datos, ¿cuál es el error estándar?
:::respuesta 0.5
Correcto. Es $8/\sqrt{256}$.
:::
:::si 4
Esa es la información total.
:::
:::pista
$I=256/64=4$.
:::
:::solución
$1/\sqrt4=0.5$.
:::
### Un cerro torcido
Con 1 sí de 20, el intervalo de más y menos 1.96 errores va de $-0.05$ a $0.15$. ¿Qué falló?
:::opciones
- El cerro es muy asimétrico y la parábola no se parece :: Correcto. Está pegado al borde. Conviene el intervalo por razón de verosimilitud, o el de Wilson.
- La cumbre está mal calculada :: Es 0.05, y está bien.
- El error estándar debería ser cero :: Eso pasaría con 0 de 20, y también sería engañoso.
:::
:::pista
¿Cómo se ve la curva cerca de $p=0$?
:::
:::solución
La parábola.
:::
### Una encuesta de manzanas
Usas `glm` común con datos de una encuesta por manzanas. ¿Qué pasa con los errores estándar?
:::pista
¿La curvatura sabe que los vecinos se parecen?
:::
:::solución
Salen chicos. La curvatura suma la información de cada persona como si fueran independientes. Con vecinos parecidos, el puntaje varía más de lo que dice la curvatura, y (a) deja de valer. La varianza correcta es $V(U)/I^2$, con $V(U)$ estimada por manzanas. Eso hace `svyglm`, y se llama error de sándwich.
:::

## Cuándo no vale
- **Con pocos datos o cerca de un borde,** la parábola no imita el cerro.
- **Si el modelo está mal,** $V(U)$ y la curvatura ya no coinciden. El sándwich corrige el error, no el modelo.
- **Si el tramo posible depende de $\theta$,** como en una uniforme de 0 a $\theta$, nada de esto vale.

## En R
```r
l <- function(p) 60 * log(p) + 40 * log(1 - p)
o <- optim(0.5, function(p) -l(p), method = "BFGS", hessian = TRUE)
1 / sqrt(o$hessian)                               # 0.049

m <- glm(cbind(60, 40) ~ 1, family = binomial)
sqrt(vcov(m))                                     # 0.204, en logit
confint(m)                                        # por razón de verosimilitud
```

## Para el informe
"Los errores estándar provienen de la matriz de información, corregida por el diseño muestral con linealización."

## Dónde leerlo
- @lohr(11.6), para el caso de encuestas.
- <a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 10.

## Explícalo sin mirar
1. Por qué un cerro angosto quiere decir poca duda.
1. Cómo se pasa de la curvatura al error estándar.
1. Por qué falla con manzanas.
