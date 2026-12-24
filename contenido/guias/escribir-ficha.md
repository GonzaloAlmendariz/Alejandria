---
orden: 5
titulo: Ficha técnica
preguntas: ["¿Qué va en una ficha técnica?", "¿Cómo redacto el margen de error?", "¿Cómo describo mi muestra en el informe?"]
---
Una ficha técnica está completa cuando otra persona puede volver a calcular el margen de error con ella.

## Población y marco
Escribe la población con edad, lugar y fecha. Después, la lista de donde salieron los casos y a quiénes deja fuera. "Adultos de Lima" es una [[poblacion|población]] y "adultos con celular en Lima" es lo que cubre un marco de celulares.

## Selección por etapas
Nombra cada etapa y qué se sorteó en ella: manzanas, viviendas, personas. Indica también si en alguna etapa eligió el encuestador. Con [[cuotas|cuotas]] el margen de error no tiene el mismo significado.

## Tasa de respuesta
Incluye cuántas personas se eligieron, se contactaron y respondieron. El porcentaje de respuesta va aunque sea bajo.

## Margen de error con el diseño
Con 1000 casos, el margen de una muestra aleatoria simple es de ±3.1 puntos. Con un [[deff|efecto de diseño]] de 1.8 es de ±4.2. El informe lleva el segundo e indica para qué porcentaje vale.
:::calculadora deff n=1000 b=17 r=0.05
:::

## Texto de la ficha
:::copia
Población: personas de 18 a más años residentes en viviendas particulares de [lugar]. Marco: [lista y año]. Muestra probabilística en tres etapas (manzanas, viviendas y una persona sorteada por vivienda), estratificada por [variable]. Se completaron {entrevistas} entrevistas entre el [fecha] y el [fecha], con una tasa de respuesta de [porcentaje]. Margen de error de ±{margen} puntos para porcentajes cercanos al 50 %, con 95 % de confianza y un efecto de diseño de {deff}. Los datos están ponderados por probabilidad de selección y calibrados por [variables].
:::
