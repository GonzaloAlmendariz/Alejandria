---
en: quantile treatment effect
simbolos: ["Q_1", "Q_0", "q", QTE]
alias: [efecto por cuantiles, efecto cuantílico, efecto distributivo, efecto en la distribución, regresión cuantílica, quantile treatment effect, QTE, quantile regression, rank invariance]
preguntas: ["¿El programa ayudó más a los que estaban peor?", "El promedio subió, ¿subieron todos?"]
respuesta: "Compara la distribución con programa y sin él, puesto por puesto: el menor con el menor, el del medio con el del medio. Muestra lo que el promedio esconde."
formula: |
  $$\text{QTE}(\n{1}{q})=\n{2}{Q_1}(q)-\n{3}{Q_0}(q)$$
  1 abajo | el puesto: 0.5 es la mitad
  2 arriba | el valor en ese puesto, con programa
  3 abajo | sin programa
  lee | el efecto en el cuantil cu es el valor que ocupa ese puesto con programa menos el que ocupa el mismo puesto sin programa.
figura: efecto-cuantiles
confunde:
  - [efectos-grupo, "**\"El 10 % más pobre ganó 300 soles.\"** Es falso dicho así. Subió 300 el valor de ese puesto, y puede ocuparlo otra persona. Para hablar de un grupo de gente se usa algo medido antes, como en la otra ficha."]
---
## La idea
Un programa de crédito sube el ingreso promedio en 110 soles. ¿Subió 110 el de todos, o mucho el de unos pocos? El promedio no lo dice.

Con sorteo, los dos grupos eran iguales antes. Entonces se ordena a cada uno de menor a mayor y se comparan **puestos**: el que está a la cuarta parte, el del medio, el que está cerca del final. Esa diferencia en cada puesto es el **efecto por cuantiles** (*quantile treatment effect*). Cuando hay que descontar otras variables se usa la [[cuantilica|regresión cuantílica]], que responde otra pregunta.

**Lo que no dice.** No sigue a una misma persona. El quinto lugar con programa puede ser alguien que sin programa habría sido el octavo. Para leerlo como el cambio de la gente hace falta suponer que **nadie cambió de puesto** (*rank invariance*), y casi nunca se puede comprobar.

## Un ejemplo resuelto
Ingreso mensual de cinco hogares por grupo, ya ordenados. Datos inventados, en soles.

| Puesto | Sin programa | Con programa | Diferencia |
|---|---|---|---|
| 1 | 200 | 500 | 300 |
| 2 | 400 | 600 | 200 |
| 3 | 600 | 650 | 50 |
| 4 | 800 | 800 | 0 |
| 5 | 1000 | 1000 | 0 |

- **Promedio:** $710-600=110$ soles.
- **Mediana:** $650-600=50$ soles.
- **Puesto más bajo:** $500-200=300$ soles.

La parte baja de la distribución subió y la alta quedó igual. Con programa hay menos desigualdad. Si la línea de pobreza fuera de 450 soles, sin programa habría dos hogares por debajo de cinco, y con programa, ninguno.

## Problemas
### Efecto en la mediana
Horas de estudio de cinco alumnos por grupo. Sin programa: 10, 20, 30, 40 y 50. Con programa: 25, 30, 32, 40 y 50. ¿Cuál es el efecto en la mediana?
:::respuesta 2
Correcto. El promedio subió 5.4, casi todo por los puestos bajos.
:::
:::si 5.4
Ese es el efecto en el promedio.
:::
:::si 15
Ese es el efecto en el puesto más bajo.
:::
:::pista
Compara el tercer valor de cada lista.
:::
:::solución
$32-30=2$ horas.
:::
### Cambio de puestos
En el puesto más bajo la diferencia es de 300 soles. ¿Se puede escribir que el hogar más pobre ganó 300 soles gracias al programa?
:::opciones
- No, porque puede no ser el mismo hogar :: Correcto. Se puede escribir que el ingreso más bajo es 300 soles mayor con programa.
- Sí, porque hubo sorteo :: El sorteo hace comparables a los grupos, no a los dos hogares que ocupan ese puesto.
- Sí, si la diferencia es significativa :: Eso habla del azar, no de quién ocupa el puesto.
:::
:::pista
¿Se vio al mismo hogar con programa y sin él?
:::
:::solución
La primera. Si en verdad interesa quién ganó, se mide el ingreso antes y se comparan los hogares que empezaron más pobres.
:::
### Efecto cero en el promedio
Sin programa los ingresos son 100, 200 y 300. Con programa, 200, 200 y 200. ¿Cuál es el efecto en el puesto más bajo?
:::respuesta 100
Correcto. El promedio no cambió y la distribución sí.
:::
:::si 0
Ese es el efecto en el promedio y en la mediana.
:::
:::si -100
Ese es el efecto en el puesto más alto.
:::
:::pista
El menor con programa menos el menor sin él.
:::
:::solución
$200-100=100$. En el puesto alto es $200-300=-100$, y los dos se cancelan en el promedio.
:::

## Cuándo no vale
- **Los extremos son imprecisos.** Cerca del 5 % o del 95 % hay poca gente, y el error es mayor. Se informa con su intervalo.
- **Con otras variables en la regresión cambia la pregunta.** Una regresión cuantílica con edad y región habla del puesto entre personas de la misma edad y región, no del puesto en toda la población.
- **Que todos los puestos suban igual** no prueba que a todos les sirvió igual. Unos pudieron ganar y otros perder, y volver a quedar repartidos parecido.
- **Sin sorteo** los dos grupos ya podían tener distribuciones distintas, y hace falta otro método.

## En R
```r
sin <- c(200, 400, 600, 800, 1000); con <- c(500, 600, 650, 800, 1000)
q <- c(0.2, 0.4, 0.6, 0.8, 1)
quantile(con, q, type = 1) - quantile(sin, q, type = 1)     # 300 200 50 0 0
# Con una base: library(quantreg); rq(ingreso ~ con, tau = c(0.1, 0.5, 0.9), data = base)
```

## Para el informe
:::anota
"El ingreso promedio subió 110 soles. {1:El aumento se concentró en la parte baja de la distribución}: 300 soles en el puesto más bajo y ninguno en los dos más altos. {2:No se puede afirmar qué hogares cambiaron de posición}."
1 arriba | lo que el promedio esconde
2 abajo | habla de puestos, no de personas
:::

## Dónde leerlo
- Bitler, Gelbach y Hoynes, 2003, <a href="https://www.nber.org/papers/w10121" target="_blank" rel="noreferrer">What mean impacts miss</a>, en inglés. Muestra, con un programa sorteado en Connecticut, cuánto esconde el promedio. Aquí se leyó su resumen.
- <a href="https://methodatlas.vercel.app/methods/quantile-treatment-effects" target="_blank" rel="noreferrer">Efectos por cuantiles</a>, en inglés. Explica el supuesto de que nadie cambia de puesto y el error de leer una regresión cuantílica con otras variables.
