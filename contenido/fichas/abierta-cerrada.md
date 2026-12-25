---
en: open-ended question, closed-ended question
simbolos: []
alias: [pregunta abierta, pregunta cerrada, respuesta espontánea, lista de opciones, otro especificar, open-ended, closed-ended]
preguntas: ["¿Pregunto abierto o doy opciones?", "¿Por qué cambia el resultado si leo una lista?", "¿Cuánto cuesta una pregunta abierta?"]
respuesta: "Una lista recuerda opciones y sube lo que está en ella. Una pregunta abierta muestra lo que la persona trae en mente, con menos respuestas y más trabajo."
confunde:
  - [redaccion, "Ahí se cuida el texto de la pregunta. Aquí se decide si la persona responde con sus palabras o elige de una lista. Las dos cosas mueven el resultado."]
  - [entrevista-profunda, "Una pregunta abierta en una encuesta recoge una frase de mucha gente. Una entrevista en profundidad conversa una hora con pocas personas."]
---
## La idea
"¿Cuál es el principal problema de su distrito?" se puede dejar abierta o acompañar con una lista. No da lo mismo.

En 2008, el centro Pew preguntó en Estados Unidos por el tema que más pesó en el voto, y lo hizo de las dos formas:

| | Con lista | Abierta |
|:--|--:|--:|
| Dijo "la economía" | 58 % | 35 % |
| Dijo algo fuera de los cinco temas de la lista | 8 % | 43 % |

**La lista guía.** Quien duda reconoce una opción y la elige. Lo que no está en la lista casi desaparece, aunque haya un "otro".

**La abierta cuesta.** En el panel del mismo centro, una pregunta cerrada queda sin responder en 1 o 2 de cada 100 casos. Una abierta, en unos 18 de cada 100, y en las que piden pensar mucho, bastante más. Después alguien tiene que leer y codificar.

**Cuándo conviene cada una:**
- **Abierta:** al explorar un tema nuevo, cuando interesa lo espontáneo ("¿qué marcas recuerda?"), o para saber por qué alguien respondió algo.
- **Cerrada:** cuando ya se conocen las respuestas posibles, se quiere comparar entre años o la encuesta es larga.

**Lo más usado combina las dos:** una prueba con la pregunta abierta en 100 personas y, con lo que más se repite, la lista definitiva.

## Un ejemplo resuelto
Una encuesta de 1200 personas incluye una pregunta abierta. No responde el 18 %.
:::anota
$$1200\times(1-\n{1}{0.18})=\n{2}{984}$$
1 abajo | no contestan esa pregunta
2 arriba | respuestas para leer
:::

A 20 segundos cada una, son 5.5 horas de una persona. Si otra revisa 200 para medir el acuerdo, se agrega algo más de una hora. Con cinco preguntas abiertas son unas 33 horas, y todavía falta escribir el libro de códigos.

## Problemas
### Horas para codificar
Hay 1800 respuestas abiertas. Una persona las codifica todas y otra repite 200 para medir el acuerdo. Cada respuesta toma 18 segundos. ¿Cuántas horas de trabajo son en total?
:::respuesta 10 horas 0.05
Correcto.
:::
:::si 9
Falta el trabajo de la segunda persona.
:::
:::pista
Son 2000 lecturas. Una hora tiene 3600 segundos.
:::
:::solución
$2000\times18/3600=10$ horas. El libro de códigos y las dudas van aparte.
:::
### Dos encuestas con distinta pregunta
En 2023 se preguntó abierto y el 30 % dijo "inseguridad". En 2025 se leyó una lista y lo eligió el 48 %. ¿Creció la preocupación?
:::opciones
- No se puede saber: cambió la forma de preguntar :: Correcto. Una lista sola puede subir una respuesta más de 20 puntos.
- Sí, 18 puntos :: Una parte, o todo, puede venir de la lista.
- Sí, porque las dos muestras son grandes :: El tamaño reduce el azar. No corrige un cambio de pregunta.
:::
:::pista
¿Qué otra cosa cambió, además del año?
:::
:::solución
Para enlazar las dos series, en 2025 se hace la pregunta abierta a la mitad de la muestra, elegida al azar, y la lista a la otra mitad.
:::
### Pregunta para un piloto
Un cliente quiere una lista de razones por las que la gente deja su seguro. Nadie ha estudiado el tema. ¿Cómo se arma la lista?
:::opciones
- Pregunta abierta a unas 100 personas que lo dejaron, y lista con lo que se repite :: Correcto. Las opciones salen de quienes lo vivieron.
- Reunión con el equipo del cliente :: Ayuda, pero trae lo que la empresa cree. Hay que contrastarlo.
- Lista corta con una opción "otro" :: En "otro" escribe muy poca gente. Una razón importante quedaría escondida.
:::
:::pista
¿Quién conoce las razones?
:::
:::solución
La lista final suele tener entre cuatro y ocho opciones, se muestra en orden al azar y conserva el "otro, especificar" para vigilar lo que falte.
:::

## Cuándo no vale
- **Los porcentajes de Pew son de una elección en Estados Unidos.** Sirven para ver el tamaño del efecto, no para corregir otra encuesta.
- **Una abierta con lista escondida** es otra cosa: la persona responde libre y quien entrevista marca el código. Se gana tiempo y el error de quien marca no queda registrado.
- **Un "¿por qué?" recoge la razón que la persona da,** que puede no ser la causa. Para causas hace falta otro diseño: [[contrafactual]].

## En R
```r
n <- 1200; r <- n * (1 - .18); c(r, r * 20 / 3600)                       # 984 y 5.47 horas
(1800 + 200) * 18 / 3600                                                 # 10
```

## Para el informe
"Pregunta abierta: la persona respondió con sus palabras y el equipo agrupó las respuestas en 12 códigos." Si se leyó una lista, se dice y se pone la lista en el anexo.

## Dónde leerlo
<a href="https://www.pewresearch.org/writing-survey-questions/" target="_blank" rel="noreferrer">Pew Research Center</a>, en inglés: el experimento de 2008 y consejos para escribir preguntas. En <a href="https://www.pewresearch.org/decoded/blog/why-do-some-open-ended-survey-questions-result-in-higher-item-nonresponse-rates-than-others/" target="_blank" rel="noreferrer">otro artículo</a> analiza por qué algunas abiertas quedan sin responder, con 92 preguntas.
