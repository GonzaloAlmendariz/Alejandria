---
orden: 9
titulo: Comparación de dos mediciones
preguntas: ["¿Cambió el resultado desde la última encuesta?", "¿Cómo comparo la línea de base con la final?", "¿El cambio entre dos años es significativo?"]
---
El margen del cambio depende de si las dos veces se entrevistó a las mismas personas.

## Personas entrevistadas
Con las mismas personas, quien respondió que sí la primera vez suele repetirlo. Esa parte común se cancela al restar y el margen del cambio es menor. La explicación está en [[covarianza|covarianza]].
:::campos quienes
:::

## Resultados
Con 1000 entrevistas en cada medición, un cambio de 48 % a 44 % tiene un margen de ±4.4 puntos si las muestras son separadas. Con las mismas 1000 personas y una correlación de 0.6 es de ±2.8, y la conclusión cambia.
:::campos a b n m k f
:::

## Correlación entre las dos respuestas
Se calcula con la base, entre la respuesta de la primera medición y la de la segunda, con un 1 para el sí y un 0 para el no. Si no se conoce, el campo queda vacío.
:::campos r
:::

## Límites
- Si solo una parte de las personas se repite, este cálculo no corresponde. Hace falta la base con las dos mediciones.
- La pregunta, el modo de entrevista y la población deben ser los mismos. Un cambio en cualquiera de ellos puede parecer un cambio en el resultado.
- Un cambio entre dos fechas no muestra su causa. Para eso está la guía de evaluación de un programa.

## En R
La respuesta es 1 para el sí y 0 para el no. En la primera parte, las dos bases están unidas y la columna `ola` dice de cuál viene cada fila.
```r
library(survey)
# Con otras personas. Cada ola lleva sus propias manzanas y estratos.
base$manzana <- paste(base$ola, base$manzana)
base$estrato <- paste(base$ola, base$estrato)
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso,
               nest = TRUE, data = base)
p <- svyttest(apoya ~ ola, d)
100 * c(p$estimate, confint(p))          # cambio e intervalo, en puntos

# Con las mismas personas. Una fila por persona y una columna por ola.
panel$cambio <- panel$apoya_2 - panel$apoya_1
cor(panel$apoya_1, panel$apoya_2, use = "complete.obs")   # la correlación de la guía
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso,
               nest = TRUE, data = panel)
e <- svymean(~cambio, d, na.rm = TRUE)
100 * c(coef(e), confint(e, df = degf(d)))
```
