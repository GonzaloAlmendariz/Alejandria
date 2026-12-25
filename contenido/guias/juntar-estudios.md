---
orden: 22
titulo: Síntesis de varios estudios
preguntas: ["¿Cómo junto los resultados de varios estudios?", "Hay cinco evaluaciones y no coinciden, ¿qué digo?", "¿Cómo hago un metaanálisis sencillo?"]
---
Con el efecto y el error estándar de cada estudio se obtiene un promedio que da más peso a los más precisos. La explicación está en [[metaanalisis|metaanálisis]].

## Estudios que se pueden juntar
Deben responder la misma pregunta, sobre un programa parecido, con el mismo resultado y en la misma unidad. Se anota cómo se buscaron y por qué se dejó fuera a alguno. Los que no hallaron efecto también entran.
:::campos u
:::

## Efecto y error de cada uno
Si el informe solo da el intervalo de 95 %, el error estándar es su ancho dividido entre 3.92. Los datos del ejemplo son inventados. El margen de cada fila es el de ese estudio solo.
:::campos t
:::

## Lectura del promedio
El intervalo es del promedio de los estudios. No dice qué pasará en un lugar nuevo, que puede quedar lejos si la variación entre estudios es grande: [[heterogeneidad|diferencias entre estudios]]. Con ella en cero, los pesos dependen solo del error de cada uno.

## Estudios que faltan
Un estudio sin resultados llamativos tiene menos posibilidades de publicarse. Si los estudios chicos muestran los efectos más grandes, el promedio puede estar inflado: [[sesgo-publicacion|sesgo de publicación]].

## En R
Son los datos del ejemplo. Las dos últimas líneas hacen lo mismo con un paquete, que usa por omisión otra manera de estimar la variación.
```r
y <- c(12, 5, 3, 9); e <- c(4, 2, 1, 3)
w <- 1 / e^2; m <- sum(w * y) / sum(w); Q <- sum(w * (y - m)^2)
tau2 <- max(0, (Q - (length(y) - 1)) / (sum(w) - sum(w^2) / sum(w)))
v <- 1 / (e^2 + tau2); prom <- sum(v * y) / sum(v); ee <- 1 / sqrt(sum(v))
round(c(promedio = prom, desde = prom - 1.96 * ee, hasta = prom + 1.96 * ee, entre = sqrt(tau2)), 1)
# library(metafor)
# rma(yi = y, sei = e, method = "DL")
```
