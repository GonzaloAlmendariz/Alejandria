---
en: spatially balanced sampling
simbolos: ["vₖ"]
alias: [equilibrio espacial, muestra espacial, GRTS, método pivotal, pivotal local, muestra bien repartida, spatially balanced sampling, local pivotal method]
preguntas: ["¿Cómo reparto una muestra en un mapa?", "¿Por qué me salieron casi todas las localidades juntas?"]
respuesta: "Es una muestra sorteada que cubre todo el mapa: evita que salgan juntas unidades vecinas. Sirve cuando lo que está cerca se parece."
formula: |
  $$B=\frac1n\sum_{k=1}^{n}(\n{1}{v_k}-\n{2}{1})^2$$
  1 arriba | cuántas unidades de la muestra le tocarían a la zona de $k$
  2 abajo | lo justo: cada una cubre su zona
  lee | qué tan lejos está cada zona de tener justo una unidad de la muestra.
figura: muestra-mapa
confunde:
  - [sistematico, "**\"Una muestra al azar ya sale repartida en el mapa.\"** Es falso: al azar se juntan varias y quedan zonas vacías. La otra ficha reparte a lo largo de una lista. Aquí se reparte en dos direcciones."]
---
## La idea
Sorteas 10 localidades de una provincia. Cuatro quedan en el mismo valle y toda la zona alta queda sin ninguna. El sorteo fue correcto, pero esas cuatro cuentan casi lo mismo.

**Si lo cercano se parece, conviene separar.** Dos localidades vecinas repiten información. Una muestra repartida ve más.

**Cómo se hace sin perder el azar.** El método pivotal local va de a dos vecinas:
1. Se toma una unidad y su vecina más cercana. Cada una tiene su probabilidad de salir.
1. Compiten. La ganadora junta la probabilidad de las dos, hasta llegar a 1. La otra se queda con lo que sobra.
1. Se repite hasta que todas tengan 0 o 1.

Con 0.25 y 0.25, una pasa a 0.5 y la otra a 0. Como la vecina quedó fuera, es más difícil que salgan juntas. En promedio, cada una conserva la probabilidad con la que empezó.

**Cómo se mide.** Cada localidad del mapa se asigna a la de la muestra que le queda más cerca. $v_k$ es la suma de las probabilidades de salir en la zona de $k$. Si todas dan 1, $B=0$.

**Cuánto sirve.** En dos mapas de prueba, con 10 puntos, el error cuadrático fue 0.44 y 0.45 del de una muestra simple con este método, y 0.54 y 0.58 con otro llamado GRTS. En otro estudio, cuando lo cercano no se parecía, repartir no cambió nada.

## Un ejemplo resuelto
Son datos inventados. De 12 localidades se sortean 3, todas con probabilidad 0.25. Al asignar cada una a la más cercana de la muestra, las zonas quedan con 8, 2 y 2.
:::anota
$$B=\frac{(\n{1}{2}-1)^2+(\n{2}{0.5}-1)^2+(0.5-1)^2}{3}=0.5$$
1 abajo | $8\cdot0.25$: le tocarían dos
2 abajo | $2\cdot0.25$: le tocaría media
:::
**Con zonas de 4, 4 y 4 daría cero.** Aquí una localidad cubre sola dos tercios del mapa.

