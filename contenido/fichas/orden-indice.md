---
en: ranking robustness, uncertainty analysis of a composite index
simbolos: []
alias: [robustez de un ranking, ranking, orden de distritos, sensibilidad a los pesos, incertidumbre de un ranking, puesto en el ranking, uncertainty analysis]
preguntas: ["¿El ranking cambia si cambio los pesos?", "¿El puesto 14 es de verdad mejor que el 17?"]
respuesta: "Se calcula el índice muchas veces, con todas las decisiones razonables, y se mira entre qué puestos se mueve cada distrito. Ese rango dice cuánto creerle al orden."
formula: |
  $$\n{1}{0.1+0.8w}=\n{2}{0.8-0.5w}$$
  1 arriba | índice del distrito A con peso $w$
  2 abajo | índice del distrito C
  lee | cero punto uno más cero punto ocho por doble ve es igual a cero punto ocho menos cero punto cinco por doble ve.
figura: orden-indice
confunde:
  - [sensibilidad-supuestos, "Es la misma idea, aplicada a un orden. Aquí no importa cuánto cambia el número, sino si cambia quién queda antes."]
  - [distritos-chicos, "Ahí el orden cambia por el azar de la muestra. Aquí, por las decisiones de quien arma el índice. En una encuesta pasan las dos cosas."]
---
## La idea
Un ranking se lee como un hecho: "estamos en el puesto 14". Detrás hay pesos, una escala y una forma de combinar que se pudieron elegir de otro modo. Si con otra elección igual de razonable el puesto sería 6 o 25, el 14 no significa nada.

**Cómo se revisa:**

1. Se anotan las decisiones que alguien razonable habría tomado distinto.
1. Se recalcula el índice con cada combinación. Los pesos se pueden sortear dentro de un rango.
1. Para cada distrito se guarda el puesto que le tocó cada vez.
1. Se publica el puesto con su rango: "14, entre 11 y 19".

Lo que casi siempre aparece es que **los primeros y los últimos se quedan en su sitio y los del medio se mezclan.** Suele bastar con informar grupos: altos, medios y bajos.

## Un ejemplo resuelto
Cuatro distritos con dos indicadores ya en escala de 0 a 1. El peso del primero es $w$ y el del segundo, $1-w$.

| | Indicador 1 | Indicador 2 | $w=0.3$ | $w=0.5$ | $w=0.7$ |
|:--|--:|--:|--:|--:|--:|
| A | 0.9 | 0.1 | 0.34 | 0.50 | **0.66** |
| B | 0.5 | 0.5 | 0.50 | 0.50 | 0.50 |
| C | 0.3 | 0.8 | **0.65** | **0.55** | 0.45 |
| D | 0.6 | 0.3 | 0.39 | 0.45 | 0.51 |

El distrito C es el primero con 0.3 y con 0.5, y el último con 0.7. ¿Desde qué peso le gana A?
:::anota
$$\n{1}{0.1+0.8w}=\n{2}{0.8-0.5w}\;\Rightarrow\;w=\frac{0.7}{1.3}=\n{3}{0.54}$$
1 abajo | índice de A
2 arriba | índice de C
3 abajo | un peso muy cercano a la mitad
:::
Con 0.50 gana C y con 0.54 empatan. Nadie puede defender que el peso sea 0.50 y no 0.55. **Entre A y C no hay un ganador:** son distritos buenos en cosas distintas.

## Problemas
### Peso en que cambia el orden
El distrito X tiene 0.8 y 0.2 en dos indicadores. El distrito Y, 0.4 y 0.5. ¿Desde qué peso del primer indicador X supera a Y?
:::respuesta 0.429 0.002
Correcto.
:::
:::si 0.571
Ese es el peso del segundo indicador. Falta restarlo de 1.
:::
:::si 0.75
Dividiste 0.3 entre 0.4. Falta sumar lo que Y pierde en el segundo indicador al subir el peso del primero.
:::
:::pista
$0.2+0.6w=0.5-0.1w$.
:::
:::solución
$0.7w=0.3$, así que $w=0.429$.
:::
### Veces entre los tres primeros
En 1000 cálculos con pesos sorteados, un distrito quedó 620 veces entre los tres primeros. El resto, más abajo. ¿En qué porcentaje de los cálculos **no** estuvo entre los tres?
:::respuesta 38 %
Correcto. Decir que "está entre los tres mejores" es arriesgado.
:::
:::si 62
Esa es la parte en que sí estuvo.
:::
:::pista
Lo que falta para 1000.
:::
:::solución
$380/1000=38\,\%$.
:::
### Dos puestos cercanos
Un distrito está en el puesto 14, entre 9 y 21. Otro está en el 17, entre 10 y 22. ¿Qué se puede decir?
:::opciones
- Que están en el mismo grupo :: Correcto. Sus rangos se pisan casi del todo.
- Que el primero es mejor por tres puestos :: Con otros pesos razonables el orden se da vuelta.
- Que el índice no sirve :: Sirve para separar grupos. No para distinguir vecinos.
:::
:::pista
¿Cuánto se superponen los rangos?
:::
:::solución
Se informan en el mismo grupo. Si hay dinero en juego, un corte entre el puesto 15 y el 16 necesita otra justificación.
:::

## Cuándo no vale
- **Solo prueba las decisiones que se pusieron en la lista.** Si el índice mide otra cosa, el rango sale angosto y sigue mal. Eso es [[validez]].
- **Los pesos sorteados entre 0 y 1** exageran. Se sortean cerca de los que alguien defendería.
- **Si los datos vienen de una encuesta,** se suma el error de la muestra. El rango real es más ancho.

## En R
```r
z <- rbind(A = c(.9, .1), B = c(.5, .5), C = c(.3, .8), D = c(.6, .3))
puesto <- function(w) rank(-z %*% c(w, 1 - w), ties.method = "min")
sapply(c(0.3, 0.5, 0.7), puesto)                     # una columna por peso
set.seed(1); P <- replicate(5000, puesto(runif(1, 0.3, 0.7)))
apply(P, 1, range)                                   # el rango de puestos de cada uno
```

## Para el informe
"El orden se recalculó con 5000 combinaciones de pesos. Los tres primeros distritos se mantienen. Entre los puestos 8 y 30 el orden cambia, así que se presentan como un solo grupo."

## Dónde leerlo
El paso de robustez del <a href="https://knowledge-for-policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf" target="_blank" rel="noreferrer">manual de la OCDE y la Comisión Europea</a> recomienda publicar los puestos con sus límites. En inglés.
