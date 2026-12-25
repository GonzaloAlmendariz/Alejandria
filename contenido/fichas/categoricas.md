---
en: dummy variable, indicator variable, reference category
simbolos: ["1[Sierra]"]
alias: [variables categóricas, variable dummy, dummies, variable indicadora, variable ficticia, categoría de referencia, categoría base]
preguntas: ["¿Cómo meto la región en una regresión?", "¿Contra qué se compara cada categoría?"]
respuesta: "Una variable con k categorías entra como k menos 1 columnas de ceros y unos. Cada coeficiente es la diferencia con la categoría que quedó fuera, la de referencia."
formula: |
  $$\hat y=\n{1}{a}+\n{2}{b_1}\,\mathbf 1[\text{Sierra}]+\n{3}{b_2}\,\mathbf 1[\text{Selva}]$$
  1 abajo | el promedio de la Costa, la referencia
  2 arriba | Sierra menos Costa
  3 abajo | Selva menos Costa
  lee | lo predicho es a, más b uno si es Sierra, más b dos si es Selva.
figura: categoricas
confunde:
  - [interaccion, "Las indicadoras cambian la altura de cada grupo. Para que también cambie la pendiente hace falta una interacción."]
  - [anova, "Una regresión con una sola variable categórica es un análisis de varianza. Da la misma $F$."]
---
## La idea
La región no es un número. Poner Costa = 1, Sierra = 2 y Selva = 3 obligaría a que la Selva esté tan lejos de la Sierra como la Sierra de la Costa. En su lugar se usan columnas de ceros y unos:

| Hogar | Región | $\mathbf 1[\text{Sierra}]$ | $\mathbf 1[\text{Selva}]$ |
|:--|:--|--:|--:|
| 1 | Costa | 0 | 0 |
| 2 | Sierra | 1 | 0 |
| 3 | Selva | 0 | 1 |

La Costa no necesita columna: es quien tiene cero en las dos. Agregarla sería repetir información, y la regresión no tendría una solución única.

**La referencia no cambia el modelo.** Con otra, los coeficientes son otros números y las predicciones, las mismas. Cambia qué comparaciones salen directo en la tabla. Conviene elegir un grupo grande y con sentido para el lector: la situación actual, el grupo sin programa o la capital.

**La variable entera** se prueba con una sola prueba conjunta. Mirar las estrellas de cada categoría depende de cuál quedó fuera.

## Un ejemplo resuelto
El puntaje promedio es 62 en la Costa, 55 en la Sierra y 50 en la Selva:
:::anota
$$\hat y=\n{1}{62}-\n{2}{7}\,\mathbf 1[\text{Sierra}]-\n{3}{12}\,\mathbf 1[\text{Selva}]$$
1 abajo | la Costa
2 arriba | $55-62$
3 abajo | $50-62$
:::

Con la Selva como referencia sería $50+12\,\mathbf 1[\text{Costa}]+5\,\mathbf 1[\text{Sierra}]$. Los tres promedios son iguales.

La diferencia entre Sierra y Selva, 5 puntos, no aparece en la primera tabla. Se puede restar, $-7-(-12)=5$, y su error no sale de los otros dos: hay que pedirlo o cambiar la referencia.

Si además hay otras variables, cada coeficiente compara regiones **con lo demás igual**.

## Problemas
### Predicción con dos variables
$\hat y=40+6\,\mathbf 1[\text{urbano}]+9\,\mathbf 1[\text{secundaria}]+15\,\mathbf 1[\text{superior}]$. La referencia es rural con primaria. ¿Cuál es el puntaje predicho de alguien urbano con superior?
:::respuesta 61
Correcto.
:::
:::si 70
Sumaste también secundaria. Cada persona está en una sola categoría de educación.
:::
:::si 55
Falta el 6 de urbano.
:::
:::pista
Intercepto, urbano y superior.
:::
:::solución
$40+6+15=61$.
:::
### Cantidad de columnas
Un modelo incluye el nivel educativo, con 5 categorías, y la región, con 4. ¿Cuántas columnas de ceros y unos agrega?
:::respuesta 7
Correcto.
:::
:::si 9
Cada variable deja una categoría fuera.
:::
:::si 8
Se quita una por variable, no una en total.
:::
:::pista
$k-1$ por cada una.
:::
:::solución
$4+3=7$.
:::
### Categoría sin estrella
Con la Costa como referencia, la Sierra sale significativa y la Selva no. ¿Se puede decir que la Sierra y la Selva son distintas?
:::opciones
- No: cada una se comparó solo con la Costa :: Correcto. Para compararlas hace falta su propia diferencia, con su error.
- Sí, porque una es significativa y la otra no :: La Selva puede tener un coeficiente parecido y menos casos.
- Sí, si el $R^2$ es alto :: El $R^2$ no compara categorías.
:::
:::pista
¿Qué dos grupos compara cada coeficiente?
:::
:::solución
Se cambia la referencia a la Selva y se lee el coeficiente de la Sierra. Es un error muy común en informes con muchas categorías.
:::

## Cuándo no vale
- **Con categorías de muy pocos casos,** el coeficiente es puro ruido. Se juntan con otra que tenga sentido, antes de ver el resultado.
- **Si las categorías tienen orden,** como el nivel educativo, tratarlas como sueltas es seguro y desperdicia el orden.
- **"No sabe" y "no responde"** no son una categoría más si se quiere describir a la población. Son [[faltantes|datos faltantes]].
- **Con cientos de categorías,** como distritos, conviene un [[multinivel|modelo multinivel]].

## En R
```r
y <- c(60, 64, 53, 57, 48, 52); r <- factor(rep(c("Costa", "Sierra", "Selva"), each = 2))
coef(lm(y ~ relevel(r, "Costa")))     # 62, Selva -12, Sierra -7
coef(lm(y ~ relevel(r, "Selva")))     # 50, Costa 12, Sierra 5
anova(lm(y ~ r))$F[1]                 # 9.08, la prueba de la variable entera
```

## Para el informe
"Frente a la Costa, el puntaje es 7 puntos menor en la Sierra y 12 en la Selva, con igual edad y educación." La referencia se nombra siempre, también en la tabla.

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/model-mlr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 8, en inglés: variables indicadoras y nivel de referencia.
