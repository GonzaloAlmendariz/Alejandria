---
en: equivalence scale, equivalised income
simbolos: []
alias: [escala de equivalencia, equivalente adulto, adulto equivalente, ingreso equivalente, ingreso per cápita, economías de escala del hogar, raíz del tamaño del hogar, escala ocde]
preguntas: ["¿Cómo comparo un hogar de una persona con uno de cinco?", "¿Basta dividir el ingreso entre los miembros?"]
respuesta: "Dividir entre los miembros supone que vivir juntos no ahorra nada. Una escala de equivalencia divide entre un número menor, porque la luz o el alquiler se comparten."
formula: |
  $$\frac{\n{1}{3000}}{\n{2}{\sqrt{4}}}=\n{3}{1500}$$
  1 arriba | ingreso del hogar
  2 abajo | raíz de sus cuatro miembros
  3 arriba | ingreso equivalente
  lee | tres mil dividido entre la raíz de cuatro da mil quinientos.
figura: tamano-hogar
confunde:
  - [consumo-hogar, "Ahí se decide qué gastos entran. Aquí, entre cuántos se divide el total."]
---
## La idea
Dos personas que viven juntas no necesitan dos cocinas ni dos alquileres. Con el mismo ingreso por persona, el hogar grande vive mejor que el chico. ¿Cuánto mejor? Hay varias respuestas, y se elige una:

| Forma de dividir | 1 adulto | 2 adultos | 2 adultos y 2 niños |
|:--|--:|--:|--:|
| Por persona | 1 | 2 | 4 |
| OCDE modificada | 1 | 1.5 | 2.1 |
| Raíz del tamaño | 1 | 1.41 | 2 |

**La OCDE modificada** cuenta 1 por el primer adulto, 0.5 por cada otra persona de 14 años o más y 0.3 por cada niño menor. La usa la oficina de estadística europea.

**No hay una escala verdadera.** Un estudio con ocho países encontró que lo que se ahorra viviendo juntos cambia mucho de un país a otro. Donde casi todo el gasto es comida, se comparte poco, y dividir entre los miembros se acerca más.

El Perú y el Banco Mundial miden la pobreza por persona. Para comparar con sus cifras se usa lo mismo.

## Un ejemplo resuelto
Dos hogares, con datos inventados:

| | Ingreso | Miembros | Por persona | Con la raíz |
|:--|--:|:--|--:|--:|
| A | 1200 | 1 adulto | 1200 | 1200 |
| B | 3000 | 2 adultos y 2 niños | 750 | 1500 |

:::anota
$$\n{1}{\frac{3000}{4}}=750\qquad\n{2}{\frac{3000}{\sqrt4}}=1500$$
1 abajo | supone que nada se comparte
2 arriba | supone que se comparte bastante
:::

Por persona, B es más pobre que A. Con la raíz, vive mejor. **La elección cambia quién aparece como pobre:** por persona salen más familias con niños, y con la raíz, más personas mayores que viven solas.

**Personas, no hogares.** Después de dividir, cada persona del hogar cuenta con ese ingreso. El hogar B entra cuatro veces.

## Problemas
### Ingreso con la raíz
Un hogar de 4 miembros recibe 3200 soles. ¿Cuál es su ingreso equivalente con la raíz del tamaño, en soles?
:::respuesta 1600 soles
Correcto.
:::
:::si 800
Eso es por persona. La raíz de 4 es 2.
:::
:::pista
$3200/\sqrt4$.
:::
:::solución
$3200/2=1600$.
:::
### Hogares pobres y personas pobres
De tres hogares, dos tienen 2 miembros y no son pobres. El tercero tiene 6 y es pobre. ¿Qué porcentaje de las personas es pobre?
:::respuesta 60 %
Correcto.
:::
:::si 33.3
Ese es el porcentaje de hogares. En el hogar pobre vive más gente.
:::
:::pista
Cuenta personas: 2, 2 y 6.
:::
:::solución
$6/10=60\,\%$. Como los hogares pobres suelen ser más grandes, la pobreza de personas es mayor que la de hogares.
:::
### Escala con adultos y niños
Con la escala OCDE modificada, un hogar de 3 adultos y 1 niño menor de 14 recibe 2760 soles. ¿Cuál es su ingreso equivalente, en soles?
:::respuesta 1200 soles
Correcto.
:::
:::si 690
Eso es por persona.
:::
:::si 1533.3
Contaste un solo adulto adicional. Son dos, con 0.5 cada uno, y el niño, 0.3.
:::
:::pista
El primer adulto vale 1 y los otros dos, 0.5 cada uno.
:::
:::solución
$1+0.5+0.5+0.3=2.3$, y $2760/2.3=1200$.
:::

## Cuándo no vale
- **No se comparan cifras con distinta escala.** Un Gini por persona y otro con la raíz no son el mismo número, aunque vengan de la misma encuesta.
- **Con una línea de pobreza por persona,** cambiar la escala obliga a rehacer la línea.
- **Supone que en el hogar se reparte por igual.** La diferencia entre lo que reciben mujeres, hombres y niños no se ve.

## En R
```r
h <- data.frame(ingreso = c(1200, 3000), miembros = c(1, 4), ninos = c(0, 2))
h$persona <- h$ingreso / h$miembros                                         # 1200 y 750
h$raiz <- h$ingreso / sqrt(h$miembros)                                      # 1200 y 1500
h$ocde <- h$ingreso / (1 + 0.5 * (h$miembros - h$ninos - 1) + 0.3 * h$ninos)  # 1200 y 1429
weighted.mean(h$persona < 800, h$miembros)                                  # 0.8: parte de las personas
```

## Para el informe
"El ingreso se dividió entre la raíz del número de miembros. Por persona, la pobreza de las familias con niños sería mayor. Las dos versiones están en el anexo."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Equivalisation" target="_blank" rel="noreferrer">Un resumen de las escalas más usadas</a> y <a href="https://docs.iza.org/dp13246.pdf" target="_blank" rel="noreferrer">un estudio de ocho países</a> que discute si una sola escala sirve para todos. En inglés.
