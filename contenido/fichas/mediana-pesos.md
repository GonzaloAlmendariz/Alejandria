---
en: weighted median, Woodruff interval
simbolos: ["wᵢ", "F(q)"]
alias: [mediana ponderada, mediana de una encuesta, percentil ponderado, cuantil de una encuesta, intervalo de Woodruff, ingreso mediano, weighted median, svyquantile]
preguntas: ["¿Cómo calculo la mediana con factores de expansión?", "¿Cómo saco el margen de error de una mediana?", "¿Puedo promediar las medianas de las regiones?"]
respuesta: "Es el valor donde se junta la mitad de los pesos. Se ordena a la gente de menor a mayor y se suman sus pesos hasta llegar al 50 %."
formula: |
  $$F(q)=\frac{\n{1}{\sum_{y_i\le q}w_i}}{\n{2}{\sum w_i}}$$
  1 arriba | el peso de los que tienen $q$ o menos
  2 abajo | el peso de toda la muestra
  lee | el peso de los que tienen $q$ o menos, entre el peso de todos. La mediana es el primer valor donde llega a la mitad.
figura: mediana-pesos
confunde:
  - [centro, "**\"Ordeno los 1000 datos y tomo el del medio.\"** Es falso en una encuesta con pesos. El del medio de la muestra no es el del medio de la población. En la otra ficha todos los datos cuentan igual."]
---
## La idea
El ingreso promedio sube con unas pocas casas muy ricas. Por eso se publica la mediana. En una encuesta, cada casa representa a una cantidad distinta de casas, y el medio se busca sumando pesos.

**El margen de error también se arma distinto.** No hay una fórmula directa y simple para el error de una mediana, pero sí para el de un porcentaje. La idea de Woodruff es usarlo:

1. Se busca la mediana: el ingreso con 50 % de las casas debajo.
2. Se calcula el error de ese **porcentaje**, con el diseño de la encuesta. Digamos, de 40 % a 60 %.
3. Se mira qué ingreso tiene 40 % debajo y cuál tiene 60 %. **Ese es el intervalo.**

Suele quedar más largo de un lado, porque los ingresos altos están más separados. Es correcto, y no se empareja.

Sirve igual para otros cortes: el 10 % más pobre o el 90 %.

## Un ejemplo resuelto
Son datos inventados. Cinco casas representan a 750.

| Ingreso | Peso | Peso acumulado | Parte |
|--:|--:|--:|--:|
| 800 | 100 | 100 | 13 % |
| 1200 | 300 | 400 | 53 % |
| 1500 | 200 | 600 | 80 % |
| 2500 | 100 | 700 | 93 % |
| 6000 | 50 | 750 | 100 % |

:::anota
$$\frac{100+\n{1}{300}}{\n{2}{750}}=0.53\ge0.5$$
1 arriba | con esta casa se pasa la mitad
2 abajo | la suma de los pesos
:::
**La mediana es 1200.** Sin pesos saldría 1500, la casa del medio.

**El intervalo,** ahora en una encuesta grande, también inventada:

| Ingreso | 1100 | 1300 | 1500 | 1800 | 2400 |
|:--|--:|--:|--:|--:|--:|
| Casas con eso o menos | 32 % | 40 % | 50 % | 60 % | 75 % |

El error estándar del 50 % es de 5 puntos, así que va de 40 % a 60 %. **La mediana es 1500, con un intervalo de 1300 a 1800.**

## Problemas
### Mediana con pesos
Cuatro productores venden 10, 20, 30 y 50 sacos. Pesan 2, 5, 1 y 4. ¿Cuál es la mediana?
:::respuesta 20
Correcto.
:::
:::si 25
Esa es la del medio sin pesos.
:::
:::si 29.2
Ese es el promedio con pesos.
:::
:::pista
Los pesos suman 12. La mitad es 6.
:::
:::solución
El acumulado es 2, 7, 8 y 12. Se pasa de 6 en el segundo productor, que vende 20.
:::
### Mediana del país
Tienes la mediana del ingreso de cada región y su población. ¿Cómo sacas la del país?
:::opciones
- Hay que volver a la base y sumar los pesos de todos :: Correcto. La mediana necesita la lista completa.
- Con el promedio de las medianas, según la población :: Eso sirve para promedios. Con medianas no da la del país.
- Con la mediana de las medianas :: Trata igual a una región chica y a Lima, y tampoco mira a las personas.
:::
:::pista
¿Se puede saber cuánta gente gana menos de 1500 en cada región con solo su mediana?
:::
:::solución
La primera. Si solo hay cuadros por tramos de ingreso, se suman los tramos y se busca dónde cae la mitad.
:::

## Cuándo no vale
- **La gente contesta en números redondos.** Muchos dicen 1500, y la mediana se queda pegada ahí. Entonces un cambio chico no la mueve, y de pronto salta.
- **Hay pocos casos cerca del corte.** Para el 5 % más rico el intervalo es enorme.
- **Se compara la mediana de dos grupos** mirando si los intervalos se tocan. Se calcula el intervalo de la diferencia, con [[replicas|réplicas]].
- **Hay pocos conglomerados.** El 1.96 se cambia por el valor de la [[t-no-z|distribución t]], con conglomerados menos estratos.
- **Los programas no dan siempre el mismo número.** Si la mitad cae justo entre dos valores, unos toman el menor y otros, el punto medio. Se dice cuál se usó.

## En R
```r
library(survey)
b <- data.frame(y = c(800, 1200, 1500, 2500, 6000), w = c(100, 300, 200, 100, 50))
coef(svyquantile(~y, svydesign(~1, weights = ~w, data = b), 0.5))      # 1200
median(b$y)                                                           # 1500, sin pesos
approx(c(.32, .40, .50, .60, .75), c(1100, 1300, 1500, 1800, 2400), c(.4, .6))$y   # 1300 1800
```

## Para el informe
:::anota
"El {1:ingreso mediano} del hogar es de 1500 soles (IC 95 %: {2:1300 a 1800}). La mitad de los hogares recibe eso o menos."
1 arriba | con factores de expansión
2 abajo | no es simétrico, y está bien
:::

## Dónde leerlo
- <a href="https://cdc.gov/nutrition-report/media/pdfs/2026/06/Appendix-D-508.pdf" target="_blank" rel="noreferrer">Centros de control de enfermedades de Estados Unidos</a>, abierto y en inglés. El intervalo de un percentil, paso a paso.
- <a href="https://search.r-project.org/CRAN/refmans/survey/html/svyquantile.html" target="_blank" rel="noreferrer">Ayuda de svyquantile</a>, abierta y en inglés. Las maneras de definir una mediana y su intervalo.
- @lohr(9.5) trata los intervalos para cuantiles.
