---
en: travelling salesman problem, routing
simbolos: []
alias: [ruta de visitas, problema del viajante, travelling salesman, TSP, recorrido más corto, ruta de campo, vecino más cercano, logística de campo]
preguntas: ["¿En qué orden visito los pueblos?", "¿Conviene ir siempre al más cercano?"]
respuesta: "Es el orden de visitas que recorre menos. Ir siempre al más cercano es fácil, pero deja lugares sueltos que obligan a volver."
confunde:
  - [ruta-critica, "Es la cadena de tareas que fija la fecha de un proyecto. No es un recorrido."]
  - [cubrir-zonas, "Allí se elige dónde poner un local. Aquí se decide en qué orden visitar lugares ya elegidos."]
---
## La idea
Un equipo sale de la oficina, visita varios pueblos y vuelve. ¿En qué orden? Parece una pregunta chica, pero los órdenes posibles crecen muy rápido:
:::anota
$$\frac{\n{1}{k!}}{\n{2}{2}}$$
1 arriba | órdenes de $k$ pueblos
2 abajo | ida y vuelta miden lo mismo
:::
Con 5 pueblos son 60. Con 10, casi dos millones. Con 20 ya no se pueden probar todos.

**Se usan dos pasos:**

1. **Armar una ruta rápida,** yendo siempre al más cercano que falta. Suele quedar alrededor de 25 % por encima de la mejor.
1. **Mejorarla.** Se quitan dos tramos y se unen de la otra forma. Si la ruta mide menos, se queda así. En un mapa, eso deshace los cruces. La diferencia baja a cerca de 5 %.

## Un ejemplo resuelto
Cuatro pueblos inventados sobre una carretera que pasa por la oficina. Los kilómetros al norte son positivos y al sur, negativos: 2, $-3$, 7 y $-12$.

| Regla | Orden | Kilómetros |
|:--|:--|--:|
| Siempre al más cercano | 2, $-3$, 7, $-12$ y volver | 48 |
| **Un lado y después el otro** | 2, 7, $-3$, $-12$ y volver | **38** |

Con la primera regla se cruza la oficina tres veces antes de volver:
:::anota
$$\n{1}{2+5+10}+\n{2}{19}+\n{3}{12}=48$$
1 abajo | tres tramos cortos
2 arriba | el largo que quedó al final
3 abajo | la vuelta
:::
**El tramo largo al final es la señal.** Cuando los últimos viajes son mucho más largos que los primeros, casi siempre hay una ruta mejor.

## Problemas
### Cantidad de rutas
Un supervisor sale de su oficina, visita 6 colegios y vuelve. Si ir y volver por el mismo camino mide igual, ¿cuántas rutas distintas hay?
:::respuesta 360 0.01
Correcto.
:::
:::si 720
Contaste dos veces cada ruta: de ida y al revés.
:::
:::si 36
Los órdenes no son $6^2$. El primero tiene 6 opciones, el siguiente 5.
:::
:::pista
$6!/2$.
:::
:::solución
$720/2=360$.
:::
### Tramos que se cruzan
Una ruta mide 52 km. Dos de sus tramos se cruzan y miden 8 y 9 km. Al unirlos de la otra forma miden 5 y 6. ¿Cuánto mide la ruta nueva, en km?
:::respuesta 46 0.01 km
Correcto.
:::
:::si 41
Restaste los tramos nuevos. Se quitan los viejos y se suman los nuevos.
:::
:::si 35
Quitaste los tramos viejos, pero falta sumar los nuevos.
:::
:::pista
Salen 17 km y entran 11.
:::
:::solución
$52-17+11=46$.
:::
### Ruta corta con casas cerradas
La ruta más corta llega a un barrio a las 11 de la mañana. Allí casi todos trabajan fuera hasta las 6. ¿Qué conviene?
:::opciones
- Poner el barrio al final del día, aunque se recorra más :: Correcto. Una visita sin nadie obliga a volver, y eso cuesta más que unos kilómetros.
- Mantener la ruta más corta :: Se ahorra combustible y se pierde la entrevista.
- Cambiar ese barrio por otro :: Los que trabajan fuera quedarían sin entrevistar, y el resultado se sesga.
:::
:::pista
¿Qué se quiere ahorrar?
:::
:::solución
Se agrega un horario a cada lugar y se busca la ruta más corta entre las que lo cumplen.
:::

## Cuándo no vale
- **Hay varios vehículos.** Primero se reparte quién va a dónde, y eso también se decide.
- **El tiempo no es la distancia.** Importan el tráfico, el estado del camino y la hora.
- **En una muestra, el orden no elige a quién se visita.** Saltarse a los lejanos para acortar la ruta cambia el resultado: [[reemplazos]].

## En R
```r
km <- c(2, -3, 7, -12)
mide <- function(o) sum(abs(diff(c(0, km[o], 0))))
mide(1:4)                                      # 48, siempre al más cercano
ordenes <- expand.grid(rep(list(1:4), 4)); ordenes <- ordenes[apply(ordenes, 1, function(o) !anyDuplicated(o)), ]
min(apply(ordenes, 1, mide))                   # 38, la mejor de las 24
```

## Para el informe
"El recorrido propuesto mide 38 km por día, frente a 48 si cada equipo va al pueblo más cercano que le falta. Los horarios se ajustaron a las horas en que hay gente en casa."

## Dónde leerlo
La <a href="https://optimization.cbe.cornell.edu/index.php/Traveling_salesman_problem" target="_blank" rel="noreferrer">enciclopedia de optimización de Cornell</a> compara los métodos rápidos y dice cuánto se aleja cada uno. En inglés.
