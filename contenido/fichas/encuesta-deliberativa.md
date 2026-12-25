---
en: deliberative poll
simbolos: []
alias: [encuesta deliberativa, sondeo deliberativo, opinión informada, deliberación, fishkin, deliberative polling]
preguntas: ["¿Qué pensaría la gente si conociera el tema?", "¿La opinión cambia después de informarse?"]
respuesta: "Se encuesta a una muestra sorteada, se la reúne con información equilibrada y se le vuelve a preguntar. El cambio muestra qué opinaría la gente si conociera el tema."
formula: |
  $$D=(\n{1}{d_1-d_0})-(\n{2}{e_1-e_0})$$
  1 arriba | cambio de quienes deliberaron
  2 abajo | cambio de quienes no
  lee | el efecto es el cambio de quienes deliberaron, menos el cambio de quienes no fueron.
figura: encuesta-deliberativa
confunde:
  - [grupos-focales, "**\"Es un grupo focal grande.\"** Es falso. Los asistentes salen de una muestra sorteada y responden el mismo cuestionario antes y después. En la otra ficha interesa lo que se conversa, y no un porcentaje."]
---
## La idea
Se pregunta por la reforma de pensiones y el 60 % opina. La mitad nunca había pensado en el tema. **La encuesta mide lo que la gente dice hoy, sepa o no.** Quien decide a veces quiere otra cosa: qué diría después de escuchar las dos partes.

El método lo propuso James Fishkin. Los pasos:

1. Se encuesta a una **muestra sorteada.**
1. Se invita a las mismas personas a un encuentro de uno o más días. Se paga el viaje.
1. Reciben un cuadernillo con los argumentos **de cada lado,** revisado por los dos.
1. Conversan en grupos pequeños con alguien neutral que modera, y hacen preguntas a especialistas de posiciones distintas.
1. Responden **el mismo cuestionario.**

**El cambio puede ser grande.** En Australia, en 1999, el apoyo a la república pasó de 53 a 73 % entre los participantes.

**No toda la diferencia viene de conversar.** En esos días hubo noticias. Y quienes aceptan ir no son como los demás. Por eso se vuelve a encuestar también a una parte de la muestra que **no fue.**

## Un ejemplo resuelto
Son datos inventados. Apoyo a subir la tarifa del agua para arreglar las redes:

| | Antes | Después | Cambio |
|---|--:|--:|--:|
| Fueron al encuentro | 40 % | 58 % | 18 |
| No fueron | 42 % | 46 % | 4 |

:::anota
$$(\n{1}{58-40})-(\n{2}{46-42})=14\text{ puntos}$$
1 arriba | cambio de los asistentes
2 abajo | lo que habría cambiado de todos modos
:::
Es una resta como la de [[did|diferencias en diferencias]], con el mismo supuesto: sin el encuentro, los dos grupos habrían cambiado igual.

**Cómo se dice.** "Tras informarse, el apoyo sube." Y no: "el 58 % de la ciudad apoya la tarifa". La ciudad no estuvo en el encuentro.

## Problemas
### Efecto del encuentro
Entre los asistentes, el apoyo a una ciclovía pasó de 35 a 60 %. Entre los que no fueron, de 38 a 43 %. ¿Cuántos puntos se atribuyen al encuentro?
:::respuesta 20
Correcto.
:::
:::si 25
Ese es el cambio de los asistentes. Los demás también cambiaron 5.
:::
:::si 17
Comparaste solo el final. Los grupos no partían del mismo punto.
:::
:::pista
$(60-35)-(43-38)$.
:::
:::solución
$$25-5=20$$
:::
### Cambios que se tapan
De 200 asistentes, 50 pasaron de estar en contra a estar a favor y 20 hicieron el camino inverso. ¿En cuántos puntos porcentuales cambió el apoyo?
:::respuesta 15
Correcto. Y conviene decir también que cambió de opinión el 35 %.
:::
:::si 35
Ese es el porcentaje que cambió de opinión, en los dos sentidos.
:::
:::si 25
Faltan los 20 que se fueron al otro lado.
:::
:::pista
$(50-20)/200$.
:::
:::solución
$$\frac{50-20}{200}=15\,\%$$
:::
### Titular del municipio
Tras una encuesta deliberativa, un municipio publica: "El 70 % de los vecinos apoya el proyecto". ¿Qué se corrige?
:::opciones
- Que el 70 % es de quienes se informaron, y que antes del encuentro apoyaba el 48 % :: Correcto. Las dos cifras juntas cuentan lo que pasó.
- Nada, la muestra fue sorteada :: El sorteo hace que la primera encuesta represente a los vecinos. La segunda representa a vecinos que pasaron dos días informándose.
- Que el método no sirve para dar porcentajes :: Sí da porcentajes. Hay que decir de quién son.
:::
:::pista
¿Quién más pasó dos días escuchando a las dos partes?
:::
:::solución
La primera. Si el proyecto necesita apoyo hoy, el 48 % es la cifra que importa.
:::

## Cuándo no vale
- **Predecir una votación.** La gente votará sin haber estado en el encuentro.
- **Información de un solo lado.** Si el cuadernillo lo escribe quien promueve la obra, se mide su publicidad.
- **Muy pocos aceptan ir.** Se comparan los que fueron con la primera encuesta: edad, estudios y opinión inicial.
- **Presión del grupo.** Quien queda en minoría puede callarse. Por eso el cuestionario se responde en privado.

## En R
```r
antes <- c(fueron = 40, no = 42); despues <- c(fueron = 58, no = 46)
cambio <- despues - antes
cambio                                  # 18 4
unname(cambio["fueron"] - cambio["no"]) # 14
100 * (50 - 20) / 200                   # 15
```

## Para el informe
:::anota
"Entre {1:los 210 asistentes, sorteados}, el apoyo pasó de {2:40 a 58 %}. {3:Entre quienes no asistieron subió 4 puntos}. {4:La cifra describe una opinión informada, y no la opinión actual de la ciudad}."
1 arriba | cómo se eligieron
2 abajo | las dos cifras
3 abajo | la comparación
4 abajo | qué representa
:::

## Dónde leerlo
- <a href="https://lkyspp.nus.edu.sg/docs/default-source/ips/deliberative_polling_synopsis.pdf" target="_blank" rel="noreferrer">Síntesis de la encuesta deliberativa, Singapur</a>, abierta, en inglés. Los pasos y los resultados en varios países, contados por un centro que apoya el método.
