---
orden: 4
titulo: La pregunta filtro
capitulo: 2
fichas: [condicional]
linea: "Un hogar responde que recibe un programa. La probabilidad de que sea cierto depende de cuántos lo reciben."
apuesta:
  p: "De cada 100 hogares que responden que sí, ¿cuántos reciben realmente el programa?"
  unidad: de cada 100
  max: 100
  rangos:
    - [75, 100, "El 90 % es lo que acierta la pregunta entre quienes reciben el programa. Aquí se parte de quienes respondieron que sí, que son otro grupo.", ""]
    - [38, 42, "Coincide con el primer caso. Al haber más hogares con el programa, hay menos síes falsos.", "50 "]
segunda:
  - [[450, null, null], "Ahora la mitad de los hogares recibe el programa. La pregunta filtro es la misma."]
---
En La Ciudad, 90 de los 900 hogares reciben un programa. La encuesta tiene una pregunta filtro: la responden bien 90 de cada 100 hogares que lo reciben. Entre los que no lo reciben, 15 de cada 100 se confunden y dicen que sí.

Un hogar de la muestra responde que sí.

## Después
El cálculo es más claro con hogares que con porcentajes. De los 90 que reciben el programa, 81 dicen que sí. De los 810 que no, dicen que sí unos 122. En total son 203 síes, y solo 81 son verdaderos: 40 de cada 100.

Los falsos son más porque salen de un grupo nueve veces más grande. Mientras menos hogares reciben el programa, menos confiable es un sí. La fórmula es [[condicional|la de Bayes]].

## Señal de aprendizaje
Antes de confiar en un sí, averiguas cuántos hogares reciben el programa en total.

## Gemelo
### Otro filtro
Un problema lo tienen 5 de cada 100 hogares. Una pregunta lo detecta en 90 de cada 100 que lo tienen, y da falsa alarma en 10 de cada 100 que no. De cada 100 que dicen que sí, ¿cuántos lo tienen? Imagina mil hogares.
:::respuesta 32.14 0.6
Sí: 45 verdaderos entre 140 síes.
:::
:::si 90
Eso es lo que detecta la pregunta, partiendo de quienes lo tienen. Aquí se parte de quienes dijeron que sí.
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
