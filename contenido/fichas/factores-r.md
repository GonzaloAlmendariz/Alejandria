---
en: factor levels in R
simbolos: []
alias: [factor en R, niveles de un factor, orden de las barras, ordenar categorías, forcats, fct_reorder, orden alfabético]
preguntas: ["¿Por qué mis categorías salen en orden alfabético?", "¿Cómo ordeno las barras de mayor a menor?"]
respuesta: "R ordena los textos por el alfabeto. Un factor es un texto con su orden escrito, y ese orden se respeta en tablas, gráficos y modelos."
figura: factores-r
confunde:
  - [factorial, "Se llaman parecido y no tienen relación. Aquel busca qué hay detrás de varias preguntas. Aquí, factor es un tipo de columna."]
---
## La idea
Una tabla sale con "De acuerdo, En desacuerdo, Muy de acuerdo, Muy en desacuerdo". Está en orden alfabético y no se entiende.

**Un factor guarda dos cosas:** el texto de cada persona y la lista de categorías en su orden.

```r
factor(acuerdo, levels = c("Muy en desacuerdo", "En desacuerdo", "De acuerdo", "Muy de acuerdo"))
```

**Qué orden poner:**

| La categoría | Orden |
|:--|:--|
| Tiene un orden propio: edad, educación, acuerdo | el suyo, siempre |
| No lo tiene: regiones, marcas, motivos | de mayor a menor, según el resultado |
| "Otros" y "No sabe" | al final, sea cual sea su tamaño |

El primer nivel tiene además un papel en los modelos: es la categoría con la que se comparan las demás. Se cambia con `relevel`.

## Un ejemplo resuelto
Motivos para no usar una posta de salud, en porcentaje: Distancia 21, Espera 38, Horario 14, Otros 19, Trato 8.

- **Orden alfabético:** 21, 38, 14, 19, 8. Hay que buscar el más alto.
- **De mayor a menor, con Otros al final:** Espera 38, Distancia 21, Horario 14, Trato 8, Otros 19. Se lee solo.

En un gráfico horizontal, R dibuja el primer nivel **abajo**. Por eso muchas veces el orden parece salir al revés, y se corrige con `fct_rev`.

## Problemas
### Números que cambian
Un factor tiene los textos "10", "20" y "5", en ese orden de aparición y con niveles alfabéticos "10", "20", "5". Se le aplica `as.numeric()` y se suma. ¿Qué total sale?
:::respuesta 6 0
Correcto. Sale 1, 2 y 3: el puesto de cada nivel y no su valor.
:::
:::si 35
Es lo que se quería. Para obtenerlo hay que pasar antes por texto: `as.numeric(as.character(x))`.
:::
:::pista
Un factor guarda por dentro el número de puesto de cada nivel.
:::
:::solución
Los puestos son 1, 2 y 3, que suman 6. No aparece ningún aviso. Por eso las cantidades nunca se dejan como factor.
:::
### Una tilde de más
Se crea un factor escribiendo el nivel "Secundaría", con tilde. En la base dice "Secundaria" en 240 de las 600 filas. ¿Cuántas filas con dato quedan?
:::respuesta 360 0 filas
Correcto. Las 240 no encontraron su nivel y quedaron vacías, sin aviso.
:::
:::si 600
`factor()` no corrige ni avisa: lo que no coincide queda vacío.
:::
:::pista
¿Qué hace `factor()` con un texto que no está en la lista?
:::
:::solución
$600-240=360$. La función `fct()` del paquete `forcats` se detiene en ese caso, y por eso es más segura. Con `factor()`, se cuentan los vacíos antes y después.
:::
### Edades de mayor a menor
Un gráfico muestra el uso de internet por grupo de edad. Alguien propone ordenar las barras de mayor a menor uso. ¿Conviene?
:::opciones
- No: la edad tiene su propio orden, y romperlo esconde la tendencia :: Correcto. Con las edades en orden se ve si el uso baja poco a poco o de golpe.
- Sí, las barras siempre van de mayor a menor :: Vale para categorías sin orden, como los motivos.
- Da lo mismo :: El lector busca "de 35 a 44" entre sus vecinos.
:::
:::pista
¿Qué grupo va entre 25 a 34 y 45 a 54?
:::
:::solución
Los grupos con orden propio se dejan en ese orden. Reordenar por el resultado sirve para listas sin orden.
:::

## Cuándo no vale
- **Una cantidad no se guarda como factor.** Se agrupa en una columna nueva y se conserva la original: [[recodificar-r]].
- **Juntar categorías pequeñas en "Otros"** es una decisión de análisis. Se dice en la nota qué quedó adentro.

## En R
```r
as.numeric(factor(c("10", "20", "5")))                   # 1 2 3
as.numeric(as.character(factor(c("10", "20", "5"))))     # 10 20 5
library(forcats)
m <- data.frame(motivo = c("Distancia", "Espera", "Horario", "Otros", "Trato"), p = c(21, 38, 14, 19, 8))
o <- fct_relevel(fct_reorder(m$motivo, -m$p), "Otros", after = Inf)
levels(o)                                                # Espera Distancia Horario Trato Otros
```

## Para el informe
"Los motivos se ordenan de mayor a menor. 'Otros' va al final y reúne once respuestas distintas, ninguna con más de 3 %."

## Dónde leerlo
<a href="https://r4ds.hadley.nz/factors" target="_blank" rel="noreferrer">R for Data Science, capítulo de factores</a>, de Wickham, Çetinkaya-Rundel y Grolemund. En inglés y gratis.
