---
en: anchor test design
simbolos: []
alias: [ítems de anclaje, preguntas de anclaje, anclaje, ítems comunes, anchor items, common items, NEAT, grupos no equivalentes, comparar años de una evaluación]
preguntas: ["Los alumnos de este año son otros. ¿Subió el nivel o la prueba fue más fácil?", "¿Para qué se repiten algunas preguntas cada año?"]
respuesta: "Unas pocas preguntas se repiten en las dos pruebas. Dicen cuánto cambió el grupo, y lo que sobra es diferencia de dificultad entre las pruebas."
confunde:
  - [equiparar, "Allí los dos grupos se parecen y se comparan directo. Aquí son distintos y hace falta un puente."]
  - [ancla-cambia, "Lo que pasa cuando una de esas preguntas deja de ser igual para todos."]
---
## La idea
El año pasado el promedio fue 30 y este año, 33. Hay dos explicaciones: los alumnos saben más o la prueba fue más fácil. Con solo esos dos números no se puede saber.

**La salida es repetir algunas preguntas.** A ese conjunto se le llama **ancla.** Como es idéntico en los dos años, lo que cambia en él es del grupo.

Se hace en dos pasos:
1. Con el ancla se ve cuánto mejor es el segundo grupo, en desviaciones.
1. Se calcula cuánto habría sacado ese grupo en la prueba antigua.

La diferencia entre eso y lo que sacó en la nueva es la dificultad.

**Un ancla buena** es una prueba en miniatura: cubre los mismos temas, con dificultades parecidas, en el mismo lugar del cuadernillo. Y se mantiene en secreto.

## Un ejemplo resuelto
Datos inventados, con un ancla de 15 preguntas.

| | Prueba del año | Ancla |
|:--|--:|--:|
| Año 1 | promedio 30, desviación 6 | promedio 10, desviación 2.5 |
| Año 2 | promedio 33 | promedio 11 |

El segundo grupo está un punto arriba en el ancla, que son 0.4 desviaciones:
:::anota
$$30+\n{1}{6}\cdot\frac{\n{2}{11-10}}{2.5}=32.4$$
1 arriba | la desviación de la prueba antigua
2 arriba | lo que mejoró el grupo en el ancla
:::

En la prueba antigua habría sacado 32.4. Sacó 33 en la nueva. **De los 3 puntos de subida, 2.4 son aprendizaje y 0.6, una prueba más fácil.**

## Problemas
### Promedio en la prueba antigua
En el año 1, la prueba tuvo promedio 40 y desviación 8, y el ancla, 12 y 2. En el año 2, el ancla tuvo promedio 13. ¿Cuánto habría sacado ese grupo en la prueba del año 1?
:::respuesta 44 0.05 puntos
Correcto.
:::
:::si 41
Un punto del ancla no vale un punto de la prueba. El ancla es más corta.
:::
:::pista
Un punto del ancla son 0.5 desviaciones.
:::
:::solución
$40+8\cdot(13-12)/2=44$.
:::
### Dificultad de la prueba nueva
En el año 1, la prueba tuvo promedio 50 y desviación 10, y el ancla, 20 y 4. En el año 2 la prueba nueva tuvo promedio 48 y el ancla, 18. ¿Cuántos puntos más fácil fue la nueva?
:::respuesta 3 0.05 puntos
Correcto. El promedio bajó 2 puntos y habría bajado 5 con la misma prueba.
:::
:::si 45
Eso habría sacado el grupo en la prueba antigua. Falta compararlo con lo que sacó en la nueva.
:::
:::pista
Primero, lo que habría sacado en la antigua.
:::
:::solución
$50+10\cdot(18-20)/4=45$. Sacó 48: la nueva fue 3 puntos más fácil.
:::
### Preguntas que se repiten
¿Qué conjunto sirve mejor como ancla de una prueba de matemática?
:::opciones
- Doce preguntas de todos los temas, de dificultad variada, que no se han publicado :: Correcto. Es la prueba en pequeño, y nadie la practicó.
- Las doce más fáciles, para que todos las contesten :: Casi todos las aciertan los dos años y no muestran si el grupo cambió.
- Doce de geometría, porque tienen buena discriminación :: Si la geometría se enseñó más un año, el ancla lo tomaría por mejora en todo.
:::
:::pista
El ancla representa a toda la prueba.
:::
:::solución
Lo que cambia en el ancla se atribuye a todo lo que mide la prueba. Por eso tiene que parecérsele.
:::

## Cuándo no vale
- **Supone que la relación entre el ancla y la prueba es igual en los dos grupos.** No se puede comprobar con los datos.
- **Si los grupos son muy distintos,** los métodos dan ajustes distintos y nada dice cuál es el correcto.
- **Un ancla corta es poco precisa.** Una guía habitual es que tenga al menos la quinta parte de la prueba.
- **Una pregunta que se filtró** ya no es la misma pregunta: [[ancla-cambia]].

## En R
```r
en_la_antigua <- function(m1, s1, a1, sa1, a2) m1 + s1 * (a2 - a1) / sa1
en_la_antigua(30, 6, 10, 2.5, 11)            # 32.4
33 - en_la_antigua(30, 6, 10, 2.5, 11)       # 0.6 más fácil
```

## Para el informe
"El promedio subió 3 puntos. Según las 15 preguntas que se repitieron, 2.4 se deben a que los alumnos saben más y 0.6 a que la prueba fue algo más fácil."

## Dónde leerlo
<a href="https://files.eric.ed.gov/fulltext/ED523737.pdf" target="_blank" rel="noreferrer">Dorans, Moses y Eignor, 2010</a>, comparan los diseños para juntar los datos y lo que supone cada manera de usar el ancla. En inglés.
