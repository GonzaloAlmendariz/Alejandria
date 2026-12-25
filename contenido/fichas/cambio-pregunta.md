---
en: split-ballot experiment, series break
simbolos: []
alias: [cambio de pregunta, cambiar la redacción en una serie, dos versiones de una pregunta, split ballot, experimento de redacción, quiebre de serie, pregunta nueva y pregunta anterior]
preguntas: ["¿Puedo mejorar una pregunta sin perder la serie?", "¿El salto es real o es por la pregunta?"]
respuesta: "Cambiar una pregunta puede mover el resultado sin que nada haya cambiado. Se hacen las dos versiones a la vez, repartidas por sorteo, y se separa el cambio real."
formula: |
  $$\n{1}{p_{\text{nueva},2}-p_{\text{vieja},1}}=\n{2}{(p_{\text{vieja},2}-p_{\text{vieja},1})}+\n{3}{(p_{\text{nueva},2}-p_{\text{vieja},2})}$$
  1 abajo | salto que se ve
  2 arriba | cambio real
  3 abajo | efecto de la redacción
  lee | el salto que se ve es el cambio con la misma pregunta, más la diferencia entre las dos preguntas en el mismo momento.
figura: cambio-pregunta
confunde:
  - [redaccion, "**\"La pregunta nueva es mejor, así que su resultado se compara con el del año pasado.\"** Es falso. Se estarían comparando dos preguntas. En la otra ficha está cómo redactar bien. Aquí, qué hacer cuando ya hay una serie."]
---
## La idea
Una municipalidad pregunta cada año si la gente está satisfecha con la limpieza. Este año alguien mejora la pregunta, y el porcentaje sube 9 puntos. ¿Mejoró la limpieza o cambió la pregunta?

**Con una sola versión no se puede saber.** El año y la pregunta cambiaron juntos.

**La salida es repartir las dos versiones.** A la mitad de la gente, elegida por sorteo, se le hace la pregunta vieja. A la otra mitad, la nueva. En inglés se llama *split ballot*.

- La vieja de este año contra la vieja del año pasado da el **cambio real**.
- La nueva contra la vieja, las dos de este año, da el **efecto de la redacción**.

El año siguiente ya se usa solo la nueva, y la serie continúa.

**Una palabra pesa mucho.** En enero de 2019, el centro Pew preguntó a la mitad de una muestra si había bastantes *trabajos* en su zona, y a la otra mitad, si había bastantes *buenos trabajos*. Dijeron que sí **60 %** y **48 %**.

## Un ejemplo resuelto
Son datos inventados. El año pasado contestaron 1000 personas. Este año, 600 cada versión.

| | Pregunta vieja | Pregunta nueva |
|:--|--:|--:|
| Año pasado | 52 % | |
| Este año | 49 % | 61 % |

:::anota
$$\n{1}{61-52}=\n{2}{(49-52)}+\n{3}{(61-49)}\quad\Longrightarrow\quad9=-3+12$$
1 arriba | lo que saldría en la noticia
2 abajo | cambio real
3 arriba | la redacción
:::
**La satisfacción no subió.** Todo el salto viene de la pregunta.

El efecto de la redacción tiene un error estándar de 2.9 puntos, y se distingue del azar. El cambio real, de 2.6. Por eso se dice que no hubo cambio claro, y no que bajó.

## Problemas
### Cambio real
El año pasado, 40 % con la pregunta vieja. Este año, 44 % con la vieja y 35 % con la nueva. ¿Cuántos puntos cambió la opinión?
:::respuesta 4 puntos
Correcto. Subió 4, aunque la nueva parezca decir que bajó.
:::
:::si -5
Comparaste la nueva con la vieja del año pasado. Ahí se mezclan el año y la pregunta.
:::
:::si -9
Ese es el efecto de la redacción.
:::
:::pista
¿Qué dos cifras usan la misma pregunta?
:::
:::solución
$$44-40=4$$
La nueva da 9 puntos menos que la vieja en el mismo momento.
:::
### Reparto de las versiones
¿Cómo se decide quién contesta cada versión?
:::opciones
- Por sorteo, persona por persona, dentro de cada zona :: Correcto. Los dos grupos quedan parecidos en todo lo demás.
- La vieja la primera semana y la nueva la segunda :: En la segunda semana contesta quien costó más encontrar, y pudo pasar algo en medio.
- Un encuestador usa la vieja y otro, la nueva :: La diferencia mezclaría la pregunta con quien la hace.
:::
:::pista
¿Qué más cambia, además de la pregunta?
:::
:::solución
La primera. Las tabletas pueden hacer el sorteo solas.
:::
### Serie ya interrumpida
Se cambió la pregunta el año pasado, para todos, sin repartir las versiones. ¿Qué se puede hacer ahora?
:::opciones
- Repartir este año las dos versiones y usar esa diferencia para empalmar :: Correcto. Supone que la redacción pesa hoy lo mismo que cuando se cambió, y eso se dice.
- Borrar los años anteriores :: Se pierde una serie que todavía se puede empalmar.
- Seguir la línea como si nada :: El salto se leería como un cambio de la opinión.
:::
:::pista
¿Todavía se puede hacer la pregunta vieja?
:::
:::solución
La primera. En el gráfico, el año del cambio lleva una marca y una nota.
:::

## Cuándo no vale
- **La muestra queda en la mitad.** El cambio real se mide con menos gente. Si es lo que más importa, la vieja se hace a más de la mitad.
- **El efecto cambia según el grupo.** La palabra nueva puede mover a los jóvenes y no a los mayores. Entonces un solo número no empalma las series por edad.
- **Se cambió algo más.** El orden, el lugar en el cuestionario, el modo o el diseño de la muestra también rompen la serie. Ve [[separar-modo|mezcla de modos]].
- **La diferencia no dice cuál es mejor.** Para eso se hacen [[cognitiva|entrevistas cognitivas]].

## En R
```r
ant <- .52; vieja <- .49; nueva <- .61
100 * c(salto = nueva - ant, real = vieja - ant, redaccion = nueva - vieja)    # 9 -3 12
ee <- function(p, n, q, m) round(100 * sqrt(p * (1 - p) / n + q * (1 - q) / m), 1)
c(real = ee(ant, 1000, vieja, 600), redaccion = ee(vieja, 600, nueva, 600))    # 2.6 2.9
```

## Para el informe
:::anota
"En 2026 la pregunta se redactó de nuevo. {1:La mitad de la muestra, al azar, contestó la versión anterior}. Con ella, la satisfacción es 49 %, {2:sin cambio claro frente a 2025}. {3:La versión nueva da 12 puntos más}."
1 arriba | permite seguir la serie
2 abajo | la respuesta a lo que se quiere saber
3 abajo | la cifra para empalmar
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/short-reads/2019/01/29/good-jobs-vs-jobs-survey-experiments-can-measure-the-effects-of-question-wording-and-more/" target="_blank" rel="noreferrer">Pew Research Center (2019)</a>, en inglés. Los trabajos y los buenos trabajos, y otros experimentos.
- <a href="https://isps.yale.edu/research/publications/isps13-010" target="_blank" rel="noreferrer">Huber y Paris (2013)</a>, resumen en inglés. Dos palabras que parecían iguales hacían pensar en programas distintos.
