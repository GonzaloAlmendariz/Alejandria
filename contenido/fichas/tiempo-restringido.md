---
en: restricted mean survival time, RMST
simbolos: []
alias: [tiempo medio restringido, RMST, restricted mean survival time, área bajo la curva de supervivencia, meses ganados]
preguntas: ["¿Cuántos meses más se quedan con el programa?", "¿Qué informo si las curvas se cruzan?"]
respuesta: "Es el área debajo de la curva hasta un plazo. Dice cuántos meses, en promedio, duró cada persona dentro de ese plazo."
formula: |
  $$\n{1}{4}\cdot1+\n{2}{4\cdot0.8}+\n{3}{4\cdot0.6}=9.6$$
  1 abajo | cuatro meses en que siguen todos
  2 arriba | cuatro meses en que sigue el 80 %
  3 abajo | cuatro meses en que sigue el 60 %
  lee | cuatro por uno, más cuatro por cero punto ocho, más cuatro por cero punto seis, son nueve punto seis meses.
figura: tiempo-restringido
confunde:
  - [cox, "La razón de ritmos no se traduce a meses. Esta medida ya está en meses."]
  - [centro, "La mediana de duración es el mes en que queda la mitad. A veces la curva nunca baja hasta ahí y no se puede calcular."]
---
## La idea
El promedio de duración no se puede calcular si algunas personas siguen adentro: todavía no se sabe cuánto durarán. **Sí se puede calcular cuánto duraron dentro de un plazo,** por ejemplo un año.

Ese promedio es el área debajo de la [[supervivencia|curva de los que siguen]]. Cada mes aporta la parte de la gente que seguía en él. Si todos siguieran el año entero, el área sería 12.
:::anota
$$\text{promedio}=\sum\n{1}{\text{meses del tramo}}\cdot\n{2}{\text{parte que sigue}}$$
1 arriba | el ancho de cada escalón
2 abajo | la altura del escalón
:::

**La diferencia entre dos grupos se lee sola:** "con tutor se quedaron 4 meses más, en promedio, durante el primer año". No supone que el efecto sea parejo en el tiempo.

## Un ejemplo resuelto
Son los datos inventados de [[comparar-curvas]]. Con tutor salen personas en los meses 4 y 8. Sin tutor, en los meses 2, 3, 5 y 6.

| Sin tutor, entre los meses | Ancho | Parte que sigue | Área |
|:--|--:|--:|--:|
| 0 y 2 | 2 | 1.0 | 2.0 |
| 2 y 3 | 1 | 0.8 | 0.8 |
| 3 y 5 | 2 | 0.6 | 1.2 |
| 5 y 6 | 1 | 0.4 | 0.4 |
| 6 y 12 | 6 | 0.2 | 1.2 |

Suma 5.6 meses. Con tutor son 9.6.
:::anota
$$\n{1}{9.6}-\n{2}{5.6}=4.0$$
1 arriba | meses con tutor, de 12
2 abajo | meses sin tutor, de 12
:::

**El plazo es parte del resultado.** Con un plazo de 6 meses los promedios serían 5.6 y 4.4, y la diferencia, 1.2. Por eso se elige antes de ver las curvas, y se escribe siempre.

## Problemas
### Área de tres escalones
Siguen todos hasta el mes 2. De ahí al mes 6 sigue el 70 %, y del 6 al 10, el 50 %. ¿Cuántos meses duraron en promedio, en un plazo de 10?
:::respuesta 6.8 0.01 meses
Correcto.
:::
:::si 5
Usaste solo la parte que sigue al final.
:::
:::si 7.33
Promediaste las tres alturas. Los escalones no tienen el mismo ancho.
:::
:::pista
$2\cdot1+4\cdot0.7+4\cdot0.5$.
:::
:::solución
$2+2.8+2=6.8$ meses.
:::
### Tiempo perdido
En un plazo de 24 meses, el promedio con programa es 18 y sin programa es 15. El tiempo perdido es lo que falta para 24. ¿Cuánto vale el tiempo perdido con programa dividido entre el tiempo perdido sin programa?
:::respuesta 0.667 0.005
Correcto. Se pierde un tercio menos.
:::
:::si 1.2
Esa es la razón de los tiempos ganados.
:::
:::si 0.833
Dividiste 15 entre 18. Falta restar cada uno de 24.
:::
:::pista
$(24-18)/(24-15)$.
:::
:::solución
$6/9=0.667$. Con los mismos datos, la razón del tiempo ganado es 1.2. Son dos lecturas válidas, y hay que decir cuál se usa.
:::
### Elección del plazo
Un equipo prueba plazos de 6, 12, 18 y 24 meses, e informa el único con diferencia significativa. ¿Qué problema hay?
:::opciones
- Que buscar entre cuatro plazos fabrica hallazgos :: Correcto. Es el problema de [[muchas|hacer muchas comparaciones]].
- Que 24 meses siempre es mejor que 6 :: El mejor plazo depende de la decisión, no del largo.
- Ninguno, porque la medida no tiene supuestos :: Tampoco los tiene el azar. Con cuatro intentos hay más ocasiones de acertar por suerte.
:::
:::pista
¿Cuándo se eligió el plazo?
:::
:::solución
El plazo se escribe en el plan, por un motivo del programa: el año fiscal, la duración del curso. Si se muestran varios, se muestran todos.
:::

## Cuándo no vale
- **Más allá de lo observado.** Si casi nadie fue seguido 24 meses, no se usa ese plazo.
- **No dice qué pasa después.** Dos grupos con igual promedio a 12 meses pueden ir en direcciones distintas.
- **Si quienes se perdieron son distintos,** la curva ya venía mal.

## En R
```r
library(survival)
mes <- c(4, 8, 9, 12, 12,  2, 3, 5, 6, 12)
sale <- c(1, 1, 0, 0, 0,  1, 1, 1, 1, 0)
tutor <- rep(c("si", "no"), each = 5)
k <- survfit(Surv(mes, sale) ~ tutor)
summary(k, rmean = 12)$table[, "rmean"]    # 5.6 sin tutor y 9.6 con tutor
```

## Para el informe
"Durante el primer año, las personas con tutor permanecieron 9.6 meses en promedio, contra 5.6 sin tutor. El plazo de 12 meses se fijó antes de analizar."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5961386" target="_blank" rel="noreferrer">artículo en Annals of Oncology</a> compara esta medida con la razón de ritmos en un ensayo real y discute cómo elegir el plazo. En inglés.
