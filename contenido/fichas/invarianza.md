---
en: measurement invariance, configural, metric, scalar
simbolos: []
alias: [invarianza de medición, invarianza factorial, invarianza métrica, invarianza escalar, comparabilidad entre grupos, comparabilidad entre países, equivalencia de medida, measurement invariance]
preguntas: ["¿Puedo comparar el promedio de una escala entre dos países?", "¿Miden lo mismo la versión en quechua y la de castellano?"]
respuesta: "Una escala puede funcionar distinto en dos grupos. Antes de comparar sus promedios se comprueba que, con el mismo nivel real, los dos responderían igual."
formula: |
  $$\n{1}{0.25}-\frac{\n{2}{0.4}}{\n{3}{4}}=0.15$$
  1 arriba | diferencia que se ve en la escala
  2 arriba | lo que sube una sola pregunta por su traducción
  3 abajo | preguntas de la escala
  lee | cero veinticinco, menos cero punto cuatro dividido entre cuatro, da cero quince.
figura: invarianza
confunde:
  - [item-sesgado, "Es el mismo problema mirado pregunta por pregunta, en pruebas con respuestas correctas. Aquí se mira la escala completa."]
  - [equivalencia, "Ahí se prueba que dos efectos son casi iguales. Aquí, que una escala mide lo mismo en dos grupos."]
---
## La idea
La confianza en la policía sale más alta en la versión en quechua. Puede que haya más confianza. También puede que una palabra traducida suene más suave y se marque más. La cifra no distingue las dos cosas.

Se revisa por niveles, y cada uno permite comparar algo más:

| Nivel | Qué es igual en los grupos | Qué se puede comparar |
|:--|:--|:--|
| De forma (configural) | las mismas preguntas miden lo mismo | nada todavía |
| De cargas (métrica) | cuánto depende cada pregunta del factor | cómo se relaciona con otras cosas |
| De punto de partida (escalar) | qué se contesta con el mismo nivel real | **los promedios** |

**Cómo se hace.** Se ajusta el [[confirmatorio|modelo confirmatorio]] en los dos grupos y se le pide que las cargas sean iguales. Si el ajuste casi no empeora, se acepta. Después se pide lo mismo con los puntos de partida. Una regla común acepta que el CFI baje hasta 0.01. No hay acuerdo sobre ese número.

**Falla seguido.** Una revisión de 269 comprobaciones encontró que el nivel de los promedios se cumplía por completo en 58 % y en parte en 27 %.

## Un ejemplo resuelto
Una escala promedia 4 preguntas, de 1 a 5. En la versión B, con datos inventados, el promedio es 0.25 más alto que en la A. La revisión muestra que tres preguntas funcionan igual. En la cuarta, con la misma confianza, quien contesta en B marca 0.4 más.
:::anota
$$\n{1}{0.25}-\n{2}{\frac{0.4}{4}}=\n{3}{0.15}$$
1 abajo | lo que muestra el informe
2 arriba | lo que pone la traducción
3 abajo | la diferencia de confianza
:::
Una pregunta de cuatro explica 40 % de la diferencia.

**Qué se hace.** Se compara con las tres preguntas que funcionan igual, o con un modelo que deja libre la cuarta. Se informan las dos cuentas. Y se corrige la traducción para la próxima vez.

## Problemas
### Diferencia que pone una pregunta
Una escala promedia 5 preguntas. En un grupo, una de ellas se marca 0.6 más alta por su redacción, con el mismo nivel real. ¿Cuánto sube el promedio de la escala por eso?
:::respuesta 0.12
Correcto.
:::
:::si 0.6
Eso sube la pregunta. En la escala se reparte entre las cinco.
:::
:::si 0.15
Dividiste entre las otras cuatro. El promedio divide entre todas.
:::
:::pista
$0.6/5$.
:::
:::solución
$0.6/5=0.12$. Muchos estudios celebran diferencias de ese tamaño entre países.
:::
### Solo cargas iguales
En dos países, las cargas son iguales y los puntos de partida no. ¿Qué comparación es válida?
:::opciones
- Si la confianza va con la edad de la misma manera en los dos :: Correcto. Para comparar relaciones basta con las cargas.
- Cuál de los dos países confía más :: Para eso los puntos de partida tienen que ser iguales.
- Ninguna :: Con las cargas iguales ya se pueden comparar relaciones.
:::
:::pista
Mira la segunda fila de la tabla.
:::
:::solución
Las relaciones, sí. Los promedios, no: la diferencia mezcla la confianza con la forma de contestar.
:::
### Un ranking de países
Un informe ordena 30 países por su puntaje en una escala de felicidad traducida a 22 idiomas. No menciona la invarianza. ¿Qué le preguntas a quien lo escribió?
:::pista
Hay al menos tres razones por las que dos países pueden diferir.
:::
:::solución
Si comprobó que la escala funciona igual en todos, en qué preguntas falla y cuánto cambia el orden al quitarlas. También cómo se tradujo. Con 30 países, la invarianza completa casi nunca se cumple, así que lo honesto es mostrar el orden de varias maneras.
:::

## Cuándo no vale
- **Que se cumpla no prueba que mida bien.** Las dos versiones pueden fallar de la misma manera.
- **Si todas las preguntas se marcan más alto en un grupo** en la misma medida, esta prueba no lo ve: parece una diferencia real.
- **Con muchos grupos** casi siempre falla el nivel de los promedios. Hay métodos que aceptan diferencias chicas.
- **Con muestras enormes** la prueba de ji cuadrado rechaza por diferencias sin importancia.

## En R
```r
library(lavaan)
# m <- "confianza =~ p1 + p2 + p3 + p4"
# forma  <- cfa(m, d, group = "idioma")
# cargas <- cfa(m, d, group = "idioma", group.equal = "loadings")
# partida <- cfa(m, d, group = "idioma", group.equal = c("loadings", "intercepts"))
# sapply(list(forma, cargas, partida), fitMeasures, "cfi"); lavTestScore(partida)
0.25 - 0.4 / 4                                       # 0.15
```

## Para el informe
"La escala mide lo mismo en las dos versiones, salvo la pregunta 4, que en quechua se marca 0.4 más alta con el mismo nivel de confianza. Sin ella, la diferencia baja de 0.25 a 0.15."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5145197" target="_blank" rel="noreferrer">Putnick y Bornstein</a> explican los niveles y revisan cómo se informan en la práctica. De ahí salen los porcentajes de esta ficha. En inglés y abierto.
