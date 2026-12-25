---
en: endorsement experiment
simbolos: []
alias: [experimento de respaldo, endorsement experiment, respaldo de un personaje, medir simpatía sin preguntar, apoyo a un grupo sin preguntarlo]
preguntas: ["¿Cómo mido la simpatía por alguien sin preguntarla?", "¿Qué hago si nadie quiere opinar del alcalde?"]
respuesta: "Se pregunta por una medida, y a la mitad se le dice quién la apoya. Si el apoyo cambia, la diferencia muestra la simpatía o el rechazo a ese personaje."
formula: |
  $$\hat s=\n{1}{\bar y_{\text{con nombre}}}-\n{2}{\bar y_{\text{sin nombre}}}$$
  1 arriba | apoyo a la medida si se dice quién la respalda
  2 abajo | apoyo a la misma medida, sin decirlo
  lee | el promedio de quienes oyeron el nombre menos el de quienes no lo oyeron.
figura: respaldo-sorteado
confunde:
  - [sensible, "**\"La diferencia es el porcentaje que simpatiza con él.\"** Es falso. Dice cuánto mueve su nombre la opinión, en los puntos de la escala. La lista y la moneda, en la otra ficha, sí estiman un porcentaje."]
---
## La idea
En algunos lugares, preguntar qué se piensa de una autoridad o de un grupo armado incomoda o es peligroso. Mucha gente no contesta.

Entonces se pregunta por otra cosa, una medida concreta:

> Se propone cambiar el horario del mercado. ¿Qué tan de acuerdo está?

La mitad de la gente, elegida por sorteo, oye una frase más: "**El alcalde la apoya**". Como los dos grupos son parecidos, si el apoyo cambia es por el nombre.

**Nadie tiene que opinar del alcalde.** En Pakistán se entrevistó a 6000 adultos sobre grupos armados. De la pregunta directa, entre 6 % y 22 % no contestó. De las preguntas con respaldo, entre 0.6 % y 7.6 %.

**Se usan varias medidas.** Con una sola, el resultado puede deberse a esa medida. Con cuatro y un promedio, pesa menos.

**Cómo elegir las medidas:**
- Conocidas, para que se entienda qué se propone.
- Sin una opinión ya firme. Si todos la tienen, ningún nombre la mueve.
- Creíbles: que el personaje podría apoyarlas de verdad.

## Un ejemplo resuelto
Son cuatro medidas de un municipio inventado. El acuerdo va de 0 a 100:

| Medida | Sin nombre | Con el alcalde | Diferencia |
|:--|--:|--:|--:|
| Horario del mercado | 62 | 57 | −5 |
| Calles de un sentido | 55 | 52 | −3 |
| Feria los domingos | 70 | 64 | −6 |
| Cobro de estacionamiento | 48 | 46 | −2 |

:::anota
$$\hat s=\frac{\n{1}{-5-3-6-2}}4=-4$$
1 arriba | las cuatro diferencias
:::
El error estándar es 1.5. **El nombre del alcalde baja 4 puntos el acuerdo.** Es una señal de rechazo.

**No dice cuánta gente lo rechaza.** Puede ser mucha con un rechazo leve, o poca con uno fuerte.

## Problemas
### Promedio de tres medidas
Sin nombre, tres medidas tienen 60, 50 y 40 puntos de acuerdo. Con el nombre, 66, 53 y 43. ¿Cuánto cambia el acuerdo en promedio?
:::respuesta 4 puntos
Correcto.
:::
:::si 12
Es la suma de las tres diferencias. Falta dividir entre tres.
:::
:::si 6
Esa es solo la primera medida.
:::
:::pista
Las diferencias son 6, 3 y 3.
:::
:::solución
$$\frac{6+3+3}3=4$$
:::
### Medida para la encuesta
¿Qué medida sirve mejor para un experimento de respaldo?
:::opciones
- Cambiar el recorrido de un bus :: Correcto. Se entiende, y mucha gente todavía no tiene una opinión firme.
- Que haya agua todos los días :: Casi todos están de acuerdo. El nombre no puede subir ni bajar mucho el resultado.
- Reformar el artículo 14 del reglamento interno :: Nadie sabe de qué trata, y contestaría por contestar.
:::
:::pista
¿Cuál puede moverse hacia los dos lados?
:::
:::solución
La primera. En la prueba piloto se busca que el acuerdo quede lejos de 0 y de 100, y que pocos digan que no la conocen.
:::
### Diferencia de cero
Con el nombre y sin él, el acuerdo sale igual. ¿Qué se puede decir?
:::opciones
- Que el nombre no movió el promedio, y nada más :: Correcto. Pudieron cancelarse los que simpatizan y los que rechazan, o nadie se fijó en el nombre.
- Que el personaje es indiferente para la gente :: Puede despertar simpatía en la mitad y rechazo en la otra.
- Que la gente mintió :: Nada en el resultado lo indica.
:::
:::pista
¿Qué promedio da una mitad que sube 5 y otra que baja 5?
:::
:::solución
La primera. Se mira por grupos, si se decidieron antes de ver los datos.
:::

## Cuándo no vale
- **El personaje ya es conocido por apoyar la medida.** Quienes oyeron la versión sin nombre también piensan en él, y la diferencia sale casi cero.
- **El nombre informa además de caer bien o mal.** "Lo apoya el colegio médico" dice algo sobre la medida. La diferencia mezcla las dos cosas.
- **La muestra es chica.** El efecto suele ser pequeño. En Pakistán, uno de los grupos bajó el acuerdo 1.5 puntos de 100.
- **Se atribuye un respaldo falso.** Es un engaño. Se usan respaldos reales, o se dice al final y lo revisa un comité de ética.

## En R
```r
sin <- c(62, 55, 70, 48); con <- c(57, 52, 64, 46)
c(ejemplo = mean(con - sin), problema = mean(c(66, 53, 43) - c(60, 50, 40)))    # -4 4
# Con la base: lm(acuerdo ~ nombre + medida, data = base), con errores por persona
```

## Para el informe
:::anota
"Al mencionar que el alcalde apoya la medida, el acuerdo {1:baja 4 puntos de 100 (EE 1.5)}. Es {2:un indicio de rechazo a su gestión}, y {3:no equivale al porcentaje que la desaprueba}."
1 arriba | en puntos de la escala
2 abajo | lo que se interpreta
3 abajo | el titular que se evita
:::

## Dónde leerlo
- <a href="https://assets.publishing.service.gov.uk/media/57a08a8040f0b652dd00077a/BFMS_2012_Poverty_Militancy_Pakistan_AJPS.pdf" target="_blank" rel="noreferrer">Blair, Fair, Malhotra y Shapiro (2013)</a>, abierto y en inglés. La encuesta de Pakistán y cómo se eligieron las medidas.
- <a href="https://imai.fas.harvard.edu/research/validate.html" target="_blank" rel="noreferrer">Rosenfeld, Imai y Shapiro (2016)</a>, resumen en inglés. Tres métodos indirectos frente al resultado de una votación.
