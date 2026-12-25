---
en: uncertainty in ranks, league tables
simbolos: []
alias: [ranking, tabla de posiciones, league table, puesto de una escuela, incertidumbre de un puesto, ranking de regiones]
preguntas: ["¿Puedo publicar un ranking de escuelas?", "¿Subir del puesto 12 al 8 es una mejora?"]
respuesta: "Un puesto depende del azar mucho más que el promedio del que sale. Cada puesto se publica con su rango posible, o se forman grupos."
figura: puestos-inciertos
confunde:
  - [multinivel, "Acercar cada promedio al general mejora la estimación. El puesto sigue siendo incierto después de hacerlo."]
  - [intervalos-cruzados, "Allí se comparan dos intervalos. En un ranking se comparan todos con todos, y eso agrega error."]
---
## La idea
Un ranking convierte diferencias chicas en puestos enteros. Dos escuelas separadas por medio punto quedan una debajo de la otra, **como si la distancia importara.**

La diferencia mínima que se puede distinguir entre dos grupos con el mismo error es
:::anota
$$\n{1}{1.96}\cdot\n{2}{\sqrt2}\cdot\text{EE}$$
1 abajo | 95 % de confianza
2 abajo | son dos promedios
:::

**Para un gráfico,** se dibuja cada promedio con más y menos $1.39\cdot\text{EE}$. Si dos barras no se tocan, la diferencia se distingue. Con 1.96 se exige de más.

**Para el puesto,** se simula: se sortea un valor posible de cada grupo, se ordenan, y se repite miles de veces. El rango donde cae 95 % de las veces es el intervalo del puesto.

## Un ejemplo resuelto
Ocho escuelas inventadas, todas con error estándar de 3 puntos.

| Escuela | Promedio | Puesto | Rango del puesto |
|:--|--:|--:|:--|
| A | 71 | 1 | 1 a 4 |
| B | 68 | 2 | 1 a 6 |
| C | 66 | 3 | 1 a 7 |
| D | 65 | 4 | 1 a 7 |
| E | 64 | 5 | 2 a 7 |
| F | 62 | 6 | 2 a 8 |
| G | 60 | 7 | 3 a 8 |
| H | 57 | 8 | 5 a 8 |

La diferencia mínima es $1.96\cdot1.414\cdot3=8.3$ puntos. **De los 28 pares posibles, solo 5 la superan.** El cuarto puesto puede ser el primero o el séptimo.

Lo que sí se puede decir es que A está entre las mejores cuatro y H, entre las últimas cuatro. Con eso alcanza para decidir a quién visitar.

## Problemas
### Diferencia mínima
Cada región tiene un error estándar de 2.5 puntos. ¿Cuántos puntos tienen que separar a dos regiones para distinguirlas al 95 %?
:::respuesta 6.93 0.01 puntos
Correcto.
:::
:::si 4.9
Es el margen de una sola región. Al comparar dos, los errores se juntan.
:::
:::pista
$1.96\cdot\sqrt2\cdot2.5$.
:::
:::solución
$4.9\cdot1.414=6.93$.
:::
### Barra para comparar
Si el error estándar es 4, ¿cuánto se dibuja hacia cada lado para que dos barras que no se tocan se distingan al 95 %?
:::respuesta 5.54 0.03 puntos
Correcto.
:::
:::si 7.84
Con esa barra se exige una distancia de 15.7 puntos, cuando bastan 11.1.
:::
:::pista
La mitad de $1.96\cdot\sqrt2\cdot4$.
:::
:::solución
$1.386\cdot4=5.54$.
:::
### Mejora de un puesto
Un hospital pasó del puesto 40 al 25 entre 100. El director lo presenta como un logro. ¿Qué falta?
:::opciones
- Ver cuánto cambió su indicador y el margen de ese cambio :: Correcto. En el medio de una lista, un cambio mínimo mueve muchos puestos.
- Nada, subir 15 puestos es mucho :: En el centro los promedios están apretados y se salta con facilidad.
- Esperar a que llegue al puesto 10 :: El puesto por sí solo no mide cuánto mejoró.
:::
:::pista
¿Dónde están más juntos los promedios?
:::
:::solución
Los que están en el centro suben y bajan más puestos por azar que los de los extremos.
:::

## Cuándo no vale
- **Hay que elegir sí o sí.** En un concurso con un solo ganador se usa el orden, y se decide antes qué hacer con los empates.
- **Los alumnos son distintos.** Un ranking de promedios ordena en parte a quién recibe cada escuela. Se ajusta antes por el punto de partida.
- **Se predice lo que viene.** Los resultados de hoy son de alumnos que ya pasaron. Para una familia que elige escuela, la incertidumbre es mayor.

## En R
```r
prom <- c(71, 68, 66, 65, 64, 62, 60, 57); ee <- 3
d <- abs(outer(prom, prom, "-")); sum(d[lower.tri(d)] > 1.96 * sqrt(2) * ee)   # 5 de 28 pares
set.seed(4)
r <- replicate(20000, rank(-rnorm(8, prom, ee)))
apply(r, 1, quantile, c(0.025, 0.975))     # el rango del puesto de cada escuela
round(1.96 / sqrt(2), 2)                   # 1.39
```

## Para el informe
"Las escuelas se presentan en tres grupos y no en una lista de puestos. Con el margen de estos datos, solo 5 de los 28 pares se pueden distinguir."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC28567" target="_blank" rel="noreferrer">estudio de 52 clínicas británicas</a> simuló sus puestos y halló que muy pocas se podían ubicar con seguridad. Harvey Goldstein y David Spiegelhalter detallan los <a href="https://www.bristol.ac.uk/media-library/sites/cmm/migrated/documents/limitations-of-league-tables.pdf" target="_blank" rel="noreferrer">límites de estas tablas</a>. En inglés.
