---
en: spurious correlation between trending series
simbolos: []
alias: [correlación espuria, spurious correlation, correlación sin sentido, dos series que crecen, series con tendencia, primeras diferencias, first differences, regresión espuria]
preguntas: ["Las dos cosas crecieron juntas. ¿Una causa la otra?", "¿Puedo correlacionar dos series de años?"]
respuesta: "Dos cosas que crecen con los años salen muy correlacionadas aunque no tengan nada que ver. Se comparan sus cambios de un año a otro, no sus niveles."
formula: |
  $$\n{1}{0.97}\;\text{y}\;\n{2}{0}$$
  1 arriba | correlación entre los niveles
  2 abajo | correlación entre los cambios de cada año
  lee | cero punto noventa y siete con los niveles y cero con los cambios.
figura: dos-tendencias
confunde:
  - [omitida, "El tiempo es la variable omitida: mueve a las dos."]
  - [autocorrelacion, "Explica por qué los años seguidos se parecen. Aquí, qué le hace eso a una correlación."]
---
## La idea
En los últimos veinte años subieron los celulares, la edad para casarse y el consumo de palta. Cualquier pareja de esas series tiene una correlación altísima. **Lo que comparten es el paso del tiempo.**

La cuenta habitual cree que veinte años son veinte casos independientes. No lo son. Si una serie va subiendo, un año alto viene después de otro alto. En realidad se observó **una** subida de cada serie, y dos subidas siempre coinciden.

**Pasa aunque no haya tendencia.** Una serie que cada año parte de donde quedó, y suma un cambio al azar, se aleja durante años enteros. Al comparar dos de esas, hechas sin ninguna relación, 4 de cada 10 veces la correlación pasa de 0.5 en un sentido o en el otro. Con datos sueltos eso casi nunca ocurre.

**La comprobación:** ¿los años en que una subió **más de lo usual** son los años en que la otra también subió más de lo usual?

## Un ejemplo resuelto
Una ciudad registra cada año, en miles, los celulares vendidos y los perros inscritos. Son datos inventados.

| Año | 1 | 2 | 3 | 4 | 5 | 6 |
|:--|--:|--:|--:|--:|--:|--:|
| Celulares | 10 | 12 | 13 | 15 | 16 | 18 |
| Perros | 20 | 22 | 23 | 26 | 31 | 35 |
| Cambio en celulares | | 2 | 1 | 2 | 1 | 2 |
| Cambio en perros | | 2 | 1 | 3 | 5 | 4 |

La correlación entre las dos primeras filas es **0.97.** Entre los cambios es **0:**
:::anota
$$\n{1}{\tfrac{2+3+4}{3}}=3\qquad\n{2}{\tfrac{1+5}{2}}=3$$
1 arriba | perros de más, en años de 2 mil celulares más
2 abajo | perros de más, en años de mil celulares más
:::

**Los perros crecieron igual en los años de muchas ventas y en los de pocas.** Las dos series solo suben.

## Problemas
### Cambios de un año a otro
Una serie vale 100, 104, 110 y 118 en cuatro años. ¿Cuánto es su cambio promedio por año?
:::respuesta 6 0.05
Correcto.
:::
:::si 4.5
Dividiste entre 4 años. Entre cuatro valores hay tres cambios.
:::
:::si 18
Ese es el cambio total.
:::
:::pista
Los cambios son 4, 6 y 8.
:::
:::solución
$18/3=6$.
:::
### Lo que se sale de la tendencia
El gasto en salud de una región sigue la recta $50+3t$, donde $t$ es el año. En el año 4 fue 65. ¿Cuánto estuvo por encima de su tendencia?
:::respuesta 3 0.02
Correcto.
:::
:::si 15
Restaste solo el 50. Falta lo que crece en cuatro años.
:::
:::si 62
Ese es el valor que anticipaba la tendencia.
:::
:::pista
$50+3\cdot4$.
:::
:::solución
$65-62=3$. Es otra manera de comparar: se quita la recta de cada serie y se correlaciona lo que sobra.
:::
### Policías y robos
Entre 2005 y 2020 crecieron la cantidad de policías y la de robos, con correlación de 0.93. ¿Qué se concluye?
:::opciones
- Que las dos crecieron, quizá con la población :: Correcto. Se comparan tasas por habitante y cambios de un año a otro.
- Que más policías causan más robos :: También pudo ser al revés, o que crezca la ciudad.
- Que los policías no sirven :: Los datos no dicen cuántos robos habría sin ellos.
:::
:::pista
¿Qué más creció en esos años?
:::
:::solución
Primero se divide entre la población. Después se mira si los años con más policías nuevos fueron distintos. Para hablar de causas haría falta algo más: [[series-interrumpidas]] o una comparación con otra ciudad.
:::

## Cuándo no vale
- **Restar borra las relaciones lentas.** Si una cosa actúa sobre la otra a lo largo de diez años, los cambios anuales no la muestran.
- **Los cambios tienen más ruido,** sobre todo si las cifras vienen de encuestas. Una correlación baja entre cambios no prueba que no haya relación.
- **También pasa entre lugares:** dos cosas que crecen con el tamaño de la ciudad se correlacionan entre ciudades.
- **Con pocas series largas** hay pruebas especiales, llamadas de cointegración.
- **Dos series sin tendencia también pueden parecer relacionadas,** y empeora con más años: [[paseo-azar]].

## En R
```r
x <- c(10, 12, 13, 15, 16, 18); y <- c(20, 22, 23, 26, 31, 35)
round(c(cor(x, y), cor(diff(x), diff(y))), 2)        # 0.97 y 0
set.seed(1)
azar <- replicate(5000, cor(cumsum(rnorm(50)), cumsum(rnorm(50))))
mean(abs(azar) > 0.5)                                # 0.41
mean(abs(replicate(5000, cor(rnorm(50), rnorm(50)))) > 0.5)   # casi 0
```

## Para el informe
"Las dos series crecieron en el periodo. Sus cambios anuales no están relacionados, así que la coincidencia no indica que una dependa de la otra."

## Dónde leerlo
Una <a href="https://nicholasachow.substack.com/p/time-series-trickery-levels-lie-and" target="_blank" rel="noreferrer">explicación breve</a> compara niveles y cambios con ejemplos de empresas. En inglés.
