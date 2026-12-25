---
en: comparing domains, covariance between domain estimates
simbolos: ["ee₁", "ee₂", "ρ"]
alias: [comparación de grupos en una encuesta, diferencia entre subgrupos, covarianza entre dominios, prueba entre dominios, domain comparison, svycontrast]
preguntas: ["¿La diferencia entre hombres y mujeres es real?", "Los intervalos se cruzan, ¿entonces no hay diferencia?", "¿Uso la prueba t común con datos de encuesta?"]
respuesta: "Es la diferencia entre dos grupos de una misma encuesta, con su margen propio. Si los dos salen de las mismas manzanas, se mueven juntos, y ese margen suele achicarse."
formula: |
  $$\text{ee}(d)=\sqrt{\n{1}{\text{ee}_1^2+\text{ee}_2^2}-\n{2}{2\rho\,\text{ee}_1\text{ee}_2}}$$
  1 abajo | el error de cada grupo, al cuadrado
  2 arriba | lo que comparten por venir de las mismas manzanas
  lee | los dos errores juntos, menos lo que los grupos tienen en común.
figura: grupos-encuesta
confunde:
  - [tamano-comparar, "**\"Los intervalos se cruzan, así que no hay diferencia.\"** Es falso. Pueden cruzarse y la diferencia ser clara. Se mira el intervalo de la diferencia. En la otra ficha se decide, antes del campo, a cuántos entrevistar de cada grupo."]
---
## La idea
Una encuesta dice que 60 % de las mujeres y 52 % de los hombres aprueban algo. ¿Son 8 puntos de verdad?

**Mujeres y hombres viven en las mismas manzanas.** Si por suerte tocaron manzanas muy contentas, suben los dos. La diferencia casi no se entera. Ese vaivén común se llama **covarianza**, y se resta.

Depende de cómo se repartan los grupos:

| Grupos | Relación | Error de la diferencia |
|:--|:--|:--|
| Hombres y mujeres, en las mismas manzanas | positiva | menor que sin la resta |
| Costa y sierra, en estratos distintos | ninguna | la suma de los dos errores al cuadrado, y su raíz |
| Dos respuestas de una misma pregunta | negativa | mayor. Ve [[diferencia-opciones|diferencia entre dos opciones]] |

**Un cuadro publicado no trae la covarianza.** La oficina del censo de Estados Unidos da la fórmula sin ella y avisa que es una aproximación, que puede quedar corta o larga. También dice que mirar si los intervalos se cruzan no es una prueba válida.

## Un ejemplo resuelto
Son datos inventados. Mujeres: 60 %, con error estándar de 4 puntos. Hombres: 52 %, con 3. La correlación entre los dos resultados es 0.5.
:::anota
$$\sqrt{3^2+4^2-\n{1}{2\cdot0.5\cdot3\cdot4}}=\sqrt{13}=3.6$$
1 abajo | lo que se mueve en común: 12
:::
**La diferencia es de 8 puntos, con un intervalo de 0.9 a 15.1.** No incluye el cero.

Los intervalos por separado van de 52.2 a 67.8 y de 46.1 a 57.9. **Se cruzan,** y aun así la diferencia es clara. Sin restar la covarianza, el error sería 5 y el intervalo, de -1.8 a 17.8: se habría perdido.

## Problemas
### Error de la diferencia
Dos grupos tienen errores estándar de 3 y 5 puntos. Vienen de las mismas manzanas, con una correlación de 0.6. ¿Cuál es el error estándar de la diferencia?
:::respuesta 4
Correcto.
:::
:::si 5.83
Los trataste como dos encuestas distintas. Falta restar lo que tienen en común.
:::
:::si 8
Los errores no se suman así.
:::
:::si 16
Esa es la varianza. Falta la raíz.
:::
:::pista
$2\cdot0.6\cdot3\cdot5=18$.
:::
:::solución
$$\sqrt{9+25-18}=\sqrt{16}=4$$
Es menos que el error del segundo grupo solo.
:::
### Las mujeres frente al total
Quieres decir que las mujeres aprueban más que el total de la población. ¿Con qué las comparas?
:::opciones
- Con los hombres :: Correcto. Si aprueban más que los hombres, aprueban más que el total. Y la comparación queda entre dos grupos separados.
- Con el total, como si fueran dos encuestas :: Las mujeres están dentro del total. Comparten la mitad de los datos.
- Con el margen general de la encuesta :: Ese es de todos juntos, no de una diferencia.
:::
:::pista
¿Quiénes están en las dos cifras?
:::
:::solución
La primera. Si hace falta comparar con el total, el programa lo hace con la covarianza incluida.
:::

## Cuándo no vale
- **Son muchas comparaciones.** Con 20 grupos, alguna saldrá clara por suerte. Ve [[muchas|comparaciones múltiples]].
- **La diferencia es clara pero chica.** Con 20 000 entrevistas, un punto también lo es. Se dice si importa.
- **Los grupos difieren en otras cosas.** Que las mujeres aprueben más no dice que sea por ser mujeres. Se puede ajustar con una regresión.
- **Solo hay dos o tres conglomerados por grupo.** La correlación misma se estima muy mal.
- **La correlación no se conoce.** Se calcula sin ella y se dice. Con grupos de las mismas manzanas suele dar un margen de más.

## En R
```r
ee <- function(a, b, r) sqrt(a^2 + b^2 - 2 * r * a * b)
round(c(juntos = ee(3, 4, 0.5), sueltos = ee(3, 4, 0)), 2)       # 3.61 5.00
round(8 + c(-1, 1) * 1.96 * ee(3, 4, 0.5), 1)                    # 0.9 15.1
library(survey); data(api)                                      # base del paquete
d <- svydesign(~dnum, weights = ~pw, data = apiclus1)
m <- svyby(~api00, ~sch.wide, d, svymean, covmat = TRUE)         # covmat guarda la covarianza
svycontrast(m, c(Yes = 1, No = -1))
```

## Para el informe
:::anota
"La aprobación es {1:8 puntos mayor entre las mujeres} (IC 95 %: 0.9 a 15.1). El intervalo {2:considera que ambos grupos provienen de las mismas manzanas}."
1 arriba | la diferencia, no dos cifras sueltas
2 abajo | la covarianza, dicha
:::

## Dónde leerlo
- <a href="https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf" target="_blank" rel="noreferrer">Oficina del censo de Estados Unidos</a>, abierto y en inglés. Cómo comparar dos cifras publicadas y por qué no basta con ver si los intervalos se cruzan.
- <a href="https://support.sas.com/content/dam/SAS/support/en/technical-papers/comparing-domain-statistics-in-survey-data-analysis-with-proc-surveymeans.pdf" target="_blank" rel="noreferrer">SAS, comparación de dominios</a>, abierto y en inglés. La fórmula con la covarianza y un ejemplo.
- @lohr(4.3) trata los dominios, y @lohr(11.3), la comparación de medias.
