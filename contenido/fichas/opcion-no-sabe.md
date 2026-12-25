---
en: no-opinion option, don't know responses
simbolos: []
alias: [opción no sabe, no opina, no sabe no opina, no precisa, don't know option, no opinion filter, ns/no, leer la opción no sabe]
preguntas: ["¿Ofrezco la opción \"No sabe\"?", "¿Calculo el porcentaje con o sin los que no opinan?"]
respuesta: "Si se ofrece \"No sabe\", la elige mucha más gente, y parte de ella sí tenía una opinión. Se decide antes, y se dice sobre qué total va cada porcentaje."
formula: |
  $$\text{entre los que opinan}=\frac{\n{1}{\text{dicen que sí}}}{\n{2}{100-\text{no sabe}}}$$
  1 arriba | porcentaje sobre todos
  2 abajo | los que dieron una opinión
  lee | el porcentaje que dice sí sobre todos, dividido entre la parte que dio una opinión.
figura: opcion-no-sabe
confunde:
  - [codigos-especiales, "**\"No sabe y No contesta son lo mismo.\"** Es falso. Uno no tiene la respuesta y el otro no la quiere dar. En la otra ficha se ve cómo guardarlos en la base. Aquí, si la opción se lee y cómo se calcula."]
---
## La idea
"¿Está de acuerdo con la nueva ley? Sí, no." Una persona nunca oyó de ella. Si no hay salida, dice cualquier cosa.

**Entonces parece obvio ofrecer "No sabe".** Pero al ofrecerla la toma mucha más gente. En tres encuestas de Estados Unidos, con la mitad de los casos por sorteo:

| Tema | Sin ofrecerla | Al ofrecerla |
|:--|--:|--:|
| Gasto en defensa | 1.7 % | 12.7 % |
| Voto sobre un plan ambiental | 4.7 % | 17.2 % |
| Preguntas por teléfono | 6 % | 29 % |

**¿Se fueron solo los que no tenían opinión?** No pareció. Las respuestas de los que quedaron no fueron más estables. La opción la eligieron más quienes tenían menos estudios, al final de la entrevista y con menos ganas.

**Una regla práctica:**
- **Es un hecho que puede no conocer:** se ofrece. "¿Cuánto gana su esposo?"
- **Es una opinión:** no se lee, y el encuestador la marca si la persona la dice. En papel o en línea va aparte, más pequeña.
- **Es un tema que mucha gente no conoce:** primero se pregunta si oyó de él.

**No se cambia de una ronda a otra.** Agregar la opción mueve todos los porcentajes.

## Un ejemplo resuelto
Son datos inventados. Sobre una ley: 36 % a favor, 24 % en contra, 40 % no sabe:
:::anota
$$\frac{\n{1}{36}}{\n{2}{100-40}}=60\,\%$$
1 arriba | a favor, de todos
2 abajo | los que opinan
:::
**"El 60 % está a favor"** y **"el 36 % está a favor"** salen de los mismos datos. La primera calla que cuatro de cada diez no opinan. Se dan las dos, con su base.

## Problemas
### Porcentaje entre los que opinan
El 30 % está a favor, el 45 % en contra y el 25 % no sabe. ¿Qué porcentaje está a favor, entre los que opinan?
:::respuesta 40 %
Correcto.
:::
:::si 30
Ese es sobre todos.
:::
:::si 55
Le sumaste los que no saben. Ellos no están a favor.
:::
:::pista
Opina el 75 %.
:::
:::solución
$$\frac{30}{75}=40\,\%$$
:::
### Subida entre dos años
En 2025 no se ofrecía "No sabe": 50 % a favor y 2 % no sabe. En 2026 se ofreció: 42 % a favor y 18 % no sabe. ¿Bajó el apoyo?
:::opciones
- No se sabe, pero entre los que opinan el porcentaje es casi igual :: Correcto. Son $50/98=51$ % y $42/82=51$ %. Lo que cambió fue la pregunta.
- Sí, bajó 8 puntos :: La opción nueva se llevó gente de las dos respuestas.
- Sí, porque ahora la gente está más confundida :: Se le ofreció una salida que antes no tenía.
:::
:::pista
Calcula los dos entre los que opinan.
:::
:::solución
La primera. Tampoco queda probado que no cambió: los que dejaron de opinar pueden ser distintos.
:::
### Pregunta sobre un proyecto poco conocido
Se quiere saber qué piensa la gente de un proyecto que salió en las noticias una sola vez. ¿Cómo se pregunta?
:::opciones
- Primero si oyó de él, y la opinión solo a quienes dijeron que sí :: Correcto. El informe dice qué parte lo conoce y qué piensa esa parte.
- Directo, sin ofrecer "No sabe" :: Muchos opinarán de algo que no conocen.
- Directo, y quienes no saben se borran :: Se ocultaría lo más importante: que casi nadie lo conoce.
:::
:::pista
¿Qué hay que saber antes de la opinión?
:::
:::solución
La primera. También se puede leer una explicación de dos líneas y después preguntar. En ese caso se mide la opinión de gente informada.
:::

## Cuándo no vale
- **Muchos "No sabe" con un solo encuestador.** Puede estar ofreciéndola para terminar. Se compara entre encuestadores.
- **"No sabe" quiere decir "no le digo".** Con temas delicados, es una manera amable de negarse.
- **Se reparten los que no saben.** Darles las opiniones de los demás es suponer que piensan igual.
- **Hay un punto medio.** "Ni de acuerdo ni en desacuerdo" es una opinión. No se junta con "No sabe".

## En R
```r
op <- function(si, ns) round(100 * si / (100 - ns), 1)
c(ejemplo = op(36, 40), problema = op(30, 25), a2025 = op(50, 2), a2026 = op(42, 18))    # 60.0 40.0 51.0 51.2
```

## Para el informe
:::anota
"Está a favor {1:el 36 % de los encuestados, y el 40 % no opina}. {2:Entre los que opinan, el 60 %}. {3:La opción No sabe no se leyó en voz alta}."
1 arriba | primero sobre todos
2 abajo | después, y con su base
3 abajo | cambia el resultado, así que se dice
:::

## Dónde leerlo
- <a href="https://asu.elsevierpure.com/en/publications/the-impact-of-no-opinion-response-options-on-data-quality-non-att" target="_blank" rel="noreferrer">Krosnick y otros (2002)</a>, ficha en inglés. Nueve experimentos en tres encuestas; de ahí salen las cifras del cuadro.
