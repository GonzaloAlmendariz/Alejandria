---
en: Fisher information, standard error from the likelihood
simbolos: ["I(θ)", "J"]
alias: [información de fisher, fisher information, curvatura, información observada, matriz hessiana, hessiano, error estándar de máxima verosimilitud, distribución asintótica]
preguntas: ["¿De dónde sale el error estándar de una logística?", "¿Qué es la información de Fisher?"]
respuesta: "Un cerro angosto da un error chico, y uno chato, un error grande. El error estándar es uno entre la raíz de la curvatura."
formula: |
  $$\n{1}{\text{EE}(\hat\theta)}\approx\frac1{\sqrt{\n{2}{-}\n{3}{\ell''(\hat\theta)}}}$$
  1 arriba | cuánto puede fallar tu estimación
  2 abajo | en una cumbre dobla hacia abajo: esto lo vuelve positivo
  3 abajo | cuánto dobla el cerro en la cumbre
  lee | el error estándar es uno dividido entre la raíz de lo que dobla el cerro en la cumbre.
figura: curvatura
calculadora: curvatura
apuesta:
  p: "Cuadruplicas la muestra y la proporción sale igual. ¿Qué le pasa a la curvatura del cerro?"
  o: ["Es cuatro veces mayor", "Es el doble", "No cambia"]
  x: "Cada dato suma su propia curvatura. El error estándar, uno entre la raíz, baja a la mitad."
confunde:
  - [maximo-curva, "**\"Si el cerro es más alto, la estimación es más precisa.\"** Es falso. La altura sola no lo dice: importa lo angosto que es alrededor de la cumbre. La cumbre da la estimación, y la curvatura, su precisión."]
---
## Notación
- $\ell(\theta)$ | **El logaritmo de la verosimilitud.** |
- $U=\ell'(\theta)$ | **El puntaje,** su pendiente. |
- $J=-\ell''(\hat\theta)$ | **La información observada:** la curvatura en la cumbre, con signo positivo. | $416.7$
- $I(\theta)=E[-\ell'']$ | **La información de Fisher:** la curvatura promedio. | $n/[p(1-p)]$
- $\theta_0$ | **El valor real.** |
- $\hat\theta$ | **La cumbre,** el estimador de máxima verosimilitud. |
- $f$ | **La probabilidad de un dato,** según $\theta$. $f'$ es su derivada. |
- $i(\theta)$ | **La información que aporta un solo dato.** |

### Símbolos de fichas anteriores
- $n,\;k$ | **Cuántas respondieron y cuántas dijeron que sí.** | $100$ y $60$
- $p,\;\hat p$ | **La proporción real y la calculada,** $k/n$. | $\hat p=0.6$
- $y$ | **Uno de los datos posibles.** |

## Definición y supuestos
La **información** mide cuánto se dobla el cerro. Con datos independientes, es la suma de lo que aporta cada uno:
:::anota
$$\n{1}{I(\theta)}=\n{2}{n}\,\n{3}{i(\theta)}$$
1 arriba | la información de toda la encuesta
2 abajo | cuántos entrevistaste
3 arriba | lo que informa una sola persona
:::

Supuestos, los mismos de [[maximo-curva|Máxima verosimilitud]], y además:
1. La muestra es grande y la cumbre está cerca de $\theta_0$.
1. $\theta_0$ no está en un borde.
1. $\ell$ se parece a una parábola en el tramo que importa.

## Teorema
### a. Igualdad de la información
:::anota
$$\n{1}{V\bigl[U(\theta_0)\bigr]}=\n{2}{E\bigl[-\ell''(\theta_0)\bigr]}=I(\theta_0)$$
1 arriba | cuánto cambia la pendiente de una muestra a otra
2 abajo | cuánto dobla el cerro, en promedio
:::
### b. Error estándar del estimador
Con muestras grandes, $\hat\theta$ es casi normal alrededor de $\theta_0$, con
:::anota
$$\n{1}{V(\hat\theta)}\approx\frac1{\n{2}{I(\theta_0)}}$$
1 arriba | cuánto varía la estimación
2 abajo | más información, menos varianza
lee | la varianza es uno entre la información.
:::
### c. Caso de una proporción
Para una proporción, $1/\sqrt J=\sqrt{\hat p(1-\hat p)/n}$.

