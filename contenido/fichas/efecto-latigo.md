---
en: bullwhip effect
simbolos: ["L", "m"]
alias: [bullwhip, cadena de suministro, pedidos inestables, amplificación de la demanda, efecto Forrester]
preguntas: ["Las ventas son parejas. ¿Por qué los pedidos saltan tanto?", "¿Por qué el proveedor recibe pedidos tan distintos cada mes?"]
respuesta: "Quien pide corrige su pronóstico y también su reserva, así que un cambio pequeño en las ventas se vuelve un cambio mayor en el pedido."
formula: |
  $$\text{veces}=\left(1+\frac{\n{1}{L}}{\n{2}{m}}\right)^2+\left(\frac{L}{m}\right)^2$$
  1 arriba | meses que tarda en llegar el pedido
  2 abajo | meses que se promedian para pronosticar
  lee | la varianza de los pedidos es la de las ventas multiplicada por este número, que siempre pasa de uno.
figura: efecto-latigo
confunde:
  - [nivel-reposicion, "**\"El pedido subió 40 %, así que el público compra 40 % más.\"** Es falso. Una parte del salto es de la tienda, que está llenando su reserva."]
---
## La idea
Una tienda vende 100, 104, 98, 110. Su proveedor recibe pedidos de 100, 130, 70, 145. La fábrica recibe algo todavía más movido. **El público no cambió. Cambiaron los pedidos.**

Pasa sin que nadie haga nada absurdo:

1. Las ventas suben un poco este mes.
1. La tienda sube su pronóstico.
1. Como el pedido tarda $L$ meses, tiene que cubrir **todos esos meses** con el pronóstico nuevo.
1. Pide lo que vendió, más todo ese ajuste. El mes siguiente corrige hacia abajo.

$m$ es cuántos meses de ventas promedia para pronosticar. Con pocos meses, el pronóstico salta con cada dato.

**Se calma con tres cosas:** entregas más rápidas, promedios más largos y que el proveedor vea la venta al público en vez de adivinarla por los pedidos.

## Un ejemplo resuelto
El pedido tarda 2 meses y se pronostica con los últimos 4:
:::anota
$$\left(1+\n{1}{\tfrac{2}{4}}\right)^2+\left(\tfrac{2}{4}\right)^2=\n{2}{2.5}$$
1 arriba | dos meses de espera entre cuatro de historia
2 abajo | la varianza se multiplica por esto
:::
La desviación crece $\sqrt{2.5}\approx1.6$ veces. Si las ventas se mueven 10 cajas alrededor de su promedio, **los pedidos se mueven 16.**

Con doce meses de historia, el mismo número baja a 1.4. La venta no cambió: cambió la regla para pedir.

## Problemas
### Tres meses de espera
El pedido tarda 3 meses y se promedian 3 meses de ventas. ¿Por cuánto se multiplica la varianza?
:::respuesta 5
Correcto.
:::
:::si 4
Falta sumar el segundo término, el de la corrección que viene después.
:::
:::pista
¿Cuánto da un cociente de 3 entre 3?
:::
:::solución
$(1+1)^2+1^2=5$.
:::
### Entrega más rápida
Con 4 meses de historia, el pedido tardaba 4 meses y ahora tarda 1. El número era 5. ¿Cuánto es ahora?
:::respuesta 1.625
Correcto.
:::
:::si 1.25
Dividiste 5 entre 4. La espera entra al cuadrado.
:::
:::pista
Pon 1 donde iba 4, arriba.
:::
:::solución
$(1+0.25)^2+0.25^2=1.5625+0.0625=1.625$.
:::
### Pedidos de una fábrica
Una fábrica ve que sus pedidos suben y bajan mucho y quiere comprar otra máquina para los meses altos. ¿Qué conviene mirar primero?
:::opciones
- La venta al público de sus clientes :: Correcto. Si es pareja, la fábrica está siguiendo un movimiento que nace de cómo se pide.
- El mes con el pedido más alto :: Es el mes más exagerado de todos.
- El promedio de los pedidos :: El promedio dice cuánto, no por qué saltan.
:::
:::pista
¿Quién compra de verdad al final?
:::
:::solución
La primera. Con la venta final se separa el movimiento real del que agregan las reglas para pedir.
:::

## Cuándo no vale
- **La fórmula es del caso más simple:** ventas sin tendencia ni temporada, espera fija y una tienda que pide cada mes.
- **Hay otras causas.** Descuentos por cantidad, promociones y pedir de más cuando se teme que falte.
- **Si las ventas suben de verdad.** Entonces el pedido mayor es correcto.

## Para el informe
:::anota
"Los pedidos varían {1:2.5 veces lo que varían las ventas}. Se explica por {2:una espera de 2 meses y un pronóstico de 4}, no por el público."
1 arriba | comparación de varianzas
2 abajo | lo que sí se puede cambiar
:::

## Dónde leerlo
- Chen, Drezner, Ryan y Simchi-Levi (2000), <a href="https://econpapers.repec.org/RePEc:inm:ormnsc:v:46:y:2000:i:3:p:436-443" target="_blank" rel="noreferrer">Quantifying the Bullwhip Effect</a>, en inglés. Se leyó el resumen. La fórmula de esta ficha se volvió a deducir para el caso más simple.
