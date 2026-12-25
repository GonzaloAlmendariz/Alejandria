---
en: function and rate of change
simbolos: ["f(x)"]
alias: [función, variable independiente, variable dependiente, tasa de cambio, pendiente promedio, function, average rate of change]
preguntas: ["¿Qué quiere decir f(x)?", "¿Cómo se lee la pendiente de una curva?"]
respuesta: "Es una regla: entra un número y sale uno solo. Su gráfico muestra todas las respuestas, y su pendiente, cuánto cambia la salida por cada paso de la entrada."
formula: |
  $$\n{1}{f}(\n{2}{4})=800+150\cdot4=\n{3}{1400}$$
  1 arriba | la regla
  2 abajo | lo que entra: años de estudio
  3 abajo | lo que sale: ingreso en soles
  lee | efe de cuatro es ochocientos más ciento cincuenta por cuatro, mil cuatrocientos.
figura: funcion
confunde:
  - [altura, "Esa ficha mira la pendiente en un punto de una curva. Aquí se empieza antes: qué es la curva y cómo se la recorre."]
  - [recta, "Una recta es una de las funciones posibles, la que cambia siempre lo mismo."]
---
## La idea
**$f(x)$ no es $f$ por $x$.** Se lee "efe de equis" y es lo que sale de la regla $f$ cuando entra $x$. Es una máquina: $f(4)$ quiere decir "mete un 4".

En esta app casi todo es una función: el margen depende de la muestra, el costo depende de las encuestas, la probabilidad de aprobar depende de las horas de estudio.

**El gráfico son todas las respuestas juntas.** Para leer una: se entra por abajo, se sube hasta la curva y se sale por la izquierda.

**La tasa de cambio** entre dos puntos es cuánto cambia la salida, dividido entre cuánto cambió la entrada:
:::anota
$$\frac{\n{1}{f(b)-f(a)}}{\n{2}{b-a}}$$
1 arriba | cambio en lo que sale
2 abajo | cambio en lo que entra
:::
Tiene unidades: soles **por** año, puntos **por** cada cien encuestas. En una recta es siempre la misma. En una curva depende del tramo.

## Un ejemplo resuelto
El margen de error, en puntos, es $f(n)=98/\sqrt n$:

| Muestra | Margen | Cambio por cada 100 encuestas más |
|--:|--:|--:|
| 100 | 9.8 | |
| 400 | 4.9 | baja 1.63 |
| 900 | 3.3 | baja 0.33 |
| 1600 | 2.5 | baja 0.12 |

:::anota
$$\frac{4.9-9.8}{\n{1}{400-100}}\cdot100=\n{2}{-1.63}$$
1 abajo | 300 encuestas más
2 abajo | puntos por cada cien
:::

**La curva se aplana.** Las primeras cien encuestas valen mucho y las últimas, casi nada. Eso no se ve en la fórmula y salta a la vista en el gráfico.

## Problemas
### Valor de una función
Si $f(x)=1200+40x$ es el costo de imprimir $x$ informes, ¿cuánto vale $f(30)$?
:::respuesta 2400 0 soles
Correcto.
:::
:::si 37200
Sumaste antes de multiplicar.
:::
:::pista
Pon 30 donde dice $x$.
:::
:::solución
$1200+40\cdot30=2400$.
:::
### Tasa entre dos edades
A los 20 años el ingreso promedio es 1200 soles y a los 30, 1800. ¿Cuál es la tasa de cambio por año?
:::respuesta 60 0 soles por año
Correcto.
:::
:::si 600
Ese es el cambio total. Falta dividir entre los años.
:::
:::si 50
Ese es el porcentaje que subió en los diez años.
:::
:::pista
$(1800-1200)/(30-20)$.
:::
:::solución
$600/10=60$. Es un promedio del tramo. Puede haber subido 100 por año al comienzo y 20 al final.
:::
### Una curva que se aplana
La nota sube con las horas de estudio, cada vez menos. ¿Qué dice la tasa de cambio?
:::opciones
- Es positiva y se va haciendo chica :: Correcto. Cada hora ayuda, y ayuda menos que la anterior.
- Es negativa, porque la curva se aplana :: La nota sigue subiendo. Negativa sería si bajara.
- Es siempre la misma :: Eso pasa en una recta.
:::
:::pista
¿La nota sube o baja? ¿Cuánto por hora?
:::
:::solución
Es la forma habitual de un rendimiento que decrece. Un promedio de todo el tramo la escondería.
:::

## Cuándo no vale
- **Una nube de puntos no es una función.** A la misma edad hay muchos ingresos. Lo que es una función es el promedio para cada edad.
- **Fuera del rango observado** la fórmula sigue dando números, y ya no hay datos que la respalden.
- **Que y dependa de x en la fórmula** no quiere decir que x la cause.

## En R
```r
f <- function(n) 98 / sqrt(n)
round(f(c(100, 400, 900, 1600)), 2)                       # 9.80 4.90 3.27 2.45
n <- c(100, 400, 900, 1600)
round(100 * diff(f(n)) / diff(n), 2)                      # -1.63 -0.33 -0.12
curve(f, 50, 2000)
```

## Para el informe
"Pasar de 400 a 900 encuestas baja el margen de 4.9 a 3.3 puntos. De ahí en adelante, cada cien encuestas más lo bajan muy poco."

## Dónde leerlo
El libro abierto de Boelkins, Austin y Schlicker explica <a href="https://math.libretexts.org/Bookshelves/Precalculus/Active_Prelude_to_Calculus_(Boelkins)/01%3A_Relating_Changing_Quantities/1.03%3A_The_Average_Rate_of_Change_of_a_Function" target="_blank" rel="noreferrer">la tasa de cambio promedio con una pelota que sube y baja</a>. En inglés.
