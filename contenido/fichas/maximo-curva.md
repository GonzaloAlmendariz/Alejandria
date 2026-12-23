---
en: maximum likelihood estimation, score, Newton-Raphson
simbolos: ["ℓ(θ)", "U(θ)"]
alias: [máxima verosimilitud, maximum likelihood, mle, emv, log verosimilitud, loglikelihood, función puntaje, score, newton raphson, iteraciones, no converge, algoritmo no convergió, fisher scoring]
preguntas: ["¿Cómo encuentra R los coeficientes de una logística?", "¿Qué quiere decir que el modelo no convergió?"]
respuesta: "La verosimilitud es un cerro. Se toma su logaritmo, se busca donde la pendiente es cero y, si no hay fórmula, se llega paso a paso."
formula: "\\ell'(\\hat\\theta)=0"
figura: maximo-curva
calculadora: maximo-curva
apuesta:
  p: "R dice que tu logística necesitó 4 iteraciones. ¿Qué estuvo haciendo?"
  o: ["Subiendo un cerro, un paso cada vez", "Sorteando cuatro muestras", "Probando cuatro modelos"]
  x: "No hay fórmula para la cumbre. Cada paso usa la pendiente y la curvatura para acercarse."
confunde:
  - [verosimilitud, "Allá se ve la curva y se halla la cumbre con una desigualdad. Aquí se usa una receta que sirve para casi cualquier modelo."]
---
## Notación
- $\theta$ | **Lo que quieres estimar.** Se lee "theta". | una proporción $p$
- $L(\theta)$ | **La verosimilitud:** la probabilidad de lo que viste, si el valor fuera $\theta$. |
- $\ell(\theta)$ | **Su logaritmo.** Se lee "ele". | $7\ln p+3\ln(1-p)$
- $U(\theta)=\ell'(\theta)$ | **El puntaje:** la pendiente de $\ell$. | 
- $\hat\theta$ | **El estimador de máxima verosimilitud,** la cumbre. | $0.7$
- $\theta_0$ | **El valor real.** |

## Definición y supuestos
Con $n$ observaciones independientes,
$$\ell(\theta)=\sum_{i=1}^n\ln f(y_i\mid\theta)$$
donde $f$ es la probabilidad de cada dato, o su densidad. El **estimador de máxima verosimilitud** es el $\theta$ que la hace más grande.

El logaritmo no mueve la cumbre, porque siempre sube. Y cambia un producto por una suma, que es fácil de derivar.

Supuestos:
1. El modelo es correcto.
1. $\ell$ tiene dos derivadas.
1. Los valores posibles de $y$ no dependen de $\theta$. Así se puede derivar adentro de una suma o de una integral.

