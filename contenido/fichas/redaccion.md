---
en: question wording
simbolos: []
alias: [redacción de preguntas, pregunta doble, doble cañón, double-barreled, pregunta inducida, pregunta dirigida, leading question, doble negación, cuestionario, pregunta ambigua, question wording]
preguntas: ["¿Cómo reviso si una pregunta está bien escrita?", "¿Qué tiene de malo preguntar dos cosas a la vez?"]
respuesta: "Una pregunta está bien escrita cuando todos la entienden igual, pide una sola cosa que pueden contestar y no sugiere la respuesta."
figura: redaccion
confunde:
  - [respuesta-pasos, "**\"Si la entiendo yo, la entiende cualquiera.\"** Es falso. Quien la escribió ya sabe qué quiso decir. El proceso de respuesta explica por qué falla una pregunta, y esta ficha da la lista para revisarla antes de probarla."]
---
## La idea
Dos personas que viven lo mismo deberían dar la misma respuesta. Si contestan distinto porque entendieron cosas distintas, la diferencia es tuya y no de ellas.

**Siete revisiones antes de probar un cuestionario.** Los ejemplos son inventados.

| Falla | Ejemplo | Corrección |
|:--|:--|:--|
| Dos preguntas en una | ¿Está satisfecho con el trato y la rapidez? | Una pregunta para el trato y otra para la rapidez |
| Palabra vaga | ¿Va seguido a la posta? | En los últimos 30 días, ¿cuántas veces fue a la posta? |
| Sugiere la respuesta | ¿Está de acuerdo con la necesaria reforma? | ¿Está a favor o en contra de la reforma? |
| Da algo por hecho | ¿Cuánto gastó en su última consulta? | Primero: ¿tuvo alguna consulta en los últimos 12 meses? |
| Doble negación | ¿Está en contra de que no se cobre? | ¿Se debe cobrar o no se debe cobrar? |
| Término técnico | ¿Está afiliado a una IAFAS? | ¿Tiene SIS, EsSalud, otro seguro o ninguno? |
| Opciones que se pisan | 18 a 25, 25 a 35 | 18 a 24, 25 a 34 |

**Dos reglas para las opciones.** Cada respuesta posible cabe en una opción, y solo en una. Agregar "Otro" no arregla una lista incompleta: la gente tiende a elegir entre lo que se le lee. Si no conoces la lista, pregunta abierto en el piloto y construye las opciones con lo que contesten.

**Las cantidades se preguntan abiertas.** Los rangos le dicen a la persona qué es lo normal, y la del medio atrae a quien no está seguro.

## Un ejemplo resuelto
"¿Está satisfecho con el trato y la rapidez de la atención?" Entre 200 usuarios, preguntados después por separado, sale esto:

| | Conforme con la rapidez | No conforme con la rapidez |
|:--|:--|:--|
| Conforme con el trato | 80 | 70 |
| No conforme con el trato | 10 | 40 |

El trato satisface a 150 de 200, 75 %. La rapidez, a 90 de 200, 45 %. En la pregunta doble, 80 personas tienen claro que sí y 40 que no. **Las otras 80 no tienen cómo contestar.** Si la mitad de ellas dice que sí, el resultado es:

:::anota
$$\frac{\n{1}{80}+\n{2}{40}}{200}=\n{3}{60\,\%}$$
1 arriba | conformes con las dos cosas
2 abajo | conformes con una sola, que tuvieron que elegir
3 arriba | no mide el trato ni la rapidez
:::

Ese 60 % no permite decidir nada: el problema está en la rapidez y no se ve.

## Problemas
### Falla de la pregunta
"¿Considera que el alcalde y los regidores hacen un buen trabajo?" ¿Cuál es la falla principal?
:::opciones
- Evalúa a dos en una sola respuesta :: Correcto. Quien aprueba al alcalde y no a los regidores no puede contestar.
- Usa una palabra técnica :: "Alcalde" y "regidores" son de uso común, aunque conviene probarlo.
- Tiene doble negación :: No hay ninguna negación en la pregunta.
:::
:::pista
Imagina a alguien que piensa distinto de cada uno.
:::
:::solución
La primera.
:::
### Personas que no pueden contestar
En una encuesta a 500 personas, 300 están conformes con el precio, 260 con la calidad y 200 con las dos cosas. En la pregunta "¿Está conforme con el precio y la calidad?", ¿cuántas personas tienen una opinión distinta sobre cada cosa?
:::respuesta 160
Correcto. Casi una de cada tres.
:::
:::si 60
Esas son solo las conformes con la calidad y no con el precio. Faltan las del caso contrario.
:::
:::si 140
Esas no están conformes con ninguna de las dos, así que pueden contestar que no.
:::
:::pista
Cuenta a quienes solo aprueban el precio y a quienes solo aprueban la calidad.
:::
:::solución
:::anota
$$(\n{1}{300-200})+(\n{2}{260-200})=160$$
1 arriba | solo el precio
2 abajo | solo la calidad
:::
:::
### Mejor versión
Quieres saber cuánto se usa el transporte público. ¿Qué pregunta es mejor?
:::opciones
- En los últimos 7 días, ¿cuántos días usó transporte público? :: Correcto. Dice qué período, qué contar y se contesta con un número.
- ¿Usa usted con frecuencia el transporte público? :: "Con frecuencia" es dos veces por semana para uno y todos los días para otro.
- ¿Prefiere el transporte público porque es más barato? :: Pregunta por el motivo, da por hecho que lo prefiere y sugiere la respuesta.
:::
:::pista
¿Cuál contestarían igual dos personas con la misma rutina?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Esta lista no reemplaza una prueba.** Una pregunta que pasa las siete revisiones puede entenderse mal igual. Se prueba con [[cognitiva|entrevistas cognitivas]].
- **Cambiar una pregunta rompe la serie.** Si la necesitas para comparar con años anteriores, sortea las dos versiones en la misma encuesta antes de reemplazarla.
- **Una redacción cuidada no resuelve un tema delicado.** Para eso están las [[sensible|técnicas de privacidad]].
- **Leer opciones o dejar que la persona responda con sus palabras** da resultados distintos: [[abierta-cerrada]].

## Para el informe
:::anota
"La satisfacción se midió con {1:dos preguntas separadas}, una sobre el trato y otra sobre el tiempo de espera. {2:El texto exacto está en el anexo}."
1 arriba | una idea por pregunta
2 abajo | sin el texto, nadie puede juzgar el resultado
:::

## Dónde leerlo
- @lohr(1.5) da recomendaciones para el cuestionario.
- Krosnick y Presser reúnen la evidencia sobre redacción en el <a href="https://web.stanford.edu/dept/communication/faculty/krosnick/docs/2009/2009_handbook_krosnick.pdf" target="_blank" rel="noreferrer">Handbook of Survey Research</a>. La <a href="https://ccsg.isr.umich.edu/chapters/questionnaire-design/" target="_blank" rel="noreferrer">guía de encuestas entre culturas</a> de la Universidad de Michigan trata el diseño del cuestionario. Los dos textos están en inglés.
