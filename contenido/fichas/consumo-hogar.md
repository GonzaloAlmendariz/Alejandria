---
en: consumption aggregate
simbolos: [A, O, R, v, r, "δ"]
alias: [agregado de consumo, gasto del hogar, consumo per cápita, gasto per cápita, valor de uso, bienes duraderos, alquiler imputado, autoconsumo, consumption aggregate]
preguntas: ["¿Cómo mido el nivel de vida de un hogar?", "¿El gasto incluye la refrigeradora que compró?", "¿Qué hago con quien vive en casa propia?"]
respuesta: "Es el valor de todo lo que un hogar usó en un período, comprado o no. Con él se mide su nivel de vida y la pobreza monetaria."
formula: |
  $$C=\n{1}{A+O}+\n{2}{v\,(r+\delta)}+\n{3}{R}$$
  1 abajo | alimentos y otros gastos corrientes
  2 arriba | lo que se usa este año de lo que dura
  3 abajo | el alquiler que paga o pagaría
  lee | alimentos, más otros gastos, más el uso de los bienes que duran, más el alquiler.
figura: consumo-hogar
confunde:
  - [pobreza, "**\"Este mes compró una refrigeradora de 1500 soles, así que consumió 1500 más.\"** Es falso. La usará diez años. Se cuenta solo el uso de este mes. Si se contara la compra, dos hogares iguales parecerían muy distintos según qué mes les tocó. La pobreza compara este consumo con una línea."]
---
## La idea
Preguntar "¿cuánto gana al mes?" funciona mal donde el trabajo es por temporadas o informal. Por eso muchas encuestas miden **lo que el hogar consume**, que cambia menos de un mes a otro.

**Qué entra:**

- **Alimentos,** con lo comprado, lo que cosechó el hogar, lo que le regalaron y lo que comió fuera.
- **Otros gastos corrientes:** transporte, luz, ropa, colegio.
- **El uso de los bienes que duran,** como la cocina o la moto.
- **La vivienda:** el alquiler que paga, o el que pagaría si vive en casa propia.

**Qué queda fuera:** pagar una deuda, ahorrar, los impuestos, los gastos del negocio y los que ocurren muy de vez en cuando, como una boda. No es que no importen. Harían parecer rico por un mes a quien no lo es.

**La salud se discute.** Una operación cara sube el gasto y no mejora la vida de nadie frente a quien está sano. La guía clásica del Banco Mundial recomienda no incluirla. Lo importante es que las dos encuestas que se comparan hagan lo mismo.

**Lo que dura.** Si algo vale $v$, usarlo un año cuesta lo que se desgasta, $\delta$, y lo que ese dinero dejó de rendir, $r$.
:::anota
$$\n{1}{1200}\,(\n{2}{0.05}+\n{3}{0.15})=240$$
1 abajo | lo que vale hoy la refrigeradora
2 arriba | rendimiento, sin la inflación
3 abajo | lo que se gasta en un año
:::
Son 20 soles al mes.

## Un ejemplo resuelto
Son datos inventados. Un hogar de 4 personas, en un mes:

| | Soles |
|:--|--:|
| Alimentos comprados | 650 |
| Alimentos de su chacra, a precio de la zona | 100 |
| Alimentos regalados | 50 |
| Transporte, luz, ropa y colegio | 450 |
| Uso de la refrigeradora | 20 |
| Alquiler que pagaría por su casa | 500 |
| **Consumo** | **1770** |

:::anota
$$\frac{\n{1}{1770}}{\n{2}{4}}=442.50$$
1 arriba | consumo del hogar en el mes
2 abajo | por persona, sin distinguir edades
:::
Si sumas solo lo que salió de su bolsillo, son 1100 soles: 275 por persona. **La diferencia es la chacra, los regalos y la casa propia,** que son justo lo que distingue a muchos hogares rurales.

## Problemas
### Uso de un bien que dura
Una moto vale hoy 2400 soles. Pierde 20 % de su valor al año y el dinero rinde 5 %. ¿Cuánto consumo mensual representa?
:::respuesta 50 soles
Correcto.
:::
:::si 600
Ese es el uso de un año. Falta dividir entre 12.
:::
:::si 2400
Ese es su valor completo. En un mes se usa una parte chica.
:::
:::pista
Suma los dos porcentajes, aplícalos al valor y pásalo a meses.
:::
:::solución
$$\frac{2400\cdot(0.05+0.20)}{12}=\frac{600}{12}=50$$
:::
### Gasto que se deja fuera
¿Cuál de estos **no** se suma al consumo?
:::opciones
- La cuota de un préstamo :: Correcto. Pagar una deuda no es usar algo ahora. Lo que se compró con ese dinero ya se cuenta por su lado.
- Las papas de su propia chacra :: Se suman, al precio de la zona. El hogar las comió igual que si las hubiera comprado.
- El alquiler que pagaría por su casa propia :: Se suma. Si no, quien vive en casa propia parecería más pobre que un inquilino idéntico.
:::
:::pista
¿Cuál de los tres no es algo que el hogar usó ese mes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La forma de preguntar cambia la cifra.** Una lista larga de alimentos da más consumo que una corta, y recordar un mes da menos que recordar una semana. Ve [[recuerdo|período de recuerdo]]. No compares encuestas con listas distintas.
- **Los precios cambian según el lugar.** Los mismos 400 soles compran menos en Lima. Se ajusta antes de comparar.
- **Dividir entre personas** trata igual a un bebé y a un adulto, y no cuenta lo que se ahorra al vivir juntos. Hay escalas que lo corrigen. Conviene ver si el resultado cambia.
- **El alquiler imputado es débil** donde casi nadie alquila: no hay con qué comparar.
- **El consumo es del hogar.** No dice quién comió menos dentro de la casa.
- **Entre cuántos se divide** cambia quién sale pobre: [[tamano-hogar]].

## En R
```r
uso <- function(v, r, d) v * (r + d) / 12              # por mes
uso(1200, .05, .15); uso(2400, .05, .20)               # 20 y 50
consumo <- 650 + 100 + 50 + 450 + uso(1200, .05, .15) + 500
c(hogar = consumo, por_persona = consumo / 4, bolsillo = (650 + 450) / 4)  # 1770 442.5 275
```

## Para el informe
:::anota
"El consumo por persona {1:incluye alimentos producidos por el hogar, donaciones, uso de bienes duraderos y alquiler imputado}. {2:No incluye gastos de salud ni compras de bienes duraderos}."
1 arriba | lo que se suma sin haberse pagado
2 abajo | lo que se deja fuera, dicho
:::

## Dónde leerlo
- <a href="https://documents1.worldbank.org/curated/en/206561468781153320/pdf/Guidelines-for-constructing-consumption-aggregates-for-welfare-analysis.pdf" target="_blank" rel="noreferrer">Deaton y Zaidi, Banco Mundial</a>, abierto y en inglés. La guía clásica, con el uso de los bienes que duran.
- <a href="https://documents1.worldbank.org/curated/en/099225003092220001/pdf/P1694340e80f9a00a09b20042de5a9cd47e.pdf" target="_blank" rel="noreferrer">Mancini y Vecchi (2022)</a>, abierto y en inglés. La puesta al día, con ejemplos de encuestas recientes.
