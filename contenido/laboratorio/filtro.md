---
orden: 3
titulo: El filtro
capitulo: 2
fichas: [condicional]
linea: "Un hogar contestó que sí recibe el programa. ¿Le crees?"
apuesta:
  p: "De cada 100 hogares que contestan que sí, ¿cuántos reciben el programa de verdad?"
  unidad: de cada 100
  max: 100
  rangos:
    - [75, 100, "Es la respuesta más común. El 90 % es lo que acierta la pregunta con quienes reciben el programa. Tú tienes a alguien que dijo que sí, y eso es otra cosa."]
---
En La Ciudad, 90 de los 900 hogares reciben un programa. Tu encuesta tiene una pregunta filtro bastante buena: la contestan bien 90 de cada 100 hogares que lo reciben. Entre los que no lo reciben, 15 de cada 100 se confunden y dicen que sí.

Tocas una puerta y te dicen que sí.

## Después
Cuenta hogares, no porcentajes. De los 90 que reciben el programa, 81 dicen que sí. De los 810 que no, dicen que sí unos 122. En total son 203 síes, y solo 81 son verdaderos: 40 de cada 100.

Los falsos ganan porque salen de un grupo nueve veces más grande. Mientras más raro es lo que buscas, menos vale un sí. La fórmula de eso es [[condicional|la de Bayes]].

## Se nota que lo aprendiste cuando
Antes de preguntar qué tan buena es la pregunta, preguntas cuántos son.

## Gemelo
### Otro filtro
Lo tienen 5 de cada 100 hogares. La pregunta lo detecta en 90 de cada 100, y da falsa alarma en 10 de cada 100. De cada 100 que dicen que sí, ¿cuántos lo tienen? Imagina mil hogares.
:::respuesta 32.14 0.6
Sí: 45 verdaderos entre 140 síes.
:::
:::si 90
Eso es lo que detecta la pregunta, partiendo de quienes lo tienen. Aquí partes de quienes dijeron que sí.
:::
:::si 4.5
Ese es el porcentaje que lo tiene y dice que sí, sobre todos los hogares. Divide entre todos los síes.
:::
:::pista
De mil hogares, 50 lo tienen. ¿Cuántos de ellos dicen que sí? ¿Y cuántos de los otros 950?
:::
:::solución
Lo tienen 50 y 45 dicen que sí. De los 950 restantes, 95 dicen que sí. $45/(45+95)=0.32$.
:::
