---
en: prediction interval
simbolos: ["ŷ₀", "x₀"]
alias: [intervalo de predicción, predicción individual, banda de predicción, intervalo para una nueva observación, pronóstico]
preguntas: ["¿Entre qué valores estará una persona nueva?", "¿Por qué el intervalo de predicción es tan ancho?"]
respuesta: "El intervalo de confianza ubica el promedio de quienes tienen cierto valor de X. El de predicción ubica a una persona nueva y es mucho más ancho."
formula: |
  $$V(y_0-\hat y_0)=\sigma^2\Bigl(\n{1}{1}+\n{2}{\frac1n}+\n{3}{\frac{(x_0-\bar x)^2}{\sum(x_i-\bar x)^2}}\Bigr)$$
  1 arriba | lo que varía una persona: no baja con más casos
  2 abajo | el error en la altura de la recta
  3 abajo | el error en la pendiente
  lee | la varianza del error de predicción es sigma cuadrado, por uno, más uno entre n, más la distancia de x cero al centro, al cuadrado, entre la suma de todas.
figura: prediccion
calculadora: prediccion
apuesta:
  p: "Una regresión se rehace con 100 veces más casos. ¿Qué pasa con el intervalo para predecir a una persona?"
  o: ["Casi no cambia", "Se vuelve 10 veces más angosto", "Se vuelve 100 veces más angosto"]
  x: "Más casos ubican mejor la recta. No hacen que las personas varíen menos."
confunde:
  - [intervalo, "**\"El 95 % de las personas está dentro del intervalo de confianza.\"** Es falso. Ese intervalo es para el promedio. Con muchos casos se vuelve finísimo y casi nadie queda adentro."]
  - [r-cuadrado, "Un $R^2$ alto no dice cuántas unidades te equivocas. El intervalo de predicción sí."]
---
## Notación
En las cuatro casas, el gasto se predice con las personas: $\hat y=2+x$. Los errores son −1, −1, 2 y 0.
- $x_0$ | **El valor de $X$ para el que se predice.** | $3$ personas
- $\hat y_0$ | **La predicción** en ese punto. | $5$ soles
- $y_0$ | **El valor de la persona nueva,** que todavía no se conoce. |
- $s$ | **El error típico de la regresión:** la desviación de los residuos, con $n-2$ abajo. | $1.73$
- $S$ | **La suma de las distancias al centro,** $\sum(x_i-\bar x)^2$. | $14$

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza real** alrededor de la recta. |
- $\bar x$ | **El promedio de $X$.** | $3$
- $a,\;b$ | **El intercepto y la pendiente** estimados. | $2$ y $1$
- $\alpha,\;\beta$ | **Los reales.** |
- $\varepsilon_0$ | **El error de la persona nueva:** lo que se aparta de la recta real. |
- $n$ | **El número de casos.** | $4$

## Definición y supuestos
Los dos intervalos tienen el mismo centro y distinto margen:
:::anota
$$\hat y_0\pm t\,s\sqrt{\n{1}{1}+\frac1n+\frac{(x_0-\bar x)^2}S}$$
1 arriba | se quita si interesa el promedio y no una persona
:::

El valor $t$ usa $n-2$ grados de libertad.

Se supone que:
1. La relación es una recta en ese rango.
1. La variación es la misma para todo $x$.
1. **Los errores son normales.** Para el promedio, el límite central ayuda. Para una sola persona no hay promedio que ayude, y este supuesto importa con cualquier $n$.
1. La persona nueva viene de la misma población.

## Teorema
### a. Error del promedio
:::anota
$$V(\hat y_0)=\sigma^2\Bigl(\n{1}{\frac1n}+\n{2}{\frac{(x_0-\bar x)^2}S}\Bigr)$$
1 abajo | la altura de la recta
2 abajo | la pendiente, que pesa más lejos del centro
:::
### b. Error para una persona
:::anota
$$V(y_0-\hat y_0)=\n{1}{\sigma^2}+V(\hat y_0)$$
1 abajo | la variación propia de la persona
:::
### c. Lo que no baja
:::anota
$$V(y_0-\hat y_0)\ \n{1}{\ge}\ \sigma^2$$
1 arriba | ni con una muestra infinita
:::

## Demostración
**El plan.** La recta siempre pasa por el promedio de los datos. Se escribe la predicción como ese promedio más la pendiente por la distancia al centro. Las dos partes no se mueven juntas y sus varianzas se suman. Para la persona se agrega su propio error, que no tiene que ver con los datos ya vistos.

