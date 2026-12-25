---
en: response scale design, rating scale
simbolos: [k]
alias: [escala de respuesta, número de categorías, puntos de la escala, escala de 5 puntos, escala de 7 puntos, punto medio, etiquetas de la escala, no sabe, rating scale, escala de acuerdo]
preguntas: ["¿Cuántas opciones pongo en una escala?", "¿Pongo un punto medio?", "¿Cinco o siete puntos?"]
respuesta: "Entre cinco y siete opciones, todas con palabras y sobre el tema preguntado, suelen bastar. Con menos se pierde información y con más casi no se gana."
formula: |
  $$\n{1}{R^2}=1-\frac1{\n{2}{k}^{\n{3}{2}}}$$
  1 arriba | qué parte de las diferencias conserva la escala
  2 abajo | cuántas opciones ofreces
  3 arriba | por eso las primeras cuentan mucho y las últimas, poco
  lee | uno, menos uno entre el número de opciones al cuadrado.
figura: escalas
confunde:
  - [likert, "**\"Mientras más puntos, más precisa la medida.\"** Es falso a partir de siete, más o menos. La gente no distingue tantos niveles y usa solo una parte. La otra ficha trata cómo analizar las respuestas. Esta, cómo diseñar las opciones."]
---
## La idea
La opinión de una persona puede estar en cualquier punto de una línea. Tu escala la obliga a elegir uno de $k$ casilleros. Con pocos casilleros, personas distintas dan la misma respuesta.

Si las opiniones se reparten por igual a lo largo de la línea y cada quien elige el casillero que le toca, se conserva la parte $1-1/k^2$ de las diferencias:

| Opciones | 2 | 3 | 5 | 7 | 11 |
|:--|:--|:--|:--|:--|:--|
| Parte conservada | 75 % | 88.9 % | 96 % | 98 % | 99.2 % |

**De dos a cinco se gana mucho, y de siete a once casi nada.** Y falta contar lo que se pierde: con muchas opciones la gente duda más entre una y la siguiente. Los estudios que miden la fiabilidad encuentran lo mismo, una subida hasta cinco o siete puntos y después una meseta.

**Decisiones de diseño**
1. **Todas las opciones con palabras,** y no solo los extremos. Así la escala es más fiable, sobre todo entre quienes tienen menos escolaridad.
1. **Opciones sobre el tema.** "Muy difícil, difícil, fácil, muy fácil" es mejor que "de acuerdo o en desacuerdo con que es fácil", que atrae [[aquiescencia|la respuesta afirmativa]].
1. **Equilibrio.** El mismo número de opciones a cada lado y a la misma distancia.
1. **Punto medio, en general sí.** Sin él, quien está en el medio va a un lado cualquiera. Con él, algunos lo usan para no opinar.
1. **"No sabe", aparte.** Va separado de la escala, y no en el centro.

## Un ejemplo resuelto
La satisfacción de seis personas, medida en una línea de 0 a 100, es 5, 20, 45, 55, 80 y 95. Con dos opciones, "satisfecho" e "insatisfecho", el corte está en 50:

- Las de 5, 20 y 45 dan la misma respuesta.
- Las de 45 y 55, que piensan casi igual, dan respuestas contrarias.

Con cinco opciones de 20 puntos cada una, 45 y 55 quedan juntas en el centro y 5 se separa de 45.

:::anota
$$1-\frac1{\n{1}{2}^2}=0.75\qquad1-\frac1{\n{2}{5}^2}=\n{3}{0.96}$$
1 abajo | dos opciones
2 abajo | cinco opciones
3 arriba | casi todo lo que había
:::

## Problemas
### Parte conservada con cuatro opciones
Con opiniones repartidas por igual, ¿qué porcentaje de las diferencias conserva una escala de 4 opciones?
:::respuesta 93.75 0.3 %
Correcto.
:::
:::si 75
Usaste $1-1/k$. El número de opciones va al cuadrado.
:::
:::pista
$1-1/k^2$.
:::
:::solución
$$1-\frac1{4^2}=0.9375$$
:::
### Escala mejor construida
¿Qué opciones conviene usar para saber qué tan claro fue un folleto?
:::opciones
- Nada claro, poco claro, más o menos claro, claro, muy claro :: Correcto. Habla de la claridad, todas tienen palabras y hay dos a cada lado del centro.
- De acuerdo o en desacuerdo con "El folleto fue claro" :: Mezcla la claridad con la costumbre de decir que sí.
- Del 1 al 10, donde 10 es lo mejor :: Un 7 no significa lo mismo para todos, y pocas personas distinguen diez niveles.
:::
:::pista
¿En cuál se contesta directamente sobre la claridad?
:::
:::solución
La primera.
:::
### Lugar de "No sabe"
En una escala de cinco puntos, 12 % marcó el centro. No había opción "No sabe". ¿Qué se puede decir de ese 12 %?
:::opciones
- Que junta opiniones intermedias con personas sin opinión :: Correcto. Para separarlas hace falta una opción aparte o una pregunta de seguimiento.
- Que tiene una opinión intermedia :: Algunas sí. Otras usan el centro porque no saben o no quieren opinar.
- Que no tiene opinión :: Algunas no la tienen. Otras están de verdad en el medio.
:::
:::pista
¿Dónde marca alguien que nunca pensó en el tema?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La fórmula supone opiniones repartidas por igual** y respuestas sin dudas. Si casi todos están en un extremo, importa más separar bien ese extremo que agregar opciones.
- **Por teléfono,** siete opciones con palabras son difíciles de retener. Se puede preguntar en dos pasos: primero el lado y después cuánto.
- **Para comparar con otra encuesta** se usa su misma escala, aunque no sea la mejor. Con otro número de opciones los porcentajes no se pueden comparar.
- **El orden de las opciones también influye.** Leídas en pantalla se eligen más las primeras, y escuchadas, las últimas. Conviene sortear entre dos órdenes, el directo y el inverso.

## En R
```r
k <- c(2, 3, 5, 7, 11)
round(1 - 1 / k^2, 3)                     # 0.750 0.889 0.960 0.980 0.992

# comprobación con cien mil opiniones repartidas por igual
x <- runif(1e5)
sapply(k, \(k) cor(x, cut(x, k, labels = FALSE))^2)
```

## Para el informe
:::anota
"La claridad se midió con {1:cinco opciones, de nada claro a muy claro}. Se reporta la suma de las dos más altas. {2:Quienes no opinaron, 6 %, se muestran aparte}."
1 arriba | qué oyó la persona
2 abajo | no se mezclan con el punto medio
:::

## Dónde leerlo
- @lohr(1.5) trata el diseño del cuestionario.
- <a href="https://core.ac.uk/download/286229965.pdf" target="_blank" rel="noreferrer">Menold y Bogner (2016)</a>, en las guías de GESIS, dan las recomendaciones de esta ficha con su evidencia. <a href="https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2009/2009_handbook_krosnick.pdf" target="_blank" rel="noreferrer">Krosnick y Presser</a> revisan los estudios sobre el número de puntos. Los dos están en inglés.
