---
en: net monetary benefit, cost-effectiveness threshold, dominance
simbolos: ["u", "E", "K"]
alias: [umbral de costo-efectividad, alternativa dominada, dominancia, beneficio monetario neto, net monetary benefit, frontera de costo-efectividad, disposición a pagar por AVAD]
preguntas: ["¿Cuándo conviene pagar más por un programa que logra más?", "¿Qué es una alternativa dominada?"]
respuesta: "Se fija cuánto se está dispuesto a pagar por cada unidad de resultado. Un programa más caro conviene si lo que agrega vale más de lo que cuesta de más."
formula: |
  $$\text{neto}=\n{1}{u}\cdot\n{2}{E}-\n{3}{K}$$
  1 arriba | lo máximo que se pagaría por cada unidad
  2 abajo | unidades que agrega el programa
  3 arriba | lo que cuesta de más
  lee | el beneficio neto es lo que se pagaría por unidad, por las unidades que agrega, menos lo que cuesta de más.
figura: umbral-costo
confunde:
  - [costo-efectividad, "**\"Conviene el programa con menor costo por resultado.\"** Es falso. Ese puede lograr muy poco. Se avanza al siguiente mientras lo que agrega cueste menos que el umbral."]
  - [punto-equilibrio, "Busca el valor de un supuesto con el que da lo mismo hacer o no el proyecto."]
---
## La idea
Con varias alternativas para el mismo resultado, se trabaja en tres pasos.

**1. Quitar las dominadas.** Una alternativa que cuesta más y logra menos que otra queda fuera, sin discusión.

**2. Ordenar las demás por costo** y calcular cuánto cuesta cada unidad que se agrega al pasar a la siguiente.

**3. Avanzar hasta el umbral.** Es lo máximo que se está dispuesto a pagar por una unidad más, $u$. La última que cuesta menos que eso es la elegida.

La fórmula hace lo mismo en una sola resta: $E$ son las unidades que agrega y $K$, lo que cuesta de más. Si el resultado es positivo, conviene.

**El umbral es lo difícil.** Durante años se usó una regla de la OMS: hasta el ingreso por persona del país, muy conveniente; hasta tres veces, conveniente. Los propios especialistas de la OMS pidieron después no usarla sola. Un ejemplo que dan es del Perú: un medicamento contra el cáncer de mama pasaba la regla y habría costado más que todo el presupuesto para tratar esa enfermedad.

## Un ejemplo resuelto
Datos inventados, por persona:

| Programa | Costo | Meses sin enfermar | Costo de cada mes que agrega |
|:--|--:|--:|--:|
| A | 100 | 10 | |
| B | 200 | 14 | 25 |
| C | 250 | 13 | dominado por B |
| D | 500 | 20 | 50 |

Si se pagan hasta 40 soles por mes ganado, pasar de A a B conviene:
:::anota
$$\n{1}{40}\cdot\n{2}{4}-\n{3}{100}=60$$
1 arriba | umbral
2 abajo | meses que agrega B
3 arriba | lo que cuesta de más
:::
Pasar de B a D da $40\cdot6-300=-60$: no conviene. Se elige B.

## Problemas
### Costo de lo que se agrega
El programa A cuesta 50 y logra 5. El B cuesta 110 y logra 8. ¿Cuántos soles cuesta cada unidad que agrega B?
:::respuesta 20
Correcto.
:::
:::si 13.75
Es el costo promedio de B, contando lo que A ya lograba.
:::
:::si 0.05
Dividiste al revés.
:::
:::pista
Diferencia de costos entre diferencia de resultados.
:::
:::solución
$(110-50)/(8-5)=20$.
:::
### Beneficio neto
Se pagan hasta 30 soles por unidad. Un programa agrega 6 unidades y cuesta 120 soles más. ¿Cuántos soles es el beneficio neto?
:::respuesta 60
Correcto. Conviene.
:::
:::si 180
Falta restar lo que cuesta.
:::
:::si 20
Es el costo de cada unidad. También sirve: es menor que 30.
:::
:::pista
Umbral por unidades, menos costo.
:::
:::solución
$30\cdot6-120=60$.
:::
### Pasa el umbral y no alcanza
Un tratamiento cuesta menos que el umbral por cada año de vida. Darlo a todos los pacientes cuesta el doble del presupuesto del hospital. ¿Qué se informa?
:::opciones
- Las dos cosas: que rinde y que no alcanza el dinero :: Correcto. El umbral dice si rinde y no dice si se puede pagar.
- Que conviene, porque pasa el umbral :: Se dejaría de atender todo lo demás.
- Que no conviene, porque es caro :: Rinde bien por sol. El problema es el total.
:::
:::pista
¿Qué mira el cociente y qué no mira?
:::
:::solución
La primera. Se calcula también el efecto en el presupuesto.
:::

## Cuándo no vale
- **Si el umbral se elige después de ver los resultados,** se puede justificar cualquier cosa.
- **Si el efecto tiene un margen ancho,** conviene decir con qué probabilidad el beneficio neto es positivo.
- **Si el costo total supera el presupuesto,** pasar el umbral no basta.
- **Si la alternativa barata no se evaluó,** todas las demás parecen mejores de lo que son.

## Para el informe
:::anota
"B agrega 4 meses a 25 soles cada uno, {1:por debajo de los 40 que la entidad está dispuesta a pagar}. {2:C se descartó: cuesta más que B y logra menos}."
1 arriba | el umbral, fijado antes
2 abajo | por qué no aparece
:::

## Dónde leerlo
- Bertram y otros, 2016, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5153921/" target="_blank" rel="noreferrer">Cost-effectiveness thresholds: pros and cons</a>, en inglés, Boletín de la OMS. Por qué no usar un umbral fijo, con el caso del Perú.
