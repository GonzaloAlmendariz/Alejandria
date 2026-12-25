---
en: group-mean and grand-mean centering
simbolos: []
alias: [centrado en el grupo, centrado en el promedio, group mean centering, grand mean centering, centrar, CWC, CGM]
preguntas: ["¿Resto el promedio de la escuela o el de todos?", "¿Por qué cambia el coeficiente al centrar?"]
respuesta: "Restar el promedio del grupo deja solo el efecto dentro. Restar el de todos cambia el intercepto y no separa nada, salvo que se agregue el promedio del grupo."
confunde:
  - [dentro-entre, "Allí se demuestra que hay dos efectos. Aquí se elige cómo escribir la variable para leerlos en la salida."]
  - [categoricas, "Centrar no cambia las unidades ni agrupa. Solo mueve el cero."]
---
## La idea
Las horas de estudio de un alumno se pueden escribir de tres formas:

| Forma | Qué significa el cero |
|:--|:--|
| Tal como están | Un alumno que no estudia |
| Menos el promedio de todos | Un alumno que estudia lo común |
| Menos el promedio de su escuela | Un alumno que estudia lo común **en su escuela** |

La primera y la segunda dan el mismo coeficiente. La tercera cambia la pregunta: **ya no sabe si la escuela estudia mucho o poco.**

Lo más claro es partir la variable y poner las dos partes en el modelo:
:::anota
$$y=\beta_0+\n{1}{b_d}\,\n{2}{(x-\bar x_g)}+\n{3}{b_e}\,\bar x_g+\dots$$
1 arriba | efecto dentro
2 abajo | respecto a su escuela
3 arriba | efecto entre escuelas
:::
Si se pone $x$ sin partir junto con $\bar x_g$, el coeficiente de $x$ sigue siendo $b_d$, pero el de $\bar x_g$ pasa a ser $b_e-b_d$. Es otro número y se lee mal muy a menudo.

## Un ejemplo resuelto
Tres escuelas inventadas estudian en promedio 4, 6 y 8 horas por semana. Dentro de una escuela, cada hora más va con 2 puntos más. Entre escuelas, con 5.

| Modelo | Coeficiente de las horas | Coeficiente del promedio |
|:--|--:|--:|
| Solo las horas | 4.18 | |
| Horas menos promedio de la escuela, y promedio | 2 | 5 |
| Horas tal como están, y promedio | 2 | 3 |

El 3 no quiere decir que las escuelas con más horas suman 3 puntos. Es lo que agrega estar en esa escuela **a igual cantidad de horas propias:**
:::anota
$$\n{1}{5}-\n{2}{2}=3$$
1 abajo | entre escuelas
2 abajo | dentro
:::
El 4.18 mezcla los dos efectos y no contesta ninguna pregunta.

## Problemas
### Coeficiente del promedio
El efecto dentro es 1.5 y el efecto entre es 4. El modelo lleva $x$ sin centrar y también el promedio del grupo. ¿Cuál es el coeficiente del promedio?
:::respuesta 2.5 0.001
Correcto. Es la diferencia entre los dos efectos.
:::
:::si 4
Saldría 4 si $x$ estuviera centrada en el grupo.
:::
:::pista
$b_e-b_d$.
:::
:::solución
$4-1.5=2.5$.
:::
### Nota esperada
El modelo es $20+2x+3\bar x_g$. ¿Qué nota se espera de un alumno que estudia 6 horas en una escuela que promedia 6?
:::respuesta 50 0.001
Correcto. Si $x$ y $\bar x_g$ se centraran en 6, ese 50 sería el intercepto.
:::
:::si 20
Es la nota de quien no estudia, en una escuela donde nadie estudia. No existe tal escuela.
:::
:::pista
Reemplaza las dos por 6.
:::
:::solución
$20+12+18=50$.
:::
### Comparar escuelas a igual alumno
Se quiere comparar escuelas descontando el nivel económico de sus alumnos. ¿Cómo se escribe esa variable?
:::opciones
- Menos el promedio de todos :: Correcto. El nivel de cada escuela queda ajustado a un alumno común de toda la red.
- Menos el promedio de cada escuela :: Así se borra justo lo que se quería descontar. El nivel de cada escuela queda igual a su promedio sin ajustar.
- En categorías dentro de cada escuela :: Tampoco compara entre escuelas.
:::
:::pista
¿Con cuál de las formas el modelo sabe que una escuela recibe alumnos con más recursos?
:::
:::solución
Al restar el promedio de la escuela, todas las escuelas quedan con promedio cero en esa variable.
:::

## Cuándo no vale
- **Grupos con muy pocos casos.** El promedio de tres personas mide mal cómo es el grupo, y el efecto entre grupos sale torcido hacia el de dentro.
- **Una variable de cero o uno.** Se puede centrar igual: el promedio del grupo es una proporción.
- **Se busca una causa.** Partir la variable no quita lo que se dejó fuera: [[omitida]].

## En R
```r
esc <- gl(3, 2); x <- c(3, 5, 5, 7, 7, 9); y <- c(38, 42, 48, 52, 58, 62)
xm <- ave(x, esc); xd <- x - xm
round(coef(lm(y ~ x)), 2)         # la pendiente es 4.18
round(coef(lm(y ~ xd + xm)), 2)   # 2 y 5
round(coef(lm(y ~ x + xm)), 2)    # intercepto 20, y pendientes 2 y 3
```

## Para el informe
"Dentro de una misma escuela, una hora más de estudio va con 2 puntos más. Las escuelas cuyos alumnos estudian una hora más en promedio están 5 puntos arriba."

## Dónde leerlo
La <a href="https://stats.oarc.ucla.edu/other/hlm/faq/centering/interpret_centering" target="_blank" rel="noreferrer">Universidad de California en Los Ángeles</a> compara las seis combinaciones con un ejemplo pequeño. Los <a href="https://web.pdx.edu/~newsomj/mlrclass/ho_centering.pdf" target="_blank" rel="noreferrer">apuntes de Jason Newsom</a> dicen cuándo usar cada una. En inglés.
