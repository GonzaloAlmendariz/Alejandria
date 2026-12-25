---
en: classical item analysis, difficulty, discrimination, distractors
simbolos: ["p_j"]
alias: [análisis de ítems, dificultad de un ítem, índice de discriminación, distractores, correlación ítem total, punto biserial, prueba de conocimientos, calidad de una pregunta]
preguntas: ["¿Qué preguntas de mi prueba no sirven?", "¿Cómo sé si una pregunta es demasiado fácil?"]
respuesta: "Se mira cuántos aciertan cada pregunta y si la aciertan más quienes saben más. Una pregunta que aciertan más los que menos saben suele estar mal hecha."
formula: |
  $$\text{discriminación}=\n{1}{p_{\text{alto}}}-\n{2}{p_{\text{bajo}}}$$
  1 arriba | la parte que acierta entre los de mayor puntaje
  2 abajo | y entre los de menor puntaje
  lee | la discriminación es la proporción de aciertos del grupo alto menos la del grupo bajo.
figura: analisis-items
confunde:
  - [fiabilidad, "La fiabilidad es de toda la prueba. Esto se mira pregunta por pregunta, y dice cuál la está bajando."]
  - [cognitiva, "Estos números dicen que una pregunta falla. La entrevista cognitiva dice por qué."]
---
## La idea
Después de la prueba piloto se revisa cada pregunta con tres datos:

**1. Dificultad.** La parte que acierta. Una pregunta que acierta el 98 % no distingue a nadie. Con cuatro opciones, un 25 % ya se logra al azar, y lo más útil está cerca de 60 o 75 %.

**2. Discriminación.** Se ordena a las personas por su puntaje total y se compara el tercio de arriba con el de abajo. También se usa la correlación entre acertar la pregunta y el puntaje en **las demás**. Una guía: más de 0.30 es buena, entre 0.10 y 0.30 se revisa, y debajo de 0.10 casi no aporta.

**3. Opciones equivocadas.** Cada una debe atraer a alguien, y más a los que menos saben. Si nadie elige una, sobra. Si la eligen los mejores, quizá también es correcta.

Una discriminación **negativa** casi siempre es un error de la clave o una pregunta ambigua.

## Un ejemplo resuelto
Una pregunta de una prueba piloto con 300 alumnos, cien por tercio. La clave es B:

| Opción | Tercio bajo | Tercio medio | Tercio alto |
|:--|--:|--:|--:|
| A | 20 | 12 | 5 |
| **B** | 40 | 62 | 84 |
| C | 38 | 25 | 11 |
| D | 2 | 1 | 0 |

:::anota
$$\text{dificultad}=\frac{\n{1}{40+62+84}}{300}=0.62\qquad\text{discriminación}=0.84-0.40=\n{2}{0.44}$$
1 arriba | todos los que aciertan
2 abajo | buena: separa a unos de otros
:::

La pregunta sirve. La opción D casi no la elige nadie: es una pregunta de tres opciones. La C atrae a 38 de cada cien del tercio bajo, y eso informa: muestra el error más común.

## Problemas
### Discriminación
Una pregunta la acierta el 90 % del tercio alto y el 65 % del bajo. ¿Cuál es su discriminación?
:::respuesta 0.25
Correcto.
:::
:::si 0.775
Ese es el promedio de los dos tercios, cercano a la dificultad.
:::
:::pista
$0.90-0.65$.
:::
:::solución
$0.25$. Es regular: conviene revisar las opciones equivocadas antes de quitarla.
:::
### Aciertos al azar
En una pregunta de cuatro opciones acierta el 60 %. Si quienes no saben marcan al azar, ¿qué parte sabe la respuesta?
:::respuesta 0.467
Correcto.
:::
:::si 0.35
Restaste el 25 %. Solo adivinan los que no saben, no todos.
:::
:::si 0.45
Quitaste el 25 % de los que aciertan. Los que adivinan salen de los que no saben.
:::
:::pista
$0.60=k+(1-k)/4$.
:::
:::solución
$k=(0.60-0.25)/0.75=0.467$. En la realidad algunos descartan opciones y no marcan del todo al azar, así que es una guía.
:::
### Discriminación negativa
Una pregunta tiene discriminación $-0.20$. ¿Qué se hace primero?
:::opciones
- Revisar si la clave está bien marcada :: Correcto. Es la causa más común y la más fácil de arreglar.
- Quitarla de inmediato :: Puede ser una buena pregunta con la clave equivocada.
- Hacerla más fácil :: El problema no es la dificultad: la aciertan más quienes menos saben.
:::
:::pista
¿Qué pasa si la opción correcta es otra?
:::
:::solución
Si la clave está bien, se busca una ambigüedad que solo notan los que más saben. Después de cualquier cambio se vuelve a calificar.
:::

## Cuándo no vale
- **La dificultad depende de quién respondió.** La misma pregunta es fácil en un colegio y difícil en otro. La [[respuesta-item|teoría de respuesta al ítem]] separa las dos cosas.
- **Con pocos alumnos,** menos de 100, los tercios son muy chicos. Sirve para hallar errores graves.
- **Si la prueba cubre temas distintos,** una pregunta buena de un tema raro discrimina poco. No se quita solo por el número.
- **No dice si la prueba mide lo que importa.** Eso es [[validez]].
- **Muchas fallas se evitan antes del piloto,** con unas pocas reglas de escritura: [[redactar-preguntas]].

## En R
```r
B <- c(40, 62, 84)
sum(B) / 300                                        # 0.62
(B[3] - B[1]) / 100                                 # 0.44
(0.60 - 0.25) / 0.75                                # 0.467
set.seed(1); saber <- rnorm(500)                    # 10 preguntas inventadas
R <- sapply(1:10, function(j) rbinom(500, 1, plogis(saber)))
round(mean(sapply(1:10, function(j) cor(R[, j], rowSums(R[, -j])))), 2)   # cerca de 0.3
```

## Para el informe
"De las 40 preguntas del piloto se quitaron cinco: tres con discriminación menor a 0.10 y dos ambiguas. En otra se corrigió la clave. La prueba final tiene una fiabilidad de 0.84."

## Dónde leerlo
La <a href="https://www.washington.edu/assessment/scanning-scoring/scoring/item-analysis/" target="_blank" rel="noreferrer">Universidad de Washington</a> explica cada índice y qué valores se esperan, en inglés.
