---
en: in-depth interview, semi-structured interview
simbolos: [H, k, d, t, a]
alias: [entrevista en profundidad, entrevista semiestructurada, guía de entrevista, guion de entrevista, repreguntas, transcripción, probing, semi-structured interview]
preguntas: ["¿Cómo armo una guía de entrevista?", "¿Qué repregunto?", "¿Cuánto trabajo dan 20 entrevistas?"]
respuesta: "Es una conversación con guía, en la que la persona cuenta con sus palabras y quien entrevista repregunta. Sirve para entender cómo ocurre algo y por qué."
formula: |
  $$H=\n{1}{k\cdot d}\,\bigl(1+\n{2}{t}+\n{3}{a}\bigr)$$
  1 abajo | cuántas entrevistas, por lo que dura cada una
  2 arriba | horas de transcripción por hora grabada
  3 abajo | horas de análisis por hora grabada
  lee | las horas grabadas, más lo que toma transcribirlas y analizarlas.
figura: entrevista-profunda
confunde:
  - [cognitiva, "**\"Una entrevista en profundidad es un cuestionario con preguntas abiertas.\"** Es falso. En un cuestionario todos oyen lo mismo en el mismo orden. Aquí la siguiente pregunta depende de lo que la persona acaba de contar. La entrevista cognitiva también conversa, pero para revisar si un cuestionario se entiende."]
---
## La idea
Con una guía de **6 a 10 temas** la conversación avanza sin volverse interrogatorio. Se arma en cinco pasos: confirmar que la entrevista es lo que hace falta, revisar qué ya se sabe, escribir la guía, probarla y dejarla en el informe.

**El orden dentro de la guía:** algo fácil y conocido para empezar, lo delicado cuando ya hay confianza, y algo liviano para cerrar. La última pregunta siempre puede ser "¿Hay algo que no le pregunté y que le parece importante?".

**Las preguntas** se escriben para que la persona cuente un hecho:

| Cierra la conversación | La abre |
|:--|:--|
| ¿Está satisfecha con el centro de salud? | Cuénteme la última vez que fue al centro de salud. |
| ¿No fue por la distancia? | ¿Qué pasó ese día que decidió no ir? |
| ¿Usaría una aplicación para sacar cita? | ¿Cómo hizo para sacar su última cita? |
| ¿Por qué no cumplió con el tratamiento? | ¿Cómo fueron las semanas después de la consulta? |

**Las repreguntas** son la mitad del trabajo. Hay cuatro que sirven casi siempre:

- **Silencio.** Esperar unos segundos. Mucha gente sigue.
- **Repetir** las últimas palabras: "¿No la atendieron bien?".
- **Pedir un ejemplo:** "¿Me cuenta una vez en que pasó eso?".
- **Pedir el orden:** "¿Y después qué hizo?".

## Un ejemplo resuelto
Planeas 20 entrevistas de una hora. Calculas 6 horas de transcripción y 3 de análisis por cada hora grabada.
:::anota
$$H=\n{1}{20\cdot1}\,(1+6+3)=\n{2}{200}\ \text{horas}$$
1 abajo | lo que se ve en el cronograma
2 arriba | lo que de verdad toma
:::
Son cinco semanas de una persona con 40 horas por semana, sin contar los viajes ni las citas que fallan.

**Con transcripción automática** todavía hay que corregir oyendo el audio. En una prueba con grabaciones cortas en 14 idiomas, corregir tomó entre 1.7 y 16 veces la duración del audio. En español fue cerca de 6 veces, casi lo mismo que hacerlo a mano. Prueba con dos entrevistas tuyas antes de prometer un plazo.

## Problemas
### Horas de un estudio
Son 15 entrevistas de hora y media. Cada hora grabada pide 5 horas de transcripción y 3 de análisis. ¿Cuántas horas de trabajo son en total?
:::respuesta 202.5 horas
Correcto. Son cinco semanas completas.
:::
:::si 22.5
Esas son las horas grabadas. Falta lo que viene después.
:::
:::si 135
Te faltó multiplicar por la hora y media que dura cada una.
:::
:::pista
Por cada hora grabada, ¿cuántas horas de trabajo hay en total?
:::
:::solución
$$15\cdot1.5\,(1+5+3)=22.5\cdot9=202.5$$
:::
### Repregunta
Una usuaria dice: "La verdad, el programa no me sirvió". ¿Cómo sigues?
:::opciones
- "¿Me cuenta qué pasó?" :: Correcto. Deja que ella elija por dónde empezar.
- "¿Fue por el horario?" :: Le das tu explicación. Es fácil que diga que sí para no discutir.
- "Pero ¿aprendió algo, no?" :: Defiende el programa. A partir de ahí dirá lo que cree que quieres oír.
:::
:::pista
¿Cuál no contiene una respuesta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Para saber cuántos** piensan algo. La guía cambia con cada persona, así que las respuestas no se cuentan como en una encuesta.
- **Para conocer lo que la gente hace** cuando no se da cuenta o no quiere decirlo. Ahí ayuda la [[observacion|observación]].
- **Los 6 y 3 son supuestos de trabajo.** La transcripción cambia con el ruido, el acento, el idioma y cuántos hablan. Mide las tuyas.
- **Temas de violencia o salud mental** necesitan a alguien preparado y un lugar adonde derivar a la persona, listo antes de la primera entrevista.

## En R
```r
horas <- function(k, d, t, a) k * d * (1 + t + a)
horas(20, 1, 6, 3)                  # 200
horas(15, 1.5, 5, 3)                # 202.5
horas(20, 1, 6, 3) / 40             # 5 semanas de una persona
```

## Para el informe
:::anota
"Se hicieron 20 entrevistas de {1:55 minutos en promedio}, grabadas {2:con permiso} y transcritas completas. La guía se probó con tres personas y está en el anexo."
1 arriba | la duración muestra cuánto se conversó
2 abajo | el consentimiento se menciona
:::

## Dónde leerlo
- <a href="https://salford-repository.worktribe.com/output/1402105/" target="_blank" rel="noreferrer">Kallio y otros (2016)</a>, abierto y en inglés. Reúne los cinco pasos para hacer la guía y las maneras de probarla.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10981346" target="_blank" rel="noreferrer">La prueba de transcripción automática (2024)</a>, abierta. Son pocas grabaciones, hechas en lugares tranquilos.
