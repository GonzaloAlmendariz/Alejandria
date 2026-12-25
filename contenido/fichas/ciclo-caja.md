---
en: cash conversion cycle
simbolos: ["I", "C", "P"]
alias: [ciclo de conversión de efectivo, cash conversion cycle, ciclo de caja, días por cobrar, días de inventario, días por pagar, factoring]
preguntas: ["¿Cuánto tiempo pasa mi dinero en la calle?", "¿Cuánto dinero libero si cobro antes?"]
respuesta: "Son los días que pasan desde que se paga la mercadería hasta que se cobra la venta. Cuanto más largo, más dinero hace falta para trabajar."
formula: |
  $$\text{días}=\n{1}{I}+\n{2}{C}-\n{3}{P}$$
  1 abajo | que la mercadería espera en el almacén
  2 arriba | que tarda en pagar el cliente
  3 abajo | que da el proveedor para pagarle
  lee | los días son los del inventario, más los de cobrar, menos los de pagar.
figura: ciclo-caja
confunde:
  - [ley-little, "Usa la misma idea: lo que hay adentro es lo que entra por el tiempo que se queda. Allá son personas en una fila y aquí, soles."]
---
## La idea
Una tienda paga la mercadería, la guarda, la vende y espera el pago. **Mientras tanto, su dinero está inmovilizado.** El ciclo cuenta esos días.

$I$ son los días en el almacén, $C$ los que demora el cliente y $P$ los que concede el proveedor.

**Los días se vuelven soles** al multiplicarlos por lo que se gasta en un día. Ese es el dinero que hace falta para operar.

Puede salir negativo. Un supermercado cobra al momento y paga a los 60 días: sus proveedores lo financian.

## Un ejemplo resuelto
Datos inventados. Una distribuidora guarda la mercadería 45 días, cobra a los 30 y paga a los 35:
:::anota
$$\n{1}{45}+\n{2}{30}-\n{3}{35}=40$$
1 abajo | en el almacén
2 arriba | hasta que pagan los clientes
3 abajo | crédito del proveedor
:::
Con gastos de 10 000 soles al día, tiene $40\cdot10\,000=400\,000$ soles inmovilizados. Si cobrara diez días antes, liberaría 100 000 una sola vez, sin vender más.

## Problemas
### Días del ciclo
La mercadería espera 60 días. Los clientes pagan a los 45 y al proveedor se le paga a los 30. ¿Cuántos días dura el ciclo?
:::respuesta 75
Correcto.
:::
:::si 135
Sumaste el plazo del proveedor. Esos días el dinero lo pone él.
:::
:::si 15
Olvidaste los 60 días en el almacén.
:::
:::pista
El plazo del proveedor se resta.
:::
:::solución
$60+45-30=75$.
:::
### Dinero liberado
Una empresa gasta 5000 soles al día y acorta su ciclo de 40 a 32 días. ¿Cuántos soles libera?
:::respuesta 40000
Correcto.
:::
:::si 160000
Es lo que sigue inmovilizado con 32 días.
:::
:::pista
Son 8 días menos.
:::
:::solución
$8\cdot5000=40\,000$.
:::
### Los que pagan tarde
En mil empresas belgas, las que tardaban más en pagar a sus proveedores ganaban menos. ¿Pagar antes hace ganar más?
:::opciones
- No se sabe: quizá pagan tarde porque ganan poco :: Correcto. La flecha puede ir al revés.
- Sí, los datos lo muestran :: Muestran que van juntas. No dicen cuál causa a cuál.
- No, pagar tarde siempre conviene :: Tampoco sale de esos datos. Se pierden descuentos y confianza.
:::
:::pista
¿Qué hace una empresa a la que no le alcanza el dinero?
:::
:::solución
La primera. Se llama causalidad inversa, y el propio estudio la menciona.
:::

## Cuándo no vale
- **Un promedio esconde a los morosos.** Un cliente que nunca pagará no es cuestión de días.
- **Si las ventas son de temporada,** el promedio del año no muestra el mes en que falta.
- **Acortarlo cuesta.** Menos mercadería puede dejar sin producto: [[nivel-reposicion|nivel de reposición]].

## Para el informe
:::anota
"El dinero tarda 40 días en volver. {1:Cobrar diez días antes liberaría 100 000 soles}, {2:una sola vez}."
1 arriba | en soles
2 abajo | no se repite cada año
:::

## Dónde leerlo
- Deloof (2003), <a href="https://econpapers.repec.org/RePEc:bla:jbfnac:v:30:y:2003:i:3-4:p:573-588" target="_blank" rel="noreferrer">Does Working Capital Management Affect Profitability of Belgian Firms?</a>, en inglés. Son 1009 empresas entre 1992 y 1996. Se leyó el resumen.
