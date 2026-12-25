---
en: validity of maternal recall, population-level bias
simbolos: []
alias: [atención del parto según la madre, validez de la respuesta, recuerdo del parto, calidad de la atención materna, maternal recall validity]
preguntas: ["¿Puedo preguntarle a la madre qué le hicieron en el parto?", "¿Qué partes de la atención recuerda bien?"]
respuesta: "Una madre recuerda bien lo que fue grande, como una cesárea, y mal los detalles, como el lavado de manos. Antes de usar la pregunta se compara con lo observado."
formula: |
  $$I=\frac{\n{1}{d}}{\n{2}{v}}$$
  1 arriba | porcentaje que lo cuenta
  2 abajo | porcentaje que se vio
  lee | la inflación es lo que cuentan las madres, dividido entre lo que se observó.
figura: recuerdo-parto
confunde:
  - [recuerdo, "**\"Pasó hace un mes: se acuerda de todo.\"** Es falso si nunca lo supo. En la otra ficha el tiempo borra. Aquí muchas veces no hubo qué guardar: estaba con dolor, nadie le explicó o no lo vio."]
---
## La idea
Una encuesta pregunta a mil madres: "¿se lavaron las manos antes de atenderla?, ¿le pusieron una inyección después del parto?, ¿le pusieron al bebé sobre el pecho enseguida?". Sale barato y da cifras por región. **¿Son ciertas?**

**En Kenia se comprobó.** En dos hospitales, personas preparadas observaron los partos. Al año siguiente se entrevistó en casa a 515 de esas madres. De 38 preguntas, solo **cuatro** pasaron las tres pruebas:

- hubo alguien acompañándola,
- cesárea,
- corte en el parto,
- bebé de menos de 2500 gramos.

**Las que peor salieron** fueron el lavado de manos, el primer examen y lo que pasó en los minutos después del parto. "Enseguida" quería decir cosas distintas para cada una.

**Hay dos maneras de fallar:**
- **En el total.** El 60 % lo recibió y el 84 % dice que sí.
- **En cada persona.** El total coincide, y quienes dicen que sí no son las que lo recibieron. Sirve para el promedio, y engaña al comparar grupos.

## Un ejemplo resuelto
Son datos inventados. Se observan 100 partos y después se pregunta por el lavado de manos:

| | Dice que sí | Dice que no | Total |
|---|--:|--:|--:|
| Se lavaron | 54 | 6 | 60 |
| No se lavaron | 30 | 10 | 40 |

:::anota
$$\frac{\n{1}{84}}{\n{2}{60}}=1.4\qquad\n{3}{\frac{54}{60}}=90\,\%\qquad\n{4}{\frac{10}{40}}=25\,\%$$
1 arriba | dicen que sí
2 abajo | se vio
3 arriba | aciertos cuando pasó
4 abajo | aciertos cuando no pasó
:::
**Casi todas dicen que sí, haya pasado o no.** El promedio de los dos aciertos es 57.5 %, y una moneda daría 50. **Esta pregunta se quita,** y el lavado de manos se observa.

## Problemas
### Inflación de una pregunta
Se observó que al 40 % de los bebés los pusieron sobre el pecho enseguida. Las madres dicen 70 %. ¿Cuál es la inflación?
:::respuesta 1.75
Correcto.
:::
:::si 30
Esos son los puntos de diferencia.
:::
:::si 0.57
Dividiste al revés.
:::
:::pista
$70/40$.
:::
:::solución
$$\frac{70}{40}=1.75$$
:::
### Aciertos en los dos lados
En una pregunta, aciertan 80 % de las que lo recibieron y 60 % de las que no. ¿Cuál es el promedio de los dos?
:::respuesta 70
Correcto. En ese estudio se pedía al menos 60.
:::
:::si 48
Multiplicaste.
:::
:::si 140
Falta dividir entre dos.
:::
:::pista
$(80+60)/2$.
:::
:::solución
$$\frac{80+60}{2}=70\,\%$$
:::
### Indicador de una región
Un proyecto quiere medir si mejora la atención del parto en doce hospitales. ¿Qué usa?
:::opciones
- Observación en una muestra de partos, y a las madres para el trato, la espera y la cesárea :: Correcto. A cada fuente se le pide lo que puede saber.
- Una encuesta a madres con las 38 preguntas :: La mayoría no refleja lo que pasó.
- Las historias clínicas solamente :: Dicen lo que se anotó. El trato y la espera no están.
:::
:::pista
¿Quién puede ver cada cosa?
:::
:::solución
La primera. Con la observación también hay un problema: quien sabe que lo miran se porta mejor.
:::

## Cuándo no vale
- **Decir que las madres no saben.** De cómo la trataron, nadie sabe más que ella.
- **Llevar esos resultados a otro lugar.** Dos hospitales de Kenia no son una comunidad de Puno. Se prueba con las palabras de aquí.
- **Corregir el total con la inflación.** Cambia entre lugares y entre años.

## En R
```r
t <- matrix(c(54, 30, 6, 10), 2, dimnames = list(visto = c("sí", "no"), dice = c("sí", "no")))
sum(t[, "sí"]) / sum(t["sí", ])                                # 1.4
bien <- c(t["sí", "sí"] / sum(t["sí", ]), t["no", "no"] / sum(t["no", ]))
100 * c(bien, mean(bien))                                      # 90.0 25.0 57.5
```

## Para el informe
:::anota
"{1:El 29 % de los partos fue por cesárea, según las madres}, {2:dato que en estudios de validación coincide con lo observado}. {3:El lavado de manos no se reporta porque las madres no pueden verlo}."
1 arriba | lo que sí se puede preguntar
2 abajo | por qué se confía
3 abajo | lo que se dejó fuera
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5012235" target="_blank" rel="noreferrer">Estudio de validez en Kenia, 2016</a>, abierto, en inglés. Las 38 preguntas y cuáles pasaron.
