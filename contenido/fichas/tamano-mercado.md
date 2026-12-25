---
en: market sizing, bottom-up estimate
simbolos: [N, a, c, x]
alias: [tamaño de mercado, mercado potencial, estimación de la demanda, estimación por partes, TAM, market size, market sizing, bottom-up]
preguntas: ["¿De qué tamaño es este mercado?", "¿Cómo estimo la demanda sin datos de ventas?", "¿Cuánto error tiene una cifra armada con supuestos?"]
respuesta: "Es lo que se gasta en un producto en un año: cuántos hay, qué parte compra, cuántas veces y a qué precio. Se da con su margen."
formula: |
  $$M=\n{1}{N\cdot a}\cdot\n{2}{c}\cdot\n{3}{x}$$
  1 abajo | hogares, por la parte que compra
  2 arriba | compras de cada uno al año
  3 abajo | precio de cada compra
  lee | cuántos compran, por cuántas veces, por cuánto pagan.
figura: tamano-mercado
confunde:
  - [presupuesto, "**\"Son supuestos, así que no tiene sentido hablar de margen.\"** Es falso. Cada dato tiene su duda, y se puede calcular cuánta queda en el total. En la otra ficha se multiplican partes parecidas para saber cuánto costará un campo."]
---
## La idea
Un cliente pregunta cuánto se gasta en comida para perros en una ciudad. Nadie publica esa cifra. Se arma por dos caminos:

**De abajo hacia arriba.** Hogares, por la parte que compra, por cuántas veces, por cuánto cada vez. Los hogares salen del censo. Lo demás, de una encuesta.

**De arriba hacia abajo.** Una cifra nacional, de importaciones o de una cámara de comercio, por la parte que le toca a la ciudad.

**Si los dos se parecen, hay algo sólido.** Si uno da el triple del otro, se busca el error antes de entregar. Casi siempre es una unidad: por mes en vez de por año, o personas en vez de hogares.

**El margen se arma con porcentajes.** En una multiplicación, los errores relativos se juntan elevándolos al cuadrado:
:::anota
$$e_M=\sqrt{\n{1}{e_a^2}+e_c^2+e_x^2}$$
1 abajo | cada error, como porcentaje de su propio dato
:::
Manda el más grande. Es la [[delta|aproximación]] que se usa para cualquier producto de cantidades que se midieron por separado.

## Un ejemplo resuelto
Son datos inventados. Hay 50 000 hogares, y ese dato casi no tiene error.

| Dato | Valor | Error estándar | Como porcentaje |
|:--|--:|--:|--:|
| Compra comida para perros | 30 % | 3 puntos | 10 % |
| Compras al año | 12 | 2.4 | 20 % |
| Soles por compra | 8 | 0.4 | 5 % |

:::anota
$$50\,000\cdot0.30\cdot12\cdot8=\n{1}{1\,440\,000}\qquad\sqrt{0.10^2+\n{2}{0.20^2}+0.05^2}=0.23$$
1 arriba | soles al año
2 abajo | casi toda la duda viene de aquí
:::
**El mercado es de 1.4 millones de soles al año, con un error estándar de 23 %,** unos 330 000. El intervalo del 95 % va de 0.8 a 2.1 millones.

**Dónde gastar el siguiente sol:** en medir mejor cuántas veces compran. Con el precio perfecto, el error seguiría en 22 %.

## Problemas
### Error de un producto
Una cifra sale de multiplicar dos datos medidos por separado. Sus errores estándar son 6 % y 8 %. ¿Cuál es el del resultado, en porcentaje?
:::respuesta 10
Correcto.
:::
:::si 14
Los sumaste. Es raro que los dos fallen a la vez y hacia el mismo lado.
:::
:::si 48
Los multiplicaste.
:::
:::pista
$36+64=100$.
:::
:::solución
$$\sqrt{6^2+8^2}=10$$
:::
### Dos caminos que no coinciden
De abajo hacia arriba salen 1.4 millones. Con la cifra de importaciones salen 17 millones. ¿Qué haces?
:::opciones
- Busco la causa, y empiezo por las unidades :: Correcto. Aquí 17 es casi 12 veces 1.4: huele a meses y años.
- Entrego el promedio, 9.2 millones :: Uno de los dos está mal. El promedio también.
- Entrego el rango de 1.4 a 17 :: Tan ancho no ayuda a decidir, y esconde un error que se puede encontrar.
:::
:::pista
Divide 17 entre 1.4.
:::
:::solución
La primera. Si las unidades están bien, se mira si las importaciones incluyen otras ciudades u otros productos.
:::

## Cuándo no vale
- **Los errores van juntos.** Si quien compra más seguido también paga más, no se pueden multiplicar los promedios por separado. Se calcula el gasto de cada hogar en la base.
- **Un dato es una corazonada.** Se dice, y se muestra el total con un valor bajo y otro alto.
- **El error pasa de 30 %.** La fórmula de los cuadrados ya no aproxima bien, y el intervalo no es simétrico.
- **Sesgo.** Si la gente exagera cuánto compra, todos los totales suben, y el margen no lo muestra.
- **El tamaño no es lo que venderás.** Falta qué parte ganaría tu cliente: ve [[penetracion-marca|penetración]].

## En R
```r
M <- 50000 * .30 * 12 * 8; e <- sqrt(.10^2 + .20^2 + .05^2)
round(c(total = M, error = 100 * e), 0)                          # 1440000 23
round((M * (1 + c(-1.96, 1.96) * e)) / 1e6, 1)                   # 0.8 2.1
set.seed(1); s <- 50000 * rnorm(1e5, .30, .03) * rnorm(1e5, 12, 2.4) * rnorm(1e5, 8, .4)
round(sd(s) / mean(s), 2)                                        # 0.23: la simulación coincide
```

## Para el informe
:::anota
"Se estima un mercado de {1:1.4 millones de soles al año} (IC 95 %: 0.8 a 2.1). La mayor parte de la incertidumbre proviene de {2:la frecuencia de compra}. {3:La cifra de importaciones da un valor compatible}."
1 arriba | redondeado, porque hay duda
2 abajo | qué convendría medir mejor
3 abajo | el segundo camino
:::

## Dónde leerlo
- <a href="https://uwaterloo.ca/science-and-business/sites/default/files/uploads/documents/01.-market-sizing-analysis.pdf" target="_blank" rel="noreferrer">Universidad de Waterloo, tamaño de mercado</a>, abierto y en inglés. Los dos caminos, para un trabajo de consultoría.
