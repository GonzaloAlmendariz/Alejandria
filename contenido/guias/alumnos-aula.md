---
orden: 2
titulo: Alumnos por aula
preguntas: ["¿Cuántos alumnos entrevisto por aula?", "¿Conviene encuestar al salón completo?", "¿Más aulas o más alumnos por aula?"]
---
El número depende de dos datos: cuánto se parecen los alumnos de un mismo salón y cuánto cuesta entrar a uno más.

## Correlación intraclase
Mide cuánto se parecen los alumnos de un aula. Busca una encuesta anterior con la misma pregunta y calcula su [[icc|correlación intraclase]]. Las notas y las opiniones sobre un docente se parecen mucho dentro del aula. La edad y el sexo se parecen menos.

## Comparación de dos repartos
Con una correlación de 0.15, posible en una encuesta de opinión, 600 alumnos en 60 aulas valen como 255 elegidos al azar. Los mismos 600 en 30 aulas valen como 156. El total es igual y la precisión es menor. En logro escolar la correlación es más alta: en primaria, en el Perú, va de [[icc|0.35 a 0.45]]. Con 0.40, los 600 alumnos en 60 aulas valen como 130.
:::calculadora deff n=600 b=10 r=0.15
:::

## Costo por aula y por encuesta
Si entrar a un aula cuesta 60 soles y cada encuesta 5, el número óptimo está cerca de 8 alumnos por aula. Entre 6 y 12 la precisión cambia poco. La explicación está en [[cuantos-manzana|encuestas por manzana]].
:::calculadora optimo-manzana a=60 b=5 r=0.15 m=10
:::

## Aula completa
A veces entrevistar a todos cuesta casi lo mismo que a ocho, porque el docente cede la hora de todos modos. En ese caso conviene el aula completa. Al calcular el margen, esas encuestas no cuentan como independientes.

## Código del aula
Guárdalo en la base. Sin él no se puede calcular el error después. Con él basta el [[ultimo|conglomerado último]]. Si un alumno puede salir en dos cursos, lee [[varias-aulas|alumnos en varias aulas]] antes de armar los pesos.
