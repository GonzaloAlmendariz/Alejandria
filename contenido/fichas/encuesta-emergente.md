---
en: exit survey, website intercept survey
simbolos: []
alias: [encuesta emergente, encuesta al final de un trámite, ventana emergente, encuesta de salida en una web, calificación con estrellas, encuesta en una app, pop-up survey, website intercept survey]
preguntas: ["¿Sirve la encuesta que sale al terminar un trámite?", "¿Por qué la satisfacción en línea sale tan alta?"]
respuesta: "Es la encuesta que aparece dentro de una página. Si solo sale al final, contesta quien pudo terminar. Los que se fueron, casi siempre más descontentos, no aparecen."
formula: |
  $$S=\n{1}{c\,S_c}+\n{2}{(1-c)\,S_a}$$
  1 abajo | la parte que termina, por su satisfacción
  2 arriba | la que abandona, por la suya
  lee | la satisfacción de todos junta a los que terminan y a los que se van, cada grupo con su peso.
figura: encuesta-emergente
confunde:
  - [puntos, "**\"Contestaron 500 usuarios.\"** Es falso si la ventana sale en cada visita: son 500 visitas, y quien entra a diario contesta varias veces. En la otra ficha está cómo pasar de visitas a personas. Aquí, además, falta quien no llegó al final."]
---
## La idea
Al terminar un trámite en línea aparece "¿Qué tan satisfecho está?". Es barato, y las respuestas llegan solas. **Se pierden dos grupos:** los que se fueron antes y los que cierran la ventana.

**Quien abandona no la ve.** Si el 40 % se va en el camino, la encuesta habla de los demás. Y se fue justamente por algo.

**Casi nadie contesta.** Un especialista en encuestas por internet advierte dos cosas: la respuesta suele ser baja, y lo que se elige son visitas y no visitantes.

**Cómo se mejora:**
1. **Preguntar en todas las salidas.** El manual del Reino Unido pide poder opinar desde cualquier página, y también al final de lo que vino después, como la carta con la respuesta.
1. **Mostrarla al azar.** Una de cada veinte visitas, a toda hora, y una sola vez por persona.
1. **Anotar cuántas veces se mostró** y en qué paso.
1. **Unirla con el [[embudo-pasos|embudo]].** Así se sabe cuánta gente falta.

## Un ejemplo resuelto
Son datos inventados. Termina el 60 % y de ellos el 85 % está satisfecho. A los que se fueron se les preguntó con una ventana de salida: el 20 %.
:::anota
$$\n{1}{0.6\cdot85}+\n{2}{0.4\cdot20}=59\,\%$$
1 abajo | 51 puntos
2 arriba | 8 puntos
:::
**La encuesta del final decía 85 %.** Son 26 puntos de diferencia, sin que nadie haya mentido.

**Si no hay datos de los que se fueron,** se dan los extremos: con ninguno satisfecho sale 51 %, y con todos, 91 %.

## Problemas
### Satisfacción de todos
Termina el 70 % y el 90 % de ellos está satisfecho. De los que abandonan, el 30 %. ¿Qué porcentaje está satisfecho en total?
:::respuesta 72
Correcto.
:::
:::si 90
Esos son solo los que terminaron.
:::
:::si 60
Ese es el promedio de 90 y 30 a partes iguales. Los que terminan son más.
:::
:::pista
$0.7\cdot90+0.3\cdot30$.
:::
:::solución
$$63+9=72\,\%$$
:::
### Respuesta de la ventana
La ventana se mostró 20 000 veces y contestaron 500. ¿Qué porcentaje de respuesta es?
:::respuesta 2.5
Correcto.
:::
:::si 40
Dividiste al revés: una de cada 40 veces.
:::
:::si 97.5
Esa es la parte que no contestó.
:::
:::pista
$500/20\,000$.
:::
:::solución
$$2.5\,\%$$
:::
### Dos meses de satisfacción
En marzo la encuesta del final dio 82 % de satisfechos. En abril, 90 %. En abril la página falló tres días y terminó mucha menos gente. ¿Qué pasó?
:::opciones
- Se fueron los que tuvieron problemas, y quedaron los contentos :: Correcto. La satisfacción subió porque el servicio empeoró.
- La página mejoró en abril :: Entonces habría terminado más gente.
- La gente perdonó la falla :: La que vio la falla no llegó a la encuesta.
:::
:::pista
¿Quién pudo contestar en abril?
:::
:::solución
La primera. Por eso la satisfacción se muestra siempre junto a la parte que terminó.
:::

## Cuándo no vale
- **Hablar de la población.** Solo entran quienes usan la página. Los que van a la ventanilla se encuestan aparte.
- **Un premio por contestar.** Atrae a quien quiere el premio, y contesta varias veces.
- **Pedir la opinión antes de que use el servicio.** Se contesta cualquier cosa para cerrar la ventana.
- **Muchos textos libres sin leer.** Si nadie los va a revisar, no se piden.

## En R
```r
total <- function(c, sc, sa) c * sc + (1 - c) * sa
c(total(0.6, 85, 20), total(0.6, 85, 0), total(0.6, 85, 100), total(0.7, 90, 30))      # 59 51 91 72
100 * 500 / 20000                                                                      # 2.5
```

## Para el informe
:::anota
"{1:El 85 % de quienes terminaron el trámite} quedó satisfecho. {2:Terminó el 60 %}. {3:Contestó el 2.5 % de las veces que se mostró la encuesta}."
1 arriba | de quién se habla
2 abajo | cuántos faltan
3 abajo | y cuántos no quisieron
:::

## Dónde leerlo
- <a href="https://www.nationalacademies.org/read/10695/chapter/19" target="_blank" rel="noreferrer">Tourangeau, encuestas por internet, en un taller de las Academias Nacionales</a>, abierto. Visitas y visitantes, y la respuesta baja.
- <a href="https://www.gov.uk/service-manual/measurement/user-satisfaction" target="_blank" rel="noreferrer">Manual de servicios del Reino Unido, satisfacción</a>, abierto. Dónde y cuándo preguntar.
