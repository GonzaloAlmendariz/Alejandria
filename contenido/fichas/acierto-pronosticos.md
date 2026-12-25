---
en: Brier score, calibration, forecast skill
simbolos: ["p_i", "y_i", "\\text{BS}"]
alias: [puntaje de Brier, Brier, calibración, pronóstico de probabilidad, evaluar pronósticos, Brier score, skill score]
preguntas: ["Dije 70 % y no ocurrió. ¿Me equivoqué?", "¿Cómo comparo a dos personas que hacen pronósticos?"]
respuesta: "Un pronóstico de 70 % no se juzga con un caso. Con muchos se mira si ocurrió 7 de cada 10 veces y qué tan lejos estuvo cada uno."
formula: |
  $$\text{BS}=\frac1n\sum_i(\n{1}{p_i}-\n{2}{y_i})^2$$
  1 arriba | la probabilidad que diste
  2 abajo | 1 si ocurrió, 0 si no
  lee | el puntaje de Brier es el promedio de los cuadrados de la probabilidad menos lo que ocurrió.
figura: acierto-pronosticos
calculadora: acierto-pronosticos
confunde:
  - [error-pronostico, "Ahí se pronostica una cantidad, como las ventas del mes. Aquí, la probabilidad de que algo ocurra."]
  - [clasificacion, "Ahí se responde sí o no. Aquí importa también qué tan seguro estabas."]
---
## La idea
Dijiste que había 70 % de probabilidad de ganar una licitación y se perdió. No es un error: 3 de cada 10 veces tenía que pasar. Para saber si pronosticas bien hacen falta muchos casos y dos preguntas:

- **¿Coincide con lo que pasa?** De todas las veces que dijiste 70 %, ¿ocurrió cerca de 70 %? Si es así, estás bien **calibrado**.
- **¿Distingue?** Quien dice siempre 30 %, porque ganan 3 de cada 10, está calibrado y no ayuda en nada. Sirve quien dice 80 % en unas y 5 % en otras, y acierta.

El **puntaje de Brier** junta las dos en un número. Es el promedio de los errores al cuadrado. Vale 0 si siempre acertaste con total seguridad. **Menor es mejor.**

**Premia la honestidad.** Si crees que la probabilidad es 60 %, el puntaje que esperas es el mejor cuando dices 60 %. Exagerar para parecer seguro empeora el promedio.

## Un ejemplo resuelto
Cuatro pronósticos sobre licitaciones, inventados:

| | Dijiste | Ocurrió | Error al cuadrado |
|--:|--:|--:|--:|
| 1 | 0.9 | sí | 0.01 |
| 2 | 0.7 | sí | 0.09 |
| 3 | 0.6 | no | 0.36 |
| 4 | 0.2 | no | 0.04 |

:::anota
$$\text{BS}=\frac{0.01+0.09+\n{1}{0.36}+0.04}{4}=\n{2}{0.125}$$
1 arriba | dijo 60 % y no ocurrió
2 abajo | decir siempre 50 % da 0.25
:::

**Contra qué se compara.** Solo tiene sentido frente a algo simple, como decir siempre el porcentaje habitual. Se resume así:
:::anota
$$\text{mejora}=1-\frac{\n{1}{0.125}}{\n{2}{0.25}}=50\,\%$$
1 arriba | tus pronósticos
2 abajo | aquí ganaron 2 de 4: decir siempre 50 %
:::

## Problemas
### Puntaje de dos pronósticos
Dijiste 0.8 y ocurrió. Dijiste 0.4 y no ocurrió. ¿Cuál es tu puntaje de Brier?
:::respuesta 0.10 0.002
Correcto.
:::
:::si 0.3
Promediaste los errores sin elevarlos al cuadrado.
:::
:::si 0.2
Sumaste los dos cuadrados. Falta dividir entre 2.
:::
:::pista
Los errores son 0.2 y 0.4.
:::
:::solución
$(0.04+0.16)/2=0.10$.
:::
### Mejora sobre lo habitual
Un evento ocurre el 20 % de las veces. Decir siempre 20 % da un puntaje de 0.16. Un modelo obtiene 0.12. ¿Qué porcentaje mejora?
:::respuesta 25 % 0.1
Correcto.
:::
:::si 75
Esa es la parte del error que queda.
:::
:::si 4
Restaste los puntajes. Falta compararlo con el 0.16 de partida.
:::
:::pista
$1-0.12/0.16$.
:::
:::solución
$1-0.75=0.25$. El 0.12 parece bueno por sí solo, y decir siempre lo mismo ya daba 0.16.
:::
### Un solo caso
Una consultora dijo que el candidato A tenía 70 % de ganar y perdió. Otra dijo 55 % y se presenta como más precisa. ¿Qué se puede decir?
:::opciones
- Casi nada: hay que comparar muchos pronósticos de las dos :: Correcto. Con uno solo, quien dijo 55 % tuvo menos error por poco, y pudo ser suerte.
- Que la primera se equivocó :: Había dicho que perdía 3 de cada 10 veces.
- Que la segunda es mejor :: En ese caso quedó más cerca. En los demás no se sabe.
:::
:::pista
¿Qué pasaría si las dos hicieran 50 pronósticos?
:::
:::solución
La primera. Por eso conviene anotar los pronósticos con fecha y volver a mirarlos cada año.
:::

## Cuándo no vale
- **Con pocos pronósticos** el puntaje varía mucho. Con eventos raros hacen falta cientos, y a veces más de mil.
- **No se comparan puntajes de preguntas distintas.** Acertar si mañana sale el sol es más fácil que acertar una elección.
- **Con eventos muy raros,** decir siempre 0 % saca un puntaje excelente y no avisa nunca.
- **Para corregir un modelo que exagera,** está [[calibrar-modelo]].

## En R
```r
p <- c(.9, .7, .6, .2); y <- c(1, 1, 0, 0); bs <- mean((p - y)^2); c(bs, 1 - bs / mean((mean(y) - y)^2))   # 0.125 y 0.5
esperado <- function(dices, real) real * (dices - 1)^2 + (1 - real) * dices^2; esperado(c(.5, .6, .9), .6)   # 0.25, 0.24 y 0.33
```

## Para el informe
"De 40 pronósticos hechos desde 2024, los de 'probable' ocurrieron en 13 de 19 casos. El puntaje de Brier es 0.17. Decir siempre el porcentaje habitual daría 0.23."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Brier_score" target="_blank" rel="noreferrer">Wikipedia</a>, en inglés, explica cómo se separa el puntaje en calibración y capacidad de distinguir, y en qué casos falla.
