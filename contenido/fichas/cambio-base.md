---
en: rebasing and splicing index numbers, chain linking
simbolos: []
alias: [cambio de base, empalme de series, empalmar, encadenar índices, año base, rebasing, splicing, serie empalmada]
preguntas: ["El índice cambió de base. ¿Cómo sigo la serie?", "¿Por qué el mismo mes tiene dos valores distintos?"]
respuesta: "Se busca un mes que tenga valor en las dos series. La división entre esos dos valores es el factor que lleva una a la escala de la otra."
formula: |
  $$\text{serie nueva en base vieja}=\n{1}{N_t}\cdot\frac{\n{2}{V_{\text{común}}}}{\n{3}{N_{\text{común}}}}$$
  1 abajo | el valor en la base nueva
  2 arriba | el mes común, en la base vieja
  3 abajo | el mes común, en la nueva
  lee | el valor en la base vieja es el valor nuevo por la división entre los dos valores del mes común.
confunde:
  - [deflactar, "Deflactar pasa montos en soles a otro año. Aquí se pasa el propio índice a otra escala. La cuenta se parece y el resultado no son soles."]
---
## La idea
Un índice vale 100 en una fecha elegida, su **base**. Cada cierto tiempo la oficina de estadística actualiza la canasta y vuelve a empezar en 100. Quien necesita una serie larga tiene que unir las dos partes.

**Hay dos operaciones distintas:**

**Cambiar la referencia.** Es la misma serie, con el 100 en otra fecha. Se divide todo entre el valor de esa fecha y se multiplica por 100. Ninguna variación cambia.

**Empalmar.** Son dos series con canastas distintas que comparten un mes. Se multiplica una por un factor para que coincidan ese mes. Las variaciones de cada tramo se conservan.

El factor se calcula **una sola vez,** en el mes común. No se suma ni se resta: las variaciones son divisiones, y solo una multiplicación las deja iguales.

## Un ejemplo resuelto
Datos inventados. La serie vieja llegó a 140 en diciembre de 2021. La nueva vale 100 ese mismo mes.

| Mes | Base vieja | Base nueva | Serie empalmada |
|:--|--:|--:|--:|
| Dic. 2020 | 132 | | 132 |
| Dic. 2021 | 140 | 100 | 140 |
| Dic. 2022 | | 108 | 151.2 |
| Dic. 2023 | | 111.6 | 156.24 |

El factor es $140/100=1.4$, y $108\cdot1.4=151.2$.

**El alza de tres años** es $156.24/132=1.184$: 18.4 %. Ninguna de las dos series por separado la daba.

**Se comprueba** que cada variación siga igual: $151.2/140=1.08$, lo mismo que $108/100$.

## Problemas
### Valor empalmado
La serie vieja vale 125 en el mes común y la nueva, 100. Un año después la nueva vale 110. ¿Cuánto vale en la escala vieja?
:::respuesta 137.5
Correcto.
:::
:::si 135
Sumaste los 10 puntos. En la escala vieja, un 10 % son 12.5 puntos.
:::
:::pista
El factor es $125/100$.
:::
:::solución
$110\cdot1.25=137.5$. El alza es 10 % en las dos escalas.
:::
### Otra fecha de referencia
Un índice vale 80 en 2015 y 120 en 2020. Si 2020 pasa a valer 100, ¿cuánto vale 2015?
:::respuesta 66.7 0.05
Correcto.
:::
:::si 60
Restaste los 20 puntos que sobran de 100. Hay que dividir entre 1.2.
:::
:::pista
Todo se divide entre 120 y se multiplica por 100.
:::
:::solución
$80/120\cdot100=66.7$. El alza sigue siendo 50 %.
:::
### Salto en el mes del empalme
Una tasa de empleo usa preguntas nuevas desde 2022. En ese mes común, la forma vieja da 60 % y la nueva, 56 %. ¿Qué arregla multiplicar por un factor?
:::opciones
- El dibujo de la serie, no la diferencia entre las preguntas :: Correcto. Une los niveles, y supone que la diferencia fue siempre la misma en proporción.
- Todo: desde ahí los años son comparables :: Solo si las dos formas miden lo mismo salvo una escala. Eso no se sabe con un mes.
- Nada, un porcentaje no se puede empalmar :: Se puede, si se declara y se explica el supuesto.
:::
:::pista
¿El factor de un mes vale para diez años atrás?
:::
:::solución
Si hay varios meses con las dos formas, se mira si el factor es estable. Si no lo es, se publican los dos tramos separados.
:::

## Cuándo no vale
- **Las partes empalmadas ya no suman el total.** Si se empalman por separado los alimentos y lo demás, su suma con pesos no da el índice general empalmado. No es un error de cálculo.
- **Un mes común con algo raro** contagia toda la serie. Conviene revisar el factor con otros meses, si existen.
- **Con puntos porcentuales,** como una tasa de pobreza, un factor puede dar valores imposibles. A veces es mejor recalcular los años viejos con la definición nueva.
- **Un empalme oficial manda.** Si la oficina de estadística publica la serie unida, se usa esa.

## En R
```r
vieja <- c(`2020` = 132, `2021` = 140); nueva <- c(`2021` = 100, `2022` = 108, `2023` = 111.6)
f <- vieja["2021"] / nueva["2021"]
serie <- c(vieja, nueva[-1] * f); round(serie, 2)                        # 132 140 151.2 156.24
round(100 * serie / serie["2021"], 1)                                    # 94.3 100 108 111.6
```

## Para el informe
"La serie une dos bases del índice. El empalme se hizo en diciembre de 2021, mes con valor en ambas, y conserva las variaciones de cada una. Los pesos de la canasta cambian en esa fecha."

## Dónde leerlo
<a href="https://www.ons.gov.uk/economy/inflationandpriceindices/articles/chainlinkinginbusinessprices/2020-07-20" target="_blank" rel="noreferrer">Chain-linking in business prices</a>, de la oficina de estadística del Reino Unido, en inglés: cómo une sus índices cada vez que cambia los pesos.
