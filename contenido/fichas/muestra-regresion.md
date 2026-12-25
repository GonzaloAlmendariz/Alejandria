---
en: sample size for a regression coefficient
simbolos: ["R²_x", "s_x²"]
alias: [muestra para una regresión, tamaño de muestra para regresión, casos por variable, sample size regression, poder de un coeficiente]
preguntas: ["¿Cuántos casos necesito para una regresión con diez variables?", "¿Agregar controles me obliga a tener más muestra?"]
respuesta: "No depende de cuántas variables haya, sino de cuánto se parece la que interesa a las demás. Un control que explica el resultado reduce la muestra necesaria."
formula: |
  $$n=\frac{\n{1}{2.8^2}\;\n{2}{\sigma^2}}{\n{3}{b^2}\,s_x^2\,(1-\n{4}{R^2_x})}$$
  1 arriba | para 80 % de poder
  2 arriba | varianza de lo que no se explica
  3 abajo | el efecto que se quiere ver
  4 abajo | cuánto repiten las otras variables
  lee | ene es dos punto ocho al cuadrado por sigma al cuadrado, entre be al cuadrado, por la varianza de equis, por uno menos erre cuadrado de equis.
figura: muestra-regresion
calculadora: muestra-regresion
apuesta:
  p: "Se estudia el efecto de la educación en el ingreso. Se agrega como control la educación de la madre, que se parece mucho a la del hijo. ¿Qué pasa con la muestra necesaria?"
  o: ["Sube, porque queda menos educación propia que comparar", "Baja, porque hay más información", "No cambia"]
  x: "La regresión compara a personas con madres iguales y educación distinta. Si casi van juntas, hay pocas."
confunde:
  - [muestra-modelo, "Esa ficha es para predecir con todas las variables. Esta, para medir bien una sola."]
  - [colinealidad, "Allí se diagnostica después. Aquí el mismo número entra antes, en el cálculo de la muestra."]
---
## Notación
Se quiere saber cuánto sube el ingreso mensual por cada año de educación, con otras variables como control. Son datos inventados.
- $b$ | **El efecto que se quiere detectar.** | $30$ soles por año
- $\hat b$ | **El efecto que sale de la muestra.** |
- $\sigma$ | **La desviación de lo que no se explica:** ingresos de personas iguales en todas las variables. | $600$ soles
- $s_x^2$ | **La varianza de la variable que interesa.** | $16$, porque la desviación es de 4 años
- $R^2_x$ | **Cuánto anticipan las otras variables a la que interesa.** Va de 0 a 1. | $0.3$

### Símbolos de fichas anteriores
- $n$ | **Los casos.** |
- $r_i$ | **El residuo de la educación:** lo que no anticipan las otras variables. |
- $2.8$ | **Los errores estándar que separan al efecto de cero** con 80 % de poder: $1.96+0.84$. |

## Definición y supuestos
El coeficiente de una variable, con otras de control, solo usa la parte de ella que las demás no anticipan.

Se supone que:
1. Los casos se eligieron por separado.
1. Lo que no se explica varía parecido en todos los casos.
1. La relación es una recta, y no falta una variable que confunda.

## Teorema
### a. Error de un coeficiente
:::anota
$$V(\hat b)\approx\frac{\n{1}{\sigma^2}}{n\,s_x^2\,\n{2}{(1-R^2_x)}}$$
1 arriba | baja si los controles explican el resultado
2 abajo | baja si los controles repiten la variable
:::
### b. Muestra
$n=\dfrac{2.8^2\,\sigma^2}{b^2s_x^2(1-R^2_x)}$.
### c. La cantidad de variables
Agregar un control que no se parece a la variable ni explica el resultado no cambia (b).

## Demostración
**El plan.** Se limpia la educación de lo que anticipan las otras variables. El coeficiente es una suma de ingresos con pesos, y de ahí sale su varianza.

### 1. Una suma con pesos
El coeficiente se obtiene con los residuos $r_i$ de la variable:
$$\hat b=\frac{\sum r_iy_i}{\sum r_i^2}$$
Cada $y_i$ varía $\sigma^2$ por su cuenta y tiene un peso $r_i/\sum r_i^2$. Se suman los pesos al cuadrado:
:::anota
$$V(\hat b)=\sigma^2\frac{\n{1}{\sum r_i^2}}{\bigl(\sum r_i^2\bigr)^2}=\frac{\sigma^2}{\sum r_i^2}$$
1 arriba | uno de los dos se cancela
:::
:::usa residuos
Un coeficiente con controles es el de una regresión con la variable ya limpia.
:::
:::usa var-combinacion
La varianza de una suma con pesos es la suma de cada peso al cuadrado por su varianza.
:::
### 2. Lo que queda de la variable
La varianza de la educación es $s_x^2$. Las otras variables anticipan una parte $R^2_x$. Queda $1-R^2_x$:
$$\sum r_i^2\approx n\,s_x^2(1-R^2_x)$$
**Queda probado (a).** Si el control nuevo no cambia $R^2_x$ ni $\sigma^2$, nada cambia. **Queda probado (c).**
:::cuenta Educación propia
De la varianza de 16 quedan $16\cdot0.7=11.2$.
:::
### 3. Del error a la muestra
Para 80 % de poder, $b$ debe valer 2.8 errores: $b^2=2.8^2\,V(\hat b)$. Se reemplaza (a) y se despeja $n$. **Queda probado (b).**
:::usa tamano
Es la misma condición de poder que al comparar dos porcentajes.
:::
:::cuenta Ingreso y educación
$\dfrac{7.84\cdot360\,000}{900\cdot11.2}=280$ personas.
:::

