---
en: capital rationing, profitability index
simbolos: ["V", "I"]
alias: [racionamiento de capital, profitability index, índice de rentabilidad, priorizar proyectos, cartera de proyectos, ordenar inversiones]
preguntas: ["¿Qué proyectos elijo si el dinero no alcanza para todos?", "¿Cómo se ordena una cartera de inversiones?"]
respuesta: "Se ordenan por lo que ganan por cada sol invertido, no por su ganancia total. Así el mismo presupuesto rinde más. Al final se prueban combinaciones que lo llenen."
formula: |
  $$\text{por sol}=\frac{\n{1}{V}}{\n{2}{I}}$$
  1 arriba | ganancia neta, en valor de hoy
  2 abajo | lo que se invierte
  lee | lo que rinde cada sol es la ganancia neta dividida entre lo invertido.
figura: presupuesto-limitado
confunde:
  - [costo-beneficio, "Dice si un proyecto conviene. Aquí todos convienen y no hay dinero para todos."]
  - [criterios-multiples, "**\"Primero va el que más gana.\"** Es falso si se lleva todo el presupuesto. Dos medianos pueden ganar más juntos."]
---
## La idea
Una región tiene diez proyectos buenos y dinero para cuatro. Ordenarlos por ganancia total favorece a los grandes. **La pregunta es cuánto rinde cada sol,** porque los soles son lo que falta.

- $V$ | **ganancia neta** | el [[valor-presente|valor presente]] de los beneficios menos los costos |
- $I$ | **inversión** | lo que sale del presupuesto escaso |

Se empieza por el que más rinde por sol y se sigue hasta que se acabe el dinero.

**Los proyectos no se parten.** Si al final sobra dinero y el siguiente no entra, conviene probar combinaciones. Con pocos proyectos se hace a mano.

## Un ejemplo resuelto
Datos inventados, en millones. Hay 100 para invertir:

| Proyecto | Invierte | Gana | Por sol |
|:--|--:|--:|--:|
| Hospital | 100 | 60 | 0.60 |
| Caminos | 50 | 40 | 0.80 |
| Agua | 50 | 35 | 0.70 |

El hospital gana más que cualquiera de los otros:
:::anota
$$\frac{\n{1}{60}}{\n{2}{100}}=0.60$$
1 arriba | gana
2 abajo | invierte
:::
Pero caminos y agua cuestan juntos lo mismo y ganan 75.

## Problemas
### Rendimiento por sol
Un proyecto invierte 30 millones y gana 12 netos. ¿Cuánto gana por cada sol?
:::respuesta 0.4
Correcto.
:::
:::si 2.5
Dividiste al revés.
:::
:::si 1.4
Le sumaste el sol invertido. La ganancia ya está neta.
:::
:::pista
Ganancia entre inversión.
:::
:::solución
$12/30=0.4$.
:::
### Mejor combinación
Hay 60 millones. A invierte 60 y gana 30. B invierte 30 y gana 18. C invierte 30 y gana 15. ¿Cuántos millones gana la mejor combinación?
:::respuesta 33
Correcto: B y C.
:::
:::si 30
Es A, el que más gana solo.
:::
:::si 63
Son los tres, y cuestan 120.
:::
:::pista
¿Qué se puede comprar con 60?
:::
:::solución
B y C cuestan 60 y ganan $18+15=33$.
:::
### Dinero que sobra
Hay 100. D cuesta 60 y rinde 0.80 por sol. E y F cuestan 50 cada uno y rinden 0.70 y 0.68. Se elige D y ya no entra otro. ¿Es lo mejor?
:::opciones
- No: E y F juntos ganan más y usan todo :: Correcto. D gana 48. E y F ganan 35 y 34, que suman 69.
- Sí, porque D rinde más por sol :: Rinde más, pero deja 40 sin usar.
- Sí, y los 40 se guardan :: Se podría, si el dinero no se pierde al cierre del año. Aun así gana menos.
:::
:::pista
Calcula cuánto gana cada opción en total.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si dos proyectos se reemplazan,** como dos rutas para el mismo puente, primero se elige uno.
- **Si un proyecto necesita a otro,** se evalúan juntos.
- **Si lo escaso es otra cosa,** como ingenieros o meses, se divide entre eso.
- **Las zonas pobres ganan menos en soles.** Un orden solo por rendimiento las deja al final. Se usan [[pesos-ingreso|pesos distributivos]] o un mínimo por zona.
- **Faltan varias cosas a la vez,** como dinero y personal. Está en [[solucion-entera]].

## Para el informe
:::anota
"Con 100 millones se recomiendan caminos y agua, que ganan 75. {1:El hospital gana 60 con el mismo dinero}. {2:Si hubiera 200, entrarían los tres}."
1 arriba | por qué no el más grande
2 abajo | qué cambia con más presupuesto
:::

## Dónde leerlo
- Guía de transporte de Australia, <a href="https://www.atap.gov.au/tools-techniques/cost-benefit-analysis/11-step-10-discount-benefits-and-costs-calculate-summary-results" target="_blank" rel="noreferrer">cost-benefit analysis, step 10</a>, en inglés. Qué indicador sirve para ordenar y cuál no.
