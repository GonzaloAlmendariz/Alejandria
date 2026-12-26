---
en: ternary plot
simbolos: []
alias: [diagrama ternario, ternary plot, gráfico triangular, triángulo de tres partes, barras apiladas al 100]
preguntas: ["¿Cómo se lee un gráfico con forma de triángulo?", "¿Cómo muestro el reparto en tres partes de muchos casos?"]
respuesta: "Cada esquina es 100 % de una parte y el lado de enfrente es 0 %. Mientras más cerca de una esquina, más pesa esa parte."
figura: triangulo-partes
confunde:
  - [grafico, "Allí está la regla general para elegir un gráfico. Este sirve solo para tres partes y muchos casos."]
  - [correspondencias, "Ese mapa resume muchas categorías y pierde algo. El triángulo muestra tres partes completas."]
---
## La idea
Tres partes que suman 100 son en realidad dos números: el tercero es lo que falta. Por eso caben en un papel, dentro de un triángulo.

- **Una esquina:** 100 % de esa parte.
- **El lado de enfrente:** 0 % de esa parte.
- **El centro:** un tercio de cada una.

**Para leer una parte,** se mira la distancia del punto al lado de enfrente de su esquina:
:::anota
$$\frac{\n{1}{\text{distancia al lado}}}{\n{2}{\text{altura del triángulo}}}=\text{parte}$$
1 arriba | desde el punto
2 abajo | desde la esquina
:::
Las tres distancias suman siempre la altura.

**Cuándo usarlo.** Hay muchos casos y se quiere ver grupos o casos raros. Para dos o tres repartos, unas barras partidas en tres se leen mejor.

## Un ejemplo resuelto
Votos inventados de cuatro distritos por tres partidos:

| Distrito | A | B | C | Dónde está |
|:--|--:|--:|--:|:--|
| 1 | 80 | 10 | 10 | Cerca de la esquina A |
| 2 | 34 | 33 | 33 | En el centro |
| 3 | 50 | 50 | 0 | En la mitad del lado de A y B |
| 4 | 5 | 50 | 45 | Lejos de A |

El distrito 3 está justo en el borde: **un borde es una parte en cero.**

Mitad de camino entre el 1 y el 4 está el promedio de los dos:
:::anota
$$\frac{\n{1}{80+5}}{2}=42.5\,\%\text{ de A}$$
1 arriba | A en cada distrito
:::

## Problemas
### Parte que falta
Un punto está en 20 % de A y 50 % de B. ¿Cuánto es C?
:::respuesta 30 0.001 %
Correcto.
:::
:::si 70
Es la suma de las otras dos.
:::
:::pista
Las tres suman 100.
:::
:::solución
$100-20-50=30$.
:::
### Punto medio
Un punto tiene 10 % de B y otro, 50 %. ¿Cuánto tiene de B el que está justo en el medio?
:::respuesta 30 0.001 %
Correcto.
:::
:::si 60
Falta dividir entre 2.
:::
:::pista
$(10+50)/2$.
:::
:::solución
$60/2=30$.
:::
### Elección del gráfico
Se quiere mostrar cómo cambió el gasto en tres rubros en cinco años, para un público general. ¿Qué gráfico conviene?
:::opciones
- Una línea por rubro, a lo largo de los años :: Correcto. Se lee sin explicación.
- Un triángulo con cinco puntos unidos :: Casi nadie lo sabe leer y no muestra bien el tiempo.
- Cinco gráficos de torta :: Obliga a comparar tajadas entre tortas.
:::
:::pista
¿Cuántos casos hay y quién lo va a leer?
:::
:::solución
El triángulo vale con decenas de casos y un lector que lo conozca.
:::

## Cuándo no vale
- **Hay cuatro partes o más.** Se juntan rubros o se usan barras partidas.
- **Una parte es muy chica en todos.** Los puntos se pegan a un lado y no se distinguen.
- **Se quieren valores exactos.** Se pone una tabla.

## En R
```r
v <- rbind(c(80, 10, 10), c(34, 33, 33), c(50, 50, 0), c(5, 50, 45)) / 100
x <- v[, 2] + v[, 3] / 2; y <- v[, 3] * sqrt(3) / 2        # A a la izquierda, B a la derecha, C arriba
plot(c(0, 1, 0.5, 0), c(0, 0, sqrt(3) / 2, 0), type = "l", asp = 1, axes = FALSE, xlab = "", ylab = "")
points(x, y, pch = 19); round(cbind(x, y), 2)[3, ]         # el distrito 3 queda en 0.5 y 0
```

## Para el informe
"Cada punto es un distrito. Mientras más cerca de una esquina, mayor el voto por ese partido. Los distritos de la costa se agrupan cerca de A."

## Dónde leerlo
Una <a href="https://statfas.com/blogs/ternary-plot-explained-compositional-data-how-to-make-free" target="_blank" rel="noreferrer">guía de Statfas</a> explica cómo seguir las líneas de cada parte y cuándo no conviene. En inglés.
