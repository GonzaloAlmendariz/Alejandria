---
en: autocorrelation, effective sample size, seasonality, spurious regression
simbolos: ["r_1", "n_{ef}"]
alias: [autocorrelación, series de tiempo, datos en el tiempo, estacionalidad, regresión espuria, correlación espuria, número efectivo de casos, tendencia]
preguntas: ["Tengo 60 meses de datos. ¿Son 60 casos?", "¿Por qué dos series que suben juntas siempre salen relacionadas?"]
respuesta: "En una serie, cada mes se parece al anterior. Por eso 60 meses informan como muchos menos, y un error estándar que lo ignora sale demasiado chico."
formula: |
  $$\n{1}{n_{ef}}\approx n\cdot\frac{1-\n{2}{r_1}}{1+r_1}$$
  1 arriba | cuántos meses independientes valdrían lo mismo
  2 arriba | la correlación de cada mes con el anterior
  lee | el número efectivo de casos es aproximadamente n por uno menos r uno, entre uno más r uno.
figura: autocorrelacion
confunde:
  - [icc, "Es el mismo problema con otra forma. Ahí se parecen los vecinos de una manzana. Aquí, los vecinos en el tiempo."]
  - [correlacion, "La correlación usual compara dos variables. Esta compara una variable consigo misma, un mes antes."]
---
## La idea
Si el desempleo de marzo es alto, el de abril casi seguro también. Abril agrega poca información nueva. La **autocorrelación** $r_1$ mide ese parecido:
:::anota
$$r_1=\frac{\sum\n{1}{(y_t-\bar y)(y_{t-1}-\bar y)}}{\n{2}{\sum(y_t-\bar y)^2}}$$
1 arriba | cada mes con el anterior
2 abajo | la variación total de la serie
:::

Trae tres problemas:

**1. Un error demasiado chico.** Con $r_1=0.6$, 60 meses valen como 15. El error estándar real es el doble del que da la fórmula usual.

**2. La estación del año.** Diciembre se parece a otros diciembres. Comparar las ventas de diciembre con las de noviembre mide la Navidad. Se compara con el mismo mes del año anterior, o se agregan los meses al modelo.

**3. Relaciones falsas.** Dos series que suben con los años salen muy correlacionadas aunque no tengan nada que ver. Una solución es comparar los **cambios**: si un año sube más de lo usual en una, ¿también en la otra?

## Un ejemplo resuelto
La serie es 2, 4, 3, 5, 6. Su promedio es 4 y las distancias son −2, 0, −1, 1 y 2.
:::anota
$$r_1=\frac{\n{1}{(0)(-2)+(-1)(0)+(1)(-1)+(2)(1)}}{\n{2}{4+0+1+1+4}}=\frac1{10}=0.1$$
1 arriba | cuatro parejas de vecinos
2 abajo | las cinco distancias al cuadrado
:::

Ahora con una serie real en tamaño, inventada: 60 meses de denuncias, con $r_1=0.6$ y una desviación estándar de 20 alrededor de un nivel estable.

- Con la fórmula usual, el error del promedio es $20/\sqrt{60}=2.6$.
- El número efectivo es $60\cdot0.4/1.6=15$, y el error, $20/\sqrt{15}=5.2$.

Un cambio de 7 denuncias por mes tenía $z=2.7$. Con el error correcto queda en 1.4.

## Problemas
### Meses que valen como independientes
Hay 100 semanas de datos con autocorrelación 0.5. ¿A cuántas semanas independientes equivalen?
:::respuesta 33.3
Correcto.
:::
:::si 50
Multiplicaste por $1-r_1$. Falta dividir entre $1+r_1$.
:::
:::si 100
Eso solo es cierto con autocorrelación cero.
:::
:::pista
$100\cdot0.5/1.5$.
:::
:::solución
$100\cdot0.5/1.5=33.3$. Un tercio.
:::
### Dos series que crecen
Entre 2000 y 2024, el número de celulares y el de graduados universitarios tienen correlación 0.97. ¿Cómo se revisa si hay relación?
:::opciones
- Se comparan los cambios de un año a otro :: Correcto. Quita la tendencia que tienen las dos. Si la relación era solo que ambas crecían, desaparece.
- No hace falta, 0.97 es muy alto :: Dos series que crecen dan un número así casi siempre.
- Con un valor p :: La prueba usual supone casos independientes, y dos series con tendencia no lo son. Sale significativa por construcción.
:::
:::pista
¿Qué tienen en común las dos, además de los años?
:::
:::solución
Con los cambios se pregunta otra cosa: si en los años en que crecieron más los celulares también crecieron más los graduados.
:::
### Caída después de un programa
Un distrito lanza un programa en enero. Los robos de enero son 15 % menos que los de diciembre. ¿Qué dato falta primero?
:::opciones
- Los eneros y diciembres de años anteriores :: Correcto. Si enero siempre baja 15 %, no hay nada que explicar.
- El valor p de la diferencia :: Diría que enero y diciembre son distintos, no por qué.
- El número de policías :: Puede servir después. Antes hay que saber cuánto baja enero sin programa.
:::
:::pista
¿Los robos cambian siempre entre diciembre y enero?
:::
:::solución
Después se busca otro distrito parecido y sin programa: [[did|diferencias en diferencias]] o una [[series-interrumpidas|serie interrumpida]].
:::

## Cuándo no vale
- **La fórmula de $n_{ef}$ es una aproximación.** Supone que el parecido se pierde en la misma proporción cada mes y que la serie tiene un nivel estable.
- **Con una tendencia,** $r_1$ sale alto solo por ella. Primero se quita.
- **Con pocos meses,** menos de 30 o 40, $r_1$ se estima mal y suele salir más bajo que el real.
- **En una regresión** se revisa la autocorrelación de los errores, no la de $y$, y se usan errores de Newey-West. Hay que decirles cuántos meses atrás mirar. Una guía es $0.75\,n^{1/3}$: con 60 meses, tres.
- **Para pronosticar la serie,** esto es solo el comienzo: [[pronostico-simple|pronósticos de referencia]] y [[arima|modelos ARIMA]]. Cómo se quita la estación está en [[descomposicion-serie]].

## En R
```r
y <- c(2, 4, 3, 5, 6)
acf(y, plot = FALSE)$acf[2]                          # 0.1
c(60 * 0.4 / 1.6, 20 / sqrt(15))                     # 15 y 5.16
set.seed(1)
a <- cumsum(rnorm(100, 0.3)); b <- cumsum(rnorm(100, 0.3))     # dos series sin relacion
round(c(cor(a, b), cor(diff(a), diff(b))), 2)        # alta; con los cambios, casi 0
```

## Para el informe
"Las denuncias se compararon con el mismo mes del año anterior. Los errores toman en cuenta que cada mes se parece al anterior, y por eso los intervalos son más anchos que los usuales."

## Dónde leerlo
Las <a href="https://www.stat.cmu.edu/~cshalizi/uADA/12/lectures/ch26.pdf" target="_blank" rel="noreferrer">notas de Cosma Shalizi sobre series de tiempo</a>, de la Universidad Carnegie Mellon, en inglés: el número efectivo de casos, las tendencias y los cambios. Para regresiones, las <a href="https://www.reed.edu/economics/parker/s14/312/tschapters/S13_Ch_2.pdf" target="_blank" rel="noreferrer">notas de Jeffrey Parker</a>, de Reed College.
