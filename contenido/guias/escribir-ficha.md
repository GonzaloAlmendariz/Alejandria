---
orden: 5
titulo: Escribir la ficha técnica
preguntas: ["¿Qué va en una ficha técnica?", "¿Cómo redacto el margen de error?", "¿Cómo describo mi muestra en el informe?"]
---
Una buena ficha técnica deja que otra persona rehaga tu margen de error. Si no puede, falta algo.

## A quiénes representa
Escribe la población con edad, lugar y fecha. Después la lista de donde salieron, y a quiénes deja fuera. "Adultos de Lima" y "adultos con celular en Lima" no son lo mismo: es la [[poblacion|población]] contra el marco.

## Cómo los elegiste
Nombra cada etapa y qué se sorteó en ella: manzanas, viviendas, personas. Si en alguna etapa eligió el encuestador, dilo. Con [[cuotas|cuotas]] el margen de error no significa lo mismo.

## Cuántos contestaron
Da los elegidos, los contactados y los que respondieron. El porcentaje de respuesta va aunque sea bajo.

## Un margen que use tu diseño
Un informe con 1000 casos suele decir ±3.1 puntos, como si fuera muestra simple. Con un [[deff|efecto de diseño]] de 1.8 son ±4.2. Pon el segundo y di para qué porcentaje vale.
:::calculadora deff n=1000 b=17 r=0.05
:::

## El párrafo completo
:::copia
Población: personas de 18 a más años residentes en viviendas particulares de [lugar]. Marco: [lista y año]. Muestra probabilística en tres etapas (manzanas, viviendas y una persona sorteada por vivienda), estratificada por [variable]. Se completaron 1000 entrevistas entre el [fecha] y el [fecha], con una tasa de respuesta de [porcentaje]. Margen de error de ±4.2 puntos para porcentajes cercanos al 50 %, con 95 % de confianza y un efecto de diseño de 1.8. Los datos están ponderados por probabilidad de selección y calibrados por [variables].
:::
