---
en: task completion rate
simbolos: []
alias: [tasa de éxito, terminar una tarea, tareas completadas, éxito en una prueba de usabilidad, muestras chicas, todos lo lograron, completion rate, Laplace estimate]
preguntas: ["Cinco de cinco lo lograron, ¿es 100 %?", "¿Qué porcentaje logra hacer el trámite?"]
respuesta: "Es la parte de las personas que termina lo que se le pidió. Con pocas, 100 % no se cree: se corrige un poco y se da un intervalo."
formula: |
  $$\hat p=\frac{\n{1}{n+1}}{\n{2}{n+2}}\quad\text{si lo logran todas}$$
  1 arriba | las que lo lograron, y una más
  2 abajo | las que se probaron, y dos más
  lee | se agrega una que lo logra y una que no, para no creer que falla 0 de cada 100.
figura: exito-tarea
confunde:
  - [wilson, "**\"Lo lograron cinco de cinco: nadie fallará.\"** Es falso: con esos datos, hasta 4 de cada 10 podrían fallar. En la otra ficha está de dónde sale el intervalo. Aquí, cómo se usa con cinco o diez personas."]
---
## La idea
Se le pide a cada persona algo concreto: "saque una cita para el martes". **O lo logra o no.** Eso se cuenta.

**Antes de empezar se escribe qué es lograrlo.** "Llega a la pantalla que confirma la cita, sin ayuda". Si se decide al mirar, cada quien cuenta distinto.

**Con pocas personas hay tres reglas:**
1. **Si todas lo logran,** no se escribe 100 %. Se usa $(n+1)/(n+2)$, que se llama estimación de Laplace.
1. **Siempre va el intervalo.** Se agregan dos que sí y dos que no, y se hace la cuenta usual. Es el atajo de la ficha [[wilson|intervalo de Wilson]].
1. **Se compara con una meta.** "¿Se puede asegurar que más de la mitad lo logra?" se contesta con pocos datos. "¿Es 80 u 85?", no.

**El tamaño del margen.** Con 10 personas y la mitad de éxitos, el margen es de unos 26 puntos. Con 20, unos 20.

## Un ejemplo resuelto
Son datos inventados. A 10 personas se les pide sacar una cita y 8 lo logran. Se agregan dos y dos:
:::anota
$$\frac{\n{1}{8+2}}{\n{2}{10+4}}=71.4\,\%\qquad 1.96\sqrt{\frac{0.714\cdot0.286}{14}}=23.7$$
1 arriba | dos éxitos más
2 abajo | cuatro personas más
:::
El intervalo va de 48 a 95 %. **Se informa: lo logró el 80 %, y en la población puede ser desde 48 hasta 95 %.** Si la meta era 90 %, no se puede decir que se cumple ni que no.

**Con cinco de cinco,** la estimación es $6/7=85.7\,\%$, y el intervalo empieza en 60 %.

## Problemas
### Todas lo lograron
Ocho de ocho personas terminan el trámite. ¿Qué porcentaje se estima?
:::respuesta 90
Correcto.
:::
:::si 100
Con ocho personas no se puede creer que nadie fallará.
:::
:::si 88.9
Agregaste solo una persona al total. Son dos: una que lo logra y una que no.
:::
:::pista
$(8+1)/(8+2)$.
:::
:::solución
$$9/10=90\,\%$$
:::
### Límite de abajo
Lo logran 6 de 10. Agrega dos éxitos y dos fallas y calcula el intervalo de 95 %. ¿Cuál es el límite de abajo, en porcentaje?
:::respuesta 31.2 0.3
Correcto.
:::
:::si 29.6
Ese sale con 6 de 10, sin agregar nada.
:::
:::si 57.1
Ese es el centro. Falta restar el margen.
:::
:::pista
El centro es $8/14=0.571$ y el margen, 25.9 puntos.
:::
:::solución
$$57.1-1.96\cdot13.2=31.2$$
:::
### Dos versiones
Con la página anterior lo lograron 7 de 10 personas. Con la nueva, 9 de otras 10. ¿Qué se informa?
:::opciones
- Que la nueva salió mejor en la prueba, y que con 20 personas puede ser azar :: Correcto. Los dos intervalos se cruzan en casi todo.
- Que la nueva sube el éxito 20 puntos :: Esa diferencia sale muchas veces entre dos páginas iguales.
- Que son iguales, porque no hay diferencia probada :: Que no se pueda probar no la hace cero.
:::
:::pista
Dos personas hacen toda la diferencia.
:::
:::solución
La primera. Lo útil es por qué fallaron las tres y la una.
:::

## Cuándo no vale
- **Tareas con logro a medias.** Sacó la cita, pero en otra posta. Se cuenta aparte: con éxito, a medias o sin éxito.
- **Personas que ya sabían.** El segundo intento sale mejor. Se prueba una vez por persona.
- **Se ayudó a algunas.** Con ayuda cuenta como no logrado.
- **Con cientos de usuarios.** El ajuste ya no cambia nada y se puede usar el porcentaje directo.

## En R
```r
ic <- function(x, n) { p <- (x + 2) / (n + 4); 100 * (p + c(-1, 0, 1) * 1.96 * sqrt(p * (1 - p) / (n + 4))) }
round(ic(8, 10), 1); round(ic(6, 10)[1], 1)      # 47.8 71.4 95.1, 31.2
round(100 * c(6 / 7, 9 / 10), 1)                 # 85.7 90.0
```

## Para el informe
:::anota
"{1:Ocho de diez personas sacaron la cita sin ayuda} {2:(intervalo de 95 %: 48 a 95 %)}. {3:Las dos que no pudieron se quedaron en la elección de la posta}."
1 arriba | el conteo, no solo el porcentaje
2 abajo | lo poco que se sabe
3 abajo | lo que se puede arreglar
:::

## Dónde leerlo
- <a href="https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUS_Lewis_May2006.pdf" target="_blank" rel="noreferrer">Lewis y Sauro, cuando 100 % no es 100 %</a>, abierto. Qué estimación usar con pocas personas.
- <a href="https://measuringu.com/?p=359" target="_blank" rel="noreferrer">Sauro, margen de error en pruebas de usabilidad</a>, abierto. El tamaño del margen con 10 y con 20.
