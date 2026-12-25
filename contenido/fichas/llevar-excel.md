---
en: exporting tables from R to Excel
simbolos: []
alias: [exportar de R a Excel, write_xlsx, write_excel_csv, tildes en Excel, ceros a la izquierda, ubigeo sin cero, csv con punto y coma]
preguntas: ["¿Por qué las tildes salen raras en Excel?", "¿Por qué se perdió el cero del ubigeo?"]
respuesta: "Es mejor escribir un archivo .xlsx que uno .csv. Guarda el tipo de cada columna, y así no se dañan las tildes, los ceros de adelante ni los decimales."
confunde:
  - [fechas-textos, "Ahí está lo que se daña al leer un archivo. Aquí, lo que se daña al entregarlo."]
---
## La idea
Un `.csv` es texto con comas. No dice qué es número y qué es código. Excel lo adivina al abrirlo, y adivina mal en tres casos:

| Se escribe | Excel muestra | Por qué |
|:--|:--|:--|
| `080101` | 80101 | cree que es un número |
| `Junín` | JunÃ­n | lee las letras con otra tabla |
| `43.5` | 43.5 como texto, o una fecha | su equipo espera la coma decimal |

**Con `.xlsx` no hay que adivinar.** Cada columna viaja con su tipo:

```r
library(writexl)
write_xlsx(list(Resultados = tabla, Diccionario = dic), "tablas.xlsx")
```

Cada nombre de la lista es una hoja del libro.

**Si el pedido es un `.csv`,** `write_excel_csv` del paquete `readr` pone al comienzo una marca que le dice a Excel cómo leer las tildes. Para equipos con coma decimal existe `write_excel_csv2`, que separa con punto y coma.

## Un ejemplo resuelto
Una tabla con todos los distritos del Perú sale en `.csv` y vuelve del cliente corregida. Al unirla por ubigeo, faltan los de Amazonas, Áncash, Apurímac, Arequipa, Ayacucho, Cajamarca, Callao, Cusco y Huancavelica. Son los códigos del 01 al 09.

Alguien la abrió en Excel y la guardó. Los códigos de seis dígitos que empezaban con cero quedaron de cinco.

**El arreglo,** si ya pasó, es devolver el cero: `sprintf("%06d", ubigeo)`. Lo mejor es entregarla en `.xlsx`, con el ubigeo como texto.

## Problemas
### Códigos sin su cero
Una base tiene 1000 códigos de seis dígitos y 380 empiezan con cero. Después de pasar por Excel, ¿cuántos siguen con seis dígitos?
:::respuesta 620 0 códigos
Correcto. Los otros 380 quedaron más cortos y no encontrarán su par.
:::
:::si 380
Son los que perdieron el cero.
:::
:::pista
¿Cuáles no cambian al volverse número?
:::
:::solución
$1000-380=620$. Se comprueba con `table(nchar(ubigeo))`: todos deberían tener 6.
:::
### Hojas de un libro
Se escribe `write_xlsx(list(Lima = a, Cusco = b, Notas = c), "x.xlsx")`. ¿Cuántas hojas tiene el archivo?
:::respuesta 3 0 hojas
Correcto. Una por cada elemento de la lista, con ese nombre.
:::
:::si 1
Así sería con una sola tabla, sin lista.
:::
:::pista
Cada nombre de la lista es una hoja.
:::
:::solución
Tres hojas: Lima, Cusco y Notas. Excel no acepta nombres de hoja con más de 31 letras.
:::
### Formato o valor
El cliente quiere ver "43 %" y también poder calcular con el número. ¿Qué se pone en la celda?
:::opciones
- El número 43.27, y se le da formato en Excel o con `openxlsx` :: Correcto. La celda muestra 43 % y conserva el valor.
- El texto "43 %" :: Se ve bien y no se puede sumar ni graficar.
- El número redondeado a 43 :: Se puede calcular, con un error que nadie ve.
:::
:::pista
¿Qué se puede hacer después con un texto?
:::
:::solución
`openxlsx` permite dar formato, ancho de columna y negrita desde el código. `writexl` es más simple y deja los números sin formato.
:::

## Cuándo no vale
- **Para pasar datos de un código de R a otro** se usa `saveRDS`. Guarda los factores con su orden, que en Excel se pierden.
- **Una base con datos personales** no se manda por correo en un Excel, aunque el formato esté bien: [[anonimizar]].
- **Las tablas del informe** pueden ir directo al documento, sin pasar por Excel: [[informe-r]].

## En R
```r
library(writexl); library(readxl)
d <- data.frame(ubigeo = c("080101", "150101"), p = c(43.5, 71.2))
f <- tempfile(fileext = ".xlsx")
write_xlsx(list(Resultados = d, Notas = data.frame(nota = "Datos inventados")), f)
excel_sheets(f)                         # Resultados y Notas
read_xlsx(f)$ubigeo                     # 080101 y 150101: conservó el cero
sprintf("%06d", 80101L)                 # 080101
```

## Para el informe
"Se entrega un libro con tres hojas: resultados, diccionario y notas. Los códigos de ubicación están guardados como texto."

## Dónde leerlo
<a href="https://readr.tidyverse.org/reference/write_delim.html" target="_blank" rel="noreferrer">La página de readr sobre escritura de archivos</a> explica la marca de las tildes y los dos separadores. En inglés.
