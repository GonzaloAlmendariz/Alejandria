---
en: R error messages, debugging
simbolos: []
alias: [mensajes de error de R, object not found, could not find function, objeto no encontrado, depurar código, el código no corre]
preguntas: ["¿Qué quiere decir este error de R?", "¿Qué hago cuando el código se detiene?"]
respuesta: "El mensaje dice qué función se detuvo y por qué. Muchas veces el problema está una línea antes. Se busca corriendo el código de a un paso."
confunde:
  - [analisis-reproducible, "Un código que corre sin errores puede dar una cifra equivocada. Eso no lo avisa ningún mensaje."]
---
## La idea
Casi todos los días salen los mismos ocho mensajes:

| R dice | Suele ser |
|:--|:--|
| `object 'edda' not found` (objeto no encontrado) | nombre mal escrito, o la línea que lo crea no se corrió |
| `could not find function` (no se pudo encontrar la función) | falta `library()`, o una mayúscula |
| `non-numeric argument to binary operator` | se quiso sumar un texto |
| `NAs introduced by coercion` | al pasar a número, algún texto no lo era |
| `argument is not numeric or logical: returning NA` | se pidió el promedio de un texto o de una tabla entera |
| `replacement has 2 rows, data has 3` | la columna nueva no tiene el largo de la base |
| `object of type 'closure' is not subsettable` | se usó una función como si fuera una base: `mean$edad` |
| `unexpected ')'` | sobra o falta un paréntesis, una coma o unas comillas |

**Un error detiene. Un aviso, no.** Los que empiezan con "Warning" dejan un resultado, y a veces está mal. Son los que hay que leer con más cuidado.

**Cuando no se entiende:**
1. Se corre de a una línea, hasta encontrar la que falla.
1. Se mira qué tiene adentro lo que recibe: `str(x)`.
1. Se reinicia R y se corre todo desde el comienzo. Muchas veces el código dependía de algo que ya no estaba escrito.

## Un ejemplo resuelto
`mean(base$ingreso)` responde `NA` con el aviso "argument is not numeric or logical".

1. `str(base$ingreso)` dice `chr`: la columna es texto.
1. `unique(base$ingreso)` muestra "1200", "950" y "1,500".
1. La coma de los miles hizo que toda la columna se leyera como texto.
1. `as.numeric(gsub(",", "", base$ingreso))` lo corrige.

El mensaje hablaba de `mean`, y el problema venía de cómo se leyó el archivo.

## Problemas
### Un promedio sin error
¿Qué número da `mean(1, 2, 3)`?
:::respuesta 1 0
Correcto. Promedia solo el primero. Los otros los toma como opciones, y no avisa.
:::
:::si 2
Es lo que da `mean(c(1, 2, 3))`. Falta juntar los valores con `c()`.
:::
:::pista
`mean` recibe un solo grupo de datos, en su primer lugar.
:::
:::solución
Este es el tipo de falla más peligroso: hay un resultado, no hay mensaje y está mal. Se descubre probando con números de los que se sabe la respuesta.
:::
### Cuántos se volvieron vacíos
Al pasar a número la columna "12", "15", "no sabe", "9", "s/d" sale el aviso "NAs introduced by coercion". ¿Cuántos vacíos quedaron?
:::respuesta 2 0 vacíos
Correcto. Los dos textos que no eran números.
:::
:::si 3
Esos son los que sí se convirtieron.
:::
:::pista
¿Cuáles no se pueden leer como número?
:::
:::solución
"no sabe" y "s/d". El aviso no dice cuántos ni cuáles. Se buscan antes de seguir: `x[is.na(as.numeric(x))]`.
:::
### Funcionaba ayer
Un código corría ayer y hoy dice `object 'base2' not found`. Nadie lo cambió. ¿Qué es lo más probable?
:::opciones
- `base2` se creó ayer escribiendo en la consola y no quedó en el archivo :: Correcto. Por eso conviene reiniciar R y correr todo antes de dar algo por terminado.
- R borró el objeto por un error :: Al cerrar la sesión se van los objetos. Lo que está escrito se vuelve a crear.
- La base original se dañó :: Daría un error al leer el archivo.
:::
:::pista
¿Qué queda guardado cuando se cierra R?
:::
:::solución
Lo que vale es lo escrito en el archivo. Un objeto que solo existe en la sesión se pierde con ella.
:::

## Cuándo no vale
- **Que corra no quiere decir que esté bien.** Los frenos como `stopifnot(nrow(base) == 1200)` convierten un resultado raro en un error visible.
- **Buscar el mensaje en internet** sirve si se quitan los nombres propios. Se busca `replacement has rows, data has` y no el nombre de la columna.
- **Al pedir ayuda,** se manda un ejemplo corto con datos inventados. Nunca la base del estudio.

## En R
```r
mean(1, 2, 3)                                                   # 1
x <- c("12", "15", "no sabe", "9", "s/d")
x[is.na(suppressWarnings(as.numeric(x)))]                       # "no sabe" y "s/d"
as.numeric(gsub(",", "", c("1200", "950", "1,500")))            # 1200 950 1500
tryCatch("a" + 1, error = function(e) conditionMessage(e))      # non-numeric argument to binary operator
```

## Para el informe
Nada de esto va al informe. En la carpeta del estudio sí conviene una nota con la versión de R y de los paquetes, que muestra `sessionInfo()`.

## Dónde leerlo
<a href="https://bookdown.org/pdr_higgins/rmrwr/interpreting-error-messages.html" target="_blank" rel="noreferrer">Reproducible Medical Research with R, capítulo 11</a>, de Peter Higgins: cada mensaje, su causa y su arreglo. En inglés y gratis.
