---
en: X-bar and s charts
simbolos: []
alias: [gráfico de promedios, gráfico de promedio y desviación, X-bar chart, s chart, gráfico X barra, subgrupos racionales, rational subgroups]
preguntas: ["Cada semana reviso cinco casos. ¿Cómo hago el seguimiento?", "El promedio está igual, pero cada caso sale distinto. ¿Cómo lo detecto?"]
respuesta: "Con varios casos por semana se llevan dos gráficos: el promedio y la variación. Uno puede estar bien y el otro no."
confunde:
  - [grafico-control, "Es para un solo dato por mes. Aquí hay varios por semana y su variación se mide directamente."]
  - [anova, "Compara grupos todos a la vez. Aquí los grupos llegan uno por uno, en orden."]
---
## La idea
Si cada semana se miden cinco casos, hay dos cosas que pueden cambiar: **el nivel** y **lo parejo del servicio.** Una espera de 30 minutos en promedio puede ser cinco de 30, o tres de 10 y dos de 60.

**La variación se mide dentro de cada semana,** y con ella se ponen los límites del promedio:
:::anota
$$\bar{\bar x}\pm3\,\frac{\bar s}{\n{1}{c_4}\,\n{2}{\sqrt n}}$$
1 abajo | corrige que $s$ sale algo chica
2 abajo | casos por semana
:::

| Casos por semana | $c_4$ | Límite de arriba para $s$ |
|--:|--:|--:|
| 3 | 0.886 | $2.57\,\bar s$ |
| 4 | 0.921 | $2.27\,\bar s$ |
| 5 | 0.940 | $2.09\,\bar s$ |
| 10 | 0.973 | $1.72\,\bar s$ |

**Primero se mira el gráfico de la variación.** Si no es estable, los límites del promedio no significan nada.

**Cómo se eligen los casos importa más que la fórmula.** Dentro de un grupo deben ir casos hechos en las mismas condiciones. Si se mezclan el turno de mañana y el de noche, la diferencia entre turnos se cuenta como azar y los límites salen tan anchos que no avisan de nada.

## Un ejemplo resuelto
Cinco esperas por semana. El promedio general es 30 minutos y la desviación promedio, 4. Los datos son inventados.
:::anota
$$30\pm3\cdot\frac{\n{1}{4}}{0.940\cdot2.236}=30\pm5.7$$
1 arriba | la variación dentro de la semana
:::

El promedio semanal debería quedar entre 24.3 y 35.7. La desviación, por debajo de 8.4.

La semana siguiente las esperas son 12, 48, 15, 50 y 25. **El promedio es 30, perfecto. La desviación es 18:** fuera del límite. Algo cambió en cómo se reparte la atención, y el promedio lo esconde.

## Problemas
### Ancho de los límites
Se miden 4 casos por turno y la desviación promedio es 6. ¿Cuántos puntos hay del centro al límite del promedio?
:::respuesta 9.8 0.1 puntos
Correcto.
:::
:::si 19.54
Falta dividir entre la raíz de los casos por turno.
:::
:::pista
$3\cdot6/(0.921\cdot2)$.
:::
:::solución
$18/1.843=9.8$.
:::
### Desviación desde el rango
En grupos de 5, el rango promedio (mayor menos menor) es 7. El rango de cinco casos equivale en promedio a 2.326 desviaciones. ¿Cuánto vale la desviación?
:::respuesta 3.01 0.01
Correcto.
:::
:::si 16.28
Se divide entre 2.326. El rango es mayor que la desviación.
:::
:::pista
$7/2.326$.
:::
:::solución
$3.01$. Con pocos casos el rango es casi tan bueno como la desviación, y se calcula de cabeza.
:::
### Grupos mal formados
Un supervisor arma cada grupo con un caso de cada una de sus cinco oficinas, que trabajan muy distinto. Los promedios quedan siempre muy cerca del centro. ¿Por qué?
:::opciones
- Porque la diferencia entre oficinas entra en los límites y los ensancha :: Correcto. Conviene un gráfico por oficina.
- Porque el servicio es muy estable :: Los límites son tan anchos que no se puede saber.
- Porque cinco casos son muy pocos :: Con más casos por oficina seguiría pasando.
:::
:::pista
¿Qué variación hay dentro de cada grupo?
:::
:::solución
Puntos pegados al centro son también una señal: los límites están midiendo otra cosa.
:::

## Cuándo no vale
- **Con un solo caso por periodo,** no hay variación que medir dentro. Se usa el [[grafico-control]].
- **Con datos muy asimétricos y grupos chicos,** el promedio no llega a parecerse a una normal.
- **Si las semanas difieren un poco siempre,** por clima o feriados, los límites calculados dentro de la semana son demasiado angostos.

## En R
```r
c4 <- function(n) sqrt(2 / (n - 1)) * gamma(n / 2) / gamma((n - 1) / 2)
round(c4(c(3, 4, 5, 10)), 3)                       # 0.886, 0.921, 0.940 y 0.973
30 + c(-1, 1) * 3 * 4 / (c4(5) * sqrt(5))          # 24.3 a 35.7
4 * (1 + 3 * sqrt(1 - c4(5)^2) / c4(5))            # 8.4
sd(c(12, 48, 15, 50, 25))                          # 18
```

## Para el informe
"La espera promedio se mantuvo en 30 minutos, pero en la última semana varió entre 12 y 50. La desviación, de 18 minutos, supera el límite de 8.4."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm" target="_blank" rel="noreferrer">manual del NIST</a> da los límites de los dos gráficos y los factores para cada tamaño. En inglés.
