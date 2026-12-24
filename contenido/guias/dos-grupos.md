---
orden: 6
titulo: Comparación de dos grupos
preguntas: ["¿La diferencia entre hombres y mujeres es significativa?", "¿Cómo comparo dos porcentajes?", "Los intervalos se cruzan, ¿son iguales?"]
---
Se analiza la diferencia, con su propio error. Dos intervalos pueden cruzarse un poco y la diferencia ser estadísticamente significativa.

## Porcentajes de los dos grupos
Con dos muestras separadas, se suman los cuadrados de los dos errores y se saca la raíz. Un 48 % y un 41 %, cada uno con un error estándar de 2 puntos, difieren en 7, y el error de esa diferencia es 2.8. Si los dos grupos salen de las mismas manzanas o aulas, falta restar la covarianza y el intervalo es aproximado: [[var-combinacion|varianza de una combinación]].
:::campos ga gb a b na nb f
:::

## Intervalo de la diferencia
En el ejemplo, el intervalo va de 1.5 a 12.5 puntos. Indica que hay diferencia y que puede ser chica o grande. El [[valor-p|valor p]] solo informa lo primero.

## Diferencia que importa
Con 40 000 casos por grupo, una diferencia de un punto puede ser significativa y no tener ninguna consecuencia práctica. Antes de ver el resultado, fija la diferencia mínima que cambiaría una decisión. Si la muestra no alcanza para detectarla, un resultado no significativo no permite afirmar que los grupos sean iguales: [[no-es-no|resultados no significativos]].
:::campos d
:::

## Número de comparaciones
En veinte cruces sin ninguna relación real, se espera que uno salga significativo por azar. La corrección está en [[muchas|comparaciones múltiples]]. En el informe va cuántos cruces se probaron.

## En R
Con la base, la comparación respeta las manzanas que comparten los dos grupos. La respuesta es 1 para el sí y 0 para el no.
```r
library(survey)
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~peso,
               nest = TRUE, data = base)

svyby(~apoya, ~grupo, d, svymean, na.rm = TRUE)   # cada grupo con su error
p <- svyttest(apoya ~ grupo, d)                   # segundo grupo menos primero
100 * c(p$estimate, confint(p))                   # diferencia e intervalo, en puntos
p$p.value
```
