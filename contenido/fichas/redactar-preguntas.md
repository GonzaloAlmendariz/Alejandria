---
en: multiple-choice item writing
simbolos: []
alias: [redactar preguntas de una prueba, preguntas de opción múltiple, opción múltiple, ítems de selección, distractores, reglas para redactar ítems, item writing, elaborar una prueba]
preguntas: ["¿Cómo escribo una buena pregunta de opción múltiple?", "¿Cuántas opciones debe tener cada pregunta?"]
respuesta: "Una pregunta mide una sola cosa, se entiende sin leer las opciones y tiene errores creíbles. Tres opciones suelen bastar."
confunde:
  - [analisis-items, "Allí se revisan las preguntas con los datos de un piloto. Aquí, antes de aplicarlas."]
  - [redaccion, "Allí son preguntas de encuesta, que no tienen respuesta correcta. En una prueba, además, cada error debe enseñar algo."]
---
## La idea
Una mala pregunta de una prueba la acierta quien no sabe, o la falla quien sabe. Casi siempre es por cómo está escrita.

| Problema | Por qué falla | Cómo se corrige |
|:--|:--|:--|
| La opción correcta es la más larga | Quien no sabe la elige | Todas de largo parecido |
| "Todas las anteriores" | Con reconocer dos, ya se sabe | Se quita |
| "¿Cuál **no** es falsa?" | Mide lectura, no el tema | Se pregunta en positivo |
| Una opción absurda | Nadie la marca y no cuenta | Se usa un error que los alumnos cometen |
| "Siempre", "nunca" en una opción | Quien no sabe la descarta | Se quitan esas palabras |
| La pregunta 8 da la respuesta de la 5 | Se acierta sin saber | Preguntas independientes |

**Una prueba rápida:** tapa las opciones. Si la pregunta se puede contestar así, el enunciado está completo.

**Tres opciones suelen bastar.** Es lo que concluyen las revisiones de la investigación: la correcta y dos errores creíbles. La cuarta casi nunca la marca alguien, y leerla quita tiempo para más preguntas.

**De dónde salen los errores creíbles.** De respuestas abiertas de alumnos parecidos. Cada opción equivocada debe corresponder a una manera concreta de equivocarse.

## Un ejemplo resuelto
Una pregunta con varios problemas:

> En relación con el promedio, es falso que:
> A. No es sensible a valores extremos.
> B. Se calcula sumando todos los valores observados en la muestra y dividiendo entre la cantidad de observaciones.
> C. Siempre es un número entero.
> D. A y C.

El enunciado no pregunta nada. Hay una negación sobre otra, B es la más larga, y D depende de las demás. Además, A y C son falsas.

**Corregida:**

> En una oficina hay cinco sueldos: 1000, 1000, 1200, 1300 y 9000 soles. ¿Cuál describe mejor lo que gana una persona típica?
> A. 1200, la mediana
> B. 2700, el promedio
> C. 9000, el máximo

Ahora hay una situación, una sola pregunta y dos errores conocidos: usar el promedio aunque haya un valor extremo y confundir lo típico con lo más alto.

## Problemas
### Aciertos sin saber nada
Una prueba tiene 24 preguntas de tres opciones. ¿Cuántas acierta, en promedio, quien contesta todo al azar?
:::respuesta 8 0
Correcto.
:::
:::si 6
Eso sería con cuatro opciones.
:::
:::pista
Acierta una de cada tres.
:::
:::solución
$24/3=8$. Quien saca 8 no sabe "la tercera parte". Por eso el puntaje se lee contra lo que da el azar.
:::
### Tiempo de una opción
Leer el enunciado toma 12 segundos y cada opción, otros 12. La prueba dura 40 minutos. ¿Cuántas preguntas más caben con tres opciones que con cuatro?
:::respuesta 10 0 preguntas
Correcto.
:::
:::si 50
Esas son las que caben con tres opciones. Falta restar las de cuatro.
:::
:::pista
Con cuatro opciones, 60 segundos por pregunta. Con tres, 48.
:::
:::solución
Hay 2400 segundos: $2400/48=50$ y $2400/60=40$. Más preguntas hacen la prueba más fiable: [[fiabilidad]].
:::
### Pregunta que conviene cambiar
¿Cuál de estas preguntas de ciencias hay que corregir primero?
:::opciones
- "El agua: A. hierve; B. se congela a 0 °C a nivel del mar, por lo que en invierno...; C. pesa" :: Correcto. El enunciado no pregunta nada y la opción correcta es la única larga.
- "¿A qué temperatura se congela el agua a nivel del mar? A. 0 °C; B. 32 °C; C. 100 °C" :: Está bien. Los dos errores son conocidos: la cifra en grados Fahrenheit y la del hervor.
- "Un vaso con hielo se deja al sol. ¿Qué le pasa al agua que queda? A. Sube de temperatura; B. Baja; C. Sigue igual mientras haya hielo" :: Está bien. Es difícil, y eso no es un defecto.
:::
:::pista
Tapa las opciones y trata de contestar.
:::
:::solución
Una pregunta difícil no es una mala pregunta. Lo malo es que se acierte o se falle por razones ajenas al tema.
:::

## Cuándo no vale
- **No todo se puede preguntar así.** Escribir un texto, medir con una regla o defender una idea se evalúa haciéndolo.
- **Con dos errores creíbles y uno más que también lo es,** cuatro opciones están bien. El número no es una regla fija.
- **Las reglas no reemplazan el piloto.** Una pregunta bien escrita puede fallar por una palabra que en esa zona significa otra cosa.
- **"Ninguna de las anteriores"** se usa con cuidado: quien la marca pudo tener en mente otra respuesta equivocada.

## En R
```r
24 / 3                                # aciertos esperados al azar
1 - pbinom(11, 24, 1 / 3)             # 0.068: llega a 12 de 24 sin saber nada
2400 / c(cuatro = 60, tres = 48)      # 40 y 50 preguntas
```

## Para el informe
"La prueba tiene 30 preguntas de tres opciones. Las opciones equivocadas salieron de respuestas abiertas de 80 alumnos de otra región."

## Dónde leerlo
Las <a href="https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html" target="_blank" rel="noreferrer">reglas de Haladyna, Downing y Rodríguez</a> están resumidas en español. Sobre las tres opciones hay una <a href="https://u.osu.edu/cvmofficeofteachingandlearning/2018/02/02/how-many-options-should-a-multiple-choice-question-have-maybe-just-3/" target="_blank" rel="noreferrer">nota de la Universidad Estatal de Ohio</a>, en inglés.
