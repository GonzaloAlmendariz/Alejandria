---
en: heterogeneous treatment effects, causal forest, targeting
alias: [a quién le sirve más, efectos distintos por persona, efecto condicional, CATE, bosque causal, causal forest, uplift, aprendizaje automático en experimentos, focalizar por efecto]
preguntas: ["¿A quién le doy el programa si no alcanza para todos?", "¿Cómo busco a quiénes les sirve más sin inventar un grupo?"]
respuesta: "Se busca en una mitad de los datos quiénes parecen ganar más con el programa. Después se comprueba en la otra mitad si de verdad ganan más."
figura: a-quien-sirve
confunde:
  - [efectos-grupo, "Allí los grupos se escriben antes y son pocos. Aquí los propone un modelo que mira muchas características, y por eso hay que comprobarlo con otra gente."]
  - [clasificacion, "**\"A quien le va peor es a quien más le sirve.\"** Es falso como regla. Quien tiene más riesgo puede ser quien menos cambia con el programa. Predecir el resultado y predecir el efecto son dos cuentas distintas."]
---
## La idea
Una tutoría sube 6 puntos en promedio. El año que viene solo hay cupo para uno de cada cuatro alumnos. ¿A quiénes se les ofrece?

Mirar grupo por grupo hasta que uno salga muy bien es una mala idea: con bastantes grupos, siempre hay uno. La salida es **separar los datos**:

1. **Se parte la muestra al azar** en dos mitades.
1. **En la primera se aprende.** Un modelo estima, para cada tipo de alumno, cuánto cambia con la tutoría. Un método conocido es el **bosque causal** (*causal forest*), formado por muchos [[arboles|árboles]].
1. **En la segunda se comprueba.** Se ordena a esos alumnos por el efecto que el modelo predijo, se forman cuatro grupos y se calcula en cada uno la diferencia entre los sorteados con tutoría y sin ella.
1. **Se describe a los grupos.** ¿Qué tienen en común los que más ganan? Si no se puede decir en palabras simples, nadie podrá aplicarlo.

Si en la segunda mitad los cuatro grupos ganan lo mismo, el modelo no encontró nada que sirva. Es un resultado válido y frecuente.

## Un ejemplo resuelto
Experimento con 2000 alumnos. La segunda mitad tiene 1000, 250 por grupo, y en cada uno la mitad recibió tutoría. El puntaje varía 20 puntos. Datos inventados.

| Grupo, por efecto predicho | En la mitad donde aprendió | En la otra mitad |
|:--|--:|--:|
| El cuarto más alto | 19 | **12** |
| El segundo | 9 | 6 |
| El tercero | 3 | 4 |
| El más bajo | −7 | **2** |

La primera columna exagera: el modelo se ajustó al azar de esos alumnos. Solo se informa la segunda.

**¿Es real la diferencia?** Entre el grupo más alto y el más bajo hay 10 puntos:
:::anota
$$\text{error}=\sqrt{\n{1}{2}\cdot\n{2}{\Bigl(\frac{20^2}{125}+\frac{20^2}{125}\Bigr)}}=3.6$$
1 arriba | dos grupos que se restan
2 abajo | la varianza del efecto en cada uno
:::
El intervalo va de 3 a 17 puntos. Hay diferencia.

**Qué se gana.** Con 250 cupos dados al cuarto más alto se suman $250\cdot12=3000$ puntos. Repartidos al azar serían $250\cdot6=1500$.

## Problemas
### Cuánto se gana al elegir
Hay 300 cupos. El efecto promedio es de 5 puntos. En el grupo que el modelo señala, y que se comprobó con otra gente, es de 9. ¿Cuántos puntos más se suman en total si los cupos van a ese grupo y no al azar?
:::respuesta 1200 puntos
Correcto.
:::
:::si 2700
Es el total con ese grupo. Falta restar lo que daría el azar.
:::
:::si 1500
Es lo que daría el azar.
:::
:::pista
La ganancia por cupo es $9-5$.
:::
:::solución
$300\cdot(9-5)=1200$.
:::
### Riesgo y efecto
Un modelo predice muy bien qué alumnos sacarán la peor nota. ¿Alcanza para decidir a quién dar la tutoría, si se quiere sumar la mayor mejora posible?
:::opciones
- No, porque predice la nota y no cuánto cambia con la tutoría :: Correcto. Los de peor nota pueden faltar tanto que la tutoría no les llega.
- Sí, porque son los que más la necesitan :: Es una buena razón de justicia. No asegura que sean los que más mejoran.
- Sí, si el modelo acierta más de 90 % :: Acierta en otra pregunta.
:::
:::pista
¿Qué dos notas de un mismo alumno habría que conocer?
:::
:::solución
La primera. Elegir por necesidad es legítimo. Se dice que ese es el criterio, y se mide cuánta mejora total se deja de ganar.
:::
### Los mismos datos
Un informe dice: "Con aprendizaje automático encontramos que el programa funciona en mujeres jóvenes de zona rural, con un efecto de 25 puntos". ¿Qué preguntas primero?
:::opciones
- Si ese efecto se calculó con gente que el modelo no había visto :: Correcto. Con los mismos datos, casi cualquier búsqueda encuentra un grupo con un efecto grande.
- Qué algoritmo usaron :: Importa menos. Cualquiera exagera si se evalúa con lo que ya vio.
- Si la muestra tiene suficientes mujeres :: También importa, pero después. Un grupo elegido por salir alto exagera aunque sea grande.
:::
:::pista
Compara las dos columnas del ejemplo.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Sin sorteo,** las diferencias entre grupos pueden venir de quién se inscribió.
- **Con poca gente** no se ve nada. Si el efecto promedio apenas se distingue de cero, partir en cuatro es peor.
- **Una característica que no se puede usar para elegir** no ayuda: porque nadie la conoce al inscribir, porque es ilegal o porque sería injusto.
- **El modelo describe dónde cambia el efecto, no por qué.** La edad puede estar en lugar de otra cosa.
- **Con una sola partición, el resultado depende del azar.** Los métodos actuales repiten la separación muchas veces y juntan los resultados.

## Para el informe
:::anota
"El efecto fue de 12 puntos en el cuarto de alumnos con mayor beneficio previsto y de 2 en el menor, {1:medido en alumnos que no se usaron para construir la predicción}. Los primeros {2:vivían cerca y habían faltado poco}. {3:Es una pista para ofrecer los cupos, y conviene confirmarla el próximo año}."
1 arriba | cómo se comprobó
2 abajo | en palabras que se puedan aplicar
3 abajo | qué tan firme es
:::

## Dónde leerlo
- Banco Mundial, Development Impact, <a href="https://blogs.worldbank.org/en/impactevaluations/whats-new-analysis-heterogeneous-treatment-effects" target="_blank" rel="noreferrer">What's new in the analysis of heterogeneous treatment effects</a>, en inglés. Explica la separación en partes y cómo describir a los grupos.
- Chernozhukov, Demirer, Duflo y Fernández-Val, <a href="https://www.nber.org/papers/w24678" target="_blank" rel="noreferrer">Generic Machine Learning Inference on Heterogeneous Treatment Effects</a>, en inglés. Es la referencia técnica. No se leyó completa.
