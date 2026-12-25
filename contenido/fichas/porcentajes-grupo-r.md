---
en: grouped summaries in R
simbolos: []
alias: [group_by, porcentajes por grupo en R, resumen por grupos, tabla cruzada en R, prop.table, summarise]
preguntas: ["¿Cómo saco porcentajes dentro de cada grupo en R?", "¿Por qué mis porcentajes no suman 100 en cada fila?"]
respuesta: "Se cuenta por grupo y respuesta, y se divide entre el total del grupo. Lo que decide el resultado es cuál total se pone abajo."
figura: porcentajes-grupo-r
confunde:
  - [tabla-cruzada, "Ahí está cómo se lee una tabla cruzada. Aquí, cómo se pide en R sin cambiar el total sin querer."]
---
## La idea
Un porcentaje por grupo son dos pasos: contar y dividir. En R:

```r
base |>
  count(zona, internet) |>          # cuántos hay de cada combinación
  group_by(zona) |>                 # desde aquí, zona por zona
  mutate(p = 100 * n / sum(n))      # sum(n) es el total de la zona
```

**`group_by` decide el total.** Si se agrupa por zona, `sum(n)` suma la zona. Si se agrupa por internet, suma a quienes tienen o no internet. Si no se agrupa, suma a todos. El código cambia una palabra y las tres respuestas son distintas.

**`mutate` y `summarise`** no hacen lo mismo. El primero agrega una columna y deja todas las filas. El segundo deja una fila por grupo.

## Un ejemplo resuelto
De 200 personas, 120 son urbanas y 80 rurales. Tienen internet 90 urbanas y 20 rurales.

| Se agrupa por | El 90 se divide entre | Da | Se lee |
|:--|:--|--:|:--|
| zona | 120 | 75 % | de los urbanos, tienen internet |
| internet | 110 | 82 % | de quienes tienen internet, son urbanos |
| nada | 200 | 45 % | de todos, son urbanos con internet |

Las tres son correctas. La que suele pedir el cliente es la primera: comparar zonas. En la rural da $20/80$, 25 %.

## Problemas
### Porcentaje dentro del grupo
De 200 personas, 80 son rurales y 120 urbanas. No tienen internet 60 rurales y 30 urbanas. De quienes **no tienen** internet, ¿qué porcentaje es rural?
:::respuesta 66.7 0.5 %
Correcto. El total son los 90 sin internet.
:::
:::si 75
Dividiste entre los 80 rurales. Eso dice cuántos rurales no tienen internet.
:::
:::si 30
Dividiste entre las 200 personas.
:::
:::pista
La frase empieza con "de quienes no tienen internet". Ese es el total.
:::
:::solución
$60/(60+30)=0.667$. En R se agrupa por `internet`.
:::
### Cuántas filas quedan
Una base de 1200 personas en 8 regiones pasa por `group_by(region) |> summarise(n = n())`. ¿Cuántas filas tiene la tabla que sale?
:::respuesta 8 0 filas
Correcto. Una por región.
:::
:::si 1200
Eso pasaría con `mutate`, que conserva una fila por persona.
:::
:::pista
`summarise` deja una fila por grupo.
:::
:::solución
Hay 8 regiones, así que salen 8 filas. Si salieran 9, una de ellas sería la de región vacía.
:::
### El agrupado que se quedó
Después de `group_by(zona) |> mutate(p = 100 * n / sum(n))` se calcula, en la misma tabla, el porcentaje sobre todos. Sale igual que antes. ¿Por qué?
:::opciones
- La tabla sigue agrupada por zona :: Correcto. Se quita con `ungroup()` antes de la segunda cuenta.
- R guardó el resultado anterior :: Vuelve a calcular cada vez. Lo que se conserva es la agrupación.
- Los dos porcentajes son iguales por casualidad :: Lo serían solo con una zona.
:::
:::pista
¿Qué suma `sum(n)` en la segunda cuenta?
:::
:::solución
La agrupación queda pegada a la tabla hasta que se quita. `ungroup()` al final de cada bloque evita la sorpresa.
:::

## Cuándo no vale
- **Con una muestra que lleva pesos** estos porcentajes son de los entrevistados y no de la población. Se usa el diseño: [[tablas-diseno]].
- **Con grupos de pocas personas** el porcentaje baila mucho. Se muestra el `n` al lado: [[publicable]].

## En R
```r
library(dplyr, warn.conflicts = FALSE)
base <- data.frame(zona = rep(c("urbana", "rural"), c(120, 80)), internet = rep(c("si", "no", "si", "no"), c(90, 30, 20, 60)))
base |> count(zona, internet) |> group_by(zona) |> mutate(p = 100 * n / sum(n)) |> ungroup()    # 75, 25, 25 y 75
prop.table(table(base$zona, base$internet), 1)    # lo mismo con R básico: el 1 es por filas
prop.table(table(base$zona, base$internet), 2)    # por columnas: 0.67 de quienes no tienen es rural
```

## Para el informe
"El 75 % de los hogares urbanos tiene internet y el 25 % de los rurales. Base: 120 y 80 hogares."

## Dónde leerlo
<a href="https://dplyr.tidyverse.org/articles/colwise.html" target="_blank" rel="noreferrer">La guía de dplyr sobre varias columnas</a> continúa desde aquí: cómo pedir el mismo resumen para muchas preguntas a la vez. En inglés.
