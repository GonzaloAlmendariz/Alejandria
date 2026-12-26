---
en: bogus respondent detection, fraud checks in web surveys
simbolos: []
alias: [detección de encuestados falsos, bots en encuestas, control de atención, pregunta trampa, captcha, fraude en encuestas web, attention check, bot detection, bogus respondents]
preguntas: ["¿Cómo saco las respuestas falsas de una encuesta por internet?", "¿Sirve la pregunta trampa?"]
respuesta: "Son reglas que marcan respuestas sospechosas. Cada una deja pasar a la mayoría de las falsas y también marca a gente honesta, así que se combinan varias."
formula: |
  $$r=\frac{\n{1}{f(1-s)}}{f(1-s)+\n{2}{(1-f)(1-a)}}$$
  1 arriba | falsas que pasan el filtro
  2 abajo | verdaderas que se quedan
  lee | lo falso que queda es las falsas que pasaron, entre todas las respuestas que se quedaron.
figura: filtros-falsas
confunde:
  - [encuesta-internet, "**\"Pasó la pregunta trampa, es una persona atenta.\"** Es falso: en un estudio grande la pasó el 84 % de las falsas. En la otra ficha se ve cuánto daño hacen. Aquí, cuánto quita cada filtro."]
---
## La idea
Un filtro mira una señal: contestó muy rápido, falló una pregunta trampa, escribió algo sin sentido. **Todos los filtros se equivocan de dos maneras:** dejan pasar falsas y marcan verdaderas.

**Cuánto dejan pasar.** El Pew Research Center revisó más de 62 000 entrevistas en línea en Estados Unidos. De las respuestas que halló falsas:

| Control | Lo pasaron |
|:--|--:|
| Pregunta trampa | 84 % |
| Tiempo mínimo | 87 % |
| Los dos | 76 % |

**Es lógico que pasen.** Quien vive de contestar encuestas aprendió a no ir demasiado rápido y a buscar la trampa.

**Los programas también pasan.** En 2025, un investigador de Dartmouth hizo que un programa de inteligencia artificial contestara encuestas. Superó el 99.8 % de los controles de atención, a unos cinco centavos de dólar por respuesta.

**Por eso conviene evitar que entren:**

- Invitar a personas de una lista, con [[enlace-unico|enlace personal]], y no publicar uno abierto.
- Pagar después de revisar, y decirlo desde el principio.
- Poner la misma pregunta de dos maneras: la edad al inicio y el año de nacimiento al final.
- Pedir una respuesta escrita y leerla.
- Incluir algo que casi nadie tiene. Es lo que mejor muestra a quien dice "sí" a todo.

**Se decide con varias señales juntas.** Una sola puede tener explicación. Una guía de la Universidad de Waterloo pide además contar en el informe cuántas se quitaron y con qué regla.

## Un ejemplo resuelto
Son datos inventados. De 1000 respuestas, 50 son falsas. Un filtro atrapa el 30 % de las falsas y marca por error al 2 % de las verdaderas.

| | Total | Marcadas | Se quedan |
|:--|--:|--:|--:|
| Falsas | 50 | 15 | 35 |
| Verdaderas | 950 | 19 | 931 |

:::anota
$$\frac{\n{1}{35}}{\n{2}{35+931}}=3.6\,\%$$
1 arriba | falsas que pasaron
2 abajo | todas las que se quedan
:::
**Había 5 % de falsas y quedó 3.6 %.** De las 34 marcadas, más de la mitad eran honestas.

**Con tres señales y pidiendo dos,** se marca a menos gente honesta y se atrapa a más de las falsas claras. Se prueba en el piloto.

## Problemas
### Falsas que quedan
De 2000 respuestas, 200 son falsas. El filtro atrapa a la mitad y no marca a nadie honesto. ¿Qué porcentaje de lo que queda es falso?
:::respuesta 5.3 0.1
Correcto.
:::
:::si 5
Dividiste entre 2000. Ya se quitaron 100.
:::
:::si 10
Eso había antes del filtro.
:::
:::pista
$100/1900$.
:::
:::solución
$$\frac{100}{1900}=5.3\,\%$$
:::
### Marcadas por error
Hay 60 falsas y 940 verdaderas. Un filtro marca a 30 falsas y al 5 % de las verdaderas. De las marcadas, ¿qué porcentaje es verdadero?
:::respuesta 61 0.5
Correcto. Son 47 de 77.
:::
:::si 5
Ese es el porcentaje de verdaderas que se marca, no la parte que son dentro de lo marcado.
:::
:::si 39
Esas son las falsas.
:::
:::pista
$940\cdot0.05=47$, y son 77 marcadas.
:::
:::solución
$$\frac{47}{47+30}=61\,\%$$
:::
### Regla para retirar
Una persona terminó en la tercera parte del tiempo típico. Lo demás está bien: respuesta escrita con sentido y edad que coincide. ¿Qué se hace?
:::opciones
- Se queda, y se anota la señal :: Correcto. Lee rápido o conoce el tema. Con una sola señal no alcanza.
- Se retira, porque la regla del tiempo se cumplió :: Con esa regla sola se pierde a mucha gente honesta.
- Se le quita solo el peso :: Con peso cero es lo mismo que retirarla.
:::
:::pista
¿Cuántas señales tiene en contra?
:::
:::solución
La primera. La regla se escribe antes de ver los resultados y vale para todos.
:::

## Cuándo no vale
- **Muchas trampas.** Cansan y molestan a quien contesta bien, y algunas personas las fallan a propósito.
- **La dirección de internet como única prueba.** En una oficina, una universidad o una cabina, muchas personas comparten la misma.
- **Mirar el resultado para decidir a quién se quita.** Así se elige la conclusión.
- **Encuestas con encuestador.** El problema equivalente son las [[inventadas|entrevistas inventadas]], y se busca de otra manera.

## En R
```r
f <- 0.05; s <- 0.30; a <- 0.02
quedan <- c(falsas = f * (1 - s), verdaderas = (1 - f) * (1 - a))
round(100 * quedan["falsas"] / sum(quedan), 1)                 # 3.6
senales <- c(TRUE, FALSE, TRUE); sum(senales) >= 2             # TRUE, se retira
```

## Para el informe
:::anota
"{1:Se retiraron 41 de 1200 respuestas} por cumplir {2:al menos dos de cinco señales}, fijadas antes del campo. {3:El anexo muestra los resultados con ellas}."
1 arriba | cuántas
2 abajo | con qué regla
3 abajo | para que se pueda comparar
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/methods/2020/02/18/two-common-checks-fail-to-catch-most-bogus-cases/" target="_blank" rel="noreferrer">Pew Research Center, dos controles comunes no detectan la mayoría, 2020</a>, abierto, en inglés.
- <a href="https://uwaterloo.ca/statistical-consulting-survey-research-unit/sites/default/files/uploads/documents/preventing-bots-and-fraudulent-data-in-web-surveys_a-practical-guide-for-researchers.pdf" target="_blank" rel="noreferrer">Universidad de Waterloo, guía contra respuestas fraudulentas</a>, abierta, en inglés. Qué hacer antes y después.
- <a href="https://www.eurekalert.org/news-releases/1106172" target="_blank" rel="noreferrer">Nota sobre el estudio de Dartmouth, 2025</a>, abierta, en inglés.
