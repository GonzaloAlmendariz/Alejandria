---
en: operating leverage
simbolos: ["M", "F"]
alias: [apalancamiento operativo, operating leverage, palanca operativa, costos fijos altos, grado de apalancamiento]
preguntas: ["Si las ventas caen 10 %, ¿cuánto cae la ganancia?", "¿Me conviene personal fijo o contratar por encargo?"]
respuesta: "Dice cuántas veces más se mueve la ganancia que las ventas. Con muchos gastos fijos, una caída chica de las ventas se lleva casi toda la ganancia."
formula: |
  $$\text{veces}=\frac{\n{1}{M}}{\n{2}{M}-\n{3}{F}}$$
  1 arriba | lo que dejan todas las ventas
  2 abajo | lo mismo
  3 abajo | gastos que se pagan igual
  lee | las veces son el margen total entre el margen total menos los gastos fijos.
figura: palanca-operativa
confunde:
  - [punto-equilibrio, "**\"Si las ventas bajan 10 %, la ganancia baja 10 %.\"** Es falso. Los gastos fijos no bajan, así que la ganancia cae más. El punto de equilibrio dice en qué momento llega a cero."]
---
## La idea
Las ventas bajan y el alquiler sigue igual. **Por eso la ganancia se mueve más que las ventas, para abajo y para arriba.**

$M$ es el margen total: ventas menos los costos que cambian con cada venta. $F$ son los gastos fijos. Lo que queda abajo, $M-F$, es la ganancia.

Si el resultado es 6, un cambio de 1 % en las ventas mueve la ganancia 6 %.

**Es una decisión, no un destino.** Contratar por encargo en lugar de tener planilla baja los fijos y sube el costo de cada trabajo. En un buen año se gana menos. En uno malo se pierde menos.

## Un ejemplo resuelto
Datos inventados, en miles de soles. Una consultora vende 100, gasta 40 que dependen del trabajo y 50 fijos:
:::anota
$$\frac{\n{1}{60}}{\n{2}{60}-\n{3}{50}}=6$$
1 arriba | 100 menos 40
2 abajo | el mismo margen
3 abajo | planilla y oficina
:::
La ganancia es 10. Si las ventas caen 10 %, el margen baja a 54 y la ganancia, a 4. Cayó 60 %.

Si vendiera 10 % más, ganaría 16.

## Problemas
### Cuántas veces
El margen total es de 200 mil soles y los gastos fijos, de 150 mil. ¿Cuántas veces más se mueve la ganancia que las ventas?
:::respuesta 4
Correcto.
:::
:::si 0.25
Dividiste al revés: es la ganancia entre el margen.
:::
:::si 1.33
Dividiste entre los gastos fijos. Va la ganancia.
:::
:::pista
La ganancia es 50.
:::
:::solución
$200/50=4$.
:::
### Año con más ventas
La ganancia se mueve 4 veces lo que las ventas. Las ventas suben 5 %. ¿Cuánto por ciento sube la ganancia?
:::respuesta 20
Correcto.
:::
:::si 5
Así sería sin gastos fijos.
:::
:::si 1.25
Dividiste. La ganancia se mueve más, no menos.
:::
:::pista
Multiplica.
:::
:::solución
$4\cdot5=20\,\%$.
:::
### Planilla o por encargo
Dos consultoras venden y ganan lo mismo. Una tiene planilla y la otra contrata por encargo. El próximo año nadie sabe si habrá trabajo. ¿Cuál arriesga más?
:::opciones
- La de planilla :: Correcto. Si faltan encargos, sigue pagando. Si sobran, también gana más.
- La que contrata por encargo :: Si no hay trabajo, no contrata. Su gasto baja con las ventas.
- Las dos igual, porque ganan lo mismo :: Ganan lo mismo con las ventas de hoy. Con otras, no.
:::
:::pista
¿Qué gasto sigue si no llega ningún encargo?
:::
:::solución
La primera. Por eso muchas combinan un equipo fijo chico con contratos por encargo.
:::

## Cuándo no vale
- **Cambios grandes.** Si las ventas se duplican, hacen falta más oficina y más personal, y los fijos suben.
- **Cerca de cero.** Con una ganancia muy chica el número se vuelve enorme y no dice nada.
- **Cambia con las ventas.** Al vender más, las veces bajan. Se calcula de nuevo cada año.

## Para el informe
:::anota
"Con la planilla actual, {1:10 % menos de ventas quitaría 60 % de la ganancia}. {2:Contratar por encargo lo reduciría}."
1 arriba | en consecuencias, no en veces
2 abajo | la alternativa
:::

## Dónde leerlo
- Lumen Learning, <a href="https://courses.lumenlearning.com/wm-managerialaccounting/chapter/operating-leverage/" target="_blank" rel="noreferrer">Operating Leverage</a>, de Joseph Cooke, en inglés y con licencia abierta. La fórmula y un caso.
