---
en: nonlinear relationship, quadratic term, spline
simbolos: ["b₁x + b₂x²"]
alias: [relación no lineal, término cuadrático, edad al cuadrado, parábola, spline, splines cúbicos, dicotomizar, partir por la mediana]
preguntas: ["¿Para qué se pone la edad al cuadrado?", "¿Conviene partir la edad en grupos?"]
respuesta: "Una regresión también sigue curvas si se agregan columnas, como la edad al cuadrado. Partir la variable en dos grupos casi siempre es peor: tira información e inventa un salto."
formula: |
  $$\hat y=a+\n{1}{b_1}x+\n{2}{b_2}x^2,\qquad x^*=\n{3}{-\frac{b_1}{2b_2}}$$
  1 abajo | la pendiente cuando $x$ vale 0
  2 arriba | cuánto se dobla: negativo, hacia abajo
  3 abajo | donde deja de subir y empieza a bajar
  lee | lo predicho es a más b uno por x, más b dos por x al cuadrado; el punto más alto está en menos b uno entre dos veces b dos.
figura: curvas
confunde:
  - [recta, "Sigue siendo una regresión lineal. Es lineal en los coeficientes, que es lo que el método necesita. La línea dibujada puede ser curva."]
  - [log, "El logaritmo también da una curva, que sube cada vez menos y nunca baja. La parábola puede dar la vuelta."]
---
## La idea
El ingreso sube con la edad y después baja. Una recta diría que casi no hay relación. Hay cuatro maneras usuales de seguir una curva:

| Manera | Cuándo | Cuidado |
|:--|:--|:--|
| Logaritmo de $x$ | sube cada vez menos | $x$ debe ser mayor que 0 |
| Parábola, $x$ y $x^2$ | sube y baja, o al revés | en los extremos se dispara |
| Tramos suaves (spline) | no se conoce la forma | se muestra con un gráfico |
| Categorías, como 18 a 29 | hay que publicarlas así | inventa saltos en los cortes |

**Un spline** une tramos de curva en unos puntos llamados nudos, sin quiebres. Se eligen antes de ver el resultado: 3 nudos con pocos casos, 4 o 5 con cien o más. Dónde van importa poco; se reparten entre los datos. En la versión restringida, los extremos son rectas, que es donde hay menos datos.

**Partir en dos grupos** es la peor. Con datos normales, cortar por la mediana equivale a tirar el 36 % de los casos. Además trata igual a alguien de 31 y a alguien de 64, y como distintos a uno de 39 y otro de 41.

**Los coeficientes de una curva no se leen de a uno.** No se puede subir la edad y dejar quieta la edad al cuadrado. Se muestra el gráfico, o el efecto en dos o tres valores:
:::anota
$$\text{pendiente en }x=\n{1}{b_1}+2\,\n{2}{b_2}\,x$$
1 arriba | sola, solo vale en $x=0$
2 abajo | cambia la pendiente con cada año
:::

## Un ejemplo resuelto
Con datos inventados, el ingreso mensual según la edad es $200+80x-0.8x^2$.

- **El punto más alto** está en $80/1.6=50$ años, con 2200 soles.
- **A los 30,** el ingreso predicho es 1880 y cada año más suma $80-1.6\cdot30=32$ soles.
- **A los 60,** cada año más resta 16 soles.

Una sola edad alta no prueba que el ingreso baje. Hay que ver si quedan suficientes casos a la derecha de los 50.

## Problemas
### Punto más alto
$\hat y=300+120x-1.5x^2$, con $x$ la edad. ¿A qué edad es mayor lo predicho?
:::respuesta 40
Correcto.
:::
:::si 80
Falta el 2 de abajo.
:::
:::si -40
Los dos signos menos se cancelan.
:::
:::pista
$-b_1/(2b_2)$.
:::
:::solución
$-120/(2\cdot(-1.5))=40$ años.
:::
### Cambio en un punto
$\hat y=300+120x-1.5x^2$, con $x$ la edad. ¿Cuánto sube lo predicho por cada año, cerca de los 30?
:::respuesta 30
Correcto.
:::
:::si 120
Ese es el cambio a los 0 años.
:::
:::si 75
La derivada de $x^2$ es $2x$. Usaste $x$.
:::
:::pista
$120+2\cdot(-1.5)\cdot30$.
:::
:::solución
$120-90=30$ soles por año. A los 40 ya es cero.
:::
### Edad en dos grupos
Un analista divide a las personas en menores y mayores de 40 "para que sea más fácil de interpretar". ¿Qué se le recomienda?
:::opciones
- Usar la edad completa y mostrar la curva o dos edades de ejemplo :: Correcto. Se entiende igual y no se pierde información.
- Está bien, si el corte es la mediana :: La mediana es la de esta muestra. Otro estudio cortaría en otro lado y no serían comparables.
- Probar varios cortes y quedarse con el más significativo :: Fabrica resultados falsos: es buscar entre muchas pruebas.
:::
:::pista
¿Qué pasa de verdad al cumplir 40?
:::
:::solución
Para el cliente se puede decir "a los 30, 1880 soles; a los 50, 2200". Los cálculos se hacen con la edad completa.
:::

## Cuándo no vale
- **Fuera del rango de los datos,** la parábola da resultados absurdos. A los 105 años, el ejemplo predice un ingreso negativo.
- **Si la curva se eligió mirando los datos,** los valores p salen demasiado chicos.
- **Un corte real sí se usa.** La edad de jubilación o el puntaje de un programa cambian algo de verdad en un punto: [[rd]].
- **Un control mal formado** deja pasar parte de la confusión. Si la edad importa como control, conviene un spline.
- **Si no se quiere elegir la forma,** hay curvas que la sacan de los datos: [[curva-suave]].

## En R
```r
x <- 20:70; y <- 200 + 80 * x - 0.8 * x^2
b <- coef(lm(y ~ x + I(x^2))); -b[2] / (2 * b[3])     # 50
predict(lm(mpg ~ splines::ns(wt, 3), data = mtcars), data.frame(wt = 3))   # 20.2
2 / pi                                                # 0.64, lo que queda al partir por la mediana
```

## Para el informe
"El ingreso sube con la edad hasta los 50 años, aproximadamente, y después baja. A los 30, cada año más se asocia a 32 soles más al mes." Va con el gráfico de la curva y su intervalo.

## Dónde leerlo
<a href="https://biostat.app.vumc.org/wiki/pub/Main/BioMod/notes.pdf" target="_blank" rel="noreferrer">Notas de modelos de regresión</a>, de Frank Harrell, en inglés: splines, cuántos nudos usar y dónde ponerlos.
