---
en: response rate, outcome rates
simbolos: [I, R, U, e]
alias: [tasa de respuesta, tasa de rechazo, tasa de contacto, tasa de cooperación, AAPOR, RR1, RR3, incidencias de campo, códigos de resultado, response rate]
preguntas: ["¿Cómo se calcula la tasa de respuesta?", "¿Qué tasa pongo en el informe?", "¿Qué hago con las casas donde nunca abrieron?"]
respuesta: "Es la parte de las viviendas sorteadas que terminó en entrevista, contando a las que rechazaron, a las que nunca abrieron y a las que no se supo."
formula: |
  $$\text{TR}=\frac{\n{1}{I}}{I+P+\n{2}{R}+\n{3}{e\,U}}$$
  1 arriba | entrevistas completas
  2 abajo | rechazos, ausentes y otros que sí servían
  3 arriba | de las que no se sabe, las que quizá servían
  lee | entrevistas completas entre todas las viviendas que servían, incluida una parte de las que nunca se supo.
figura: tasas
confunde:
  - [no-responde, "**\"Con 60 % de respuesta el sesgo es chico.\"** Es falso como regla. La tasa dice cuántos faltan. El sesgo depende también de qué tan distintos son. Una tasa baja da más espacio para que falle, y nada más."]
---
## La idea
Cada vivienda sorteada termina con **un solo código**. Con esos códigos se calculan todas las tasas:

| Letra | Qué pasó | Ejemplos |
|:--|:--|:--|
| $I$ | Entrevista completa | |
| $P$ | Entrevista parcial | Se cortó a la mitad |
| $R$ | Servía y no hubo entrevista | Rechazo, nadie en casa, enfermedad |
| $U$ | No se sabe si servía | Nunca abrieron, zona a la que no se pudo entrar |
| $N$ | No servía | Vacía, negocio, no existe |

Las que no servían, $N$, no entran en ninguna tasa. **La discusión está en $U$.** Contarlas todas da la tasa más baja y es la más prudente. No contar ninguna da la más alta y supone que ninguna servía. En el medio se estima qué parte $e$ servía, con lo que se vio en las demás. Tiene que salir de un dato y no de lo que convenga.

**Otras tres tasas ayudan a ver qué falló:**

- **Contacto:** en cuántas se habló con alguien. Si es baja, faltan visitas en otro horario.
- **Cooperación:** de aquellas con las que se habló, cuántas aceptaron. Si es baja, falla la presentación o la duración.
- **Rechazo:** cuántas dijeron que no.

## Un ejemplo resuelto
Se sortearon 1500 viviendas: 780 completas, 20 parciales, 200 rechazos, 150 sin contacto, 10 por otras causas, 240 que nunca se supo y 100 que no servían.

**La más prudente** cuenta las 240: $780/1400=55.7\,\%$.

**Con una parte de ellas:** de las 1260 que sí se conocen, servían 1160.
:::anota
$$e=\frac{1160}{1260}=\n{1}{0.92},\qquad\text{TR}=\frac{780}{1160+\n{2}{0.92\cdot240}}=56.5\,\%$$
1 arriba | la parte que servía entre las conocidas
2 abajo | 221 de las 240
:::

**Contacto:** $1010/1381=73\,\%$. **Cooperación:** $780/1010=77\,\%$. **Lo que más falló fue encontrar a la gente**: conviene cambiar horarios antes que el guion.

## Problemas
### Tasa más prudente
De las viviendas sorteadas hay 600 completas, 150 rechazos, 100 sin contacto, 150 de las que no se supo nada y 50 que no servían. ¿Cuál es la tasa de respuesta que cuenta a todas las desconocidas?
:::respuesta 60 %
Correcto.
:::
:::si 57.1
Contaste también a las 50 que no servían. Esas salen de la cuenta.
:::
:::si 70.6
Dejaste fuera a las 150 desconocidas. Eso supone que ninguna servía.
:::
:::si 80
Esa es la de cooperación: completas entre aquellas con las que se habló.
:::
:::pista
En el denominador va todo menos las que no servían.
:::
:::solución
$$\frac{600}{600+150+100+150}=0.60$$
:::
### Encuesta con el 100 %
Un informe dice: "Se lograron las 1000 entrevistas previstas: 100 % de respuesta". En el campo se usaron reemplazos. ¿Qué falta?
:::opciones
- Contar todas las viviendas que se tocaron, incluidas las de reserva :: Correcto. Llegar a la meta no es una tasa de respuesta. Si se tocaron 1800, la respuesta fue 56 %.
- Nada, porque se cumplió la meta :: La meta mide entrevistas. La tasa mide qué parte de las viviendas elegidas contestó.
- Restar los reemplazos de las 1000 :: Son entrevistas válidas. Lo que falta es contar a quienes ocuparon su lugar y no contestaron.
:::
:::pista
¿Cuántas puertas hubo que tocar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Comparar dos encuestas con fórmulas distintas** no dice nada. El informe tiene que nombrar cuál usó: RR1 es la prudente y RR3 usa $e$, según la AAPOR.
- **En un panel por internet sin sorteo** no hay tasa de respuesta. Se informa una tasa de participación.
- **Con varias etapas,** la tasa final es el producto: 90 % de colegios por 80 % de alumnos es 72 %.
- **Una tasa por zona dice más que una global.** Un 60 % puede esconder un 85 rural y un 30 en un distrito.

## En R
```r
I <- 780; P <- 20; R <- 200 + 150 + 10; U <- 240; N <- 100
e <- (I + P + R) / (I + P + R + N)
round(100 * c(RR1 = I / (I + P + R + U), RR3 = I / (I + P + R + e * U)), 1)   # 55.7 56.5
```

## Para el informe
:::anota
"La tasa de respuesta fue {1:56.5 % (AAPOR RR3, con e = 0.92)}. Se visitó cada vivienda {2:hasta cuatro veces, en días y horas distintos}."
1 arriba | con el nombre de la fórmula
2 abajo | qué se hizo para encontrarlos
:::

## Dónde leerlo
- @lohr(8.8) trata las tasas y su relación con el sesgo.
- <a href="https://aapor.org/wp-content/uploads/2023/05/Standards-Definitions-10th-edition.pdf" target="_blank" rel="noreferrer">AAPOR, Standard Definitions, 10.ª edición</a>, abierto y en inglés. Define cada código.
