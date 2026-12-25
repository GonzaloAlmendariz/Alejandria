---
en: housing unit listing, listing coverage
simbolos: []
alias: [listado de viviendas, actualización cartográfica, registro de edificios, recorrido de manzana, housing listing, cobertura del listado, viviendas omitidas]
preguntas: ["¿Cómo se hace la lista de casas de una manzana?", "¿Cuántas viviendas se le pasaron al que hizo la lista?"]
respuesta: "Antes de sortear casas, alguien recorre la manzana y las anota todas. Otra persona repite unas cuantas manzanas, y la parte que coincide dice qué tan completa quedó la lista."
formula: |
  $$c=\frac{\n{1}{m}}{\n{2}{v}}$$
  1 arriba | las que también estaban en la primera lista
  2 abajo | viviendas que halló la segunda persona
  lee | la cobertura es la parte de las viviendas de la segunda lista que ya estaba en la primera.
figura: listado-viviendas
confunde:
  - [marco, "**\"La lista la hicimos nosotros, así que está completa.\"** Es falso: quien recorre también se salta casas. En la otra ficha se ve el daño que hace lo que falta. Aquí se hace la lista y se mide."]
---
## La idea
En casi toda encuesta de hogares, el último sorteo es entre casas. Hace falta una lista de las casas de cada manzana, y suele hacerse caminando.

**Lo que se escapa.** El cuarto que se alquila atrás. La tienda donde también vive alguien. El segundo piso con otra puerta. La casa del pasaje que no se ve desde la calle.

**Cuánto.** En Estados Unidos se repitió el listado de 46 zonas de una encuesta nacional. A la primera lista le faltaba cerca del 14 % de las viviendas. En unas zonas no faltaba nada, y en otra faltaba más de la mitad. **No faltaba cualquiera:** algunos resultados de la encuesta se corrían por eso.

**Cómo se hace bien:**

1. Un plano con los límites marcados, y un punto de partida.
1. Siempre en el mismo sentido, con la pared a la derecha.
1. Se anota cada puerta, timbre y medidor. En duda, se pregunta.
1. Lista quien **no** va a entrevistar ahí. Si es la misma persona, puede dejar fuera lo que no quiere visitar.
1. La repetición se hace sin mostrar la primera lista. Con la lista en la mano, se tiende a confirmarla.

## Un ejemplo resuelto
Son datos inventados. La primera lista de una manzana tiene 110 viviendas. Otra persona la recorre y anota 120, de las que 102 estaban en la primera.
:::anota
$$\frac{\n{1}{102}}{\n{2}{120}}=0.85$$
1 arriba | coinciden
2 abajo | las de la segunda lista
:::
**La primera lista tiene el 85 % de las viviendas.** Con esa cobertura, las 110 anotadas corresponden a unas 129. Es la cuenta de [[captura|captura y recaptura]]: las que se le pasaron a las dos personas tampoco aparecen.

## Problemas
### Cobertura de una lista
Al repetir una manzana se encuentran 80 viviendas, y 68 estaban en la primera lista. ¿Qué porcentaje cubrió la primera?
:::respuesta 85
Correcto.
:::
:::si 15
Es la parte que faltaba.
:::
:::si 12
Son las viviendas que faltaban, en número.
:::
:::pista
68 de 80.
:::
:::solución
$$\frac{68}{80}=85\,\%$$
:::
### Viviendas en total
Una lista tiene 90 viviendas y su cobertura es de 75 %. ¿Cuántas viviendas hay, más o menos?
:::respuesta 120
Correcto.
:::
:::si 112.5
Sumaste 25 % a las 90. Hay que dividir entre 0.75.
:::
:::si 67.5
Multiplicaste. La lista tiene menos de las que hay.
:::
:::pista
90 es el 75 % del total.
:::
:::solución
$$\frac{90}{0.75}=120$$
:::
### Lista del año pasado
El municipio da una lista de la manzana, de hace un año. ¿Cómo se usa?
:::opciones
- Se recorre la manzana de nuevo y después se comparan las dos :: Correcto. La vieja ayuda a encontrar lo que se pasó, si se mira al final.
- Se recorre con la lista en la mano, tachando :: Se confirma lo que ya está y se pasa por alto lo nuevo.
- Se usa tal cual, porque un año es poco :: En un barrio que crece, en un año hay casas nuevas y cuartos alquilados.
:::
:::pista
¿Qué se deja de buscar cuando ya se tiene una lista?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las listas no se pueden unir.** "Casa celeste" en una y "Lote 14" en la otra. Se anota la dirección, el lote, el medidor y las coordenadas.
- **Las dos personas fallan en lo mismo.** El pasaje escondido se les pasa a ambas. La cobertura real es menor.
- **Pasaron meses entre una y otra.** Las casas nuevas parecen omisiones.
- **Hay que visitar pocas casas en muchas zonas.** Listar cuesta más que entrevistar. Se listan pedazos: [[segmentos|listado y segmentos]].

## En R
```r
cobertura <- c(ejemplo = 102 / 120, problema = 68 / 80)
cobertura                                        # 0.85 0.85
round(c(110 / cobertura[[1]], 90 / .75), 1)      # 129.4 120.0
```

## Para el informe
:::anota
"Las viviendas se listaron {1:entre dos y tres semanas antes de entrevistar}. {2:Se repitió el listado en el 10 % de las manzanas} y {3:la cobertura fue de 92 %}."
1 arriba | lista reciente
2 abajo | cómo se comprobó
3 abajo | lo que falta, dicho
:::

## Dónde leerlo
- <a href="https://epub.ub.uni-muenchen.de/23199/1/oa_23199.pdf" target="_blank" rel="noreferrer">Eckman y Kreuter (2013)</a>, abierto y en inglés. Las 46 zonas listadas dos veces, y qué resultados cambian.
