---
en: single-PSU stratum, lonely PSU
simbolos: ["cₕ", "zₕⱼ"]
alias: [estrato con un solo conglomerado, conglomerado solitario, UPM única, colapso de estratos, estratos colapsados, lonely PSU, singleton stratum, certainty PSU, collapsed strata]
preguntas: ["¿Por qué R dice que un estrato tiene un solo PSU?", "¿Qué pongo en survey.lonely.psu?", "¿Puedo juntar dos estratos después del campo?"]
respuesta: "Es un estrato donde quedó un solo conglomerado. No hay con quién compararlo, así que su aporte al error no se puede calcular, y hay que decidir qué se supone."
formula: |
  $$\widehat V_h=\frac{\n{1}{c_h}}{\n{2}{c_h-1}}\n{3}{\sum_j}(\n{4}{z_{hj}}-\bar z_h)^2$$
  1 arriba | conglomerados en el estrato
  2 abajo | con uno solo, es cero
  3 abajo | recorre los del estrato
  4 arriba | el total de cada uno
  lee | lo que difieren los conglomerados de un mismo estrato. Con uno solo no hay diferencia que medir.
figura: estrato-solo
confunde:
  - [ultimo, "**\"Si el programa da un número, ya está resuelto.\"** Es falso. Con una opción el estrato aporta cero y con otra, mucho. En la otra ficha está la fórmula, que necesita al menos dos conglomerados por estrato."]
---
## La idea
El error de una encuesta se calcula mirando cuánto difieren los conglomerados de un mismo estrato. Si en un estrato hay uno solo, no hay diferencia. La fórmula divide entre cero y el programa se detiene.

**Primero se averigua por qué está solo:**

| Causa | Qué se hace |
|:--|:--|
| Ese conglomerado iba a entrar siempre, como una ciudad muy grande | Aporta cero en esa etapa. El error viene de lo que se sorteó dentro, y eso es lo que se declara |
| Se sorteó uno por estrato, para tener muchos estratos | Se juntan estratos vecinos, de a dos |
| Eran dos y uno se perdió en el campo | Se junta con un estrato parecido, o se usa el promedio de los demás |
| Se filtró la base antes de declarar el diseño | Se declara con toda la base. Ve [[subgrupos|subgrupos]] |

**Las opciones de R** son `certainty`, que le pone cero, `average`, que le pone el promedio de los otros estratos, y `adjust`, que lo compara con el centro de toda la muestra y suele agrandar el error. Si no se elige, el programa se detiene. Es lo correcto: la decisión es de quien analiza.

**Juntar estratos** agranda un poco el error, porque suma lo que difieren los estratos entre sí. Se juntan los que se parecían **antes** del campo, sin mirar los resultados.

## Un ejemplo resuelto
Son datos inventados. Un total sale de cinco conglomerados en tres estratos.

| Estrato | Totales | Aporte a la varianza |
|:--|:--|--:|
| Costa | 40 y 60 | 400 |
| Sierra | 70 y 30 | 1600 |
| Selva | 90 | no se puede |

El total es 290. Su error estándar depende de lo que se suponga para la selva:
:::anota
$$\sqrt{400+1600+\n{1}{0}}=44.7\qquad\sqrt{400+1600+\n{2}{1000}}=54.8$$
1 abajo | como si entrara siempre
2 abajo | el promedio de los otros dos
:::
Al juntar sierra y selva, los tres totales son 70, 30 y 90, aportan 2800 y el error estándar es 56.6. Con `adjust` sale 100.5.

**Solo una de esas cifras corresponde a lo que pasó.** Si la selva tenía dos conglomerados y uno se perdió, 44.7 es demasiado optimista.

## Problemas
### Aporte del estrato solo
Tres estratos aportan 200, 500 y 800 a la varianza. Un cuarto quedó con un solo conglomerado y se le pone el promedio de los demás. ¿Cuál es el error estándar del total? Usa un decimal.
:::respuesta 44.7
Correcto.
:::
:::si 38.7
Ahí el cuarto estrato aporta cero.
:::
:::si 2000
Esa es la varianza. Falta la raíz.
:::
:::pista
El promedio de 200, 500 y 800 es 500.
:::
:::solución
$$\sqrt{200+500+800+500}=\sqrt{2000}=44.7$$
:::
### Capital de la región
En cada región se sortean dos distritos, pero el de la capital entra siempre. Dentro de él se sortearon 20 manzanas. ¿Cómo se declara?
:::opciones
- La capital es un estrato aparte, y sus conglomerados son las 20 manzanas :: Correcto. El distrito no se sorteó. Lo primero que se sorteó ahí fueron las manzanas, y con 20 se puede medir el error.
- La capital es un conglomerado, con aporte cero :: Así se pierde el error de haber visto solo 20 manzanas.
- La capital se junta con otra región :: No se parece a ninguna, y no hace falta.
:::
:::pista
¿Qué fue lo primero que se dejó a la suerte dentro de la capital?
:::
:::solución
La primera. Se crea una columna con el distrito para las demás regiones y la manzana para la capital.
:::

## Cuándo no vale
- **Son muchos los estratos solos.** Ninguna opción lo arregla del todo. Se rehace la división de estratos y se cuenta en el informe.
- **Se juntan estratos muy distintos.** El error sale más grande de lo que es. Es un defecto prudente, pero defecto.
- **Se eligió la opción que da el margen más chico.** Se decide por la causa, antes de ver los márgenes.
- **La base pública trae los estratos ya juntos.** Algunas instituciones entregan estratos de varianza preparados. Se usan esos.
- **El diseño aún no sale a campo.** Lo mejor es evitarlo: tres conglomerados por estrato, para que quede más de uno si alguno se pierde.

## En R
```r
library(survey)
b <- data.frame(e = c(1, 1, 2, 2, 3), upm = 1:5, z = c(40, 60, 70, 30, 90))
ee <- function(o, e = b$e) { options(survey.lonely.psu = o)
  c(SE(svytotal(~z, svydesign(~upm, strata = e, weights = ~1, data = b)))) }
c(cero = ee("certainty"), promedio = ee("average"), centro = ee("adjust"))    # 44.7 54.8 100.5
ee("fail", c(1, 1, 2, 2, 2))                                                  # juntos: 56.6
```

## Para el informe
:::anota
"En {1:dos de los 24 estratos} quedó un solo conglomerado, porque el otro no se pudo visitar. {2:Se juntaron con el estrato vecino de la misma región} para calcular los errores estándar."
1 arriba | cuántos y por qué
2 abajo | qué se hizo
:::

## Dónde leerlo
- <a href="https://r-survey.r-forge.r-project.org/survey/exmample-lonely.html" target="_blank" rel="noreferrer">Lumley, un solo conglomerado por estrato</a>, abierto y en inglés. Las opciones del paquete, explicadas por su autor.
- <a href="https://stats.oarc.ucla.edu/r/faq/how-do-i-analyze-survey-data-with-a-stratified-design-with-certainty-psus/" target="_blank" rel="noreferrer">Universidad de California en Los Ángeles</a>, abierto y en inglés. Un ejemplo con un conglomerado que entra siempre.