## Un ejemplo resuelto
Cuántos casos para ver 30 soles por año de educación:

| Controles | $\sigma$ | $R^2_x$ | Casos |
|:--|--:|--:|--:|
| Ninguno | 600 | 0 | 196 |
| Educación de la madre | 600 | 0.3 | 280 |
| La madre y el tipo de trabajo | 500 | 0.3 | 194 |

:::anota
$$\frac{7.84\cdot\n{1}{500^2}}{900\cdot16\cdot\n{2}{0.7}}=194$$
1 arriba | el trabajo explica parte del ingreso
2 abajo | la madre repite parte de la educación
:::

**Hay controles que ayudan y controles que cuestan.** El de la madre cuesta, y puede ser indispensable para no confundir su efecto con el del hijo. Se incluye por eso, no por la muestra.

La regla de "diez casos por variable" no mira nada de esto. Con tres variables pediría 30.

## Problemas
### Muestra con controles parecidos
$\sigma=10$, el efecto buscado es 1 por unidad, la variable tiene una desviación de 2 y las otras anticipan la mitad de ella. ¿Cuántos casos hacen falta? Usa 2.8.
:::respuesta 392 2 casos
Correcto.
:::
:::si 196
Falta dividir entre $1-0.5$.
:::
:::pista
$7.84\cdot100/(1\cdot4\cdot0.5)$.
:::
:::solución
$784/2=392$. El doble que sin los otros controles.
:::
### Grupo del 20 %
La variable es "participó en el programa", y participa el 20 %. $\sigma=10$ y el efecto buscado es 4. Sin otras variables, ¿cuántos casos hacen falta?
:::respuesta 306 2 casos
Correcto.
:::
:::si 196
Esa es la muestra con la mitad en cada grupo.
:::
:::si 245
Usaste 0.20 como varianza. La de un sí o no es $0.20\cdot0.80$.
:::
:::pista
La varianza de una variable de sí o no es $p(1-p)$.
:::
:::solución
$784/(16\cdot0.16)=306$.
:::
### Más encuestados o más diferencias
Se quiere medir el efecto de la distancia al colegio sobre la nota. Casi todos en la muestra viven a 1 km. ¿Qué ayuda más?
:::opciones
- Incluir familias que viven cerca y lejos :: Correcto. Al doblar la desviación de la distancia, la muestra necesaria baja a la cuarta parte.
- Encuestar a más familias del mismo barrio :: Ayuda poco: tienen casi la misma distancia.
- Agregar más variables de control :: No crean diferencias de distancia donde no las hay.
:::
:::pista
¿Dónde está $s_x^2$ en la fórmula?
:::
:::solución
La varianza de la variable divide. Una muestra que cubre bien el rango vale más que una grande con todos iguales.
:::
### Dos mitades
Con una variable de sí o no repartida en mitades y sin otros controles, demuestra que (a) da la varianza de una diferencia entre dos promedios.
:::pista
La varianza de la variable es $1/4$.
:::
:::solución
$V(\hat b)=\sigma^2/(n/4)=4\sigma^2/n$. La diferencia entre dos promedios de $n/2$ casos tiene varianza $\frac{\sigma^2}{n/2}+\frac{\sigma^2}{n/2}=\frac{4\sigma^2}n$. Es la misma.
:::

## Cuándo no vale
- **En muestras por conglomerados** se multiplica por el efecto de diseño, que cambia según la variable.
- **Con un resultado de sí o no,** la cuenta sirve de aproximación si la proporción no es extrema.
- **$\sigma$ y $R^2_x$ se adivinan.** Salen de una encuesta anterior. Se prueban dos o tres valores.
- **Con muy pocos casos por variable,** ni el error estándar es confiable.

## En R
```r
n <- function(b, s, sx, r2) (qnorm(0.975) + qnorm(0.80))^2 * s^2 / (b^2 * sx^2 * (1 - r2))
round(c(n(30, 600, 4, 0), n(30, 600, 4, 0.3), n(30, 500, 4, 0.3)))   # 196 280 195
set.seed(2)
detecta <- replicate(2000, {
  madre <- rnorm(280); educ <- 4 * (sqrt(0.3) * madre + sqrt(0.7) * rnorm(280))
  ingreso <- 1500 + 30 * educ + 100 * madre + rnorm(280, sd = 600)
  summary(lm(ingreso ~ educ + madre))$coef["educ", 4] < 0.05 })
round(100 * mean(detecta))                  # cerca de 80
```
Con 2.8 redondeado sale 194. Con todos los decimales, 195.

## Para el informe
"La muestra de 280 personas permite detectar una diferencia de 30 soles por año de educación, con 80 % de poder. Se supuso que la educación de la madre anticipa 30 % de la del encuestado."

## Dónde leerlo
La universidad estatal de Portland tiene <a href="https://web.pdx.edu/%7Enewsomj/mvclass/ho_sample%20size.pdf" target="_blank" rel="noreferrer">una guía corta sobre muestra y regresión</a>, que explica por qué las reglas de casos por variable fallan. En inglés.

## Explícalo sin mirar
1. Por qué un control puede subir la muestra necesaria.
1. Por qué otro control la puede bajar.
1. Qué se gana con una muestra donde la variable cambia mucho.
:::modelo Por qué un control puede subir la muestra necesaria.
El coeficiente compara a personas iguales en los controles y distintas en la variable. Si un control anticipa bien la variable, quedan pocas personas así. La variación útil es menor y hace falta más gente para el mismo error.
- Se compara a iguales en los controles.
- Queda solo la parte de la variable que no se anticipa.
- Con menos variación útil, más muestra.
falta | Decir que cada variable cuesta diez casos.
:::
