---
en: social desirability scale, Marlowe-Crowne
simbolos: []
alias: [escala de deseabilidad social, marlowe crowne, escala de mentira, quedar bien, sinceridad de una respuesta, social desirability scale]
preguntas: ["¿Cómo sé si la gente contesta para quedar bien?", "¿Sirve una escala de sinceridad?"]
respuesta: "Es un grupo de frases como \"nunca me he molestado con nadie\". Quien las acepta todas quizás quiere quedar bien, o de verdad es así. La escala no lo distingue."
formula: |
  $$T=\n{1}{v}+\n{2}{f}$$
  1 arriba | "verdadero" en las frases que halagan
  2 abajo | "falso" en las que admiten una falta
  lee | el puntaje suma las veces que la persona eligió la respuesta que queda bien.
figura: escala-deseabilidad
confunde:
  - [sensible, "**\"Quito a los que sacan alto y ya tengo respuestas sinceras.\"** Es falso: también se quita a gente amable y honesta. En la otra ficha se protege la respuesta. Aquí se intenta detectar el problema después, con peor resultado."]
---
## La idea
A la pregunta "¿ayuda a sus vecinos?", muchos dicen que sí. ¿Ayudan o quieren quedar bien? Una idea antigua es agregar frases casi imposibles de cumplir: "siempre admito mis errores", "nunca me he aprovechado de alguien". Una versión corta de la escala de Marlowe y Crowne tiene 13.

**Se suma un punto por cada respuesta que queda bien,** de 0 a 13. Luego se mira si ese puntaje va junto con la respuesta que preocupa.

**Lo que sale bien.** Si el puntaje no tiene relación con "ayuda a sus vecinos", hay algo menos de qué preocuparse.

**Lo que sale mal.** Si hay relación, no se sabe por qué. La gente realmente considerada también saca alto. Una revisión de 41 estudios comparó estas escalas con la conducta y concluyó que mezclan las dos cosas: ganas de quedar bien y virtud de verdad.

**Por eso casi siempre es mejor prevenir:** responder sin que nadie mire, redactar sin juzgar, usar [[sensible|preguntas indirectas]] o buscar un registro.

## Un ejemplo resuelto
Son datos inventados. De 13 frases, 5 halagan y 8 admiten una falta. Rosa marca "verdadero" en 3 de las primeras y "falso" en 6 de las segundas:
:::anota
$$\n{1}{3}+\n{2}{6}=9$$
1 arriba | se atribuye tres virtudes
2 abajo | niega seis faltas
:::
**Nueve de trece es alto, y no dice que Rosa mienta.**

**En el conjunto.** La correlación entre el puntaje y "ayudo a mis vecinos" es 0.30. Eso es el 9 % de la variación. Con "tengo refrigeradora" es 0.02. El informe dice que la primera pregunta puede estar algo inflada, y la segunda no.

## Problemas
### Puntaje de una persona
La escala tiene 5 frases que halagan y 8 que admiten una falta. Alguien marca "verdadero" en 4 de las primeras y "falso" en 5 de las segundas. ¿Qué puntaje saca?
:::respuesta 9
Correcto.
:::
:::si 4
Faltan las faltas que negó.
:::
:::si 7
Sumaste las faltas que admitió, 3. Cuentan las que negó.
:::
:::pista
$4+5$.
:::
:::solución
$$4+5=9$$
:::
### Cuánto explica
La correlación entre el puntaje y las donaciones declaradas es 0.40. ¿Qué porcentaje de la variación de las donaciones va junto con el puntaje?
:::respuesta 16
Correcto.
:::
:::si 40
Esa es la correlación. Se eleva al cuadrado.
:::
:::si 80
Se eleva al cuadrado, no se duplica.
:::
:::pista
$0.40^2$.
:::
:::solución
$$0.40^2=16\,\%$$
:::
### Selección de personal
Una empresa quiere usar la escala para descartar postulantes "poco sinceros". ¿Qué se responde?
:::opciones
- Que no lo haga: un puntaje alto puede venir de una persona honesta y considerada :: Correcto. Se perdería justo a quienes se busca.
- Que descarte a los que saquen más de 10 :: Ningún corte separa a quien finge de quien es así.
- Que no cuente el puntaje y solo avise que lo mide :: Seguiría sin saber quién es sincero, y pondría nerviosos a todos.
:::
:::pista
¿Qué dos tipos de persona sacan alto?
:::
:::solución
La primera. Para conocer la conducta sirven mejor las referencias y una tarea de prueba.
:::

## Cuándo no vale
- **Juzgar a una persona.** Solo sirve, y con cuidado, para mirar el conjunto.
- **Controlar por el puntaje en un modelo.** Se quita también la virtud de verdad, y el efecto que interesa puede salir más chico.
- **Culturas distintas.** Admitir una falta cuesta distinto en cada lugar.
- **Encuestas largas.** Trece frases raras cansan y hacen desconfiar.

## En R
```r
halagan <- c(1, 1, 1, 0, 0)                  # "verdadero" en 3 de 5
faltas  <- c(1, 1, 1, 1, 1, 1, 0, 0)         # "falso" en 6 de 8
sum(halagan) + sum(faltas)                   # 9
100 * c(0.30, 0.40)^2                        # 9 16
```

## Para el informe
:::anota
"Se incluyeron {1:13 frases de deseabilidad social}. {2:Su correlación con la ayuda declarada fue 0.30, y con las demás preguntas, menor que 0.05}. {3:La ayuda declarada puede estar inflada. No se corrigió ninguna respuesta}."
1 arriba | qué se usó
2 abajo | dónde aparece
3 abajo | qué se hizo con eso
:::

## Dónde leerlo
- <a href="https://faunalytics.org/social-desirability/" target="_blank" rel="noreferrer">Faunalytics, escala de deseabilidad social</a>, abierto, en inglés. Cómo se aplica la versión de 13 frases y qué no puede decir.
- <a href="https://www.whu.edu/en/news-insights/whu-knowledge/article/are-social-desirability-scales-even-desirable/" target="_blank" rel="noreferrer">WHU, resumen de Lanz y otros, 2022</a>, abierto, en inglés. La revisión de 41 estudios, contada por su universidad.
