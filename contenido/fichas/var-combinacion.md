---
en: variance of a linear combination, covariance matrix
simbolos: ["a'Σa", Σ]
alias: [matriz de covarianzas, matriz de varianzas y covarianzas, varianza de una combinación, error estándar de una diferencia, sigma mayúscula, forma cuadrática, vcov, propagación del error, error de una diferencia, error de una resta]
preguntas: ["¿Cuál es el error estándar de una diferencia?", "¿Qué es la matriz de covarianzas?"]
respuesta: "Para sumar o restar estimaciones no basta con sus varianzas: hace falta la covarianza. La matriz de covarianzas reúne todos esos valores."
formula: |
  $$V(\n{1}{\mathbf a'\mathbf x})=\mathbf a'\,\n{2}{\Sigma}\,\n{3}{\mathbf a}$$
  1 arriba | la suma o la resta que te interesa
  2 abajo | todas las varianzas y covarianzas
  3 arriba | cuánto pones de cada una
  lee | la varianza de una combinación sale de los pesos y de todas las varianzas y covarianzas.
figura: var-combinacion
calculadora: var-combinacion
apuesta:
  p: "Dos estimaciones tienen varianza de 5 y covarianza de 3. ¿Cuál es la varianza de su diferencia?"
  o: ["4", "10", "16"]
  x: "5 + 5 − 2 × 3. Lo que comparten se cancela al restar."
confunde:
  - [covarianza, "**\"Al restar dos estimaciones, sus varianzas se restan.\"** Es falso. Se suman, y se quita dos veces la covarianza: con varianzas de 5 y covarianza de 3 da 4. En la otra ficha son dos variables. Aquí, cualquier cantidad, y cualquier combinación, con una sola fórmula."]
---
## Notación
:::anota
$$\Sigma=\begin{pmatrix}\n{1}{5}&\n{2}{3}\\\n{3}{3}&5\end{pmatrix}$$
1 arriba | la varianza de la primera
2 arriba | lo que comparten
3 abajo | el mismo número, al otro lado
:::

- $\mathbf x$ | **Varias variables o estimaciones** al azar, en una lista. | confianza en dos instituciones
- $\mathbf a$ | **La combinación** que te interesa. | $(1,-1)$: la diferencia
- $\sigma_{ij}$ | **La covarianza** entre la $i$ y la $j$. Con $i=j$ es la varianza. | $3$
- $\Sigma$ | **La matriz de covarianzas,** con todas en su lugar. | $\begin{pmatrix}5&3\\3&5\end{pmatrix}$
- $A$ | **Varias combinaciones a la vez,** una por fila. |
- $z_i=x_i-E(x_i)$ | **La distancia de $x_i$ a su promedio.** |
- $\mathbf c$ | **Otra combinación,** para comparar con $\mathbf a$. |

## Definición y supuestos
:::anota
$$\mathbf a'\mathbf x=\n{1}{a_1}\n{2}{x_1}+a_2x_2+\dots+a_kx_k$$
1 arriba | fijo: lo decides tú
2 abajo | cambia con cada muestra
:::
Los $a_i$ son números fijos. Los $x_i$ varían de muestra a muestra o de persona a persona. La diagonal de $\Sigma$ tiene las varianzas, y afuera están las covarianzas. Es **simétrica**: $\sigma_{ij}=\sigma_{ji}$.

## Teorema
### a. Varianza de una combinación
:::anota
$$V(\mathbf a'\mathbf x)=\n{1}{\sum_i\sum_j}\n{2}{a_ia_j}\n{3}{\sigma_{ij}}$$
1 arriba | recorre todas las casillas
2 abajo | cuánto pones de cada una
3 arriba | la casilla de $\Sigma$
:::
En corto, $\mathbf a'\Sigma\,\mathbf a$.
### b. Varianza no negativa
$\mathbf a'\Sigma\,\mathbf a\ge0$ para toda $\mathbf a$.
### c. Varias combinaciones a la vez
:::anota
$$V(\n{1}{A\mathbf x})=\n{2}{A\,\Sigma\,A'}$$
1 arriba | varias combinaciones a la vez
2 abajo | sale una tabla, con sus covarianzas
:::

## Demostración
**El plan.** El cuadrado de una combinación tiene un término por cada pareja de variables, y son muchos. Se abre una sola vez, con sumas, y la esperanza convierte cada producto en una covarianza. Después se reconoce que esa doble suma es una multiplicación de matrices. (c) repite lo mismo con dos combinaciones.

### 1. Desarrollo del cuadrado
Llama $z_i=x_i-E(x_i)$ a cada desvío. El desvío de la combinación es $\sum a_iz_i$, y su varianza,
:::anota
$$E\Bigl[\Bigl(\n{1}{\sum_ia_iz_i}\Bigr)^2\Bigr]=E\Bigl[\n{2}{\sum_i\sum_ja_ia_jz_iz_j}\Bigr]$$
1 arriba | el desvío de la combinación
2 abajo | cada uno por cada uno
:::
:::usa varianzas ficha
La varianza es la esperanza del desvío al cuadrado.
:::
:::cuenta Con dos desvíos
Si $z=(2,-1)$ y la combinación es la diferencia, su desvío es 3. Al cuadrado, $9=4+2+2+1$.
:::
### 2. Esperanza de cada término
La esperanza reparte sumas y deja afuera los números fijos:
:::anota
$$\sum_i\sum_j\n{1}{a_ia_j}\,\n{2}{E(z_iz_j)}=\sum_i\sum_ja_ia_j\n{3}{\sigma_{ij}}$$
1 arriba | fijos: salen afuera
2 abajo | desvío por desvío, en promedio
3 arriba | eso es la covarianza
:::
:::cuenta La diferencia
$5-3-3+5=4$.
:::
### 3. Forma matricial
La lista $\Sigma\mathbf a$ tiene en su lugar $i$ el número $\sum_j\sigma_{ij}a_j$. Al multiplicarla por $\mathbf a'$ se suma $\sum_ia_i\sum_j\sigma_{ij}a_j$. Es lo mismo. **Queda probado (a).** Como es una varianza, no puede ser negativa. **Queda probado (b).**
:::cuenta Con dos
$\Sigma\mathbf a=\begin{pmatrix}5-3\\3-5\end{pmatrix}=\begin{pmatrix}2\\-2\end{pmatrix}$. Y $1\cdot2+(-1)(-2)=4$.
:::
### 4. Covarianza entre combinaciones
Si $\mathbf a$ y $\mathbf c$ son dos filas de $A$, los mismos pasos 1 y 2 dan $\operatorname{Cov}(\mathbf a'\mathbf x,\mathbf c'\mathbf x)=\mathbf a'\Sigma\mathbf c$. Esa es justo la casilla de $A\Sigma A'$ en su fila y su columna. **Queda probado (c).**
:::usa producto
Una casilla del producto es fila por columna.
:::
:::cuenta Diferencia y suma
Con $\mathbf a=(1,-1)$ y $\mathbf c=(1,1)$, $\Sigma\mathbf c=(8,8)$ y $\mathbf a'\Sigma\mathbf c=0$. No se mueven juntas.
:::

## Un ejemplo resuelto
Preguntas por la confianza en el Congreso y en el Poder Judicial, de 0 a 10. Las varianzas son 5 y la covarianza, 3.

| Combinación | $\mathbf a$ | Varianza |
|---|---|---|
| La suma | $(1,1)$ | $5+5+6=16$ |
| La diferencia | $(1,-1)$ | $5+5-6=4$ |
| El promedio | $(\tfrac12,\tfrac12)$ | $16/4=4$ |

La diferencia, casilla por casilla:
:::anota
$$\n{1}{5}+\n{1}{5}-\n{2}{2\cdot3}=4$$
1 arriba | las dos varianzas
2 abajo | lo que comparten se cancela al restar
:::

Si olvidas la covarianza, dices 10 para la suma y para la diferencia. Te equivocas hacia abajo en una y hacia arriba en la otra.

**En una encuesta.** Dos distritos con muestras separadas tienen covarianza cero: sus varianzas se suman. Pero dos grupos dentro de las mismas manzanas, o las mismas personas en dos momentos, comparten error. Restar sus errores estándar por separado no sirve: pide la diferencia al programa.

## Problemas
### Varianza de una combinación con pesos distintos
Con la misma $\Sigma$, ¿cuál es la varianza de $2x_1-x_2$?
:::respuesta 13
Correcto.
:::
:::si 25 resta
Olvidaste la covarianza.
:::
:::si 37 resta
El término cruzado es negativo: los coeficientes tienen signos distintos.
:::
:::pista
Los coeficientes se elevan al cuadrado en las varianzas. En la covarianza se multiplican, con su signo.
:::
:::pista
$4\cdot5+1\cdot5+2\cdot2\cdot(-1)\cdot3$.
:::
:::solución
:::anota
$$\n{1}{2^2\cdot5}+\n{2}{1\cdot5}-\n{3}{2\cdot2\cdot3}=13$$
1 arriba | la primera, con su 2 al cuadrado
2 abajo | la segunda
3 arriba | el cruce, que resta
:::
:::
### Varianza de un índice de tres preguntas
Tres preguntas tienen varianza de 4 y covarianza de 1 entre cada par. ¿Cuál es la varianza de la suma?
:::respuesta 18
Correcto.
:::
:::si 12 resta
Faltan las covarianzas.
:::
:::si 15 resta
Cada par aparece dos veces en la matriz.
:::
:::pista
La matriz tiene 9 casillas: 3 en la diagonal y 6 afuera.
:::
:::solución
:::anota
$$\n{1}{3\cdot4}+\n{2}{6\cdot1}=18$$
1 arriba | la diagonal
2 abajo | las seis casillas de afuera
:::
 Con $\mathbf a=(1,1,1)$, es la suma de todas las casillas.
:::
### Error estándar del cambio
Mides lo mismo antes y después. Cada promedio tiene error estándar de 2, y su correlación es de 0.75. ¿Cuál es el error estándar del cambio?
:::respuesta 1.41
Correcto. Con dos muestras separadas sería 2.83.
:::
:::si 2.83 resta
Eso es con muestras separadas. Aquí la covarianza es 3.
:::
:::si 2 sin-raiz
Esa es la varianza. Falta la raíz.
:::
:::pista
Covarianza: $0.75\cdot2\cdot2=3$. Varianza: $4+4-6$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{2^2+2^2}-\n{2}{2\cdot3}}=\sqrt2=1.41$$
1 arriba | antes y después
2 abajo | son las mismas personas
:::
:::
### Matriz de covarianzas imposible
Un colega te da una matriz con varianzas de 4 y 9, y covarianza de 7.
:::opciones
- No, daría varianzas negativas :: Correcto. La correlación sería 7/6, más de 1.
- Sí, mientras sea simétrica :: Falta que ninguna combinación tenga varianza negativa.
- Sí, si la muestra es grande :: El tamaño de la muestra no cambia esta regla.
:::
:::pista
Con $\mathbf a=(1,-1)$: $4+9-14$.
:::
:::solución
$-1$. Imposible.
:::
### Margen de una ventaja
Un 40 % va por A y un 35 % por B, con una muestra simple de 1000. ¿Por qué el margen de la ventaja no es el de la ficha técnica?
:::pista
Quien vota por A no vota por B. ¿Qué signo tiene la covarianza?
:::
:::solución
La covarianza entre las dos proporciones es negativa, $-p_Ap_B/n$. Al restar, suma:
:::anota
$$\frac{\n{1}{0.24}+\n{1}{0.2275}+\n{2}{2\cdot0.14}}{\n{3}{1000}}=0.000748$$
1 arriba | la varianza de cada uno
2 arriba | lo que A gana, B lo pierde
3 abajo | encuestados
:::
El error es de 2.7 puntos y el margen, de 5.4, casi el doble del de cada porcentaje.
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
:::anota
"{1:La diferencia entre los dos años} es de 6 puntos, con un margen de ±2.8. El cálculo tiene en cuenta que se entrevistó a {2:las mismas personas}."
1 arriba | se calcula aparte, no con los márgenes de cada año
2 abajo | por eso el margen es menor
:::

## Dónde leerlo
- @lohr(4.3) y @lohr(11.3) comparan grupos dentro de una misma encuesta.

## Explícalo sin mirar
1. Qué hay en la diagonal de la matriz y qué hay afuera.
1. Por qué una diferencia puede tener menos varianza que cada parte.
1. Cuándo se puede ignorar la covarianza.
