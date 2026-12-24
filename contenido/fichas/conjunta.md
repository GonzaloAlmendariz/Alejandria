---
en: joint density, marginal, conditional density
simbolos: ["f(x, y)"]
alias: [densidad conjunta, distribución conjunta, distribución marginal, marginal, densidad condicional, joint distribution, normal bivariada, bivariada, dos variables aleatorias]
preguntas: ["¿Qué es una distribución conjunta?", "¿En qué se diferencian la marginal y la condicional?"]
respuesta: "Dice cómo se reparten dos variables a la vez, y se dibuja como un cerro. Un corte del cerro es la condicional. Su proyección sobre un eje, la marginal."
formula: |
  $$\n{1}{f(y\mid x)}=\frac{\n{2}{f(x,y)}}{\n{3}{f_X(x)}}$$
  1 abajo | cómo se reparte $y$ entre quienes tienen ese $x$
  2 arriba | el corte del cerro en ese $x$
  3 abajo | el área del corte, para que quede en 1
  lee | el corte en ese $x$, dividido entre su área.
figura: conjunta
confunde:
  - [parcial, "**\"Si se conoce cada variable por separado, se conocen las dos juntas.\"** Es falso. Falta saber cómo se combinan: con las mismas marginales puede haber una correlación positiva, negativa o ninguna. La otra ficha corta una superficie para ver una pendiente. Esta, para ver una distribución."]
---
## La idea
Con una variable, la probabilidad es un área. Con dos, es un **volumen** debajo de un cerro de volumen 1.

- **Marginal:** suma el cerro en la dirección de $y$, como su sombra en una pared. Es la distribución de $x$ sola, sin mirar $y$.
- **Condicional:** corta el cerro en un valor de $x$. El corte tiene la forma correcta, pero su área no es 1. Se divide entre ella, y esa área es justo la marginal, $f_X(x)$.
- **Independientes:** si todos los cortes tienen la misma forma. Entonces $f(x,y)=f_X(x)\,f_Y(y)$.

:::anota
$$\n{1}{f_X(x)}=\n{2}{\int}\n{3}{f(x,y)}\,\n{4}{dy}$$
1 arriba | la sombra en la pared de $x$
2 abajo | suma todo lo que hay en ese $x$
3 arriba | la altura del cerro en el punto
4 abajo | avanzas por $y$; $x$ se queda quieta
:::

La regresión une los promedios de todos los cortes. En una nube normal con promedios 0, desviaciones 1 y correlación $\rho$, el corte en $x$ también es normal:
:::anota
$$E(Y\mid x)=\n{1}{\rho}\,x\qquad V(Y\mid x)=1-\n{2}{\rho^2}$$
1 arriba | la correlación: cuánto de $x$ se nota en $y$
2 abajo | lo que $x$ ya explicó de $y$
:::

## Un ejemplo resuelto
$f(x,y)=x+y$, con las dos entre 0 y 1.
1. **Volumen total:** $\tfrac12+\tfrac12=1$.
1. **Marginal de $x$:** $\int_0^1(x+y)\,dy=x+\tfrac12$.
1. **Corte en $x=0$:** la altura es $y$, con área $\tfrac12$. La condicional es $2y$, con promedio $\tfrac23$.
1. **Corte en $x=1$:** la altura es $1+y$, con área $\tfrac32$. El promedio es $\tfrac59$.

Los cortes tienen promedios distintos, así que no son independientes. Aquí, a mayor $x$, menor $y$ en promedio.

**Dos preguntas de una encuesta.** Interés en política y nivel de información, estandarizados, con correlación de 0.6. Entre quienes están 1 desviación arriba en interés:
:::anota
$$\n{1}{0.6\cdot1}=0.6\qquad\sqrt{\n{2}{1}-\n{3}{0.36}}=0.8$$
1 abajo | su información, en promedio
2 arriba | la dispersión de toda la población
3 abajo | lo que se descuenta al saber su interés
:::
Hay menos dispersión que en la población entera, pero queda mucha.

## Problemas
### Probabilidad como volumen
Con $f(x,y)=x+y$, ¿cuál es la probabilidad de que las dos estén por debajo de 0.5?
:::respuesta 0.125
Correcto.
:::
:::si 0.25
Esa es la superficie del cuadrado, sin la altura.
:::
:::pista
La superficie es 0.25 y la altura promedio ahí es $0.25+0.25$.
:::
:::solución
:::anota
$$\n{1}{0.5\cdot0.5}\cdot\n{2}{0.5}=0.125$$
1 arriba | el piso: un cuadrado de medio por medio
2 abajo | la altura promedio del cerro encima
:::
:::
### Desviación condicional
Con correlación de 0.8 y desviaciones de 1, ¿cuál es la desviación de $y$ entre quienes tienen el mismo $x$?
:::respuesta 0.6
Correcto.
:::
:::si 0.36 sin-raiz
Esa es la varianza.
:::
:::si 0.2
Es $\sqrt{1-\rho^2}$, no $1-\rho$.
:::
:::pista
Al conocer $x$ se descuenta una parte de la varianza. Esa parte es la correlación al cuadrado.
:::
:::pista
$\sqrt{1-0.64}$.
:::
:::solución
0.6. Con una correlación alta, todavía queda más de la mitad de la dispersión.
:::
### Conjunta a partir de las marginales
Un informe publica cuántos aprueban al alcalde y cuántos confían en el municipio. ¿Puedes saber cuántos hacen las dos cosas?
:::opciones
- No :: Correcto. Muchas distribuciones conjuntas distintas tienen las mismas marginales.
- Sí, multiplicando :: Solo si fueran independientes, y casi seguro no lo son.
- Sí, sumando :: Eso no da ninguna probabilidad.
:::
:::pista
¿Cuántas conjuntas distintas tienen las mismas marginales?
:::
:::solución
No. Hace falta la tabla cruzada o los microdatos.
:::

## Cuándo no vale
- **Correlación cero no es independencia,** salvo en el cerro normal.
- **La condicional describe grupos, no efectos.** Subirle el interés a alguien no lo mueve de un corte a otro.

## En R
```r
library(MASS)
m <- mvrnorm(1e5, c(0, 0), matrix(c(1, .6, .6, 1), 2))
corte <- m[abs(m[, 1] - 1) < 0.05, 2]
mean(corte); sd(corte)          # cerca de 0.6 y 0.8
```

## Dónde leerlo
- <a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 7.
- @lohr(A.4) repasa la esperanza condicional, que es el promedio de cada corte.
