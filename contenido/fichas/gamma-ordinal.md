---
en: Goodman and Kruskal's gamma, Kendall's tau-b
simbolos: ["\\gamma"]
alias: [gamma de Goodman y Kruskal, Goodman-Kruskal gamma, tau b de Kendall, tau-b, asociación ordinal, ordinal association, pares concordantes, concordant pairs]
preguntas: ["¿Cómo mido la relación entre dos preguntas con orden?", "Las dos preguntas van de nada a mucho. ¿Uso correlación?"]
respuesta: "Se toman todas las parejas de personas. En unas, quien está más arriba en una pregunta también lo está en la otra; en otras, al revés. Gamma compara esos conteos."
formula: |
  $$\gamma=\frac{\n{1}{5300}-\n{2}{2100}}{5300+2100}=0.43$$
  1 arriba | parejas que van en el mismo sentido
  2 abajo | parejas que van al revés
  lee | cinco mil trescientos menos dos mil cien, entre su suma: cero punto cuatro tres.
figura: gamma-ordinal
confunde:
  - [v-cramer, "V no sabe que las opciones tienen orden y no dice si la relación sube o baja. Gamma sí."]
  - [rangos, "La tau de esa ficha es para valores casi sin empates. En una tabla con tres o cuatro opciones casi todo son empates, y hay que decidir qué hacer con ellos."]
---
## La idea
Dos preguntas van de menos a más: nivel educativo y apoyo a una obra. No tiene sentido restar "alto" menos "medio". **Sí se puede decir quién está más arriba.**

Se toman dos personas cualesquiera:
- **Van en el mismo sentido** si la de más educación también apoya más.
- **Van al revés** si la de más educación apoya menos.
- **Empatan** si coinciden en alguna de las dos preguntas.

**Gamma ignora los empates.** Se lee directo: entre las parejas que no empatan, cuánto más comunes son las que van en el mismo sentido. **La tau-b sí los cuenta,** y por eso siempre sale más cerca de cero.

Las dos van de −1 a 1. Gamma llega a 1 con más facilidad: basta que ninguna pareja vaya al revés.

## Un ejemplo resuelto
180 personas, datos inventados:

| Educación | Apoyo bajo | Medio | Alto |
|:--|--:|--:|--:|
| Baja | 30 | 20 | 10 |
| Media | 20 | 20 | 20 |
| Alta | 10 | 20 | 30 |

Cada casilla se multiplica por todas las que están abajo y a la derecha:
:::anota
$$\n{1}{30\cdot90}+20\cdot50+20\cdot50+\n{2}{20\cdot30}=5300$$
1 arriba | las 90 personas con más educación y más apoyo
2 abajo | el centro, con la esquina
:::
Al revés, con las de abajo a la izquierda, salen 2100. Entonces $\gamma=3200/7400=0.43$.

**Cómo se dice.** De las parejas que no empatan, 5300 de 7400 van en el mismo sentido: el 72 %.

**La tau-b es 0.30.** De las 16 110 parejas posibles, más de la mitad empata en algo.

## Problemas
### Gamma de una tabla pequeña
En una tabla hay 600 parejas en el mismo sentido y 200 al revés. ¿Cuánto vale gamma?
:::respuesta 0.5 0.005
Correcto.
:::
:::si 0.75
Esa es la parte de las parejas que va en el mismo sentido. Falta restar las otras.
:::
:::si 3
Eso es una entre otra. Gamma divide la resta entre la suma.
:::
:::pista
$(600-200)/(600+200)$.
:::
:::solución
$400/800=0.5$.
:::
### Contar parejas
Una tabla de 2 por 2 tiene, arriba, 40 y 10, y abajo, 20 y 30. ¿Cuántas parejas van en el mismo sentido?
:::respuesta 1200 5
Correcto.
:::
:::si 200
Esas son las que van al revés: $10\cdot20$.
:::
:::si 70
Se multiplican, no se suman: cada persona de una casilla hace pareja con cada una de la otra.
:::
:::pista
La primera casilla con la que está abajo a la derecha.
:::
:::solución
$40\cdot30=1200$. Al revés hay 200, y gamma es $1000/1400=0.71$.
:::
### Gamma alta y tau baja
Un cruce da gamma de 0.60 y tau-b de 0.18. ¿Qué pasa?
:::opciones
- Hay muchísimos empates :: Correcto. Gamma habla solo de las parejas que no empatan, que son pocas.
- Una de las dos está mal calculada :: Las dos usan los mismos conteos y tratan distinto los empates.
- La relación no tiene orden :: Gamma de 0.60 dice que sí, entre quienes no empatan.
:::
:::pista
¿Qué hace cada una con los empates?
:::
:::solución
Pasa cuando casi todos marcan la misma opción. Informar solo gamma exagera. Se muestran los porcentajes o la tau-b.
:::

## Cuándo no vale
- **Si la relación sube y después baja,** gamma puede dar cero. Se mira la tabla.
- **Si una de las preguntas no tiene orden,** como la región, está [[v-cramer]].
- **Con muchas opciones,** de 0 a 10, conviene [[rangos]].
- **Gamma depende de cuántas categorías se usaron.** Juntar opciones suele subirla.

## En R
```r
t <- matrix(c(30, 20, 10, 20, 20, 20, 10, 20, 30), 3, byrow = TRUE)
i <- rep(row(t), t); j <- rep(col(t), t)            # una fila por persona
s <- sign(outer(i, i, "-") * outer(j, j, "-"))      # +1, -1 o 0 en cada pareja
A <- sum(s > 0) / 2; D <- sum(s < 0) / 2; c(A, D)   # 5300 y 2100
(A - D) / (A + D)                                   # gamma 0.432
cor(i, j, method = "kendall")                       # tau-b 0.296
```

## Para el informe
"A mayor nivel educativo, mayor apoyo a la obra (tau-b = 0.30)."

## Dónde leerlo
La Universidad Estatal de Pensilvania desarrolla <a href="https://online.stat.psu.edu/stat504/book/export/html/852" target="_blank" rel="noreferrer">gamma y tau-b</a> con una tabla de 1404 personas: gamma sale 0.31 y tau-b, 0.17. En inglés.
