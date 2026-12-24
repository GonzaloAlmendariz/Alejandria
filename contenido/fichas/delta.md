---
en: delta method, linearization
simbolos: ["g'(θ)", "∇g"]
alias: [método delta, delta method, linealización de varianza, taylor linearization, error estándar de una razón, error estándar de un logaritmo, error del logit, propagación de errores, varianza de un cociente]
preguntas: ["¿Cuál es el error estándar de un logaritmo o de un cociente?", "¿Qué es la linealización de Taylor?"]
respuesta: "Si transformas un estimador, su error se transforma con la pendiente. En un cociente, basta calcular el error de un residuo por persona."
formula: |
  $$\n{1}{\text{EE}\bigl(g(\hat\theta)\bigr)}\approx\n{2}{|g'(\theta)|}\,\n{3}{\text{EE}(\hat\theta)}$$
  1 arriba | el error del número transformado
  2 abajo | cuánto estira o encoge la transformación
  3 arriba | el error que ya conocías
  lee | el error nuevo es el error de antes multiplicado por la pendiente de la transformación, sin signo.
figura: delta
calculadora: delta
apuesta:
  p: "Un promedio de 50 tiene error estándar de 2. ¿Cuál es, más o menos, el de su logaritmo?"
  o: ["0.04", "0.69", "2"]
  x: "La pendiente del logaritmo en 50 es 1/50. Es un error relativo de 4 %."
confunde:
  - [replicas, "**\"El error estándar del logaritmo es el logaritmo del error estándar.\"** Es falso. Se multiplica por la pendiente: con un promedio de 50 y un error de 2, da 0.04. El logaritmo de 2 es 0.69. Las réplicas estiman el mismo error repitiendo el cálculo, sin derivar."]
---
## Notación
- $\hat\theta$ | **Un estimador** cuyo error conoces. | $\hat p=0.30$
- $g$ | **La transformación.** | el logit
- $g'(\theta)$ | **Su pendiente** en el valor real. En la práctica, en el estimado. | $4.76$
- $\hat R=\bar y/\bar x$ | **Una razón** de dos promedios. | $0.6$
- $e_i=y_i-\hat Rx_i$ | **El residuo** de la razón. |
- $\nabla g,\ \Sigma$ | Con varios estimadores: **las pendientes** y su matriz de covarianzas. |
- $\mu_x,\;\mu_y$ | **Los promedios reales** de $x$ y de $y$. |
- $R=\mu_y/\mu_x$ | **La razón real.** |
- $\boldsymbol\theta$ | **Varios valores reales a la vez,** en una columna. |

### Símbolos de fichas anteriores
- $\bar x,\;\bar y$ | **Los promedios en tu muestra.** |
- $\bar e$ | **El promedio de los residuos.** |
- $M$ | **Lo más que dobla la curva** en el tramo. |

:::anota
$$\n{1}{g}\bigl(\n{2}{\hat\theta}\bigr)$$
1 arriba | lo que le haces: logaritmo, cociente, cuadrado
2 abajo | lo que estimaste; el sombrero dice que sale de tus datos
:::

## Definición y supuestos
**Linealizar** es cambiar $g(\hat\theta)$ por su recta de Taylor alrededor de $\theta$, y calcular la varianza de esa recta.

Supuestos:
1. $\hat\theta$ cae casi siempre cerca de $\theta$: la muestra es grande.
1. $g$ tiene derivada en $\theta$, y no es cero.
1. La varianza de partida ya incluye el diseño: estratos, conglomerados y pesos.

## Teorema
### a. Transformación de un estimador
:::anota
$$V\bigl(g(\hat\theta)\bigr)\approx\n{1}{g'(\theta)^2}\,\n{2}{V(\hat\theta)}$$
1 arriba | la pendiente, al cuadrado porque es varianza
2 abajo | la varianza de antes
lee | la varianza se multiplica por la pendiente al cuadrado.
:::
### b. Función de varios estimadores
:::anota
$$V\bigl(g(\hat{\boldsymbol\theta})\bigr)\approx\n{1}{\nabla g'}\,\n{2}{\Sigma}\,\n{1}{\nabla g}$$
1 arriba | una pendiente por cada estimador, a los dos lados
2 abajo | sus varianzas, y cuánto se mueven juntos
:::
### c. Varianza de una razón
:::anota
$$V(\hat R)\approx\frac{\n{1}{V(\bar e)}}{\n{2}{\mu_x^2}},\qquad\n{3}{e_i}=\n{4}{y_i}-Rx_i$$
1 arriba | la varianza de un promedio común
2 abajo | el promedio de abajo, al cuadrado
3 arriba | lo que se aparta cada aula
4 abajo | sus síes, menos los que tocaban por su tamaño
:::

## Demostración
**El plan.** Se conoce la varianza de $\hat\theta$, pero $g$ es una curva y las reglas de la varianza valen para rectas. Cerca del valor real, la curva se cambia por su recta tangente y las reglas se pueden usar. Un cociente es el mismo caso, con dos estimadores.

### 1. Aproximación lineal
:::anota
$$g(\hat\theta)\approx\n{1}{g(\theta)}+\n{2}{g'(\theta)}(\n{3}{\hat\theta-\theta})$$
1 arriba | lo que daría el valor real
2 abajo | la pendiente ahí
3 arriba | cuánto falló tu estimación
:::
Lo que sobra es del tamaño de $(\hat\theta-\theta)^2$. Si el error estándar baja como $1/\sqrt n$, lo que sobra baja como $1/n$: con muestras grandes no cuenta.
:::usa taylor b
El error de la recta no pasa de $\tfrac12Mh^2$.
:::
:::cuenta El logit, cerca de 0.30
En 0.32 el logit es $-0.754$. La recta da $-0.847+4.76\cdot0.02=-0.752$.
:::
### 2. Varianza de la recta
$g(\theta)$ y $g'(\theta)$ son números fijos. Sumar una constante no cambia la varianza, y multiplicar por otra la multiplica por su cuadrado. **Queda probado (a).**
:::cuenta El logit de 30 %
:::anota
$$\n{1}{\frac1{0.3\cdot0.7}}\cdot\n{2}{0.0187}=\n{3}{0.0891}$$
1 arriba | la pendiente del logit en 30 %: 4.76
2 abajo | el error de $\hat p$ con 600 casos
3 arriba | el error del logit
:::
:::
### 3. Varios estimadores
La recta es ahora $g(\boldsymbol\theta)+\nabla g'(\hat{\boldsymbol\theta}-\boldsymbol\theta)$. Es una combinación lineal de estimadores. **Queda probado (b).**
:::usa var-combinacion a
La varianza de una combinación es $\mathbf a'\Sigma\mathbf a$.
:::
:::cuenta Una diferencia
Para $\hat\theta_1-\hat\theta_2$ las pendientes son 1 y $-1$. Con varianzas de 4 y 9 y covarianza de 1: $4+9-2\cdot1=11$.
:::
### 4. Residuos de la razón
Con $g(\bar y,\bar x)=\bar y/\bar x$, las derivadas parciales en $(\mu_y,\mu_x)$ son $\dfrac1{\mu_x}$ y $-\dfrac{\mu_y}{\mu_x^2}=-\dfrac R{\mu_x}$. La recta queda
:::anota
$$\hat R\approx R+\frac1{\mu_x}\bigl[\n{1}{(\bar y-\mu_y)}-R\,\n{2}{(\bar x-\mu_x)}\bigr]$$
1 arriba | cuánto falló el promedio de arriba
2 abajo | cuánto falló el de abajo: si fallan juntos, se descuentan
:::
Como $\mu_y=R\mu_x$, el corchete es $\bar y-R\bar x=\bar e$. **Queda probado (c).**
:::cuenta Cerca de 10 y 6
$R=0.6$. Una muestra da $\bar x=10.5$ y $\bar y=6.5$. La razón es 0.619, y la recta, $0.6+\tfrac{0.5-0.6\cdot0.5}{10}=0.62$.
:::
:::nota Variable linealizada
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

La varianza de los residuos es $(4+9+16+25)/3=18$. Con ella:
:::anota
$$\sqrt{\frac{\n{1}{18}/\n{2}{4}}{\n{3}{25^2}}}=\n{4}{0.085}$$
1 arriba | qué tanto se apartan las aulas
2 arriba | cuatro aulas
3 abajo | alumnos por aula, al cuadrado
4 abajo | el error de $\hat R$; las réplicas daban 0.087
:::

**El logit de una proporción.** 30 % aprueba, con 600 casos. En logit, el intervalo es $-0.847\pm1.96\cdot0.0891$. De vuelta a porcentaje va de 26.5 a 33.8. El directo va de 26.3 a 33.7. El primero nunca se sale de 0 a 100, y eso ayuda con porcentajes muy chicos.

**Gasto entre ingreso.** Promedios de 14 y 40 soles, desviaciones de 6 y 20, correlación de 0.8 y 400 hogares. La razón es 0.35:
:::anota
$$\frac{\n{1}{36}-\n{2}{2(0.35)(96)}+\n{3}{0.35^2(400)}}{\n{4}{400\cdot1600}}=0.0000278$$
1 arriba | la varianza del gasto
2 arriba | descuento: gasto e ingreso suben juntos
3 arriba | la varianza del ingreso, a escala de la razón
4 abajo | hogares, por el ingreso medio al cuadrado
:::
El error es 0.0053. Si trataras el ingreso como un número fijo, dirías 0.0075.

## Problemas
### Error de un cuadrado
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
¿Qué tan rápido crece $\theta^2$ cerca de 10? Esa pendiente agranda el error.
:::
:::pista
$20\cdot0.5$.
:::
:::solución
La pendiente de $\theta^2$ en 10 es $2\cdot10=20$. El error se multiplica por ella: $20\cdot0.5=10$.
:::
### Error al volver de un logaritmo
Un coeficiente en logaritmo es 0.20 con error de 0.05. ¿Cuál es el error estándar de $e^{0.20}$?
:::respuesta 0.061
Correcto. Para el intervalo, conviene calcularlo en logaritmo y después transformar los extremos.
:::
:::si 0.05
Falta multiplicar por la pendiente, que es $e^{0.20}$.
:::
:::pista
La derivada de $e^x$ es $e^x$. Evalúala en el coeficiente.
:::
:::pista
$1.221\cdot0.05$.
:::
:::solución
La pendiente de $e^x$ es la propia $e^x$. En 0.20 vale 1.221, y $1.221\cdot0.05=0.061$.
:::
### Error de una razón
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
Primero halla el error estándar del promedio de los residuos. Después pásalo a la escala de la razón.
:::
:::pista
$\sqrt{160/10}/40$.
:::
:::solución
:::anota
$$\frac{\n{1}{\sqrt{160/10}}}{\n{2}{40}}=\frac4{40}=0.1$$
1 arriba | el error del residuo promedio, con 10 conglomerados
2 abajo | personas por conglomerado
:::
:::
### Error de p(1 − p) en 0.5
Quieres el error de $\hat p(1-\hat p)$ y $\hat p=0.5$. El método delta da cero. ¿Por qué?
:::opciones
- Ahí la pendiente es cero :: Correcto. Es una cima: la recta es plana y no recoge la curvatura. Hace falta la parábola.
- La muestra es muy chica :: Pasa con cualquier tamaño.
- El error real es cero :: Con 100 casos es de 0.0035. Todas las muestras caen hacia abajo.
:::
:::pista
Deriva $p(1-p)$.
:::
:::solución
$1-2p=0$ en 0.5.
:::
### Efecto de la correlación
En el ejemplo del gasto y el ingreso, ¿por qué el error de la razón es menor que si el ingreso fuera fijo?
:::pista
¿Qué pasa con las dos muestras cuando te toca gente de ingresos altos?
:::
:::solución
Si te toca gente con más ingreso, también gasta más. Arriba y abajo suben juntos y la razón casi no cambia. En la fórmula es el término $-2R\operatorname{Cov}$. Si la correlación fuera cero, el error subiría en vez de bajar.
:::

## Cuándo no vale
- **Donde la pendiente es cero,** como se vio.
- **Con muestras chicas,** o si el denominador puede quedar cerca de cero. La distribución queda asimétrica.
- **No corrige el diseño.** Si la varianza de partida ignora los conglomerados, la transformada también.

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
"El error estándar de la razón se estimó por linealización de Taylor, tomando el aula como unidad primaria."

## De vuelta a Lohr
- @lohr(9.1) es esta ficha: linealización para cualquier función de totales.
- @lohr(4.1) usa el caso de la razón.

Un <a href="https://arxiv.org/pdf/2206.15310" target="_blank" rel="noreferrer">tutorial del método delta con código en R</a>, en inglés.

## Explícalo sin mirar
1. Por qué el error se multiplica por la pendiente.
1. Qué residuo se calcula en una razón.
1. Dónde falla, y por qué.
