---
en: seasonality in household surveys, spreading fieldwork
simbolos: []
alias: [campo repartido en el año, estacionalidad del gasto, encuesta en época de cosecha, trabajo de campo de doce meses, muestra repartida por meses, seasonality in household surveys]
preguntas: ["¿Importa en qué mes hago la encuesta?", "¿Por qué la ENAHO dura todo el año?"]
respuesta: "El gasto cambia con la época. Si el campo dura un mes, el resultado es el de ese mes. Para el año, la muestra se reparte en doce."
formula: |
  $$\bar y_{\text{año}}=\n{1}{\frac{4}{12}}\,\bar y_{\text{cosecha}}+\n{2}{\frac{8}{12}}\,\bar y_{\text{resto}}$$
  1 abajo | parte del año que dura la cosecha
  2 arriba | los otros ocho meses
  lee | el promedio del año es el de cada época, por la parte del año que dura.
figura: campo-anual
confunde:
  - [consumo-hogar, "**\"Pregunté por los últimos siete días y multipliqué por 52, así que tengo el gasto del año.\"** Es falso para un hogar, y también para todos si el campo fue en una sola época. En la otra ficha está qué preguntar. Aquí, cuándo."]
---
## La idea
Vas al campo en mayo, después de la cosecha. Hay comida en casa y dinero en la mano. En enero, las mismas familias gastan mucho menos. **La encuesta de mayo no miente: cuenta mayo.** El error es escribir que así es el año.

**La solución es repartir la muestra.** En lugar de 1200 hogares en un mes, 100 hogares cada mes. Con el mismo número de entrevistas, el promedio ya es del año. La guía de Naciones Unidas para medir el consumo de alimentos lo pide así: doce meses, con una o dos visitas por hogar.

**Lo que se reparte es cada zona, y no solo el total.** Si la sierra se visita en mayo y la costa en noviembre, la diferencia entre ellas mezcla el lugar con la época.

**Cada hogar sigue teniendo un solo mes.** Un hogar visitado en enero puede parecer pobre y no serlo en el año. Por eso el promedio sale bien, pero **los hogares se ven más desiguales de lo que son**.

En 945 hogares de pueblos de la India, de bajos ingresos, se midió el gasto mes a mes. En el año, el 29 % era pobre. Pero el **63 %** estuvo por debajo de la línea al menos un mes.

## Un ejemplo resuelto
Son datos inventados. El gasto mensual por persona en un distrito:

| Época | Meses | Gasto |
|:--|--:|--:|
| Cosecha | 4 | 480 soles |
| Resto | 8 | 330 soles |

:::anota
$$\n{1}{\tfrac4{12}}\cdot480+\tfrac8{12}\cdot330=\n{2}{380}$$
1 abajo | un tercio del año
2 arriba | promedio del año
:::
Si el campo es solo en cosecha, sale 480: **un 26 % de más.** Si es solo fuera de cosecha, 330: un 13 % de menos.

**Si ya se hizo en una sola época,** no se arregla con pesos, porque falta información. Se puede corregir solo con otra encuesta que tenga las dos épocas, y se dice.

## Problemas
### Promedio del año
La época seca dura 5 meses, con un gasto de 300 soles. La de lluvia dura 7 meses, con 420. ¿Cuál es el gasto mensual promedio en el año, en soles?
:::respuesta 370 soles
Correcto.
:::
:::si 360
Promediaste las dos épocas por igual. La de lluvia dura más.
:::
:::si 350
Cambiaste los meses de una época por los de la otra.
:::
:::pista
$(5\cdot300+7\cdot420)/12$.
:::
:::solución
$$\frac{1500+2940}{12}=370$$
:::
### Dos encuestas en fechas distintas
La línea de base se hizo en mayo de 2025 y la segunda medición, en noviembre de 2026. El gasto bajó 20 %. No hay grupo de comparación. ¿Qué se concluye?
:::opciones
- No se puede separar la época del cambio :: Correcto. Una baja así puede pasar todos los años entre mayo y noviembre.
- Que el gasto empeoró :: Sería cierto si las dos mediciones fueran del mismo mes.
- Que se corrige con la inflación :: Quita el cambio de precios. La cosecha sigue ahí.
:::
:::pista
¿Qué pasaría entre mayo y noviembre de un año normal?
:::
:::solución
La primera. La segunda medición se programa para el mismo mes que la primera.
:::
### Reparto por zona
Hay cuatro provincias y doce meses de campo. ¿Qué plan conviene?
:::opciones
- Una parte de cada provincia, cada mes :: Correcto. Cada provincia tiene su promedio del año, y se pueden comparar.
- Tres meses completos en cada provincia :: Es más barato en viajes, pero cada provincia queda con una época distinta.
- Todo en los tres meses más secos :: Se llega más fácil, y el resultado es el de esos meses.
:::
:::pista
¿Qué diferencia entre provincias sería solo de fechas?
:::
:::solución
La primera. Si los viajes cuestan demasiado, se puede ir cada tres meses a todas.
:::

## Cuándo no vale
- **El tema no cambia con la época.** Para saber si la vivienda tiene desagüe, un mes alcanza.
- **Se quiere saber qué hogares son pobres.** Con un solo mes por hogar no se sabe. Hacen falta varias visitas.
- **Los precios suben en el año.** Los gastos se llevan a soles de un mismo mes: ve [[deflactar|montos en soles de un mismo año]].
- **El clima cierra caminos.** Si en lluvias no se llega a algunas zonas, faltan justo los meses difíciles. Se reemplaza la fecha, y no la zona.

## En R
```r
anual <- function(meses, y) sum(meses * y) / 12
c(ejemplo = anual(c(4, 8), c(480, 330)), problema = anual(c(5, 7), c(300, 420)))     # 380 370
round(100 * (c(cosecha = 480, resto = 330) / 380 - 1))                               # 26 -13
```

## Para el informe
:::anota
"El trabajo de campo {1:se repartió en doce meses, dentro de cada provincia}. Las cifras {2:describen el promedio del año}. {3:Cada hogar se visitó una vez, por lo que no se clasifica su situación anual}."
1 arriba | el diseño
2 abajo | lo que se puede decir
3 abajo | lo que no
:::

## Dónde leerlo
- <a href="https://unstats.un.org/unsd/statcom/49th-session/documents/BG-Item3j-Guidelines-Food-Consumption-E.pdf" target="_blank" rel="noreferrer">Guía de Naciones Unidas sobre consumo de alimentos</a>, abierta y en inglés. Por qué doce meses y cuántas visitas.
- <a href="https://wagner.nyu.edu/files/faculty/publications/Merfeld%20and%20Morduch%20-%20Poverty%20at%20Higher%20Frequency%20-%208-9-24.pdf" target="_blank" rel="noreferrer">Merfeld y Morduch (2024)</a>, abierto y en inglés. La pobreza medida mes a mes.
