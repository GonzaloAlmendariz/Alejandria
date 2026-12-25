---
en: date formats, text encoding, leading zeros
simbolos: []
alias: [formato de fecha, fechas mal leídas, día y mes cambiados, ISO 8601, ceros a la izquierda, ubigeo sin cero, codificación de texto, UTF-8, tildes rotas, coma decimal, fecha como número]
preguntas: ["¿Por qué mis fechas salen como 45000?", "¿Por qué el ubigeo perdió el cero?"]
respuesta: "Al abrir un archivo, el programa adivina qué es cada columna. A veces cambia fechas o borra ceros, y no avisa. Se le dice el tipo de cada una."
formula: |
  $$\text{fecha}=\n{1}{\text{1899-12-30}}+\n{2}{\text{días}}$$
  1 arriba | el día cero de Excel
  2 abajo | el número que aparece en la celda
  lee | en Excel una fecha es el número de días desde el 30 de diciembre de 1899.
confunde:
  - [codigos-especiales, "Ahí el número está bien leído y significa otra cosa. Aquí el programa cambió el dato al abrir el archivo."]
---
## La idea
Casi todos estos daños ocurren al abrir el archivo, sin ningún aviso.

| Lo que pasó | Cómo se nota | Cómo se evita |
|:--|:--|:--|
| 03/04 se leyó como 4 de marzo | Hay entrevistas antes del inicio del campo | Escribir `2026-04-03` |
| Una fecha se volvió 45000 | Una columna de fechas con números | Sumarla al día cero de Excel |
| El ubigeo 010101 quedó en 10101 | Códigos de 5 cifras | Leer la columna como texto |
| Un DNI terminó en 000 | Muchos códigos largos acaban igual | Leer la columna como texto |
| 1,250 se leyó como 1.25 | Montos mil veces menores | Decir cuál es el separador decimal |
| "Áncash" se ve "Ãncash" | Tildes convertidas en símbolos | Leer con codificación UTF-8 |
| "Sí", "si" y "SI " | Tres categorías donde había una | Quitar espacios y unificar |

**La mejor fecha es año, mes y día,** en ese orden y con ceros: `2026-04-03`. No se puede leer de dos maneras, y al ordenarla como texto queda en orden de tiempo.

**Los códigos no son números,** aunque estén hechos de cifras. Nadie suma dos ubigeos. DNI, teléfono, ubigeo y código de hogar se leen siempre como texto.

## Un ejemplo resuelto
Un archivo escribe día y mes, y el programa espera mes y día. ¿Cuántas fechas de un año quedan mal sin que se note?

Si el día es 13 o más, no hay mes 13 y el programa da error. Si es 12 o menos, lo acepta:
:::anota
$$\n{1}{12\cdot12}-\n{2}{12}=\n{3}{132}$$
1 abajo | días 1 a 12 de cada mes
2 arriba | 1 de enero, 2 de febrero... no cambian
3 abajo | de 365: el 36 %
:::

Más de un tercio de las fechas cambia de mes en silencio. Las otras 221 fallan, y son la pista: una columna donde falta el 60 % de las fechas casi siempre es esto.

## Problemas
### Fechas de abril
Todas las entrevistas fueron en abril, una por cada día del mes, y se leyeron con el día y el mes cambiados. ¿Cuántas quedan en otra fecha que sí existe?
:::respuesta 11 0.1
Correcto. Se van del 4 de enero al 4 de diciembre.
:::
:::si 12
El 4 de abril no cambia: día y mes son iguales.
:::
:::pista
¿Qué días de abril pueden ser también un mes?
:::
:::solución
Los días 1 a 12 menos el 4. Los otros 18, del 13 al 30, dan error.
:::
### Ubigeo de cinco cifras
Al unir la base con el mapa, faltan todos los distritos de Amazonas, Áncash y otros siete departamentos. Los demás están bien. ¿Qué pasó?
:::opciones
- Sus códigos empiezan con cero y se leyeron como números :: Correcto. 010101 quedó en 10101 y no coincide con el del mapa.
- No hubo entrevistas ahí :: Sería raro que falten justo los nueve primeros en orden de código.
- El mapa está desactualizado :: Faltarían distritos nuevos sueltos, no departamentos enteros.
:::
:::pista
¿Con qué cifra empiezan los códigos de los nueve primeros departamentos?
:::
:::solución
Se vuelve a leer el archivo con la columna como texto. Si ya no se tiene, se completa con un cero hasta seis cifras.
:::
### Separador decimal
Un archivo trae gastos como 1,250 y 980 y 3,400. El promedio sale 328. ¿Qué pasó?
:::opciones
- La coma de los miles se leyó como decimal :: Correcto. $(1.25+980+3.4)/3=328.2$. El correcto es 1876.7.
- Hay un valor atípico :: Los tres son gastos normales.
- Faltan datos :: Están los tres. Dos cambiaron de tamaño.
:::
:::pista
¿Cuánto vale 1,250 si la coma es decimal?
:::
:::solución
Se avisa al leer: coma para miles y punto para decimales. La mezcla de tamaños en una misma columna es la señal.
:::

## Cuándo no vale
- **El día cero de Excel** tiene esa fecha rara porque el programa cuenta un 29 de febrero de 1900 que no existió. Antes de marzo de 1900 la regla falla por un día. En archivos viejos de Mac se cuenta desde 1904.
- **Una fecha sin zona horaria** puede caer en otro día. Las plataformas guardan a menudo la hora de Londres: las 9 de la noche en Lima ya son del día siguiente.
- **Unificar textos a mano** se olvida. Se escribe en el código, para que valga también con la próxima entrega.
- **Al entregar pasa lo mismo.** Cómo escribir un Excel sin perder ceros ni tildes está en [[llevar-excel]].

## En R
```r
as.Date(45000, origin = "1899-12-30")                                    # 2023-03-15
f <- as.Date("2025-01-01") + 0:364; d <- as.integer(format(f, "%d")); m <- as.integer(format(f, "%m"))
c(cambian = sum(d <= 12 & d != m), iguales = sum(d == m), error = sum(d > 12))    # 132, 12, 221
sprintf("%06d", 10101); trimws("SI "); mean(c(1.25, 980, 3.4))            # "010101", "SI", 328.2
```
Con `readr`: `read_csv("base.csv", col_types = cols(ubigeo = "c", fecha = col_date("%d/%m/%Y")))`.

## Para el informe
Casi nunca va. En el anexo de la base se dice: "Fechas en formato año-mes-día, hora de Lima. Los códigos de ubicación tienen seis cifras y se leen como texto."

## Dónde leerlo
<a href="https://kbroman.org/Paper_DataOrg/manuscript.html" target="_blank" rel="noreferrer">Data organization in spreadsheets</a>, de Broman y Woo, en inglés: cuenta cómo Excel convirtió nombres de genes en fechas en cerca de uno de cada cinco archivos publicados.
