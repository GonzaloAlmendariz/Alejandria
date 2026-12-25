---
en: p chart
simbolos: []
alias: [gráfico p, p chart, límites de un porcentaje, gráfico de control de porcentajes, límites que cambian con el tamaño]
preguntas: ["Un mes hubo pocos casos y el porcentaje se disparó. ¿Es grave?", "¿Cómo pongo límites a un porcentaje?"]
respuesta: "Cada mes tiene sus propios límites, según cuántos casos hubo. Con pocos son anchos y con muchos, angostos. Así un mes chico no parece un desastre."
figura: grafico-porcentaje
confunde:
  - [grafico-control, "Calcula los límites con los cambios de un mes a otro, y salen iguales para todos. Aquí salen del número de casos."]
  - [distritos-chicos, "La misma idea con lugares en vez de meses."]
---
## La idea
Un porcentaje sobre 25 casos se mueve mucho más que uno sobre 400. Si los límites fueran iguales para los dos, el mes chico daría alarmas falsas y el grande escondería las verdaderas.

El error del porcentaje de un mes sale de su propio número de casos:
:::anota
$$\n{1}{\bar p}\pm3\sqrt{\frac{\bar p(1-\bar p)}{\n{2}{n_t}}}$$
1 arriba | el porcentaje de todo el periodo
2 abajo | los casos de ese mes
:::

**El centro es el total de casos con el problema entre el total de casos.** No es el promedio de los porcentajes de cada mes: ese le da a un mes de 20 casos el mismo peso que a uno de 300.

**Si el límite de abajo sale negativo, no hay límite de abajo.** Con pocos casos, un mes en cero no es una hazaña.

## Un ejemplo resuelto
En una oficina, el 20 % de los expedientes sale con errores. Son datos inventados.

| Expedientes del mes | Error estándar | De | A |
|--:|--:|--:|--:|
| 25 | 8 | no hay | 44 % |
| 100 | 4 | 8 % | 32 % |
| 400 | 2 | 14 % | 26 % |

:::anota
$$\sqrt{\frac{0.20\cdot0.80}{\n{1}{100}}}=0.04$$
1 abajo | casos del mes
:::

Un mes con 30 % de errores está dentro si hubo 25 o 100 expedientes, y **fuera si hubo 400.** El mismo porcentaje pide reacciones distintas.

## Problemas
### Límite de arriba
El 10 % de las encuestas necesita una corrección. Esta semana se revisaron 100. ¿Cuál es el límite de arriba?
:::respuesta 19 0.05 %
Correcto.
:::
:::si 13
Eso es un solo error estándar. Los límites van a tres.
:::
:::pista
El error estándar es $\sqrt{0.10\cdot0.90/100}=0.03$.
:::
:::solución
$10+3\cdot3=19$ %.
:::
### Centro del gráfico
Tres meses tuvieron 5 errores de 20 casos, 30 de 300 y 10 de 80. ¿Qué porcentaje va en la línea del centro?
:::respuesta 11.25 0.05 %
Correcto.
:::
:::si 15.83
Ese es el promedio de los tres porcentajes. El mes de 20 casos pesa demasiado.
:::
:::pista
Suma todos los errores y todos los casos.
:::
:::solución
$45/400=11.25$ %.
:::
### Mes sin errores
Un equipo tiene 8 % de errores en promedio. En febrero revisó 15 casos y no hubo ninguno. ¿Es una mejora?
:::opciones
- No se sabe: con 15 casos, cero errores ocurre a menudo sin que nada cambie :: Correcto. Pasa el 29 % de las veces.
- Sí, porque llegó al mínimo posible :: Con tan pocos casos, el mínimo es fácil de alcanzar.
- Sí, porque quedó por debajo del límite inferior :: El límite de abajo sale negativo. No existe.
:::
:::pista
$0.92^{15}$.
:::
:::solución
$0.92^{15}=0.29$. Hace falta juntar varios meses.
:::

## Cuándo no vale
- **Con miles de casos por mes,** los límites salen tan angostos que casi todos los meses quedan fuera: [[limites-muchos-casos]].
- **Con muy pocos,** menos de cinco casos esperados con el problema, la cuenta falla. Es mejor contar los [[dias-entre-casos|días entre casos]].
- **Si los casos vienen en grupos,** como los de un mismo encuestador, el error es mayor.

## En R
```r
p <- .20; n <- c(25, 100, 400); ee <- sqrt(p * (1 - p) / n)
round(100 * cbind(n / 100, ee, abajo = pmax(0, p - 3 * ee), arriba = p + 3 * ee))
.92^15                                  # 0.29
```

## Para el informe
"En marzo hubo 30 % de expedientes con errores, sobre 400 revisados. Supera el límite de 26 % que se esperaría por azar, así que se buscó la causa."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc332.htm" target="_blank" rel="noreferrer">manual del NIST</a> desarrolla este gráfico con un ejemplo de fábrica. En inglés.
