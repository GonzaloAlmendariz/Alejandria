---
en: profit versus cash flow, depreciation, accrual accounting
simbolos: ["G", "D", "C"]
alias: [flujo de caja, cash flow, depreciación, devengado, utilidad y caja, capital de trabajo, me falta liquidez, liquidez]
preguntas: ["¿Por qué gano dinero y no tengo para pagar?", "¿Cómo puede quebrar una empresa que gana?"]
respuesta: "La ganancia cuenta lo vendido, aunque no se haya cobrado. La caja cuenta lo que entró y salió. Una empresa puede ganar cada mes y quedarse sin dinero."
formula: |
  $$\text{caja}=\n{1}{G}+\n{2}{D}-\n{3}{C}$$
  1 abajo | ganancia del periodo
  2 arriba | gasto anotado que no se pagó ahora
  3 abajo | lo que creció la deuda de los clientes
  lee | el cambio de la caja es la ganancia, más la depreciación, menos lo que aumentó lo que falta cobrar.
figura: ganancia-caja
confunde:
  - [valor-presente, "Compara dinero de años distintos. Aquí se mira si alcanza para pagar este mes."]
  - [palanca-operativa, "Dice cómo cambia la ganancia con las ventas. Esta ficha dice cuándo se vuelve dinero."]
---
## La idea
Se entrega un estudio en marzo y se cobra en mayo. La contabilidad anota la venta en marzo. **El banco, en mayo.** Entre las dos fechas hay que pagar sueldos.

- $G$ | **ganancia** | ventas menos gastos del periodo, se hayan cobrado o no |
- $D$ | **depreciación** | la parte de un equipo que se anota como gasto cada año, aunque se pagó al comprarlo |
- $C$ | **por cobrar** | cuánto más deben los clientes que al empezar |

**Crecer empeora la caja al principio.** Cada encargo nuevo se paga antes de cobrarse. Quien crece rápido puede quebrar con ganancias.

## Un ejemplo resuelto
Datos inventados, en miles de soles. Una consultora empieza a vender 100 al mes, gasta 80 que paga al momento y cobra a los dos meses:

| Mes | Ganancia acumulada | Entra | Sale | En caja |
|:--|--:|--:|--:|--:|
| 1 | 20 | 0 | 80 | -80 |
| 2 | 40 | 0 | 80 | -160 |
| 3 | 60 | 100 | 80 | -140 |

Al segundo mes:
:::anota
$$\n{1}{40}+\n{2}{0}-\n{3}{200}=-160$$
1 abajo | dos meses de ganancia
2 arriba | no compró equipos
3 abajo | dos meses sin cobrar
:::
Necesita 160 mil soles para empezar. Desde el tercer mes junta 20 cada mes, y recién en el décimo vuelve a cero.

## Problemas
### Caja del año
La ganancia fue de 120 mil soles. La depreciación, 30 mil. Los clientes deben 90 mil más que hace un año. ¿Cuántos miles cambió la caja?
:::respuesta 60
Correcto.
:::
:::si 0
Restaste la depreciación. Es un gasto anotado que este año no se pagó, así que se suma.
:::
:::si 240
Sumaste lo que deben. Ese dinero todavía no entró.
:::
:::pista
¿Qué parte de la ganancia no ha entrado?
:::
:::solución
$120+30-90=60$.
:::
### Dinero para empezar
Un negocio nuevo venderá 50 mil soles al mes, con gastos de 40 mil que paga al momento. Cobra a los tres meses. ¿Cuántos miles necesita tener antes del primer cobro?
:::respuesta 120
Correcto.
:::
:::si 150
Es lo que le deberán los clientes. Lo que necesita son sus gastos.
:::
:::si 90
Restaste la ganancia, que tampoco ha cobrado.
:::
:::pista
Tres meses pagando sin cobrar.
:::
:::solución
$3\cdot40=120$.
:::
### Compra de una camioneta
Se compra al contado una camioneta de 100 mil soles que durará cinco años. Este año, ¿cuánto baja la caja y cuánto la ganancia?
:::opciones
- La caja 100 mil y la ganancia 20 mil :: Correcto. El pago es de hoy. El gasto se reparte en los cinco años.
- Las dos, 100 mil :: En la ganancia se anota solo la parte de este año.
- Las dos, 20 mil :: La camioneta se pagó completa.
:::
:::pista
¿Cuándo se paga y durante cuántos años se usa?
:::
:::solución
La primera. Los otros cuatro años baja la ganancia y la caja no.
:::

## Cuándo no vale
- **La cuenta corta deja cosas fuera.** Comprar mercadería, pagar deudas o pedir un préstamo también mueven la caja. Un estado completo los incluye.
- **Pagar tarde a los proveedores** mejora la caja este mes y no la ganancia.
- **En una entidad pública** se habla de devengado y girado. La idea es parecida, con reglas propias.

## Para el informe
:::anota
"El negocio gana 20 mil soles al mes y {1:necesita 160 mil para empezar}, porque {2:cobra a los dos meses}."
1 arriba | el peor momento de la caja
2 abajo | la razón
:::

## Dónde leerlo
- JPMorgan Chase Institute (2016), <a href="https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/report-cash-flows-balances-and-buffer-days" target="_blank" rel="noreferrer">Cash is King</a>, en inglés. Entradas, salidas y saldos de 597 000 negocios pequeños.
