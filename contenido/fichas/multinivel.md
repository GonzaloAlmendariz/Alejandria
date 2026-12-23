---
en: multilevel model, partial pooling, shrinkage, random effects
simbolos: ["λ", "τ²", "θ"]
alias: [modelo multinivel, modelo jerárquico, hierarchical model, efectos aleatorios, random effects, modelo mixto, mixed model, hlm, encogimiento, shrinkage, blup, bayes empírico, lme4, lmer, ranking de escuelas]
preguntas: ["¿Para qué sirve un modelo multinivel?", "¿Cómo estimo el nivel de un aula con pocos alumnos?"]
respuesta: "Estima cada aula con lo suyo y algo prestado de las demás. Mientras menos alumnos tiene, más se acerca al promedio general."
formula: |
  $$\hat\theta_g=\n{1}{\lambda_g}\,\n{2}{\bar y_g}+\n{3}{(1-\lambda_g)}\,\n{4}{\mu}$$
  1 arriba | cuánto le crees al aula
  2 abajo | lo que promediaron sus alumnos
  3 arriba | el resto del peso
  4 abajo | el promedio de todas las aulas
  lee | un poco de lo que dice el aula y un poco de lo que dicen todas.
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
:::anota
$$\text{ICC}=\frac{\n{1}{\tau^2}}{\n{2}{\tau^2+\sigma^2}}$$
1 arriba | cuánto se diferencian las aulas
2 abajo | todo lo que varía: aulas y alumnos
:::

- $\theta_g$ | **El nivel verdadero del aula $g$.** |
- $\mu,\;\tau^2$ | **El promedio y la varianza de los $\theta_g$** entre las aulas. | $60$
- $\sigma^2$ | **La varianza de los alumnos dentro del aula.** |
- $\bar y_g,\;n_g$ | **El promedio observado y cuántos alumnos.** | $80$ y $5$
- $\lambda_g$ | **Cuánto se confía en los datos propios.** Entre 0 y 1. | $0.36$
- $\text{ICC}=\dfrac{\tau^2}{\tau^2+\sigma^2}$ | **La correlación intraclase** en este modelo. | $0.10$

## Definición y supuestos
:::anota
$$\n{1}{y_{ig}}=\n{2}{\theta_g}+\n{3}{\varepsilon_{ig}}$$
1 arriba | la nota del alumno $i$ del aula $g$
2 abajo | el nivel de su aula
3 arriba | lo propio de ese alumno
:::

1. Los $\theta_g$ vienen de una población de aulas con promedio $\mu$ y varianza $\tau^2$.
1. Los $\varepsilon_{ig}$ tienen promedio cero, varianza $\sigma^2$ y son independientes de todo.
1. $\mu$, $\tau^2$ y $\sigma^2$ se conocen. En la práctica se estiman con todas las aulas.

No hace falta que nada sea normal. Se busca, entre las mezclas $\lambda\bar y_g+(1-\lambda)\mu$, la que menos se equivoca en promedio.

## Teorema
### a. El peso
:::anota
$$\lambda_g=\frac{\n{1}{\tau^2}}{\tau^2+\n{2}{\sigma^2/n_g}}$$
1 arriba | aulas muy distintas entre sí: créele más a cada una
2 abajo | con más alumnos esto se achica, y le crees más
:::

Con la intraclase es lo mismo que
$$\lambda_g=\frac{n_g\,\text{ICC}}{1+(n_g-1)\,\text{ICC}}$$
### b. Cuánto se gana
:::anota
$$\text{ECM}=\n{1}{\lambda_g}\;\n{2}{\frac{\sigma^2}{n_g}}$$
1 arriba | menor que 1: siempre ganas
2 abajo | el error del promedio crudo, al cuadrado
:::
### c. Los extremos
Si $n_g$ crece, $\lambda_g\to1$: cada aula habla por sí misma. Si $\tau^2=0$, $\lambda_g=0$: todas son iguales.

## Demostración
### 1. De qué está hecho el error
$\bar y_g=\theta_g+\bar\varepsilon_g$, con $V(\bar\varepsilon_g)=\sigma^2/n_g$. El error de la mezcla es
$$\begin{aligned}&\lambda\bar y_g+(1-\lambda)\mu-\theta_g\\[6pt]&\quad=\lambda\bar\varepsilon_g-(1-\lambda)(\theta_g-\mu)\end{aligned}$$
Los dos pedazos son independientes y tienen promedio cero:

:::anota
$$\text{ECM}=\n{1}{\lambda^2\frac{\sigma^2}{n_g}}+\n{2}{(1-\lambda)^2\tau^2}$$
1 arriba | el azar de tener pocos alumnos: baja al encoger
2 abajo | lo que el aula tiene de distinto: sube al encoger
:::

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

:::anota
$$\lambda=\frac{\text{ICC}}{\text{ICC}+\n{1}{(1-\text{ICC})/n_g}}$$
1 abajo | la parte de los alumnos, repartida entre los que hay
:::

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

La estimación de P:
:::anota
$$\n{1}{60}+\n{2}{0.47}\cdot\n{3}{14}=66.6$$
1 arriba | el promedio general
2 abajo | cuánto se le cree a 8 alumnos
3 arriba | lo que P sacó de más
:::

:::cuenta El peso de P
$\sigma^2/8=28.1$ y $25/(25+28.1)=0.47$.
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
:::anota
$$60-\n{1}{0.714}\cdot\n{2}{10}=52.9$$
1 arriba | el peso del aula: $2/2.8$
2 abajo | lo que le falta para el promedio
:::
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
:::anota
"Los resultados por colegio {1:se estimaron con un modelo multinivel} que acerca al promedio general a los colegios con pocos alumnos. {2:No se publica un ranking} de los promedios crudos."
1 arriba | cada colegio, con algo prestado de los demás
2 abajo | premiaría la suerte
:::

## Dónde leerlo
- @lohr(14.2) usa la misma mezcla para estimar distritos con poca muestra.
- @lohr(11.4) comenta otros enfoques de regresión con datos agrupados.

## Explícalo sin mirar
1. Por qué dos aulas con el mismo promedio se estiman distinto.
1. De qué depende cuánto se encoge.
1. Por qué los colegios chicos están arriba y abajo del ranking.
1. Cuándo te basta con errores agrupados.
