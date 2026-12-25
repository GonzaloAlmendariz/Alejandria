---
en: economic impact of an event, time-switchers, casuals
simbolos: []
alias: [impacto económico de un evento, impacto de una feria, derrama económica, gasto de los asistentes, festival, concierto, economic impact study]
preguntas: ["¿Cuánto dinero trajo el festival?", "¿Cuento el gasto de los vecinos?"]
respuesta: "Es el dinero que llegó a la ciudad gracias al evento. Se cuenta solo a quien vino de fuera por él, porque los demás habrían gastado ahí igual."
formula: |
  $$G=\n{1}{v}\cdot(1-\n{2}{q})\cdot\n{3}{m}$$
  1 abajo | asistentes de fuera
  2 arriba | parte que habría ido igual
  3 abajo | gasto promedio de cada uno
  lee | el gasto nuevo son los de fuera, por la parte que vino por el evento, por lo que gasta cada uno.
figura: gasto-nuevo
confunde:
  - [conteo-asistentes, "**\"Fueron 10 000 personas a 100 soles: el festival trajo un millón.\"** Es falso. En la otra ficha se cuenta cuántos fueron. Aquí, cuántos trajeron dinero que no habría llegado."]
---
## La idea
Después de un festival siempre sale una cifra enorme. Casi siempre suma lo que gastó todo el mundo. **La pregunta útil es otra: ¿qué habría pasado sin el festival?**

Se quitan tres grupos:

- **Los vecinos.** El sol que gastaron en el festival lo habrían gastado en el cine o en la bodega de su barrio. Cambió de mano dentro de la ciudad.
- **Los que iban a venir de todos modos** y movieron la fecha para que coincidiera.
- **Los que ya estaban ahí** por otra razón y aprovecharon.

De estos dos últimos se cuenta, a lo más, lo que gastaron por quedarse días extra.

**Dos preguntas alcanzan:** "¿habría venido a la ciudad este mes si no hubiera festival?" y "¿el festival fue la razón principal del viaje, o ya estaba aquí?".

**Lo que cambia.** En un estudio de Estados Unidos, el 27 % de los de fuera había movido la fecha y el 43 % ya estaba. En otra cuenta del mismo artículo, sumar a los vecinos subía el ingreso de 53 a 137 millones de dólares.

## Un ejemplo resuelto
Son datos inventados. De 10 000 asistentes, 6000 son vecinos y gastan 40 soles. Los 4000 de fuera gastan 180. Entre ellos, el 20 % habría venido en otra fecha y el 30 % ya estaba:

:::anota
$$4000\cdot(1-\n{1}{0.50})\cdot180=\n{2}{360\,000}$$
1 arriba | los dos grupos que habrían ido igual
2 abajo | gasto nuevo, en soles
:::
**Sumando a todos salían 960 000.** El gasto nuevo es el 37.5 % de eso.

**Falta lo que se fue.** Si la banda y el sonido vinieron de otra ciudad y cobraron 90 000 pagados por el municipio, ese dinero salió. Quedan 270 000.

**Gasto no es ganancia.** De cada sol que entra a un restaurante, una parte paga insumos traídos de fuera. Para saber cuánto queda en los bolsillos de la gente hace falta otro estudio.

## Problemas
### Gasto nuevo de una feria
A una feria van 5000 personas de fuera. El 40 % habría visitado la ciudad igual. Cada una gasta 150 soles. ¿Cuántos soles nuevos llegan?
:::respuesta 450000
Correcto.
:::
:::si 750000
Contaste a quienes habrían ido de todos modos.
:::
:::si 300000
Ese es el gasto de los que habrían ido igual.
:::
:::pista
$5000\cdot0.6\cdot150$.
:::
:::solución
$$3000\cdot150=450\,000$$
:::
### Días extra
De quienes ya estaban en la ciudad, 800 se quedaron un día más por el festival y gastaron 120 soles ese día. En total habían gastado 400 cada uno. ¿Cuántos soles se atribuyen al festival por este grupo?
:::respuesta 96000
Correcto. Solo el día extra.
:::
:::si 320000
Ese es todo su gasto. La mayor parte ocurría sin festival.
:::
:::si 0
Eso sería si no hubieran alargado la visita.
:::
:::pista
$800\cdot120$.
:::
:::solución
$$800\cdot120=96\,000$$
:::
### Pregunta a los vecinos
Un alcalde pide sumar el gasto de los vecinos "porque también compraron". ¿Qué se le propone?
:::opciones
- Reportarlo aparte, como actividad de los puestos, sin llamarlo dinero nuevo :: Correcto. A los vendedores del festival les importa. La ciudad no recibió nada extra.
- Sumarlo, porque es gasto real :: Es real, y habría ocurrido en otro negocio de la misma ciudad.
- Sumar la mitad :: Se podría contar a los vecinos que cancelaron un viaje para quedarse, si se les pregunta. Una mitad al azar no sale de ningún dato.
:::
:::pista
¿Dónde habrían gastado ese dinero?
:::
:::solución
La primera. El festival también puede valer por razones que no son dinero, y esas se miden de otra manera.
:::

## Cuándo no vale
- **Decidir si el evento conviene.** Falta el costo, y lo que se dejó de hacer con ese dinero.
- **Visitantes que no fueron.** Otros turistas pudieron evitar la ciudad por el gentío. Se compara con las mismas fechas de otros años.
- **Usar un multiplicador ajeno.** Los de ventas salen más grandes que los de ingreso, y se confunden. Uno calculado para un país no vale para una ciudad.
- **Preguntar el gasto a mitad del día.** La gente no sabe cuánto gastará. Se pregunta al salir o después.

## En R
```r
v <- 4000; q <- 0.20 + 0.30; m <- 180
c(nuevo = v * (1 - q) * m, todo = 6000 * 40 + v * m)     # 360000 960000
v * (1 - q) * m - 90000                                  # 270000
```

## Para el informe
:::anota
"El festival atrajo {1:cerca de 360 mil soles de gasto nuevo}. {2:No incluye a los vecinos ni a quienes habrían venido igual}. {3:De ese monto, 90 mil salieron en pagos a proveedores de otras ciudades}."
1 arriba | la palabra importa: nuevo
2 abajo | quién quedó fuera, y por qué
3 abajo | lo que no se quedó
:::

## Dónde leerlo
- <a href="https://college.agrilife.org/rptsweb/wp-content/uploads/sites/21/2020/08/Measuring-the-Economic-Impact-of-Festivals-and-Events.pdf" target="_blank" rel="noreferrer">Crompton y McKay, impacto económico de festivales</a>, abierto, en inglés. Cómo se infla la cifra, con las cuentas de varios eventos.
