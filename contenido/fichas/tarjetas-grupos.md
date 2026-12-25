---
en: pile sorting, card sorting
simbolos: []
alias: [montones de tarjetas, clasificación de tarjetas, pile sort, card sorting, agrupar tarjetas, matriz de similitud, mapa de ideas]
preguntas: ["¿Cómo agrupa la gente las cosas?", "¿Qué temas van juntos para los usuarios?"]
respuesta: "Se dan tarjetas con una cosa en cada una y se pide hacer montones. Dos cosas se parecen tanto como la parte de las personas que las puso juntas."
formula: |
  $$\text{parecido}=\frac{\n{1}{\text{las juntaron}}}{\n{2}{\text{personas}}}$$
  1 arriba | en el mismo montón
  2 abajo | todas las que ordenaron las tarjetas
  lee | las personas que pusieron las dos tarjetas en el mismo montón, entre todas.
figura: tarjetas-grupos
confunde:
  - [listado-libre, "**\"Las categorías las sabe el equipo.\"** Es falso muchas veces: la gente junta por otra razón. En la otra ficha se averigua qué cosas existen. Aquí, cuáles van juntas para la gente."]
---
## La idea
Vas a ordenar el menú de una página web, las secciones de un cuestionario o los problemas de un barrio. El equipo tiene sus categorías. **La gente puede tener otras.**

1. Se escribe una cosa por tarjeta. Entre 15 y 40 se manejan bien.
2. Se pide: "Junte las que se parecen, como quiera. Haga los montones que quiera".
3. Al terminar se pregunta por qué van juntas y cómo llamaría a cada montón. **Esa respuesta vale tanto como los montones.**

Con todas las personas se arma una tabla de parecidos, una por cada pareja de tarjetas. Después un programa dibuja un mapa: lo que casi todos juntaron queda cerca.

**No hay una respuesta correcta.** Para un técnico, "falta de agua" y "tubería rota" van juntas porque son de la misma oficina. Para una vecina, "falta de agua" va con "enfermedades de los niños".

## Un ejemplo resuelto
Son datos inventados. Veinte vecinos ordenan seis tarjetas. De las parejas, estas son algunas:

| Pareja | La juntaron | Parecido |
|:--|--:|--:|
| Agua y diarrea en niños | 17 | 0.85 |
| Agua y tubería rota | 9 | 0.45 |
| Robos y calles oscuras | 16 | 0.80 |
| Robos y tubería rota | 1 | 0.05 |

:::anota
$$\frac{\n{1}{17}}{20}=0.85$$
1 arriba | "si no hay agua, los chicos se enferman"
:::
**El municipio tenía "agua" y "salud" en folletos separados.** Los vecinos las ven como un mismo problema. "Calles oscuras" iba con obras, y la gente la pone con seguridad.

## Problemas
### Parecido de dos tarjetas
De 25 estudiantes, 14 pusieron "beca" y "comedor" en el mismo montón. ¿Qué porcentaje es?
:::respuesta 56 %
Correcto.
:::
:::si 44
Es la parte que no las juntó.
:::
:::si 14
Es el número de personas. Falta dividir entre 25.
:::
:::pista
14 de 25.
:::
:::solución
$$\frac{14}{25}=0.56$$
:::
### Parejas por comparar
Con 8 tarjetas, ¿cuántas parejas distintas hay?
:::respuesta 28
Correcto. Por eso el análisis lo hace un programa.
:::
:::si 56
Contaste cada pareja dos veces: A con B y B con A.
:::
:::si 64
Incluye a cada tarjeta consigo misma, y cada pareja dos veces.
:::
:::pista
Cada una de las 8 va con otras 7.
:::
:::solución
$$\frac{8\cdot7}{2}=28$$
:::
### Quien hizo dos montones
Una persona hizo solo dos montones: "lo malo" y "lo muy malo". ¿Qué se hace con ella?
:::opciones
- Pedirle que parta cada montón en más pequeños, y anotar las dos veces :: Correcto. Con dos montones junta casi todo y sube el parecido de parejas que no tienen relación. Conviene decidirlo antes: entre 3 y 8 montones, por ejemplo.
- Sacarla :: Se pierde a quien piensa distinto. Primero se le pregunta más.
- Dejarla igual, cada uno ordena como quiere :: Pesa mucho más que los demás en la tabla.
:::
:::pista
¿Cuántas parejas junta alguien que hace solo dos montones?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las tarjetas las escribió solo el equipo.** Falta lo que la gente habría puesto. Se sacan antes de un [[listado-libre|listado libre]].
- **La persona no lee.** Se usan dibujos o fotos, probados antes.
- **Se quiere saber qué importa más.** Los montones dicen qué se parece. Para eso se pide después ordenar por importancia.
- **Hay dos grupos con lógicas distintas.** El promedio dibuja un mapa que no es de nadie. Se hace uno para cada grupo.

## En R
```r
c(agua_diarrea = 17 / 20, agua_tuberia = 9 / 20)     # 0.85 0.45
c(100 * 14 / 25, choose(8, 2))                       # 56 28
# Con M, una fila por persona y una columna por tarjeta con el número de montón:
# P <- outer(1:ncol(M), 1:ncol(M), Vectorize(function(i, j) mean(M[, i] == M[, j])))
# plot(cmdscale(as.dist(1 - P)))   # el mapa
```

## Para el informe
:::anota
"Veinte vecinos agruparon 24 problemas {1:como les pareció mejor}. {2:El 85 % puso juntos la falta de agua y la diarrea}. {3:La explicación más común fue que una causa la otra}."
1 arriba | sin categorías dadas
2 abajo | el parecido
3 abajo | la razón, en palabras de la gente
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3555222" target="_blank" rel="noreferrer">Una introducción a los mapas de parecido (2013)</a>, abierta y en inglés. Cómo se pasa de una tabla de parecidos a un dibujo y cómo se elige con cuántas dimensiones.
