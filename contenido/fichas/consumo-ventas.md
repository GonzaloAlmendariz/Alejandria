---
en: survey coverage of sales, underreporting
simbolos: []
alias: [subdeclaración, subregistro del consumo, consumo de alcohol, consumo declarado, ventas y encuesta, cobertura de las ventas, underreporting, cigarrillos]
preguntas: ["¿La gente dice cuánto toma de verdad?", "¿Cómo compruebo un consumo declarado?"]
respuesta: "Se suma lo que dijo la encuesta y se compara con lo que se vendió. La división dice qué parte alcanza a ver la encuesta."
formula: |
  $$\text{cobertura}=\frac{\n{1}{\text{según la encuesta}}}{\n{2}{\text{según las ventas}}}$$
  1 arriba | por persona y año
  2 abajo | por persona y año, en la misma unidad
  lee | el consumo por persona que da la encuesta, dividido entre el que dan las ventas.
figura: consumo-ventas
confunde:
  - [recuerdo, "**\"Si la encuesta ve la mitad, multiplico a todos por dos.\"** Es falso como regla: unos callan más que otros. En la otra ficha el error viene de cuánto tiempo atrás se pregunta. Aquí se mide el error total con un dato de afuera."]
---
## La idea
Hay cosas que se declaran de menos: alcohol, cigarrillos, dulces, apuestas. Y casi todas se venden, así que alguien sabe cuánto se vendió: los impuestos, las fábricas, las aduanas.

**La comparación tiene tres pasos:**

1. Con la encuesta, estimar el consumo de un año por persona.
2. Con las ventas, calcular lo mismo. Se quita lo que se exporta y se suma lo que se importa.
3. Dividir.

**Un caso real.** En 39 encuestas de 23 países de Europa, la encuesta alcanzó a ver en promedio el **36.5 %** del alcohol que se consume. La mejor vio 64 % y la peor, 17 %. De licores se vio menos que de cerveza.

**¿A dónde va lo demás?** Hay varias razones a la vez. La gente olvida o calla. Los que más toman contestan menos encuestas, o no viven en una casa: están en cuarteles, en la calle o en residencias. Y la pregunta por "lo normal" borra las fiestas.

**No todos callan igual.** En Australia se comparó una pregunta general con otra que recorre lugar por lugar y bebida por bebida. La general quedó 33 % abajo. En mujeres de edad media, 49 %. En mujeres jóvenes, 15 %.

## Un ejemplo resuelto
Son datos inventados. La encuesta da 3.2 litros de alcohol puro por adulto al año. Las ventas, 8.
:::anota
$$\frac{3.2}{\n{1}{8}}=40\,\%$$
1 abajo | viene de los impuestos, sin exportaciones
:::
**La encuesta ve el 40 %.** ¿Se multiplica todo por $8/3.2=2.5$? Se mira qué pasa con dos grupos del mismo tamaño:

| | Dice | Por 2.5 | De verdad |
|:--|--:|--:|--:|
| Hombres | 5.0 | 12.5 | 12.0 |
| Mujeres | 1.4 | 3.5 | 4.0 |

El promedio queda en 8 en los dos casos. **La diferencia entre grupos, no:** la corrección pareja dice que ellos toman 3.6 veces lo que ellas, y en realidad son 3.

## Problemas
### Cobertura
La encuesta da 2.7 litros por adulto y las ventas, 6. ¿Qué porcentaje de las ventas ve la encuesta?
:::respuesta 45 %
Correcto.
:::
:::si 55
Es lo que no ve.
:::
:::si 2.22
Es la división al revés: por cuánto habría que multiplicar.
:::
:::pista
Lo que dice la encuesta va arriba.
:::
:::solución
$$\frac{2.7}{6}=0.45$$
:::
### Corrección pareja
La encuesta ve el 40 % de las ventas. Los jóvenes declaran 5 litros. Si todos callaran en la misma proporción, ¿cuántos litros tomarían los jóvenes?
:::respuesta 12.5
Correcto. Es una cuenta con un supuesto fuerte, y se escribe junto al número.
:::
:::si 2
Multiplicaste por 0.40. Lo declarado ya es la parte chica.
:::
:::si 7
Le sumaste un 40 %. Hay que dividir entre 0.40.
:::
:::pista
5 es el 40 % de un número.
:::
:::solución
$$\frac{5}{0.40}=12.5$$
:::
### Subida del consumo
De un año a otro, la encuesta sube de 3.0 a 3.6 litros y las ventas siguen en 8. Ese año se cambió el cuestionario: ahora se pregunta bebida por bebida. ¿Qué pasó?
:::opciones
- La encuesta ve más: la cobertura pasó de 37.5 % a 45 % :: Correcto. El consumo no cambió según las ventas. Sin ese dato, el informe habría dicho que se toma 20 % más.
- Se toma 20 % más :: Las ventas no se movieron.
- Las ventas están mal :: Puede haber contrabando, pero tendría que haber subido justo el año en que cambió el cuestionario.
:::
:::pista
¿Qué cambió ese año además del número?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Mucho se hace en casa o entra de contrabando.** Las ventas también quedan cortas. Se suma una estimación de lo no registrado.
- **Compran los turistas.** Las ventas incluyen lo que tomaron ellos y la encuesta, no.
- **Se vende y no se consume.** Pasa con los medicamentos y con la comida que se tira.
- **Se quiere el consumo total del país.** Para eso sirven mejor las ventas. La encuesta dice quién consume y cómo.

## En R
```r
c(cobertura = 3.2 / 8, factor = 8 / 3.2)                          # 0.4 2.5
dice <- c(hombres = 5.0, mujeres = 1.4); verdad <- c(12, 4)
rbind(pareja = 2.5 * dice, verdad)                                # 12.5 3.5; 12 4
c(2.5 * 5 / (2.5 * 1.4), 12 / 4)                                  # 3.571429 3.000000
c(100 * 2.7 / 6, 5 / .40, 100 * 3 / 8, 100 * 3.6 / 8)             # 45.0 12.5 37.5 45.0
```

## Para el informe
:::anota
"Los adultos declararon {1:3.2 litros al año, el 40 % de lo que indican las ventas}. {2:Los totales se toman de las ventas y las diferencias entre grupos, de la encuesta}. {3:Esas diferencias suponen que todos declaran de menos por igual}."
1 arriba | cuánto ve la encuesta
2 abajo | para qué sirve cada fuente
3 abajo | el supuesto, a la vista
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7427154" target="_blank" rel="noreferrer">Kilian y otros (2020)</a>, abierto y en inglés. Las 39 encuestas de Europa.
- <a href="https://pubmed.ncbi.nlm.nih.gov/25486405/" target="_blank" rel="noreferrer">¿A quién se le subestima el consumo? (2015)</a>, resumen abierto y en inglés. La comparación de preguntas en Australia, por edad y sexo.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4678949" target="_blank" rel="noreferrer">Por qué las encuestas ven menos que las ventas</a>, abierto y en inglés. Las razones, una por una.
