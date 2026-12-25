---
en: chart titles, captions, alternative text
simbolos: []
alias: [título de un gráfico, nota de un gráfico, pie de gráfico, leyenda, etiquetas, texto alternativo, descripción para lector de pantalla, fuente y base, alt text]
preguntas: ["¿Qué título le pongo al gráfico?", "¿Qué va en la nota de abajo?"]
respuesta: "Un gráfico se tiene que entender solo, porque lo van a copiar sin el texto. Lleva qué se midió, en quiénes, cuándo y de dónde sale."
confunde:
  - [hallazgos, "Ahí se cuida la frase que cuenta un resultado. Aquí, lo que acompaña a la figura para que no dependa de esa frase."]
---
## La idea
Alguien va a tomar una foto de tu gráfico y mandarla por un grupo. Lo que no esté en la imagen se pierde.

| Pieza | Qué dice | Ejemplo |
|:--|:--|:--|
| Título | La pregunta o lo que se midió | "¿Qué tan satisfecho está con la atención?" |
| Base | Cuántas personas y cuáles | "Base: 412 usuarios de cinco postas" |
| Ejes | La unidad | "Minutos", "% de hogares" |
| Etiquetas | El nombre junto a la línea o barra | "Sierra", al final de su línea |
| Nota | Lo que hace falta para no leerlo mal | "Las líneas son intervalos de 95 %" |
| Fuente | De dónde y de cuándo | "Encuesta propia, marzo de 2026" |

**El nombre va junto a la línea.** Una leyenda aparte obliga a ir y volver, y quien confunde los colores no puede usarla.

**¿El título dice el tema o la conclusión?** Hay dos costumbres. La guía del gobierno británico pide un titular con el mensaje, "La espera bajó a la mitad", y debajo los datos del gráfico. Muchos informes técnicos prefieren el tema o la pregunta y dejan la conclusión al texto, para que el gráfico no opine. Se elige una y se usa en todo el informe. **Lo que no puede faltar en ninguna de las dos son la base, la fecha y la unidad.**

**La descripción para quien no ve la imagen** cuenta lo que se aprende del gráfico, no cómo se ve. "La espera bajó de 90 a 45 minutos entre enero y junio, y casi todo el cambio fue en marzo" sirve. "Gráfico de líneas azul" no.

## Un ejemplo resuelto
Un gráfico llega así: título "Gráfico 7", eje sin unidad, tres colores y una leyenda que dice "Serie 1, Serie 2, Serie 3".

**Arreglado:**
- Título: "Tiempo de espera en consulta externa, por turno".
- Eje: "Minutos (mediana)".
- El nombre de cada turno al final de su línea: mañana, tarde, noche.
- Nota: "Base: 1240 consultas. Las franjas son intervalos de 95 %".
- Fuente: "Registro de atenciones, enero a junio de 2026".

No cambió ningún dato, y ahora se puede usar fuera del informe.

## Problemas
### Gráfico sin base
Un gráfico dice "78 % satisfechos" y nada más. ¿Qué falta con más urgencia?
:::opciones
- Cuántas personas son y a quiénes se les preguntó :: Correcto. Pueden ser 9 personas que terminaron el curso.
- Un color más claro :: Se vería mejor y seguiría sin saberse qué dice.
- Los decimales :: 78.3 % de no se sabe quién tampoco sirve.
:::
:::pista
¿78 % de quiénes?
:::
:::solución
"Base: 412 usuarios que recibieron atención en marzo" responde cuántos, quiénes y cuándo.
:::
### Líneas verticales sin explicar
Un gráfico de barras tiene unas líneas verticales finas encima de cada barra y nada las explica. ¿Qué pueden ser?
:::opciones
- Un intervalo de confianza, un error estándar o la dispersión de los datos :: Correcto. Son tres cosas de largos muy distintos, y no hay manera de saber cuál.
- Siempre un intervalo de 95 % :: Es lo más común en encuestas. En otros campos se dibuja un error estándar.
- El mínimo y el máximo :: También puede ser. Por eso se escribe.
:::
:::pista
¿Cuántas cosas distintas se dibujan igual?
:::
:::solución
Un intervalo de 95 % mide casi el doble que uno de un error estándar. Mira [[intervalos-cruzados]].
:::
### Descripción de una figura
Un gráfico muestra que la vacunación subió de 61 % a 84 % en la costa y se quedó en 58 % en la selva. ¿Cuál es la mejor descripción para quien no lo ve?
:::opciones
- "Entre 2021 y 2026 la vacunación subió de 61 % a 84 % en la costa y no cambió en la selva, donde es de 58 %" :: Correcto. Da el resultado con sus números.
- "Gráfico de dos líneas, una azul que sube y otra verde horizontal" :: Describe el dibujo, no lo que dice.
- "Vacunación por región" :: Eso es el título.
:::
:::pista
¿Qué sabría quien solo escuche la frase?
:::
:::solución
Si hay muchos valores, la descripción cuenta lo principal y se ofrece la tabla al lado.
:::

## Cuándo no vale
- **En una presentación en vivo,** la base y la fuente van más chicas, pero van. La diapositiva también se reenvía.
- **Si la nota tiene cinco líneas,** el problema es el gráfico. Se divide en dos.
- **En una exploración propia** nada de esto hace falta.

## En R
```r
espera <- c(manana = 52, tarde = 41, noche = 30)
barplot(espera, horiz = TRUE, las = 1, xlab = "Minutos (mediana)", main = "Tiempo de espera en consulta externa, por turno",
        sub = "Base: 1240 consultas. Registro de atenciones, enero a junio de 2026. Datos inventados.")
```
En `ggplot2`, `labs(title, subtitle, caption, alt)`. El último es la descripción para lectores de pantalla.

## Para el informe
La propia ficha es la lista de revisión: título, base, unidad, nombres junto a las líneas, qué son las líneas de error, fuente y fecha.

## Dónde leerlo
<a href="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts" target="_blank" rel="noreferrer">La guía de gráficos del gobierno británico</a>, en inglés: títulos, etiquetas y descripciones. También el <a href="https://clauswilke.com/dataviz/figure-titles-captions.html" target="_blank" rel="noreferrer">capítulo 22</a> del libro de Claus Wilke.
