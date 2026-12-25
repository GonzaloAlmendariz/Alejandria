---
en: apportionment, largest remainder method
simbolos: []
alias: [reparto proporcional, método de los restos mayores, largest remainder, Hamilton, reparto de escaños, cuotas enteras, paradoja de Alabama, porcentajes que no suman 100]
preguntas: ["¿Cómo reparto 10 equipos según la población?", "¿Por qué los porcentajes redondeados no suman 100?"]
respuesta: "Se calcula la parte exacta de cada uno, se entrega el entero y lo que sobra va a los mayores decimales. Así el total siempre cuadra."
confunde:
  - [reparto, "Decide cuántas entrevistas van a cada estrato. Los decimales se resuelven como aquí."]
  - [solucion-entera, "Busca el mejor plan con cantidades completas. Aquí la meta es parecerse a una proporción."]
---
## La idea
Hay que repartir 10 ambulancias según la población. A cada distrito le toca una parte con decimales, y las ambulancias van completas.

**Redondear cada parte no sirve:** el total puede dar 9 u 11. El método de los **restos mayores** siempre cuadra:

1. Se calcula la parte exacta.
1. Se entrega la parte entera.
1. Lo que sobra va, de a uno, a los decimales más altos.

:::anota
$$\frac{\n{1}{\text{población del distrito}}}{\n{2}{\text{población total}}}\cdot\n{3}{\text{ambulancias}}$$
1 arriba | la de uno
2 abajo | la de todos
3 abajo | las que se reparten
:::

Es lo mismo que se hace para que los porcentajes de una tabla sumen 100, o para repartir entrevistas entre estratos.

**Tiene una rareza:** con una ambulancia más para repartir, un distrito puede terminar con una menos.

## Un ejemplo resuelto
Tres distritos inventados con 6, 6 y 2 mil habitantes.

| | Parte de 10 | Recibe | Parte de 11 | Recibe |
|:--|--:|--:|--:|--:|
| Primero | 4.29 | 4 | 4.71 | 5 |
| Segundo | 4.29 | 4 | 4.71 | 5 |
| **Tercero** | 1.43 | **2** | 1.57 | **1** |

Con 10, los enteros suman 9 y la que sobra va al tercero, que tiene el mayor decimal:
:::anota
$$\n{1}{0.43}>\n{2}{0.29}$$
1 abajo | decimal del tercero
2 arriba | decimal de los otros dos
:::
Con 11 sobran dos. Los decimales de los grandes crecieron más, y se las llevan ellos. **Hay más ambulancias y el tercero pierde una.** Se llama paradoja de Alabama, por el estado de Estados Unidos que habría perdido un representante en 1880 al ampliar la cámara de 299 a 300.

Otros métodos dividen la población entre una cifra que va cambiando y evitan esa rareza. A cambio, alguno puede recibir más o menos que los dos enteros vecinos de su parte exacta.

## Problemas
### Parte exacta
Un distrito tiene 36 mil de los 200 mil habitantes de una provincia. Se reparten 25 equipos. ¿Cuál es su parte exacta?
:::respuesta 4.5 0.001 equipos
Correcto. Recibe 4 y espera el reparto de lo que sobra.
:::
:::si 5
Redondeaste. Primero va la parte exacta de todos.
:::
:::si 18
Es su porcentaje de la población. Falta aplicarlo a los equipos.
:::
:::pista
Su proporción por los equipos.
:::
:::solución
$36/200\cdot25=4.5$.
:::
### Reparto de lo que sobra
Las partes exactas de tres zonas son 3.6, 2.3 y 4.1. Se reparten 10 becas con los restos mayores. ¿Cuántas recibe la primera?
:::respuesta 4 0.001 becas
Correcto.
:::
:::si 3
Es solo la parte entera. Sobra una beca y su decimal es el más alto.
:::
:::pista
Los enteros suman 9.
:::
:::solución
$3+2+4=9$. La que falta va a 3.6, que tiene el decimal más alto.
:::
### Tabla que suma 101
Una tabla muestra 33.5 %, 33.5 % y 33 % redondeados a 34, 34 y 33. ¿Qué conviene?
:::opciones
- Dejarlos así y anotar que no suman 100 por el redondeo :: Correcto. Es lo más usado y no altera ningún dato.
- Bajar el último a 32 :: Se cambia un dato que era exacto para tapar el redondeo de los otros.
- Quitar una categoría :: Se pierde información por un punto que no significa nada.
:::
:::pista
¿Cuál de los tres está mal?
:::
:::solución
Ninguno está mal. Con un decimal, la tabla también suma 100.
:::

## Cuándo no vale
- **La población no refleja la necesidad.** Las ambulancias se podrían repartir por accidentes o por distancia.
- **Hay un mínimo por zona.** Primero se entrega el mínimo y después se reparte lo demás.
- **El reparto se repite cada año.** La rareza del ejemplo puede aparecer y habrá que explicarla. Conviene fijar el método antes de ver el resultado.

## En R
```r
restos <- function(gente, total) {
  parte <- total * gente / sum(gente); da <- floor(parte)
  mas <- order(-(parte - da))[seq_len(total - sum(da))]; da[mas] <- da[mas] + 1; da }
restos(c(6, 6, 2), 10)                         # 4, 4 y 2
restos(c(6, 6, 2), 11)                         # 5, 5 y 1
```

## Para el informe
"Las ambulancias se repartieron en proporción a la población. Las que no se pudieron dividir se asignaron a los distritos con la mayor fracción pendiente."

## Dónde leerlo
El artículo <a href="https://en.wikipedia.org/wiki/Apportionment_paradox" target="_blank" rel="noreferrer">Apportionment paradox</a> cuenta el caso de Alabama y otras dos rarezas, y por qué ningún método las evita todas sin apartarse de la parte exacta. En inglés.
