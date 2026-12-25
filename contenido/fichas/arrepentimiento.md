---
en: maximin, minimax regret
simbolos: []
alias: [maximin, minimax, minimax regret, arrepentimiento máximo, pérdida de oportunidad, escenarios, decidir sin probabilidades, Savage, Wald]
preguntas: ["No sé qué tan probable es cada escenario. ¿Cómo elijo?", "¿Qué opción se defiende mejor pase lo que pase?"]
respuesta: "Se arma una tabla de opciones por escenarios. Puedes elegir la que menos mal sale en el peor caso, o la que menos lamentarías al saber qué ocurrió."
formula: |
  $$\n{1}{90}-\n{2}{60}=\n{3}{30}$$
  1 arriba | lo mejor en ese escenario
  2 abajo | lo que dio tu opción
  3 arriba | lo que lamentarías
  lee | lo mejor que se pudo ganar, noventa, menos lo que dio la opción elegida, sesenta, da un lamento de treinta.
figura: arrepentimiento
confunde:
  - [valor-esperado, "Con probabilidades creíbles se usa el valor esperado. Estas reglas son para cuando nadie se atreve a ponerlas."]
---
## La idea
Una organización elige cómo dar un curso y no sabe cuánta gente vendrá. Estas son las ganancias, en miles de soles, inventadas:

| | Poca gente | Regular | Mucha |
|:--|--:|--:|--:|
| Local fijo | −40 | 30 | 90 |
| Virtual | 10 | 20 | 30 |
| Mixto | −10 | 35 | 60 |

Ninguna gana en todo. Hay varias reglas, y cada una es una actitud:
- **El mejor de los peores** (*maximin*). Se mira el peor caso de cada fila y se elige el mayor. Es la regla de quien no puede perder.
- **El menor lamento** (*minimax regret*). Para cada escenario se resta: lo mejor que se pudo ganar menos lo que ganó tu opción. Se elige la fila cuyo peor lamento es menor.
- **Todos iguales.** Se promedia cada fila, como si los escenarios fueran igual de probables. Parece neutral y es una suposición fuerte.

## Un ejemplo resuelto
**El mejor de los peores.** Los peores casos son −40, 10 y −10. Gana **virtual**.

**El menor lamento.** Lo mejor de cada columna es 10, 35 y 90. Se resta cada fila:

| | Poca gente | Regular | Mucha | El peor |
|:--|--:|--:|--:|--:|
| Local fijo | 50 | 5 | 0 | 50 |
| Virtual | 0 | 15 | 60 | 60 |
| Mixto | 20 | 0 | 30 | **30** |

:::anota
$$\n{1}{90}-\n{2}{60}=\n{3}{30}$$
1 arriba | lo mejor si viene mucha gente
2 abajo | lo que da el mixto
3 arriba | su peor lamento
:::

Gana **mixto**. Pase lo que pase, queda como mucho 30 mil por debajo de lo mejor.

**Que las reglas no coincidan no es un problema:** muestra qué está en juego. Quien elige virtual paga hasta 60 mil por no arriesgar.

## Problemas
### El mejor de los peores
Tres opciones dan, según el escenario: A, 8, 12 o 5. B, 3, 30 o 40. C, 6, 7 o 9. ¿Cuánto vale el peor caso de la opción que elige el *maximin*?
:::respuesta 6
Correcto. Se elige C.
:::
:::si 40
Ese es el mejor caso de todos. Esta regla mira los peores.
:::
:::si 3
Ese es el peor de los peores. Falta elegir el mayor.
:::
:::pista
Los peores casos son 5, 3 y 6.
:::
:::solución
El mayor de 5, 3 y 6 es 6.
:::
### El peor lamento de una opción
Lo mejor que se puede ganar es 20 en el escenario 1 y 50 en el 2. La opción A da 5 en el primero y 50 en el segundo. ¿Cuál es su peor lamento?
:::respuesta 15
Correcto.
:::
:::si 5
Ese es su peor resultado. El lamento lo compara con lo mejor de ese escenario.
:::
:::si 0
Ese es su lamento en el escenario 2, donde acierta. Falta el otro.
:::
:::pista
$20-5$ y $50-50$.
:::
:::solución
Los lamentos son 15 y 0. El peor es 15.
:::
### Una opción que nadie va a elegir
Al agregar a la tabla una cuarta opción, muy buena en un solo escenario e imposible de pagar, la regla del menor lamento cambia de ganadora. ¿Qué se hace?
:::opciones
- Quitar de la tabla lo que no se puede hacer :: Correcto. Esa opción cambia "lo mejor que se pudo", y con eso todos los lamentos.
- Aceptar el cambio, porque lo dice la regla :: Se estaría decidiendo por algo que no se va a hacer.
- Usar siempre el *maximin* :: No tiene este problema y tiene otro: ignora todo lo que no sea el peor caso.
:::
:::pista
¿Contra qué se compara cada opción?
:::
:::solución
Es una debilidad conocida de esta regla. Por eso la lista de opciones se cierra antes de calcular.
:::

## Cuándo no vale
- **Si hay datos para las probabilidades,** no usarlos es perder información. Un "no sé" suele ser "entre 10 y 30 %".
- **Depende de qué escenarios se pusieron.** Uno exagerado domina el *maximin*.
- **La ganancia tiene que ser comparable** entre escenarios. Si no se mide todo en soles, se usa [[criterios-multiples]].

## En R
```r
G <- rbind(fijo = c(-40, 30, 90), virtual = c(10, 20, 30), mixto = c(-10, 35, 60))
apply(G, 1, min)                                                         # -40, 10 y -10
apply(sweep(-G, 2, apply(G, 2, max), "+"), 1, max)                       # 50, 60 y 30
rowMeans(G)                                                              # 26.7, 20 y 28.3
```

## Para el informe
"No hay datos para estimar cuánta gente vendrá. La opción mixta es la que menos pierde frente a la mejor en cualquiera de los tres escenarios: 30 mil soles como máximo."

## Dónde leerlo
<a href="https://ebooks.inflibnet.ac.in/mgmtp11/chapter/elements-of-decision-theory-and-decision-analysis" target="_blank" rel="noreferrer">Elements of Decision Theory</a>, un curso abierto en inglés, resuelve un mismo caso con cinco reglas y llega a opciones distintas.
