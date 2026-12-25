---
en: spatial interpolation, inverse distance weighting, kriging, variogram
simbolos: ["d_i"]
alias: [interpolación espacial, kriging, IDW, distancia inversa, variograma, semivariograma, estimar entre estaciones, geoestadística]
preguntas: ["¿Cómo estimo la lluvia donde no hay estación?", "¿Qué es el kriging?"]
respuesta: "Se promedian los puntos medidos y los cercanos pesan más. El kriging además aprende de los datos hasta qué distancia se parecen, y da un margen."
formula: |
  $$\hat y=\frac{\sum\n{1}{y_i/d_i^{\,p}}}{\n{2}{\sum1/d_i^{\,p}}}$$
  1 arriba | cada medida, entre su distancia
  2 abajo | para que los pesos sumen 1
  lee | el valor estimado es la suma de cada medida entre su distancia elevada a p, dividida entre la suma de los inversos.
figura: interpolar
calculadora: interpolar
confunde:
  - [areas, "Ahí se mejora el dato de un distrito que sí tiene entrevistas. Aquí se estima un lugar donde no se midió nada."]
---
## La idea
Hay 20 estaciones de lluvia y 300 caseríos. Para dar un valor a cada caserío se usan las estaciones cercanas.

**Distancia inversa.** Cada estación pesa uno entre su distancia elevada a $p$. Con $p=2$, una al doble de distancia pesa cuatro veces menos. Con un $p$ alto, manda la más cercana. Se elige probando: se esconde una estación, se estima con las otras y se compara.

**Kriging.** Es también un promedio con pesos. La diferencia está en cómo se obtienen:
1. Se toman todas las parejas de estaciones y se anota cuánto difieren y a qué distancia están.
1. Se dibuja la diferencia contra la distancia. Ese dibujo es el **variograma**. Al comienzo sube, y desde cierta distancia se aplana: ahí ya no se parecen más que dos lugares cualquiera.
1. Con esa curva se calculan los pesos que dan el menor error.

Dos ventajas: varias estaciones juntas no cuentan como varias opiniones distintas, y cada estimación sale con su error. El error es chico cerca de una estación y grande lejos de todas.

## Un ejemplo resuelto
Un caserío tiene estaciones a 1, 2 y 4 km, que midieron 10, 20 y 40 mm. Con $p=2$, los pesos son $1$, $1/4$ y $1/16$.
:::anota
$$\frac{\n{1}{10\cdot1+20\cdot0.25+40\cdot0.0625}}{\n{2}{1.3125}}=\frac{17.5}{1.3125}=\n{3}{13.3}$$
1 arriba | cada medida por su peso
2 abajo | la suma de los pesos
3 arriba | milímetros
:::

Con $p=1$ daría 17.1. El promedio simple, 23.3. La elección de $p$ importa cuando las estaciones no están de acuerdo.

## Problemas
### Lluvia entre dos estaciones
Una estación a 1 km midió 30 y otra a 3 km, 50. Con $p=2$, ¿cuánto se estima?
:::respuesta 32
Correcto.
:::
:::si 35
Usaste $p=1$. La segunda pesa $1/9$, no $1/3$.
:::
:::si 40
Las promediaste por igual.
:::
:::pista
Los pesos son 1 y $1/9$.
:::
:::solución
$(30+50/9)/(1+1/9)=320/10=32$.
:::
### Punto lejos de todo
La estación más cercana a un pueblo está a 200 km. El programa le da 850 mm. ¿Qué se hace con ese número?
:::opciones
- No se usa, o se da con su error y una advertencia :: Correcto. A esa distancia las estaciones ya no informan sobre el pueblo.
- Se usa: el programa ya tuvo en cuenta la distancia :: Reparte pesos entre las que hay, aunque todas estén lejísimos.
- Se cambia por cero :: Cero es una afirmación, y falsa.
:::
:::pista
¿Hasta qué distancia se parecen dos lugares?
:::
:::solución
El variograma lo dice. Si se aplana a los 60 km, más allá solo queda el promedio general.
:::
### Mapa de pobreza interpolado
Un consultor interpola la pobreza entre los centros de los distritos y pinta un mapa continuo. ¿Qué tiene de malo?
:::opciones
- Inventa valores en lugares donde no vive nadie :: Correcto. La pobreza es de personas, no de cada punto del suelo. En un cerro vacío no hay tasa que estimar.
- Debió usar kriging :: Tendría el mismo problema.
- Nada, si el mapa se ve suave :: Lo suave es del método, no de la realidad.
:::
:::pista
¿Existe la pobreza en un punto sin gente?
:::
:::solución
Se interpolan cosas que existen en todas partes: lluvia, temperatura, ruido, contaminación.
:::

## Cuándo no vale
- **Si hay algo en medio.** Dos puntos a 5 km con una cordillera entre ellos no se parecen. Se agrega la altura como variable.
- **Si se mide donde interesa.** Estaciones puestas solo donde hay contaminación exageran todo el mapa.
- **Para probar el método,** esconder un punto rodeado de otros cercanos es demasiado fácil. Se esconden zonas enteras.
- **El mapa es más suave que la realidad.** No sirve para buscar máximos.

## En R
```r
y <- c(10, 20, 40); d <- c(1, 2, 4)
idw <- function(p) sum(y / d^p) / sum(1 / d^p); round(c(idw(1), idw(2), mean(y)), 1)   # 17.1 13.3 23.3
```
Con el paquete `gstat`: `variogram(lluvia ~ 1, estaciones)`, `fit.variogram()` y `krige()`.

## Para el informe
"La lluvia de cada caserío se estimó con las estaciones cercanas (kriging). Al esconder zonas enteras, el error medio fue de 85 mm. Los caseríos a más de 60 km de una estación aparecen sin dato."

## Dónde leerlo
<a href="https://r-spatial.org/book/12-Interpolation.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 12</a>, de Pebesma y Bivand, en inglés: distancia inversa, variograma y kriging con datos de aire en Alemania.
