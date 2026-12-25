---
en: inequalities and absolute value
simbolos: ["|x|", "≤"]
alias: [desigualdad, valor absoluto, mayor o igual, menor que, distancia, inequality, absolute value]
preguntas: ["¿Qué quieren decir las barras en |x|?", "¿Por qué se da vuelta el signo al multiplicar por menos uno?"]
respuesta: "Las barras miden una distancia, sin signo. Una desigualdad describe un tramo de valores, y así se escribe un intervalo de confianza."
formula: |
  $$\n{1}{|x-50|}\le\n{2}{4}\;\Leftrightarrow\;\n{3}{46\le x\le54}$$
  1 abajo | distancia entre $x$ y 50
  2 abajo | como máximo
  3 abajo | todo ese tramo
  lee | la distancia entre equis y cincuenta es cuatro o menos. Es lo mismo que decir que equis está entre cuarenta y seis y cincuenta y cuatro.
figura: desigualdades
confunde:
  - [despejar, "Las reglas son casi las mismas. Cambia una: al multiplicar por un número negativo, el signo se da vuelta."]
  - [chebyshev, "Ese es un teorema con forma de desigualdad. Aquí se aprende a leerla."]
---
## La idea
**$|x|$ es la distancia a cero.** $|3|=3$ y $|-3|=3$. Entonces $|a-b|$ es la distancia entre $a$ y $b$, sin importar cuál es mayor.

**Los signos:** $<$ es "menor que" y $\le$, "menor o igual". La punta mira al más chico.

**Se despeja como una igualdad, con una excepción:** al multiplicar o dividir por un número negativo, el signo se da vuelta.
:::anota
$$3<5\;\Rightarrow\;\n{1}{-3>-5}$$
1 abajo | deber 5 es tener menos que deber 3
:::

**Una distancia menor que algo es un tramo.** Una mayor que algo son dos puntas:
- $|z|\le1.96$ es de $-1.96$ a $1.96$.
- $|z|>1.96$ es por debajo de $-1.96$ **o** por encima de $1.96$. Son las dos colas de una prueba.

## Un ejemplo resuelto
De dónde sale el intervalo de confianza. En 95 de cada 100 muestras, el promedio queda a menos de 1.96 errores del valor real:
:::anota
$$\n{1}{|\bar y-\mu|}\le\n{2}{1.96\,e}$$
1 abajo | distancia entre lo que salió y lo real
2 abajo | $e$ es el error estándar
:::
La distancia es la misma mirada desde los dos lados. Si $\bar y$ está a menos de cierta distancia de $\mu$, entonces $\mu$ está a menos de esa distancia de $\bar y$:
:::anota
$$\n{1}{\bar y-1.96\,e}\le\mu\le\n{2}{\bar y+1.96\,e}$$
1 abajo | extremo inferior
2 abajo | extremo superior
:::
Con $\bar y=50$ y $e=2$: de 46.1 a 53.9. **No se agregó nada:** es la misma frase, escrita para dejar sola a la que no se conoce.

## Problemas
### Encuestas que alcanzan
Hay 29 000 soles. Cada encuesta cuesta 40 y hay 5000 de gastos fijos: $5000+40n\le29\,000$. ¿Cuál es la mayor $n$?
:::respuesta 600 0 encuestas
Correcto.
:::
:::si 725
Falta restar los gastos fijos.
:::
:::pista
Se despeja igual que con un signo igual.
:::
:::solución
$40n\le24\,000$, así que $n\le600$. Cualquier número menor también se puede pagar.
:::
### Extremo inferior
Una balanza falla como mucho 3 gramos: $|x-250|\le3$, donde $x$ es el peso real. ¿Cuál es el menor valor posible de $x$?
:::respuesta 247 0 gramos
Correcto.
:::
:::si 253
Ese es el mayor.
:::
:::pista
¿Qué números están a 3 de 250?
:::
:::solución
De 247 a 253.
:::
### Signo que se da vuelta
De $-2x\le10$, ¿qué se concluye?
:::opciones
- $x\ge-5$ :: Correcto. Con $x=0$ se cumple: $0\le10$, y 0 es mayor que $-5$.
- $x\le-5$ :: Prueba con $x=-6$: da 12, que no es menor que 10.
- $x\le5$ :: Se perdió el signo al dividir.
:::
:::pista
Prueba con $x=0$.
:::
:::solución
Se divide entre $-2$, un negativo, y el signo cambia. Un número de prueba lo confirma.
:::

## Cuándo no vale
- **Al dividir entre una letra** que puede ser negativa, no se sabe si el signo cambia. Hay que ver los dos casos.
- **Al dar vuelta una fracción también cambia:** si $a<b$ y los dos son positivos, $1/a>1/b$.
- **$\le$ y $<$ dan lo mismo en una medida continua,** como el peso. En un conteo, no: "más de 10" y "10 o más" son distintos.

## En R
```r
x <- c(44, 46, 50, 54, 57)
abs(x - 50) <= 4            # FALSE TRUE TRUE TRUE FALSE
50 + c(-1, 1) * 1.96 * 2    # 46.08 53.92
```

## Para el informe
"El promedio está entre 46 y 54 puntos, con 95 % de confianza."

## Dónde leerlo
Un <a href="https://math.libretexts.org/Courses/Siena_College/Preparation_for_College_Mathematics/Chapter_3%3A_Equations_and_Inequalities/3.2_Solving_Inequalities" target="_blank" rel="noreferrer">capítulo de Lydia de Wolf</a> resuelve desigualdades paso a paso, con recta numérica y valor absoluto. En inglés.
