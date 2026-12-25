---
en: price of fairness, max-min fairness
simbolos: []
alias: [equidad y eficiencia, precio de la equidad, price of fairness, max-min, reparto equitativo, atender al más rezagado, reparto parejo]
preguntas: ["¿Reparto igual o donde rinde más?", "¿Cuánto cuesta ser equitativo?"]
respuesta: "Repartir donde más rinde puede dejar a un grupo sin nada. Un reparto parejo llega a menos gente en total, y esa diferencia se puede calcular y discutir."
figura: reparto-justo
confunde:
  - [pesos-ingreso, "Allí un sol vale más para quien tiene menos. Aquí no se ponen pesos: se compara el total de cada regla."]
  - [reparto, "Reparte entrevistas para que el error sea menor. Nadie recibe un servicio por eso."]
---
## La idea
En la ciudad, una hora de trabajo llega a más gente que en el campo. Si la meta es llegar al mayor número, todas las horas van a la ciudad. **La cuenta es correcta y el resultado puede ser inaceptable.**

Hay varias reglas, y cada una entiende distinto lo que es parejo:

| Regla | Qué iguala o busca |
|:--|:--|
| Mayor total | nada, solo llegar a más |
| Mismas horas | lo que se entrega |
| Mismo alcance | lo que se logra |

Lo que se deja de lograr es el **precio de la equidad:**
:::anota
$$\frac{\n{1}{\text{total mayor}}-\n{2}{\text{total con la regla}}}{\text{total mayor}}$$
1 arriba | sin mirar a quién
2 abajo | repartiendo parejo
:::
Conviene presentarlo en los dos sentidos: cuánta gente menos en total y cuánta más en el grupo que no recibía nada.

## Un ejemplo resuelto
Una organización inventada tiene 100 horas. En la ciudad, cada hora llega a 6 personas. En el campo, a 3.

| Regla | Horas en la ciudad | Ciudad | Campo | Total | Se deja de lograr |
|:--|--:|--:|--:|--:|--:|
| Mayor total | 100 | 600 | 0 | 600 | 0 % |
| Mismas horas | 50 | 300 | 150 | 450 | 25 % |
| Mismo alcance | 33.3 | 200 | 200 | 400 | 33 % |

Para llegar a la misma gente en los dos lados:
:::anota
$$\n{1}{6h}=\n{2}{3(100-h)}\;\Rightarrow\;h=33.3$$
1 abajo | alcance en la ciudad
2 arriba | alcance en el campo
:::
**Dar las mismas horas no da el mismo resultado.** El campo recibe la mitad de personas atendidas.

**La pérdida suele ser menor de lo que muestra esta cuenta.** Aquí la última hora en la ciudad rinde igual que la primera. Si rinde cada vez menos, pasar horas al campo cuesta poco.

## Problemas
### Horas para un mismo alcance
Hay 80 horas. En la zona A cada hora llega a 5 personas y en la B, a 3. ¿Cuántas horas van a A para llegar a la misma gente en las dos?
:::respuesta 30 0.01 horas
Correcto. Son 150 personas en cada zona.
:::
:::si 50
Son las horas de B. La zona donde cuesta más recibe más horas.
:::
:::si 40
Eso iguala las horas. A llegaría a 200 personas y B, a 120.
:::
:::pista
$5h=3(80-h)$.
:::
:::solución
$8h=240$, así que $h=30$.
:::
### Precio de una regla
El plan que llega a más personas alcanza a 320. Con un mínimo por zona se llega a 240. ¿Qué porcentaje se deja de lograr?
:::respuesta 25 0.01 %
Correcto.
:::
:::si 33.33
Dividiste entre 240. Se compara con el mayor total posible.
:::
:::pista
Lo que se pierde entre el mayor total.
:::
:::solución
$(320-240)/320=0.25$.
:::
### Quién fija la regla
El equipo técnico calculó las tres reglas. ¿Quién elige?
:::opciones
- La autoridad o el directorio, con las tres cuentas a la vista :: Correcto. Es una decisión sobre qué se considera justo.
- El equipo técnico, con la que da mayor total :: Esa también es una postura: que no importa quién recibe.
- La que sea más fácil de calcular :: La facilidad no hace justo un reparto.
:::
:::pista
¿Es una pregunta sobre números?
:::
:::solución
El análisis muestra qué se gana y qué se pierde. La elección, y quién la tomó, quedan por escrito.
:::

## Cuándo no vale
- **La necesidad es distinta.** Si el campo tiene el doble de enfermos, igualar el alcance todavía lo deja atrás. Se compara con la gente que necesita el servicio.
- **Igualar hacia abajo.** Si una zona casi no puede mejorar, exigir el mismo alcance deja mal a las dos. Se usa un mínimo por zona.
- **El rendimiento bajo tiene arreglo.** Una hora en el campo puede rendir poco por el transporte. Mejorarlo cambia toda la cuenta.

## En R
```r
llega <- c(ciudad = 6, campo = 3); horas <- 100
igual <- horas * (1 / llega) / sum(1 / llega)          # horas que igualan el alcance
round(igual, 1); igual * llega                         # 33.3 y 66.7 horas; 200 y 200 personas
planes <- cbind(total = c(100, 0), horas = c(50, 50), alcance = igual)
t <- colSums(planes * llega); round(100 * (1 - t / max(t)))   # 0, 25 y 33 %
```

## Para el informe
"Concentrar las horas en la ciudad llegaría a 600 personas y a ninguna del campo. Repartirlas para alcanzar a la misma gente en los dos lugares llega a 400. El directorio debe decidir si acepta esa diferencia."

## Dónde leerlo
Bertsimas, Farias y Trichakis, <a href="https://www.mit.edu/~dbertsim/papers/Fairness/The%20Price%20of%20Fairness.pdf" target="_blank" rel="noreferrer">The Price of Fairness</a>. Prueban que, si dos grupos podrían lograr lo mismo por separado, atender primero al que está peor cuesta como mucho 11 % del total. Con cinco grupos, hasta 44 %. En inglés.
