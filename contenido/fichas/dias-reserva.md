---
en: cash buffer days, days cash on hand
simbolos: ["R", "E"]
alias: [cash buffer days, colchón de efectivo, reserva de efectivo, meses de reserva, días de caja, runway]
preguntas: ["¿Cuánto tiempo aguanta la organización si deja de cobrar?", "¿Cuánta reserva debería tener?"]
respuesta: "Es el saldo disponible entre lo que sale en un día. Dice cuántos días se podría seguir pagando si no entrara nada más."
formula: |
  $$\text{días}=\frac{\n{1}{R}}{\n{2}{E}}$$
  1 arriba | dinero que se puede usar
  2 abajo | lo que se paga en un día
  lee | los días de reserva son el saldo entre lo que sale por día.
figura: dias-reserva
confunde:
  - [ciclo-caja, "Cuenta los días que el dinero tarda en volver. Aquí, los que alcanza si no vuelve."]
---
## La idea
Un donante se atrasa, un cliente no paga o una pandemia cierra el local. **La primera pregunta es cuántos días hay para resolverlo.**

$R$ es el saldo que se puede usar para cualquier cosa. $E$ es lo que sale en un día normal: el gasto de un mes entre 30.

**La mitad de los negocios tiene poco.** En 597 000 negocios pequeños de Estados Unidos, la mitad no llegaba a 27 días. En restaurantes, a 16. Es una referencia de otro país y de 2015, no una meta.

La reserva que conviene depende de cuánto varían los ingresos y de cuánto tarda en llegar otro.

## Un ejemplo resuelto
Datos inventados. Una organización tiene 45 000 soles libres y paga 45 000 al mes, que son 1500 al día:
:::anota
$$\frac{\n{1}{45\,000}}{\n{2}{1500}}=30$$
1 arriba | sin contar fondos de proyectos
2 abajo | gasto del mes entre 30
:::
Tiene 30 días. Si su principal donante suele atrasarse 60, le faltan otros 45 000 soles o un acuerdo de adelanto.

## Problemas
### Días de una escuela
Una escuela tiene 84 000 soles y paga 63 000 al mes, de 30 días. ¿Para cuántos días le alcanza?
:::respuesta 40
Correcto.
:::
:::si 1.33
Son meses. Falta pasarlos a días.
:::
:::si 22.5
Dividiste al revés: es el gasto del mes en relación con el saldo.
:::
:::pista
Paga 2100 al día.
:::
:::solución
$84\,000/2100=40$.
:::
### Dinero con destino
Una ONG tiene 300 mil soles en el banco. De ellos, 240 mil son de un proyecto y no puede usarlos en otra cosa. Gasta 2 mil al día. ¿Cuántos días de reserva tiene?
:::respuesta 30
Correcto.
:::
:::si 150
Contaste el dinero del proyecto. Usarlo para la oficina sería incumplir el convenio.
:::
:::pista
¿Cuánto puede usar libremente?
:::
:::solución
$60/2=30$.
:::
### Saldo de qué día
Los sueldos se pagan el último día del mes. ¿Qué saldo conviene mirar para saber si la reserva alcanza?
:::opciones
- El más bajo del mes, después de pagar sueldos :: Correcto. Si alcanza ese día, alcanza los demás.
- El promedio del mes :: El promedio incluye días en que los sueldos aún no se pagan.
- El del primer día en que cobra :: Es el mejor momento. Oculta el peor.
:::
:::pista
¿En qué momento hay menos dinero?
:::
:::solución
La primera. Con saldos de cada día se ve en qué fecha falta.
:::

## Cuándo no vale
- **No todo gasto sigue igual en una emergencia.** Algunos se detienen y otros aumentan.
- **Un crédito aprobado no es saldo.** El banco puede retirarlo justo cuando todos lo piden.
- **Más no siempre es mejor.** Una reserva de años deja de financiar lo que la organización existe para hacer.

## Para el informe
:::anota
"La organización tiene {1:30 días de reserva libre}. {2:Su donante principal se atrasó 60 el año pasado}."
1 arriba | sin fondos de proyectos
2 abajo | contra qué se compara
:::

## Dónde leerlo
- JPMorgan Chase Institute (2016), <a href="https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/report-cash-flows-balances-and-buffer-days" target="_blank" rel="noreferrer">Cash is King: Flows, Balances, and Buffer Days</a>, en inglés. Días de reserva por rubro.
