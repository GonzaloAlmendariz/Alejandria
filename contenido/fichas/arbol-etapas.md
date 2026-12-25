---
en: decision tree, rollback
simbolos: []
alias: [árbol de decisiones, decisión por etapas, inducción hacia atrás, costo hundido, decision tree, rollback, backward induction]
preguntas: ["¿Salgo a campo ahora o espero?", "¿Cómo decido si después voy a poder cambiar de plan?"]
respuesta: "Se dibuja en orden lo que decides y lo que depende del azar. Se resuelve desde el final, porque lo que harías después cambia lo que conviene hoy."
figura: arbol-etapas
confunde:
  - [arboles, "Ese árbol separa a personas o casos en grupos para predecir algo. Este ordena decisiones y sucesos en el tiempo."]
  - [valor-esperado, "El valor esperado resuelve un solo paso. El árbol encadena varios y permite cambiar de plan en el camino."]
---
## La idea
Hay dos clases de puntos:
- **Decisión,** un cuadrado: eliges tú. Vale lo que vale la mejor rama.
- **Azar,** un círculo: no eliges. Vale el promedio de sus ramas, según su probabilidad.

Se dibuja de izquierda a derecha, como va a ocurrir. **Se calcula de derecha a izquierda.** Antes de saber si conviene empezar, hay que saber qué harías en cada situación a la que puedes llegar.

**Lo ya gastado no entra.** Si se pagaron 5 mil por un mapa, están pagados en todas las ramas. Solo cuenta lo que todavía puede cambiar.

## Un ejemplo resuelto
Una encuesta rural puede salir ahora, con 40 % de probabilidad de lluvias, o postergarse un mes, que cuesta 10 mil soles. Si llueve, se puede esperar en la zona, por 30 mil, o alquilar camionetas, por 18 mil.

**Primero, el final.** Si llueve, se alquilan camionetas: 18 es menos que 30.

**Después, el azar:**
:::anota
$$\n{1}{0.40}\times\n{2}{18}+0.60\times0=\n{3}{7.2}$$
1 abajo | llueve
2 arriba | la mejor respuesta a la lluvia
3 abajo | miles de soles, en promedio
:::

**Al final, el comienzo.** Salir ahora cuesta en promedio 7.2 mil y postergar, 10 mil. **Se sale ahora.**

Quien no pensó en las camionetas calcula $0.40\times30=12$ y posterga. La decisión de hoy cambió por una que se tomaría después.

## Problemas
### Costo de salir ahora
Hay 30 % de probabilidad de una huelga. Si ocurre, se puede parar, con un costo de 50 mil soles, o cambiar de ruta, con 35 mil. ¿Cuál es el costo esperado de salir, en miles?
:::respuesta 10.5
Correcto.
:::
:::si 15
Usaste la opción más cara. Si hay huelga elegirías cambiar de ruta.
:::
:::si 12.75
Promediaste las dos respuestas a la huelga. Esa parte no es azar: la eliges tú.
:::
:::pista
Resuelve primero qué harías si hay huelga.
:::
:::solución
$0.30\times35=10.5$ mil soles.
:::
### Probabilidad que cambia la decisión
Postergar cuesta 10 mil soles. Salir y que llueva cuesta 18 mil. ¿Desde qué probabilidad de lluvia conviene postergar?
:::respuesta 55.6 % 0.1
Correcto.
:::
:::pista
Busca la $p$ que hace $18p=10$.
:::
:::solución
$10/18=55.6\,\%$. Con 40 % se sale, y se saldría también con 50 %.
:::
### Lo que ya se gastó
Se gastaron 60 mil soles en un sistema que no funciona. Terminarlo cuesta 40 mil más. Uno ya hecho cuesta 25 mil y sirve igual. ¿Qué conviene?
:::opciones
- Comprar el que ya está hecho :: Correcto. De aquí en adelante, una opción cuesta 25 y la otra, 40.
- Terminar el propio, para no perder los 60 mil :: Esos 60 mil están gastados en las dos ramas.
- Comparar 100 mil contra 25 mil :: Se llega a la misma decisión por una cuenta equivocada. Con otros números engañaría.
:::
:::pista
¿Qué cantidades cambian según lo que elijas hoy?
:::
:::solución
La primera. En el informe sí se dice cuánto se gastó en total, porque eso responde otra pregunta.
:::

## Cuándo no vale
- **Crece muy rápido.** Con cuatro decisiones y tres resultados cada una ya no se lee. Se dibujan solo las ramas que pueden cambiar la decisión.
- **Usa promedios.** Si una rama tiene una pérdida que no se puede pagar, se mira aparte: [[valor-esperado]].
- **Supone que mañana podrás elegir.** Si no va a haber camionetas para alquilar, esa rama no existe.

## En R
```r
lluvia <- min(30, 18)                              # si llueve, lo más barato
c(ahora = .4 * lluvia, postergar = 10, sin_pensar = .4 * 30)             # 7.2, 10 y 12
```

## Para el informe
"Conviene salir en marzo. Si llueve, se alquilan camionetas. El costo esperado es 7.2 mil soles, contra 10 mil por postergar. La recomendación cambia si la probabilidad de lluvia pasa de 56 %."

## Dónde leerlo
<a href="https://home.zcu.cz/~preuss/UPPK/DS-install/HTMLfiles/DECANAL.HTM" target="_blank" rel="noreferrer">Una guía breve de análisis de decisiones</a>, en inglés: cómo se dibuja el árbol y cómo se resuelve desde el final.
