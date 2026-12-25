---
en: problem tree, root cause analysis, Pareto
simbolos: []
alias: [árbol de problemas, árbol de objetivos, análisis de causas, causa raíz, cinco porqués, diagrama de Pareto, espina de pescado, problem tree, root cause analysis, five whys, Ishikawa]
preguntas: ["¿Cómo defino el problema de un proyecto?", "¿Cuál es la causa de fondo?", "¿Por cuál causa empiezo?"]
respuesta: "Se escribe el problema como algo que le pasa a la gente, abajo sus causas y arriba sus efectos. Después se cuenta cuánto pesa cada causa, para elegir."
formula: |
  $$\text{peso de una causa}=\frac{\n{1}{\text{casos con esa causa}}}{\n{2}{\text{todos los casos}}}$$
  1 arriba | contados, no supuestos
  2 abajo | todos los que tienen el problema
  lee | el peso de una causa es la parte de los casos en que aparece.
figura: arbol-problemas
confunde:
  - [teoria-cambio, "La teoría del cambio dice cómo se espera que un programa funcione. El árbol va antes: dice qué ocurre hoy y por qué."]
  - [causas, "**\"Si está en el árbol, es una causa.\"** Es falso. El árbol reúne lo que la gente cree. Cada flecha es una afirmación que se puede comprobar, y varias caerán."]
---
## La idea
Un municipio escribe: "El problema es que falta una biblioteca". Con ese enunciado, la única solución posible es construir una biblioteca. **¿Qué le pasa a la gente por no tenerla?** Si la respuesta es que los niños leen poco, eso es el problema, y hay más de una manera de atenderlo.

**Cómo se arma:**

1. **El problema, en el centro.** Una situación mala que vive alguien, no la falta de una solución. Uno solo.
1. **Los efectos, arriba.** ¿Qué pasa por culpa de esto?
1. **Las causas, abajo.** Para cada una se pregunta otra vez por qué.
1. **Se revisa cada flecha en voz alta:** "ocurre A, y por eso ocurre B". Si suena raro, está mal puesta.
1. **Se busca un dato para cada causa.** La que no lo tiene se marca como duda.
1. **Se da vuelta.** Cada causa se convierte en un medio y el problema, en objetivo. De ahí sale el [[marco-logico|marco lógico]].

**No basta con preguntar cinco veces por qué.** Ese método sigue un solo camino y se detiene en una causa. En un error de medicación revisado en un artículo, el camino de los cinco porqués llegó a una causa. El árbol completo tenía más de 75.

## Un ejemplo resuelto
**Problema:** la mitad de las madres deja el taller antes de terminar. Se llamó a las 120 que lo dejaron. Cifras inventadas.

| Causa principal | Madres | Peso | Acumulado |
|:--|--:|--:|--:|
| Horario de trabajo | 54 | 45 % | 45 % |
| No tenía con quién dejar a los hijos | 36 | 30 % | 75 % |
| El local queda lejos | 18 | 15 % | 90 % |
| No le interesó | 12 | 10 % | 100 % |

:::anota
$$\frac{\n{1}{54+36}}{\n{2}{120}}=\n{3}{0.75}$$
1 arriba | las dos primeras
2 abajo | todas las que lo dejaron
3 arriba | tres de cada cuatro
:::
Antes de preguntar, el equipo creía que el taller era aburrido. Era la última causa. Cambiar el contenido habría ayudado, como mucho, a una de cada diez.

A una tabla ordenada así, con su acumulado, se le llama **diagrama de Pareto**. Muchas veces dos o tres causas reúnen la mayor parte. No siempre, y por eso se cuenta.

## Problemas
### Las dos primeras
De 200 reclamos, 90 son por demora, 50 por mal trato, 40 por errores en el recibo y 20 por otras cosas. ¿Qué parte se atiende resolviendo las dos causas más frecuentes?
:::respuesta 0.7
Correcto.
:::
:::si 0.45
Es solo la primera.
:::
:::si 0.5
Contaste causas, 2 de 4. Se cuentan reclamos.
:::
:::pista
Suma los reclamos de las dos primeras.
:::
:::solución
$(90+50)/200=0.7$.
:::
### El enunciado
¿Cuál está bien escrito como problema central?
:::opciones
- Uno de cada tres niños del distrito tiene anemia :: Correcto. Le pasa a alguien, es malo y se puede medir.
- Falta un programa de suplementos de hierro :: Es la falta de una solución. Ya decidió la respuesta.
- La población no toma conciencia de la nutrición :: No dice qué pasa, y echa la culpa a quien lo sufre.
:::
:::pista
¿Cuál no trae la solución adentro?
:::
:::solución
La primera.
:::
### La causa que nadie comprobó
En el taller, todos dicen que los jóvenes dejan de estudiar porque "no les interesa". No hay datos. ¿Qué haces?
:::opciones
- La pones marcada como duda y preguntas a jóvenes que dejaron :: Correcto. Puede ser cierta. También puede ser lo que creen los adultos.
- La pones como principal, porque hay acuerdo :: El acuerdo dice qué piensa el taller, no qué les pasa a los jóvenes.
- La quitas, porque no tiene datos :: Se perdería una idea que quizá sea correcta.
:::
:::pista
¿Quién falta en ese taller?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las causas se juntan.** Una madre puede dejar el taller por el horario y por la distancia. Se decide si se anota la principal o todas, y se dice.
- **La causa más frecuente no siempre es la que conviene atacar.** Cuenta también cuánto se puede cambiar y cuánto cuesta.
- **Lo que la gente da como razón** no siempre es la causa: puede dar la que suena mejor.
- **Las flechas van en un solo sentido** y la realidad da vueltas. La pobreza dificulta estudiar, y no estudiar mantiene la pobreza.

## Para el informe
:::anota
"La mitad de las madres deja el taller. {1:Tres de cada cuatro lo hacen por el horario o por no tener con quién dejar a sus hijos}, según {2:llamadas a las 120 que lo dejaron}. {3:El contenido fue la causa principal para una de cada diez}."
1 arriba | dónde está el mayor peso
2 abajo | cómo se supo
3 abajo | lo que se creía y no era
:::

## Dónde leerlo
- ILPES, <a href="https://aulavirtual.agro.unlp.edu.ar/pluginfile.php/55384/mod_resource/content/0/Heramienta_para_Focalizar_Problema_-_Arbol_de_problmas.pdf" target="_blank" rel="noreferrer">árbol de problemas y árbol de objetivos</a>. Explica los pasos y el error de escribir "falta de".
- Card, 2016, <a href="https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full" target="_blank" rel="noreferrer">The problem with "5 whys"</a>, en inglés. De ahí sale el caso de las 75 causas.
