---
en: controlled selection
simbolos: ["Pₖ", "Tₖ"]
alias: [selección controlada, estratos en dos sentidos, pocas unidades y muchos estratos, controlled selection, two-way stratification]
preguntas: ["¿Cómo elijo tres escuelas que cubran región y tamaño a la vez?", "¿Qué hago si hay más estratos que unidades?"]
respuesta: "Es sortear entre varias muestras armadas, todas equilibradas. Sirve cuando hay más casillas que unidades y aun así se quiere cubrir dos características."
formula: |
  $$\sum_k\n{1}{P_k}\,\n{2}{T_k}=\n{3}{A}$$
  1 abajo | probabilidad de elegir la tabla $k$
  2 arriba | una tabla de enteros que respeta los totales
  3 abajo | lo que debe salir en promedio, por casilla
  lee | cada casilla sale, en promedio, las veces que le tocan.
figura: seleccion-controlada
confunde:
  - [cubo, "**\"Con tres escuelas no se puede cubrir región y tamaño y sortear a la vez.\"** Es falso: se sortea entre muestras que ya cubren las dos cosas. La otra ficha llega a una muestra equilibrada paso a paso, con muchas unidades. Aquí se hace la lista de tablas posibles."]
---
## La idea
Alcanza para tres escuelas. Quieres una de costa, una de sierra y una de selva. También una grande, una mediana y una chica. Son nueve casillas y tres escuelas: no puedes sortear dentro de cada una.

**Si sorteas una por región, puede salir tres veces "grande".** Si las eliges a dedo, ya no hay probabilidades.

**La salida es sortear la tabla completa.** Se hace la lista de repartos en los que cada región y cada tamaño aparece una vez. A cada reparto se le da una probabilidad. Esas probabilidades se eligen para que, en promedio, cada casilla salga lo que le toca.

**Lo que le toca** a una casilla es el número de escuelas de la muestra que tendría si se pudieran partir. Si la costa tiene la mitad de sus alumnos en escuelas grandes, a esa casilla le toca 0.5.

Después de sortear la tabla, se sortea una escuela dentro de cada casilla elegida.

## Un ejemplo resuelto
Son datos inventados. Esto es lo que le toca a cada casilla:

| | Grande | Mediana | Chica |
|:--|--:|--:|--:|
| Costa | 0.5 | 0.3 | 0.2 |
| Sierra | 0.3 | 0.4 | 0.3 |
| Selva | 0.2 | 0.3 | 0.5 |

Cada fila y cada columna suma 1. Bastan cuatro tablas:

| Tabla | Costa | Sierra | Selva | Probabilidad |
|:--|:--|:--|:--|--:|
| 1 | Grande | Mediana | Chica | 0.2 |
| 2 | Mediana | Grande | Chica | 0.3 |
| 3 | Grande | Chica | Mediana | 0.3 |
| 4 | Chica | Mediana | Grande | 0.2 |

:::anota
$$\text{Costa y grande: }\n{1}{0.2}+\n{2}{0.3}=0.5$$
1 abajo | tabla 1
2 abajo | tabla 3
:::
**Las nueve casillas cumplen.** Con un sorteo aparte en cada región, los tres tamaños aparecerían solo el 24 % de las veces. Aquí, siempre.

## Problemas
### Lo que le toca a una casilla
Tres tablas tienen un colegio rural y privado: la 1, con probabilidad 0.35; la 4, con 0.15; y la 5, con 0. ¿Cuántas veces sale esa casilla, en promedio?
:::respuesta 0.5
Correcto.
:::
:::si 0.35
Falta la tabla 4.
:::
:::si 0.17
Promediaste las tres. Las probabilidades se suman.
:::
:::pista
Suma las probabilidades de las tablas que la tienen.
:::
:::solución
$$0.35+0.15+0=0.5$$
:::
### Casilla que falta
Se eligen 3 centros de salud. A los hospitales les toca 1 en total. A los puestos de la ciudad, 0.4. El resto son puestos del campo. ¿Cuánto les toca?
:::respuesta 1.6
Correcto. En algunas tablas irá uno y en otras, dos.
:::
:::si 0.6
Los puestos suman 2, no 1.
:::
:::si 2
Falta restar los de la ciudad.
:::
:::pista
Todo suma 3.
:::
:::solución
$$3-1-0.4=1.6$$
Cada tabla lleva 1 o 2: el entero de abajo o el de arriba.
:::
### Error de la muestra
Tres escuelas se eligieron sorteando una de cuatro tablas. En ninguna tabla salen juntas la escuela mediana de la costa y la chica de la sierra. ¿Se puede estimar el error sin sesgo?
:::opciones
- No: hay parejas de casillas que nunca salen juntas :: Correcto. Lo que difieren esas dos escuelas no se ve en ninguna muestra posible.
- Sí, porque cada casilla tiene su probabilidad :: Eso alcanza para el promedio. El error necesita las parejas.
- Sí, si se miden más alumnos en cada escuela :: Eso no dice cuánto cambian las escuelas.
:::
:::pista
¿Qué hace falta para la [[varianza-parejas|varianza por parejas]]?
:::
:::solución
La primera. Se usa una aproximación, como juntar escuelas parecidas, y se dice en el informe.
:::

## Cuándo no vale
- **Hay varias unidades por casilla.** Entonces basta con [[estratos|estratos]].
- **Son muchas características.** La lista de tablas crece demasiado. Se usa el [[cubo|método del cubo]].
- **Los totales no son enteros.** Si a la costa le toca 1.4, cada tabla lleva 1 o 2, y hay que incluir las dos clases.
- **Nadie puede repetir el sorteo.** Se guardan la lista de tablas, sus probabilidades y el número que salió.

## En R
```r
A <- rbind(costa = c(.5, .3, .2), sierra = c(.3, .4, .3), selva = c(.2, .3, .5))
tablas <- list(c(1, 2, 3), c(2, 1, 3), c(1, 3, 2), c(3, 2, 1)); P <- c(.2, .3, .3, .2)
M <- Reduce(`+`, Map(function(t, p) { m <- matrix(0, 3, 3); m[cbind(1:3, t)] <- p; m }, tablas, P))
max(abs(M - A)) < 1e-9                                         # TRUE
r <- as.matrix(expand.grid(1:3, 1:3, 1:3)); p <- A[1, r[, 1]] * A[2, r[, 2]] * A[3, r[, 3]]
sum(p[apply(r, 1, function(k) length(unique(k)) == 3)])        # 0.242
```

## Para el informe
:::anota
"Se eligieron {1:tres escuelas que cubren las tres regiones y los tres tamaños}. {2:La combinación se sorteó entre cuatro posibles, con probabilidades conocidas}. {3:Con tres escuelas no se informa un margen de error}."
1 arriba | lo que se aseguró
2 abajo | hubo sorteo
3 abajo | el límite
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2014002/article/14119/01-eng.htm" target="_blank" rel="noreferrer">Artículo sobre selección controlada en Survey Methodology</a>, abierto y en inglés. Cuándo hace falta, su historia y un método por computadora.
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2014002/article/14119/02-eng.htm" target="_blank" rel="noreferrer">La segunda parte</a>, con la definición formal del problema.
