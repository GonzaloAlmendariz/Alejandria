---
en: year-end spending surge
simbolos: ["s", "k"]
alias: [gasto de fin de año, year-end spending, gastar para no perder el presupuesto, compras de diciembre, presupuesto que vence]
preguntas: ["¿Por qué se gasta tanto en diciembre?", "¿El gasto apurado es peor?"]
respuesta: "Compara la última semana con una semana promedio del resto del año. En Estados Unidos fue casi cinco veces, y los proyectos firmados ahí salieron peor."
formula: |
  $$\text{veces}=\frac{\n{1}{s}}{\n{2}{(1-s)/k}}$$
  1 arriba | parte del gasto en el último tramo
  2 abajo | gasto promedio en los otros tramos
  lee | las veces son la parte gastada en el último tramo, entre el promedio de los otros k tramos.
figura: gasto-diciembre
confunde:
  - [avance-presupuesto, "Dice cuánto se gastó en el año. Este dice cuándo. Se puede llegar a 100 % con un ritmo parejo o en la última semana."]
---
## La idea
Una oficina guarda dinero todo el año, por si surge algo. En diciembre lo que no se gasta se devuelve. **Entonces se compra lo que se pueda recibir antes del 31.**

$s$ es la parte del gasto del año que cae en el último tramo, una semana o un mes. $k$ es cuántos tramos tiene el resto del año: 51 semanas u 11 meses. Si el gasto fuera parejo, el resultado sería 1.

Liebman y Mahoney miraron las compras del gobierno de Estados Unidos. En la última semana cayó 8.7 % del gasto del año. **Los proyectos informáticos firmados esa semana tuvieron entre 2 y 6 veces más riesgo de una mala calificación.** Una entidad que podía pasar el dinero al año siguiente no mostró ese problema.

## Un ejemplo resuelto
Con la cifra del estudio, la última de 52 semanas:
:::anota
$$\frac{\n{1}{0.087}}{\n{2}{(1-0.087)/51}}=4.9$$
1 arriba | última semana
2 abajo | una semana promedio, 1.8 %
:::
Se gastó casi cinco veces lo de una semana común.

En un programa peruano inventado, diciembre lleva 33 % del gasto. Los otros once meses promedian 6.1 %, así que **diciembre vale 5.4 meses.** Antes de criticarlo se separan los sueldos y las obras que ya venían, y se miran solo las compras nuevas.

## Problemas
### Diciembre
Una entidad gastó en diciembre 45 % de su presupuesto. ¿Cuántas veces es eso un mes promedio del resto del año?
:::respuesta 9
Correcto.
:::
:::si 5.4
Dividiste entre un doceavo del año, que incluye diciembre.
:::
:::pista
¿Cuánto toca por mes en los otros once?
:::
:::solución
$0.55/11=0.05$, y $0.45/0.05=9$.
:::
### Ritmo parejo
Un programa gasta 12 % en diciembre. ¿Cuántas veces es un mes promedio de los otros once?
:::respuesta 1.5
Correcto.
:::
:::si 1.44
Comparaste con un doceavo del año, que incluye diciembre.
:::
:::pista
$(1-0.12)/11$.
:::
:::solución
$0.88/11=0.08$, y $0.12/0.08=1.5$.
:::
### Qué proponer
Una entidad compra en diciembre equipos que nadie pidió, para no devolver el dinero. ¿Qué ataca la causa?
:::opciones
- Dejar pasar una parte al año siguiente :: Correcto. Si el dinero no vence, no hay apuro.
- Prohibir comprar en diciembre :: El apuro se mueve a noviembre.
- Premiar a quien llegue a 100 % :: Es justo lo que empuja a comprar cualquier cosa.
:::
:::pista
¿Por qué compran lo que no necesitan?
:::
:::solución
La primera. Si la norma no lo permite, sirve revisar en agosto lo que no se va a usar y pasarlo a otra oficina.
:::

## Cuándo no vale
- **Gasto que toca a fin de año.** Aguinaldos y campañas escolares tienen su fecha.
- **Pagos de trabajos anteriores.** La obra se hizo en junio y se registró en diciembre.
- **Comparar calidad con pocos casos.** Que los proyectos de diciembre salgan peor puede deberse a que son otro tipo de proyecto.

## Para el informe
:::anota
"Diciembre concentró {1:33 % del gasto, 5.4 veces un mes promedio}. {2:La cifra excluye sueldos y pagos de obras anteriores}."
1 arriba | cuánto y contra qué
2 abajo | qué se dejó fuera
:::

## Dónde leerlo
- Liebman y Mahoney (2017), <a href="https://www.nber.org/digest/mar14/w19481.html" target="_blank" rel="noreferrer">Do Expiring Budgets Lead to Wasteful Year-End Spending?</a>, en inglés. Se leyó el resumen del NBER.
