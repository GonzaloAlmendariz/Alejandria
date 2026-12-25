---
en: real options, option value
simbolos: ["p", "A", "B", "c", "I"]
alias: [opciones reales, valor de la flexibilidad, inversión por etapas, empezar en pequeño, ampliable, option value]
preguntas: ["¿Conviene construir grande de una vez o empezar en pequeño?", "¿Cuánto vale poder decidir después?"]
respuesta: "Empezar en pequeño puede costar más en total y valer más, porque solo se amplía si hace falta. Esa diferencia es el valor de poder decidir después."
formula: |
  $$\text{valor}=\n{1}{p}\,(A-\n{2}{c})+(1-p)\,B-\n{3}{I}$$
  1 abajo | probabilidad de que la demanda sea alta
  2 arriba | costo de ampliar, solo si es alta
  3 abajo | lo que se paga hoy
  lee | el valor es lo que se gana si la demanda es alta, ya descontada la ampliación, más lo que se gana si es baja, menos lo que se paga hoy.
figura: opcion-ampliar
confunde:
  - [valor-esperado, "**\"Ampliar después sale más caro, así que conviene hacerlo todo ahora.\"** Es falso. El costo mayor se paga solo en los casos en que la demanda lo justifica."]
---
## La idea
Un municipio necesita un terminal. No sabe si vendrán muchos buses o pocos. Tiene dos caminos: hacerlo grande hoy, o hacerlo pequeño con cimientos para crecer.

**La cuenta de siempre calcula cada camino como si todo se decidiera hoy.** Pero en el segundo hay una decisión que se toma después, *cuando ya se sabe cuántos buses vienen.* Eso tiene un valor.

- $I$ es lo que se paga hoy por la versión pequeña y $c$, lo que cuesta ampliarla.
- $A$ es lo que vale un terminal grande con mucha demanda.
- $B$ es lo que vale con poca, y es igual en grande o pequeño.
- $p$ es la probabilidad de que la demanda sea alta.

La guía británica sobre obras y clima trae un caso con un muro contra el mar. El muro normal da un valor esperado de **−15**. El que se puede subir después da **+5**. La misma obra pasa de rechazarse a aprobarse.

## Un ejemplo resuelto
En millones de soles, inventados. El grande cuesta 10 hoy. El pequeño cuesta 6 y ampliarlo, 5 más. Con mucha demanda el terminal vale 16 y con poca, 6. Las dos son igual de probables.

- **Grande hoy:** $0.5\cdot16+0.5\cdot6-10=1$.
- **Pequeño y ampliable:**

:::anota
$$0.5\cdot(16-\n{1}{5})+0.5\cdot6-\n{2}{6}=\n{3}{2.5}$$
1 arriba | se amplía solo aquí
2 abajo | se paga en los dos casos
3 arriba | contra 1 del grande
:::
Ampliado, el pequeño termina costando 11 en vez de 10. **Aun así vale 1.5 más,** porque la mitad de las veces esos 5 no se gastan.

Si la demanda alta fuera casi segura, con 90 %, ganaría el grande: 5 contra 4.5. **Cuanta menos duda, menos vale esperar.** El cambio ocurre en 80 %.

## Problemas
### Demanda alta poco probable
Una planta pequeña cuesta 6 millones y ampliarla, 5 más. Con demanda alta vale 16 y con baja, 6. La demanda alta tiene una probabilidad de 0.3. ¿Cuántos millones vale empezar en pequeño y ampliar solo si hace falta?
:::respuesta 1.5
Correcto.
:::
:::si 3
Olvidaste el costo de ampliar cuando la demanda es alta.
:::
:::si -2
Restaste la ampliación también cuando la demanda es baja.
:::
:::pista
Se amplía en 3 de cada 10 casos.
:::
:::solución
$0.3\cdot11+0.7\cdot6-6=1.5$. Si hubiera costado 10 hacerla grande hoy, daría $-1$.
:::
### Ampliar más caro
Un local pequeño cuesta 6 millones y ampliarlo, 7. Con demanda alta vale 16 y con baja, 6, y las dos son igual de probables. Hacerlo grande hoy deja un valor de 1 millón. ¿Cuántos millones de ventaja tiene el pequeño?
:::respuesta 0.5
Correcto.
:::
:::si 1.5
Es lo que vale el pequeño. Falta restar lo que vale el grande.
:::
:::pista
Calcula el pequeño con 7 y compara.
:::
:::solución
$0.5\cdot9+3-6=1.5$. Contra 1 del grande, la ventaja es de 0.5.
:::
### Muro que se puede subir
Se aprueba un muro que se puede subir después. ¿Qué tiene que quedar escrito para que ese valor exista?
:::opciones
- Quién mide, qué mide y con qué cifra se sube :: Correcto. Si nadie mira, la decisión no se toma a tiempo.
- Que se subirá en cinco años :: Entonces ya se decidió hoy y no hay nada que esperar.
- Nada, basta el diseño :: El diseño permite subirlo. Alguien tiene que decidirlo.
:::
:::pista
¿Qué pasa si nadie vigila el nivel del mar?
:::
:::solución
La primera. El valor sale de decidir con un dato nuevo. Sin vigilancia no hay dato, y el muro queda bajo.
:::

## Cuándo no vale
- **Si no se aprende nada en el camino.** Esperar vale cuando la duda se despeja antes de decidir.
- **Si ampliar no se podrá de verdad.** Un terreno que se vende o un presupuesto que se corta quitan la opción.
- **Si esperar hace daño.** Una posta que falta hoy cuesta desde hoy.

## Para el informe
:::anota
"La versión ampliable vale {1:2.5 millones, contra 1 de construir todo ahora}. La ventaja existe {2:si en el año 3 se mide la demanda y se decide}."
1 arriba | las dos cifras juntas
2 abajo | la condición, con fecha
:::

## Dónde leerlo
- Gobierno del Reino Unido, <a href="https://assets.publishing.service.gov.uk/media/6645e47e993111924d9d3655/Accounting_for_the_effects_of_climate_change.pdf" target="_blank" rel="noreferrer">Accounting for the effects of climate change</a>, en inglés. Trae el ejemplo del muro.
