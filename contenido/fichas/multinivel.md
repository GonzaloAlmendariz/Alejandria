---
en: multilevel model, partial pooling, shrinkage, random effects
simbolos: ["λ", "τ²", "θ"]
alias: [modelo multinivel, modelo jerárquico, hierarchical model, efectos aleatorios, random effects, modelo mixto, mixed model, hlm, encogimiento, shrinkage, blup, bayes empírico, lme4, lmer, ranking de escuelas]
preguntas: ["¿Para qué sirve un modelo multinivel?", "¿Cómo estimo el nivel de un aula con pocos alumnos?"]
respuesta: "Estima cada aula con lo suyo y algo prestado de las demás. Mientras menos alumnos tiene, más se acerca al promedio general."
formula: '\hat\theta_g=\lambda_g\,\bar y_g+(1-\lambda_g)\,\mu'
figura: multinivel
calculadora: multinivel
apuesta:
  p: "Dos aulas promedian 80 y el promedio general es 60. Una tiene 5 alumnos y la otra, 25. ¿Cuál es mejor?"
  o: ["Probablemente la de 25", "Son iguales", "La de 5, porque es más fácil enseñar a pocos"]
  x: "Con 5 alumnos, 80 puede ser suerte. Con una correlación intraclase de 0.10, se estiman en 67 y en 75."
confunde:
  - [agrupados, "Para un coeficiente bastan los errores agrupados. El multinivel sirve cuando te importan los grupos."]
  - [combinar, "Es la misma mezcla de dos estimaciones. Aquí la segunda es el promedio de las demás aulas."]
---
## Notación
- $\theta_g$ | **El nivel verdadero del aula $g$.** |
- $\mu,\;\tau^2$ | **El promedio y la varianza de los $\theta_g$** entre las aulas. | $60$
- $\sigma^2$ | **La varianza de los alumnos dentro del aula.** |
- $\bar y_g,\;n_g$ | **El promedio observado y cuántos alumnos.** | $80$ y $5$
- $\lambda_g$ | **Cuánto se confía en los datos propios.** Entre 0 y 1. | $0.36$
- $\text{ICC}=\dfrac{\tau^2}{\tau^2+\sigma^2}$ | **La correlación intraclase** en este modelo. | $0.10$

## Definición y supuestos
$$y_{ig}=\theta_g+\varepsilon_{ig}$$
1. Los $\theta_g$ vienen de una población de aulas con promedio $\mu$ y varianza $\tau^2$.
1. Los $\varepsilon_{ig}$ tienen promedio cero, varianza $\sigma^2$ y son independientes de todo.
1. $\mu$, $\tau^2$ y $\sigma^2$ se conocen. En la práctica se estiman con todas las aulas.

No hace falta que nada sea normal. Se busca, entre las mezclas $\lambda\bar y_g+(1-\lambda)\mu$, la que menos se equivoca en promedio.

## Teorema
### a. El peso
$$\lambda_g=\frac{\tau^2}{\tau^2+\sigma^2/n_g}=\frac{n_g\,\text{ICC}}{1+(n_g-1)\,\text{ICC}}$$
### b. Cuánto se gana
Su error cuadrático medio es $\lambda_g\dfrac{\sigma^2}{n_g}$, siempre menor que $\dfrac{\sigma^2}{n_g}$.
### c. Los extremos
Si $n_g$ crece, $\lambda_g\to1$: cada aula habla por sí misma. Si $\tau^2=0$, $\lambda_g=0$: todas son iguales.

## Demostración
### 1. De qué está hecho el error
$\bar y_g=\theta_g+\bar\varepsilon_g$, con $V(\bar\varepsilon_g)=\sigma^2/n_g$. El error de la mezcla es
$$\begin{aligned}&\lambda\bar y_g+(1-\lambda)\mu-\theta_g\\[6pt]&\quad=\lambda\bar\varepsilon_g-(1-\lambda)(\theta_g-\mu)\end{aligned}$$
Los dos pedazos son independientes y tienen promedio cero:
$$\text{ECM}=\lambda^2\frac{\sigma^2}{n_g}+(1-\lambda)^2\tau^2$$
:::usa sesgo-varianza
Al encoger, baja la varianza y aparece un sesgo hacia el centro.
:::
### 2. El mejor peso
Es la misma cuenta de dos fuentes con errores $v=\tau^2$ y $q=\sigma^2/n_g$. Completar el cuadrado da el mínimo en $\lambda=\tfrac v{v+q}$, con valor $\tfrac{vq}{v+q}=\lambda q$. **Quedan probados el primer signo igual de (a) y (b).**
:::usa combinar
$(1-\lambda)^2v+\lambda^2q$ es mínimo en $\lambda=v/(v+q)$.
:::
### 3. Escribirlo con la intraclase
Divide arriba y abajo entre $\tau^2+\sigma^2$, y usa $\tfrac{\sigma^2}{\tau^2+\sigma^2}=1-\text{ICC}$:
$$\lambda=\frac{\text{ICC}}{\text{ICC}+(1-\text{ICC})/n_g}$$
Multiplica por $n_g$. **Queda probado (a).** (c) sale de poner $n_g$ enorme o $\text{ICC}=0$.
:::cuenta Las dos aulas
Con 5 alumnos: $\tfrac{0.5}{1.4}=0.357$, y $60+0.357\cdot20=67.1$. Con 25: $\tfrac{2.5}{3.4}=0.735$, y 74.7.
:::
:::nota Ya la conocías
Es la fiabilidad del promedio de $n_g$ preguntas. Un aula es un índice, y cada alumno, una pregunta.
:::

