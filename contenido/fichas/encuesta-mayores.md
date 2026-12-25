---
en: surveying older adults, recency effect
simbolos: []
alias: [encuestas a adultos mayores, adultos mayores, personas de la tercera edad, efecto de la última opción, orden de las opciones, recency effect, older respondents]
preguntas: ["¿Cómo se encuesta a personas mayores?", "¿Por qué eligen la última opción que se lee?", "¿Puedo comparar opiniones de jóvenes y mayores?"]
respuesta: "Al oír las opciones, las personas mayores eligen más que los jóvenes la última leída. La diferencia entre edades puede venir de ahí. Se sortea el orden."
formula: |
  $$d=\n{1}{d_0}+\n{2}{\frac{r_m-r_j}{2}}$$
  1 abajo | la diferencia real entre edades
  2 abajo | la que agrega el orden de las opciones
  lee | la diferencia medida es la real más la mitad de lo que se diferencian los efectos del orden en mayores y en jóvenes.
figura: encuesta-mayores
confunde:
  - [orden-preguntas, "**\"A los mayores les afecta más cualquier orden.\"** Es falso. El orden de las preguntas les afecta menos, según los mismos autores. Lo que les afecta más es el orden de las opciones cuando se leen en voz alta."]
---
## La idea
Por teléfono se leen tres opciones. Cuando llega la tercera, la primera ya se olvidó. **Quien retiene menos elige más la última.**

Una revisión de varios experimentos lo midió. La misma opción leída al final, en vez de al principio, ganaba:

| Edad | Puntos que gana |
|:--|--:|
| Menos de 65 años | 14 |
| 65 años o más | 31 |

**Con las opciones escritas a la vista,** la diferencia entre edades casi desaparece.

**Esto cambia las conclusiones por edad.** Dos generaciones pueden pensar igual y salir distintas en el cuadro. Por eso:
1. **Tarjeta con las opciones,** en letra grande, en toda entrevista en persona.
1. **Por teléfono, pocas opciones** y cortas. Una pregunta larga se parte en dos: primero de qué lado está y después cuánto.
1. **Orden sorteado** en cada entrevista, y anotado.

**Quien contesta también se cansa.** Dos estudios en hogares de ancianos encontraron más preguntas sin responder entre las largas y entre las del final. También entre quienes tenían un deterioro cognitivo moderado.

## Un ejemplo resuelto
Se pregunta por teléfono si se prefiere pagar en efectivo o con tarjeta, y "efectivo" se lee al final. Jóvenes y mayores piensan igual: el 40 % prefiere efectivo. Los efectos son los de la revisión.

Leer al final suma la mitad del efecto, y leer al principio resta la otra mitad:
:::anota
$$\underbrace{40+\n{1}{\tfrac{31}{2}}}_{\text{mayores}}-\underbrace{\bigl(40+\n{2}{\tfrac{14}{2}}\bigr)}_{\text{jóvenes}}=55.5-47=8.5$$
1 arriba | la mitad de 31
2 abajo | la mitad de 14
:::
**Aparecen 8.5 puntos de diferencia que no existen.**

**Con el orden sorteado,** a la mitad de cada grupo se le lee primero y a la otra, al final. En el promedio, lo que suma en una mitad se resta en la otra, y las dos edades dan 40 %.

## Problemas
### Promedio de los dos órdenes
Una opción sacó 58 % entre quienes la oyeron al final y 36 % entre quienes la oyeron al principio. Las dos mitades se sortearon. ¿Qué porcentaje se informa?
:::respuesta 47
Correcto.
:::
:::si 58
Ese es un solo orden, y es el que más la favorece.
:::
:::si 22
Ese es el efecto del orden, y no la preferencia.
:::
:::pista
El promedio de las dos mitades.
:::
:::solución
$$\frac{58+36}2=47\,\%$$
:::
### Diferencia que viene del orden
El efecto de leer una opción al final es 26 puntos en mayores y 10 en jóvenes. Los dos grupos piensan igual y la opción se leyó siempre al final. ¿Cuántos puntos de diferencia mostrará el cuadro?
:::respuesta 8
Correcto.
:::
:::si 16
Falta dividir entre dos: leerla al final suma solo la mitad del efecto.
:::
:::si 18
Promediaste los dos efectos. Se restan, porque los dos grupos lo tienen.
:::
:::pista
$\frac{26-10}2$.
:::
:::solución
$$13-5=8$$
:::
### Cinco opciones por teléfono
Una encuesta telefónica a personas de 70 años o más lee cinco opciones largas sobre cómo prefieren cobrar su pensión. Gana la quinta. ¿Qué se hace antes de informarlo?
:::opciones
- Ver el resultado según el orden en que se leyó, y si el orden fue fijo, decir que no se puede separar :: Correcto. La próxima vez se sortea el orden y se parte la pregunta.
- Informarlo, porque la muestra es grande :: Más entrevistas repiten la misma desviación.
- Entrevistar a sus hijos :: La preferencia es de cada persona, y ella puede contestar.
:::
:::pista
¿Qué se oye justo antes de contestar?
:::
:::solución
La primera. Con el orden fijo, la preferencia y el efecto de ser la última quedan juntos.
:::

## Cuándo no vale
- **La edad por sí sola no dice cuánto se retiene.** Hay personas de 85 años con mejor memoria que otras de 60. El efecto viene de la memoria de trabajo.
- **Opciones con orden natural.** De "nada" a "mucho" no se desordena. Se sortea el sentido: de menos a más, o al revés.
- **Oír mal.** Parece olvido y se arregla de otra manera: en persona, de frente y sin ruido.
- **Vivir en un asilo.** Las encuestas de hogares no entran ahí. Se dice en el informe.

## En R
```r
medido <- function(real, r) real + r / 2          # la opción leída al final
medido(40, c(mayores = 31, jovenes = 14))         # 55.5 47.0
c(mean(c(58, 36)), (26 - 10) / 2)                 # 47 8
```

## Para el informe
:::anota
"Las opciones {1:se leyeron en orden sorteado}. {2:Leída al final, cada opción ganó en promedio 9 puntos entre los mayores de 65 y 4 entre los demás}. {3:Los porcentajes promedian los dos órdenes}."
1 arriba | el cuidado que se tomó
2 abajo | el efecto que se encontró
3 abajo | cómo se corrigió
:::

## Dónde leerlo
- <a href="https://www.nationalacademies.org/read/11474/chapter/14" target="_blank" rel="noreferrer">Academias Nacionales de Estados Unidos, edad y respuestas</a>, abierto. Opciones oídas y opciones leídas.
- <a href="https://dornsife.usc.edu/norbert-schwarz/wp-content/uploads/sites/231/2023/11/07_jos_knauper_et_al_question_order___age.pdf" target="_blank" rel="noreferrer">Knäuper y otros, orden de las preguntas y edad</a>, abierto. De ahí salen los 14 y los 31 puntos.
- <a href="https://surveyinsights.org/wp-content/uploads/2018/11/Interviewing-elderly-in-nursing-homes.pdf" target="_blank" rel="noreferrer">Entrevistas en hogares de ancianos</a>, abierto. Qué preguntas quedan en blanco.
