---
orden: 2
titulo: Decidir cuántos alumnos por aula
preguntas: ["¿Cuántos alumnos entrevisto por aula?", "¿Conviene encuestar al salón completo?", "¿Más aulas o más alumnos por aula?"]
---
La respuesta depende de dos cosas: cuánto se parecen los alumnos de un mismo salón y cuánto cuesta entrar a uno más.

## Averigua cuánto se parecen
Busca una encuesta anterior con la misma pregunta y calcula su [[icc|correlación intraclase]]. Las notas y las opiniones sobre un docente se parecen mucho dentro del aula. La edad o el sexo, menos.

## Compara dos repartos
Con un parecido de 0.15, 600 alumnos en 60 aulas valen como 255 elegidos al azar. Los mismos 600 en 30 aulas valen como 156. El total es igual, la precisión no.
:::calculadora deff n=600 b=10 r=0.15
:::

## Ponle precio
Si entrar a un aula cuesta 60 soles y cada encuesta 5, lo mejor está cerca de 8 alumnos por aula. La curva es casi plana alrededor: entre 6 y 12 pierdes poco. Está explicado en [[cuantos-manzana|cuántos por manzana]].
:::calculadora optimo-manzana a=60 b=5 r=0.15 m=10
:::

## Revisa si vale la pena el salón completo
A veces entrevistar a todos cuesta casi lo mismo que a ocho, porque el docente cede la hora igual. Entonces hazlo, pero no cuentes esas encuestas como si fueran independientes al calcular el margen.

## Guarda el código del aula
Sin él no se puede calcular el error después. Con él, basta el [[ultimo|conglomerado último]]. Si un alumno puede salir en dos cursos, lee [[varias-aulas|un alumno en varias aulas]] antes de armar los pesos.
