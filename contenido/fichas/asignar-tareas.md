---
en: assignment problem
simbolos: []
alias: [asignación de tareas, assignment problem, método húngaro, quién hace qué, emparejar personas y tareas, asignación óptima]
preguntas: ["¿Quién debe hacer cada tarea?", "¿Le doy cada tarea a la persona más rápida?"]
respuesta: "Se busca el emparejamiento con menor tiempo total. Dar cada tarea a quien la hace más rápido puede dejar una mala combinación al final."
confunde:
  - [reparto-bodegas, "Allí se reparten cantidades. Aquí cada persona toma una sola tarea completa."]
  - [carga-trabajo, "Allí se calcula cuánta gente hace falta. Aquí ya está la gente y se decide quién hace qué."]
---
## La idea
Hay tantas tareas como personas, y cada una demora distinto según quién la haga. Se quiere el menor tiempo total.

**Lo natural es empezar por la mejor pareja y seguir.** El problema es que la última persona se queda con lo que sobra, y eso puede salir caro.

La cuenta que importa es lo que se pierde en conjunto:
:::anota
$$\n{1}{2^{\circ}\text{ mejor tiempo}}-\n{2}{\text{mejor tiempo}}$$
1 arriba | lo que haría si no le toca
2 abajo | lo que haría si le toca
:::
Conviene darle una tarea a quien más perdería al no tenerla, que no siempre es quien la hace más rápido.

Con pocas personas se prueban todas las combinaciones. Son 6 con tres personas y 3.6 millones con diez, así que después se usa un programa.

## Un ejemplo resuelto
Tres analistas inventados y tres informes. Horas que tomaría cada uno:

| | Salud | Empleo | Agua |
|:--|--:|--:|--:|
| Ana | 4 | 6 | 9 |
| Beto | 3 | 8 | 7 |
| Carla | 5 | 9 | 10 |

**Empezando por lo más rápido:** Beto toma Salud (3), Ana toma Empleo (6) y Carla se queda con Agua (10). Suman 19.

**Probando todas:** Carla toma Salud, Ana, Empleo y Beto, Agua.
:::anota
$$\n{1}{5}+\n{2}{6}+\n{3}{7}=18$$
1 abajo | Carla en Salud
2 arriba | Ana en Empleo
3 abajo | Beto en Agua
:::
Beto es el más rápido en Salud y aun así conviene que haga otra cosa. **Carla no es la más rápida en nada, y su mejor lugar es donde menos se aleja del resto.**

## Problemas
### Dos personas
Eva haría la primera tarea en 1 hora y la segunda en 2. Luis, en 2 y en 10. ¿Cuál es el menor total posible, en horas?
:::respuesta 4 0.001 horas
Correcto. Eva toma la segunda y Luis, la primera.
:::
:::si 11
Eva tomó la tarea que hace más rápido y Luis se quedó con la de 10.
:::
:::pista
Solo hay dos combinaciones.
:::
:::solución
$1+10=11$ o $2+2=4$.
:::
### Cantidad de combinaciones
¿De cuántas maneras se pueden repartir 5 tareas entre 5 personas, una a cada una?
:::respuesta 120 0.01
Correcto.
:::
:::si 25
Son las casillas de la tabla, no los repartos completos.
:::
:::pista
La primera persona tiene 5 opciones, la siguiente 4.
:::
:::solución
$5\cdot4\cdot3\cdot2\cdot1=120$.
:::
### Reparto con una persona cargada
El reparto de menor total deja a una persona con 14 horas y a las otras con 3. El equipo entrega cuando terminan todos. ¿Qué conviene minimizar?
:::opciones
- El tiempo de la persona que termina última :: Correcto. De eso depende la fecha de entrega.
- El total de horas, siempre :: El total mide el esfuerzo, no cuándo se termina.
- El promedio de horas :: Es el total dividido entre las personas. Da el mismo reparto.
:::
:::pista
¿Cuándo se entrega?
:::
:::solución
Antes de optimizar hay que decir qué se quiere: menos horas, terminar antes o una carga pareja.
:::

## Cuándo no vale
- **Los tiempos son una impresión.** Una hora de diferencia no significa nada si la estimación falla por dos.
- **Alguien puede tomar varias tareas.** Se agrega un límite de horas por persona y se resuelve como [[reparto-lineal]] con cantidades enteras.
- **Se quiere que alguien aprenda.** El reparto más rápido de hoy deja siempre lo mismo a los mismos.

## En R
```r
library(lpSolve)
horas <- rbind(Ana = c(4, 6, 9), Beto = c(3, 8, 7), Carla = c(5, 9, 10))
r <- lp.assign(horas)
r$objval                                       # 18
apply(r$solution > 0.5, 1, which)              # Ana 2, Beto 3 y Carla 1
```

## Para el informe
"El reparto con menos horas asigna Salud a Carla, Empleo a Ana y Agua a Beto, con un total de 18 horas. Las horas son estimaciones de cada analista."

## Dónde leerlo
La <a href="https://developers.google.com/optimization/assignment?hl=en" target="_blank" rel="noreferrer">guía de OR-Tools</a> plantea el problema y trae código para casos con equipos o tareas de distinto tamaño. En inglés.
