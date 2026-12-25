---
en: waste generation per capita
simbolos: ["k", "p", "d"]
alias: [residuos sólidos, generación per cápita, GPC, caracterización de residuos, basura domiciliaria, MINAM]
preguntas: ["¿Cuánta basura produce una persona al día?", "¿Cómo se calcula la basura de un distrito?"]
respuesta: "Se pesa la basura de una muestra de casas durante varios días. Se divide el total de kilos entre las personas y los días, y se lleva al distrito."
formula: |
  $$\text{por persona}=\frac{\n{1}{\sum k_i}}{\n{2}{\sum p_i}\cdot\n{3}{d}}$$
  1 arriba | kilos de todas las casas
  2 abajo | personas de todas las casas
  3 abajo | días en que se pesó
  lee | los kilos por persona al día son los kilos de todas las casas entre todas sus personas y los días.
figura: basura-persona
confunde:
  - [razon, "**\"Calculo los kilos por persona de cada casa y los promedio.\"** Da otra cosa. Quien vive solo pesa igual que una familia de siete, y suele botar más por persona."]
---
## La idea
Un municipio debe decidir cuántos camiones comprar. Necesita los kilos de basura al día. No puede pesar todo, así que pesa una muestra: es un **estudio de caracterización.** El Ministerio del Ambiente tiene una guía. Sus reglas resuelven problemas que conviene conocer:

- **Se entrega una bolsa y se recoge cada día durante una semana.** El domingo no se bota lo mismo que el martes.
- **Lo del primer día no se cuenta.** Trae basura guardada de antes.
- **Se piden casas de más,** porque algunas no entregan. Para 500 viviendas o menos, 45 más 9 de reserva.
- **Se pregunta cuántas personas viven ahí.**

La guía promedia los kilos por persona **de cada casa.** Para una casa típica está bien. Para calcular la basura total de un distrito conviene dividir todos los kilos entre toda la gente, porque **las casas grandes pesan más en el total** y suelen botar menos por persona.

## Un ejemplo resuelto
Dos casas, pesadas 7 días. En una vive una persona y botó 7 kilos. En la otra viven cinco y botaron 14.
:::anota
$$\frac{\n{1}{7+14}}{\n{2}{(1+5)}\cdot7}=\n{3}{0.5}$$
1 arriba | todos los kilos
2 abajo | todas las personas
3 abajo | kilos por persona al día
:::
Por casa serían 1.0 y 0.4, y su promedio, **0.7.** Con 30 000 habitantes la diferencia es de 15 o 21 toneladas al día: un camión o dos más.

## Problemas
### Muestra de un barrio
En una semana, 5 casas con 20 personas en total entregaron 84 kilos. ¿Cuántos kilos por persona al día son?
:::respuesta 0.6
Correcto.
:::
:::si 4.2
Son kilos por persona en la semana. Falta dividir entre los días.
:::
:::si 12
Son kilos al día de las cinco casas.
:::
:::pista
Entre personas y entre días.
:::
:::solución
$84/(20\cdot7)=0.6$.
:::
### Toneladas del distrito
Un distrito tiene 30 000 habitantes y cada uno genera 0.6 kilos al día. ¿Cuántas toneladas son al día?
:::respuesta 18
Correcto.
:::
:::si 18000
Son kilos. Una tonelada tiene mil.
:::
:::pista
Primero en kilos.
:::
:::solución
$30\,000\cdot0.6=18\,000$ kilos, que son 18 toneladas.
:::
### Primer día
Un equipo olvidó descartar lo recogido el primer día. ¿Qué le pasa al resultado?
:::opciones
- Sale alto :: Correcto. Esa bolsa trae basura de varios días.
- Sale bajo :: Al revés: el primer día pesa más.
- No cambia, es un día de siete :: Es el día más pesado, y en siete se nota.
:::
:::pista
¿Qué hay en el tacho cuando recién llega el equipo?
:::
:::solución
La primera. Por eso la guía le dice día cero y no lo cuenta.
:::

## Cuándo no vale
- **Solo son las casas.** Mercados, restaurantes y calles se pesan aparte y pueden ser la mitad.
- **Por temporada.** Una semana de marzo no representa diciembre ni una ciudad con turistas en verano.
- **La gente se porta distinto.** Quien sabe que pesarán su bolsa puede guardar cosas o botar de más.

## Para el informe
:::anota
"Los hogares generan {1:0.5 kilos por persona al día}, unas 15 toneladas. {2:No incluye mercados ni barrido de calles}."
1 arriba | total de kilos entre total de personas
2 abajo | qué queda fuera
:::

## Dónde leerlo
- Ministerio del Ambiente, <a href="https://faolex.fao.org/docs/pdf/per186738anx.pdf" target="_blank" rel="noreferrer">guía para caracterizar residuos sólidos municipales</a>. Se leyó casi toda. La recomendación de dividir totales es de esta ficha: ve [[razon]].
