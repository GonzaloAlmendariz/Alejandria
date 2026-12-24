---
orden: 5
titulo: Reparto de un programa
capitulo: 3
fichas: [sesgo-seleccion, sorteo]
antes: sesgo-seleccion
linea: "Un programa aumenta el gasto de cada hogar en 3 soles. La diferencia medida depende de quién lo recibe."
apuesta:
  p: "¿Qué diferencia habrá entre quienes lo recibieron y quienes no? Si crees que gastarán menos, escribe un número negativo."
  unidad: soles
  min: -100
  rangos:
    - [3, 3, "Coincide con el efecto del programa. La diferencia observada también incluye la que ya había entre los dos grupos.", [pobres, distritos, anotan]]
    - [-15, -15, "Coincide con la diferencia que ya había. Falta sumar los 3 soles del programa.", pobres]
    - [-12, -12, "Coincide con el reparto a los que menos gastan. Con el sorteo, la diferencia de partida es cero en promedio.", hogar]
segunda:
  - [[3, null], "Ahora los 450 hogares se eligen por sorteo entre los 900."]
  - [[0, null], "Ahora el programa llega a los 450 hogares que menos gastan."]
---
Hay cupo para 450 de los 900 hogares. El programa aumenta el gasto de cada hogar que entra en 3 soles exactos. Quien lo evalúa no conoce ese dato.

Elige cómo repartirlo. El resultado es el promedio de los que entraron menos el promedio de los que no.

## Después
La diferencia observada es el efecto más la diferencia que ya había. El programa dirigido a los pobres parece perjudicial. El que llegó a los acomodados parece un éxito. En los dos el efecto fue de 3 soles.

Entrevistar a más hogares no lo corrige: aquí se midieron los 900. Lo corrige el sorteo, que hace que la diferencia de partida sea cero en promedio, aunque en un sorteo concreto los grupos no sean iguales. Está en [[sesgo-seleccion|sesgo de selección]] y en [[sorteo|asignación por sorteo]].

Sortear manzanas también es justo, pero el error es casi tres veces mayor, porque los vecinos se parecen. Si se parecen mucho, pasa de cuatro veces.

## Señal de aprendizaje
Ante la frase "los beneficiarios están peor", preguntas primero cómo entraron al programa.

## Gemelo
### Aporte del programa
Los del programa terminaron en 40 y los demás en 55. Antes de empezar, los del programa ya estaban 18 por debajo. ¿Cuánto aportó el programa, si sin él la distancia seguía igual?
:::respuesta 3
Sí. El cálculo supone que la distancia de 18 no habría cambiado sin el programa. Es la idea de [[did|diferencias en diferencias]].
:::
:::si -15
Esa es la resta final. Falta descontar lo que ya había.
:::
:::si -33
Sumaste las dos distancias. Compara la de antes con la de después.
:::
:::pista
La distancia pasó de 18 a 15.
:::
:::solución
$(40-55)-(-18)=3$.
:::
