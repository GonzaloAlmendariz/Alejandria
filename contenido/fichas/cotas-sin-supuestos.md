---
en: no-assumptions bounds, Manski bounds
simbolos: ["A", "B", "p"]
alias: [límites del efecto sin supuestos, cotas de Manski, cotas del efecto, identificación parcial del efecto, no-assumptions bounds, partial identification]
preguntas: ["¿Qué puedo decir del efecto si no hubo sorteo ni comparación?", "¿Cuánto aporta cada supuesto?"]
respuesta: "Sin supuestos, el efecto sobre un sí o no queda en un rango de 100 puntos de ancho. Cada supuesto lo achica, y se ve cuánto."
formula: |
  $$\text{ancho}=\n{1}{A}-\n{2}{B}$$
  1 arriba | el efecto más alto posible
  2 abajo | el efecto más bajo posible
  lee | el ancho es el efecto más alto que admiten los datos, menos el más bajo.
figura: cotas-sin-supuestos
confunde:
  - [cotas-lee, "**\"Si doy un rango en vez de un número, no supongo nada.\"** Es falso casi siempre. Las de Lee suponen un sorteo y que la pérdida va en una dirección. Hay que decir qué supone cada rango."]
  - [limites-respuesta, "La misma idea para quien no contestó una encuesta. Aquí lo que falta es lo que habría pasado en la otra situación, y falta para todos."]
---
## La idea
Al 30 % de los jóvenes de una zona le dieron un curso, y trabaja el 60 % de ellos. De los demás trabaja el 40 %. No hubo sorteo ni datos de antes. ¿Qué se puede decir?

**De cada persona se ve una sola situación.** Falta saber cómo estaría el que fue si no hubiera ido, y al revés. Se puede rellenar lo que falta con lo peor y con lo mejor posible, y ver entre qué valores queda el efecto.

**Sin suponer nada, el rango siempre mide 100 puntos.** Siempre incluye el cero. Parece inútil, pero deja ver algo importante: **todo lo que se diga de más sale de un supuesto, no de los datos.**

Luego se agregan supuestos de a uno:

| Supuesto | Qué hace |
|:--|:--|
| El curso no le quita el trabajo a nadie | Sube el límite de abajo a cero |
| Se inscribieron los que ya tenían más posibilidades | Baja el límite de arriba a la diferencia simple |

Aquí $p$ es la parte que participó, $A$ el límite de arriba y $B$ el de abajo.

## Un ejemplo resuelto
**Si todos fueran al curso,** trabajaría al menos el 18 % (los que fueron y trabajan, $0.30\cdot0.60$) y a lo más el 88 % (se suma el 70 % que no fue).

**Si nadie fuera,** trabajaría al menos el 28 % ($0.70\cdot0.40$) y a lo más el 58 %.

:::anota
$$\n{1}{B=18-58=-40}\qquad\n{2}{A=88-28=60}$$
1 arriba | lo peor con curso, lo mejor sin él
2 abajo | lo mejor con curso, lo peor sin él
:::

| Se supone | Rango del efecto | Ancho |
|:--|:--|--:|
| Nada | De −40 a 60 puntos | 100 |
| No daña a nadie | De 0 a 60 | 60 |
| Además, se inscribieron los de más posibilidades | De 0 a 20 | 20 |

Con dos supuestos que se pueden discutir en una reunión, el rango baja a la quinta parte. La diferencia simple, 20 puntos, queda como **el mejor de los casos**.

## Problemas
### Límite de abajo
Participó el 50 %. De ellos ahorra el 70 %. De los demás, el 50 %. Sin suponer nada, ¿cuál es el efecto más bajo posible?
:::respuesta -40 0.1 puntos
Correcto. Lo peor con programa es 35 y lo mejor sin él, 75.
:::
:::si 20
Es la diferencia simple. Supone que los dos grupos son comparables.
:::
:::si 10
Restaste lo peor de los dos lados: $35-25$. El límite de abajo usa lo mejor sin programa.
:::
:::pista
Con programa, los que no fueron no ahorran. Sin programa, los que fueron ahorran todos.
:::
:::solución
$0.50\cdot70=35$ y $0.50\cdot50+50=75$. La resta es $-40$.
:::
### Límite de arriba con un supuesto
Ahorra el 45 % de quienes participan en una junta y el 30 % de los demás. Supones que se unen los más ahorradores. ¿Cuál es el efecto más alto posible, en puntos?
:::respuesta 15 0.1 puntos
Correcto. Con ese supuesto la diferencia simple exagera, y es el tope.
:::
:::si 75
Los sumaste.
:::
:::si 45
Es la parte que ahorra en la junta. Falta quitar la de los demás.
:::
:::pista
Si ya eran mejores, la diferencia simple es lo máximo.
:::
:::solución
$45-30=15$.
:::
### Elegir los supuestos
¿Qué haces con un supuesto que achica mucho el rango y que el cliente no cree?
:::opciones
- Muestras el rango con él y sin él, y dices cuál usas :: Correcto. Quien no lo acepta puede quedarse con el rango mayor.
- Lo usas y lo pones en un anexo :: El resultado depende de él. Va en el texto.
- Lo quitas siempre :: A veces es razonable. Se discute con lo que se sabe del programa.
:::
:::pista
¿Qué necesita ver alguien que no está de acuerdo contigo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el resultado no tiene tope,** como el ingreso, sin supuestos no hay rango. Hay que fijar un mínimo y un máximo creíbles.
- **El rango no incluye el error de muestreo.** Con pocas entrevistas, se agrega a los dos extremos.
- **No es un intervalo de confianza.** El efecto puede estar en cualquier punto del rango, y el centro no es más probable.

## Para el informe
:::anota
"Sin un grupo de comparación, los datos admiten {1:un efecto de −40 a 60 puntos}. Si aceptamos que el curso no perjudica y que se inscribieron los de mayores posibilidades, {2:queda entre 0 y 20}. {3:Los 20 puntos de diferencia son el mejor de los casos}."
1 arriba | solo con los datos
2 abajo | con dos supuestos a la vista
3 abajo | qué hacer con la diferencia simple
:::

## Dónde leerlo
- Tabarrok, <a href="https://mason.gmu.edu/%7Eatabarro/ManskiBoundsSlides1.pdf" target="_blank" rel="noreferrer">diapositivas sobre los límites de Manski</a>, en inglés. Usa un caso de sentencias a menores: sin supuestos, el efecto sobre la reincidencia va de −0.56 a 0.44.
