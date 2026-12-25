---
en: writing a function, iterating over variables
simbolos: []
alias: [función propia en R, repetir en R, lapply, across, bucle, automatizar tablas, sesenta tablas]
preguntas: ["¿Cómo hago la misma tabla para sesenta preguntas?", "¿Cuándo conviene escribir una función?"]
respuesta: "Se escribe la tabla una vez, como función que recibe la pregunta, y se repite sobre toda la lista. Si hay que corregir, es en un solo lugar."
confunde:
  - [muchas, "Pedir sesenta tablas es fácil. Sacar conclusiones de las sesenta a la vez tiene su propio cuidado, y está en esa ficha."]
---
## La idea
Copiar y pegar un bloque sesenta veces, cambiando el nombre de la pregunta, tiene un final conocido: en la 37 alguien olvidó cambiarlo.

**Tres pasos:**

**1. Hacer la tabla para una sola pregunta** y revisarla contra una cuenta a mano.

**2. Volverla función.** Lo que cambia pasa a ser un dato de entrada:

```r
resumen <- function(base, v) {
  stopifnot(is.data.frame(base), v %in% names(base))
  x <- getElement(base, v)
  data.frame(pregunta = v, n = sum(!is.na(x)), p = 100 * mean(x, na.rm = TRUE))
}
```

**3. Repetirla** sobre la lista de nombres y juntar todo:

```r
do.call(rbind, lapply(names(base), \(v) resumen(base, v)))
```

`\(v)` es una función corta escrita ahí mismo. Se lee: "para cada `v`, haz esto".

**`stopifnot` es el freno.** Si alguien escribe mal una pregunta, el código se detiene en ese punto y no entrega una tabla vacía con buen aspecto.

## Un ejemplo resuelto
Cuatro hogares y tres preguntas de sí (1) o no (0). En internet, uno no respondió.

| Pregunta | n | % |
|:--|--:|--:|
| agua | 4 | 75 |
| luz | 4 | 100 |
| internet | 3 | 33.3 |

La columna `n` sale en cada fila porque está dentro de la función. Quien lea la tabla ve que internet se calculó con tres hogares.

## Problemas
### Lugares donde corregir
Un código tiene 60 bloques copiados, uno por pregunta, y cada uno repite el redondeo en 2 lugares. El cliente pide un decimal en lugar de dos. Con una función el redondeo se escribe una sola vez. ¿Cuántos cambios se ahorran?
:::respuesta 119 0 cambios
Correcto. Eran 120 lugares y queda uno.
:::
:::si 120
Son los que había. Con la función queda todavía uno por cambiar.
:::
:::si 60
Cada bloque tenía el redondeo en dos lugares.
:::
:::pista
Cuenta los lugares antes y después.
:::
:::solución
$60\times2-1=119$. El ahorro mayor es otro: no hay que revisar si se olvidó alguno.
:::
### Lo que devuelve la función
Con la función de arriba, ¿qué porcentaje da una pregunta con las respuestas 1, 0, vacío, 1, 1?
:::respuesta 75 0 %
Correcto. Son tres de los cuatro que respondieron.
:::
:::si 60
Dividiste entre los cinco. La función quita al que no respondió.
:::
:::pista
Mira qué hace `na.rm = TRUE`.
:::
:::solución
$3/4=75$ %, con `n` igual a 4.
:::
### Preguntas que no son iguales
De las 60 preguntas, 50 son de sí o no y 10 son edades o montos. ¿Qué conviene?
:::opciones
- Dos funciones, una por tipo, y dos listas de preguntas :: Correcto. Cada función hace una sola cosa y se puede comprobar.
- La misma para todas :: Multiplica por cien el promedio de edad: sale 4120 %.
- Hacer las 10 a mano :: Vuelve el problema de copiar y pegar, en pequeño.
:::
:::pista
¿Qué sale si la función recibe la edad?
:::
:::solución
Se agrega además un freno: `stopifnot(all(x %in% c(0, 1, NA)))`. Así, una edad en la lista equivocada detiene el código.
:::

## Cuándo no vale
- **Para dos tablas** no hace falta. La regla usual es escribir la función cuando se va a pegar el bloque por tercera vez.
- **Una función que nadie comprobó** repite su error sesenta veces. Se prueba con una base de cuatro filas cuyo resultado se sabe de antemano.

## En R
```r
resumen <- function(base, v) {
  stopifnot(is.data.frame(base), v %in% names(base))
  x <- getElement(base, v)
  data.frame(pregunta = v, n = sum(!is.na(x)), p = round(100 * mean(x, na.rm = TRUE), 1))
}
base <- data.frame(agua = c(1, 1, 0, 1), luz = 1, internet = c(0, 1, NA, 0))
do.call(rbind, lapply(names(base), \(v) resumen(base, v)))    # 75, 100 y 33.3
```
Con `dplyr`, para algo corto: `summarise(base, across(everything(), \(x) mean(x, na.rm = TRUE)))`.

## Para el informe
"Las 60 tablas salen de una misma función. La base de cada pregunta aparece en su columna `n`."

## Dónde leerlo
<a href="https://swcarpentry.github.io/r-novice-gapminder/10-functions.html" target="_blank" rel="noreferrer">La lección de Software Carpentry sobre funciones</a>: cómo escribir una, combinarlas y ponerles frenos con `stopifnot`. En inglés y gratis.
