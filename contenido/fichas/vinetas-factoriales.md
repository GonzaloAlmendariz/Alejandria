---
en: factorial survey experiment
simbolos: []
alias: [viñetas factoriales, encuesta factorial, factorial survey, vignette experiment, experimento de viñetas, casos inventados con datos sorteados, dimensiones y niveles]
preguntas: ["¿Cómo sé qué pesa en un juicio, sin preguntarlo?", "¿Cuántas historias le muestro a cada persona?"]
respuesta: "Cada persona califica casos inventados cuyos datos se sortean. Al comparar promedios se ve cuánto pesa cada dato en su juicio, aunque no lo sepa explicar."
formula: |
  $$y=\n{1}{u}+\n{2}{b_1x_1+b_2x_2}+e$$
  1 abajo | cuánto suele poner esa persona
  2 arriba | lo que suma o resta cada dato del caso
  lee | la calificación es el nivel propio de la persona, más el peso de cada dato que aparece en el caso, más azar.
figura: vinetas-factoriales
confunde:
  - [conjunto, "**\"Es lo mismo que un análisis conjunto.\"** Es falso, aunque se parecen. Allá se elige entre dos opciones puestas en una tabla. Aquí se califica un caso contado como historia. Sirve para juicios: qué es justo, qué es grave, a quién ayudar."]
  - [vinetas, "En esas viñetas el caso es igual para todos y sirve para comparar escalas."]
---
## La idea
Quieres saber a qué hogares cree la gente que debe llegar un subsidio. Si preguntas qué importa, dirá que todo.

En su lugar, se cuenta un caso y se pide un número de 0 a 10:

> Rosa tiene **dos hijos**. Ahora **no tiene trabajo**. ¿Qué tan justo es que reciba el subsidio?

Otra persona oye el mismo caso con otros datos: sin hijos, o con trabajo. **Lo que cambia se decide por sorteo.** Por eso, la diferencia entre los promedios se debe a ese dato.

**Las palabras del método.** Cada característica es una *dimensión*. Cada valor que puede tomar es un *nivel*. Todas las combinaciones forman el *universo*. Con 3 dimensiones de 2, 3 y 4 niveles hay $2\cdot3\cdot4=24$ casos.

**Cada persona ve pocos.** Una guía del centro británico de métodos aconseja entre cinco y nueve dimensiones, no más de 10 casos por persona y una escala de 11 puntos. Los casos se reparten en grupos, y a cada persona le toca un grupo al azar.

**Unos califican alto y otros bajo.** Eso no estorba: cuando la misma persona ve varios casos, su nivel propio se cancela al comparar.

## Un ejemplo resuelto
Son datos inventados. Cada caso lo calificó la misma cantidad de gente:

| | Sin trabajo | Con trabajo |
|:--|--:|--:|
| Con hijos | 8.1 | 6.5 |
| Sin hijos | 5.9 | 4.3 |

:::anota
$$b_{\text{hijos}}=\n{1}{\frac{8.1+6.5}2}-\n{2}{\frac{5.9+4.3}2}=2.2$$
1 arriba | casos con hijos
2 abajo | casos sin hijos
:::
Tener trabajo resta 1.6. **Los hijos pesan más que el empleo.**

**¿Se parece a la vida real?** En Suiza, algunos municipios votaban si daban la nacionalidad a cada vecino extranjero, con un folleto de sus datos. Se compararon esos votos con una encuesta. Con un solo caso por pantalla, el peso de cada dato difirió 4 puntos en promedio. Con dos casos lado a lado en una tabla, 2. Con estudiantes en lugar de vecinos, 7.

**Los pesos se parecieron. El nivel, no:** en la encuesta se rechazaba al 21 % y en las votaciones, al 37 %.

## Problemas
### Tamaño del universo
Un caso tiene cuatro datos: edad con 3 niveles, sexo con 2, trabajo con 2 y región con 4. ¿Cuántos casos distintos hay?
:::respuesta 48
Correcto.
:::
:::si 11
Sumaste los niveles. Cada nivel de uno se combina con todos los de los demás.
:::
:::pista
Por cada edad hay dos sexos, y por cada pareja, dos situaciones de trabajo.
:::
:::solución
$$3\cdot2\cdot2\cdot4=48$$
Con 8 casos por persona hacen falta 6 grupos.
:::
### Peso de un dato
Se califica la gravedad de una falta. Con daño y con aviso previo, 7.4. Con daño y sin aviso, 6.0. Sin daño y con aviso, 5.2. Sin daño y sin aviso, 3.8. ¿Cuánto pesa el daño?
:::respuesta 2.2
Correcto.
:::
:::si 4.4
Restaste las sumas. Falta dividir entre los dos casos de cada lado.
:::
:::si 3.6
Comparaste el caso más grave con el más leve. Entre esos dos cambian dos datos.
:::
:::pista
Promedia los dos casos con daño, y los dos sin daño.
:::
:::solución
$$\frac{7.4+6.0}2-\frac{5.2+3.8}2=6.7-4.5=2.2$$
:::
### Combinaciones imposibles
El sorteo produce casos como "médico, sin estudios". ¿Qué conviene hacer?
:::opciones
- Quitarlos antes de armar los grupos, y decirlo en el informe :: Correcto. La gente deja de tomar en serio la encuesta si ve casos absurdos. Al quitarlos, profesión y estudios quedan algo ligados, y el análisis lo toma en cuenta.
- Dejarlos, porque el sorteo es lo que importa :: El sorteo separa los efectos, pero la respuesta a un caso absurdo no dice nada útil.
- Borrar esas respuestas al final :: Se pierde muestra, y la persona ya vio el caso absurdo.
:::
:::pista
¿En qué momento se puede corregir sin gastar entrevistas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere un porcentaje.** El método dice qué pesa más. El nivel de las respuestas depende de cómo se cuenta el caso.
- **Se quiere saber qué haría la persona.** Calificar no cuesta nada. Actuar, sí.
- **Hay demasiados datos en el caso.** La gente se fija en dos o tres y se salta los demás.
- **Se tratan las calificaciones como personas distintas.** Las de una misma persona se parecen. Se usan [[agrupados|errores agrupados por persona]] o un [[multinivel|modelo multinivel]].
- **El orden cansa.** Los últimos casos se contestan peor. El orden también se sortea.

## En R
```r
y <- c(8.1, 6.5, 5.9, 4.3); hijos <- c(1, 1, 0, 0); trab <- c(0, 1, 0, 1)
round(coef(lm(y ~ hijos + trab)), 1)            # 5.9 2.2 -1.6
nrow(expand.grid(edad = 1:3, sexo = 1:2, trabajo = 1:2, region = 1:4))    # 48
# Con la base: lme4::lmer(nota ~ hijos + trabajo + (1 | persona), data = base)
```

## Para el informe
:::anota
"Cada persona calificó {1:seis casos con datos asignados al azar}. Tener hijos suma {2:2.2 puntos de 10} a lo justo que se considera el subsidio. {3:El resultado describe un juicio sobre casos inventados}."
1 arriba | por qué se puede hablar de efecto
2 abajo | en la escala que se usó
3 abajo | hasta dónde llega
:::

## Dónde leerlo
- <a href="https://repository.ncrm.ac.uk/resources/online/factorial_survey_experiments/downloads/transcripts/transcript2.pdf" target="_blank" rel="noreferrer">Curso del National Centre for Research Methods</a>, abierto y en inglés. Cuántas dimensiones, niveles y casos.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4345583" target="_blank" rel="noreferrer">Hainmueller, Hangartner y Yamamoto (2015)</a>, abierto y en inglés. La comparación con las votaciones de Suiza.
