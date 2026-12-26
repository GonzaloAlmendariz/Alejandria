---
en: building a causal diagram with a team
simbolos: []
alias: [construir un DAG, cómo dibujar un diagrama causal, supuestos causales, taller de diagrama, flechas que faltan]
preguntas: ["¿Por dónde empiezo a dibujar el diagrama?", "¿Cómo lo discuto con el cliente?"]
respuesta: "Se empieza por la causa y el resultado. Se agregan las causas comunes, medidas o no, y se discute cada flecha que se deja fuera."
confunde:
  - [teoria-cambio, "La teoría del cambio cuenta cómo debería funcionar el programa. El diagrama agrega todo lo demás que podría explicar el resultado."]
  - [causas, "Allí se aprende a leer las piezas. Aquí, a construir un diagrama completo."]
---
## La idea
Un diagrama sirve para acordar los supuestos **antes** de mirar los datos. Se hace en una reunión de una hora, con alguien que conozca el terreno.

1. **La causa y el resultado,** cada uno con su fecha.
1. **Lo que influye en los dos,** se haya medido o no. Lo no medido se dibuja con línea cortada.
1. **Los pasos** por donde actúa la causa.
1. **Lo que decidió quién está en la muestra.**
1. **Cada par sin flecha:** ¿de verdad no influye?

El quinto es el más importante. Con $k$ variables hay
:::anota
$$\frac{\n{1}{k}\,\n{2}{(k-1)}}{2}$$
1 abajo | variables
2 arriba | las demás
:::
pares. **Cada uno sin flecha es una afirmación que alguien debe defender.**

## Un ejemplo resuelto
Un municipio quiere saber si las patrullas vecinales bajaron los robos. El equipo dibuja seis variables: patrullas, robos, robos del año anterior, iluminación, ingreso del barrio y denuncias.

Son $6\cdot5/2=15$ pares. Se dibujaron 8 flechas. Quedan 7 pares sin flecha por discutir. Tres salieron en la reunión:

| Par sin flecha | Quién lo discutió | Resultado |
|:--|:--|:--|
| Patrullas y denuncias | La policía | Se agrega: con patrulla se denuncia más |
| Iluminación y patrullas | El vecino | Se agrega: se patrulla donde hay luz |
| Ingreso y robos, directo | El equipo | Se deja fuera: actúa por iluminación y patrullas |

La primera cambió el estudio. Los robos se medían con denuncias, y **las patrullas suben las denuncias aunque bajen los robos.** Se decidió usar una encuesta de victimización.

## Problemas
### Afirmaciones de un diagrama
Un diagrama tiene 5 variables y 6 flechas. ¿Cuántos pares sin flecha hay que defender?
:::respuesta 4 0.001
Correcto.
:::
:::si 6
Son las flechas dibujadas. Las que faltan también dicen algo.
:::
:::pista
$5\cdot4/2=10$ pares.
:::
:::solución
$10-6=4$.
:::
### Pares por revisar
El equipo propone un diagrama de 8 variables. ¿Cuántos pares hay en total?
:::respuesta 28 0.001
Correcto. Si son demasiados para una reunión, conviene quitar variables que no son causa común ni paso.
:::
:::si 56
Contaste cada par dos veces.
:::
:::pista
$8\cdot7/2$.
:::
:::solución
$56/2=28$.
:::
### Variable que nadie midió
El equipo cree que el liderazgo del director influye en participar y en las notas. No hay ningún dato de eso. ¿Qué se hace?
:::opciones
- Dibujarlo con línea cortada y decir qué daño puede hacer :: Correcto. Así se sabe qué queda sin cerrar y se busca algo que lo reemplace.
- Dejarlo fuera, porque no se puede controlar :: El camino existe igual y el lector no se enteraría.
- Reemplazarlo por cualquier variable de la escuela :: Solo sirve una que esté en ese camino.
:::
:::pista
¿El diagrama describe la base de datos o la realidad?
:::
:::solución
Quizá la antigüedad del director o su asistencia estén en el mismo camino.
:::

## Cuándo no vale
- **Se dibuja después de ver los resultados.** Es fácil inventar una flecha para cada hallazgo. Se fecha y se guarda antes.
- **Se quiere solo describir o predecir.** No hace falta un diagrama.
- **Nadie conoce el tema.** Primero van unas entrevistas, como en [[entrevista-profunda]].

## En R
```r
choose(6, 2) - 8     # 7 pares sin flecha
choose(5, 2) - 6     # 4
choose(8, 2)         # 28
# dagitty.net permite dibujar en el navegador y copiar el diagrama a R
```

## Para el informe
"El diagrama del anexo se acordó el 3 de marzo, antes de recibir los datos. Lista siete relaciones que se suponen nulas y quién las discutió."

## Dónde leerlo
La página <a href="https://dagitty.net/learn/" target="_blank" rel="noreferrer">de aprendizaje de DAGitty</a> tiene ejercicios cortos en el navegador para practicar con diagramas. En inglés.
