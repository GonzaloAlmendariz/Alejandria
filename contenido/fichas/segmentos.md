---
en: household listing, segmentation
simbolos: [s_i, L_i]
alias: [listado, listado de viviendas, actualización cartográfica, segmentación, segmento, manzana grande, caminata aleatoria, random walk, ruta aleatoria, household listing]
preguntas: ["¿Cómo elijo las viviendas dentro de la manzana?", "¿Qué hago si la manzana es enorme?", "¿Sirve la caminata aleatoria?"]
respuesta: "Es la lista de las viviendas de una manzana hecha en campo, para sortear de ella. Si la manzana es enorme, se parte en segmentos y se lista uno."
formula: |
  $$P=\n{1}{\frac{a\,M_i}{M}}\cdot\n{2}{\frac1{s_i}}\cdot\n{3}{\frac{m}{L_i}}$$
  1 abajo | que salga su manzana, según las viviendas del censo
  2 arriba | que salga su segmento, uno entre varios
  3 abajo | que salga su vivienda entre las listadas
  lee | tres sorteos, uno detrás de otro: manzana, segmento y vivienda. El peso es uno entre todo eso.
figura: segmentos
confunde:
  - [sistematico, "**\"Contar tres casas y tocar la cuarta es muestreo sistemático.\"** Es falso si no hay una lista. En el sistemático se conoce cuántas viviendas hay y cada una tiene una probabilidad. En una caminata, depende de por dónde pase la ruta y nadie sabe cuánto vale."]
---
## La idea
Cuando sale una manzana, todavía falta elegir sus viviendas. **Listar** es recorrerla entera y anotar cada puerta antes de sortear. Cuesta un viaje más y da dos cosas: cada vivienda tiene una probabilidad conocida, y quien entrevista no elige.

**Con manzanas o centros poblados enormes** se segmenta:
1. Un conteo rápido, desde la calle o una imagen satelital.
1. Se parte en segmentos de tamaño parecido, con límites que se vean: una calle, un canal.
1. Se sortea un segmento y se lista solo ese.

Las viviendas de los otros segmentos podían salir, así que las del elegido **pesan $s_i$ veces más**. Olvidar ese factor es el error más común.

**La caminata aleatoria** se salta el listado: un punto de partida y una regla, como "toque una de cada cinco". Las viviendas de las esquinas o cerca del inicio salen más, y el encuestador puede desviarse sin que se note. En un campamento de 2655 hogares con censo previo, cinco métodos que evitan el listado en campo dieron hogares más grandes que los reales, entre 9 y 16 % más. La caminata fue de las peores y la segmentación, la que menos se alejó. La causa probable: se prefiere la puerta donde hay alguien.

## Un ejemplo resuelto
Un distrito tiene 60 000 viviendas según el censo. Se sortean 50 manzanas con probabilidad proporcional a su tamaño. Sale una de 300 viviendas. Se parte en 3 segmentos y el sorteado tiene 120 viviendas listadas. Se eligen 12.
:::anota
$$P=\n{1}{\frac{50\cdot300}{60\,000}}\cdot\n{2}{\frac13}\cdot\n{3}{\frac{12}{120}}=0.00833$$
1 abajo | 1 de cada 4
2 arriba | 3 segmentos
3 abajo | 1 de cada 10
:::
El peso es $1/0.00833=120$ viviendas.

**Fíjate en los dos conteos.** Arriba va 300, el dato del censo, porque con él se sorteó. Abajo va 120, lo que se encontró. No se corrige uno con el otro.

## Problemas
### Peso con segmentos
Hay 80 000 viviendas y se sortean 40 manzanas según su tamaño. Sale una de 400. Se parte en 4 segmentos. En el elegido se listan 80 viviendas y se toman 10. ¿Cuál es el peso?
:::respuesta 160 viviendas
Correcto.
:::
:::si 40
Falta el sorteo del segmento. Las viviendas de los otros tres también podían salir.
:::
:::si 8
Ese es solo el último paso. Faltan la manzana y el segmento.
:::
:::pista
La manzana sale con probabilidad $40\cdot400/80\,000=0.2$.
:::
:::solución
:::anota
$$\frac1{0.2\cdot\n{1}{0.25}\cdot\n{2}{0.125}}=160$$
1 abajo | uno de cuatro segmentos
2 arriba | 10 de 80 viviendas
:::
:::
### Manzana que creció
El censo decía 100 viviendas y el listado encuentra 200. Se entrevistan las mismas 12 de siempre. ¿Qué pasa con el peso de cada una?
:::opciones
- Sube al doble :: Correcto. Hay el doble de viviendas y siguen siendo 12, así que cada una representa a más.
- Queda igual, porque se planeó con el censo :: El plan usó 100 para sortear la manzana. El último sorteo se hizo entre 200.
- Baja a la mitad :: La probabilidad es la que baja a la mitad. El peso va al revés.
:::
:::pista
¿Cuál de los tres factores cambió?
:::
:::solución
La primera. Otra salida es entrevistar 24 en esa manzana: el peso queda igual y cuesta más.
:::

## Cuándo no vale
- **El peso por segmentos supone que el segmento se sorteó.** Si se eligió el más cercano, no hay probabilidad que calcular.
- **Segmentos muy desiguales** dan pesos dispares. Se puede sortear el segmento según el conteo rápido, y entonces ese conteo entra en la cuenta.
- **Un listado de hace meses** ya tiene viviendas que faltan. Entre listar y entrevistar conviene que pasen pocas semanas.
- **Si listar es peligroso o imposible,** el World Bank sugiere segmentar o usar imágenes satelitales antes que caminar.

## Para el informe
:::anota
"En cada manzana se hizo {1:un listado completo de viviendas antes del sorteo}. En 14 manzanas con más de 200 viviendas se listó {2:un segmento elegido al azar, y su peso lo toma en cuenta}."
1 arriba | quien entrevista no eligió la puerta
2 abajo | cuántas veces pasó y cómo se corrigió
:::

## Dónde leerlo
- @lohr(5.3) y @lohr(6.4) dan la teoría de las etapas y sus probabilidades.
- <a href="https://dhsprogram.com/pubs/pdf/DHSM4/DHS6_Sampling_Manual_Sept2012_DHSM4.pdf" target="_blank" rel="noreferrer">Manual de muestreo de las encuestas DHS (2012)</a>, abierto y en inglés. Exige el listado y explica cómo segmentar.
- <a href="https://documents1.worldbank.org/curated/en/099450101182424685/pdf/IDU185fa1625143051482919ed61284e2ea25794.pdf" target="_blank" rel="noreferrer">Himelein, Pape y Wild (2024)</a>, abierto y en inglés, comparan cinco métodos con un censo.
