---
en: contingency tables, row and column percentages
simbolos: []
alias: [tabla de contingencia, cruce de variables, porcentaje de fila, porcentaje de columna, tabla de doble entrada, tabulación cruzada, crosstab, cross tabulation, contingency table, porcentajes por fila, base de un porcentaje]
preguntas: ["¿Porcentaje por fila o por columna?", "¿Cómo se lee un cruce?"]
respuesta: "Una tabla cruzada cuenta casos según dos variables a la vez. El porcentaje se saca dentro de cada grupo que se quiere comparar, y se lee contra los otros grupos."
formula: |
  $$\n{1}{\frac{180}{300}}\ne\n{2}{\frac{180}{240}}$$
  1 arriba | de los urbanos, cuántos usan el servicio: 60 %
  2 abajo | de quienes lo usan, cuántos son urbanos: 75 %
  lee | el mismo conteo, entre dos totales distintos, responde dos preguntas distintas.
figura: tabla-cruzada
confunde:
  - [condicional, "**\"El 75 % de los usuarios es urbano, así que en la ciudad se usa más.\"** Es falso como razonamiento. Puede deberse a que hay más gente urbana. Para comparar el uso, el porcentaje se saca dentro de cada zona. Es la misma diferencia que hay entre $P(A\\mid B)$ y $P(B\\mid A)$."]
  - [ji, "La tabla describe la muestra. La prueba de la otra ficha dice si la diferencia puede ser azar del sorteo."]
---
## La idea
Dos preguntas de una encuesta se cruzan en una tabla. Cada celda se puede dividir entre tres totales:

- **El de su fila:** cómo se reparte ese grupo.
- **El de su columna:** de dónde vienen los de esa respuesta.
- **El general:** qué parte de toda la muestra está en esa celda.

La regla para elegir es una sola: **el 100 % va en el grupo que quieres comparar.** Si la pregunta es si el uso cambia según la zona, cada zona suma 100 %. Casi siempre ese grupo es la variable que viene antes en el tiempo o en la explicación: sexo, zona, edad, haber recibido el programa.

Después se compara a través de los grupos, en puntos porcentuales. Si los porcentajes son iguales en todos, las dos variables no están asociadas en la muestra.

Cuando hay muchos grupos ayuda un **índice**: el porcentaje del grupo entre el de todos. Un índice de 1.25 dice que en ese grupo la respuesta es 25 % más frecuente que en el total.

## Un ejemplo resuelto
Se entrevistó a 400 hogares y se preguntó si usan la posta de salud.

| | Usa | No usa | Total |
|:--|--:|--:|--:|
| Urbana | 180 | 120 | 300 |
| Rural | 60 | 40 | 100 |
| Total | 240 | 160 | 400 |

**Por columna:** el 75 % de quienes la usan es urbano y el 25 %, rural. Parece una gran diferencia.

**Por fila:** la usa el 60 % de los urbanos y el 60 % de los rurales. No hay ninguna. El 75 % solo dice que tres de cada cuatro entrevistados son urbanos.
:::anota
$$\n{1}{\frac{180}{300}}=0.60\qquad\n{2}{\frac{60}{100}}=0.60$$
1 arriba | uso entre los urbanos
2 abajo | uso entre los rurales
:::

## Problemas
### Diferencia entre dos grupos
De 250 mujeres, 150 conocen el programa. De 200 hombres, 90. ¿Cuántos puntos porcentuales más lo conocen las mujeres?
:::respuesta 15 puntos
Correcto: 60 % menos 45 %.
:::
:::si 25
Calculaste qué parte de quienes lo conocen son mujeres y hombres. Eso depende de a cuántos entrevistaste de cada uno.
:::
:::si 60
Restaste personas. Los grupos no son del mismo tamaño.
:::
:::pista
El 100 % va en cada sexo.
:::
:::solución
$150/250=60\,\%$ y $90/200=45\,\%$. La diferencia es de 15 puntos porcentuales.
:::
### Índice de un grupo
En toda la muestra, el 20 % desconfía de la municipalidad. Entre los comerciantes, el 27 %. ¿Cuál es el índice de los comerciantes?
:::respuesta 1.35
Correcto. Entre ellos es 35 % más frecuente que en el total.
:::
:::si 7
Esa es la diferencia en puntos.
:::
:::si 0.74
Lo dividiste al revés.
:::
:::pista
El porcentaje del grupo entre el de todos.
:::
:::solución
$27/20=1.35$.
:::
### Titular de una nota
"El 70 % de los accidentes de moto lo sufren hombres: ellos manejan peor." ¿Qué falta para poder decirlo?
:::opciones
- Cuántos hombres y cuántas mujeres manejan moto :: Correcto. Si el 90 % de quienes manejan son hombres, un 70 % de los accidentes sería menos de lo que les toca.
- El valor p de la diferencia :: Una prueba no arregla un porcentaje sacado sobre el grupo equivocado.
- Nada, 70 % es más del doble que 30 % :: Ese 100 % es de accidentes, y la frase habla de personas que manejan.
:::
:::pista
¿Dentro de qué grupo está sacado el 70 %?
:::
:::solución
El porcentaje está sacado dentro de los accidentes. La frase compara a hombres con mujeres, así que hace falta la parte de cada grupo que tuvo un accidente.
:::

## Cuándo no vale
- **Un cruce no controla nada más.** Una tercera variable puede explicar la diferencia, y hasta invertirla: es la paradoja de Simpson, en [[promedio-grupo|Promedio por grupo]].
- **Una celda con pocos casos engaña.** Un 50 % puede ser 2 de 4. La base de cada grupo va en el cuadro, y hay [[publicable|criterios para no publicar]].
- **Con pesos,** los porcentajes se calculan con los pesos y la base se informa sin ellos.
- **Si los porcentajes suman 99 o 101,** no hay un error: [[redondeo-total]]. Cómo presentarla está en [[tabla-informe]].
- **Para pedirla en R** sin confundir el total de la fila con el de la columna, ve [[porcentajes-grupo-r]].

## En R
```r
t <- matrix(c(180, 60, 120, 40), 2, dimnames = list(zona = c("urbana", "rural"), usa = c("si", "no")))
prop.table(t, 1)     # por fila: 0.6 0.4 en las dos zonas
prop.table(t, 2)     # por columna: 0.75 y 0.25
```

## Para el informe
"Usa la posta el 60 % de los hogares urbanos (n = 300) y el 60 % de los rurales (n = 100)." El título del cuadro dice dentro de qué se sacó el porcentaje: "Uso de la posta según zona, en porcentaje de hogares de cada zona".

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/explore-categorical" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 4, en inglés: porcentajes por fila y por columna, y qué gráfico lleva cada uno. @lohr(10.1) sigue con las pruebas.
