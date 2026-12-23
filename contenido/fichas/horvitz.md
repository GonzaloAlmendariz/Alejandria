---
en: Horvitz-Thompson estimator
simbolos: [HT, "t̂"]
alias: [horvitz thompson, estimador de horvitz-thompson, estimador pi, pi estimator, estimador de expansión, estimador de narain, elefante de basu, probabilidades desiguales, PPS, proporcional al tamaño]
preguntas: ["¿Cómo estimo un total si no todos tenían la misma probabilidad?", "¿Cuándo conviene dar más probabilidad a unos que a otros?"]
respuesta: "Suma cada dato dividido entre su probabilidad de salir. Acierta en promedio con cualquier diseño, pero solo es preciso si las probabilidades siguen a lo que mides."
formula: '\hat t=\sum_{i\in\mathcal S}\frac{y_i}{\pi_i}'
figura: horvitz
confunde:
  - [peso, "Es la misma suma de $w_iy_i$. Aquí interesa cuánto cambia de una muestra a otra."]
---
## La idea
Que sea insesgado ya está probado en la ficha de [[peso|peso]]: cada probabilidad se cancela. Falta saber cuándo es bueno.

Escribe el total con indicadoras, $\hat t=\sum_i\tfrac{y_i}{\pi_i}Z_i$. Es una suma, así que su varianza junta todas las parejas de covarianzas. Con las que probaste en [[inclusion|probabilidad de inclusión]],
$$V(\hat t\,)=\sum_{i=1}^N\sum_{j=1}^N(\pi_{ij}-\pi_i\pi_j)\,\frac{y_i}{\pi_i}\,\frac{y_j}{\pi_j}$$
con $\pi_{ii}=\pi_i$. Mira los cocientes $y_i/\pi_i$. Si el diseño tiene tamaño fijo $n$ y las probabilidades son proporcionales a $y$, todos los cocientes son iguales a $t/n$. La suma de $n$ números iguales a $t/n$ siempre da $t$: **la varianza es cero.**

No puedes hacerlo, porque para eso tendrías que conocer $y$. Pero a menudo conoces algo que se le parece: el número de viviendas de una manzana, los alumnos de un colegio, las ventas del año pasado. Sortear con probabilidad proporcional a ese tamaño baja el error cuando lo que mides crece con él.

## Un ejemplo resuelto
Cuatro casas gastan 2, 4, 6 y 8. El total es 20. Sorteas una sola.

| Probabilidades | Lo que puedes estimar | Promedio | Error estándar |
|---|---|---|---|
| Iguales | 8, 16, 24, 32 | 20 | 8.9 |
| Según el gasto | 20, 20, 20, 20 | 20 | 0 |
| Al revés del gasto | 5, 13.3, 30, 80 | 20 | 22 |

Las tres son insesgadas. La última es casi inútil.

## Problemas
### Estima un total
Tu muestra tiene tres colegios, con 120, 300 y 80 alumnos que trabajan. Sus probabilidades de salir eran 0.2, 0.5 y 0.1. ¿Cuántos alumnos trabajan en total?
:::respuesta 2000
Correcto: 600 + 600 + 800.
:::
:::si 500
Esos son los de tu muestra. Falta dividir cada uno entre su probabilidad.
:::
:::si 1875
Dividiste la suma entre la probabilidad promedio. Cada dato va con la suya.
:::
:::pista
$120/0.2$ es el primero.
:::
:::solución
$120/0.2+300/0.5+80/0.1=600+600+800=2000$.
:::
### ¿Qué usarías?
Vas a sortear distritos para estimar cuántos hogares cocinan con leña. ¿Con qué probabilidades?
:::opciones
- Proporcionales al número de hogares rurales :: Correcto. Es lo que más se parece a lo que buscas, y lo tienes en el censo.
- Iguales, para no favorecer a nadie :: También es insesgado, pero un distrito enorme cambiará mucho tu total según salga o no.
- Proporcionales a la superficie del distrito :: Un distrito enorme de selva puede tener pocos hogares. Su dato, dividido entre una probabilidad grande, aporta poca información.
:::
:::pista
¿Qué dato conocido crece junto con lo que buscas?
:::
:::solución
La primera. Las tres aciertan en promedio y difieren en el error.
:::

## Cuándo no vale
- **Si una probabilidad muy chica cae en una unidad grande,** una sola respuesta puede mover todo el total.
- **Una probabilidad pensada para una variable puede ser mala para otra.** En una encuesta con cien preguntas no hay un reparto perfecto para todas.
- **La fórmula de la varianza pide las $\pi_{ij}$,** que casi nunca vienen en la base. En la práctica se usa [[ultimo|el último conglomerado]].

## En R
```r
y <- c(2, 4, 6, 8)
ee <- function(p) sqrt(sum(p * (y / p - sum(y))^2))
c(ee(rep(1/4, 4)), ee(y / 20), ee(rev(y) / 20))   # 8.9 0.0 22.0
```

## Dónde leerlo
@lohr(6.4) presenta el estimador con su varianza. @lohr(6.2) empieza, como aquí, sorteando una sola unidad.
