---
en: continuum of resistance, late respondents
simbolos: []
alias: [los que contestan tarde, respondientes tardíos, continuum of resistance, última ola, recordatorios de una encuesta, comparar primeros y últimos]
preguntas: ["¿Se parecen los últimos en contestar a los que nunca contestaron?", "¿Qué hago con las fechas de respuesta?"]
respuesta: "Se comparan los que contestaron pronto con los que necesitaron recordatorios. Si van cambiando, se puede estimar cómo serían los que faltan."
formula: |
  $$\bar y=\sum_k\n{1}{W_k}\,\bar y_k+\n{2}{W_0}\,\n{3}{\bar y_{\text{última}}}$$
  1 abajo | parte de los que contestaron en la etapa $k$
  2 arriba | parte que nunca contestó
  3 abajo | se les pone lo de los últimos
  lee | cada etapa con su parte, y a los que nunca contestaron se les da el valor de los últimos.
figura: respuestas-tardias
confunde:
  - [segunda-visita, "**\"Los últimos en contestar son iguales a los que no contestaron.\"** Es falso como regla. Es un supuesto, y a veces falla. En la otra ficha se vuelve a buscar a una muestra de los que faltan, y no hace falta suponerlo."]
---
## La idea
Una encuesta por correo tiene tres etapas: el envío, un recordatorio y un segundo cuestionario. Los que contestan al final **estuvieron a punto de no contestar.** Quizá se parecen a los que nunca lo hicieron.

**Un caso real.** Una encuesta de Nueva Zelanda sobre alcohol se envió a 4000 personas:

| Contestaron | Parte | Consumo en exceso |
|:--|--:|--:|
| Pronto | 70 % | 18.7 % |
| Con un recordatorio | 19 % | 21.9 % |
| Al final | 11 % | **31.5 %** |

**Hay un camino:** mientras más tarde, más consumo. Los que nunca contestaron podrían tener aún más.

**Pero no todos los que faltan son iguales.** En ese estudio, los últimos se parecían en edad y origen a quienes **nunca fueron hallados**. Los que **se negaron** se parecían más a los primeros.

**Lo mínimo que se hace:** guardar la fecha y la etapa de cada respuesta, y mirar si el resultado cambia de una a otra.

## Un ejemplo resuelto
Son datos inventados. Se invitó a 1000. Usa el servicio:

| | Personas | Usan |
|:--|--:|--:|
| Primera etapa | 300 | 60 % |
| Segunda | 200 | 50 % |
| Tercera | 100 | 40 % |
| Sin respuesta | 400 | ? |

**De los que contestaron,** $\frac{180+100+40}{600}=53$ %.

**Si los que faltan son como los últimos:**
:::anota
$$\frac{180+100+40+\n{1}{160}}{1000}=48\,\%$$
1 arriba | 400 al 40 %
:::
**Si la tendencia sigue,** serían 30 %: $\frac{320+120}{1000}=44$ %. Se informan los tres números. Dicen hacia dónde va el sesgo y cuánto podría ser.

## Problemas
### Valor de los que faltan
Se invitó a 500 personas. En la primera etapa contestaron 200, y 100 dijeron que sí. En la segunda, 100, y 30 dijeron que sí. Si los que faltan son como los de la segunda, ¿qué porcentaje diría que sí en total?
:::respuesta 38 %
Correcto.
:::
:::si 43
Ese es el porcentaje entre los que contestaron.
:::
:::si 40
Promediaste el 50 % y el 30 % sin mirar cuántos son.
:::
:::pista
Faltan 200, y el 30 % son 60.
:::
:::solución
$$\frac{100+30+60}{500}=38\,\%$$
:::
### Etapas iguales
El resultado es 45, 46 y 45 % en las tres etapas. ¿Qué se concluye?
:::opciones
- No hay señal de sesgo por esta vía, aunque no queda descartado :: Correcto. El esfuerzo extra no cambió el resultado. Los que se negaron pueden ser distintos.
- No hay sesgo :: Se vio a los tardíos, y no a los que nunca contestaron.
- Los recordatorios fueron inútiles :: Trajeron más respuestas y permitieron esta comprobación.
:::
:::pista
¿A quién no se vio nunca?
:::
:::solución
La primera.
:::
### Últimos por otra razón
Los últimos contestaron tarde porque su zona recibió la carta dos semanas después. ¿Sirven para representar a los que faltan?
:::opciones
- No, llegaron tarde por el correo y no por falta de ganas :: Correcto. La etapa tiene que medir cuánto costó convencer a la persona.
- Sí, contestaron al final :: El orden solo sirve si se debe a la persona.
- Sí, si son muchos :: Aunque sean muchos, no dicen nada de los que no quieren contestar.
:::
:::pista
¿Por qué contestaron tarde?
:::
:::solución
La primera. Se cuentan los recordatorios que recibió cada uno, y no la fecha.
:::

## Cuándo no vale
- **Los que faltan se negaron.** Pueden parecerse a los primeros, como en el caso de Nueva Zelanda.
- **Hay pocos tardíos.** Con 20 personas, el valor de la última etapa es muy incierto, y se le asigna a toda la gente que falta.
- **Los tardíos contestan peor.** Quien contesta sin ganas puede saltarse preguntas. La diferencia puede ser de calidad.
- **Se puede preguntar algo a los que faltan.** Dos preguntas por teléfono a 50 de ellos valen más que el supuesto.

## En R
```r
n <- c(300, 200, 100); p <- c(60, 50, 40); falta <- 400
total <- function(v) (sum(n * p) + falta * v) / (sum(n) + falta)
round(c(responden = sum(n * p) / sum(n), como_ultimos = total(40), sigue = total(30)), 1)    # 53.3 48.0 44.0
100 * (100 + 30 + 200 * .30) / 500        # 38
```

## Para el informe
:::anota
"El uso baja {1:de 60 % en la primera etapa a 40 % en la última}. Si quienes no contestaron fueran como los últimos, {2:el total sería 48 % y no 53 %}. {3:Es un supuesto, y no se pudo comprobar}."
1 arriba | la tendencia
2 abajo | cuánto movería el resultado
3 abajo | con todas sus letras
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3332039" target="_blank" rel="noreferrer">El estudio de Nueva Zelanda</a>, abierto y en inglés. Las tres etapas, y quiénes se parecen a los que faltan.
