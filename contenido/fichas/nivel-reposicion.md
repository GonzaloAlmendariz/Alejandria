---
en: reorder point, safety stock
simbolos: ["d", "L", "z", "s"]
alias: [punto de reorden, stock de seguridad, safety stock, reorder point, existencias de reserva, desabastecimiento, quiebre de stock]
preguntas: ["¿Cuándo vuelvo a pedir para no quedarme sin producto?", "¿Cuánto guardo de reserva?"]
respuesta: "Se pide cuando queda lo que se usará hasta que llegue el pedido, más una reserva por si se usa más de lo normal."
formula: |
  $$\text{pedir}=\n{1}{d}\cdot\n{2}{L}+\n{3}{z}\cdot\n{4}{s}\cdot\sqrt{L}$$
  1 abajo | lo que se usa en un día
  2 arriba | días que tarda en llegar
  3 abajo | seguridad que se quiere
  4 arriba | cuánto varía un día
  lee | se pide cuando queda lo de un día por los días de espera, más la zeta, por la desviación de un día, por la raíz de los días.
figura: nivel-reposicion
confunde:
  - [pedido-optimo, "Dice cuánto pedir cada vez. Esta ficha dice cuándo."]
  - [cuanto-pedir, "Es para algo que se compra una sola vez, como panetones. Aquí se vuelve a pedir."]
---
## La idea
Una posta pide vacunas y tardan nueve días. Si espera a que se acaben, pasa nueve días sin ninguna. **Se pide antes, cuando queda justo lo que se usará en la espera.**

Eso es $d\cdot L$: uso diario por días de demora. Pero la mitad de las veces se usará más que el promedio. Por eso se agrega una reserva.

$s$ es la desviación estándar del uso de un día. En $L$ días la variación crece con la raíz de $L$, porque unos días altos se compensan con otros bajos. $z$ fija la seguridad: 1.65 para que alcance en 95 de cada 100 pedidos.

## Un ejemplo resuelto
Datos inventados. Se usan 20 dosis al día, con desviación de 8, y el pedido tarda 9 días:
:::anota
$$\n{1}{20}\cdot\n{2}{9}+\n{3}{1.65}\cdot\n{4}{8}\cdot\sqrt{9}=219.6$$
1 abajo | dosis por día
2 arriba | días de espera
3 abajo | alcanza en 95 % de los pedidos
4 arriba | desviación de un día
:::
Se pide cuando quedan 220 dosis: 180 para la espera y 40 de reserva.

Subir la seguridad a 99 % exige $z=2.33$ y 56 de reserva. Los últimos puntos son los más caros.

## Problemas
### Con reserva dada
Se usan 10 cajas al día. El pedido tarda 4 días y se quiere una reserva de 15 cajas. ¿Con cuántas se pide?
:::respuesta 55
Correcto.
:::
:::si 40
Falta la reserva.
:::
:::si 100
Multiplicaste la reserva por los días. Es una sola para toda la espera.
:::
:::pista
Uso durante la espera, más la reserva.
:::
:::solución
$10\cdot4+15=55$.
:::
### Tamaño de la reserva
El uso de un día tiene desviación 10. El pedido tarda 16 días y se usa $z=1.65$. ¿De cuánto es la reserva?
:::respuesta 66
Correcto.
:::
:::si 264
Multiplicaste por 16. La variación crece con la raíz de los días.
:::
:::si 16.5
Es la reserva para un solo día.
:::
:::pista
La raíz de 16 es 4.
:::
:::solución
$1.65\cdot10\cdot4=66$.
:::
### Significado de 95 %
La reserva se calculó para 95 %. ¿Qué significa?
:::opciones
- En 95 de cada 100 pedidos, el producto alcanza hasta que llega :: Correcto. En los otros cinco se acaba antes.
- Se atiende a 95 de cada 100 personas :: Suele ser más. Aunque se acabe el último día, casi todos fueron atendidos.
- Se acaba 5 % de los días del año :: Depende de cuántos pedidos se hacen al año.
:::
:::pista
¿Qué se cuenta: días, personas o pedidos?
:::
:::solución
La primera. Son dos medidas distintas de servicio. Hay que decir cuál se usa.
:::

## Cuándo no vale
- **Si la demora varía,** hace falta más reserva. Un proveedor que tarda entre 5 y 30 días rompe esta cuenta.
- **Si el uso cambia con la época,** como los antigripales, un solo nivel falla en invierno y desperdicia en verano.
- **Si un día alto anuncia otro,** como en un brote, no se compensan y la raíz se queda corta.
- **Si quedarse sin producto cuesta vidas,** la seguridad la decide un médico, no el almacén.

## Para el informe
:::anota
"Se pedirá al llegar a 220 dosis. {1:Alcanza en 95 de cada 100 pedidos} {2:si el proveedor cumple los nueve días}."
1 arriba | seguridad, en palabras
2 abajo | el supuesto que más falla
:::

## Dónde leerlo
- MIT OpenCourseWare, <a href="https://ocw.mit.edu/courses/esd-260j-logistics-systems-fall-2006/8b53c45fd26ffff706d815131e8d177e_lect11.pdf" target="_blank" rel="noreferrer">Logistics Systems, clase 11</a>, en inglés. La fórmula y las dos medidas de servicio.
- Wikipedia, <a href="https://en.wikipedia.org/wiki/Safety_stock" target="_blank" rel="noreferrer">Safety stock</a>, en inglés. Críticas a la fórmula.
