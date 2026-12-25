---
en: small multiples, facets, spaghetti plot
simbolos: []
alias: [gráficos pequeños repetidos, múltiplos pequeños, small multiples, facetas, facet wrap, paneles, muchas líneas, gráfico espagueti]
preguntas: ["¿Cómo muestro quince regiones sin que sea un enredo?", "¿Cuántas líneas caben en un gráfico?"]
respuesta: "Es el mismo gráfico repetido, uno por grupo, con los mismos ejes. Reemplaza al gráfico con diez líneas de colores que nadie puede seguir."
figura: graficos-repetidos
confunde:
  - [doble-eje, "Ahí se juntan dos medidas distintas. Aquí es una sola medida para muchos grupos."]
---
## La idea
Un gráfico con más de cuatro líneas obliga a ir y venir entre la línea, el color y la leyenda. Hay tres salidas:

1. **Repetir.** Un gráfico pequeño por región, todos iguales, en filas y columnas. Se entiende uno y se entienden todos.
1. **Destacar.** Todas las líneas en gris y una sola en color, la del cliente o la que cuenta algo.
1. **Las dos juntas.** En cada gráfico pequeño, su línea en color y las demás en gris. Se ve la región y se compara con el resto.

**Tres reglas para los repetidos:**

| Regla | Por qué |
|:--|:--|
| Los mismos ejes en todos | Si cada uno tiene el suyo, una subida de 2 puntos se ve igual que una de 20 |
| Un orden con sentido | De mayor a menor o de norte a sur. El alfabético no dice nada |
| Pocos números | El eje se escribe una vez por fila. Lo demás es ruido |

**Cuántos caben.** En una página de informe, hasta 12 o 16. En una lámina que se proyecta, 6. Con más, se muestran los que cambian la decisión y el resto va al anexo.

## Un ejemplo resuelto
Hay que mostrar la asistencia escolar de 9 regiones en 6 años.

**Primer intento:** nueve líneas de colores. Cinco se enciman entre 85 y 90 %, y la leyenda tiene nueve renglones.

**Segundo intento:** nueve gráficos pequeños, de tres por tres, con el eje de 70 a 100 % en todos, ordenados según cuánto subió cada una. En dos segundos se ve que las tres primeras mejoraron, que cinco siguen igual y que la última bajó.

**Lo que se perdió:** comparar dos regiones en un año exacto es más difícil. Si eso importa, va una tabla.

## Problemas
### Ejes distintos
Un programa ajusta el eje de cada gráfico pequeño a sus datos. En Tacna la línea sube toda la altura y en Puno también. Tacna pasó de 90 a 92 y Puno, de 60 a 80. ¿Qué ve el lector?
:::opciones
- Dos subidas iguales :: Correcto. Para no engañar hay que usar el mismo eje en los dos.
- Que Puno subió más :: Está en los números del eje, que casi nadie lee en un gráfico pequeño.
- Que Tacna está mejor :: Eso tampoco se ve: las dos líneas empiezan abajo y terminan arriba.
:::
:::pista
¿Qué parte de la altura ocupa cada línea?
:::
:::solución
Los ejes propios solo se usan si interesa la forma y no el tamaño, y se dice en la nota.
:::
### Una región entre veinte
El cliente es el gobierno de Loreto y quiere ver cómo está frente a las demás regiones en diez años. ¿Qué gráfico?
:::opciones
- Las demás líneas en gris y Loreto en color, con su nombre al final de la línea :: Correcto. Se ve su camino y el rango de los otros.
- Veinte colores con leyenda :: No se encuentra Loreto.
- Veinte gráficos pequeños :: Sirve para mirar a todas. Aquí la pregunta es sobre una.
:::
:::pista
¿Cuántas líneas necesita distinguir el lector?
:::
:::solución
Las grises no llevan nombre. Si una de ellas importa, por ejemplo San Martín, se escribe su nombre también.
:::
### Orden de los paneles
¿En qué orden se ponen 12 gráficos de provincias en un informe sobre mejora?
:::opciones
- De la que más mejoró a la que menos :: Correcto. El orden ya cuenta el resultado.
- Alfabético, para encontrarlas rápido :: En una tabla de consulta, sí. En una figura, el patrón se pierde.
- En el orden en que vienen en la base :: Es el orden de nadie.
:::
:::pista
¿Qué pregunta responde el informe?
:::
:::solución
Si las provincias tienen un orden propio, como la costa de norte a sur, y el patrón va por ahí, ese orden gana.
:::

## Cuándo no vale
- **Si hay dos o tres grupos,** todas las líneas en un solo gráfico se comparan mejor.
- **Si hay que comparar valores exactos** entre paneles lejanos. Las líneas de referencia iguales ayudan un poco. Una tabla ayuda más.
- **Con grupos de pocos casos,** cada línea salta por azar y el lector ve historias donde no las hay. Se agrega el margen.

## En R
```r
set.seed(3); d <- data.frame(region = rep(LETTERS[1:9], each = 6), ano = 2021:2026)
d$y <- 80 + 2 * as.integer(factor(d$region)) / 3 + round(rnorm(54), 1)
op <- par(mfrow = c(3, 3), mar = c(2, 2, 2, 1))
for (r in unique(d$region)) with(d[d$region == r, ], plot(ano, y, type = "l", ylim = range(d$y), main = r))
par(op)
```
En `ggplot2`, `facet_wrap(~ region)`. La opción `scales = "free_y"` es la que da ejes distintos.

## Para el informe
"Cada gráfico es una región. Todos tienen la misma escala y están ordenados de mayor a menor mejora."

## Dónde leerlo
<a href="https://clauswilke.com/dataviz/multi-panel-figures.html" target="_blank" rel="noreferrer">Fundamentals of Data Visualization, capítulo 21</a>, de Claus Wilke, en inglés: gráficos repetidos y figuras compuestas. La <a href="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts" target="_blank" rel="noreferrer">guía del gobierno británico</a> aconseja no pasar de cuatro líneas.
