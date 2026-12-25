---
en: economic order quantity, EOQ
simbolos: ["D", "K", "h"]
alias: [cantidad económica de pedido, economic order quantity, EOQ, tamaño de pedido, inventario, almacén, cada cuánto comprar]
preguntas: ["¿Cuánto conviene pedir cada vez?", "¿Cada cuánto conviene reponer el almacén?"]
respuesta: "Es la cantidad que equilibra dos costos: pedir muchas veces y guardar mucho. Con pedidos grandes se gasta en almacén; con pedidos chicos, en trámites y fletes."
formula: |
  $$Q=\sqrt{\frac{2\cdot\n{1}{D}\cdot\n{2}{K}}{\n{3}{h}}}$$
  1 arriba | lo que se usa en un año
  2 arriba | lo que cuesta hacer un pedido
  3 abajo | lo que cuesta guardar una unidad un año
  lee | la cantidad es la raíz de dos veces el uso anual por el costo de pedir, entre el costo de guardar.
figura: pedido-optimo
confunde:
  - [cuanto-pedir, "Esa es para lo que se vende una sola vez, como un pan de Navidad. Aquí se repone todo el año."]
  - [minimo, "**\"Conviene pedir mucho de una vez, para pagar un solo flete.\"** Es falso. Se ahorra en flete y se gasta en almacén. Hay un punto donde la suma es la menor."]
---
## La idea
Un comedor usa arroz todo el año. Si pide un saco por día, paga el flete muchas veces. Si pide para un año entero, paga uno solo y necesita un almacén enorme, con dinero detenido y riesgo de gorgojo.

- $D$ | **uso** | sacos al año |
- $K$ | **pedir** | flete y trámite de cada pedido, sin importar el tamaño |
- $h$ | **guardar** | lo que cuesta tener un saco un año |

Al agrandar el pedido, un costo baja y el otro sube. **La suma es menor justo donde los dos son iguales.** De ahí sale la raíz.

**La raíz trae dos sorpresas:**

1. Si el uso se cuadruplica, el pedido solo se duplica.
1. Equivocarse cuesta poco. Pedir el doble de lo ideal encarece todo 25 %. Pedir 20 % de más, menos de 2 %.

## Un ejemplo resuelto
Datos inventados. Se usan 1200 sacos al año, cada pedido cuesta 50 soles y guardar un saco un año, 3:
:::anota
$$\sqrt{\frac{2\cdot\n{1}{1200}\cdot\n{2}{50}}{\n{3}{3}}}=200$$
1 arriba | sacos al año
2 arriba | soles por pedido
3 abajo | soles por saco guardado un año
:::
Son 6 pedidos al año, uno cada dos meses. Cuestan 300 soles, y guardar cuesta otros 300: en promedio hay 100 sacos en el almacén.

Con pedidos de 400 sacos se pagaría 150 en pedidos y 600 en almacén. Son 750 en vez de 600.

## Problemas
### Tamaño del pedido
Se usan 800 cajas al año, cada pedido cuesta 25 soles y guardar una caja un año cuesta 4. ¿Cuántas cajas conviene pedir cada vez?
:::respuesta 100
Correcto.
:::
:::si 10000
Falta la raíz.
:::
:::si 70.7
Falta el 2 dentro de la raíz.
:::
:::pista
$2\cdot800\cdot25/4$, y luego la raíz.
:::
:::solución
$\sqrt{10\,000}=100$.
:::
### Cuatro veces más uso
El comedor crece y usa cuatro veces más arroz. Lo demás sigue igual. ¿Por cuánto se multiplica el pedido ideal?
:::respuesta 2
Correcto.
:::
:::si 4
El uso está dentro de la raíz.
:::
:::si 1
Sí cambia, porque ahora se paga más veces el pedido.
:::
:::pista
$\sqrt4$.
:::
:::solución
$\sqrt4=2$. Por eso un almacén central necesita menos espacio que cuatro separados.
:::
### Medicina que vence
La cuenta dice pedir para ocho meses. La medicina vence a los seis. ¿Qué se hace?
:::opciones
- Pedir como máximo lo que se usará antes de que venza :: Correcto. La fórmula no sabe de vencimientos. Ese límite manda.
- Pedir para ocho meses, porque es lo óptimo :: Se botaría una parte.
- Usar la mitad de lo que diga la fórmula :: Podría ser poco o mucho. El límite es el vencimiento.
:::
:::pista
¿Qué costo no está en la fórmula?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el uso cambia mucho de un mes a otro,** hace falta además una reserva para no quedarse sin nada.
- **Si hay descuento por cantidad,** se compara el costo total en cada tramo.
- **Si el pedido tarda en llegar,** se decide también cuándo pedir, no solo cuánto.
- **Lo difícil es saber cuánto cuesta guardar.** Incluye el dinero detenido, no solo el alquiler.

## Para el informe
:::anota
"Conviene pedir unos 200 sacos cada dos meses. {1:Entre 150 y 270 el costo casi no cambia}, {2:así que se puede ajustar al camión}."
1 arriba | menos de 5 % más caro
2 abajo | la decisión práctica
:::

## Dónde leerlo
- MIT, curso de operaciones, <a href="https://dspace.mit.edu/bitstream/handle/1721.1/71720/15-762j-spring-2005/contents/recitations/eoq_review.pdf" target="_blank" rel="noreferrer">EOQ review</a>, en inglés. Los supuestos, la fórmula y un ejemplo con muebles.
- Universidad de Iowa, <a href="https://user.engineering.uiowa.edu/~dbricker/Lecture_Slides/EOQ_Model.pdf" target="_blank" rel="noreferrer">EOQ model</a>, en inglés. Una tabla del costo con cantidades distintas de la ideal.
