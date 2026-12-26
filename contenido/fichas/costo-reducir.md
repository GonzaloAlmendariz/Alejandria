---
en: marginal abatement cost
simbolos: ["C", "B", "q"]
alias: [costo de reducir emisiones, costo por tonelada evitada, curva de abatimiento, costo marginal de abatimiento, medidas de reducción, plan de reducción de emisiones, MACC, marginal abatement cost curve]
preguntas: ["¿Qué medida reduce emisiones más barato?", "¿Cómo se ordenan las medidas de un plan ambiental?"]
respuesta: "Es lo que cuesta una medida, menos lo que hace ahorrar, entre las toneladas que evita. Ordena las medidas que cuestan. Entre las que ya ahorran dinero, engaña."
formula: |
  $$\frac{\n{1}{C}-\n{2}{B}}{\n{3}{q}}$$
  1 arriba | costo de la medida por año
  2 arriba | lo que ahorra por año
  3 abajo | toneladas que evita por año
  lee | el costo por tonelada evitada es lo que cuesta menos lo que ahorra, entre las toneladas que evita.
figura: costo-reducir
confunde:
  - [precio-carbono, "El precio del carbono dice cuánto vale evitar una tonelada. Aquí se calcula cuánto cuesta. Conviene lo que cuesta menos de lo que vale."]
---
## La idea
Un plan tiene diez medidas y el dinero alcanza para cuatro. Se divide el **costo neto** de cada una entre las toneladas que evita, y se ordenan de la más barata a la más cara.

Algunas salen con costo **negativo:** cambiar los focos se paga con la cuenta de luz. Esas se hacen primero.

Pero entre ellas la cuenta engaña. Dos medidas ahorran 1000 soles al año. Una evita 10 toneladas y la otra, 2:

- $-1000/10=-100$ por tonelada
- $-1000/2=-500$ por tonelada

La lista pone primero a la segunda, **y es la peor:** ahorra lo mismo y evita menos. Con costo negativo no se divide. Se muestran el dinero y las toneladas por separado.

## Un ejemplo resuelto
Tres medidas inventadas de una fábrica, por año.

| | Cuesta | Ahorra | Toneladas | Soles por tonelada |
|:--|--:|--:|--:|--:|
| Focos | 3000 | 8000 | 10 | $-500$ |
| Motor nuevo | 20 000 | 14 000 | 60 | 100 |
| Paneles solares | 50 000 | 20 000 | 100 | 300 |

:::anota
$$\frac{\n{1}{20\,000}-\n{2}{14\,000}}{\n{3}{60}}=100$$
1 arriba | motor nuevo, costo por año
2 arriba | menos gasto de luz
3 abajo | toneladas
:::
Con un precio del carbono de 200 soles, **conviene hasta el motor.** Los paneles cuestan más de lo que vale lo que evitan.

## Problemas
### Costo de una medida
Aislar un techo cuesta 9000 soles al año, ahorra 5000 y evita 20 toneladas. ¿Cuántos soles cuesta cada tonelada?
:::respuesta 200
Correcto.
:::
:::si 450
Falta restar el ahorro.
:::
:::si 700
El ahorro se resta, no se suma.
:::
:::pista
Primero el costo neto.
:::
:::solución
$(9000-5000)/20=200$.
:::
### Presupuesto
Hay 30 mil soles netos. La medida A cuesta 100 por tonelada y evita como máximo 200 toneladas. La B cuesta 250 y no tiene tope. ¿Cuántas toneladas se evitan gastando bien?
:::respuesta 240
Correcto.
:::
:::si 300
La A solo da 200 toneladas.
:::
:::si 120
Empezaste por la cara.
:::
:::pista
Primero toda la A. ¿Cuánto dinero queda?
:::
:::solución
La A usa 20 mil y evita 200. Con los 10 mil que quedan, la B evita 40: $200+10\,000/250=240$.
:::
### Medidas que se pisan
Un plan suma lo que evitan los paneles solares y lo que evitan los focos nuevos. ¿Qué se revisa?
:::opciones
- Que no se cuente dos veces :: Correcto. Con paneles, la luz que ahorran los focos ya era limpia.
- Nada, se suman :: Las dos medidas actúan sobre la misma electricidad.
- Solo el orden de costos :: El orden también cambia, porque cambian las toneladas.
:::
:::pista
¿Qué ahorra un foco si la luz ya viene del sol?
:::
:::solución
La primera. Se calcula cada medida suponiendo hechas las anteriores.
:::

## Cuándo no vale
- **Sin lo que no es dinero.** Molestias, permisos, tiempo de la gente. Una medida que ahorra y nadie hace tiene un costo que no se anotó.
- **Con ahorros prometidos.** Suelen salir menores: ver [[ahorro-energia|ahorro real de energía]].
- **Sin mirar el tiempo.** Lo más barato hoy puede cerrar el paso a lo que hará falta después.

## Para el informe
:::anota
"Con el presupuesto se evitan {1:70 toneladas al año, con un costo neto de 1000 soles}. {2:Los paneles quedan fuera: cuestan 300 por tonelada}."
1 arriba | dinero y toneladas por separado
2 abajo | qué no entró y por qué
:::

## Dónde leerlo
- Kesicki y Ekins, <a href="https://ideas.repec.org/a/taf/tcpoxx/v12y2012i2p219-236.html" target="_blank" rel="noreferrer">límites de las curvas de costo de reducción</a>, en inglés. Leído en resumen.
