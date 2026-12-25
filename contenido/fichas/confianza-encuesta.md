---
en: measuring trust
simbolos: [r, "ρ"]
alias: [confianza en las instituciones, confianza interpersonal, confianza en la gente, medir confianza, capital social, test-retest, correlación corregida, trust, social trust]
preguntas: ["¿Cómo se mide la confianza?", "¿La gente que dice confiar, confía?", "¿Por qué dos encuestas dan distinta confianza?"]
respuesta: "Es lo que la gente dice confiar en otros o en una institución. Sirve para comparar grupos grandes. En una sola persona, la respuesta cambia mucho."
formula: |
  $$r_{\text{corregida}}=\frac{\n{1}{r}}{\sqrt{\n{2}{\rho}}}$$
  1 arriba | correlación que se ve
  2 abajo | parecido entre dos respuestas de la misma persona
  lee | una pregunta que varía sola esconde parte de la relación.
figura: confianza-encuesta
confunde:
  - [fiabilidad, "**\"La relación es débil, así que la confianza no importa.\"** Es falso si la pregunta es ruidosa. En la otra ficha se mide cuánto se parecen varias preguntas entre sí. Aquí se usa ese dato para corregir una correlación."]
---
## La idea
Hay dos confianzas y se miden aparte.

**En la gente.** La pregunta clásica es: "¿Diría que se puede confiar en la mayoría de las personas, o que hay que ser muy cuidadoso?".

**En las instituciones.** "¿Cuánto confía en el Poder Judicial?". Se hace una por una, y siempre con la misma lista.

**¿Quien dice confiar, confía?** En los estudios que comparan la respuesta con un juego donde se confía dinero a un desconocido:
- Entre personas, la correlación es apenas 0.11.
- Entre países, 0.22.

Parte de esa debilidad viene de la pregunta. Cuando se repitió a los siete meses, las dos respuestas de una misma persona se parecían a medias: 0.42 en Colombia y 0.46 en España.

**Entre encuestas distintas sí hay acuerdo sobre los países.** La confianza en las instituciones que da una encuesta internacional se parece a la que da otra: casi todas las correlaciones pasan de 0.7. El ruido de cada persona se cancela en el promedio.

**Conclusión práctica:** sirve para comparar grupos y años con la misma pregunta. No sirve para clasificar a una persona.

## Un ejemplo resuelto
Entre personas, la pregunta y el juego tienen correlación 0.11. La misma persona se parece a sí misma 0.42.
:::anota
$$\frac{0.11}{\n{1}{\sqrt{0.42}}}=\n{2}{0.17}$$
1 abajo | 0.65: lo que deja ver una pregunta ruidosa
2 arriba | sube, y sigue siendo débil
:::
**El ruido explica una parte, no todo.** Con una pregunta perfecta la relación sería 0.17. Decir que se confía y arriesgar dinero son cosas distintas.

## Problemas
### Correlación corregida
La confianza en el municipio y pagar los tributos tienen correlación 0.30. La pregunta, repetida al mes, da 0.36. ¿Cuál es la correlación corregida?
:::respuesta 0.5
Correcto.
:::
:::si 0.83
Dividiste entre 0.36. Va la raíz.
:::
:::si 0.18
Multiplicaste por la raíz. Así el ruido haría la relación más fuerte.
:::
:::pista
$\sqrt{0.36}=0.6$.
:::
:::solución
$$\frac{0.30}{0.6}=0.50$$
Se informan las dos, y se dice cuál es cuál.
:::
### Dos encuestas en desacuerdo
Una encuesta dice que el 30 % confía en la policía y otra, el 48 %. Son del mismo mes. ¿Qué se mira primero?
:::opciones
- Las opciones de respuesta y dónde se puso el corte :: Correcto. Con cuatro opciones se suman dos. De 0 a 10, unos cuentan desde 5 y otros desde 6. Eso basta para mover muchos puntos.
- Cuál tuvo más entrevistas :: El margen de error no explica 18 puntos.
- Cuál es más creíble :: Las dos pueden estar bien hechas.
:::
:::pista
¿Qué respuestas se juntaron para decir "confía"?
:::
:::solución
La primera. Después, qué se preguntó antes y si fue por teléfono o en casa. Una serie se arma con una sola fuente.
:::

## Cuándo no vale
- **Se pregunta por instituciones muy parecidas.** La gente no distingue entre fiscalía y juzgado. Dos preguntas dan casi lo mismo.
- **La institución es poco conocida.** Muchos contestan el punto medio. Se ofrece "no la conozco lo suficiente".
- **Se compara entre países con otra manera de usar la escala.** Ve [[vinetas|viñetas de anclaje]].
- **Se corrige con una fiabilidad de otra población.** El 0.42 es de un estudio. En otra muestra puede ser distinto.
- **Quien encuesta es la institución.** Si el municipio pregunta por el municipio, la nota sube.

## En R
```r
round(.11 / sqrt(c(colombia = .42, espana = .46)), 2)        # 0.17 0.16
.30 / sqrt(.36)                                             # 0.5
set.seed(4); v <- rnorm(1e5); y <- .5 * v + sqrt(.75) * rnorm(1e5)
x <- sqrt(.36) * v + sqrt(.64) * rnorm(1e5); round(c(se_ve = cor(x, y), corregida = cor(x, y) / .6), 1)   # 0.3 0.5
```

## Para el informe
:::anota
"El 41 % confía en la municipalidad {1:(respuestas de 6 a 10, en una escala de 0 a 10)}. En 2024 era 35 %, {2:con la misma pregunta y el mismo modo}. La cifra {3:no se compara con encuestas que usan cuatro opciones}."
1 arriba | el corte, siempre
2 abajo | por qué se pueden comparar
3 abajo | por qué con otras no
:::

## Dónde leerlo
- <a href="https://one.oecd.org/document/STD/DOC%282017%2910/en/pdf" target="_blank" rel="noreferrer">OCDE, confianza en encuestas y en juegos</a>, abierto y en inglés. Las correlaciones de esta ficha.
- <a href="https://www.oecd.org/economics/the-accuracy-of-measures-of-institutional-trust-in-household-surveys_d839bd50-en" target="_blank" rel="noreferrer">OCDE, confianza en las instituciones</a>, en inglés. Cuánto coinciden las encuestas entre sí.
