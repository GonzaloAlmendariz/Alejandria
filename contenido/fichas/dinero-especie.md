---
en: cash, vouchers or food assistance
simbolos: ["v", "c"]
alias: [dinero o alimentos, transferencia en especie, vales de alimentos, canasta de víveres, bono o canasta, cash transfers, food vouchers, in-kind transfers, cash versus food]
preguntas: ["¿Es mejor dar dinero o alimentos?", "¿Cuánto cuesta entregar una canasta frente a un bono?"]
respuesta: "Donde hay mercados que funcionan, el dinero y los vales logran casi lo mismo que los alimentos y cuestan mucho menos de entregar."
formula: |
  $$\text{llega}=\frac{\n{1}{v}}{\n{2}{c}}$$
  1 arriba | lo que vale lo que recibe la familia
  2 abajo | lo que cuesta dárselo, con todo
  lee | la parte que llega es lo que recibe la familia entre lo que cuesta entregárselo.
figura: dinero-especie
confunde:
  - [funciona-transferencias, "Esa reúne lo que se sabe de dar dinero. Esta compara el dinero con dar vales o alimentos."]
  - [costo-efectividad, "**\"La canasta logra más calorías, así que es la mejor.\"** Es falso que baste. Falta cuánto cuesta cada una. La otra ficha explica esa división."]
---
## La idea
Una municipalidad tiene dinero para ayudar a familias que comen poco. Puede dar una canasta, un vale para la tienda o efectivo. Se suele elegir la canasta por miedo a que el dinero se gaste mal.

En 2011 se comparó en Ecuador. El Programa Mundial de Alimentos sorteó 80 barrios de siete ciudades. Durante seis meses, cada familia recibió 40 dólares al mes en una de las tres formas. Otros barrios no recibieron nada.

| Frente a no recibir | Alimentos | Vale | Efectivo |
|:--|--:|--:|--:|
| Calorías por persona | +21 % | +18 % | +12 % |
| Variedad de la comida, en puntos de un índice | +2.4 | +3.1 | +2.6 |
| Costo total de entregar 40 dólares | 58.22 | 43.27 | 42.99 |

Los porcentajes de calorías son aproximados. Las tres formas mejoraron cuánto y qué comieron. Con alimentos subieron más las calorías. Con el vale, la variedad.

**La diferencia grande está en el costo.** Comprar, guardar y repartir arroz sale caro. Se comparan dos cosas:

- $v$: **lo que vale lo que recibe la familia.**
- $c$: **lo que cuesta entregarlo,** con compra, transporte y personal.

:::anota
$$\frac{\n{1}{40}}{\n{2}{58.22}}=0.69\qquad\frac{\n{1}{40}}{\n{3}{42.99}}=0.93$$
1 arriba | lo que recibe la familia
2 abajo | con alimentos
3 abajo | con efectivo
:::
De cada dólar gastado, llegan 69 centavos con alimentos y 93 con efectivo.

**Qué preferían.** Quienes recibieron efectivo fueron los más conformes: el 77 % quería seguir igual. Con alimentos, el 55 %.

## Un ejemplo resuelto
Un distrito inventado tiene 600 000 soles y quiere dar 100 al mes durante seis meses.

| Forma | Costo por entrega de 100 | Familias |
|:--|--:|--:|
| Canasta | 146 | 684 |
| Efectivo | 107 | **934** |

Con el mismo dinero, el efectivo llega a 250 familias más.

**Antes de decidir se revisan tres cosas:**

1. **¿Hay dónde comprar?** Si la tienda más cercana está a cuatro horas, el dinero no se convierte en comida.
2. **¿Subirán los precios?** Con pocos comerciantes y mucha gente comprando a la vez, pueden subir.
3. **¿Cómo se cobra?** Quien no tiene cuenta ni documento queda fuera.

## Problemas
### Cuánto llega
Entregar una canasta que vale 30 soles cuesta 48 en total. ¿Qué parte del gasto llega a la familia?
:::respuesta 0.625
Correcto.
:::
:::si 1.6
Es la división al revés: lo que se gasta por cada sol que llega.
:::
:::si 0.375
Esa es la parte que se queda en el camino.
:::
:::pista
$v/c$.
:::
:::solución
$30/48=0.625$.
:::
### Familias que se alcanzan
Hay 60 000 soles. Entregar un vale cuesta 50 soles y una canasta, 60. ¿Cuántas familias más se atienden con vales?
:::respuesta 200
Correcto.
:::
:::si 1200
Son todas las que se atienden con vales. Falta restar las de la canasta.
:::
:::si 6000
Dividiste todo entre la diferencia de costos.
:::
:::pista
Calcula cuántas familias alcanza cada forma.
:::
:::solución
$60\,000/50-60\,000/60=1200-1000=200$.
:::
### Una comunidad aislada
Una inundación cortó la carretera de una comunidad. La única tienda está vacía. ¿Qué se entrega?
:::opciones
- Alimentos, y se pasa a efectivo cuando vuelvan los comerciantes :: Correcto. El dinero sirve donde hay algo que comprar.
- Efectivo, porque es lo más barato :: No hay qué comprar, y lo poco que haya subirá de precio.
- Vales para la tienda :: La tienda está vacía.
:::
:::pista
¿Qué puede comprar hoy esa familia?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Fueron ciudades con mercados que funcionan.** En el campo o en una emergencia el resultado puede cambiar.
- **Todas las familias recibieron charlas de nutrición.** No se sabe cuánto ayudaron.
- **Si se busca un alimento preciso,** como hierro para niños con anemia, el dinero no garantiza que se compre.
- **Fueron seis meses.** No dice qué pasa con una ayuda permanente.

## Para el informe
:::anota
"Con el mismo presupuesto, {1:el efectivo llegaría a 934 familias y la canasta a 684}. En Ecuador, {2:las dos mejoraron la alimentación}. {3:En los dos anexos sin tienda proponemos mantener la canasta}."
1 arriba | en familias, que es lo que se decide
2 abajo | hay evidencia, y de dónde
3 abajo | la excepción, con su motivo
:::

## Dónde leerlo
- Hidrobo y otros, 2014, <a href="https://surf.econ.uic.edu/wp-content/uploads/sites/882/2023/06/CashFoodVouchers_Hidroboetal.pdf" target="_blank" rel="noreferrer">Cash, food, or vouchers?</a>, en inglés. El experimento de Ecuador, con los costos de cada forma.
