---
en: parameterized reports, Quarto, R Markdown
simbolos: []
alias: [Quarto, R Markdown, informe automático, un informe por región, parámetros de un informe, informes en serie]
preguntas: ["¿Cómo hago veinticinco informes, uno por región?", "¿Cómo evito copiar cifras a mano al Word?"]
respuesta: "Se escribe un solo documento con el texto y el código juntos. La región es un parámetro, y el documento se genera una vez por cada una."
confunde:
  - [analisis-reproducible, "Ahí está el orden de todo el estudio. Aquí, el último paso: que las cifras lleguen solas al documento."]
---
## La idea
La cifra se calcula en R, se copia a Word y al día siguiente cambia la base. Alguien tiene que acordarse de todos los lugares donde estaba.

**Quarto** mezcla texto y código en un archivo `.qmd`. Al generarlo, corre el código y deja un Word, un PDF o una página web. Dentro del texto se escribe la cuenta, no la cifra:

```
El `r round(p)` % de los hogares de `r params$region` tiene internet.
```

**El parámetro** se declara arriba, con un valor de partida:

```
---
title: "Resultados por región"
format: docx
params:
  region: "Ica"
---
```

Todo el código usa `params$region` en lugar de "Ica". Y para generarlos todos:

```r
for (r in regiones)
  quarto::quarto_render("informe.qmd", output_file = paste0(r, ".docx"),
                        execute_params = list(region = r))
```

R Markdown, el formato anterior, funciona igual con archivos `.Rmd` y `rmarkdown::render`.

## Un ejemplo resuelto
Un estudio en 25 regiones, con un informe breve para cada una. Los tiempos son inventados.

| | A mano | Con parámetro |
|:--|:--|:--|
| Primer informe | medio día | un día |
| Los otros 24 | copiar y cambiar cifras | se generan |
| Cambia la base | revisar los 25 | se generan de nuevo |
| Riesgo | cifras de una región en otra | un error se repite en todos |

El primero cuesta más. Desde el tercero o el cuarto, ya convino.

**Se revisan tres con cuidado:** la región con más casos, la que tiene menos y una donde falte algún dato. Ahí aparecen los errores que en Ica no se ven.

## Problemas
### Documentos que se generan
Hay 25 regiones y cada informe se entrega en Word y en PDF. Después de la primera entrega, se corrige la base dos veces y se genera todo de nuevo. ¿Cuántos archivos se generan en total?
:::respuesta 150 0 archivos
Correcto. Tres rondas de 50 archivos.
:::
:::si 100
Contaste solo las dos correcciones. Falta la primera entrega.
:::
:::si 75
Falta contar los dos formatos.
:::
:::pista
¿Cuántas rondas hubo y cuántos archivos salen en cada una?
:::
:::solución
$25\times2\times3=150$. Por eso el nombre de cada archivo lo escribe el código, y nunca una persona.
:::
### Una frase con condiciones
La plantilla dice, como texto fijo, "La región supera al promedio nacional". En 11 de las 25 regiones no es cierto. ¿En cuántos informes saldría bien la frase?
:::respuesta 14 0 informes
Correcto. Para los otros hace falta que la frase dependa del dato.
:::
:::si 25
El texto fijo sale igual en todos, sea cierto o no.
:::
:::pista
El texto fijo no mira los datos.
:::
:::solución
$25-11=14$. Se escribe `ifelse(p > nacional, "supera al", "está por debajo del")`. Y si la diferencia es menor que el margen, la frase tiene que decir otra cosa.
:::
### La región con pocos casos
El informe de una región con 38 entrevistas sale con el mismo aspecto que el de Lima, con 900. ¿Qué conviene agregar a la plantilla?
:::opciones
- Una regla que quite o marque las cifras con pocos casos :: Correcto. La misma plantilla decide, según el `n` de cada tabla.
- Nada, el lector verá el n :: Pocos lo miran, y un 40 % con 38 personas se cita igual.
- Quitar esa región de la lista :: Se pierden también las cifras que sí se pueden dar.
:::
:::pista
¿Quién revisa cada tabla de los 25 informes?
:::
:::solución
Los criterios de [[publicable]] se escriben una vez en la plantilla y se aplican solos en todas las regiones.
:::

## Cuándo no vale
- **Las conclusiones no se generan.** Lo que explica por qué una región es distinta lo escribe alguien que la conoce.
- **Si el cliente corrige el Word a mano** y después cambia la base, al generar de nuevo se pierden sus cambios. Se acuerda antes dónde se corrige.
- **Para un solo informe** el parámetro sobra. Las cifras dentro del texto siguen valiendo la pena.

## En R
```r
library(knitr)
f <- tempfile(fileext = ".Rmd"); s <- tempfile(fileext = ".md")
writeLines("En `r region`, el `r round(p)` % de los hogares tiene internet.", f)
for (region in c("Ica", "Puno")) { p <- c(Ica = 62.3, Puno = 41.4)[region]; knit(f, s, quiet = TRUE); print(readLines(s)) }
# "En Ica, el 62 % ..." y "En Puno, el 41 % ..."
```

## Para el informe
"Los 25 informes regionales usan las mismas definiciones y el mismo código. Las conclusiones de cada uno se redactaron por separado."

## Dónde leerlo
<a href="https://quarto.org/docs/computations/parameters" target="_blank" rel="noreferrer">La guía de Quarto sobre parámetros</a> y <a href="https://rfortherestofus.com/2024/06/parameterized-reporting-quarto" target="_blank" rel="noreferrer">un paso a paso de R for the Rest of Us</a> para generar un informe por país. En inglés.
