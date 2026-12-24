---
orden: 8
titulo: Diseño con presupuesto fijo
capitulo: 6
fichas: [cuantos-manzana, deff]
antes: cuantos-manzana
linea: "Con 2400 soles hay que decidir cuántas manzanas visitar y cuántos hogares entrevistar en cada una."
apuesta:
  p: "¿A cuántos soles del valor real quedará el promedio, por lo general?"
  unidad: soles
  rangos:
    - [0.7, 0.8, "Coincide con el error de sortear 132 hogares uno por uno. Aquí están juntos en seis manzanas, y los vecinos se parecen.", mezclados 6x22]
    - [2.3, 2.6, "Coincide con el error que habría si solo contara el número de entrevistas. Aquí pesa más visitar otras manzanas.", mezclados 20x4]
segunda:
  - [[1, 20, 4, 0], "Con el mismo presupuesto, ahora son 20 manzanas de 4 hogares. Los vecinos son algo parecidos."]
  - [[1, 6, 22, 0], "Con el mismo presupuesto, ahora son 6 manzanas de 22 hogares. Los vecinos son algo parecidos."]
---
Tienes que estimar el gasto promedio de La Ciudad con S/ 2400. Llegar a una manzana cuesta S/ 60 y cada entrevista S/ 15. Los precios son inventados.

Elige cuántas manzanas y cuántos hogares en cada una. También puedes repartir las manzanas por igual entre los cuatro distritos, que no cuesta más.

## Después
Con más entrevistas el error puede ser mayor. Con vecinos algo parecidos, 6 manzanas de 22 hogares son 132 entrevistas y un error de 1.91 soles. Con 20 manzanas de 4 son 80 entrevistas y 1.09. El presupuesto es el mismo.

Mientras más se parecen los vecinos, más conviene visitar muchas manzanas. Si no se parecen, conviene hacer más entrevistas en cada una y ahorrar viajes. El cálculo está en [[cuantos-manzana|entrevistas por manzana]], con una calculadora para otros precios.

Un diseño no se juzga por una sola encuesta, porque uno malo puede acertar por azar. Por eso la última figura repite la encuesta mil veces.

## Señal de aprendizaje
Si cambia el costo de llegar o el parecido entre vecinos, anticipas si el mejor diseño lleva más o menos manzanas.

## Gemelo
### Costo alto por manzana
Llegar a una manzana cuesta nueve veces lo que cuesta una entrevista, y la correlación entre vecinos es 0.05. ¿Cuántos hogares por manzana conviene entrevistar?
:::respuesta 13.08 0.6
Sí, cerca de 13.
:::
:::si 171
Falta la raíz.
:::
:::si 0.69
Pusiste la correlación arriba. Va $(1-\rho)/\rho$.
:::
:::pista
$b=\sqrt{\frac{c_1}{c_2}\cdot\frac{1-\rho}{\rho}}$.
:::
:::solución
$\sqrt{9\times0.95/0.05}=\sqrt{171}\approx13.1$.
:::
