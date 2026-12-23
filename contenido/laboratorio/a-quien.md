---
orden: 4
titulo: "¿A quién le toca?"
capitulo: 3
fichas: [sesgo-seleccion, sorteo]
linea: "Un programa sube el gasto 3 soles a quien lo recibe. Tú decides a quién dárselo, y después mides."
apuesta:
  p: "¿Qué diferencia vas a encontrar entre quienes lo recibieron y quienes no? Si crees que saldrá en contra, escribe un número negativo."
  unidad: soles
  min: -100
  rangos: []
---
Hay cupo para 450 de los 900 hogares. A cada uno que entra, el programa le sube el gasto en 3 soles exactos. Eso lo sabes tú, pero quien evalúa no lo sabe.

Elige cómo repartirlo. Después restas: el promedio de los que entraron menos el promedio de los que no.

## Después
Lo que ves es el efecto más la diferencia que ya había. El programa bien dirigido a los pobres parece un desastre. El que llegó a los acomodados parece un éxito. En los dos el efecto fue de 3 soles.

Entrevistar a más gente no lo arregla: aquí mediste a los 900. Lo que lo arregla es sortear. El sorteo no garantiza grupos iguales esta vez; hace que la diferencia de partida sea cero en promedio. Está en [[sesgo-seleccion|sesgo de selección]] y en [[sorteo|por qué funciona el sorteo]].

Sortear manzanas también es justo, pero cuesta más de cuatro veces en precisión, porque los vecinos se parecen.

## Se nota que lo aprendiste cuando
Alguien dice "los beneficiarios están peor" y tu primera pregunta es cómo entraron.

## Gemelo
### Cuánto aportó
Los del programa terminaron en 40 y los demás en 55. Antes de empezar, los del programa ya estaban 18 por debajo. ¿Cuánto aportó el programa, si sin él la distancia seguía igual?
:::respuesta 3
Sí. Y dijiste qué estás suponiendo: que la distancia de 18 no iba a cambiar sola. Es la puerta a [[did|diferencias en diferencias]].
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
