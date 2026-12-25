---
en: reading R code
simbolos: []
alias: [leer código de R, tubería de R, símbolo de asignación, funciones de R, sintaxis de R, pipe]
preguntas: ["¿Cómo leo un código de R que no escribí?", "¿Qué significan la flecha y la barra con el signo mayor?"]
respuesta: "Se lee de adentro hacia afuera o, si hay tuberías, de arriba hacia abajo. Cada línea toma algo, le hace una cosa y entrega el resultado a la siguiente."
confunde:
  - [leer-formula, "Una fórmula dice qué se calcula. El código dice, además, con qué columnas y en qué orden se hace."]
---
## La idea
Las fichas de esta app terminan con un código corto de R. Con ocho signos se leen casi todos:

| Signo | Se lee | Ejemplo |
|:--|:--|:--|
| `<-` | guarda con este nombre | `n <- 400` |
| `c( )` | junta varios valores | `c(3, 8, 10)` |
| `f(x)` | aplica la función a lo de adentro | `mean(gasto)` |
| `=` dentro del paréntesis | elige una opción | `round(p, digits = 1)` |
| `==` | pregunta si son iguales | `zona == "rural"` |
| `$` | la columna de una tabla | `base$gasto` |
| `~` | según, o en función de | `gasto ~ zona` |
| `\|>` | y con eso | `base \|> head()` |

Lo que sigue a `#` es un comentario: R no lo corre.

**La tubería `|>` pone los pasos en orden de lectura.** Estas dos líneas hacen lo mismo:

```r
round(mean(sqrt(c(4, 9, 16))), 1)              # de adentro hacia afuera
c(4, 9, 16) |> sqrt() |> mean() |> round(1)    # de izquierda a derecha
```

En código más viejo la tubería se escribe `%>%`. Para leer, es igual.

## Un ejemplo resuelto
```r
base |>
  filter(edad >= 18) |>
  group_by(zona) |>
  summarise(n = n(), gasto = mean(gasto))
```
Se lee: toma la base, **y con eso** quédate con quienes tienen 18 o más, **y con eso** sepáralos por zona, **y con eso** cuenta cuántos hay y promedia su gasto.

Sale una tabla con una fila por zona. La base no cambió: nadie guardó nada con `<-`.

## Problemas
### Un cálculo anidado
¿Qué número da `round(mean(c(2, 4, 9)) * 10)`?
:::respuesta 50 0
Correcto. El promedio es 5 y se multiplica por 10.
:::
:::si 150
Sumaste los tres números y te faltó dividir entre 3.
:::
:::pista
Empieza por lo que está más adentro.
:::
:::solución
`c(2, 4, 9)` junta los tres. Su promedio es $15/3=5$. Por 10, 50. No queda nada que redondear.
:::
### El filtro que no se guardó
Alguien corre `base |> filter(edad >= 18)` y después `nrow(base)`. La base tenía 900 filas, 60 de menores de edad. ¿Qué número sale?
:::respuesta 900 0 filas
Correcto. El filtro mostró un resultado en pantalla y nadie lo guardó.
:::
:::si 840
Saldría así si la primera línea empezara con `base <-`.
:::
:::pista
¿Hay una flecha en la primera línea?
:::
:::solución
Sin `<-`, el resultado se muestra y se pierde. La base sigue con 900 filas. Conviene guardarlo con otro nombre: `adultos <- base |> filter(edad >= 18)`.
:::
### Un signo o dos
¿Qué hace `filter(zona = "rural")`?
:::opciones
- Da error: con un solo signo no se pregunta nada :: Correcto. Para comparar van dos: `zona == "rural"`. El mensaje de R suele sugerirlo.
- Deja solo la zona rural :: Eso hace `zona == "rural"`, con dos signos.
- Cambia todas las zonas a rural :: Eso haría `mutate(zona = "rural")`.
:::
:::pista
¿Se está comparando o se está dando un valor?
:::
:::solución
Un signo da un valor. Dos signos comparan y responden verdadero o falso, que es lo que `filter` necesita.
:::

## Cuándo no vale
- **Las fichas usan dos estilos.** Muchas trabajan con R básico y otras con el paquete `dplyr`. `base[base$edad >= 18, ]` y `filter(base, edad >= 18)` buscan lo mismo, aunque no tratan igual los datos vacíos: [[vacios-r]].
- **Leer no es comprobar.** Un código puede leerse bien y usar la columna equivocada. Se revisa con un caso que se pueda contar a mano.

## En R
```r
round(mean(c(2, 4, 9)) * 10)                   # 50
c(4, 9, 16) |> sqrt() |> mean() |> round(1)    # 3
base <- data.frame(edad = c(15, 40, 62), zona = c("rural", "rural", "urbana"))
base |> subset(edad >= 18) |> nrow()           # 2
nrow(base)                                     # 3
```

## Para el informe
En un anexo con código, una línea de comentario por paso basta: qué hace y por qué. "Se dejan fuera los menores de 18 porque la pregunta era solo para adultos."

## Dónde leerlo
<a href="https://www.reed.edu/data-at-reed/r/r-tutorials/troubleshooting-r.html" target="_blank" rel="noreferrer">La guía de Reed College</a> muestra cómo leer la ayuda de una función y cómo ir paso a paso cuando algo no sale. En inglés.
