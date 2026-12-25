---
en: data dictionary, codebook
simbolos: []
alias: [diccionario de variables, ficha técnica de una base, etiquetas de variables, nombres de variables, etiquetas de valores, data dictionary, documentar una base]
preguntas: ["¿Qué significa la columna p14_3?", "¿Qué le entrego al cliente junto con la base?"]
respuesta: "Es una tabla con una fila por variable: nombre, pregunta exacta, códigos, a quién se le preguntó y cómo se calculó. Así cualquiera puede usar la base."
confunde:
  - [codificacion-temas, "Ahí se definen los temas que se buscan en entrevistas abiertas. Aquí se describen las columnas de una base."]
---
## La idea
Una base sin diccionario dura lo que dura la memoria de quien la hizo. Al año nadie recuerda si `p14_3 = 2` era "No" o "A veces".

**El diccionario es otra tabla,** con una fila por variable:

| Columna | Qué se escribe |
|:--|:--|
| Nombre | Igual que en la base |
| Etiqueta | En pocas palabras, para un gráfico |
| Pregunta | El texto exacto que se leyó |
| Tipo y unidad | Número en soles al mes, categoría, fecha |
| Códigos | 1 = Sí, 2 = No, 99 = No sabe |
| Rango | De 0 a 110 |
| A quién | "Solo a quienes trabajan" |
| Origen | Del cuestionario, o la fórmula si se calculó |

**La columna que más se olvida es "a quién".** Sin ella no se conoce la base de cada porcentaje.

**Los nombres de las variables** se escriben sin espacios, sin tildes y sin ñ, en minúsculas y siempre con el mismo estilo: `gasto_salud`, `gasto_educacion`. Una variable de sí o no lleva el nombre del sí: `mujer` se entiende sola y `sexo` obliga a buscar el código.

**La misma variable se llama igual en todas las rondas.** Si la pregunta cambió, cambia el nombre: así nadie compara dos cosas distintas.

## Un ejemplo resuelto
Un cliente recibe una base con la columna `ing`, y tres personas la entienden de tres maneras. Con el diccionario queda claro:

| Nombre | Etiqueta | Pregunta | Unidad | A quién | Códigos |
|:--|:--|:--|:--|:--|:--|
| `ing_hogar_mes` | Ingreso del hogar | "El mes pasado, ¿cuánto dinero recibieron entre todos los que viven aquí?" | Soles al mes, sin descontar inflación | Todos los hogares | −1 = No sabe, −2 = No responde |

Una sola fila respondió cuatro dudas: es del hogar y no de la persona, es mensual, son soles corrientes y los negativos no son deudas.

## Problemas
### Variable sin documentar
Una base trae `satisf`, con valores de 1 a 5. ¿Qué falta saber para usarla?
:::opciones
- Qué extremo es el bueno, el texto de la pregunta y a quién se le hizo :: Correcto. Sin lo primero, el resultado puede quedar al revés.
- Nada: 5 es muy satisfecho :: Es lo más común, y en algunas encuestas 1 es muy satisfecho.
- Solo cuántas personas contestaron :: Eso se cuenta en la base. El sentido de la escala no está ahí.
:::
:::pista
¿Un 1 es bueno o malo?
:::
:::solución
Si no hay diccionario, se cruza con otra pregunta de la que se conozca el sentido. Es una pista, no una prueba.
:::
### Nombre de una variable de sí o no
Una columna vale 1 si la persona tiene seguro y 0 si no. ¿Qué nombre es mejor?
:::opciones
- `tiene_seguro` :: Correcto. El 1 se entiende sin mirar nada, y su promedio es el porcentaje con seguro.
- `seguro` :: Puede ser si tiene, cuál tiene o cuánto paga.
- `p23` :: Obliga a buscar el cuestionario cada vez. El número de pregunta va en el diccionario.
:::
:::pista
¿Con cuál se sabe qué significa 1?
:::
:::solución
Hay equipos que ponen los dos, `p23_tiene_seguro`. Es más largo y no se pierde la pregunta.
:::
### Pregunta que cambió
En 2025 se preguntó "¿Fue al médico el último mes?" y en 2026, "¿Fue al médico en los últimos tres meses?". ¿Cómo se guardan?
:::opciones
- Con nombres distintos: `medico_1m` y `medico_3m` :: Correcto. Con tres meses sale más gente aunque nada haya cambiado.
- Con el mismo nombre, para poder comparar :: Justamente no se pueden comparar.
- Se divide la segunda entre tres :: Quien va cada mes contaría una sola vez en los tres meses. No es una división.
:::
:::pista
Si nada cambió entre los dos años, ¿las dos darían lo mismo?
:::
:::solución
El nombre distinto evita que alguien las ponga en un mismo gráfico por error.
:::

## Cuándo no vale
- **Si se escribe al final,** sale incompleto. Se empieza con el cuestionario: casi todo ya está ahí.
- **Si se actualiza a mano,** se queda viejo. Se puede sacar una parte de la misma base con unas líneas de código.
- **No reemplaza a la ficha técnica,** que dice cómo se eligió a la gente, cuándo y con qué pesos: [[evaluar-base|evaluación de una base ajena]].

## En R
```r
d <- data.frame(edad = c(34, 51, NA), tiene_seguro = c(1, 0, 1))
data.frame(variable = names(d), tipo = sapply(d, class), minimo = sapply(d, min, na.rm = TRUE),
           maximo = sapply(d, max, na.rm = TRUE), faltan = colSums(is.na(d)), row.names = NULL)
```
Con las etiquetas que traen los archivos de SPSS o Stata, `labelled::generate_dictionary(d)` arma casi todo.

## Para el informe
"La base se entrega con su diccionario: 86 variables con el texto de cada pregunta, sus códigos y a quién se le hizo. Las 12 variables calculadas llevan su fórmula."

## Dónde leerlo
<a href="https://kbroman.org/Paper_DataOrg/manuscript.html" target="_blank" rel="noreferrer">Data organization in spreadsheets</a>, de Broman y Woo, en inglés: qué poner en el diccionario y cómo nombrar variables. Para entregar una base a un archivo público, <a href="https://worldbank.github.io/microdata-archivist-guide/preparing-data" target="_blank" rel="noreferrer">la guía del Banco Mundial</a>.