## Problemas
### Equilibrio con cuatro zonas
De 20 localidades salen 4, todas con probabilidad 0.2. Las zonas tienen 9, 5, 4 y 2. ¿Cuánto es $B$?
:::respuesta 0.26
Correcto. Las $v_k$ son 1.8, 1, 0.8 y 0.4.
:::
:::si 1.04
Falta dividir entre 4.
:::
:::si 6.5
Usaste las cuentas de localidades. Van multiplicadas por 0.2, y se comparan con 1.
:::
:::pista
$0.8^2+0+0.2^2+0.6^2$.
:::
:::solución
$$\frac{0.64+0+0.04+0.36}{4}=0.26$$
:::
### Dos vecinas que compiten
Dos vecinas tienen probabilidad 0.2 y 0.4. Una se queda con todo y la otra con cero. ¿Con cuánto se queda la ganadora?
:::respuesta 0.6
Correcto. Gana la segunda dos de cada tres veces, y así conserva $0.4$ en promedio.
:::
:::si 0.3
Las probabilidades se suman, no se promedian.
:::
:::si 1
La suma no llega a 1, así que todavía no está decidida.
:::
:::pista
La suma de las dos no cambia.
:::
:::solución
$$0.2+0.4=0.6\qquad\frac{0.4}{0.6}\cdot0.6=0.4$$
:::
### Localidades de una sola región
Una consultora mide el precio de un medicamento con precio fijado por ley, igual en todo el país. ¿Le sirve repartir la muestra en el mapa?
:::opciones
- Casi nada, porque lo cercano no se parece más que lo lejano :: Correcto. La ganancia viene de que los vecinos se parezcan.
- Mucho, porque cubre todo el país :: Cubrirlo se ve mejor, pero el error no baja si el lugar no influye.
- Nada, y además agrega sesgo :: No agrega sesgo: cada localidad conserva su probabilidad.
:::
:::pista
¿El precio depende del lugar?
:::
:::solución
La primera. El viaje, en cambio, sale más caro.
:::

## Cuándo no vale
- **Viajar cuesta mucho.** Repartir aumenta los traslados. Muchas encuestas prefieren juntar entrevistas: [[conglomerados|conglomerados]].
- **No hay coordenadas.** Ordenar la lista por provincia y distrito y usar un salto fijo logra algo parecido.
- **El error se calcula con la fórmula simple.** Exagera, porque no ve el reparto. Se compara cada unidad con sus vecinas, como en [[vecinos-sistematico|el sistemático]].
- **El mapa engaña.** Dos pueblos a 5 km pueden estar a tres horas por un cerro.

## En R
```r
B <- function(cuentas, p) mean((cuentas * p - 1)^2)
c(B(c(8, 2, 2), .25), B(c(9, 5, 4, 2), .2))                    # 0.50 0.26
pivotal <- function(X, p) {                                   # X: coordenadas
  while (length(q <- which(p > 1e-9 & p < 1 - 1e-9)) > 1) {
    i <- q[sample.int(length(q), 1)]; o <- setdiff(q, i)
    j <- o[which.min(colSums((t(X[o, , drop = FALSE]) - X[i, ])^2))]; s <- p[i] + p[j]
    if (s < 1) { g <- runif(1) < p[i] / s; p[c(i, j)] <- if (g) c(s, 0) else c(0, s) }
    else { g <- runif(1) < (1 - p[j]) / (2 - s); p[c(i, j)] <- if (g) c(1, s - 1) else c(s - 1, 1) } }
  which(p > .5) }
set.seed(4); X <- matrix(runif(200), 100); y <- 10 * X[, 1] + 5 * X[, 2] + rnorm(100)
r <- replicate(1500, c(mean(y[sample(100, 10)]), mean(y[pivotal(X, rep(.1, 100))])))
round(apply(r, 1, sd), 1)                                     # 1.1 0.5
```

## Para el informe
:::anota
"Las 40 localidades se sortearon {1:de modo que cubrieran todo el territorio}. {2:Todas tenían la misma probabilidad de salir}. {3:El índice de equilibrio fue 0.08, contra 0.35 en promedio con sorteos simples}."
1 arriba | qué se buscó
2 abajo | sigue siendo un sorteo
3 abajo | cuánto se logró
:::

## Dónde leerlo
- <a href="https://ricerca.unich.it/bitstream/11564/664272/5/Benedetti%2C%20Piersimoni%2C%20Postiglione%20ISR%20%282017%29.pdf" target="_blank" rel="noreferrer">Benedetti, Piersimoni y Postiglione (2017)</a>, abierto y en inglés. Por qué repartir baja el error, los métodos y las cifras de los dos mapas.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9628259" target="_blank" rel="noreferrer">Dumelle y otros (2022)</a>, abierto y en inglés. Cuándo ayuda y cuándo no, con datos de lagos.
