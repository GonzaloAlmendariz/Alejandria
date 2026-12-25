---
en: survey bar charts with ggplot2
simbolos: []
alias: [ggplot2, gráfico de barras en R, barras con intervalo, geom_col, geom_errorbar, guardar un gráfico en R]
preguntas: ["¿Cómo hago en R un gráfico listo para el informe?", "¿Cómo le pongo los intervalos a las barras?"]
respuesta: "Se parte de una tabla con una fila por barra. Después se suman capas: los datos, las barras, los intervalos, los números y los textos."
figura: grafico-r
confunde:
  - [grafico, "Ahí se decide qué gráfico conviene. Aquí, cómo se escribe uno de barras."]
---
## La idea
Con `ggplot2` un gráfico se arma por capas, y cada capa se agrega con `+`:

| Capa | Qué pone |
|:--|:--|
| `ggplot(t, aes(x = p, y = region))` | los datos y qué columna va en cada eje |
| `geom_col()` | las barras |
| `geom_errorbar(aes(xmin = desde, xmax = hasta))` | los intervalos |
| `geom_text(aes(label = round(p)))` | el número de cada barra |
| `labs(title = , caption = )` | título y nota |
| `theme_minimal()` | el fondo limpio |

**Tres errores repetidos:**
1. **Darle la base completa.** `geom_col` quiere la tabla ya calculada, con una fila por barra.
1. **Usar `|>` entre capas.** Antes de `ggplot` va la tubería. Después, el signo más.
1. **Dejar el orden alfabético.** Se corrige en los datos, con `reorder(region, p)`.

**El archivo se guarda con código:** `ggsave("grafico1.png", width = 16, height = 9, units = "cm", dpi = 300)`. Así, todos los gráficos salen del mismo tamaño y con la letra igual.

## Un ejemplo resuelto
Tres regiones inventadas, con el porcentaje de hogares con internet: Ica 62, Puno 41 y Loreto 35. El margen es de 5 puntos en cada una.

1. **Solo barras, en orden alfabético:** Ica, Loreto, Puno. Hay que comparar saltando.
1. **Ordenadas:** se ve la distancia entre Ica y las otras dos.
1. **Con intervalos:** el de Puno va de 36 a 46 y el de Loreto, de 30 a 40. Se cruzan, y el texto ya no puede decir que Puno está claramente por encima.

## Problemas
### Hasta dónde llega la raya
Una barra vale 54 % y su error estándar es de 3 puntos. ¿Hasta qué porcentaje llega la raya del intervalo al 95 %? Usa 1.96.
:::respuesta 59.9 0.1 %
Correcto. Son 54 más 5.88 puntos.
:::
:::si 57
Dibujaste un error estándar. La raya sería de un intervalo cercano al 68 %.
:::
:::pista
¿Cuántos errores estándar entran en un intervalo al 95 %?
:::
:::solución
$54+1.96\times3=59.88$. En la nota del gráfico se escribe qué muestra la raya: hay quien dibuja un error estándar y quien dibuja el intervalo.
:::
### Cuántas filas necesita
Un gráfico muestra 8 regiones, con dos barras en cada una: hombres y mujeres. ¿Cuántas filas debe tener la tabla que recibe `geom_col`?
:::respuesta 16 0 filas
Correcto. Una fila por barra, con tres columnas: región, sexo y porcentaje.
:::
:::si 8
Con una fila por región, el sexo estaría en dos columnas. Hay que pasarla a formato largo.
:::
:::pista
Una fila por barra.
:::
:::solución
$8\times2=16$. Si la tabla viene con una columna por sexo, se alarga antes: [[formato-largo]].
:::
### El mensaje de R
R responde: "Did you use `|>` instead of `+`?". ¿Qué hay que corregir?
:::opciones
- El signo que une `ggplot()` con la capa siguiente :: Correcto. Entre capas va `+`.
- El signo entre la base y `ggplot()` :: Ahí la tubería es correcta.
- Falta cargar el paquete :: El mensaje sería que no encuentra la función.
:::
:::pista
¿Dónde termina la tabla y dónde empieza el gráfico?
:::
:::solución
`t |> ggplot(aes(p, region)) + geom_col()`. La tubería lleva la tabla hasta `ggplot`. Desde ahí se suman capas.
:::

## Cuándo no vale
- **Un gráfico para explorar** no necesita títulos ni colores. Se arregla solo el que va al informe.
- **El eje de unas barras empieza en cero.** Si se recorta con `xlim`, R puede borrar barras enteras.
- **Con veinte barras y sus intervalos** se lee mejor un gráfico de puntos.

## En R
```r
library(ggplot2)
t <- data.frame(region = c("Ica", "Loreto", "Puno"), p = c(62, 35, 41))
t$desde <- t$p - 5; t$hasta <- t$p + 5
g <- ggplot(t, aes(x = p, y = reorder(region, p))) +
  geom_col(fill = "#1d4a94", width = 0.6) +
  geom_errorbar(aes(xmin = desde, xmax = hasta), width = 0.2) +
  labs(title = "Hogares con internet, por región", x = "%", y = NULL, caption = "Base: 1200 hogares. Rayas: intervalo al 95 %.") +
  theme_minimal()
levels(reorder(t$region, t$p))    # Loreto Puno Ica: el último queda arriba
```

## Para el informe
Debajo del gráfico: la base, la pregunta exacta y qué representan las rayas.

## Dónde leerlo
<a href="https://tidy-survey-r.github.io/tidy-survey-book/c08-communicating-results.html" target="_blank" rel="noreferrer">Exploring Complex Survey Data Analysis Using R, capítulo 8</a>: tablas y gráficos de encuestas, con cada capa explicada. En inglés y gratis.
