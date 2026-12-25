---
en: minimum income question, subjective poverty line
simbolos: []
alias: [pobreza subjetiva, línea de pobreza subjetiva, pregunta del ingreso mínimo, llegar a fin de mes, subjective poverty, minimum income question]
preguntas: ["¿Cuánto necesita una familia según la gente?", "¿Cómo se saca una línea de pobreza de una encuesta?"]
respuesta: "Se pregunta con cuánto ingreso, como mínimo, el hogar llegaría a fin de mes. La línea está donde lo que la gente pide coincide con lo que gana."
formula: |
  $$z=\exp\Bigl(\frac{\n{1}{a}}{1-\n{2}{b}}\Bigr)$$
  1 arriba | altura de la recta, en logaritmos
  2 abajo | cuánto sube lo que se pide si sube el ingreso
  lee | la línea es el ingreso donde lo que se pide y lo que se tiene son iguales.
figura: ingreso-minimo
confunde:
  - [pobreza, "**\"El promedio de lo que la gente dice necesitar es la línea.\"** Es falso: quien gana más pide más, y el promedio sube por los ricos. La otra ficha usa el precio de una canasta. Aquí la línea sale de las respuestas."]
---
## La idea
"Para llegar a fin de mes, ¿cuál es el ingreso más bajo que necesitaría un hogar como el suyo?" Quien gana 800 dice 1400. Quien gana 5000 dice 3000. ¿A quién se le cree?

**A quienes están justo en el borde.** El que gana poco pide más de lo que tiene. El que gana mucho pide menos. En algún punto los dos números coinciden. **Ese ingreso es la línea.** Por debajo, la gente siente que no llega.

**Cómo se calcula.** Se ajusta una recta entre los dos logaritmos:
$$\ln(\text{pide})=a+b\,\ln(\text{gana})$$
$b$ está entre 0 y 1: si el ingreso sube 10 %, lo que se pide sube menos. La línea sale de poner lo mismo a los dos lados.

**Cuánto da.** Suele salir más alta que la oficial:

- En Estados Unidos, el 27.8 % de los hogares quedaba bajo esta línea y el 9.8 % bajo la oficial. Con una pregunta que nombraba solo lo básico, como comida, techo y ropa, quedaba el 15.0 %.
- En la Unión Europea, para quien vive solo, fue en promedio 50 % más alta que la oficial. En Finlandia salió más baja y en Grecia, más del triple.

**La redacción cambia la línea.** "Llegar a fin de mes" abarca más que "lo básico".

## Un ejemplo resuelto
Son datos inventados. Con las respuestas de 900 hogares sale $a=4.56$ y $b=0.40$.
:::anota
$$z=\exp\Bigl(\frac{4.56}{1-\n{1}{0.40}}\Bigr)=\exp(\n{2}{7.6})=1998$$
1 abajo | si ganas 10 % más, pides 4 % más
2 abajo | el logaritmo de la línea
:::
**La línea está cerca de 2000 soles por hogar.** Quien gana 1000 pide $\exp(4.56+0.4\cdot6.91)=1515$. Quien gana 4000 pide 2638. El promedio de lo que todos piden sería otro número, y cambiaría si se encuestan más hogares ricos.

## Problemas
### Línea con otra recta
En otra encuesta $a=3.5$ y $b=0.5$. ¿Cuál es la línea, en soles? Redondea al entero.
:::respuesta 1097 1
Correcto. Es $\exp(7)$.
:::
:::si 33
Falta dividir entre $1-b$ antes de aplicar la exponencial.
:::
:::si 7
Ese es el logaritmo de la línea.
:::
:::pista
$3.5/0.5=7$.
:::
:::solución
$$\exp\Bigl(\frac{3.5}{0.5}\Bigr)=1097$$
:::
### Hogares bajo la línea
De 400 hogares, 108 ganan menos que la línea. ¿Qué porcentaje es pobre con esta medida?
:::respuesta 27
Correcto.
:::
:::si 37
Dividiste entre los que están arriba. Van todos.
:::
:::si 73
Esos están por encima.
:::
:::pista
108 de 400.
:::
:::solución
$$\frac{108}{400}=27\,\%$$
:::
### Línea que sube con el país
En diez años el ingreso creció mucho y la línea que sale de las respuestas también. La pobreza con esta medida quedó igual. ¿Qué se concluye?
:::opciones
- Que la gente pide más cuando el país gana más, y la medida lo recoge :: Correcto. Mide si se llega a lo que hoy se considera necesario.
- Que nadie mejoró :: Con una línea fija se vería la mejora.
- Que la pregunta está mal hecha :: Funciona así por diseño.
:::
:::pista
¿Contra qué se compara cada año?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El ingreso está mal medido.** Si los hogares declaran menos de lo que ganan, el cruce se corre: [[ricos-encuesta|ingresos altos en una encuesta]].
- **No se mira el tamaño del hogar.** Una familia de seis pide más que una persona sola. Se agrega a la recta, y sale una línea para cada tamaño.
- **Se quiere saber quién pasa hambre.** Esta línea dice quién siente que no llega. Para lo básico está la [[pobreza|canasta]].
- **$b$ sale cerca de 1.** Casi todos piden lo que ganan, y el cruce queda en cualquier parte.

## En R
```r
linea <- function(a, b) exp(a / (1 - b))
round(c(linea(4.56, .4), linea(3.5, .5)))                 # 1998 1097
pide <- function(y) exp(4.56 + .4 * log(y))
round(pide(c(1000, 1998, 4000)))                          # 1515 1998 2638
# Con datos: el ajuste recupera la recta
set.seed(3); gana <- exp(rnorm(900, 7.7, .6)); dice <- pide(gana) * exp(rnorm(900, 0, .3))
m <- coef(lm(log(dice) ~ log(gana))); round(linea(m[[1]], m[[2]]), -2)   # 2000
```

## Para el informe
:::anota
"Según lo que declaran los hogares, {1:se necesitan cerca de 2000 soles para llegar a fin de mes}. {2:El 27 % gana menos}. {3:No reemplaza a la línea oficial, que se basa en una canasta}."
1 arriba | la línea
2 abajo | quiénes no llegan
3 abajo | qué mide cada una
:::

## Dónde leerlo
- <a href="https://www.census.gov/content/dam/Census/library/working-papers/2002/demo/minimumincome.pdf" target="_blank" rel="noreferrer">Estudio de la Oficina del Censo de Estados Unidos</a>, abierto y en inglés. La recta y el efecto de cambiar la pregunta.
- <a href="https://link.springer.com/article/10.1057/s41287-021-00457-2" target="_blank" rel="noreferrer">Pobreza subjetiva en la Unión Europea</a>, abierto y en inglés. La línea en cada país, de 2004 a 2019.