## Teorema
### a. Dos cumbres conocidas
Para síes y noes, $\hat p=k/n$. Para datos normales, la cumbre en $\mu$ es $\bar y$: la misma de mínimos cuadrados.
### b. En el valor real, la pendiente promedia cero
$$E\bigl[U(\theta_0)\bigr]=0$$
### c. El paso de Newton
Desde un valor $\theta$, la cumbre de la parábola que imita a $\ell$ está en
$$\theta-\frac{\ell'(\theta)}{\ell''(\theta)}$$

## Demostración
### 1. Síes y noes
$\ell(p)=k\ln p+(n-k)\ln(1-p)$. Deriva e iguala a cero:
$$\frac kp-\frac{n-k}{1-p}=0\ \Rightarrow\ k(1-p)=(n-k)p\ \Rightarrow\ p=\frac kn$$
La segunda derivada, $-\tfrac k{p^2}-\tfrac{n-k}{(1-p)^2}$, es negativa: es una cumbre.
:::usa minimo
Pendiente cero y curvatura de un solo signo.
:::
### 2. Datos normales
El logaritmo de la densidad normal es una constante menos $\tfrac{(y_i-\mu)^2}{2\sigma^2}$. Sumar y maximizar es lo mismo que minimizar $\sum(y_i-\mu)^2$. Eso da $\bar y$. **Queda probado (a).**
### 3. La pendiente promedio
Para un dato, las probabilidades suman 1 con cualquier $\theta$: $\sum_yf(y\mid\theta)=1$. Deriva los dos lados: $\sum_yf'(y\mid\theta)=0$. Como $(\ln f)'=f'/f$,
$$E\Bigl[\frac{f'}f\Bigr]=\sum_y\frac{f'(y\mid\theta_0)}{f(y\mid\theta_0)}\,f(y\mid\theta_0)=0$$
Con $n$ datos se suman $n$ ceros. **Queda probado (b).**
:::cuenta Un solo sí o no
La pendiente es $1/p$ si sale sí, y $-1/(1-p)$ si sale no. En promedio, $p\cdot\tfrac1p-(1-p)\cdot\tfrac1{1-p}=0$.
:::
### 4. Subir con parábolas
Cerca de $\theta$, $\ell(\theta+h)\approx\ell+\ell'h+\tfrac12\ell''h^2$. La derivada respecto de $h$ es $\ell'+\ell''h$. Vale cero en $h=-\ell'/\ell''$. **Queda probado (c).**
:::usa taylor
La parábola que copia altura, pendiente y curvatura.
:::

## Un ejemplo resuelto
Siete de diez hogares usan un comedor popular. Una logística trabaja con el logit, $\theta=\ln\tfrac p{1-p}$. En esa escala,
$$\ell'(\theta)=k-np,\qquad\ell''(\theta)=-np(1-p)$$

| Paso | $\theta$ | $p$ | Pendiente | Curvatura | Avanza |
|---|---|---|---|---|---|
| 0 | 0 | 0.500 | 2.000 | −2.500 | 0.800 |
| 1 | 0.800 | 0.690 | 0.100 | −2.139 | 0.047 |
| 2 | 0.847 | 0.700 | 0.001 | −2.100 | 0.0004 |

En dos pasos llega a $\ln(7/3)=0.847$, que es $p=0.7$. Aquí ya se sabía la respuesta. Con cinco variables no se sabe, y la receta es la misma, con matrices.

## Problemas
### Llegadas por hora
En una caseta anotas cuántas personas llegan en cada una de 4 horas: 3, 5, 2 y 6. Con el modelo de Poisson, $\ell(\lambda)=16\ln\lambda-4\lambda$ más una constante. ¿Cuál es la cumbre?
:::respuesta 4
Correcto. Es el promedio.
:::
:::si 16
Iguala $16/\lambda$ a 4.
:::
:::pista
$16/\lambda-4=0$.
:::
:::solución
$\lambda=4$.
:::
### Leer la pendiente
Con 7 síes de 10, ¿cuánto vale $\ell'(p)$ en $p=0.5$?
:::respuesta 8
Correcto. Es positiva: la cumbre está a la derecha.
:::
:::si 2
Esa es la pendiente en la escala del logit.
:::
:::pista
$7/0.5-3/0.5$.
:::
:::solución
$14-6=8$.
:::
### Un paso
Con $\ell'=6$ y $\ell''=-20$ en $\theta=1$, ¿adónde manda Newton?
:::respuesta 1.3
Correcto.
:::
:::si 0.7
Dos signos menos: se suma.
:::
:::pista
$1+6/20$.
:::
:::solución
1.3.
:::
### No converge
Una variable predice sin fallar quién votó: todos los de un grupo votaron. ¿Por qué R avisa que no converge?
:::opciones
- La cumbre no existe: la curva sube sin parar :: Correcto. Cuanto mayor el coeficiente, mejor explica. Se llama separación.
- Hay muy pocas iteraciones :: Con más, el coeficiente sigue creciendo.
- El modelo es perfecto y no hay que hacer nada :: El coeficiente y su error salen enormes y no significan nada.
:::
:::pista
¿Dónde está la cumbre de $\ell(p)$ si todos dijeron que sí?
:::
:::solución
No hay cumbre adentro.
:::
### Con pesos
En una encuesta con pesos, `svyglm` suma cada $\ln f$ multiplicado por su peso. ¿Es una verosimilitud?
:::pista
¿Un peso de 300 quiere decir que viste a 300 personas?
:::
:::solución
No de verdad. Estima la curva que tendrías con toda la población, y por eso la cumbre sirve. Pero su altura y su curvatura no sirven tal cual: fingen que viste a todos. El error estándar se saca con el diseño, y no con la curvatura. Se llama pseudoverosimilitud.
:::

## Cuándo no vale
- **Puede haber varios cerros.** Newton sube al más cercano. Se prueba con otros puntos de partida.
- **Sin cumbre adentro,** como con separación, no hay estimador finito. La regresión de Firth es una salida.
- **Todo descansa en el modelo.** Lo más verosímil de un modelo malo sigue siendo malo.

## En R
```r
l <- function(p) 7 * log(p) + 3 * log(1 - p)
optimize(l, c(0, 1), maximum = TRUE)$maximum    # 0.7

t <- 0
for (i in 1:4) { p <- plogis(t); t <- t + (7 - 10 * p) / (10 * p * (1 - p)); print(t) }

glm(cbind(7, 3) ~ 1, family = binomial)         # 0.847
```

## Dónde leerlo
- <a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 10.
- @lohr(11.6) trata la regresión logística con datos de encuestas.

## Explícalo sin mirar
1. Por qué se usa el logaritmo.
1. Qué hace cada iteración.
1. Qué pasa si una variable separa perfecto.
