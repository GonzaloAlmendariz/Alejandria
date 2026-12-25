---
en: road traffic death rate
simbolos: []
alias: [muertes por accidentes de tránsito, siniestros viales, seguridad vial, tasa de accidentes, muertes por kilómetro, exposición, road deaths, fatality rate]
preguntas: ["¿Cómo comparo los accidentes de dos regiones?", "¿Es más peligrosa la moto que el auto?"]
respuesta: "Depende de entre qué se divide. Por habitante dice cuánto pesa el problema en la salud. Por kilómetro recorrido dice qué tan peligroso es moverse."
formula: |
  $$\n{1}{\frac{M}{P}}=\n{2}{\frac{K}{P}}\cdot\n{3}{\frac MK}$$
  1 abajo | muertes por habitante
  2 arriba | kilómetros por habitante
  3 abajo | muertes por kilómetro
  lee | se muere más si se viaja más o si cada kilómetro es más peligroso.
figura: muertes-transito
confunde:
  - [incidencia, "**\"La región con más muertes por habitante tiene las pistas más peligrosas.\"** Es falso: puede que solo se viaje más. La otra ficha mide casos nuevos en un tiempo. Aquí se separa cuánto se expone la gente y cuánto riesgo tiene cada kilómetro."]
---
## La idea
Dos regiones tienen 15 muertes por cada 100 000 habitantes al año. En una casi todos tienen auto y recorren distancias largas. En la otra casi nadie. **La segunda es mucho más peligrosa por kilómetro.**

**Tres divisores, tres preguntas:**
- **Por habitante:** ¿cuánto pesa en la salud de la gente? Se compara con otras causas de muerte.
- **Por vehículo:** ¿cuánto riesgo hay por auto registrado? Es fácil de conseguir y engañoso si muchos vehículos no están registrados.
- **Por kilómetro recorrido:** ¿qué tan seguro es moverse? Pide un conteo de tránsito, y casi nunca está.

**El orden cambia según el divisor.** En 2023, Australia y Corea tuvieron casi la misma tasa por habitante: 4.7 y 4.9 por cada 100 000. Por cada 10 000 vehículos, Corea tuvo 0.86 y Australia, 0.59.

**El numerador también se discute.** El acuerdo internacional cuenta a quien muere hasta **30 días** después del choque. Un registro que solo cuenta a los que mueren en el lugar se queda corto.

**Por eso las cifras de un mismo país no coinciden.** Para 2021, la Organización Mundial de la Salud calcula para el Perú 12.7 muertes por cada 100 000 habitantes. Es una estimación suya, que puede ser mayor que lo registrado. El registro del Ministerio de Transportes contó 3328 muertes en 2022. Al citar se dice de quién es el número.

## Un ejemplo resuelto
Son datos inventados, en un año.

| Medio | Muertes | Kilómetros, en millones | Por cada 100 millones de km |
|:--|--:|--:|--:|
| Auto | 120 | 12 000 | 1 |
| Moto | 90 | 900 | 10 |

:::anota
$$\frac{\n{1}{90}}{900}\cdot100=\n{2}{10}$$
1 arriba | muertes en moto
2 abajo | diez veces la del auto
:::
**Mueren más personas en auto, y la moto es diez veces más peligrosa por kilómetro.** Si la mitad de los que van en auto se pasa a la moto, las muertes suben mucho.

## Problemas
### Tasa por habitantes
Una región de 800 000 habitantes tuvo 120 muertes por choques en un año. ¿Cuántas son por cada 100 000 habitantes?
:::respuesta 15
Correcto.
:::
:::si 6.7
Dividiste al revés: esos son miles de habitantes por muerte.
:::
:::si 0.15
Esa es la tasa por cada mil.
:::
:::pista
800 000 son 8 veces 100 000.
:::
:::solución
$$\frac{120}{8}=15$$
:::
### Dos carreteras
En la carretera A hubo 6 muertes y se recorrieron 300 millones de kilómetros. En la B, 4 muertes y 100 millones. ¿Cuántas veces es la tasa por kilómetro de B la de A?
:::respuesta 2
Correcto. A tiene 2 por cada 100 millones y B, 4.
:::
:::si 0.67
Comparaste solo las muertes, sin los kilómetros.
:::
:::si 0.5
Está al revés: B es la más peligrosa.
:::
:::pista
$6/300$ y $4/100$.
:::
:::solución
$$\frac{4/100}{6/300}=\frac{4}{2}=2$$
Con tan pocas muertes, la diferencia puede ser azar.
:::
### Muertes que suben
Las muertes en las pistas de una ciudad subieron 10 % y los kilómetros recorridos, 25 %. ¿Qué se dice?
:::opciones
- Que hay más muertes, y que cada kilómetro es algo más seguro :: Correcto. $1.10/1.25=0.88$: la tasa por kilómetro bajó 12 %.
- Que las pistas son más peligrosas :: Por kilómetro bajó el riesgo.
- Que la ciudad mejoró :: Murió más gente. Por habitante, el problema creció si la población no subió tanto.
:::
:::pista
¿Cuánto cambió cada kilómetro?
:::
:::solución
La primera. Se informan las dos tasas y se explica qué mide cada una.
:::

## Cuándo no vale
- **Con pocas muertes.** De 3 a 6 en un distrito puede ser azar: [[distritos-chicos|tasas en distritos chicos]].
- **Después de un año malo.** Si se pone un semáforo en la esquina que tuvo más choques, el año siguiente baja igual: [[regresion-media|regresión a la media]].
- **Peatones y pasajeros.** Dividir entre kilómetros de auto no sirve para quien camina. Se usa lo que camina la gente.
- **Heridos.** Se registran mucho peor que las muertes, y cambia de una comisaría a otra.

## En R
```r
m <- c(auto = 120, moto = 90); km <- c(12000, 900)
100 * m / km                                                   # 1 10
c(120 / 8, (4 / 100) / (6 / 300), 1.10 / 1.25)                 # 15.00 2.00 0.88
```

## Para el informe
:::anota
"La región tuvo {1:15 muertes por cada 100 000 habitantes}, {2:según el registro del ministerio}. {3:No hay datos de kilómetros recorridos, así que no se compara el riesgo de sus carreteras}."
1 arriba | por qué se dividió
2 abajo | de quién es la cifra
3 abajo | lo que no se puede decir
:::

## Dónde leerlo
- <a href="https://www.paho.org/pub/es/salvar-vidas-promoviendo-enfoque-sistemas-seguros-americas/magnitud-problema-muertes-siniestros-transito.html" target="_blank" rel="noreferrer">OPS, muertes en las pistas de América</a>, abierto y en español. La tasa del Perú, la regla de 30 días y por qué se estima.
- <a href="https://www.bitre.gov.au/sites/default/files/documents/international_comparisions_2023.pdf" target="_blank" rel="noreferrer">BITRE, comparación entre países, 2023</a>, abierto. Tasas por habitante, por vehículo y por kilómetro.
- <a href="https://www.expreso.com.pe/actualidad/cerca-de-5000-fallecidos-por-accidentes-de-transito-mtc-atu-noticia/" target="_blank" rel="noreferrer">Expreso</a>, con las cifras del observatorio del ministerio para 2022.
