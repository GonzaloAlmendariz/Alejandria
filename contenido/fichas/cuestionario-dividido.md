---
en: split questionnaire design, matrix sampling
simbolos: [n, m, M]
alias: [cuestionario partido, cuestionario por bloques, faltantes planeados, formularios rotativos, muestreo matricial, split questionnaire, matrix sampling, planned missing data]
preguntas: ["El cuestionario dura una hora, ¿qué hago?", "¿Puedo hacer unas preguntas a unos y otras a otros?", "¿Cuántas respuestas tendrá cada pregunta?"]
respuesta: "Se parte un cuestionario largo en bloques, y cada persona contesta solo algunos, sorteados. La entrevista se acorta y cada pregunta queda con menos respuestas."
formula: |
  $$n_{\text{preg}}=\n{1}{n}\cdot\frac{\n{2}{m}}{\n{3}{M}}$$
  1 arriba | personas entrevistadas
  2 arriba | bloques que contesta cada una
  3 abajo | bloques que hay en total
  lee | las personas, por la parte de los bloques que le toca a cada una.
figura: cuestionario-dividido
confunde:
  - [faltantes, "**\"Va a quedar una base llena de huecos, y eso sesga.\"** Es falso si los bloques se sortean. Falta lo que se decidió no preguntar, y no depende de lo que la persona habría contestado. En la otra ficha falta porque alguien no quiso o no supo."]
---
## La idea
Al minuto 40 la gente contesta cualquier cosa con tal de terminar. Cortar preguntas duele, porque todas las pidió alguien. La salida es repartirlas:

1. **Un bloque fijo** para todos: sexo, edad, y las tres o cuatro preguntas del título del informe.
2. **El resto en bloques** por tema. Cada bloque se queda entero, para que la conversación tenga sentido.
3. **Se sortea** qué bloques le tocan a cada persona. Lo hace el equipo, no quien entrevista.

**Lo que se pierde es precisión, y más al cruzar.** Para cruzar una pregunta del bloque A con una del B solo sirven quienes contestaron los dos.

**¿Vale la pena?** Un estudio en Estados Unidos puso las mismas preguntas al principio o al final de una encuesta por internet de 18 minutos. En promedio, las del final se desviaron 0.39 de las del principio. Después simuló el cuestionario dividido, borrando respuestas y completándolas por imputación: la desviación fue 0.06. Eran 732 personas de paneles sin sorteo, y los autores piden repetirlo.

## Un ejemplo resuelto
Son datos inventados. Una encuesta a 1200 personas dura 26 minutos: 5 del bloque fijo y tres bloques de 7. Se decide que cada persona conteste dos de los tres.

**Duración:** $5+2\cdot7=19$ minutos.
:::anota
$$1200\cdot\frac{\n{1}{2}}{\n{2}{3}}=800\qquad1200\cdot\n{3}{\frac13}=400$$
1 arriba | los que contesta cada una
2 abajo | los que hay
3 arriba | quienes tienen el A y el B juntos
:::
**Cada pregunta queda con 800 respuestas, y cada cruce entre bloques, con 400.** El margen por pregunta pasa de 2.8 a 3.5 puntos. Dentro de un mismo bloque los cruces también tienen 800.

## Problemas
### Cruce entre dos bloques
Son 1800 personas y cuatro bloques. A cada una le tocan dos, sorteados. ¿Cuántas contestan a la vez el bloque A y el B?
:::respuesta 300
Correcto.
:::
:::si 900
Esas contestan el A. No todas contestan también el B.
:::
:::si 450
Multiplicaste un medio por un medio. Si ya le tocó el A, le queda un lugar para tres bloques.
:::
:::pista
De los que tienen el A, a uno de cada tres le toca el B.
:::
:::solución
$$1800\cdot\frac24\cdot\frac13=300$$
Hay seis parejas de bloques, y a cada una le tocan 300 personas.
:::
### Quién decide el bloque
¿Cuál de estas maneras de repartir los bloques está bien?
:::opciones
- La tableta los sortea al empezar :: Correcto. Lo que falta queda decidido por la suerte.
- Quien entrevista elige según la persona :: Le daría el bloque de salud a quien se ve enfermo. Lo que falta ya dependería de la persona.
- Lima contesta el A y las regiones, el B :: Entonces no se puede comparar Lima con las regiones en ninguna pregunta.
:::
:::pista
¿En cuál lo que falta no tiene nada que ver con la persona?
:::
:::solución
La primera. Conviene además que cada manzana tenga todas las combinaciones.
:::

## Cuándo no vale
- **La muestra ya es chica.** Con 300 personas y tres bloques, cada cruce se queda con 100.
- **Hace falta un índice con todas las preguntas.** Las de un mismo índice van en el mismo bloque.
- **El orden importa.** Una pregunta puede contestarse distinto según el bloque que vino antes. Ve [[orden-preguntas|orden de las preguntas]].
- **Se quiere una base completa.** Se puede llenar con [[imputacion-multiple|imputación múltiple]], si los bloques se relacionan entre sí. Hay que contar con quien sepa hacerlo.
- **El costo no baja tanto.** Lo caro suele ser llegar a la casa, no los siete minutos.

## En R
```r
set.seed(1)
bloque <- t(replicate(1200, 1:3 %in% sample(3, 2)))      # TRUE donde le toca
colMeans(bloque) * 1200                                  # cerca de 800 por bloque
sum(bloque[, 1] & bloque[, 2])                           # cerca de 400 con A y B
round(98 / sqrt(c(completo = 1200, dividido = 800)), 1)  # 2.8 3.5
```

## Para el informe
:::anota
"Cada persona contestó un {1:bloque común} y {2:dos de tres bloques, asignados al azar}. La base de cada pregunta es de unas {3:800 entrevistas}, y se indica en cada cuadro."
1 arriba | lo que contestaron todos
2 abajo | por qué faltan respuestas
3 abajo | no 1200
:::

## Dónde leerlo
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/7145/6530" target="_blank" rel="noreferrer">Peytchev y Peytcheva (2017)</a>, abierto y en inglés. El experimento contado arriba.
- <a href="https://ncses.nsf.gov/299/assets/0/files/split-questionnaire-design-literature-review.pdf" target="_blank" rel="noreferrer">Revisión para la fundación de ciencia de Estados Unidos</a>, abierta y en inglés. Cómo armar los bloques y completar lo que falta.
