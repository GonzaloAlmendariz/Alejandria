---
en: declaring a survey design in R
simbolos: []
alias: [svydesign, declarar el diseño muestral, paquete survey, conglomerados anidados, nest TRUE, clusters not nested]
preguntas: ["¿Cómo le digo a R que mi muestra tiene estratos y conglomerados?", "¿Qué hago si dice que los clusters no están anidados?"]
respuesta: "Se escribe una sola vez qué columna es el conglomerado, cuál el estrato y cuál el peso. Desde ahí, cada resultado sale con el error que corresponde a esa muestra."
figura: declarar-diseno
confunde:
  - [peso, "Poner los pesos arregla el promedio. No arregla el error estándar, que necesita además los estratos y los conglomerados."]
---
## La idea
Para R, una base es una lista de personas. No sabe que salieron de 60 manzanas ni que Lima tiene un peso distinto. Hay que decírselo:

```r
library(survey)
d <- svydesign(ids = ~manzana, strata = ~region, weights = ~peso,
               data = base, nest = TRUE)
```

| Se escribe | Es | Dónde se busca |
|:--|:--|:--|
| `ids` | lo primero que se sorteó: manzana, aula, caserío | la ficha técnica dice "unidad primaria" |
| `strata` | los grupos en que se dividió **antes** de sortear | "estratos" |
| `weights` | a cuántas personas representa cada una | "factor de expansión" |
| `fpc` | cuántos conglomerados había en el estrato | solo si se sorteó una parte grande |

**Con varias etapas basta la primera** en `ids`. Lo que varía entre conglomerados ya incluye lo que varía adentro: [[ultimo]].

**`nest = TRUE`** hace falta cuando la manzana 1 de Lima y la manzana 1 de Cusco llevan el mismo número. Sin eso, R se detiene y dice "Clusters not nested in strata".

## Un ejemplo resuelto
Una base inventada de 12 hogares: 3 manzanas urbanas y 3 rurales, con dos hogares en cada una. Cada hogar urbano representa a 300 y cada rural, a 100.

| Se declara | Promedio de ingreso | Error estándar |
|:--|--:|--:|
| Nada: los 12 como lista | 1850 | 220 |
| Solo pesos y conglomerados | 2175 | 227 |
| Todo | 2175 | 193 |

Los pesos corrigieron el promedio: había tantos rurales como urbanos en la muestra, y en la población son uno de cada cuatro. Los estratos bajaron el error, porque la diferencia entre zonas ya no cuenta como azar.

:::anota
$$\frac{\n{1}{300}(6)(2500)+\n{2}{100}(6)(1200)}{2400}=2175$$
1 arriba | lo que pesa un hogar urbano
2 abajo | lo que pesa uno rural
:::

## Problemas
### La población que representa
En una base de 900 personas, 600 llevan peso 250 y 300 llevan peso 80. ¿Qué debe dar `sum(weights(d))`?
:::respuesta 174000 0 personas
Correcto. Se compara con la población conocida. Si no se parece, los pesos están mal leídos.
:::
:::si 900
Es la cantidad de entrevistados. Sale así cuando los pesos se ajustaron para promediar 1.
:::
:::pista
Cada persona aporta su peso a la suma.
:::
:::solución
$600\times250+300\times80=150\,000+24\,000=174\,000$.
:::
### Cuántos conglomerados ve R
Hay 5 regiones con 12 manzanas en cada una, numeradas del 1 al 12 en todas. Se declara `ids = ~manzana` sin estratos. ¿Cuántos conglomerados cree R que hay?
:::respuesta 12 0 conglomerados
Correcto. Juntó la manzana 1 de las cinco regiones como si fuera una sola.
:::
:::si 60
Son los que hay de verdad. Para eso hacen falta los estratos y `nest = TRUE`.
:::
:::pista
R solo ve los números de la columna.
:::
:::solución
La columna tiene 12 valores distintos, y sin estratos R no puede separarlos. No sale ningún error: el resultado llega con un margen equivocado. Al escribir `d` en la consola se lee cuántos conglomerados hay.
:::
### Qué estrato declarar
La muestra se sorteó por región. El informe se presentará por grupo de edad. ¿Qué va en `strata`?
:::opciones
- La región, porque así se sorteó :: Correcto. El diseño cuenta cómo se eligió la muestra. No cambia con lo que se quiera informar.
- El grupo de edad, porque así se informa :: La edad se conoció después de sortear. Se usa al pedir la tabla.
- Los dos juntos :: La edad no intervino en el sorteo.
:::
:::pista
¿En qué grupos se dividió la lista antes de sortear?
:::
:::solución
El diseño se declara una vez y sirve para todos los cortes. La edad entra después, en `svyby(~y, ~edad, d, svymean)`.
:::

## Cuándo no vale
- **Una base con pesos replicados** no trae estratos ni conglomerados. Se declara con `svrepdesign`: [[replicas]].
- **Una muestra por cuotas** no tuvo sorteo. El programa da un error estándar igual, y significa otra cosa: [[cuotas]].
- **Filtrar antes de declarar** puede borrar conglomerados enteros. Se declara con todos y se filtra después: [[subgrupos]].

## En R
```r
library(survey)
base <- data.frame(zona = rep(c("urbana", "rural"), each = 6), upm = c(1, 1, 2, 2, 3, 3), peso = rep(c(300, 100), each = 6),
                   ingreso = c(30, 26, 22, 18, 28, 26, 12, 16, 10, 8, 14, 12) * 100)
d <- svydesign(ids = ~upm, strata = ~zona, weights = ~peso, data = base, nest = TRUE)
sum(weights(d))                                   # 2400
svymean(~ingreso, d)                              # 2175, con error 193
mean(base$ingreso)                                # 1850
d                                                 # dice 6 clusters: así se comprueba
```

## Para el informe
"Las estimaciones y sus errores se calcularon con el paquete `survey` de R, declarando 10 estratos, 60 conglomerados y los factores de expansión."

## Dónde leerlo
<a href="https://tidy-survey-r.github.io/tidy-survey-book/c10-sample-designs-replicate-weights.html" target="_blank" rel="noreferrer">Exploring Complex Survey Data Analysis Using R, capítulo 10</a>, de Zimmer, Powell y Velásquez: cada tipo de muestra, con lo que se escribe. En inglés y gratis.
