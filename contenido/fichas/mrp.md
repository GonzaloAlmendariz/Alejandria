---
en: multilevel regression and poststratification, MRP
simbolos: ["W_j", "θ_j"]
alias: [mrp, regresión multinivel con posestratificación, post-estratificación con regresión multinivel, multilevel regression and poststratification, encuesta de xbox, estimar por casillas]
preguntas: ["¿Cómo se corrige una muestra muy desigual?", "¿Qué hago con las casillas que casi no tienen gente?"]
respuesta: "Se parte a la gente en muchas casillas. Un modelo estima cada una, con ayuda de las parecidas, y se suman según lo que ocupan en la población."
formula: |
  $$\bar y=\sum_j\n{1}{W_j}\,\n{2}{\hat\theta_j}$$
  1 arriba | parte de la población en la casilla
  2 abajo | lo que el modelo estima para ella
  lee | la suma, sobre las casillas, de su parte en la población por lo que estima el modelo.
figura: mrp
confunde:
  - [calibracion, "**\"Con más casillas, siempre mejor.\"** Es falso si cada una se estima sola: muchas quedan con una o dos personas. El modelo permite tener miles. En la otra ficha se ajustan los pesos de cada persona. Aquí se estima cada casilla y después se suma."]
---
## La idea
Una muestra muy desigual se puede corregir si se parte a la gente en casillas finas: mujer, 60 años, primaria, Puno. Dentro de una casilla tan precisa, el voluntario y los demás se parecen más.

**Pero en las casillas finas no hay casi nadie.** Con dos personas, el resultado es 0, 50 o 100 %.

**El modelo presta información.** Lo que dicen las otras mujeres, las otras personas de 60 y los demás de Puno ayuda a estimar esa casilla. Con muchas respuestas propias, manda lo propio. Con pocas, mandan las parecidas. Es la idea del [[multinivel|modelo multinivel]].

**Al final se suma con los tamaños de la población.** Ahí se corrige que hubiera demasiados jóvenes.

**El caso más conocido.** En 2012 se preguntó por el voto a usuarios de la consola Xbox. El 93 % eran hombres, y entre los votantes, el 47 %. Con 345 858 personas y 176 256 casillas, la estimación del día anterior a la elección falló por 0.6 puntos.

**Funcionó por tres razones:** había muchísimas respuestas, las casillas incluían el voto anterior, y se conocía cuánta gente había en cada una.

## Un ejemplo resuelto
Son datos inventados. En las parecidas, la estimación es 45 %. Lo propio pesa $\frac{n_j}{n_j+20}$:

| Casilla | Población | Respuestas | Dijeron sí | Modelo |
|:--|--:|--:|--:|--:|
| 1 | 0.5 | 200 | 40 % | 40.5 % |
| 2 | 0.3 | 40 | 60 % | 55 % |
| 3 | 0.2 | 2 | 100 % | 50 % |

La tercera: $\frac2{22}\cdot100+\frac{20}{22}\cdot45=50$. Se suma:
:::anota
$$0.5\cdot40.5+0.3\cdot55+0.2\cdot\n{1}{50}=46.7\,\%$$
1 arriba | dos personas ya no deciden
:::
Sin el modelo, $0.5\cdot40+0.3\cdot60+0.2\cdot100=58$ %. **Once puntos dependían de dos personas.**

## Problemas
### Casilla con pocas respuestas
En una casilla contestaron 5 personas, y el 80 % dijo que sí. En las parecidas, la estimación es 50 %. Lo propio pesa $\frac n{n+20}$. ¿Qué porcentaje se estima para la casilla?
:::respuesta 56 %
Correcto.
:::
:::si 80
Usaste solo a las cinco personas.
:::
:::si 65
Promediaste los dos valores por igual. Con cinco respuestas, lo propio pesa 0.2.
:::
:::si 74
Cruzaste los pesos. Lo propio pesa poco cuando hay poca gente.
:::
:::pista
$\frac5{25}=0.2$.
:::
:::solución
$$0.2\cdot80+0.8\cdot50=56$$
:::
### Suma de las casillas
La casilla A es el 60 % de la población y su estimación es 30 %. La B es el 40 % y su estimación es 55 %. En la muestra, el 90 % es de A. ¿Qué porcentaje resulta?
:::respuesta 40 %
Correcto.
:::
:::si 32.5
Usaste la parte de cada casilla en la muestra. Se usa la de la población.
:::
:::si 42.5
Promediaste las dos sin mirar su tamaño.
:::
:::pista
El 90 % no hace falta.
:::
:::solución
$$0.6\cdot30+0.4\cdot55=40$$
:::
### Variable que falta en el censo
El voto anterior ayuda mucho a predecir. El censo no lo pregunta. ¿Se puede usar?
:::opciones
- Sí, si otra fuente dice cuánta gente hay en cada casilla con ese voto :: Correcto. El estudio de Xbox lo tomó de una encuesta grande a la salida de las urnas.
- No, solo sirve lo que pregunta el censo :: Hace falta conocer el tamaño de las casillas. La fuente puede ser otra.
- Sí, con la parte de cada voto en la propia muestra :: Es lo que está desbalanceado.
:::
:::pista
¿Qué hace falta para el último paso?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La casilla es muy distinta de las parecidas.** El modelo la acerca a ellas y esconde su diferencia. Un distrito que vota al revés que sus vecinos sale mal.
- **No se sabe cuánta gente hay en cada casilla.** Sin eso no hay último paso.
- **El tema no se relaciona con las casillas.** Partir por edad no corrige si lo que importa es el interés en el tema.
- **Hay pocas respuestas en total.** El caso de Xbox tuvo cientos de miles. Con 300, manda el modelo.

## En R
```r
n <- c(200, 40, 2); si <- c(40, 60, 100); W <- c(.5, .3, .2)
g <- n / (n + 20); th <- g * si + (1 - g) * 45
round(c(th, mrp = sum(W * th), directo = sum(W * si)), 1)      # 40.5 55.0 50.0 46.7 58.0
c(.2 * 80 + .8 * 50, .6 * 30 + .4 * 55)                        # 56 40
# Con datos: lme4::glmer(si ~ (1 | edad) + (1 | educ) + (1 | region), family = binomial, data = base)
```

## Para el informe
:::anota
"La estimación usa {1:un modelo con edad, sexo, educación, región y voto anterior}, y suma las casillas según {2:su tamaño en el censo}. {3:En las casillas con menos de diez respuestas, el valor viene sobre todo del modelo}."
1 arriba | qué hace parecidas a dos casillas
2 abajo | la fuente de los tamaños
3 abajo | dónde hay menos dato
:::

## Dónde leerlo
- <a href="https://sites.stat.columbia.edu/gelman/research/unpublished/forecasting-with-nonrepresentative-polls.pdf" target="_blank" rel="noreferrer">Wang, Rothschild, Goel y Gelman (2015)</a>, abierto y en inglés. El caso de Xbox, paso a paso.
