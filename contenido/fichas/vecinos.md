---
en: spatial neighbours, spatial weights matrix, contiguity
simbolos: ["w_ij"]
alias: [vecinos espaciales, matriz de pesos espaciales, contigüidad, reina y torre, k vecinos más cercanos, distancia umbral, spatial weights]
preguntas: ["¿Quién es vecino de quién en un mapa?", "¿Cómo se resume lo que pasa alrededor de un distrito?"]
respuesta: "Antes de medir si los lugares cercanos se parecen hay que decidir qué es cercano: los que se tocan, los más próximos o los que están a menos de cierta distancia."
formula: |
  $$\tilde z_i=\sum_j\n{1}{w_{ij}}\,\n{2}{z_j}$$
  1 abajo | uno entre el número de vecinos de i
  2 arriba | el valor de cada vecino
  lee | el promedio de los vecinos de i es la suma de los pesos por el valor de cada vecino.
confunde:
  - [conglomerados, "En un conglomerado, cada persona tiene un solo grupo y los grupos no se tocan. Aquí cada distrito tiene sus propios vecinos, y ellos tienen otros."]
---
## La idea
Con distritos en un mapa, "cerca" se puede definir de varias maneras:

| Regla | Son vecinos | Cuidado |
|:--|:--|:--|
| Se tocan | los que comparten un borde, o aunque sea una esquina | las islas quedan sin vecinos |
| Los $k$ más cercanos | los 4 o 6 con el centro más próximo | puede no ser mutuo |
| Hasta cierta distancia | los que están a menos de 20 km | en la selva nadie tiene, en Lima todos |
| Por camino | los que están a menos de una hora | es lo más real y lo más caro de calcular |

En una cuadrícula, compartir borde se llama regla de la **torre**, y contar también las esquinas, regla de la **reina**, por las piezas del ajedrez.

**Los pesos.** A cada vecino se le da $w_{ij}$, y a los demás, cero. Lo habitual es que los de un distrito sumen 1: con cuatro vecinos, $1/4$ cada uno. Así $\tilde z_i$ es el **promedio de sus vecinos**.

**Es una decisión de quien analiza.** Conviene elegir según cómo viaja lo que se estudia. Un contagio entre distritos pasa por los caminos. Una sequía no respeta límites y depende de la distancia. Se decide antes de ver los resultados y se prueba con otra regla.

## Un ejemplo resuelto
Las cuatro casas de siempre están en fila, con 1, 3, 4 y 8 personas. Son vecinas las que están al lado.

| Casa | Personas | Vecinas | Promedio de las vecinas |
|:--|--:|:--|--:|
| 1.ª | 1 | la de 3 | 3 |
| 2.ª | 3 | las de 1 y 4 | 2.5 |
| 3.ª | 4 | las de 3 y 8 | 5.5 |
| 4.ª | 8 | la de 4 | 4 |

Las de los extremos tienen una sola vecina, y esa pesa 1. En las del medio, cada una pesa $1/2$.

## Problemas
### Promedio de los vecinos
Un distrito tiene tres vecinos con tasas de 10, 20 y 60. ¿Cuál es el promedio de sus vecinos si los tres pesan igual?
:::respuesta 30
Correcto.
:::
:::si 20
Ese es el del medio.
:::
:::pista
Cada uno pesa $1/3$.
:::
:::solución
$(10+20+60)/3=30$. El propio distrito no entra en la cuenta.
:::
### Vecinos de una esquina
En una cuadrícula de tres por tres, ¿cuántos vecinos tiene la celda de una esquina con la regla de la reina?
:::respuesta 3
Correcto.
:::
:::si 2
Esos son con la regla de la torre. Falta la que solo toca en la punta.
:::
:::si 8
Esos son los de la celda del centro.
:::
:::pista
Cuenta las que comparten borde y las que comparten solo una punta.
:::
:::solución
Dos por los bordes y una por la punta. La del centro tiene ocho.
:::
### Distritos sin vecinos
Con la regla "a menos de 15 km", 40 distritos de la selva quedan sin vecinos. ¿Qué conviene?
:::opciones
- Usar los $k$ más cercanos, o una distancia mayor, y contar qué se hizo :: Correcto. Cada distrito tendría vecinos, y se informa que en la selva están más lejos.
- Dejarlos fuera :: Se perdería una región entera, y sin avisar.
- Ponerles cero como promedio de vecinos :: Cero no es "sin dato". Los haría parecer rodeados de lugares sin casos.
:::
:::pista
¿Se puede calcular un promedio de nadie?
:::
:::solución
Algunos programas los sacan de la cuenta sin decirlo. Hay que mirar cuántos quedaron.
:::

## Cuándo no vale
- **Los bordes del país.** Un distrito de Tumbes tiene vecinos en el Ecuador que no están en la base. Su promedio sale con menos información.
- **Tocarse no es estar comunicados.** Dos distritos con una cordillera en medio comparten límite y no comparten nada más.
- **Mapas mal dibujados.** Si entre dos polígonos queda una rendija, el programa cree que no se tocan.

## En R
```r
z <- c(1, 3, 4, 8); n <- length(z)
W <- 1 * (abs(outer(1:n, 1:n, "-")) == 1); W <- W / rowSums(W)
as.vector(W %*% z)                                                       # 3.0 2.5 5.5 4.0
```
Con un mapa: `spdep::poly2nb(mapa)` busca los que se tocan, `knearneigh()` los más cercanos y `nb2listw()` arma los pesos. `summary()` del primero dice cuántos quedaron sin vecinos.

## Para el informe
"Dos distritos son vecinos si comparten un tramo de límite. Cada uno tiene 5.4 vecinos en promedio y ninguno quedó sin vecinos. Con los seis más cercanos, las conclusiones son las mismas."

## Dónde leerlo
<a href="https://r-spatial.org/book/14-Areal.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 14</a>, de Pebesma y Bivand, en inglés: cada forma de definir vecinos y qué revisar después.
