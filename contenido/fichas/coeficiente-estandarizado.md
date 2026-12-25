---
en: standardized regression coefficients, beta weights
simbolos: []
alias: [coeficiente estandarizado, coeficientes beta, beta estandarizado, regresión estandarizada, comparar variables en distintas unidades, standardized beta]
preguntas: ["¿Qué variable pesa más, si están en unidades distintas?", "¿Qué quiere decir un beta de 0.3?"]
respuesta: "Dice cuántas desviaciones cambia el resultado si la variable sube una. Depende de cuánto varía esa variable en la muestra, así que no se compara entre estudios."
formula: |
  $$\n{1}{2}\cdot\frac{\n{2}{3}}{\n{3}{10}}=0.6$$
  1 arriba | puntos de nota por cada hora
  2 arriba | desviación de las horas
  3 abajo | desviación de las notas
  lee | dos por tres entre diez da cero punto seis.
figura: coeficiente-estandarizado
confunde:
  - [importancia-variables, "Reparte lo que explica el modelo entre las variables. Este dice cuánto cambia el resultado."]
  - [tamano-efecto, "Ahí se divide la diferencia de dos grupos entre la desviación. Es la misma idea, con el mismo problema."]
---
## La idea
Una regresión explica la nota con horas de clase y con el ingreso de la familia. Un coeficiente va en puntos por hora, y el otro, en puntos por sol. Comparar los dos números no tiene sentido.

La salida usual es pasar todo a desviaciones estándar:
:::anota
$$\n{1}{b}\cdot\frac{\n{2}{s_x}}{\n{3}{s_y}}$$
1 arriba | el coeficiente en sus unidades
2 arriba | desviación de la variable
3 abajo | desviación del resultado
:::

**El problema.** Ese número mezcla dos cosas: cuánto importa la variable y cuánto varía en tu muestra. Si en una región todas las escuelas dan casi las mismas horas, el coeficiente estandarizado de las horas saldrá chico aunque cada hora sirva lo mismo.

**Lo que sí ayuda es elegir un cambio que tenga sentido.** "Una hora más por semana", "pasar de primaria a secundaria" o "de un hogar entre los más pobres a uno del medio". Se multiplica el coeficiente por ese cambio y se comparan los resultados en puntos de nota.

**Para poner en un gráfico variables de número y de sí o no,** Gelman propone dividir las de número entre dos desviaciones y dejar las de sí o no como están. Así las dos comparan un valor bajo con uno alto.

## Un ejemplo resuelto
Dos regiones. En las dos, cada hora de clase suma 2 puntos a la nota, y las notas tienen desviación de 10. Datos inventados.

| | Coeficiente | Desviación de las horas | Estandarizado |
|:--|--:|--:|--:|
| Región A | 2 | 1 | 0.2 |
| Región B | 2 | 3 | **0.6** |

Con el estandarizado, un informe diría que las horas "importan el triple" en B. **La hora vale lo mismo en las dos.** En B hay escuelas con muchas horas y otras con muy pocas, y eso es todo.

La pregunta útil es otra: ¿cuánto ganaría cada región con dos horas más?
:::anota
$$\n{1}{2}\cdot\n{2}{2}=4\text{ puntos}$$
1 arriba | horas que se agregan
2 abajo | puntos por hora
:::
Cuatro puntos en las dos.

## Problemas
### Calcular el estandarizado
Cada año de estudio suma 80 soles al ingreso. Los años tienen desviación de 4, y el ingreso, de 800 soles. ¿Cuánto es el coeficiente estandarizado?
:::respuesta 0.4 0.005
Correcto.
:::
:::si 0.1
Falta multiplicar por la desviación de los años.
:::
:::si 320
Falta dividir entre la desviación del ingreso.
:::
:::pista
$80\cdot4/800$.
:::
:::solución
$80\cdot4/800=0.4$. Cuatro años más van con 0.4 desviaciones más de ingreso, que son 320 soles. Los 320 soles se entienden mejor.
:::
### Un cambio con sentido
Un modelo del puntaje de lectura da 0.02 puntos por cada sol de gasto por alumno, y 5 puntos por tener biblioteca. ¿Cuántos soles más por alumno equivalen a una biblioteca?
:::respuesta 250 soles
Correcto.
:::
:::si 0.1
Multiplicaste. Busca cuántas veces cabe 0.02 en 5.
:::
:::si 100
Usaste 0.05 puntos por sol. Son 0.02.
:::
:::pista
$5/0.02$.
:::
:::solución
$5/0.02=250$ soles. Esa comparación le sirve a quien decide el presupuesto, si sabe además cuánto cuesta una biblioteca por alumno.
:::
### Dos estudios
Un estudio en Lima da un beta de 0.15 para el tamaño del aula, y otro en todo el país, 0.35. ¿Se puede decir que el aula importa más en el país?
:::opciones
- No, en el país el tamaño de las aulas varía más :: Correcto. El beta sube con la variación, aunque cada alumno de más pese lo mismo.
- Sí, 0.35 es más del doble :: El doble puede venir solo de que hay aulas más distintas.
- Sí, si los dos son significativos :: La significancia no arregla que estén en unidades distintas.
:::
:::pista
¿Con qué se multiplicó el coeficiente en cada estudio?
:::
:::solución
Se comparan los coeficientes en sus unidades: puntos por alumno. Si el estudio solo trae betas, se deshace la cuenta con las desviaciones que publique.
:::

## Cuándo no vale
- **Para una variable de sí o no,** "subir una desviación" no describe nada. Se deja el paso de no a sí.
- **Si un cambio de una desviación es imposible** para un programa, el número no dice qué se puede lograr.
- **Un beta grande no es una causa.** Tiene las mismas condiciones que cualquier coeficiente: [[coeficiente]].
- **Con interacciones,** se estandarizan las variables y después se multiplican. Estandarizar la multiplicación da otra cosa.

## En R
```r
b <- 2; sx <- c(A = 1, B = 3)
b * sx / 10                                          # 0.2 y 0.6
set.seed(1); x <- rnorm(500, 10, 3); y <- 50 + 2 * x + rnorm(500, 0, 8)
coef(lm(y ~ x))[2] * sd(x) / sd(y)                   # lo mismo que la siguiente
coef(lm(scale(y) ~ scale(x)))[2]
```

## Para el informe
"Cada hora semanal más va con 2 puntos más de nota en las dos regiones." El coeficiente estandarizado va, si se pide, en el anexo y con las desviaciones.

## Dónde leerlo
- La biblioteca de la Universidad de Virginia tiene <a href="https://library.virginia.edu/data/articles/the-shortcomings-of-standardized-regression-coefficients" target="_blank" rel="noreferrer">una explicación con simulaciones</a> donde el estandarizado invierte la conclusión.
- <a href="https://sites.stat.columbia.edu/gelman/research/unpublished/standardizing.pdf" target="_blank" rel="noreferrer">Andrew Gelman</a> propone dividir entre dos desviaciones y cuenta cuándo conviene. Los dos en inglés.