## Demostración
**El plan.** El estimador es el lugar de una cumbre, y casi nunca tiene una fórmula para calcular su varianza. Pero cerca de ahí la pendiente del cerro es casi una recta, y la distancia hasta la cumbre es pendiente entre curvatura. La varianza de esa pendiente se conoce por el paso 1: es la curvatura promedio.

### 1. Segunda derivada
Para un dato, $E[f'/f]=0$ para cualquier $\theta$, es decir, $\sum_y(\ln f)'f=0$. Deriva de nuevo con la regla del producto:
:::anota
$$\n{1}{\sum_y(\ln f)''f}+\n{2}{\sum_y(\ln f)'f'}=0$$
1 arriba | se mueve lo primero: la curvatura promedio
2 abajo | se mueve $f$, y $f'=(\ln f)'f$
:::
El segundo término es entonces $E[((\ln f)')^2]$. Pasa el primero al otro lado:
:::anota
$$\n{1}{E\bigl[((\ln f)')^2\bigr]}=\n{2}{E\bigl[-(\ln f)''\bigr]}$$
1 arriba | la pendiente, al cuadrado
2 abajo | la curvatura, con el signo cambiado
:::
El puntaje promedia cero, así que a la izquierda está su varianza. Con $n$ datos independientes, las dos partes se multiplican por $n$. **Queda probado (a).**
:::usa maximo-curva b
El puntaje promedia cero en el valor real.
:::
:::cuenta Un sí o no, con $p=0.6$
La pendiente es $\tfrac1{0.6}$ si sale sí y $-\tfrac1{0.4}$ si sale no. El promedio de su cuadrado es $\tfrac1{0.6}+\tfrac1{0.4}=4.17$, igual que $\tfrac1{0.6\cdot0.4}$.
:::
### 2. Distancia hasta la cumbre
En la cumbre la pendiente es cero. Aproxima la pendiente con su recta alrededor de $\theta_0$:
:::anota
$$\n{1}{0}=U(\hat\theta)\approx\n{2}{U(\theta_0)}+\n{3}{\ell''(\theta_0)}\n{4}{(\hat\theta-\theta_0)}$$
1 arriba | en la cumbre no hay pendiente
2 abajo | la pendiente en el valor real
3 arriba | cuánto cambia por cada paso
4 abajo | los pasos que te separan de la cumbre
:::
La curvatura es una suma de $n$ términos, y con muestras grandes se parece a su promedio: $-\ell''\approx I$. Despeja:
:::anota
$$\n{1}{\hat\theta-\theta_0}\approx\frac{\n{2}{U(\theta_0)}}{\n{3}{I(\theta_0)}}$$
1 abajo | cuánto falla la estimación
2 arriba | la pendiente que dejó el azar
3 abajo | en un cerro angosto, esa pendiente mueve poco
:::
:::usa taylor b
Una recta en lugar de la curva.
:::
:::cuenta 58 de 100
Si el valor real es 0.6, la pendiente ahí es $\tfrac{58}{0.6}-\tfrac{42}{0.4}=-8.33$. Dividida entre 416.7 da $-0.02$: la cumbre está en 0.58.
:::
### 3. Varianza y distribución
:::anota
$$V(\hat\theta)\approx\frac{\n{1}{V(U)}}{\n{2}{I^2}}=\frac I{I^2}=\frac1I$$
1 arriba | por (a), esto es $I$
2 abajo | dividir entre un número lo saca al cuadrado
:::
Y $U$ es una suma de muchos términos independientes, así que es casi normal. **Queda probado (b).**
:::usa limite-central
Una suma de muchos términos independientes es casi normal.
:::
:::cuenta 60 de 100
$\dfrac{416.7}{416.7^2}=\dfrac1{416.7}=0.0024$. La raíz es 0.049.
:::
### 4. Cálculo para una proporción
:::anota
$$-\ell''(p)=\n{1}{\frac k{p^2}}+\n{2}{\frac{n-k}{(1-p)^2}}$$
1 arriba | lo que aportan los síes
2 abajo | lo que aportan los noes
:::
En $\hat p=k/n$ queda $\dfrac n{\hat p}+\dfrac n{1-\hat p}=\dfrac n{\hat p(1-\hat p)}$. **Queda probado (c).**
:::cuenta 60 de 100
:::anota
$$J=\frac{\n{1}{100}}{\n{2}{0.6\cdot0.4}}=416.7$$
1 arriba | las entrevistas
2 abajo | parte de síes por parte de noes
:::
La raíz es 20.4, y el error estándar, $1/20.4=0.049$.
:::

## Un ejemplo resuelto
60 de 100 aprueban una ordenanza.
1. **Cumbre:** 0.60.
1. **Curvatura:** 416.7.
1. **Error estándar:** 0.049.
1. **Intervalo:** de 0.504 a 0.696.

**Calidad de la aproximación.** En $p=0.5$ el cerro real baja 2.01 desde la cumbre. La parábola, casi lo mismo:
:::anota
$$\tfrac12\cdot\n{1}{416.7}\cdot\n{2}{0.1^2}=2.08$$
1 arriba | la curvatura
2 abajo | de 0.6 a 0.5, al cuadrado
:::

**Con 6 de 10** la forma es la misma y todo se achica diez veces: la curvatura es 41.7 y el error, 0.155.

**En la escala del logit,** la curvatura es $np(1-p)=24$ y el error, $1/\sqrt{24}=0.204$. Es lo que muestra `glm`, y lo mismo que da el método delta.

## Problemas
### Error a partir de la segunda derivada
La segunda derivada en la cumbre es $-100$. ¿Cuál es el error estándar?
:::respuesta 0.1
Correcto.
:::
:::si 0.01 sin-raiz
Falta la raíz.
:::
:::pista
La curvatura es la segunda derivada con el signo cambiado. ¿Qué relación tiene con la varianza?
:::
:::pista
$1/\sqrt{100}$.
:::
:::solución
La curvatura es 100, la segunda derivada con el signo cambiado. La varianza es $1/100$ y su raíz, 0.1.
:::
### Curvatura con una proporción chica
20 de 200 dijeron que sí. ¿Cuánto vale la curvatura en la cumbre?
:::respuesta 2222 5
Correcto. El error es 0.021.
:::
:::si 18
Esa es $np(1-p)$, la de la escala del logit.
:::
:::pista
Primero halla la proporción. La curvatura es la inversa de la varianza de esa proporción.
:::
:::pista
$200/(0.1\cdot0.9)$.
:::
:::solución
La proporción es $20/200=0.1$. La curvatura es $n/[p(1-p)]=200/(0.1\cdot0.9)=2222$.
:::
### Información sobre un promedio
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
:::anota
$$\n{1}{\frac{256}{64}}=4\qquad\frac1{\n{2}{\sqrt4}}=0.5$$
1 arriba | 256 personas, y cada una informa $1/64$
2 abajo | la raíz de la información
:::
:::
### Verosimilitud asimétrica
Con 1 sí de 20, el intervalo de más y menos 1.96 errores va de $-0.05$ a $0.15$. ¿Qué falló?
:::opciones
- La parábola no se parece al cerro :: Correcto. El cerro es muy asimétrico. Está pegado al borde. Conviene el intervalo por razón de verosimilitud, o el de Wilson.
- La cumbre está mal calculada :: Es 0.05, y está bien.
- El error estándar debería ser cero :: Eso pasaría con 0 de 20, y tampoco sería correcto.
:::
:::pista
¿Cómo se ve la curva cerca de $p=0$?
:::
:::solución
La parábola.
:::
### Encuesta por manzanas
Usas `glm` común con datos de una encuesta por manzanas. ¿Qué pasa con los errores estándar?
:::pista
¿La curvatura toma en cuenta que los vecinos se parecen?
:::
:::solución
Salen chicos. La curvatura suma la información de cada persona como si fueran independientes. Con vecinos parecidos, el puntaje varía más de lo que dice la curvatura, y (a) deja de valer. La varianza correcta es $V(U)/I^2$, con $V(U)$ estimada por manzanas. Eso hace `svyglm`, y se llama error de sándwich.
:::

## Cuándo no vale
- **Con pocos datos o cerca de un borde,** la parábola no se parece al cerro.
- **Si el modelo está mal,** $V(U)$ y la curvatura ya no coinciden. El sándwich corrige el error estándar. El modelo sigue mal planteado.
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
:::anota
"Los errores estándar provienen de la {1:matriz de información}, {2:corregida por el diseño muestral} con linealización."
1 arriba | la curvatura del cerro
2 abajo | porque los vecinos se parecen
:::

## Dónde leerlo
- @lohr(11.6), para el caso de encuestas.
- <a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 10.

## Explícalo sin mirar
1. Por qué un cerro angosto quiere decir un error chico.
1. Cómo se pasa de la curvatura al error estándar.
1. Por qué falla con manzanas.
