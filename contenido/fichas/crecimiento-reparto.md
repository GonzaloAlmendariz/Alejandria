---
en: Datt-Ravallion decomposition, growth and redistribution
simbolos: []
alias: [datt ravallion, descomposición de la pobreza, efecto crecimiento, efecto redistribución, shapley, por qué bajó la pobreza]
preguntas: ["¿La pobreza bajó porque el país creció o porque se repartió mejor?", "¿Cómo se parte un cambio en la pobreza?"]
respuesta: "La pobreza baja si todos ganan más o si el ingreso se reparte mejor. Se calcula cuánto habría bajado con solo una de las dos cosas."
formula: |
  $$\n{1}{-15}=\n{2}{-10}+\n{3}{(-5)}$$
  1 arriba | lo que cambió la pobreza, en puntos
  2 abajo | por crecimiento
  3 arriba | por mejor reparto
  lee | menos quince es menos diez por crecimiento y menos cinco por reparto.
figura: crecimiento-reparto
confunde:
  - [kitagawa, "Ahí se parte la diferencia entre dos lugares según su mezcla y sus tasas. Aquí se parte según el promedio y el reparto."]
---
## La idea
Se calculan dos pobrezas que nunca existieron:

- **Solo crecimiento.** Se toman los ingresos de antes y se multiplican todos por lo que creció el promedio. El reparto no cambia.
- **Solo redistribución.** Se toman los ingresos de después y se dividen todos entre ese crecimiento. El promedio queda como antes y el reparto es el nuevo.

Se cuenta la pobreza en cada caso y se compara con la inicial.

**Las dos partes no suman el total.** Queda un sobrante, porque el efecto de una depende de si la otra ya ocurrió. Para repartirlo se calcula cada efecto en los dos órdenes posibles y se promedia. Es el método de **Shapley**.

## Un ejemplo resuelto
Pobreza con cada combinación, con datos inventados:

| | Reparto de antes | Reparto de después |
|:--|--:|--:|
| Promedio de antes | **40 %** | 36 % |
| Promedio de después | 31 % | **25 %** |

La pobreza bajó de 40 a 25: 15 puntos.

| Orden | Crecimiento | Redistribución |
|:--|--:|--:|
| Primero crece, después se reparte | $31-40=-9$ | $25-31=-6$ |
| Primero se reparte, después crece | $25-36=-11$ | $36-40=-4$ |
| **Promedio** | **−10** | **−5** |

:::anota
$$\n{1}{\frac{-9-11}{2}}=-10\qquad\n{2}{\frac{-6-4}{2}}=-5$$
1 abajo | crecimiento, en los dos órdenes
2 arriba | redistribución, en los dos órdenes
:::

Dos tercios de la baja se deben al crecimiento y un tercio al reparto.

**En el Perú,** según el Banco Mundial, el crecimiento explica el 84 % de la baja de la pobreza entre 2004 y 2010. En Argentina, entre 2000 y 2010, pesó más la redistribución.

## Problemas
### Efecto del crecimiento
La pobreza pasó de 50 a 40 %. Con solo crecimiento habría sido 44 %. Con solo redistribución, 47 %. En promedio de los dos órdenes, ¿cuántos puntos bajó por el crecimiento?
:::respuesta 6.5 puntos
Correcto.
:::
:::si 6
Ese es un solo orden: crecer primero. Falta el otro, de 47 a 40.
:::
:::si 7
Ese es un solo orden: crecer después. Falta el otro, de 50 a 44.
:::
:::pista
Crecer primero lleva de 50 a 44. Crecer después lleva de 47 a 40.
:::
:::solución
$(6+7)/2=6.5$. A la redistribución le tocan $(3+4)/2=3.5$. Suman los 10 puntos.
:::
### Parte que se debe al crecimiento
La pobreza bajó 12 puntos y al crecimiento se le atribuyen 9. ¿Qué porcentaje de la baja es?
:::respuesta 75 %
Correcto.
:::
:::si 25
Esa es la parte de la redistribución.
:::
:::si 133.3
Está al revés: se divide la parte entre el total.
:::
:::pista
9 de 12.
:::
:::solución
$9/12=75\,\%$.
:::
### Un porcentaje mayor que 100
En un país, el crecimiento "explica el 113 %" de la baja de la pobreza. ¿Qué quiere decir?
:::opciones
- El reparto empeoró y frenó la baja :: Correcto. Con el mismo reparto, la pobreza habría bajado aun más. A la redistribución le toca −13 %.
- Es un error de cálculo :: Pasa siempre que los dos efectos van en direcciones contrarias.
- El país creció 113 % :: Es la parte de la baja, no el crecimiento del ingreso.
:::
:::pista
Las dos partes suman 100.
:::
:::solución
Si una pasa de 100, la otra es negativa: empujó en contra. En estos casos se entiende mejor en puntos que en porcentajes.
:::

## Cuándo no vale
- **"Crecimiento" es que subió el promedio.** No dice por qué. Una transferencia a los pobres sube también el promedio y cuenta en las dos partes.
- **Describe, no prueba causas.** Nadie sabe qué reparto habría habido sin crecimiento.
- **Si la línea de pobreza cambió** entre los dos años, falta una tercera parte. Se usa la misma línea, en soles de un mismo año.
- **Con cambios chicos,** cada parte lleva su error y puede no distinguirse de cero.

## En R
```r
a <- c(1, 2, 3, 4, 5, 6, 8, 10, 13, 18)              # diez personas, antes
b <- c(2, 4, 5, 6, 6.8, 7.5, 9, 11, 13.5, 19.2)      # después
z <- 5.5; H <- function(x) 100 * mean(x < z); k <- mean(b) / mean(a)
c(H(a), H(a * k), H(b / k), H(b))                    # 50, 40, 40 y 30
mean(c(H(a * k) - H(a), H(b) - H(b / k)))            # -10, crecimiento
mean(c(H(b / k) - H(a), H(b) - H(a * k)))            # -10, redistribución
```

## Para el informe
"La pobreza bajó 15 puntos. De ellos, 10 se asocian al aumento del ingreso promedio y 5 a un reparto menos desigual (descomposición de Shapley)."

## Dónde leerlo
El Banco Mundial aplica el método a 16 países y después parte la baja entre empleo, pensiones y transferencias: <a href="https://documents1.worldbank.org/curated/en/882051468340821632/pdf/wps6414.pdf" target="_blank" rel="noreferrer">estudio de Azevedo y otros</a>, en inglés. De ahí salen las cifras del Perú y de Argentina.
