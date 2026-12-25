---
en: R-indicator, adaptive survey design
simbolos: [R, S_ρ, "ρ̄"]
alias: [indicador R, representatividad de la respuesta, R-indicator, diseño adaptativo, propensión a responder, balance de la respuesta, adaptive design]
preguntas: ["¿Una tasa de respuesta más alta es siempre mejor?", "¿A quién vuelvo a buscar?", "¿Cómo sé si contestó gente de todo tipo?"]
respuesta: "Mide cuánto difiere la respuesta entre grupos. Vale 1 si todos contestan con la misma probabilidad y baja si unos contestan mucho más que otros."
formula: |
  $$R=1-2\,\n{1}{S_\rho}$$
  1 abajo | cuánto varía, entre personas, la probabilidad de contestar
  lee | uno menos el doble de la desviación de las probabilidades de contestar.
figura: indicador-r
confunde:
  - [tasas, "**\"Subió la tasa de respuesta, así que mejoró la encuesta.\"** Es falso si los nuevos son del mismo tipo que ya contestaba. La tasa dice cuántos contestaron. El indicador R dice si contestaron parejo."]
---
## La idea
Lo que daña una encuesta es que los que faltan sean **distintos**. Que falten muchos, por sí solo, no alcanza para dañarla. Con unos pocos datos que se conocen de todos los sorteados (zona, tipo de vivienda, edad en el padrón) se puede ver quién contesta más y quién menos.

El **indicador R** resume esa diferencia en un número:

- $R=1$: todos los grupos contestaron por igual.
- $R$ baja cuando unos contestan mucho y otros poco.
- $R=0$ es el peor caso: la mitad contesta siempre y la otra mitad, nunca.

**Para qué sirve en el campo.** Se calcula cada semana. Si un grupo se queda atrás, el esfuerzo de la semana siguiente va hacia él: otro horario, otro encuestador, una carta. A esto se le llama **diseño adaptativo**. La regla se escribe antes de empezar.

**Qué tan grande puede ser el daño.** Para un porcentaje, el sesgo no pasa de
:::anota
$$\frac{\n{1}{0.5}\cdot\n{2}{S_\rho}}{\n{3}{\bar\rho}}$$
1 arriba | la mayor desviación posible de un sí o no
2 arriba | cuánto varía la respuesta entre personas
3 abajo | la tasa de respuesta
lee | la mitad de cuánto varía la probabilidad de contestar, dividida entre la tasa de respuesta.
:::

## Un ejemplo resuelto
Son datos inventados. La mitad de la muestra vive en casas y la otra mitad, en edificios. Contestó el 70 % de las casas y el 50 % de los edificios.

- La tasa es $\bar\rho=0.60$. Cada grupo está a 0.10 de ese promedio, así que $S_\rho=0.10$.
:::anota
$$R=1-2\cdot0.10=\n{1}{0.80}$$
1 abajo | con una tasa de 60 %
:::

Queda dinero para una semana más. Hay dos planes:

| | Casas | Edificios | Tasa | $R$ | Sesgo máximo |
|:--|--:|--:|--:|--:|--:|
| Hoy | 70 % | 50 % | 60 % | 0.80 | 8.3 puntos |
| Insistir donde es fácil | 90 % | 50 % | 70 % | 0.60 | 14.3 puntos |
| Insistir en edificios | 70 % | 65 % | 67.5 % | 0.95 | 1.9 puntos |

El primer plan muestra la tasa más alta y deja la encuesta peor.

## Problemas
### Cálculo de R
Una muestra tiene la misma cantidad de hogares urbanos y rurales. Contestó el 40 % de los urbanos y el 80 % de los rurales. ¿Cuánto vale $R$?
:::respuesta 0.6
Correcto.
:::
:::si 0.8
Restaste la desviación una sola vez. Va el doble.
:::
:::si 0.2
Usaste la diferencia entre los dos grupos, 0.40. Cada grupo está a 0.20 del promedio.
:::
:::pista
El promedio es 0.60.
:::
:::solución
$$1-2\cdot0.20=0.60$$
:::
### Segunda semana de campo
Contestó el 85 % de los hogares con adultos mayores y el 35 % de los hogares de jóvenes. Alcanza para volver a 100 viviendas. ¿A cuáles?
:::opciones
- A las de jóvenes, en otro horario :: Correcto. Son las que faltan. Volver a la misma hora daría lo mismo.
- A las de adultos mayores, porque ahí es fácil :: La tasa sube y la muestra queda más desequilibrada.
- A cualquiera, por sorteo :: Es mejor que lo anterior. Gasta buena parte del esfuerzo donde ya hay respuesta.
:::
:::pista
¿Quién falta y por qué pudo no estar?
:::
:::solución
La primera. Las viviendas de jóvenes se sortean entre las que faltan.
:::

## Cuándo no vale
- **Solo ve los datos que tienes de todos.** Si contestan distinto por algo que no está en la lista, como el interés en el tema, $R$ sale alto y el problema sigue.
- **Un $R$ alto no obliga a que no haya sesgo.** Dos encuestas se comparan solo si usan las mismas variables.
- **Con muestras chicas** sale poco estable.
- **No reemplaza al ajuste.** Al final igual se pondera: [[no-responde|no respuesta]]. Empezar con una respuesta pareja hace que ese ajuste tenga que corregir menos.

## En R
```r
indicador <- function(p, w = rep(1 / length(p), length(p))) {
  m <- sum(w * p); s <- sqrt(sum(w * (p - m)^2))
  round(c(tasa = m, R = 1 - 2 * s, sesgo_max = 50 * s / m), 3)
}
indicador(c(.70, .50))     # 0.600 0.800 8.333
indicador(c(.90, .50))     # 0.700 0.600 14.286
indicador(c(.70, .65))     # 0.675 0.950 1.852
```

## Para el informe
:::anota
"La tasa de respuesta fue de 67.5 %. {1:El indicador R, calculado con tipo de vivienda, fue de 0.95}. {2:La última semana se dedicó a edificios, según la regla escrita antes del campo}."
1 arriba | con qué variables se calculó
2 abajo | el esfuerzo se movió con una regla
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/en/pub/12-001-x/2009001/article/10887-eng.pdf" target="_blank" rel="noreferrer">Schouten, Cobben y Bethlehem (2009)</a>, abierto y en inglés. Muestra una encuesta holandesa donde la tasa subió de 47 a 60 % y la muestra quedó menos parecida a la población.