### 1. Error de la recta
La recta pasa por $(\bar x,\bar y)$. Entonces:
:::anota
$$\hat y_0=\n{1}{\bar y}+\n{2}{b}\,(x_0-\bar x)$$
1 arriba | varía $\sigma^2/n$
2 abajo | varía $\sigma^2/S$
:::

El promedio y la pendiente no tienen covarianza: los pesos con que se calcula $b$ suman cero. Se suman las varianzas, con $(x_0-\bar x)^2$ delante de la segunda. **Queda probado (a).**
:::usa robusto
La varianza de la pendiente, con variación pareja, es $\sigma^2/\sum(x_i-\bar x)^2$.
:::
:::casas
$s^2=6/2=3$. Con 3 personas, el centro: $3\cdot\tfrac14=0.75$, y el error es 0.87. Con 6: $3\,(\tfrac14+\tfrac9{14})=2.68$, y el error es 1.64.
:::
### 2. Error de la persona
La persona nueva es $y_0=\alpha+\beta x_0+\varepsilon_0$. Su error $\varepsilon_0$ no participó en el cálculo de la recta, así que es independiente de $\hat y_0$:
:::anota
$$V(y_0-\hat y_0)=\n{1}{V(\varepsilon_0)}+\n{2}{V(\hat y_0)}$$
1 abajo | $\sigma^2$
2 arriba | lo del paso anterior
:::

**Queda probado (b).**
:::usa covarianza b
Con independencia, las varianzas se suman.
:::
:::casas
Con 3 personas: $3+0.75=3.75$, y el error es 1.94. Con 6: $5.68$ y 2.38.
:::
### 3. El piso
$V(\hat y_0)$ no puede ser negativa. Entonces la suma nunca baja de $\sigma^2$, aunque $n$ crezca y $V(\hat y_0)$ llegue a cero. **Queda probado (c).**
:::usa covarianza b
Una varianza es un promedio de cuadrados: nunca es negativa.
:::

## Un ejemplo resuelto
Con 100 estudiantes se predice el puntaje según las horas de estudio: $\hat y=40+2x$, con $s=8$. El promedio es 10 horas y $S=400$. ¿Qué se espera de quien estudia 12 horas?
:::anota
$$\hat y_0=40+2\cdot12=64,\qquad \sqrt{\n{1}{\frac1{100}}+\n{2}{\frac{4}{400}}}=0.141$$
1 abajo | la altura
2 abajo | la pendiente: 2 horas del centro
:::

| Pregunta | Error | Intervalo al 95 % |
|:--|--:|:--|
| Promedio de quienes estudian 12 horas | $8\cdot0.141=1.13$ | 61.8 a 66.2 |
| Un estudiante que estudia 12 horas | $8\cdot1.010=8.08$ | 48 a 80 |

El promedio se conoce muy bien. De un estudiante en particular se puede decir poco. Con un millón de estudiantes, el segundo intervalo iría de 48.3 a 79.7.

