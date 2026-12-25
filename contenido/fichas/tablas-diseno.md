---
en: survey tables with confidence intervals in R
simbolos: []
alias: [svymean, svyby, svyciprop, tabla con intervalos de confianza en R, porcentajes ponderados en R, srvyr]
preguntas: ["¿Cómo saco en R los porcentajes con su margen, por región?", "¿Qué función uso para cada resultado de una encuesta?"]
respuesta: "Con el diseño ya declarado, cada resultado es una línea: qué pregunta, según qué grupo y qué se calcula. La tabla sale con su error y su intervalo."
confunde:
  - [porcentajes-grupo-r, "Aquella cuenta entrevistados. Esta estima la población y dice con cuánta duda."]
---
## La idea
La función de siempre no sirve aquí. `mean()` no conoce los pesos ni los conglomerados. Para cada una hay otra que sí:

| Se quiere | Sin diseño | Con el diseño `d` |
|:--|:--|:--|
| Promedio o porcentaje | `mean(base$y)` | `svymean(~y, d)` |
| Total de la población | `sum(base$y)` | `svytotal(~y, d)` |
| Mediana | `median(base$y)` | `svyquantile(~y, d, 0.5)` |
| Por grupos | `tapply` | `svyby(~y, ~zona, d, svymean)` |
| Tabla cruzada con prueba | `chisq.test` | `svychisq(~a + b, d)` |
| Regresión | `lm` | `svyglm(y ~ x, d)` |

La virgulilla `~` delante del nombre dice "busca esta columna dentro del diseño".

**Un porcentaje se pide como promedio** de una columna de unos y ceros. Para el intervalo de un porcentaje cercano a 0 o a 100 conviene `svyciprop`, que no se sale de esos límites.

## Un ejemplo resuelto
Con los 12 hogares de [[declarar-diseno]], se pide el ingreso por zona:

```r
svyby(~ingreso, ~zona, d, svymean, vartype = c("se", "ci"), df = degf(d))
```

| Zona | Ingreso | Error | Desde | Hasta |
|:--|--:|--:|--:|--:|
| Rural | 1200 | 153 | 776 | 1624 |
| Urbana | 2500 | 252 | 1801 | 3199 |

`df = degf(d)` le dice que hay pocos conglomerados. Sin eso, R multiplica por 1.96 en lugar de 2.78, y los intervalos salen más angostos de lo debido. Con 30 conglomerados o más, la diferencia casi no se nota.

:::anota
$$1200\pm\n{1}{2.78}\times\n{2}{153}$$
1 arriba | con 4 grados de libertad
2 abajo | el error que da la tabla
:::

## Problemas
### Grados de libertad
Una muestra tiene 40 conglomerados en 8 estratos. ¿Qué da `degf(d)`?
:::respuesta 32 0
Correcto. Conglomerados menos estratos.
:::
:::si 39
Es la cuenta de una muestra sin estratos. Aquí se resta uno por cada estrato.
:::
:::pista
Se pierde uno en cada estrato.
:::
:::solución
$40-8=32$. No depende de cuántas personas haya en cada conglomerado.
:::
### El intervalo a mano
Una tabla dice que 46 % compró en línea, con un error de 2.5 puntos y 60 conglomerados. Con 1.96, ¿cuál es el límite superior del intervalo, en porcentaje?
:::respuesta 50.9 0.05 %
Correcto. Son 46 más 4.9 puntos.
:::
:::si 48.5
Sumaste un solo error. El intervalo al 95 % suma casi dos.
:::
:::pista
Multiplica el error por 1.96 y súmalo.
:::
:::solución
$46+1.96\times2.5=46+4.9=50.9$.
:::
### Un porcentaje que da vacío
`svymean(~internet, d)` responde `NA`. ¿Qué es lo más probable?
:::opciones
- Hay personas sin respuesta en esa columna :: Correcto. Se agrega `na.rm = TRUE` y se informa cuántas faltaron.
- El diseño está mal declarado :: Eso daría un error al declararlo, o un margen raro.
- La muestra es muy pequeña :: Daría un intervalo ancho y no un vacío.
:::
:::pista
¿Qué hace R cuando a una suma le falta un sumando?
:::
:::solución
Es el mismo comportamiento de `mean`. La persona vacía sale de la cuenta y sus conglomerados siguen en el diseño.
:::

## Cuándo no vale
- **La prueba de siempre para una tabla cruzada** no vale con conglomerados: [[rao-scott]].
- **Con muy pocos casos en un grupo** la función da un número igual. Antes de publicarlo se aplican los criterios de [[publicable]].
- **El paquete `srvyr`** hace estas mismas cuentas con la escritura de `dplyr`. Cambia cómo se pide, no el resultado.

## En R
```r
library(survey)
base <- data.frame(zona = rep(c("urbana", "rural"), each = 6), upm = c(1, 1, 2, 2, 3, 3), peso = rep(c(300, 100), each = 6),
                   ingreso = c(30, 26, 22, 18, 28, 26, 12, 16, 10, 8, 14, 12) * 100, agua = c(1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0))
d <- svydesign(ids = ~upm, strata = ~zona, weights = ~peso, data = base, nest = TRUE)
svyby(~ingreso, ~zona, d, svymean)                # 1200 con error 153, 2500 con error 252
confint(svymean(~ingreso, d), df = degf(d))       # de 1640 a 2710
svyciprop(~agua, d)                               # 0.71, de 0.29 a 0.93
```

## Para el informe
"El ingreso promedio es de 2175 soles, con un intervalo al 95 % de 1640 a 2710."

## Dónde leerlo
<a href="https://tidy-survey-r.github.io/tidy-survey-book/c12-recommendations.html" target="_blank" rel="noreferrer">Exploring Complex Survey Data Analysis Using R, capítulo 12</a>: el orden de trabajo recomendado y los errores más comunes. En inglés y gratis.
