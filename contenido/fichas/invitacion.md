---
en: encouragement design, randomized promotion
simbolos: ["p_1", "p_0", "n"]
alias: [diseño de incentivo, promoción aleatoria, promoción sorteada, diseño de estímulo, encouragement design, randomized promotion, randomized encouragement]
preguntas: ["El programa está abierto a todos, ¿cómo lo evalúo?", "¿Cuánta gente necesito si pocos aceptan la invitación?"]
respuesta: "Consiste en sortear una invitación a un programa abierto a todos. La invitación mueve la participación, y con esa diferencia se estima el efecto."
formula: |
  $$n_{\text{inv}}=\frac{\n{1}{n}}{(\n{2}{p_1}-\n{3}{p_0})^2}$$
  1 arriba | la gente que bastaría si todos obedecieran al sorteo
  2 abajo | participan con invitación
  3 abajo | participan sin ella
  lee | la gente que hace falta con una invitación es la de un sorteo cumplido por todos, dividida entre el cuadrado de lo que la invitación sube la participación.
figura: invitacion
confunde:
  - [ofrecido, "**\"Si la invitación sube la participación 30 puntos, necesito el triple de gente.\"** Es falso. Se divide entre 0.3 al cuadrado: once veces más. En la otra ficha nadie entra sin la oferta; aquí sí se puede, y por eso se restan las dos participaciones."]
  - [iv, "Es el mismo cálculo. Aquí el instrumento lo fabrica quien evalúa, con un sorteo."]
---
## La idea
Un seguro agrario está abierto a cualquier agricultor. No se puede negar a nadie, así que no se puede sortear el seguro. Pero pocos lo conocen, y sí se puede sortear **quién recibe una visita que lo explica**. Es el **sorteo de una invitación** (*encouragement design*).

De cada 100 visitados se inscriben 50. De cada 100 no visitados, 20. La visita movió a 30 de cada 100. Los demás habrían hecho lo mismo con visita o sin ella.

Si la ganancia promedio de los visitados es 1.5 puntos mayor, toda esa diferencia la produjeron esos 30:
:::anota
$$\frac{\n{1}{1.5}}{\n{2}{0.50-0.20}}=\n{3}{5}$$
1 arriba | visitados menos no visitados, todos
2 abajo | la parte que se inscribió por la visita
3 arriba | efecto del seguro en ellos
:::

**El costo es el tamaño.** El efecto que se ve entre visitados y no visitados es solo 0.3 veces el del seguro. Para distinguir algo 0.3 veces más chico hace falta $1/0.3^2\approx11$ veces más gente.

## Un ejemplo resuelto
Con un sorteo que todos cumplieran bastarían 400 agricultores. Con la visita:
:::anota
$$\frac{400}{(\n{1}{0.50}-\n{2}{0.20})^2}=\frac{400}{0.09}\approx\n{3}{4444}$$
1 arriba | con visita
2 abajo | sin visita
3 arriba | agricultores en total
:::
Si una visita mejor subiera la inscripción a 70 de cada 100, bastarían $400/0.25=1600$. Suele salir más barato mejorar la invitación que ampliar la muestra, y por eso se prueba antes en pequeño.

## Problemas
### Veces más gente
Con invitación participa el 45 %. Sin invitación, el 5 %. ¿Por cuánto hay que multiplicar la muestra, frente a un sorteo que todos cumplen?
:::respuesta 6.25
Correcto.
:::
:::si 2.5
Falta elevar al cuadrado. El error baja con la raíz de la cantidad de gente.
:::
:::si 4.94
Usaste solo el 45 %. Hay que restar a quienes participan sin invitación.
:::
:::pista
$1/(0.45-0.05)^2$.
:::
:::solución
$1/0.4^2=1/0.16=6.25$.
:::
### Efecto del programa
Entre los invitados, el puntaje promedio es 2 puntos mayor que entre los no invitados. Participó el 35 % de los primeros y el 10 % de los segundos. ¿Cuál es el efecto en quienes participaron por la invitación?
:::respuesta 8
Correcto.
:::
:::si 5.7
Dividiste entre 0.35. El 10 % que participa sin invitación también está en el otro grupo.
:::
:::si 2
Ese es el efecto de invitar.
:::
:::pista
Divide entre la diferencia de participación.
:::
:::solución
$2/(0.35-0.10)=2/0.25=8$ puntos.
:::
### Invitación con regalo
Para que la gente vaya a un curso de nutrición, la invitación incluye una canasta de alimentos. Después se mide el peso de los niños. ¿Qué problema hay?
:::opciones
- La canasta puede mejorar el peso por sí sola :: Correcto. Los que recibieron la canasta y no fueron al curso también cambian, y ese cambio se le atribuye al curso.
- La canasta sube demasiado la participación :: Subir la participación es lo que se busca.
- Ninguno, porque la invitación se sorteó :: El sorteo permite medir el efecto de la canasta y el curso juntos. No separa el del curso.
:::
:::pista
¿La invitación cambia el resultado de alguien que no participa?
:::
:::solución
La primera. La invitación debe cambiar la participación y nada más. Sirven un recordatorio, ayuda con el trámite o el pasaje.
:::

## Cuándo no vale
- **Si la invitación mueve poco.** Con 5 puntos de diferencia hacen falta 400 veces más personas, y el resultado se vuelve inestable: ve [[debil|instrumento débil]].
- **El resultado es de quienes se movieron.** De los que participarían siempre, o nunca, no dice nada.
- **Si la invitación desanima a alguien.** El cálculo supone que nadie participa menos por haber sido invitado.
- **La regla del cuadrado es una aproximación.** Supone que la variación de los resultados no cambia con la participación.

## En R
```r
veces <- function(p1, p0) 1 / (p1 - p0)^2
c(visita = veces(0.5, 0.2), mejor = veces(0.7, 0.2))     # 11.1 y 4
```

## Para el informe
:::anota
"El programa siguió abierto a todos. {1:Se sorteó a quién visitar para explicarlo}, y la visita subió la inscripción de 20 % a 50 %. El efecto de 5 puntos corresponde {2:a quienes se inscribieron por la visita}."
1 arriba | nadie quedó excluido
2 abajo | no a todos los inscritos
:::

## Dónde leerlo
- McKenzie, <a href="https://blogs.worldbank.org/en/impactevaluations/power-calculations-101-dealing-with-incomplete-take-up" target="_blank" rel="noreferrer">qué hacer cuando pocos participan</a>, blog del Banco Mundial, en inglés. Muestra cuánto crece la muestra según la participación.
- J-PAL, <a href="https://www.povertyactionlab.org/sites/default/files/Resource%20Hub_Read_%20HT%20Randomize%20Methods%20w_%20Examples.pdf" target="_blank" rel="noreferrer">formas de sortear, con ejemplos</a>, en inglés. Incluye estudios que sortearon cartas y mensajes.
