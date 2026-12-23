---
orden: 6
titulo: Encargo de campo
capitulo: 6
fichas: [cuantos-manzana, deff]
linea: "Tienes 2400 soles y una ciudad por medir. Decide a cuántas manzanas ir y a cuántos hogares en cada una."
apuesta:
  p: "¿A cuántos soles del valor real va a quedar tu promedio, en lo típico?"
  unidad: soles
  rangos: []
---
Tienes que estimar el gasto promedio de La Ciudad con S/ 2400. Llegar a una manzana cuesta S/ 60 y cada encuesta S/ 15. Los precios son inventados.

Elige cuántas manzanas y cuántos hogares en cada una. También puedes repartir las manzanas por igual entre los cuatro distritos, que no cuesta más.

## Después
Más encuestas no es más precisión. Con vecinos mezclados, 6 manzanas de 22 hogares son 132 encuestas y un error de 1.91 soles. Con 20 manzanas de 4 son 80 encuestas y 1.09. Pagaste lo mismo.

Mientras más se parecen los vecinos, más conviene repartirse. Si no se parecen en nada, conviene quedarse y aprovechar el viaje. La cuenta que lo decide está en [[cuantos-manzana|cuántos por manzana]].

Y un diseño no se juzga por una sola encuesta. El malo puede acertar un día por suerte, por eso la última figura lo repite mil veces.

## Se nota que lo aprendiste cuando
Te cambian el precio de llegar, o cuánto se parecen los vecinos, y dices para qué lado se mueve el mejor diseño antes de calcular.

## Gemelo
### Llegar es caro
Llegar a una manzana cuesta nueve veces lo que cuesta una encuesta, y la correlación entre vecinos es 0.05. ¿Cuántos hogares por manzana conviene entrevistar?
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
