---
en: child marriage prevalence, early union
simbolos: []
alias: [matrimonio infantil, unión temprana, casadas antes de los 18, convivencia de adolescentes, child marriage]
preguntas: ["¿Cómo se mide el matrimonio infantil?", "¿Por qué se pregunta a mujeres de 20 a 24 años?"]
respuesta: "Es la parte de las mujeres de 20 a 24 años que se unió antes de los 18. A esa edad ya nadie más puede entrar en la cuenta."
formula: |
  $$u=\frac{\n{1}{\text{unidas antes de 18}}}{\n{2}{\text{mujeres de 20 a 24}}}$$
  1 arriba | casadas o convivientes
  2 abajo | todas, también las solteras
  lee | la parte de todas las mujeres de esa edad que se unió antes de cumplir 18.
figura: union-temprana
confunde:
  - [supervivencia, "**\"Se mide con las adolescentes casadas hoy.\"** Es falso: una chica soltera de 15 años todavía puede unirse a los 16. La otra ficha aprovecha esas historias a medias. Este indicador las evita, esperando a que terminen."]
---
## La idea
El 9 % de las chicas de 15 a 19 está casada o convive. ¿Es ese el matrimonio infantil? No. Muchas de ellas todavía no cumplen 18, y algunas se unirán antes.

**Se pregunta a quienes ya pasaron.** Una mujer de 22 años sabe si se unió antes de los 18, y eso ya no cambia. Se toma de 20 a 24 y no de 40 porque interesa lo reciente.

**Tres detalles que cambian el número:**

- **Convivir cuenta.** El indicador internacional incluye las uniones sin boda. La pregunta es "¿alguna vez se ha casado o ha vivido con una pareja?".
- **Abajo van todas,** también las que nunca se unieron.
- **Se guarda la edad exacta.** También se informa antes de los 15, que es más grave y se pierde dentro del total.

**Con una sola encuesta se ve la tendencia.** Se hace la misma cuenta con las de 25 a 29, 30 a 34 y así. Cada grupo cuenta cómo era cuando tenía menos de 18.

## Un ejemplo resuelto
Son datos inventados. De 400 mujeres de 20 a 24 años, 210 se han unido alguna vez, y 84 lo hicieron antes de los 18.
:::anota
$$\frac{84}{\n{1}{400}}=\n{2}{21\,\%}$$
1 abajo | todas, y no solo las 210
2 arriba | una de cada cinco
:::
En la misma encuesta, el 9 % de las de 15 a 19 ya se unió. **El indicador no es 9 %: a ese grupo le falta tiempo.**

Las de 45 a 49 dan 36 %. En 25 años bajó 15 puntos, 0.6 por año.

## Problemas
### Porcentaje del indicador
De 600 mujeres de 20 a 24 años, 270 se han unido y 132 lo hicieron antes de los 18. ¿Qué porcentaje se informa?
:::respuesta 22
Correcto.
:::
:::si 48.9
Dividiste entre las que se unieron. Van todas las mujeres de esa edad.
:::
:::si 45
Esas son las que se han unido a cualquier edad.
:::
:::pista
132 de 600.
:::
:::solución
$$\frac{132}{600}=22\,\%$$
:::
### Cambio por año
El 40 % de las mujeres de 45 a 49 se unió antes de los 18, y entre las de 20 a 24, el 20 %. ¿Cuántos puntos por año bajó, en esos 25 años?
:::respuesta 0.8
Correcto.
:::
:::si 20
Esa es la baja total. Falta repartirla en 25 años.
:::
:::si 4
Dividiste entre 5, el ancho de un grupo. Entre los dos grupos hay 25 años.
:::
:::pista
20 puntos en 25 años.
:::
:::solución
$$\frac{40-20}{25}=0.8$$
:::
### Pregunta por el estado civil
En una zona rural se pregunta "¿es usted casada?" y casi todas las de 20 a 24 dicen que no. Muchas tienen hijos y pareja en casa. ¿Qué falla?
:::opciones
- La pregunta deja fuera la convivencia :: Correcto. Hay que preguntar si ha vivido con una pareja, y desde qué edad.
- Mienten por miedo :: Puede pasar, y aquí la respuesta es cierta: no están casadas.
- La muestra es chica :: Con más mujeres se repetiría el mismo error.
:::
:::pista
¿Qué palabra usan ellas para su situación?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere ver el efecto de un programa de este año.** El indicador mira lo que pasó hace dos a siete años.
- **La edad se recuerda mal.** Quien se unió a los 17 y medio puede decir 18. Ayuda preguntar la fecha y la edad del primer hijo.
- **Las que se fueron no están.** Si las jóvenes unidas migraron con su pareja, el lugar parece mejor.
- **Se pregunta delante de la pareja.** Vale lo mismo que en [[violencia-encuesta|encuestas sobre violencia]]: a solas.

## En R
```r
edad <- c(rep(21, 6), rep(17, 4)); union <- c(16, 17, 19, NA, NA, NA, 15, NA, NA, NA)
de20 <- edad >= 20 & edad <= 24
mean(!is.na(union[de20]) & union[de20] < 18)    # 0.333
c(84 / 400, 132 / 600, (40 - 20) / 25, (36 - 21) / 25)   # 0.21 0.22 0.80 0.60
```

## Para el informe
:::anota
"El {1:21 % de las mujeres de 20 a 24 años} se casó o empezó a convivir antes de los 18, y {2:el 4 %, antes de los 15}. {3:Base: 400 mujeres de esa edad, unidas o no}."
1 arriba | la edad del grupo siempre se dice
2 abajo | lo más grave, aparte
3 abajo | quiénes van abajo
:::

## Dónde leerlo
- <a href="https://worldbank.github.io/sdg-metadata/metadata/en/5-3-1" target="_blank" rel="noreferrer">Ficha del indicador 5.3.1</a>, abierta y en inglés. Definición, qué uniones cuentan y por qué no sirve mirar a las menores de 18.
- <a href="https://dhsprogram.com/data/Guide-to-DHS-Statistics/Age_at_First_Marriage.htm" target="_blank" rel="noreferrer">Guía de estadísticas DHS, edad a la primera unión</a>, abierta y en inglés. Qué cuentas no se hacen en cada grupo de edad.
