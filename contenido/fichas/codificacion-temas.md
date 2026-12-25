---
en: thematic analysis, coding
simbolos: []
alias: [análisis temático, codificación, códigos y temas, libro de códigos, codebook, análisis cualitativo, nvivo, atlas ti, framework analysis, matriz de análisis]
preguntas: ["¿Cómo analizo las entrevistas transcritas?", "¿Cuál es la diferencia entre código y tema?", "¿Puedo contar cuántos lo dijeron?"]
respuesta: "Es leer las transcripciones, ponerle una etiqueta a cada fragmento y juntar las etiquetas en temas que respondan la pregunta del estudio."
formula: |
  $$\text{presencia}=\frac{\n{1}{\text{lo dijeron}}}{\n{2}{\text{consultadas}}}$$
  1 arriba | personas: cada una vale uno, aunque lo repita
  2 abajo | personas a las que se les preguntó
  lee | cuántas personas lo dijeron, de las que tuvieron ocasión de decirlo.
figura: codificacion-temas
confunde:
  - [kappa, "**\"Salió 34 veces, así que es lo más importante.\"** Es falso. Una sola persona puede repetirlo 20 veces, y algo que dijo una sola puede explicar todo el problema. Kappa mide otra cosa: si dos personas ponen la misma etiqueta al mismo fragmento."]
---
## La idea
Veinte entrevistas dejan cientos de páginas. Codificar es una manera ordenada de volver a encontrar cada cosa y de ver qué se repite.

- **Código:** una etiqueta corta para un fragmento. "Espera larga".
- **Tema:** una idea que responde la pregunta y une varios códigos. "Sienten que su tiempo no vale".

"Opiniones sobre la atención" **no es un tema.** Es un cajón: dice de qué hablaron y no dice qué encontraste.

**Los pasos,** que en la práctica van y vienen:

1. Leer todo una vez, sin marcar.
2. Codificar dos o tres entrevistas y escribir el **libro de códigos**: nombre, qué incluye, qué no incluye y un ejemplo.
3. Codificar el resto. Si aparece un código nuevo, se vuelve a revisar lo anterior.
4. Juntar códigos en temas.
5. Volver a los textos y buscar lo que contradice cada tema.
6. Escribir. Cada tema lleva su explicación y una o dos citas.

**De dónde salen los códigos.** De las preguntas del encargo, de lo que dijo la gente, o de ambos. Se declara. Si son más de 30 o 40, nadie los aplica igual.

**La matriz** ayuda cuando el equipo tiene poco tiempo: una fila por persona, una columna por tema y, en cada celda, un resumen de lo que dijo. Se lee hacia abajo para comparar personas.

## Un ejemplo resuelto
Son tres frases inventadas de usuarias de un centro de salud:

| Fragmento | Código | Tema |
|:--|:--|:--|
| "Fui a las cinco de la mañana y ya no había cupo." | Cupos agotados | Sacar cita depende de llegar antes |
| "Mi vecina me guarda el sitio, si no, no alcanzo." | Ayuda para la cola | Sacar cita depende de llegar antes |
| "El doctor sí me explicó todo." | Buena explicación | La consulta es valorada |

El primer tema une dos códigos que parecían distintos: el horario y la ayuda de la vecina. **Quien vive lejos o no tiene quien le guarde sitio queda fuera.** Eso ya es un hallazgo.

**Contar con cuidado.** Hubo 20 entrevistas. El código "Cupos agotados" aparece 34 veces, lo dijeron 9 personas y a 15 se les preguntó por las citas.
:::anota
$$\frac{\n{1}{9}}{\n{2}{15}}\quad\text{y no}\quad\frac{\n{3}{34}}{20}$$
1 arriba | personas
2 abajo | tuvieron ocasión de decirlo
3 arriba | fragmentos, con repeticiones
:::
Se escribe "9 de las 15 personas consultadas". Un 60 % daría una precisión que no hay.

## Problemas
### Personas y fragmentos
En 14 entrevistas, un código aparece en 26 fragmentos de 8 personas. El tema solo se tocó con 10 de ellas. ¿Qué porcentaje de las consultadas lo mencionó?
:::respuesta 80 %
Correcto. En el informe se escribe "8 de las 10 personas consultadas".
:::
:::si 57.1
Dividiste entre las 14. A cuatro no se les preguntó.
:::
:::si 186
Contaste fragmentos. Una persona puede tener varios.
:::
:::pista
¿Cuántas personas pudieron decirlo?
:::
:::solución
$$8/10=80\,\%$$
:::
### Tema o cajón
¿Cuál de estos es un tema?
:::opciones
- "Dejan de ir porque sienten que las regañan" :: Correcto. Afirma algo, y las entrevistas pueden apoyarlo o contradecirlo.
- "Trato del personal" :: Dice de qué se habló. Falta qué encontraste sobre el trato.
- "Aspectos positivos y negativos" :: Ordena las respuestas y no dice cuáles son.
:::
:::pista
¿Con cuál podrías no estar de acuerdo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un número alto no prueba nada.** Contar ayuda a no exagerar un caso y a encontrar excepciones. No reemplaza la explicación.
- **El acuerdo entre dos codificadores** tiene sentido con un libro de códigos cerrado. Se revisa entre 10 y 25 % del material. Hay enfoques, como el análisis temático reflexivo, donde codifica una sola persona y ese número no corresponde.
- **Un programa no analiza.** Guarda, busca y cuenta etiquetas. Lo mismo vale para una IA: hay que comprobar cada cita en la transcripción, y antes, si puedes subir esos datos.
- **Una cita corta puede cambiar de sentido.** Antes de usarla, lee lo que venía antes y después.
- **Con miles de respuestas cortas,** el equipo codifica una parte y un programa aprende de ella: [[clasificar-texto]].

## En R
```r
d <- data.frame(persona = c(1, 1, 1, 2, 3, 3), codigo = "cupos")
nrow(d)                                     # 6 fragmentos
length(unique(d$persona))                   # 3 personas
consultadas <- 5
paste(length(unique(d$persona)), "de", consultadas)   # "3 de 5"
```

## Para el informe
:::anota
"{1:Sacar una cita depende de llegar antes que los demás.} Lo contaron {2:9 de las 15 personas consultadas}. 'Mi vecina me guarda el sitio, si no, no alcanzo' (mujer, 41 años, zona rural)."
1 arriba | el tema dice algo
2 abajo | personas, no fragmentos
:::

## Dónde leerlo
- <a href="https://uwe-repository.worktribe.com/OutputFile/10435207" target="_blank" rel="noreferrer">Braun y Clarke (2023), Approaches to thematic analysis</a>, abierto y en inglés. Distingue sus tres escuelas y explica por qué un resumen por asunto no es un tema.
- <a href="https://discovery.ucl.ac.uk/10091273/1/1609406919899220.pdf" target="_blank" rel="noreferrer">O'Connor y Joffe (2020)</a>, abierto. De ahí salen el 10 a 25 % y el límite de códigos.
