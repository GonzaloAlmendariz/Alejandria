---
en: shape of a distribution, skewness
simbolos: ["g₁", "γ₁"]
alias: [asimetría, sesgo a la derecha, distribución asimétrica, cola larga, curtosis, kurtosis, skewness, bimodal, unimodal, simetría, histograma, coeficiente de asimetría]
preguntas: ["¿Cómo describo un histograma?", "¿Mis datos son muy asimétricos?"]
respuesta: "La forma dice dónde se juntan los datos, hacia qué lado se alargan y si hay más de un grupo. Decide qué resumen los describe bien."
formula: |
  $$\n{1}{g_1}=\frac{\n{2}{\frac1n\sum(y_i-\bar y)^3}}{\n{3}{\sigma^3}}$$
  1 arriba | la asimetría: positiva si la cola larga va a la derecha
  2 arriba | al cubo, cada distancia conserva su signo
  3 abajo | quita las unidades
  lee | la asimetría es el promedio de las distancias a la media al cubo, dividido entre la desviación estándar al cubo.
figura: forma-datos
confunde:
  - [sesgo-varianza, "**\"Una distribución sesgada viene de una muestra sesgada.\"** Es falso. Que los ingresos se alarguen hacia la derecha es una característica de los ingresos. El sesgo de la otra ficha es un error al estimar. Para no mezclarlos, aquí se dice \"asimétrica\"."]
  - [limite-central, "La forma de los datos no cambia con más casos. La que se vuelve una campana es la de los promedios."]
---
## La idea
Antes de calcular nada, dibuja el histograma y responde tres preguntas:

1. **¿Cuántas cimas tiene?** Con dos cimas suele haber dos grupos mezclados, y conviene separarlos antes de resumir.
1. **¿Hacia dónde se alarga?** Los ingresos, los gastos y los tiempos se alargan a la derecha: no bajan de cero y no tienen techo. Las notas de una prueba fácil se alargan a la izquierda.
1. **¿Hay valores separados del resto?** Se revisan aparte: [[atipicos|valores atípicos]].

La asimetría pone un número a la segunda pregunta. Al elevar las distancias al cubo, las de la derecha suman y las de la izquierda restan. Si los dos lados son iguales se cancelan y da cero.

Una cola larga a la derecha suele llevar la media por encima de la [[centro|mediana]]. Es una guía y no una regla: con pocos datos o con varias cimas puede no cumplirse.

Cuando los datos son positivos y muy asimétricos, el [[log|logaritmo]] suele acercarlos a una forma simétrica.

## Un ejemplo resuelto
Cuatro casas gastan 2, 4, 6 y 28 soles. La media es 10 y las distancias son $-8,-6,-4$ y $18$.
:::anota
$$\frac{\n{1}{-512-216-64}+\n{2}{5832}}{4}=1260$$
1 arriba | las tres de la izquierda, al cubo
2 abajo | la de 28: al cubo pesa más que todas
:::

La varianza, dividiendo entre 4, es $440/4=110$, y $\sigma=10.49$. Entonces $g_1=1260/10.49^3=1.09$: asimétrica a la derecha. Con 2, 4, 6 y 8, las distancias al cubo se cancelan y $g_1=0$.
:::nota Programas que no coinciden
Muchos programas multiplican por $\sqrt{n(n-1)}/(n-2)$ para corregir muestras chicas. Con 4 casos ese factor es 1.73 y con 100, 1.02.
:::

## Problemas
### Signo de la asimetría
Las distancias a la media de cinco datos son $-3,-1,0,0$ y $4$. ¿Cuánto vale el promedio de sus cubos?
:::respuesta 7.2
Correcto. Es positivo: la cola larga va a la derecha.
:::
:::si 18.4
Perdiste el signo. Un número negativo al cubo sigue siendo negativo.
:::
:::si 5.2
Elevaste al cuadrado. Eso da la varianza.
:::
:::pista
$(-3)^3=-27$.
:::
:::solución
$(-27-1+0+0+64)/5=36/5=7.2$. Para tener la asimetría falta dividir entre la desviación estándar al cubo.
:::
### Histograma con dos cimas
El tiempo de viaje al colegio tiene dos cimas, en 10 y en 50 minutos. La media es 30. ¿Qué se informa?
:::opciones
- Los dos grupos por separado, y qué los distingue :: Correcto. Quizá unos caminan y otros vienen de otro distrito. Casi nadie tarda 30.
- La media de 30, con su desviación estándar :: Describe un viaje que casi nadie hace.
- La mediana, porque la distribución no es normal :: Con dos cimas puede caer en el mismo hueco.
:::
:::pista
¿Cuántos alumnos tardan cerca de 30 minutos?
:::
:::solución
Dos cimas indican dos poblaciones. Se busca la variable que las separa y se informa cada una con su tamaño.
:::
### Ingreso y logaritmo
Los ingresos de una muestra tienen asimetría 2.8 y sus logaritmos, 0.1. ¿Qué conviene para una regresión con el ingreso como resultado?
:::opciones
- Probar con el logaritmo del ingreso, y leer los coeficientes como porcentajes :: Correcto. Los residuos suelen quedar más parejos.
- Quitar los ingresos altos hasta que la asimetría baje :: Son personas reales. Quitarlas cambia la población.
- Nada, la regresión exige que el resultado sea normal :: No lo exige. Lo que se mira son los residuos.
:::
:::pista
¿Qué hace el logaritmo con los valores muy altos?
:::
:::solución
El logaritmo acerca los valores altos y la forma queda casi simétrica. Cambia también la pregunta: se habla de cambios en porcentaje, como explica [[log|Logaritmo y porcentaje]].
:::

## Cuándo no vale
- **El histograma depende del ancho de las barras.** Con pocas, una cima esconde dos. Con muchas, el azar parece una forma. Prueba dos o tres anchos.
- **La asimetría es muy sensible a un solo dato.** Está elevada al cubo. Con menos de 50 casos varía mucho de una muestra a otra.
- **Una forma asimétrica no impide usar la media.** Con muchos casos, su intervalo funciona igual: [[limite-central|grandes números y límite central]].

## En R
```r
y <- c(2, 4, 6, 28)
d <- y - mean(y)
mean(d^3) / mean(d^2)^1.5    # 1.09
hist(y)
```

## Para el informe
"El gasto se concentra por debajo de 20 soles y tiene una cola larga hacia los valores altos. Se informa la mediana con su rango intercuartílico."

## Dónde leerlo
<a href="https://itl.nist.gov/div898/handbook/eda/section3/eda35b.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.5.11, en inglés: asimetría, curtosis y sus correcciones.
