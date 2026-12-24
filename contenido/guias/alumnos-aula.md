---
orden: 2
titulo: Alumnos por aula
preguntas: ["¿Cuántos alumnos entrevisto por aula?", "¿Conviene encuestar al salón completo?", "¿Más aulas o más alumnos por aula?"]
---
El número depende de dos datos: cuánto se parecen los alumnos de un mismo salón y cuánto cuesta entrar a uno más.

## Correlación intraclase
Mide cuánto se parecen los alumnos de un aula. Busca una encuesta anterior con la misma pregunta y calcula su [[icc|correlación intraclase]]. Las notas y las opiniones sobre un docente se parecen mucho dentro del aula. La edad y el sexo se parecen menos. El 0.15 del ejemplo es posible en una encuesta de opinión. En logro escolar es más alta: en primaria, en el Perú, va de [[icc|0.35 a 0.45]].
:::campos r
:::

## Alumnos y aulas
Con una correlación de 0.15, 600 alumnos en 60 aulas valen como 255 elegidos al azar. Los mismos 600 en 30 aulas valen como 156. El total es igual y la precisión es menor. Con 0.40, los 600 alumnos en 60 aulas valen como 130.
:::campos n b
:::

## Costo por aula y por entrevista
Si entrar a un aula cuesta 60 soles y cada entrevista 5, el número óptimo está cerca de 8 alumnos por aula. Entre 6 y 12 la precisión cambia poco. La explicación está en [[cuantos-manzana|entrevistas por manzana]].
:::campos a q
:::

## Aula completa
A veces entrevistar a todos cuesta casi lo mismo que a ocho, porque el docente cede la hora de todos modos. En ese caso conviene el aula completa. Al calcular el margen, esas entrevistas no cuentan como independientes.

## Código del aula
Guárdalo en la base. Sin él no se puede calcular el error después. Con él basta el [[ultimo|conglomerado último]]. Si un alumno puede salir en dos cursos, lee [[varias-aulas|alumnos en varias aulas]] antes de armar los pesos.
