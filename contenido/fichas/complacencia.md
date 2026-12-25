---
en: experimenter demand effects, Hawthorne effect
alias: [complacencia, respuesta para agradar, efecto Hawthorne, efecto de observación, demanda del experimentador, experimenter demand effect, Hawthorne effect, social desirability in evaluation]
preguntas: ["¿Y si los beneficiarios dicen que mejoraron para quedar bien?", "¿Preguntar mucho cambia lo que hace la gente?", "¿Le creo a una encuesta que hace el mismo programa?"]
respuesta: "Es cuando la gente responde o actúa como cree que espera quien pregunta. Infla el efecto si ocurre más en el grupo con programa."
figura: complacencia
confunde:
  - [aquiescencia, "**\"Si los dos grupos responden la misma encuesta, este problema se cancela.\"** Es falso. Se cancela solo si agradan por igual. El grupo con programa tiene más motivos: sabe qué se le enseñó y a quién agradecer."]
  - [sensible, "Las preguntas sensibles se responden mal por vergüenza o miedo, en cualquier encuesta. Aquí el motivo es el propio programa."]
  - [antes-recordado, "Esa trata de otra causa: al aprender, la gente se juzga con más exigencia."]
---
## La idea
Un programa enseña a lavarse las manos. Al final pregunta: "¿Se lava las manos antes de comer?". Quien asistió a seis charlas sabe qué respuesta se espera.

Hay dos cosas distintas:

- **Decir otra cosa.** La conducta no cambió y la respuesta sí. En inglés se habla de *demand effects*.
- **Hacer otra cosa porque alguien mira.** Mientras dura la visita, la gente sí se lava. Se le suele llamar **efecto Hawthorne**.

Lo que importa para una evaluación es **la diferencia entre los grupos**. Si los dos agradan por igual, la resta lo elimina. Si solo agrada el grupo con programa, todo ese exceso se suma al efecto.

**Cómo se reduce:**

1. **Medir sin preguntar,** en una parte de la muestra al menos: el jabón que queda, los registros de la escuela, una observación.
1. **Separar a quien mide de quien da el programa.** Otra institución, otro uniforme, otro día.
1. **No contar la hipótesis.** El cuestionario habla de salud del hogar, y el lavado es una pregunta entre muchas.
1. **Preguntar por hechos** recientes y concretos, no por opiniones sobre el programa.

## Un ejemplo resuelto
Se sortearon familias. Se preguntó por el lavado a todas, y en una parte se midió además con un jabón que registra su uso. Datos inventados.

| Medida | Con programa | Sin programa | Diferencia |
|:--|--:|--:|--:|
| Lo que dicen | 80 % | 50 % | 30 puntos |
| Lo que registra el jabón | 42 % | 34 % | 8 puntos |
| Exceso al responder | 38 puntos | 16 puntos | 22 puntos |

Los dos grupos dicen más de lo que hacen. El exceso del grupo sin programa se resta solo. El que sobra en el otro, 22 puntos, estaba entrando como efecto. El programa sirve, con 8 puntos y no con 30.

## Problemas
### Efecto inflado
Con programa, el 70 % dice que lee con sus hijos y el 45 % lo hace. Sin programa, lo dice el 50 % y lo hace el 40 %. ¿Cuántos puntos del efecto declarado se deben a las respuestas para agradar?
:::respuesta 15
Correcto. El efecto declarado es 20 y el real, 5.
:::
:::si 25
Ese es el exceso del grupo con programa. Falta restar el del otro grupo.
:::
:::si 20
Ese es todo el efecto declarado. Una parte es real.
:::
:::si 5
Ese es el efecto real.
:::
:::pista
Exceso de un grupo menos exceso del otro.
:::
:::solución
$(70-45)-(50-40)=25-10=15$ puntos.
:::
### Quién hace la encuesta
Una ONG quiere que sus propias promotoras hagan la encuesta final, porque conocen a las familias. ¿Qué le respondes?
:::opciones
- Que la haga otro equipo, y que las promotoras ayuden a ubicar a las familias :: Correcto. Se aprovecha lo que saben sin ponerlas a preguntar por su propio trabajo.
- Que está bien, porque habrá más confianza :: La confianza ayuda a que abran la puerta. También hace más difícil decir que el programa no sirvió.
- Que las promotoras encuesten solo al grupo con programa :: Los dos grupos quedarían medidos por equipos distintos, y la diferencia mezclaría las dos cosas.
:::
:::pista
¿A quién le cuesta más decirle que no cambió nada?
:::
:::solución
La primera. El mismo equipo de fuera encuesta a los dos grupos.
:::
### Una prueba con dos mensajes
A la mitad de las familias, elegida al azar, se le dice al empezar la encuesta que "se espera que el lavado haya aumentado". A la otra mitad no se le dice nada. ¿Para qué sirve?
:::opciones
- Para ver cuánto se mueven las respuestas cuando se empuja a propósito :: Correcto. Si casi no cambian ni con ese empujón, es difícil que el resultado se deba a querer agradar.
- Para que las familias respondan con más sinceridad :: Hace lo contrario, y a propósito.
- Para aumentar el efecto del programa :: El mensaje llega cuando el programa ya terminó.
:::
:::pista
Es un sorteo dentro de la encuesta.
:::
:::solución
La primera. Da una cota: lo que se mueve con el empujón es más de lo que se movería sin él. Conviene probarlo en una parte chica de la muestra.
:::

## Cuándo no vale
- **No se puede suponer que es enorme.** Un estudio que empujó las respuestas a propósito en juegos en línea halló, con mensajes suaves, un cambio medio de 0.13 desviaciones estándar.
- **Tampoco que es chico en tu caso.** En un programa con transferencias, visitas repetidas y miedo a perder el beneficio, los motivos son otros.
- **Medir sin preguntar también tiene errores.** Un registro escolar puede estar inflado, y quien se sabe observado cambia lo que hace.

## Para el informe
:::anota
"El lavado declarado subió 30 puntos. {1:Con el jabón que registra su uso, medido en 200 hogares, subió 8}. {2:La conclusión se basa en la segunda medida}."
1 arriba | las dos cifras, sin esconder ninguna
2 abajo | se dice cuál manda
:::

## Dónde leerlo
- David McKenzie, 2018, <a href="https://blogs.worldbank.org/impactevaluations/more-experimenter-demand-effects" target="_blank" rel="noreferrer">More on experimenter demand effects</a>, blog del Banco Mundial, en inglés. Resume el estudio de De Quidt, Haushofer y Roth y explica por qué en campo puede ser distinto.
- De Quidt, Haushofer y Roth, 2018, <a href="https://www.aeaweb.org/doi/10.1257/aer.20171330" target="_blank" rel="noreferrer">Measuring and bounding experimenter demand</a>, en inglés. Se leyó solo el resumen.
