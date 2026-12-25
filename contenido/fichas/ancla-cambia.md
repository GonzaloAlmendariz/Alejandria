---
en: item parameter drift
simbolos: []
alias: [deriva de un ítem, item parameter drift, preguntas filtradas, pregunta de anclaje que cambia, delta plot, revisar el ancla]
preguntas: ["Una pregunta repetida subió 20 puntos. ¿La uso para comparar?", "¿Y si los profesores enseñaron las preguntas del año pasado?"]
respuesta: "Entre dos años, todas las preguntas repetidas deberían moverse más o menos lo mismo. La que se separa del resto dejó de ser comparable y se saca del ancla."
confunde:
  - [preguntas-ancla, "Allí se usan las preguntas repetidas como puente. Aquí se revisa si el puente está sano."]
  - [item-sesgado, "Allí una pregunta funciona distinto en dos grupos del mismo año. Es la misma idea, entre años."]
---
## La idea
Si los alumnos saben más, aciertan más en **todas** las preguntas repetidas, en cantidades parecidas. Si una sola salta, no fue el aprendizaje general. Pudo ser que:
- se filtró, o los docentes la practicaron en clase;
- el tema entró al programa ese año;
- cambió de lugar en el cuadernillo, y ahora sale al principio;
- cambió el mundo: una pregunta sobre pagos con el celular es más fácil cada año.

**Cómo se revisa.** Se dibuja cada pregunta con su porcentaje de aciertos del año 1 y del año 2. Las sanas forman una franja. La que cae lejos se examina, se busca la razón y casi siempre se deja como una pregunta más, fuera del ancla.

**Por qué importa tanto.** El ancla suele tener pocas preguntas. Una sola que falla mueve la comparación de todo un país.

## Un ejemplo resuelto
Seis preguntas repetidas. Son datos inventados.

| Pregunta | Año 1 | Año 2 | Cambio |
|:--|--:|--:|--:|
| 1 | 62 % | 66 % | 4 |
| 2 | 48 % | 52 % | 4 |
| 3 | 71 % | 75 % | 4 |
| 4 | 35 % | 40 % | 5 |
| 5 | 55 % | 59 % | 4 |
| 6 | 58 % | 78 % | **20** |

:::anota
$$\text{con las seis: }\n{1}{6.8}\qquad\text{sin la sexta: }\n{2}{4.2}$$
1 arriba | puntos de mejora
2 abajo | un tercio menos
:::

La mediana de los seis cambios es 4. Ya avisaba que el promedio estaba movido por una sola.

Al revisar, la sexta había salido en un cuaderno de repaso que se repartió en los colegios. Se saca del ancla. En el informe se dice cuál fue y cuánto cambiaba el resultado.

## Problemas
### Mejora sin la pregunta rara
Cinco preguntas repetidas cambiaron 3, 2, 4, 3 y −12 puntos. La última se movió al final del cuadernillo. ¿Cuánto mejoraron las demás, en promedio?
:::respuesta 3 0 puntos
Correcto.
:::
:::si 0
Ese es el promedio de las cinco. La pregunta que cambió de lugar esconde toda la mejora.
:::
:::pista
Quedan cuatro.
:::
:::solución
$(3+2+4+3)/4=3$. Al final del cuadernillo muchos ya no llegan o están cansados.
:::
### Peso de una pregunta filtrada
De 20 preguntas repetidas, 19 subieron 2 puntos y una subió 25. ¿En cuántos puntos exagera la mejora el promedio de las 20?
:::respuesta 1.15 0.01 puntos
Correcto. Sale 3.15 en vez de 2.
:::
:::si 1.25
Eso es 25 entre 20. Esa pregunta también tenía sus 2 puntos de mejora real.
:::
:::pista
Lo que sobra es $25-2$.
:::
:::solución
$(25-2)/20=1.15$. Más de la mitad de la mejora real, por una pregunta de veinte.
:::
### Decisión sobre una pregunta
Una pregunta del ancla subió 11 puntos y las demás, entre 2 y 5. No se encuentra ninguna razón. ¿Qué se hace?
:::opciones
- Dar el resultado con ella y sin ella, y explicar cuál se usa como principal :: Correcto. Quien lee puede ver cuánto depende la conclusión de una sola pregunta.
- Dejarla sin decir nada, porque no hay razón para sacarla :: El lector no sabría que la comparación depende de ella.
- Sacar también las que subieron menos, para compensar :: Se estaría armando el resultado.
:::
:::pista
¿Qué necesita saber quien lee?
:::
:::solución
La regla para sacar preguntas se escribe antes de ver los resultados. Lo que quede en duda se muestra de las dos maneras.
:::

## Cuándo no vale
- **Si las preguntas se mueven en grupos,** por ejemplo todas las de fracciones, puede ser aprendizaje real de un tema. Sacarlas borra un hallazgo.
- **Los porcentajes no se mueven igual en toda la escala.** Pasar de 90 a 94 % es más que de 50 a 54 %. Para comparar mejor se usan momios o la dificultad de Rasch.
- **Con pocos alumnos,** los cambios saltan por azar. Se mira cada uno contra su error estándar.

## En R
```r
a1 <- c(62, 48, 71, 35, 55, 58); a2 <- c(66, 52, 75, 40, 59, 78)
d <- a2 - a1; mean(d); mean(d[-6])           # 6.8 y 4.2
(d - median(d)) / (mad(d) + 1)               # la sexta queda en 16
```

## Para el informe
"De las 15 preguntas repetidas, una se dejó fuera de la comparación porque apareció en un cuaderno de repaso. Con ella, la mejora habría sido de 6.8 puntos en lugar de 4.2."

## Dónde leerlo
Un <a href="https://link.springer.com/article/10.1007/s11092-021-09353-z" target="_blank" rel="noreferrer">estudio que unió pruebas internacionales de 1964 a 2015</a> cuenta cómo revisó sus preguntas repetidas y dejó fuera tres. En inglés.
