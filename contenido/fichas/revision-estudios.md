---
en: systematic review, rapid review, evidence map
alias: [revisión sistemática, revisión de estudios, revisión rápida, mapa de evidencia, síntesis de evidencia, estado del arte, GRADE, PRISMA, systematic review, rapid evidence assessment, evidence gap map]
preguntas: ["¿Qué dice la evidencia sobre este programa?", "¿Cómo busco estudios sin quedarme con los que me convienen?", "¿Cuánta confianza le doy a lo que encontraron?"]
respuesta: "Es una búsqueda con reglas escritas antes de empezar, que otra persona podría repetir. Dice qué se encontró, qué se dejó fuera y cuánta confianza merece cada conclusión."
figura: revision-estudios
confunde:
  - [metaanalisis, "**\"Una revisión sistemática es un metaanálisis.\"** Es falso. La revisión es la búsqueda y la lectura con reglas. El metaanálisis es la cuenta que junta los números, y solo se hace si los estudios se pueden comparar."]
  - [sesgo-publicacion, "Buscar bien no trae los estudios que nadie publicó. Ese problema se revisa aparte."]
---
## La idea
Un cliente pregunta qué funciona contra la deserción escolar. La respuesta rápida es citar los cinco estudios que uno recuerda. Casi siempre son los más famosos, los más recientes o los que dan la razón.

Una revisión con reglas evita eso:

1. **La pregunta,** con cuatro datos: a quiénes, qué programa, comparado con qué y qué resultado.
1. **Las reglas,** escritas antes: qué estudios entran, de qué años, en qué idiomas y con qué método.
1. **La búsqueda** en varias fuentes, con las palabras exactas anotadas.
1. **La selección** en dos pasos: primero títulos y resúmenes, después textos completos. Dos personas por separado, si se puede.
1. **Los datos y los defectos** de cada estudio, con la misma lista para todos.
1. **La síntesis:** un promedio con pesos si los estudios se parecen, o un relato ordenado si no.
1. **La confianza** en cada conclusión.

Para la confianza hay una escala muy usada, GRADE: alta, moderada, baja o muy baja. Parte alta si hay sorteos. Baja por cinco motivos: defectos de los estudios, resultados que se contradicen, evidencia sobre otra población, poca precisión y estudios que faltan.

**Según el tiempo que hay:**

| Tipo | Qué entrega | Qué sacrifica |
|:--|:--|:--|
| Sistemática | La respuesta más completa | Tiempo, muchas veces más de un año |
| Rápida | La misma pregunta con menos fuentes o un solo lector | Algo se puede escapar, y se dice |
| Mapa de evidencia | Dónde hay estudios y dónde faltan | No dice qué funciona |

## Un ejemplo resuelto
Revisión rápida sobre tutorías y deserción, con números inventados:

| Paso | Quedan | Salen |
|:--|--:|:--|
| Resultados de tres buscadores | 640 | |
| Sin repetidos | 500 | 140 repetidos |
| Después de leer resúmenes | 60 | 440 no tratan el tema |
| Después de leer completos | 12 | 30 sin grupo de comparación, 18 sin medir deserción |

De los 12, ocho son sorteos. Siete de los 12 encontraron menos deserción. **Contar votos no basta:** cinco estudios sin efecto significativo pueden ser estudios chicos. Se juntan los tamaños del efecto, con [[metaanalisis|metaanálisis]] o en un cuadro.

Confianza: parte alta y baja a moderada, porque diez de los 12 son de Estados Unidos y el cliente trabaja en Puno.

## Problemas
### Estudios que quedan
Una búsqueda da 900 resultados. Hay 200 repetidos, 610 se descartan por el resumen y 75 al leerlos completos. ¿Cuántos estudios entran?
:::respuesta 15
Correcto.
:::
:::si 90
Falta restar los que se descartaron al leerlos completos.
:::
:::si 215
Olvidaste quitar los repetidos.
:::
:::pista
Resta un paso después de otro.
:::
:::solución
$900-200-610-75=15$.
:::
### Reglas cambiadas
A media revisión aparece un estudio muy conocido que no cumple las reglas, y el cliente quiere incluirlo. ¿Qué haces?
:::opciones
- Lo dejas fuera, y lo mencionas aparte con el motivo :: Correcto. El lector sabe que lo conoces y por qué no cuenta.
- Lo incluyes, porque el lector lo va a buscar :: Entonces entra por famoso. Otros que incumplen la misma regla quedaron fuera.
- Cambias la regla para que entre :: Se puede cambiar una regla si estaba mal, pero hay que volver a aplicarla a todos los descartados y decirlo.
:::
:::pista
¿Qué pasó con los demás que incumplían la misma regla?
:::
:::solución
La primera.
:::
### Tipo de revisión
Una fundación quiere saber en qué temas de primera infancia financiar estudios nuevos en los próximos cinco años. ¿Qué le propones?
:::opciones
- Un mapa de evidencia :: Correcto. Cruza programas y resultados, y las celdas vacías muestran dónde falta investigar.
- Un metaanálisis :: Junta estudios sobre una sola pregunta. Aquí la pregunta es dónde no hay estudios.
- Una revisión rápida de un programa :: Daría la respuesta sobre un tema, no la vista de todos.
:::
:::pista
No pregunta qué funciona.
:::
:::solución
La primera. Después, en las celdas con muchos estudios, puede encargar una revisión que diga qué funciona.
:::

## Cuándo no vale
- **No mejora los estudios que encuentra.** Doce estudios con el mismo defecto dan una conclusión con ese defecto.
- **Una revisión rápida no es una lista de lo que salió primero.** También lleva reglas escritas y dice qué recortó.
- **Lo que funcionó en otro lugar** puede no funcionar en el tuyo: ve [[otro-lugar|validez externa]].
- **Antes de empezar una, mira si ya existe.** Hay resúmenes de [[funciona-aprendizaje|educación]], [[funciona-transferencias|transferencias]], [[funciona-empleo|empleo]] y otros temas.
- **Envejece.** Se informa la fecha de la última búsqueda.
- **Los estudios casi nunca dan el efecto en la misma unidad.** Cómo convertirlos: [[convertir-efectos]].

## Para el informe
:::anota
"Se buscó en tres fuentes {1:hasta el 30 de noviembre}. De 500 estudios sin repetir, {2:12 cumplieron las reglas del anexo 1}. La tutoría reduce la deserción, con {3:confianza moderada}: casi todos los estudios son de otro país."
1 arriba | la fecha de la búsqueda
2 abajo | cuántos entraron y por qué
3 arriba | la confianza, con su motivo
:::

## Dónde leerlo
- Page y otros, 2021, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8005924/" target="_blank" rel="noreferrer">Declaración PRISMA 2020</a>, en inglés. Son 27 puntos que debe informar una revisión. Dice qué contar, no cómo hacerla.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10850678" target="_blank" rel="noreferrer">Confianza en la evidencia en revisiones rápidas</a>, en inglés. Explica cómo usar GRADE con poco tiempo.
- London School of Hygiene and Tropical Medicine, <a href="https://www.lshtm.ac.uk/research/centres/centre-evaluation/review-methods-key-steps-and-data-collection-evidence-synthesis" target="_blank" rel="noreferrer">Pasos de una síntesis</a>, en inglés.
