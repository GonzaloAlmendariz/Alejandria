---
en: nominal group technique
simbolos: []
alias: [técnica de grupo nominal, TGN, lluvia de ideas con votos, priorización en taller, votación con puntos, nominal group technique, NGT]
preguntas: ["¿Cómo saco prioridades de un taller sin que hable siempre el mismo?", "¿Cómo ordeno las ideas de un grupo?"]
respuesta: "Es un taller en que cada persona escribe sus ideas en silencio, las presenta por turnos, las aclara el grupo y todos dan puntos a sus cinco preferidas."
formula: |
  $$T=\frac{\n{1}{P}}{5\,\n{2}{q}}$$
  1 arriba | puntos que recibió la idea
  2 abajo | personas del grupo
  lee | el apoyo a una idea son sus puntos divididos entre el máximo, cinco por persona.
figura: grupo-nominal
confunde:
  - [grupos-focales, "**\"Es un grupo focal con votos al final.\"** Es falso. En el grupo focal interesa cómo se conversa. Aquí se escribe en silencio y se vota en privado, justo para que la conversación no decida."]
---
## La idea
En un taller común hablan tres personas y quince asienten. La primera idea que se dice atrae a las demás. **El grupo nominal separa pensar, hablar y votar:**

1. **Silencio.** Cada persona escribe sus ideas, una por tarjeta. De 5 a 20 minutos.
1. **Ronda.** Por turnos, cada quien lee una sola idea. Se anotan todas, sin comentar, hasta que nadie tenga una nueva.
1. **Aclaración.** Se pregunta qué quiere decir cada una y se juntan las repetidas. No se debate cuál es mejor.
1. **Votación.** Cada persona elige cinco en privado y les pone de 5 a 1. Se suma.

**Toma entre una y dos horas y da una lista ordenada el mismo día.** Las guías recomiendan grupos de cinco a nueve personas, y una revisión, siete como máximo. Con veinte personas se hacen tres grupos.

**Se reportan dos números:** los puntos y cuántas personas votaron por la idea. Pocos entusiastas y muchos tibios pueden sumar lo mismo.

**Frente al [[delphi|Delphi]]:** aquí la gente se ve y termina en una tarde. El Delphi es anónimo, a distancia y tarda semanas.

## Un ejemplo resuelto
Ocho promotoras de salud priorizan problemas. Son datos inventados:

| Idea | Puntos que recibió | Suma | Votaron |
|---|---|--:|--:|
| Falta agua en la posta | 5, 5, 4, 3 | 17 | 4 |
| No llegan las citas | 3, 3, 3, 2, 2, 2, 1, 1 | 17 | 8 |

:::anota
$$\frac{\n{1}{17}}{5\cdot\n{2}{8}}=42.5\,\%$$
1 arriba | la misma suma en las dos
2 abajo | máximo: que las ocho pongan 5
:::
**Empatan, y dicen cosas distintas.** El agua es grave para la mitad. Las citas molestan a todas y a nadie le parecen lo primero. El informe lo cuenta así, y no con un solo número.

## Problemas
### Suma de una idea
Una idea recibió 5, 4, 4, 2 y 1 puntos. ¿Cuántos puntos suma?
:::respuesta 16
Correcto.
:::
:::si 5
Esas son las personas que votaron por ella. También se reporta, aparte.
:::
:::si 3.2
Ese es el promedio entre quienes la votaron, y esconde a quienes no.
:::
:::pista
Suma los cinco números.
:::
:::solución
$$5+4+4+2+1=16$$
:::
### Dos talleres de distinto tamaño
En un taller de 9 personas, una idea recibió 27 puntos. Cada persona daba 5 puntos a su preferida. ¿Qué porcentaje del máximo posible alcanzó?
:::respuesta 60
Correcto. Así se compara con un taller de otro tamaño.
:::
:::si 27
Esos son los puntos. El máximo es $5\cdot9=45$.
:::
:::si 300
Dividiste entre las personas. Falta el 5.
:::
:::pista
$27/45$.
:::
:::solución
$$\frac{27}{5\cdot9}=60\,\%$$
:::
### El alcalde en la mesa
En un taller con vecinos participa el alcalde y, en la ronda, comenta cada idea: "eso ya lo estamos haciendo". ¿Qué se hace?
:::opciones
- Detener los comentarios y recordar que en la ronda solo se anota :: Correcto. Sin esa regla, los turnos siguientes se acomodan a lo que dijo.
- Dejarlo, porque aporta información :: Puede aportarla en la aclaración, cuando ya están todas las ideas en la pared.
- Pedir que se vote a mano alzada para ganar tiempo :: Con él mirando, el voto en público repite su opinión.
:::
:::pista
¿Para qué se escribe en silencio?
:::
:::solución
La primera. Mejor aún, se acuerda antes que las autoridades vayan a otro grupo.
:::

## Cuándo no vale
- **Cuánta gente piensa algo.** Ocho invitadas no representan al distrito. Da ideas y prioridades del grupo.
- **Entender por qué.** La aclaración es corta. Para el porqué, [[grupos-focales|grupos focales]] o entrevistas.
- **Personas que no escriben.** Se dibuja, o alguien anota lo que cada una le dice en privado.
- **Varias preguntas.** Cada sesión responde una. Dos preguntas piden dos sesiones.

## En R
```r
votos <- list(agua = c(5, 5, 4, 3), citas = c(3, 3, 3, 2, 2, 2, 1, 1))
sapply(votos, function(v) c(suma = sum(v), votaron = length(v), apoyo = 100 * sum(v) / (5 * 8)))
# suma 17 y 17, votaron 4 y 8, apoyo 42.5 y 42.5
```

## Para el informe
:::anota
"En {1:un taller con ocho promotoras} se propusieron 21 problemas. {2:Falta de agua obtuvo 17 de 40 puntos, de cuatro personas}. {3:Las prioridades son de este grupo}."
1 arriba | quiénes y cuántas
2 abajo | puntos, máximo y votantes
3 abajo | no se extiende a la población
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4909789" target="_blank" rel="noreferrer">McMillan y otros, 2016, grupo nominal y Delphi</a>, abierto, en inglés. Las cuatro etapas, el tamaño y cuándo conviene cada uno.
- <a href="https://www.mass.gov/doc/th-ngt-summary-copy/download" target="_blank" rel="noreferrer">Massachusetts, resumen de una página</a>, abierto, en inglés. Una variante con cinco puntos adhesivos por persona.
