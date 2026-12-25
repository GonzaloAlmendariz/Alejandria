---
en: successive difference variance estimator
simbolos: ["yₖ − yₖ₋₁"]
alias: [diferencias sucesivas, varianza del muestreo sistemático, estimador por diferencias, vecinos en la lista, successive differences, successive difference replication, SDR]
preguntas: ["¿Cómo calculo el error de una muestra sistemática?", "¿Por qué el error sale muy grande si tomé una casa de cada diez?"]
respuesta: "Es una manera de estimar el error de una muestra sistemática. Compara cada unidad con la siguiente de la lista, en vez de compararla con el promedio."
formula: |
  $$\hat V=\frac{\n{1}{1-f}}{n}\cdot\frac{\n{2}{\sum(y_k-y_{k-1})^2}}{\n{3}{2(n-1)}}$$
  1 arriba | baja si visitas una parte grande de la lista
  2 arriba | cada una menos la anterior, al cuadrado
  3 abajo | $n-1$ diferencias, y en cada una hay dos datos
  lee | la varianza de siempre, pero medida entre vecinas de la lista.
figura: vecinos-sistematico
confunde:
  - [sistematico, "**\"Una muestra sistemática se calcula como una simple.\"** Es falso si la lista tiene un orden: la fórmula simple exagera el error. La otra ficha explica cómo se toma la muestra. Aquí se calcula su error."]
---
## La idea
Recorres una avenida y tocas una casa de cada diez. Al inicio los alquileres son baratos y al final son caros. Tu muestra tiene casas de todos los tramos, siempre. Eso baja el error, pero la fórmula simple no lo ve: mide toda la distancia entre baratas y caras.

**Con un solo inicio al azar no hay fórmula exacta.** Se necesitaría comparar dos muestras, y hay una. Se usa una aproximación: comparar cada casa con la siguiente. Entre vecinas, el tramo casi no cambia. Lo que queda es lo que de verdad varía por azar.

**Por qué se divide entre 2.** La diferencia de dos datos junta la variación de los dos. Si la lista no tiene orden, esta cuenta da, en promedio, lo mismo que la varianza de siempre.

**Qué se ha visto.** En una prueba publicada con listas que tenían tramos distintos, la fórmula simple dio una varianza más de cuatro veces la real. La de vecinas se desvió menos de 2 %. La encuesta anual de hogares de Estados Unidos usa una versión con 80 réplicas, y ordena la lista por ubicación.

## Un ejemplo resuelto
Son datos inventados. Seis casas, en el orden de la avenida, pagan 10, 12, 15, 17, 20 y 22 cientos de soles. La avenida tiene muchas más, y $f$ se toma como cero.
:::anota
$$\frac{\n{1}{2^2+3^2+2^2+3^2+2^2}}{\n{2}{2\cdot5}}=\frac{30}{10}=3$$
1 arriba | cada casa menos la anterior
2 abajo | cinco diferencias, por 2
:::
El error estándar del promedio es $\sqrt{3/6}=0.71$. Con la fórmula simple, la varianza es 21.2 y el error, 1.88: más del doble.

## Problemas
### Varianza entre vecinas
Cuatro puestos de una calle, en orden, venden 4, 6, 5 y 9. ¿Cuánto da la suma de diferencias al cuadrado entre $2(n-1)$?
:::respuesta 3.5
Correcto.
:::
:::si 7
Falta el 2: cada diferencia junta la variación de dos puestos.
:::
:::si 4.67
Esa es la varianza de siempre, que compara con el promedio.
:::
:::pista
Las diferencias son 2, $-1$ y 4.
:::
:::solución
$$\frac{4+1+16}{2\cdot3}=3.5$$
:::
### Error del promedio
Una muestra sistemática de 200 casas tiene varianza 18 entre vecinas. La lista es muy larga. ¿Cuál es el error estándar del promedio?
:::respuesta 0.3
Correcto.
:::
:::si 0.09
Esa es la varianza del promedio. Falta la raíz.
:::
:::si 4.24
Falta dividir entre 200.
:::
:::pista
$\sqrt{18/200}$.
:::
:::solución
$$\sqrt{\frac{18}{200}}=0.3$$
:::
### Base ordenada por fecha
El equipo sacó una muestra sistemática de una lista ordenada por barrio. Después ordenó la base por fecha de entrevista y calculó las diferencias. ¿Qué pasa?
:::opciones
- Compara casas que no eran vecinas, y el error sale más grande :: Correcto. Hay que guardar el orden del sorteo en una columna.
- Nada, son las mismas casas :: La cuenta depende de quién está al lado de quién.
- El error sale más chico :: Al mezclar, se juntan casas de barrios distintos y las diferencias crecen.
:::
:::pista
¿Qué casas quedan juntas ahora?
:::
:::solución
La primera. El orden que vale es el que tenía la lista al sortear.
:::

## Cuándo no vale
- **La lista se repite cada cierto tramo.** Si cada diez casas hay una esquina y tomas una de cada diez, todas serán esquinas. Ninguna fórmula lo detecta con una muestra.
- **No se guardó el orden.** Sin él se usa la fórmula simple y se avisa que puede exagerar el error.
- **Hay pocas unidades.** Con seis casas, el error estimado cambia mucho de una muestra a otra.
- **La muestra tiene pesos muy distintos.** Las diferencias se hacen con los datos ya ponderados.

## En R
```r
vecinos <- function(y) sum(diff(y)^2) / (2 * (length(y) - 1))
y <- c(10, 12, 15, 17, 20, 22)
c(vecinos(y), var(y))                                       # 3.0 21.2
round(sqrt(c(vecinos(y), var(y)) / 6), 2)                   # 0.71 1.88
# Todas las muestras de una lista con subida: 1 de cada 50, entre 1000
set.seed(2); l <- (1:1000) / 50 + rnorm(1000, 0, 2)
m <- sapply(1:50, function(i) l[seq(i, 1000, 50)])
round(c(real = mean((colMeans(m) - mean(l))^2), vecinos = .98 * mean(apply(m, 2, vecinos)) / 20,
        simple = .98 * mean(apply(m, 2, var)) / 20), 2)     # 0.20 0.22 1.90
```

## Para el informe
:::anota
"Las viviendas se eligieron {1:con un salto fijo sobre la lista ordenada por ubicación}. {2:El error se estimó con las diferencias entre viviendas seguidas}, {3:porque la fórmula simple lo exagera}."
1 arriba | el orden importa
2 abajo | el método
3 abajo | por qué ese
:::

## Dónde leerlo
- @lohr(5.5), sobre el muestreo sistemático.
- <a href="https://census.gov/content/dam/Census/library/working-papers/1983/adrm/rr84-02.pdf" target="_blank" rel="noreferrer">Estudio de Wolter para la Oficina del Censo de Estados Unidos</a>, abierto y en inglés. Ocho maneras de estimar este error y en qué listas sirve cada una.
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2014001/article/14029/01-eng.htm" target="_blank" rel="noreferrer">Artículo de Ash (2014)</a>, abierto y en inglés. La fórmula, su versión con réplicas y la comparación citada.
