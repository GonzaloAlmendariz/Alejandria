---
orden: 10
titulo: Revisión de la base
preguntas: ["¿Qué reviso en una base antes de analizarla?", "¿Cómo limpio una base de encuesta?", "¿Qué hago con las encuestas duplicadas?"]
---
La base original se guarda sin cambios. Cada exclusión se anota con su motivo y su cantidad.

## Casos recibidos y excluidos
Se cuentan las filas y se buscan códigos repetidos, personas fuera de la [[poblacion|población]] del estudio y entrevistas sin terminar. Un caso con dos problemas se cuenta una sola vez.
:::campos recibidas repetidas fuera incompletas
:::

## Comparación con el plan
Si faltan entrevistas, se revisa en qué zonas. Una meta cumplida en el total puede ocultar una región con muy pocos casos: [[publicable|criterios para publicar un dato]].
:::campos plan
:::

## Pesos y diseño
Sin el [[peso|peso]], el estrato y el conglomerado no se puede calcular el error después. Ningún peso puede faltar ni ser cero, y su suma debe parecerse a la población. Cada conglomerado tiene un número propio.

## Valores y respuestas vacías
- Edades, fechas y montos fuera de rango.
- Categorías escritas de dos formas, como "Mujer" y "mujer".
- Códigos como 88 o 99 que significan "No sabe" o "No responde" y entran al promedio como números.
- Saltos del cuestionario. Una respuesta vacía porque la pregunta no correspondía es distinta de una sin responder.

## Señales del trabajo de campo
Conviene revisar por encuestador la duración, la hora y las baterías con la misma respuesta en todas las preguntas. Son motivos para verificar una entrevista y no pruebas de que esté mal.

## En R
Las columnas son de una base inventada. El código solo cuenta y muestra. No borra nada.
```r
# Entrevistas recibidas y códigos repetidos
nrow(base)
sum(duplicated(base$id))

# Personas fuera de la población
subset(base, edad < 18 | edad > 110, c(id, edad))

# Vacíos por columna y categorías escritas de dos formas
colSums(is.na(base))
table(base$sexo, useNA = "ifany")

# Fechas del trabajo de campo y casos por región
range(base$fecha)
table(base$region, useNA = "ifany")

# Pesos que faltan. La suma debe parecerse a la población.
subset(base, is.na(peso) | peso <= 0, id)
sum(base$peso, na.rm = TRUE)

# Misma respuesta en toda la batería y duración, por encuestador
bateria <- c("p1", "p2", "p3")
base$iguales <- apply(base[bateria], 1,
                      function(x) length(unique(x)) == 1)
aggregate(cbind(iguales, minutos) ~ encuestador, base, mean)
```
