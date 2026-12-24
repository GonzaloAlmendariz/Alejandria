---
en: maximum likelihood estimation, score, Newton-Raphson
simbolos: ["ℓ(θ)", "U(θ)"]
alias: [máxima verosimilitud, maximum likelihood, mle, emv, log verosimilitud, loglikelihood, función puntaje, score, newton raphson, iteraciones, no converge, algoritmo no convergió, fisher scoring]
preguntas: ["¿Cómo encuentra R los coeficientes de una logística?", "¿Qué quiere decir que el modelo no convergió?"]
respuesta: "La verosimilitud es un cerro. Se toma su logaritmo, se busca donde la pendiente es cero y, si no hay fórmula, se llega paso a paso."
formula: |
  $$\n{1}{\ell'}(\n{2}{\hat\theta})=\n{3}{0}$$
  1 arriba | la pendiente del cerro
  2 abajo | tu estimación: el punto donde está la cumbre
  3 arriba | en la cumbre ya no se sube
  lee | en la estimación, la pendiente del cerro es cero.
figura: maximo-curva
calculadora: maximo-curva
apuesta:
  p: "R dice que tu logística necesitó 4 iteraciones. ¿Qué estuvo haciendo?"
  o: ["Subiendo un cerro, un paso cada vez", "Sorteando cuatro muestras", "Probando cuatro modelos"]
  x: "No hay fórmula para la cumbre. Cada paso usa la pendiente y la curvatura para acercarse."
confunde:
  - [verosimilitud, "**\"El valor más verosímil es el más probable.\"** Es falso. Es el valor con el que los datos observados resultan más probables. La otra ficha halla la cumbre con una desigualdad. Aquí se usa un método que sirve para casi cualquier modelo."]
---
## Notación
- $\theta$ | **Lo que quieres estimar.** Se lee "zeta", y en inglés, "theta". | una proporción $p$
- $L(\theta)$ | **La verosimilitud:** la probabilidad de lo que viste, si el valor fuera $\theta$. |
- $\ell(\theta)$ | **Su logaritmo.** Se lee "ele". | $7\ln p+3\ln(1-p)$
- $U(\theta)=\ell'(\theta)$ | **El puntaje:** la pendiente de $\ell$. | 
- $\hat\theta$ | **El estimador de máxima verosimilitud,** la cumbre. | $0.7$
- $\theta_0$ | **El valor real.** |
- $y_i$ | **La respuesta de la persona $i$.** | 1 si dice sí, 0 si no
- $n,\;k$ | **Cuántas respondieron y cuántas dijeron que sí.** | $10$ y $7$
- $p$ | **La proporción que buscas,** en el modelo de sí o no. |
- $f(y\mid\theta)$ | **La probabilidad de una respuesta,** o su densidad, si el valor fuera $\theta$. |
- $f'$ | **Su derivada respecto de $\theta$.** |

### Símbolos de fichas anteriores
- $h$ | **Cuánto te alejas** de $\theta$. |
- $\mu,\;\sigma^2$ | **El centro y la varianza** del modelo normal. |

:::anota
$$\ell(p)=\n{1}{7}\,\n{2}{\ln p}+\n{3}{3}\,\n{4}{\ln(1-p)}$$
1 arriba | hogares que dijeron que sí
2 abajo | lo creíble que es un sí, si la proporción fuera $p$
3 arriba | hogares que dijeron que no
4 abajo | lo creíble que es un no
:::

## Definición y supuestos
Con $n$ observaciones independientes,
:::anota
$$\ell(\theta)=\n{1}{\sum_{i=1}^n}\n{2}{\ln}\,f(\n{3}{y_i}\mid\n{4}{\theta})$$
1 abajo | suma lo que aporta cada persona
2 arriba | el logaritmo, para sumar en vez de multiplicar
3 abajo | lo que contestó la persona número $i$
4 arriba | si el valor real fuera este
lee | qué tan bien explica un valor todo lo que contestó la gente.
:::
Aquí $f$ es la probabilidad de cada dato, o su densidad. El **estimador de máxima verosimilitud** es el $\theta$ que la hace más grande.

El logaritmo no mueve la cumbre, porque siempre sube. Y cambia un producto por una suma, que es fácil de derivar.

Supuestos:
1. El modelo es correcto.
1. $\ell$ tiene dos derivadas.
1. Los valores posibles de $y$ no dependen de $\theta$. Así se puede derivar adentro de una suma o de una integral.

## Teorema
### a. Máximo en dos modelos
Para síes y noes, $\hat p=k/n$. Para datos normales, la cumbre en $\mu$ es $\bar y$: la misma de mínimos cuadrados.
### b. Promedio del puntaje
:::anota
$$\n{1}{E}\bigl[\n{2}{U}(\n{3}{\theta_0})\bigr]=0$$
1 arriba | en promedio, sobre todas las muestras
2 abajo | la pendiente del cerro
3 arriba | parado en el valor real; el cero chiquito lo señala
:::
### c. Paso de Newton
Desde un valor $\theta$, la cumbre de la parábola que aproxima a $\ell$ está en
:::anota
$$\n{1}{\theta}-\frac{\n{2}{\ell'(\theta)}}{\n{3}{\ell''(\theta)}}$$
1 arriba | donde estás parado
2 arriba | qué tan empinado está
3 abajo | cuánto dobla: es negativo, y por eso subes
:::

## Demostración
**El plan.** La cumbre está donde la pendiente es cero, y con el logaritmo esa pendiente es una suma fácil de derivar. Eso da (a). Para (b) se deriva que las probabilidades suman 1. Cuando la ecuación no se puede despejar, el cerro se cambia por una parábola, que tiene una fórmula para su cumbre.

### 1. Respuestas de sí o no
$\ell(p)=k\ln p+(n-k)\ln(1-p)$. Deriva e iguala a cero:
:::anota
$$\begin{aligned}\n{1}{\frac kp}-\n{2}{\frac{n-k}{1-p}}&=0\\[16pt]\n{3}{k(1-p)}&=(n-k)p\\[16pt]p&=\n{4}{\frac kn}\end{aligned}$$
1 arriba | los síes suben $p$
2 derecha | los noes lo bajan
3 derecha | al multiplicar, $kp$ aparece a los dos lados y se va
4 derecha | síes entre entrevistas
:::
La segunda derivada, $-\tfrac k{p^2}-\tfrac{n-k}{(1-p)^2}$, es negativa: es una cumbre.
:::usa minimo a
Pendiente cero y curvatura de un solo signo.
:::
:::cuenta Siete de diez
En $p=0.5$ la pendiente es $\tfrac7{0.5}-\tfrac3{0.5}=8$: hay que subir. En $p=0.7$ es $10-10=0$.
:::
### 2. Modelo normal
El logaritmo de la densidad normal es una constante menos $\tfrac{(y_i-\mu)^2}{2\sigma^2}$. Sumar y maximizar es lo mismo que minimizar $\sum(y_i-\mu)^2$. Eso da $\bar y$. **Queda probado (a).**
:::cuenta Las cuatro casas
Con 2, 4, 6 y 8, la suma de cuadrados es 20 en $\mu=5$ y 24 en $\mu=6$. La cumbre está en 5.
:::
### 3. Pendiente promedio
Para un dato, las probabilidades suman 1 con cualquier $\theta$: $\sum_yf(y\mid\theta)=1$. Deriva los dos lados: $\sum_yf'(y\mid\theta)=0$. Como $(\ln f)'=f'/f$,
:::anota
$$E\Bigl[\frac{f'}f\Bigr]=\sum_y\frac{\n{1}{f'(y\mid\theta_0)}}{\n{2}{f(y\mid\theta_0)}}\,\n{2}{f(y\mid\theta_0)}=0$$
1 arriba | solo queda esto, y ya sabes que suma cero
2 abajo | una divide y la otra multiplica: se van
:::
Con $n$ datos se suman $n$ ceros. **Queda probado (b).**
:::cuenta Un solo sí o no
La pendiente es $1/p$ si sale sí, y $-1/(1-p)$ si sale no. En promedio, $p\cdot\tfrac1p-(1-p)\cdot\tfrac1{1-p}=0$.
:::
### 4. Aproximación con parábolas
Cerca de $\theta$, el cerro se parece a una parábola:
:::anota
$$\ell(\theta+h)\approx\n{1}{\ell}+\n{2}{\ell'}h+\n{3}{\tfrac12\ell''}h^2$$
1 arriba | la altura donde estás
2 abajo | la pendiente ahí
3 arriba | lo que dobla
:::
La derivada respecto de $h$ es $\ell'+\ell''h$. Vale cero en $h=-\ell'/\ell''$. **Queda probado (c).**
:::usa taylor a
La parábola que copia altura, pendiente y curvatura.
:::
:::cuenta El primer paso
En $\theta=0$, la pendiente es 2 y la curvatura, $-2.5$. El paso es $h=-\dfrac2{-2.5}=0.8$.
:::

## Un ejemplo resuelto
Siete de diez hogares usan un comedor popular. Una logística trabaja con el logit, $\theta=\ln\tfrac p{1-p}$. En esa escala,
:::anota
$$\ell'(\theta)=\n{1}{k}-\n{2}{np}\qquad\ell''(\theta)=-\n{3}{np(1-p)}$$
1 arriba | los síes que viste
2 abajo | los síes que esperabas con ese $p$
3 abajo | cuánto dobla el cerro
:::

| Paso | $\theta$ | $p$ | Pendiente | Curvatura | Avanza |
|---|---|---|---|---|---|
| 0 | 0 | 0.500 | 2.000 | −2.500 | 0.800 |
| 1 | 0.800 | 0.690 | 0.100 | −2.139 | 0.047 |
| 2 | 0.847 | 0.700 | 0.001 | −2.100 | 0.0004 |

El primer paso, parado en $p=0.5$:
:::anota
$$\n{1}{0}+\frac{\n{2}{7-5}}{\n{3}{2.5}}=\n{4}{0.8}$$
1 abajo | donde empiezas
2 arriba | viste 7 síes y esperabas 5
3 abajo | $10\cdot0.5\cdot0.5$
4 arriba | el siguiente $\theta$
:::

En dos pasos llega a $\ln(7/3)=0.847$, que es $p=0.7$. Aquí ya se sabía la respuesta. Con cinco variables no se sabe, y el método es el mismo, con matrices.

## Problemas
### Modelo de Poisson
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
### Pendiente en 0.5
Con 7 síes de 10, ¿cuánto vale $\ell'(p)$ en $p=0.5$?
:::respuesta 8
Correcto. Es positiva: la cumbre está a la derecha.
:::
:::si 2
Esa es la pendiente en la escala del logit.
:::
:::pista
La derivada de $\ln p$ es $1/p$. La de $\ln(1-p)$ lleva signo menos.
:::
:::pista
$7/0.5-3/0.5$.
:::
:::solución
:::anota
$$\n{1}{\frac7{0.5}}-\n{2}{\frac3{0.5}}=14-6=8$$
1 arriba | los siete síes hacen subir
2 abajo | los tres noes, bajar
:::
:::
### Un paso de Newton
Con $\ell'=6$ y $\ell''=-20$ en $\theta=1$, ¿a qué valor lleva el paso de Newton?
:::respuesta 1.3
Correcto.
:::
:::si 0.7
Dos signos menos: se suma.
:::
:::pista
El paso es la pendiente entre la curvatura. Mira hacia qué lado sube la función.
:::
:::pista
$1+6/20$.
:::
:::solución
El paso es la pendiente entre la curvatura: $6/20=0.3$. Como la pendiente es positiva, avanza a $1+0.3=1.3$.
:::
### Falta de convergencia
Una variable predice sin fallar quién votó: todos los de un grupo votaron. ¿Por qué R avisa que no converge?
:::opciones
- La cumbre no existe: la curva sube sin parar :: Correcto. Cuanto mayor el coeficiente, mejor explica. Se llama separación.
- Hay muy pocas iteraciones :: Con más, el coeficiente sigue creciendo.
- El modelo es perfecto y no hay que hacer nada :: El coeficiente y su error salen enormes y no se pueden interpretar.
:::
:::pista
¿Dónde está la cumbre de $\ell(p)$ si todos dijeron que sí?
:::
:::solución
No hay cumbre adentro.
:::
### Verosimilitud con pesos
En una encuesta con pesos, `svyglm` suma cada $\ln f$ multiplicado por su peso. ¿Es una verosimilitud?
:::pista
¿Un peso de 300 quiere decir que viste a 300 personas?
:::
:::solución
En sentido estricto, no. Estima la curva que tendrías con toda la población, y por eso la cumbre sirve. Su altura y su curvatura no sirven directamente, porque suponen que viste a todos. El error estándar se saca con el diseño, y no con la curvatura. Se llama pseudoverosimilitud.
:::

## Cuándo no vale
- **Puede haber varios cerros.** Newton sube al más cercano. Se prueba con otros puntos de partida.
- **Sin cumbre adentro,** como con separación, no hay estimador finito. La regresión de Firth es una salida.
- **El resultado depende del modelo.** Si el modelo está mal planteado, el valor más verosímil tampoco es útil.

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
