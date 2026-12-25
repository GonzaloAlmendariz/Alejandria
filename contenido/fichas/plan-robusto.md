---
en: robust decision making
simbolos: ["k", "n"]
alias: [decisión robusta, incertidumbre profunda, deep uncertainty, RDM, muchos escenarios, prueba de esfuerzo, stress test]
preguntas: ["No sabemos qué va a pasar. ¿Qué plan elegimos?", "¿En qué futuros falla este plan?"]
respuesta: "Se prueba cada plan en muchos futuros posibles y se cuenta en cuántos cumple la meta. Luego se busca qué tienen en común los futuros en que falla."
formula: |
  $$\text{cumple}=\frac{\n{1}{k}}{\n{2}{n}}$$
  1 arriba | futuros en que alcanza la meta
  2 abajo | futuros que se probaron
  lee | la parte de los futuros en que el plan cumple, sin decir cuán probable es cada uno.
figura: plan-robusto
confunde:
  - [simulacion-montecarlo, "**\"Cumple en 85 de 100 futuros, así que tiene 85 % de probabilidad de salir bien.\"** Es falso. Los futuros se eligieron para cubrir lo posible, no según cuán probables son."]
---
## La idea
Un plan de agua a treinta años depende de la lluvia, de cuánta gente llegue y del precio de la energía. Nadie conoce esos números. Lo usual es elegir un futuro "esperado" y hacer el mejor plan para ese.

**La otra forma empieza al revés.** No pregunta qué va a pasar. Pregunta *en qué casos este plan falla:*

1. Se escriben la meta, los planes y lo que no se sabe.
1. Se arman cientos de futuros combinando valores posibles.
1. Se corre cada plan en cada futuro y se cuenta en cuántos cumple.
1. Se mira **qué tienen en común los futuros en que falla.**
1. Se cambia el plan para cubrir esos casos y se vuelve a probar.

El cuarto paso es el que más sirve. Una empresa de agua de California probó su plan en 200 futuros y en 120 salía demasiado caro. Pasaba cuando coincidían **tres cosas:** menos lluvia, menos recarga del subsuelo y un golpe fuerte del clima en el agua que compra. Al revisar el plan cada cinco años y corregirlo, los casos malos bajaron a unos 30.

## Un ejemplo resuelto
:::anota
$$\frac{\n{1}{200-120}}{200}=0.4\qquad\frac{\n{2}{200-30}}{200}=0.85$$
1 arriba | el plan fijo cumple en 80 futuros
2 abajo | el que se corrige cumple en 170
:::
**El segundo plan no adivina mejor. Se equivoca y corrige.** Y ahora se sabe qué vigilar: la lluvia, la recarga y el agua comprada.

La cifra 0.85 sirve para comparar planes probados en los mismos futuros. No es la probabilidad de que salga bien.

## Problemas
### Futuros que hay que probar
No se sabe la demanda, el precio ni el tipo de cambio. Se toman 4 valores de cada uno. ¿Cuántos futuros salen al combinarlos?
:::respuesta 64
Correcto.
:::
:::si 12
Sumaste. Cada valor de uno se junta con cada valor de los otros.
:::
:::si 81
Pusiste 3 valores de 4 cosas. Son 4 valores de 3 cosas.
:::
:::pista
Cuatro por cuatro, y otra vez.
:::
:::solución
$4\cdot4\cdot4=64$.
:::
### Comparar dos planes
Un plan cumple en 150 de 200 futuros y otro en 88 de 200. ¿Cuántos puntos porcentuales los separan?
:::respuesta 31
Correcto.
:::
:::si 62
Son futuros, no puntos porcentuales. Se probaron 200.
:::
:::pista
Pasa los dos a porcentaje.
:::
:::solución
$75-44=31$ puntos.
:::
### Falla en un rincón
Un plan cumple en 90 de 100 futuros. Los 10 en que falla tienen todos sequía y una represa atrasada. ¿Qué se propone?
:::opciones
- Vigilar las dos cosas y dejar lista una respuesta :: Correcto. Se sabe qué mirar y qué hacer si ocurre.
- Nada, 90 es suficiente :: Puede bastar, pero el patrón dice cómo cubrir lo que falta por poco.
- Descartar el plan :: Falla en un caso reconocible, y eso se puede preparar.
:::
:::pista
¿Qué tienen en común los diez?
:::
:::solución
La primera. Cuando los fallos se parecen, se puede poner una señal y una acción para ese caso.
:::

## Cuándo no vale
- **Si las probabilidades se conocen bien.** Entonces conviene usarlas: ve [[valor-esperado|valor esperado de una decisión]].
- **Si faltan futuros.** Solo se encuentran los fallos que caben en los valores probados.
- **Si la meta se movió después.** Hay que fijarla antes de correr los planes, o siempre gana el preferido.

## Para el informe
:::anota
"El plan cumple la meta en {1:170 de los 200 futuros probados}. Falla {2:cuando coinciden sequía, poca recarga y agua comprada más cara}."
1 arriba | un conteo, no una probabilidad
2 abajo | lo que hay que vigilar
:::

## Dónde leerlo
- RAND, <a href="https://www.rand.org/pubs/research_briefs/RB9701.html" target="_blank" rel="noreferrer">Making Good Decisions Without Predictions</a>, en inglés. De ahí sale el caso del agua.
