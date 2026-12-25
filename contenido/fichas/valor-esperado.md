---
en: expected value, expected monetary value
simbolos: ["p_i", "x_i"]
alias: [valor esperado, ganancia esperada, expected monetary value, EMV, conviene presentarse, apuesta, aversión al riesgo]
preguntas: ["¿Me conviene presentarme a esta licitación?", "¿Cómo comparo dos opciones que pueden salir mal?"]
respuesta: "Es el promedio de los resultados posibles, cada uno con el peso de su probabilidad. Sirve para decidir cosas que se repiten. Si una pérdida te deja fuera, no alcanza."
formula: |
  $$\text{VE}=\n{1}{0.25}\times60-\n{2}{8}=\n{3}{7}$$
  1 arriba | probabilidad de ganar
  2 abajo | se paga siempre
  3 arriba | miles de soles, en promedio
  lee | el valor esperado es veinticinco por ciento de sesenta, menos ocho, que da siete.
confunde:
  - [esperanza, "Es la misma cuenta. Ahí se usa para saber si una encuesta apunta al valor real. Aquí, para elegir entre opciones."]
  - [valor-informacion, "Ahí se pregunta cuánto vale averiguar más antes de decidir. Aquí se decide con lo que ya se sabe."]
  - [matriz-riesgos, "Esa usa la misma cuenta para ordenar lo que puede salir mal en un proyecto."]
---
## La idea
Preparar una propuesta cuesta 8 mil soles. Si se gana, el estudio deja 60 mil. La consultora calcula que gana 1 de cada 4. ¿Se presenta?

Se imaginan muchas propuestas como esta. En cada cuatro se gastan 32 mil y se gana una vez, 60 mil. Quedan 28 mil entre cuatro: **7 mil por propuesta**. Ese es el valor esperado.
:::anota
$$\text{VE}=\n{1}{p_1}\n{2}{x_1}+p_2x_2+\dots$$
1 abajo | probabilidad de cada resultado
2 arriba | lo que deja ese resultado
:::

**Ninguna propuesta deja 7 mil.** Una deja 52 y las otras pierden 8. El valor esperado describe el conjunto, no el próximo caso.

**La probabilidad mínima** se busca igualando a cero: $8/60=13.3\,\%$. No hace falta saber si la probabilidad es 25 o 30 %. Basta con saber si pasa de 13.

## Un ejemplo resuelto
Hay dinero para preparar cuatro propuestas y ninguna más.
:::anota
$$\n{1}{0.75}^4=\n{2}{0.316}$$
1 abajo | perder una
2 arriba | perder las cuatro
:::

El valor esperado de las cuatro juntas es 28 mil. Y casi una de cada tres veces se pierden los 32 mil. Si eso obliga a cerrar, el promedio no es una buena guía: conviene presentarse a menos, compartir el gasto con otra empresa o buscar estudios con más probabilidad.

## Problemas
### Valor esperado de una propuesta
Preparar una propuesta cuesta 12 mil soles y ganarla deja 90 mil. La probabilidad de ganar es 20 %. ¿Cuántos miles de soles es el valor esperado?
:::respuesta 6
Correcto.
:::
:::si 18
Falta restar lo que cuesta prepararla.
:::
:::si 78
Eso es lo que queda si se gana.
:::
:::si 15.6
Descontaste el costo solo cuando se gana. Se paga siempre.
:::
:::pista
$0.20\times90-12$.
:::
:::solución
$18-12=6$ mil soles.
:::
### Probabilidad mínima
Preparar cuesta 5 mil soles y ganar deja 40 mil. ¿Desde qué probabilidad de ganar conviene, en promedio?
:::respuesta 12.5 % 0.05
Correcto.
:::
:::pista
Busca la $p$ que hace $40p-5=0$.
:::
:::solución
$5/40=0.125$. Si históricamente ganas 1 de cada 5, estás por encima.
:::
### Una pérdida que cierra la empresa
Un contrato deja en promedio 80 mil soles. Con una probabilidad de 10 % se pierden 500 mil, y la empresa tiene 200 mil. ¿Qué conviene?
:::opciones
- Mirar aparte la pérdida grande y buscar cómo limitarla :: Correcto. Con un seguro, un socio o un tope en el contrato, la pérdida puede ser soportable.
- Aceptar, porque el promedio es positivo :: El promedio supone que puedes seguir jugando. Tras esa pérdida no hay siguiente contrato.
- Rechazar todo contrato que pueda perder dinero :: Todos pueden. Lo que importa es si la pérdida es soportable.
:::
:::pista
¿Cuántas veces podrías repetir este contrato si sale mal la primera?
:::
:::solución
Se describen las dos cosas: el valor esperado y la probabilidad de no poder pagar.
:::

## Cuándo no vale
- **En decisiones únicas y grandes,** el promedio de muchas repeticiones no va a ocurrir.
- **Si las probabilidades son inventadas,** el resultado también. Se busca el corte desde el que cambia la decisión: [[punto-equilibrio]].
- **Lo que no se mide en soles,** como un daño a una persona, no se compensa con ganancias.

## En R
```r
ve <- function(p, gana, cuesta) p * gana - cuesta
c(ve(.25, 60, 8), ve(.2, 90, 12), 8 / 60, .75^4)                         # 7, 6, 0.133 y 0.316
```

## Para el informe
"Con una probabilidad de ganar de 25 %, presentarse deja en promedio 7 mil soles. Conviene mientras la probabilidad pase de 13 %."

## Dónde leerlo
<a href="https://ebooks.inflibnet.ac.in/mgmtp11/chapter/elements-of-decision-theory-and-decision-analysis" target="_blank" rel="noreferrer">Elements of Decision Theory</a>, un curso abierto en inglés, compara este criterio con otros y resuelve ejemplos.