## Un ejemplo resuelto
Un ranking de 200 colegios por su nota promedio. La nota general es 60, $\tau=5$ y $\sigma=15$.

| Colegio | Alumnos | Promedio | $\lambda$ | Estimado |
|---|---|---|---|---|
| P | 8 | 74 | 0.47 | 66.6 |
| Q | 90 | 69 | 0.91 | 68.2 |
| R | 6 | 44 | 0.40 | 53.6 |

P era el primero y Q lo pasa. En los rankings crudos, **los primeros y los últimos lugares los ocupan siempre los colegios chicos**, porque su promedio salta más. Premiarlos o castigarlos es premiar la suerte.

:::cuenta El peso de P
$\sigma^2/8=28.1$ y $25/(25+28.1)=0.47$. $60+0.47\cdot14=66.6$.
:::

## Problemas
### Un aula de 10
Con ICC de 0.20, un aula de 10 alumnos promedia 50 y el general es 60. ¿Cuánto estimas?
:::respuesta 52.86
Correcto.
:::
:::si 50
Ese es el promedio crudo.
:::
:::si 57.14
Cambiaste los pesos: 0.714 va con el aula.
:::
:::pista
$\lambda=\tfrac{2}{1+9\cdot0.2}$.
:::
:::solución
$\lambda=2/2.8=0.714$, y $60-0.714\cdot10=52.9$.
:::
### Mitad y mitad
Con ICC de 0.10, ¿cuántos alumnos hacen falta para que el aula pese la mitad?
:::respuesta 9
Correcto.
:::
:::si 10
Casi: despeja $\lambda=0.5$ con cuidado.
:::
:::pista
$n\,\text{ICC}=1-\text{ICC}$.
:::
:::solución
$\lambda=\tfrac12$ cuando $n\cdot0.1=0.9$. En general, $n=(1-\text{ICC})/\text{ICC}$.
:::
### El error que queda
$\sigma^2/n_g=16$ y $\lambda=0.6$. ¿Cuál es el error típico de la estimación encogida, en puntos?
:::respuesta 3.098 0.01
Correcto. El del promedio crudo era 4.
:::
:::si 9.6
Falta la raíz.
:::
:::pista
$\sqrt{0.6\cdot16}$.
:::
:::solución
$\sqrt{9.6}=3.10$.
:::
### ¿Para esto hace falta?
Quieres saber si un programa asignado por aula sube la nota. ¿Necesitas un multinivel?
:::opciones
- No necesariamente: una regresión con errores agrupados responde lo mismo :: Correcto. Y con menos supuestos.
- Sí, los datos agrupados siempre lo exigen :: Exigen un error estándar correcto. Hay varias maneras.
- Sí, porque controla lo que las aulas tienen de distinto :: Eso lo hacen los efectos fijos. Los aleatorios suponen que esas diferencias no van con $x$.
:::
:::pista
¿Te importa cada aula, o un solo coeficiente?
:::
:::solución
La primera. El multinivel brilla cuando quieres hablar de cada grupo, o de cuánto cambia el efecto entre grupos.
:::
### Los extremos se cruzan
Con ICC de 0.10 y media de 60, ¿puede un aula de 5 alumnos y promedio 85 quedar por debajo de otra de 25 y promedio 73? Haz la cuenta.
:::pista
Calcula los dos con los pesos del ejemplo de las dos aulas.
:::
:::solución
La chica: $60+0.357\cdot25=68.9$. La grande: $60+0.735\cdot13=69.6$. Sí, se cruzan.
:::

## Cuándo no vale
- **Encoger sesga cada aula en particular.** El aula excelente de verdad sale castigada. Se gana en el conjunto.
- **Supone que las aulas son intercambiables.** Si sabes que algunas son rurales, pon esa variable y encoge hacia su propio promedio.
- **No controla diferencias entre grupos.** Si $x$ va con el nivel del grupo, agrega el promedio de $x$ por grupo.
- **Con pocos grupos,** menos de unos diez, $\tau^2$ se estima muy mal.

## En R
```r
library(lme4)
m <- lmer(nota ~ 1 + (1 | aula), data = base)
VarCorr(m)                          # tau y sigma
coef(m)$aula                        # cada aula, encogida

lambda <- function(n, icc) n * icc / (1 + (n - 1) * icc)
60 + lambda(c(5, 25), 0.10) * 20    # 67.1 74.7
```

## Para el informe
"Los resultados por colegio se estimaron con un modelo multinivel que acerca al promedio general a los colegios con pocos alumnos. No se publica un ranking de los promedios crudos."

## Dónde leerlo
- @lohr(14.2) usa la misma mezcla para estimar distritos con poca muestra.
- @lohr(11.4) comenta otros enfoques de regresión con datos agrupados.

## Explícalo sin mirar
1. Por qué dos aulas con el mismo promedio se estiman distinto.
1. De qué depende cuánto se encoge.
1. Por qué los colegios chicos están arriba y abajo del ranking.
1. Cuándo te basta con errores agrupados.
