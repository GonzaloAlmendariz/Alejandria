---
en: attention check, post-treatment bias
simbolos: []
alias: [control de atención, pregunta trampa, attention check, manipulation check, eliminar a los que no prestaron atención, sesgo postratamiento, filtrar después del sorteo]
preguntas: ["¿Puedo quitar a quienes no leyeron el texto?", "¿Dónde pongo la pregunta de atención?"]
respuesta: "Una pregunta de atención se hace antes de sortear las versiones. Si va después y se quita a quien falla, los dos grupos dejan de ser comparables."
formula: |
  $$\bar y_1-\bar y_0=\n{1}{\tau}+\n{2}{(m_1-m_0)}$$
  1 abajo | efecto del texto
  2 arriba | diferencia entre los que quedaron
  lee | la diferencia entre los que pasaron el filtro es el efecto, más lo distintos que ya eran los dos grupos que quedaron.
figura: atencion-antes
confunde:
  - [respuestas-apuradas, "**\"Quitar a los distraídos siempre mejora el resultado.\"** Es falso. Si el texto influye en quién se distrae, el filtro crea una diferencia que no existía. En la otra ficha está cómo reconocer respuestas sin leer. Aquí, en qué momento medir la atención cuando hay un experimento."]
---
## La idea
Una encuesta sortea dos textos sobre un impuesto. Después pregunta de qué trataba el texto y se quita a quien no acierta. Parece una limpieza razonable.

**El problema es que un texto es más difícil que el otro.** Con el fácil, pasan también algunos que leen por encima. Con el difícil, solo los cuidadosos. Los dos grupos que quedan ya no se parecen, aunque el sorteo los había hecho parecidos.

**Por eso se mide antes.** La pregunta de atención va antes del sorteo, con otro texto. Así no depende de la versión que tocó, y sirve para comparar a los atentos de un lado con los atentos del otro.

**Es un error muy común.** De 75 experimentos publicados en tres revistas de ciencia política entre 2012 y 2014, 35 usaron en el análisis algo medido después del tratamiento.

## Un ejemplo resuelto
Son datos inventados, con 1000 personas por texto. El texto no tiene ningún efecto. Hay 600 cuidadosas, y el 40 % está a favor del impuesto. Hay 400 apuradas, y el 70 % está a favor.

| | Texto fácil | Texto difícil |
|:--|--:|--:|
| Pasan, cuidadosas | 600 | 600 |
| Pasan, apuradas | 200 | 0 |
| A favor, entre las que pasan | 47.5 % | 40 % |
| A favor, entre todas | 52 % | 52 % |

:::anota
$$\frac{\n{1}{600\cdot0.40}+\n{2}{200\cdot0.70}}{800}=0.475$$
1 arriba | cuidadosas a favor
2 abajo | apuradas a favor que pasaron
:::
**Con el filtro sale un efecto de −7.5 puntos. El real es cero.** Entre todas las personas la diferencia es 0.

**La atención sí importa.** En un estudio, quienes acertaron tres preguntas sobre un texto previo cambiaron de opinión casi 20 puntos. Quienes no acertaron ninguna, 3.8. Como la pregunta iba antes del sorteo, esa comparación es válida.

## Problemas
### Efecto que crea el filtro
Un texto no tiene efecto. En cada grupo hay 600 personas cuidadosas, con 30 % a favor, y 400 apuradas, con 60 % a favor. Con el texto corto pasan el filtro las 600 cuidadosas y 300 apuradas. Con el largo, solo las cuidadosas. ¿Qué efecto del texto largo, en puntos, aparece entre quienes pasan?
:::respuesta -10 puntos
Correcto. Todo viene de quiénes quedaron.
:::
:::si 0
Ese es el efecto real. Al filtrar, la comparación da otra cosa.
:::
:::si -30
Comparaste a las cuidadosas con las apuradas. En el grupo del texto corto quedan de las dos.
:::
:::pista
Con el texto corto quedan $180+180$ a favor, de 900.
:::
:::solución
$$30-\frac{180+180}{900}\cdot100=30-40=-10$$
:::
### Lugar de la pregunta
Quieres saber si el texto funciona mejor con quienes leen con atención. ¿Dónde va la pregunta de atención?
:::opciones
- Antes del sorteo, sobre otro texto igual para todos :: Correcto. La atención queda medida sin que la versión influya.
- Justo después del texto sorteado :: Ahí la versión influye en quién acierta.
- Al final de la encuesta :: También va después del texto, y además mide el cansancio.
:::
:::pista
¿Qué no puede influir en la respuesta?
:::
:::solución
La primera. Ese texto previo se parece al del experimento en largo y en dificultad.
:::
### Comprobación después del texto
Después del texto se preguntó de qué trataba. Acertó el 80 % en un grupo y el 60 % en el otro. ¿Para qué sirve ese dato?
:::opciones
- Para decir si el texto se entendió, sin quitar a nadie :: Correcto. Describe el experimento. El efecto se calcula con todas las personas.
- Para quitar a quien falló :: Se compararían grupos distintos, y ya se ve que acertaron en partes desiguales.
- Para quitar gente hasta que los dos grupos acierten igual :: Aunque los porcentajes coincidan, quienes fallan en cada grupo pueden ser personas distintas.
:::
:::pista
¿Quiénes fallan en cada grupo?
:::
:::solución
La primera. Si muchos no entendieron, el efecto con todas las personas es el de ofrecer ese texto, tal como se lee en la vida real.
:::

## Cuándo no vale
- **No hay un experimento.** Si solo se quiere un porcentaje, quitar a quien contesta sin leer es otra decisión. También cambia a quién se representa.
- **Se controla en una regresión.** Agregar como control algo medido después del texto da el mismo problema: es un [[malos|mal control]].
- **Las preguntas trampa molestan.** "Marque la opción 3" puede poner a la gente a la defensiva. Una pregunta sobre un texto corto se siente natural.
- **Se quita gente medida antes.** Es válido para comparar, pero el resultado vale solo para los atentos. Suelen ser distintos en edad y estudios.

## En R
```r
pasa <- function(cui, apu, a, b) (cui * a + apu * b) / (cui + apu)
100 * c(facil = pasa(600, 200, .4, .7), dificil = pasa(600, 0, .4, .7))     # 47.5 40.0
100 * (pasa(600, 0, .3, .6) - pasa(600, 300, .3, .6))                       # -10
# Con la base: lm(favor ~ texto * atencion_previa, data = base)
```

## Para el informe
:::anota
"El efecto se calculó {1:con todas las personas sorteadas}. La atención se midió {2:antes de asignar el texto}. El {3:80 % y el 60 %} reconoció el tema de su texto."
1 arriba | nadie sale después del sorteo
2 abajo | permite comparar por atención
3 abajo | se informa, y no se usa como filtro
:::

## Dónde leerlo
- <a href="https://bpb-us-e1.wpmucdn.com/sites.dartmouth.edu/dist/5/2293/files/2021/03/post-treatment-bias.pdf" target="_blank" rel="noreferrer">Montgomery, Nyhan y Torres (2018)</a>, abierto y en inglés. Por qué no se filtra con algo medido después, y el conteo de artículos.
- <a href="https://www.cambridge.org/core/product/F0CDAA44C5393DEDA2E83A0E9AB3868A/core-reader" target="_blank" rel="noreferrer">Kane, Velez y Barabas (2023)</a>, abierto y en inglés. El texto previo para medir la atención.
