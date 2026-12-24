---
orden: 5
titulo: Ficha técnica
preguntas: ["¿Qué va en una ficha técnica?", "¿Cómo redacto el margen de error?", "¿Cómo describo mi muestra en el informe?"]
---
Una ficha técnica está completa cuando otra persona puede volver a calcular el margen de error con ella.

## Población y marco
La población lleva edad, lugar y fecha. El marco es la lista de donde salieron los casos. "Adultos de Lima" es una [[poblacion|población]] y "adultos con celular en Lima" es lo que cubre un marco de celulares.
:::campos encargo poblacion marco
:::

## Selección
Nombra cada etapa y qué se eligió al azar en ella. Con [[cuotas|cuotas]] o participación voluntaria no se conoce la probabilidad de selección, y el margen de error no tiene el mismo significado.
:::campos seleccion etapas
:::

## Trabajo de campo
La tasa de respuesta va aunque sea baja: cuántas personas se eligieron y cuántas respondieron.
:::campos modo fechas n t
:::

## Margen de error con el diseño
Con 1000 casos, el margen de una muestra aleatoria simple es de ±3.1 puntos. Con un [[deff|efecto de diseño]] de 1.8 es de ±4.2. El informe lleva el segundo e indica para qué porcentaje vale.
:::campos b r
:::

## Pregunta y ponderación
Un cambio en el texto de la pregunta puede cambiar el resultado. En la ponderación se nombran las variables usadas, por ejemplo la probabilidad de selección, el sexo y la edad: [[calibracion|calibración]].
:::campos pregunta pesos
:::
