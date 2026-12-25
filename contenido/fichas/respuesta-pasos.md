---
en: response process, cognitive aspects of survey methodology
simbolos: []
alias: [proceso de respuesta, modelo de Tourangeau, comprensión, recuperación, juicio, satisficing, respuesta por salir del paso, error de respuesta, response process, CASM]
preguntas: ["¿Por qué la gente contesta mal una pregunta sencilla?", "¿En qué parte de la pregunta está el problema?"]
respuesta: "Para contestar hay que entender la pregunta, recordar, hacer un juicio y elegir una opción. Cada paso falla a su manera y se corrige de otra."
formula: |
  $$\n{1}{P(\text{bien})}=\n{2}{p_1}\,p_2\,p_3\,\n{3}{p_4}$$
  1 arriba | que la respuesta sea la que buscabas
  2 abajo | entiende lo mismo que tú
  3 abajo | encuentra su opción en la lista
  lee | la respuesta sirve solo si los cuatro pasos salen bien.
figura: respuesta-pasos
confunde:
  - [error-total, "**\"Si contesta mal es porque miente.\"** Es falso casi siempre. Muchas veces entendió otra cosa, no lo recuerda o no encontró su opción. El error total recorre la encuesta completa. Aquí se mira por dentro uno solo de sus pasos, la respuesta."]
---
## La idea
Preguntas: "¿Cuántas veces fue al médico en los últimos doce meses?". En unos segundos, la persona hace cuatro cosas:

1. **Comprender** (*comprehension*). ¿La dentista cuenta como médico? ¿Y llevar a un hijo?
1. **Recordar** (*retrieval*). Busca las visitas en su memoria. Las de hace diez meses aparecen menos.
1. **Juzgar** (*judgment*). Si no las puede contar, calcula: "una cada dos meses, serán seis".
1. **Responder** (*response*). Convierte ese seis en una de tus opciones y decide si te lo dice.

**Saber qué paso falla dice qué corregir.** Una definición arregla el primero. Un período más corto ayuda al segundo. Una lista de casos, al tercero. Mejores opciones o más privacidad, al cuarto.

**Contestar por salir del paso** (*satisficing*) es saltarse pasos: elegir la primera opción razonable, decir que sí a todo o marcar siempre el mismo número. Aumenta cuando la pregunta es difícil, la persona está cansada o el tema no le importa. Por eso las últimas preguntas de un cuestionario largo salen peor.

## Un ejemplo resuelto
En una pregunta sobre atención médica, supón que cada paso sale bien con estas probabilidades, dado que salieron bien los anteriores: 0.95 al comprender, 0.80 al recordar, 0.95 al juzgar y 0.90 al responder.

:::anota
$$\n{1}{0.95}\cdot\n{2}{0.80}\cdot0.95\cdot0.90=\n{3}{0.65}$$
1 arriba | casi todos entienden lo mismo
2 abajo | el paso más débil
3 arriba | una de cada tres respuestas falla
:::

Ningún paso parece grave por separado. Si acortas el período y el segundo sube a 0.95, el total pasa a 0.77. Si en su lugar llevas el primero a la perfección, solo llega a 0.68. Conviene empezar por el paso más débil.

Estos números son inventados. En la práctica se estiman con [[cognitiva|entrevistas cognitivas]] o comparando con un registro.

## Problemas
### Paso que falla
En "¿Cuál es el ingreso de su hogar?", varias personas dan solo su propio sueldo. ¿Qué paso falla?
:::opciones
- Comprender :: Correcto. Entendieron "hogar" como "yo". Se corrige con una definición o preguntando persona por persona.
- Recordar :: Recuerdan bien su sueldo. Lo que falta es saber que había que sumar los demás.
- Responder :: Encontraron cómo decirlo. El número que dicen contesta otra pregunta.
:::
:::pista
¿Contestaron mal tu pregunta o contestaron bien otra?
:::
:::solución
La primera.
:::
### Probabilidad de una respuesta correcta
En una pregunta, los cuatro pasos salen bien con probabilidad 0.90, 0.70, 1 y 0.90, cada una dado que salieron bien los anteriores. ¿Qué porcentaje de las respuestas sirve?
:::respuesta 56.7 % 
Correcto. Casi la mitad de las respuestas tiene algún problema.
:::
:::si 87.5
Promediaste los cuatro pasos. Tienen que salir bien todos, uno tras otro.
:::
:::si 70
Ese es solo el paso más débil. Los demás también quitan respuestas.
:::
:::pista
Para que la respuesta sirva tienen que ocurrir las cuatro cosas.
:::
:::solución
$$0.90\cdot0.70\cdot1\cdot0.90=0.567$$
:::
### Orden de las correcciones
Con esas cuatro probabilidades, 0.90, 0.70, 1 y 0.90, solo puedes mejorar un paso en 0.10. ¿Cuál eliges?
:::opciones
- El de 0.70 :: Correcto. El total pasa a 0.648. Subir uno de 0.90 a 1 lo deja en 0.63.
- Uno de los de 0.90, para dejarlo perfecto :: Sube a 0.63. Con el más débil se llega a 0.648.
- Cualquiera, porque el aumento es el mismo :: Los pasos se multiplican. Sumar 0.10 al más débil lo mejora en una proporción mayor.
:::
:::pista
Calcula el producto en los dos casos.
:::
:::solución
La primera. $0.90\cdot0.80\cdot0.90=0.648$ y $1\cdot0.70\cdot0.90=0.63$.
:::

## Cuándo no vale
- **Los pasos no siempre van en ese orden.** Al ver las opciones, algunas personas vuelven atrás y cambian lo que habían entendido.
- **Una opinión puede no existir antes de la pregunta.** Entonces la persona la forma en ese momento con lo que tiene a mano, incluida la pregunta anterior.
- **El producto es una simplificación.** Dos errores pueden compensarse, como contar una visita de más y olvidar otra.

## Para el informe
:::anota
"La pregunta sobre ingresos se probó en {1:12 entrevistas cognitivas}. Se agregó {2:una definición de hogar} porque cuatro personas declaraban solo su propio sueldo."
1 arriba | cómo se encontró el problema
2 abajo | la corrección apunta al paso que fallaba
:::

## Dónde leerlo
- @lohr(1.4) presenta el error de medición y @lohr(16.3) lo desarrolla.
- El modelo de cuatro pasos es de Tourangeau, Rips y Rasinski, "The Psychology of Survey Response" (2000). Ese libro no se pudo abrir. La explicación sigue el resumen de Krosnick y Presser en el <a href="https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2009/2009_handbook_krosnick.pdf" target="_blank" rel="noreferrer">Handbook of Survey Research</a>, en inglés.
