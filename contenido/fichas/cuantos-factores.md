---
en: parallel analysis, number of factors
simbolos: []
alias: [análisis paralelo, parallel analysis, número de factores, number of factors, regla de Kaiser, Kaiser criterion, valores propios mayores que 1, gráfico de sedimentación, scree plot]
preguntas: ["¿Cuántos factores saco de mi escala?", "El programa sacó cinco factores. ¿Le creo?"]
respuesta: "Se comparan los valores propios de la encuesta con los de datos al azar del mismo tamaño. Solo cuentan los factores que superan al azar."
formula: |
  $$\n{1}{1.10}\;<\;\n{2}{1.19}$$
  1 arriba | el segundo factor de la encuesta
  2 abajo | el segundo de datos al azar
  lee | uno punto uno cero es menor que uno punto uno nueve.
figura: cuantos-factores
confunde:
  - [factorial, "**\"Se dejan los factores con valor propio mayor que 1.\"** Es lo que hacen varios programas si no se les dice nada. Con datos al azar, siempre hay alguno que pasa de 1."]
  - [cuantos-grupos, "La misma pregunta para grupos de personas. Aquí se agrupan preguntas."]
---
## La idea
Seis preguntas dan seis valores propios, que suman 6. Cada uno dice cuántas preguntas "vale" un factor. **La regla más usada deja los mayores que 1:** un factor debería valer más que una pregunta sola.

**El problema es el azar.** Con preguntas sin ninguna relación, los valores propios deberían ser todos 1. En una muestra no lo son: unas correlaciones salen un poco arriba y otras abajo. Los primeros siempre pasan de 1.

**El análisis paralelo** resuelve eso sin fórmulas:
1. Se inventan muchas bases al azar, con las mismas personas y preguntas.
2. Se calculan sus valores propios y se toma el que solo 5 de cada 100 bases superan.
3. Se dejan los factores de la encuesta que pasan de ese corte, en orden, hasta el primero que falla.

**Después se mira si tiene sentido.** Se prueba con uno más y uno menos, y se elige la solución donde cada factor tiene al menos tres preguntas y se puede nombrar.

## Un ejemplo resuelto
Seis preguntas sobre confianza y 200 personas. Son datos inventados:

| Factor | Encuesta | Al azar, corte de 95 % | ¿Pasa? |
|--:|--:|--:|:--|
| 1 | 2.60 | 1.34 | Sí |
| 2 | 1.10 | 1.19 | No |
| 3 | 0.80 | 1.09 | |
| 4 | 0.60 | 1.00 | |

:::anota
$$\n{1}{\text{Kaiser: }2}\qquad\n{2}{\text{paralelo: }1}$$
1 arriba | 2.60 y 1.10 son mayores que 1
2 abajo | 1.10 no supera al azar
:::

**Se deja un factor.** El segundo explica menos que el segundo de una base sin ningún sentido. Quien sigue la regla de Kaiser le buscaría un nombre.

**Con 1000 personas** el corte del segundo baja a 1.08, y ese mismo 1.10 pasaría. Con más gente se distinguen factores más débiles. Que exista no quiere decir que sirva.

## Problemas
### Factores que pasan
Los valores propios son 3.1, 1.6, 1.2 y 0.9. Los cortes al azar son 1.5, 1.3, 1.25 y 1.1. ¿Cuántos factores se dejan?
:::respuesta 2 0
Correcto.
:::
:::si 3
Eso da la regla de Kaiser. El tercero, 1.2, no pasa de 1.25.
:::
:::si 4
El cuarto no pasa ninguno de los dos cortes.
:::
:::pista
Compara en orden y detente en el primero que falle.
:::
:::solución
$3.1>1.5$ y $1.6>1.3$. El tercero falla.
:::
### Parte de la varianza
Con 8 preguntas, el primer valor propio es 3.2. ¿Qué porcentaje de la varianza total es?
:::respuesta 40 0.2 %
Correcto.
:::
:::si 32
Dividiste entre 10. Los valores propios suman el número de preguntas.
:::
:::si 25.6
Se divide entre 8, no se multiplica.
:::
:::pista
$3.2/8$.
:::
:::solución
40 %.
:::
### Factor de dos preguntas
El análisis paralelo dice dos factores. El segundo solo tiene dos preguntas, casi iguales: "confío en el alcalde" y "el alcalde es confiable". ¿Qué es?
:::opciones
- Una pregunta repetida, más que un factor :: Correcto. Dos frases iguales siempre van juntas.
- Un segundo tipo de confianza :: Harían falta más preguntas distintas para sostenerlo.
- Un error del análisis paralelo :: Detectó bien que esas dos comparten algo. Falta interpretarlo.
:::
:::pista
¿Qué tienen en común esas dos y no las demás?
:::
:::solución
Se deja una de las dos y se repite el análisis.
:::

## Cuándo no vale
- **Si la escala ya fue validada** con cierta estructura, se comprueba esa: [[confirmatorio]].
- **Con preguntas de sí o no o de pocas opciones,** los datos al azar deben tener las mismas opciones, o usarse correlaciones [[policorica|policóricas]].
- **Con miles de personas** casi cualquier factor pasa. Se mira además cuánto explica.
- **Con menos de unas 100 personas** ni el corte ni los factores son estables.

## En R
```r
set.seed(3); n <- 200; p <- 6
azar <- replicate(1000, eigen(cor(matrix(rnorm(n * p), n)))$values)
round(apply(azar, 1, quantile, 0.95), 2)        # cerca de 1.34 1.19 1.09 1.00 0.93 0.85
# psych::fa.parallel(base, fa = "fa", cor = "poly")
```

## Para el informe
"El análisis paralelo indicó un solo factor, así que las seis preguntas se resumen en un puntaje único de confianza."

## Dónde leerlo
Rogers recorre <a href="https://www.redalyc.org/journal/840/84072128005/html/" target="_blank" rel="noreferrer">un análisis factorial completo</a> con 1047 personas: la regla de Kaiser sugería cinco factores y el análisis paralelo, uno o dos. En inglés, acceso abierto.
