---
orden: 4
titulo: Ponderación de una muestra desbalanceada
preguntas: ["Mi muestra salió con demasiadas mujeres", "¿Cómo pondero para que cuadre con el censo?", "Me contestaron pocos jóvenes"]
---
Una muestra distinta del censo todavía puede usarse. Importa por qué es distinta y si esa diferencia se relaciona con lo que se pregunta.

## Peso de diseño
Si se eligió a más gente de una zona a propósito, lo corrige el [[peso|peso de diseño]], que se aplica primero. Las diferencias que quedan después se deben a la falta de respuesta o al azar.

## Perfil de quienes no respondieron
Compara a quienes contestaron con la lista de elegidos: zona, tipo de vivienda, día y hora de visita. Si faltan jóvenes y los jóvenes opinan distinto, hay sesgo. Si opinan igual, solo se pierden casos. La explicación está en [[no-responde|sesgo por falta de respuesta]].

## Calibración a totales conocidos
La [[calibracion|calibración]] cambia los pesos lo menos posible hasta que coincidan con el censo. Conviene usar variables relacionadas con la respuesta y con el tema de la encuesta. El cálculo siguiente usa dos variables.
:::calculadora calibracion
:::

## Pesos extremos
Si una persona pesa diez veces más que otra, pocas entrevistas deciden el resultado. Se pueden juntar categorías o [[recorte|recortar los pesos]]. Anota cuántos casos cambiaron.
:::calculadora desiguales
:::

## Texto para el informe
:::copia
Los datos se ponderaron por la probabilidad de selección y se calibraron a los totales de sexo, edad y región del censo. El ajuste supone que la diferencia entre quienes respondieron y quienes no se explica por esas variables, cada una por separado.
:::

Si se ponderó por cada combinación de sexo, edad y región, y no por totales separados, el supuesto es otro: dentro de cada combinación, quienes no respondieron opinan de forma parecida a quienes sí.

## En R
Los totales y los nombres de las categorías son de una base inventada. Cada total sale del censo o de la fuente que se declare en el informe.
```r
library(survey)
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso,
               nest = TRUE, data = base)

# 1. Totales de la población. Los tres deben sumar lo mismo.
totales <- list(
  data.frame(sexo = c("mujer", "hombre"), Freq = c(61200, 58800)),
  data.frame(edad = c("18 a 34", "35 a más"), Freq = c(50400, 69600)),
  data.frame(region = c("Costa", "Sierra", "Selva"), Freq = c(60000, 40000, 20000)))
stopifnot(diff(range(sapply(totales, \(t) sum(t$Freq)))) < 1)

# 2. Ajuste a los totales y revisión de los pesos.
r <- rake(d, list(~sexo, ~edad, ~region), totales)
summary(weights(r) / weights(d))      # cuánto cambió cada peso
r <- trimWeights(r, upper = 5 * median(weights(r)), strict = TRUE)

# 3. Resultado, en porcentaje, con su intervalo y su efecto de diseño.
# El intervalo es aproximado: no usa la ganancia del ajuste tras el recorte.
e <- svymean(~apoya, r, na.rm = TRUE, deff = "replace")
100 * c(coef(e), confint(e, df = degf(r)))
deff(e)
```
