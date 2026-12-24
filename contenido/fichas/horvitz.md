---
en: Horvitz-Thompson estimator
simbolos: [HT, "t̂"]
alias: [horvitz thompson, estimador de horvitz-thompson, estimador pi, pi estimator, estimador de expansión, estimador de narain, elefante de basu, probabilidades desiguales, PPS, proporcional al tamaño]
preguntas: ["¿Cómo estimo un total si no todos tenían la misma probabilidad?", "¿Cuándo conviene dar más probabilidad a unos que a otros?"]
respuesta: "Suma cada dato dividido entre su probabilidad de salir. Es insesgado con cualquier diseño, y más preciso si las probabilidades crecen con lo que mides."
formula: |
  $$\n{1}{\hat t}=\n{2}{\sum_{i\in\mathcal S}}\frac{\n{3}{y_i}}{\n{4}{\pi_i}}$$
  1 arriba | el total que estimas; el sombrero avisa que es estimado
  2 abajo | suma solo las casas que salieron
  3 arriba | lo que gasta la casa $i$
  4 abajo | su probabilidad de salir
  lee | divide cada dato entre su probabilidad de salir y súmalos todos.
figura: horvitz
confunde:
  - [peso, "**\"Como es insesgado con cualquier diseño, da igual qué probabilidades se usen.\"** Es falso. Todas aciertan en promedio, y algunas con mucho más error. En la otra ficha está la misma suma de $w_iy_i$. Aquí interesa cuánto cambia de una muestra a otra."]
---
## La idea
Que sea insesgado ya está probado en la ficha de [[peso|peso]]: cada probabilidad se cancela. Falta saber cuándo es preciso.

Escribe el total con indicadoras, $\hat t=\sum_i\tfrac{y_i}{\pi_i}Z_i$. Es una suma, así que su varianza junta las covarianzas de todas las parejas de casas, las de [[inclusion|probabilidad de inclusión]]:
:::anota
$$V(\hat t\,)=\n{1}{\sum_{i=1}^N\sum_{j=1}^N}(\n{2}{\pi_{ij}-\pi_i\pi_j})\,\n{3}{\frac{y_i}{\pi_i}}\,\frac{y_j}{\pi_j}$$
1 arriba | todas las parejas, y cada casa consigo misma
2 abajo | cuánto más, o menos, salen juntas de lo esperado
3 arriba | lo que aporta la casa $i$ si sale
:::
con $\pi_{ii}=\pi_i$. Supón que siempre salen $n$ casas y que la probabilidad de cada una va en proporción a lo que gasta. Entonces todas aportan lo mismo:
:::anota
$$\n{1}{\pi_i=\frac{n\,y_i}t}\;\Rightarrow\;\n{2}{\frac{y_i}{\pi_i}=\frac tn}\;\Rightarrow\;\hat t=\n{3}{n\cdot\frac tn}=t$$
1 arriba | si gasta el doble, sale el doble
2 abajo | la $y_i$ se cancela: ya no importa qué casa salió
3 arriba | $n$ partes iguales
:::

El total sale exacto en cada sorteo: **la varianza es cero.**

En la práctica no se puede, porque tendrías que conocer $y$. Pero a menudo conoces algo que se le parece: el número de viviendas de una manzana, los alumnos de un colegio, las ventas del año pasado. Sortear con probabilidad proporcional a ese tamaño baja el error cuando lo que mides crece con él.

## Un ejemplo resuelto
Cuatro casas gastan 2, 4, 6 y 8. El total es 20. Sorteas una sola.

| Probabilidades | Lo que puedes estimar | Promedio | Error estándar |
|---|---|---|---|
| Iguales | 8, 16, 24, 32 | 20 | 8.9 |
| Según el gasto | 20, 20, 20, 20 | 20 | 0 |
| Al revés del gasto | 5, 13.3, 30, 80 | 20 | 22 |

Las tres son insesgadas. La última es casi inútil, porque la casa que más gasta casi nunca sale:
:::anota
$$\hat t=\frac{\n{1}{8}}{\n{2}{0.1}}=\n{3}{80}$$
1 arriba | la casa D gasta 8
2 abajo | al revés del gasto, le toca la probabilidad más baja
3 arriba | el total real es 20
:::

## Problemas
### Total de alumnos que trabajan
Tu muestra tiene tres colegios, con 120, 300 y 80 alumnos que trabajan. Sus probabilidades de salir eran 0.2, 0.5 y 0.1. ¿Cuántos alumnos trabajan en total?
:::respuesta 2000
Correcto: 600 + 600 + 800.
:::
:::si 500
Esos son los de tu muestra. Falta dividir cada uno entre su probabilidad.
:::
:::si 1875 sin-pesos
Dividiste la suma entre la probabilidad promedio. Cada dato va con la suya.
:::
:::pista
$120/0.2$ es el primero.
:::
:::solución
:::anota
$$\n{1}{\frac{120}{0.2}}+\frac{300}{0.5}+\n{2}{\frac{80}{0.1}}=600+600+800=2000$$
1 arriba | sale 1 de cada 5 veces: representa a 5 colegios
2 abajo | sale 1 de cada 10: representa a 10
:::
:::
### Probabilidades para sortear distritos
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
- **Si una probabilidad muy chica cae en una unidad grande,** una sola respuesta puede cambiar mucho el total.
- **Una probabilidad pensada para una variable puede ser mala para otra.** En una encuesta con cien preguntas no hay un reparto perfecto para todas.
- **La fórmula de la varianza pide las $\pi_{ij}$,** que casi nunca vienen en la base. En la práctica se usa [[ultimo|el último conglomerado]].

:::anota
$$\frac{\n{1}{500}}{\n{2}{0.01}}=50\,000$$
1 arriba | una sola respuesta, de una unidad grande
2 abajo | que casi nunca salía
:::

## En R
```r
y <- c(2, 4, 6, 8)
ee <- function(p) sqrt(sum(p * (y / p - sum(y))^2))
c(ee(rep(1/4, 4)), ee(y / 20), ee(rev(y) / 20))   # 8.9 0.0 22.0
```

## Dónde leerlo
@lohr(6.4) presenta el estimador con su varianza. @lohr(6.2) empieza, como aquí, sorteando una sola unidad.