## Problemas
### Error del promedio
Una regresión con 25 casos tiene $s=10$. ¿Cuál es el error estándar de la predicción del promedio, en el centro de $X$?
:::respuesta 2
Correcto.
:::
:::si 10
Ese es el error de una persona, no el del promedio.
:::
:::si 0.4
Falta la raíz: es $10/\sqrt{25}$.
:::
:::pista
En el centro, el término de la pendiente es cero.
:::
:::solución
$10\cdot\sqrt{1/25}=2$.
:::
### Error para una persona
Una regresión con 25 casos tiene $s=10$. ¿Cuál es el error al predecir a una sola persona en el centro de $X$?
:::respuesta 10.2
Correcto. Casi todo es la variación de las personas.
:::
:::si 12
Sumaste 10 y 2. Se suman los cuadrados.
:::
:::si 2
Ese es el del promedio.
:::
:::pista
$\sqrt{10^2+2^2}$.
:::
:::solución
$\sqrt{104}=10.2$.
:::
### Cuál de los dos
Una municipalidad quiere estimar el gasto promedio de los hogares con 4 personas, para calcular un presupuesto. ¿Qué intervalo corresponde?
:::opciones
- El de confianza, para el promedio :: Correcto. El presupuesto depende del promedio de miles de hogares, donde los errores individuales se compensan.
- El de predicción, porque es más prudente :: Ubica a un hogar. Para un total exagera mucho la duda.
- Cualquiera, si hay muchos casos :: Con muchos casos es cuando más se diferencian.
:::
:::pista
¿Se decide sobre un hogar o sobre muchos?
:::
:::solución
El de predicción serviría para avisar a un hogar si su consumo es raro. Para el total se multiplica el promedio, con su intervalo de confianza.
:::
### Un valor fuera del rango
Los datos tienen entre 2 y 15 horas de estudio. Se predice el puntaje de alguien que estudia 40. El intervalo de predicción va de 91 a 149, en una prueba de 0 a 100. ¿Qué falló?
:::opciones
- Se salió del rango: la fórmula supone que la recta sigue igual :: Correcto. El intervalo incluye el azar, no la posibilidad de que la forma cambie.
- El intervalo es angosto porque faltan casos :: Con más casos entre 2 y 15 seguiría igual de mal.
- Había que usar el 99 % :: Uno más ancho seguiría centrado en 120.
:::
:::pista
¿Qué dicen los datos sobre 40 horas?
:::
:::solución
Nada. El término de la distancia al centro agranda el intervalo, pero supone que la recta es correcta. Entre 15 y 40 la relación pudo aplanarse.
:::
### Mejor lugar para predecir
Demuestra que el error de la predicción es el menor en $x_0=\bar x$, y que ahí vale $\sigma\sqrt{1+1/n}$.
:::pista
Solo un término depende de $x_0$.
:::
:::solución
En $1+\tfrac1n+\tfrac{(x_0-\bar x)^2}S$, el último término es un cuadrado entre un número positivo. Su menor valor es cero, en $x_0=\bar x$. Queda $\sigma^2(1+\tfrac1n)$ y su raíz es la que se pide.

Por eso las bandas de una regresión son más angostas en el centro.
:::

## Cuándo no vale
- **Si la variación cambia con $x$,** un solo $s$ da un intervalo ancho donde sobra y angosto donde falta. En [[lognormal|logaritmos]] suele mejorar.
- **Si los residuos no son normales,** el 95 % no se cumple, ni con miles de casos.
- **En otra población u otro año,** la recta puede ser distinta y el intervalo no lo sabe.
- **Con un modelo elegido entre muchos,** $s$ sale demasiado chico: [[sobreajuste]].
- **Con un bosque u otro modelo sin fórmula,** el margen se saca de casos apartados: [[intervalo-conforme]].
- **Para el rango que contiene a casi toda la gente,** y no a la próxima persona, está [[rango-casi-todos]].

## En R
```r
x <- c(1, 3, 2, 6); y <- c(2, 4, 6, 8); m <- lm(y ~ x)
predict(m, data.frame(x = c(3, 6)), se.fit = TRUE)$se.fit      # 0.87 1.64
predict(m, data.frame(x = 3), interval = "confidence")         # 1.27 a 8.73
predict(m, data.frame(x = 3), interval = "prediction")         # -3.33 a 13.33
64 + c(-1, 1) * qt(0.975, 98) * 8 * sqrt(1.02)                 # 48.0 80.0
```

## Para el informe
"Quienes estudian 12 horas obtienen 64 puntos en promedio (IC 95 %: 62 a 66). Un estudiante en particular puede quedar entre 48 y 80."

## Dónde leerlo
<a href="https://online.stat.psu.edu/stat501/Lesson03.html" target="_blank" rel="noreferrer">Curso STAT 501</a>, de la Universidad Estatal de Pensilvania, lección 3, en inglés: los dos intervalos y cuándo usar cada uno.

## Explícalo sin mirar
1. Qué ubica cada uno de los dos intervalos.
1. Qué parte del error no baja con más casos.
1. Por qué las bandas son más angostas en el centro.
1. Por qué aquí sí importa que los errores sean normales.
:::modelo Qué parte del error no baja con más casos.
Al predecir a una persona hay dos errores. Uno es que no conozco la recta exacta, y con más casos se achica hasta casi desaparecer. El otro es que esa persona no está sobre la recta: tiene su propia diferencia, y los datos de otras personas no me la dicen. Esa parte vale lo mismo con cien casos o con un millón. Solo baja si agrego variables que expliquen por qué las personas difieren.
- Hay dos fuentes de error.
- La de la recta baja con los casos.
- La de la persona solo baja con mejores variables.
falta | Decir que con una muestra enorme se predice sin error.
:::
