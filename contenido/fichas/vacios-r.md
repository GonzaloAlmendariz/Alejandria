---
en: missing values in R, NA
simbolos: []
alias: [NA en R, datos vacíos en R, na.rm, is.na, celdas vacías, filas que desaparecen]
preguntas: ["¿Por qué el promedio me da NA?", "¿Por qué al filtrar pierdo más filas de las que quería?"]
respuesta: "Para R, un vacío es un valor que no se conoce. Toda cuenta con él da vacío, y toda comparación también. Por eso los filtros quitan esas filas sin avisar."
figura: vacios-r
confunde:
  - [codigos-especiales, "Un 99 es un número que quiere decir que no hay dato. Un NA ya es un vacío para el programa."]
  - [faltantes, "Ahí se decide qué hacer con lo que falta. Aquí, que R no lo quite por su cuenta."]
---
## La idea
R escribe `NA` donde no hay dato. Lo trata como **algo que no se sabe,** y de ahí sale todo lo demás:

| Se escribe | Da | Por qué |
|:--|:--|:--|
| `NA > 2` | `NA` | no se sabe si lo que falta es mayor que 2 |
| `NA == NA` | `NA` | dos cosas que no se saben pueden ser distintas |
| `mean(c(3, NA, 5))` | `NA` | falta un sumando |
| `is.na(NA)` | `TRUE` | esta sí es la pregunta correcta |

**El peligro está en los filtros.** `filter(zona != "urbana")` parece decir "quita a los urbanos". Lo que hace es dejar a quienes **se sabe** que no lo son. Quien tiene la zona vacía desaparece también, y no hay aviso.

La salida es decir qué se quiere con los vacíos:

```r
filter(zona != "urbana" | is.na(zona))
```

## Un ejemplo resuelto
Una base de 500 personas: 300 urbanas, 170 rurales y 30 sin zona.

| Se escribe | Filas |
|:--|--:|
| `filter(zona == "urbana")` | 300 |
| `filter(zona != "urbana")` | 170 |
| Suma | 470 |

:::anota
$$300+170=\n{1}{470}\n{2}{\ne}500$$
1 arriba | lo que sumaron los dos filtros
2 abajo | faltan los 30 vacíos
:::
**Sumar las partes** descubre el problema en segundos. Vale para cualquier división de una base.

## Problemas
### Promedio de los que respondieron
Cuatro ingresos: 1200, vacío, 1800 y 1500. ¿Qué da `mean(ingreso, na.rm = TRUE)`?
:::respuesta 1500 0 soles
Correcto. Se divide entre los tres que respondieron.
:::
:::si 1125
Dividiste entre 4. Eso es contar al que no respondió como si ganara cero.
:::
:::pista
¿Entre cuántos se divide?
:::
:::solución
$(1200+1800+1500)/3=1500$. La opción quita el vacío de arriba y también de abajo. En el informe se dice que son 3 de 4.
:::
### Filas perdidas
Una base tiene 800 filas. En la columna sexo hay 430 mujeres, 350 hombres y el resto está vacío. ¿Cuántas filas quedan con `filter(sexo != "mujer")`?
:::respuesta 350 0 filas
Correcto. Los 20 vacíos se fueron junto con las mujeres.
:::
:::si 370
Son las que no dicen "mujer". R solo deja las que sabe que son distintas.
:::
:::pista
¿Qué da la comparación cuando el sexo está vacío?
:::
:::solución
Los vacíos son $800-430-350=20$. En ellos la comparación da `NA`, y el filtro solo deja los verdaderos: quedan 350.
:::
### Un cero en lugar de un vacío
Para que las cuentas "no den error", alguien reemplaza todos los `NA` del ingreso por 0. ¿Qué pasa con el promedio?
:::opciones
- Baja, porque se inventaron personas sin ingreso :: Correcto. Un vacío es "no sé". Un cero es "nada", y es otra respuesta.
- No cambia, porque un cero no suma :: No suma arriba y sí cuenta abajo, en la cantidad de personas.
- Sube, porque hay más datos :: Hay más casos y todos con el valor más bajo.
:::
:::pista
El cero no cambia la suma. ¿Y la cantidad entre la que se divide?
:::
:::solución
Un cero solo se pone cuando se sabe que vale cero. Por ejemplo, el gasto en cigarros de quien dijo que no fuma.
:::

## Cuándo no vale
- **`na.rm = TRUE` no resuelve la no respuesta.** Solo la saca de la cuenta. Si quienes callan son distintos, el promedio queda sesgado: [[faltantes]].
- **Con corchetes pasa otra cosa.** `base[base$sexo != "mujer", ]` deja filas enteras de `NA` donde el sexo está vacío. `subset` y `filter` las quitan.
- **`"NA"` entre comillas** es un texto de dos letras. Aparece al leer mal un Excel, y `is.na` no lo encuentra.

## En R
```r
mean(c(1200, NA, 1800, 1500), na.rm = TRUE)               # 1500
sexo <- rep(c("mujer", "hombre", NA), c(430, 350, 20))
sum(sexo != "mujer", na.rm = TRUE)                        # 350
sum(sexo != "mujer" | is.na(sexo))                        # 370
table(sexo, useNA = "ifany")                              # muestra también los 20 vacíos
```

## Para el informe
"El ingreso promedio se calculó con 1140 personas. Las otras 60 no respondieron la pregunta."

## Dónde leerlo
<a href="https://argoshare.is.ed.ac.uk/healthyr_book/missing-values-nas-and-filters.html" target="_blank" rel="noreferrer">R for Health Data Science</a>, de Harrison y Pius, tiene una sección breve sobre vacíos y filtros, con la prueba de sumar las partes. En inglés y gratis.
