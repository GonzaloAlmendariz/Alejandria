---
en: time on task, geometric mean
simbolos: []
alias: [tiempo en una tarea, cuánto demora un trámite, media geométrica de tiempos, tiempo de llenado, demora de un formulario, time on task, task time]
preguntas: ["¿Cómo se resume cuánto tarda la gente?", "¿Qué hago con quien tardó muchísimo?"]
respuesta: "Es lo que demora una persona en terminar una tarea. Unas pocas tardan muchísimo y jalan el promedio. Con pocos datos se usa la media geométrica, que resiste mejor."
formula: |
  $$G=\sqrt[\n{1}{n}]{\n{2}{t_1\cdot t_2\cdots t_n}}$$
  1 arriba | tantas como personas
  2 abajo | todos los tiempos, multiplicados
  lee | la raíz del producto de los tiempos, tantas veces como personas hay.
figura: tiempo-tarea
confunde:
  - [volver-logaritmo, "**\"El promedio fue 68 segundos: una persona típica tarda eso.\"** Es falso si una sola tardó 200. La otra ficha vuelve del logaritmo a los soles en una regresión. Aquí se resume un grupo chico de tiempos."]
---
## La idea
Nadie termina un trámite en cero segundos, y siempre hay quien se traba y tarda cinco veces más. **Los tiempos se amontonan a la izquierda y tienen una cola larga a la derecha.** El promedio simple se va con esa cola.

**Tres maneras de resumir:**
- **Mediana.** La mitad tarda menos. Es la más fácil de explicar y pide un grupo grande para ser firme.
- **Media geométrica.** Se promedian los logaritmos y se regresa. En simulaciones con 61 tareas se equivocó 13 % menos que la mediana de la muestra.
- **Promedio simple.** Sirve para el total: cuántas horas de atención se van en mil trámites.

**Los que no terminaron.** Lo usual es dejar fuera sus tiempos, y ahí hay una trampa: quedan solo los hábiles. Un estudio propone una corrección cuando termina más del 60 %: dividir la media geométrica entre la parte que terminó.

**El margen es grande.** En 707 tareas medidas con pruebas así, con 10 personas el margen rondaba 36 %. **Para bajarlo a la mitad hacen falta cuatro veces más personas.**

## Un ejemplo resuelto
Son datos inventados. Cinco personas llenan un formulario en 20, 30, 40, 50 y 200 segundos:
:::anota
$$\sqrt[5]{20\cdot30\cdot40\cdot50\cdot\n{1}{200}}=\n{2}{47.4}$$
1 abajo | una persona se trabó
2 arriba | segundos
:::
**La mediana es 40 y el promedio simple, 68.** Cuatro de las cinco tardaron menos que el promedio. La media geométrica queda cerca de lo que le pasa a la mayoría.

## Problemas
### Media geométrica de dos tiempos
Una persona tarda 10 segundos y otra, 90. ¿Cuál es la media geométrica?
:::respuesta 30
Correcto. De 10 a 30 es el triple, y de 30 a 90 también.
:::
:::si 50
Ese es el promedio simple.
:::
:::si 450
Dividiste el producto entre 2. Se saca la raíz cuadrada.
:::
:::pista
$\sqrt{10\cdot90}$.
:::
:::solución
$$\sqrt{900}=30$$
:::
### Mitad de margen
Con 10 personas el margen de un tiempo es 36 %. ¿Con cuántas personas bajaría a 18 %?
:::respuesta 40
Correcto.
:::
:::si 20
Con el doble de personas baja a unos 25 %. El margen depende de la raíz.
:::
:::si 100
Eso lo baja a un tercio, más o menos.
:::
:::pista
La raíz de 4 es 2.
:::
:::solución
$$10\cdot2^2=40$$
:::
### Página nueva más rápida
Con la página nueva, la media fue 45 segundos, y con la anterior, 60. Pero en la nueva terminaron 5 de 10 personas y en la anterior, 9 de 10. ¿Cuál es mejor?
:::opciones
- No se puede decir por el tiempo: en la nueva solo se midió a los más hábiles :: Correcto. Primero se mira cuántos terminan.
- La nueva, porque es 25 % más rápida :: Es más rápida para la mitad que logró terminar.
- La anterior, porque 60 es un tiempo aceptable :: Eso depende de una meta que no se ha dicho.
:::
:::pista
¿Dónde quedó el tiempo de los que no terminaron?
:::
:::solución
La primera. El tiempo se informa siempre al lado de la parte que terminó.
:::

## Cuándo no vale
- **La persona habla mientras prueba.** Si se le pide pensar en voz alta, tarda más. Se mide en otra ronda.
- **Tiempos de un registro de internet.** Quien dejó la página abierta para almorzar no estuvo una hora llenando. Se fija un máximo.
- **Más rápido no es mejor siempre.** En la lectura de un contrato, un tiempo muy corto es mala señal.
- **Hay ceros.** La media geométrica con un cero da cero.

## En R
```r
t <- c(20, 30, 40, 50, 200)
round(c(geometrica = exp(mean(log(t))), mediana = median(t), promedio = mean(t)), 1)      # 47.4 40.0 68.0
sqrt(10 * 90)                                                                             # 30
```

## Para el informe
:::anota
"{1:Quienes terminaron tardaron 47 segundos (media geométrica)}, {2:entre 20 y 200}. {3:Terminaron 5 de 7}."
1 arriba | cuál media
2 abajo | la cola también cuenta
3 abajo | siempre junto al tiempo
:::

## Dónde leerlo
- <a href="https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUS_Rummel_Feb2017.pdf" target="_blank" rel="noreferrer">Rummel, tiempos cuando algunos no terminan</a>, abierto. La forma de los tiempos y qué hacer con los que fallan.
- <a href="https://sciweavers.org/node/59766" target="_blank" rel="noreferrer">Sauro y Lewis, qué promedio informar</a>, resumen abierto. Las simulaciones con 61 tareas.
- <a href="https://measuringu.com/?p=359" target="_blank" rel="noreferrer">Sauro, margen de error en pruebas de usabilidad</a>, abierto. Las 707 tareas.
