---
en: framing effect sizes, what policymakers want
simbolos: ["Δ", "b"]
alias: [factores que pesan al decidir, puntos o porcentaje, cambio relativo y absoluto, encuadre de resultados, framing, relative and absolute effects]
preguntas: ["¿Digo que subió 4 puntos o que subió 20 %?", "¿Qué pesa más cuando una autoridad recomienda un programa?"]
respuesta: "El mismo efecto dicho en porcentaje convence más que dicho en puntos. Se dan los dos, con el punto de partida, para que nadie decida por la forma."
formula: |
  $$\text{cambio relativo}=\frac{\n{1}{\Delta}}{\n{2}{b}}$$
  1 arriba | puntos que cambió
  2 abajo | de dónde partía
  lee | el cambio relativo son los puntos que cambió, divididos entre el nivel del que se partía.
figura: factores-decision
confunde:
  - [momios-riesgo, "**\"Subió 50 %, es enorme.\"** Es falso si partía de casi nada. De 0.4 a 0.6 % también sube 50 %."]
  - [presentar-efecto, "Esa explica cómo decir un efecto y su duda. Esta muestra qué mueve a quien lo escucha, y cómo no aprovecharse de eso."]
---
## La idea
Un programa sube la matrícula de 20 a 24 %. Se puede decir "subió 4 puntos" o "subió 20 %". Las dos son ciertas. **La segunda suena cinco veces mayor.**

Se probó con **1713 trabajadores de gobiernos locales** de Estados Unidos. Les mostraron programas con datos distintos y les preguntaron si los recomendarían. Esto movió su respuesta:

| Lo que cambiaba | Cuánto subía la probabilidad de recomendarlo |
|:--|--:|
| Efecto grande y no nulo | 28 puntos |
| Efecto grande dicho en porcentaje y no en puntos | Más de 10 |
| Contexto político favorable | 9 |
| Bajo costo | 6 |
| Resultado significativo | 4 |
| Muestra de 5000 y no de 20 personas | 3 |
| Experimento y no grupo focal | 2, sin distinguirse de cero |

**La forma de decirlo pesó más que el tamaño de la muestra.** No porque sean descuidados: a mucha gente nadie le explicó qué significa cada cosa.

**Para un consultor es una responsabilidad.** Puede elegir la forma que más impresiona, o dar las dos y el punto de partida.

En la cuenta, $\Delta$ son los puntos que cambió y $b$ el nivel del que se partía.

## Un ejemplo resuelto
Dos programas con datos inventados:

| Programa | Sin él | Con él | Puntos | Porcentaje |
|:--|--:|--:|--:|--:|
| Tutoría | 60 % | 66 % | 6 | 10 % |
| Mensajes | 2 % | 3 % | 1 | 50 % |

:::anota
$$\frac{\n{1}{6}}{\n{2}{60}}=10\,\%\qquad\frac{\n{3}{1}}{2}=50\,\%$$
1 arriba | puntos de la tutoría
2 abajo | de dónde partía
3 arriba | puntos de los mensajes
:::
Si la lámina solo lleva porcentajes, ganan los mensajes. Pero de cada 1000 alumnos, la tutoría logra 60 más y los mensajes 10. **Lo que cuenta para decidir son las personas y el costo por cada una.**

Forma recomendada: "De cada 100 alumnos, se matriculaban 60 y ahora 66".

## Problemas
### De puntos a porcentaje
La cobertura pasó de 10 a 13 %. ¿En qué porcentaje aumentó?
:::respuesta 30 0.1 %
Correcto. Son 3 puntos.
:::
:::si 3
Esos son puntos. Divide entre el punto de partida.
:::
:::si 23.1
Dividiste entre el nivel final.
:::
:::pista
3 entre 10.
:::
:::solución
$3/10=0.30$.
:::
### De porcentaje a personas
Un anuncio dice: "Aumentamos 50 % la detección". Antes se detectaba el 0.4 % de los casos. En una red de 10 000 pacientes, ¿cuántos casos más se detectan?
:::respuesta 20
Correcto. Pasa de 40 a 60.
:::
:::si 5000
Tomaste 50 % de los pacientes. El 50 % es de los 40 que ya se detectaban.
:::
:::si 60
Son los que se detectan en total ahora.
:::
:::pista
¿Cuántos se detectaban antes?
:::
:::solución
$10\,000\cdot0.004=40$ y la mitad es 20.
:::
### Elegir la frase
La asistencia pasó de 50 a 55 %, con un intervalo de 1 a 9 puntos. ¿Qué frase pones en la primera lámina?
:::opciones
- "De cada 100 alumnos asistían 50 y ahora 55. Pueden ser entre 1 y 9 más" :: Correcto. Da el punto de partida, el cambio y la duda.
- "La asistencia aumentó 10 %" :: Es cierto y se entiende como 10 puntos.
- "El programa tuvo un impacto significativo en la asistencia" :: No dice cuánto.
:::
:::pista
¿Con cuál se entera alguien que solo lee una lámina?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El porcentaje sí sirve para comparar** lugares con puntos de partida muy distintos, si se da también el nivel.
- **Los números son de Estados Unidos,** y respondió menos del 1 % de los contactados. Con tu cliente pueden ser otros.
- **Responder una encuesta no es decidir con presupuesto.** Ahí el costo y la política pesan de otra manera.

## Para el informe
:::anota
"La matrícula pasó {1:de 20 a 24 de cada 100 jóvenes}: {2:4 puntos más, una quinta parte sobre el nivel inicial}. {3:En la región son 800 jóvenes}."
1 arriba | de dónde a dónde
2 abajo | las dos formas, juntas
3 abajo | en personas
:::

## Dónde leerlo
- <a href="https://peoplelab.hks.harvard.edu/wp-content/uploads/2026/07/What-policymakers-want.pdf" target="_blank" rel="noreferrer">What policymakers want</a>, The People Lab, Harvard, en inglés. De ahí sale la tabla.
