---
en: systems of linear equations, Gaussian elimination
simbolos: [Ax = b]
alias: [sistema de ecuaciones, eliminación gaussiana, gauss, gauss-jordan, resolver ecuaciones, pivote, infinitas soluciones, sistema incompatible]
preguntas: ["¿Cómo se resuelve un sistema de ecuaciones?", "¿Cuándo un sistema no tiene solución?"]
respuesta: "Es un grupo de condiciones que deben cumplirse a la vez. Se resuelve eliminando una incógnita por paso. Hay una solución, ninguna o infinitas."
formula: |
  $$\n{1}{A}\,\n{2}{\mathbf x}=\n{3}{\mathbf b}$$
  1 arriba | los números que ya sabes
  2 abajo | lo que buscas
  3 arriba | lo que tiene que dar
  lee | busca los valores que, combinados con los números de $A$, dan $b$.
figura: sistemas
calculadora: sistemas
apuesta:
  p: "Tienes tres ecuaciones y tres incógnitas. ¿Siempre hay una sola solución?"
  o: ["No, una puede repetir o contradecir a las otras", "Sí, si los números son distintos de cero", "Sí, siempre"]
  x: "Contar ecuaciones no basta. Importa que cada una diga algo nuevo y que no se contradigan."
confunde:
  - [calibracion, "**\"Un sistema de ecuaciones lineales puede tener exactamente dos soluciones.\"** Es falso. Si hay dos, toda la recta que pasa por ellas también cumple, y son infinitas. Calibrar es un caso de sistema: las incógnitas corrigen los pesos y cada total del censo es una ecuación."]
---
## Notación
:::anota
$$\n{1}{100}\n{2}{g}+60m+30j=\n{3}{0}$$
1 arriba | un coeficiente: encuestaste a 100
2 abajo | una incógnita
3 arriba | el total ya está bien: no falta nada
:::

- $A$ | **Los coeficientes.** Una fila por ecuación, una columna por incógnita. |
- $\mathbf x$ | **Las incógnitas.** | $(g,m,j)$
- $\mathbf b$ | **Lo que debe dar** cada ecuación. | $(0,-60,120)$
- pivote | **El primer coeficiente distinto de cero** de una fila, con el que se elimina en las de abajo. |
- $\mathbf u,\;\mathbf v,\;t$ | **Dos soluciones distintas** y cuánto avanzas de una hacia la otra. |

En el ejemplo: $g$ corrige el peso de todos, $m$ el de las mujeres y $j$ el de los jóvenes.

## Definición y supuestos
Un **sistema** es
$$A\mathbf x=\mathbf b$$
Se lee de dos maneras:
- **Por filas:** encontrar un punto que cumpla todas las ecuaciones a la vez.
- **Por columnas:** encontrar los coeficientes que arman $\mathbf b$ con las columnas de $A$.

:::anota
$$\n{1}{g}\begin{pmatrix}100\\60\\30\end{pmatrix}+m\begin{pmatrix}60\\60\\20\end{pmatrix}+j\begin{pmatrix}30\\20\\30\end{pmatrix}=\n{2}{\begin{pmatrix}0\\-60\\120\end{pmatrix}}$$
1 arriba | cuánto de esta columna
2 abajo | lo que hay que armar
:::

**Eliminar** es cambiar el sistema por otro más simple con tres movimientos: intercambiar dos ecuaciones, multiplicar una por un número distinto de cero, y sumarle a una un múltiplo de otra.

## Teorema
### a. Soluciones después de eliminar
El sistema nuevo tiene exactamente las mismas que el original.
### b. Número de soluciones
Hay una solución, ninguna o infinitas. No puede haber dos, ni siete.
### c. Solución única
Si hay tantas ecuaciones como incógnitas, y la eliminación encuentra un pivote en cada fila, hay una sola solución, para cualquier $\mathbf b$.

## Demostración
**El plan.** Con las incógnitas mezcladas no se puede despejar ninguna. Se eliminan de una en una, y primero se prueba que eso no cambia las soluciones, porque cada movimiento se puede deshacer. (b) muestra que con dos soluciones ya hay infinitas. (c) despeja desde la última ecuación hacia arriba.

### 1. Movimientos reversibles
Si $\mathbf x$ cumple las ecuaciones viejas, cumple las nuevas, porque son sumas y múltiplos de ellas. Y cada movimiento tiene su contrario: volver a intercambiar, dividir entre el mismo número, restar lo que se sumó. Así que lo que cumple las nuevas cumple las viejas. **Queda probado (a).**
:::cuenta El primer movimiento
A la segunda ecuación réstale $0.6$ veces la primera: $24m+2j=-60$. La solución $(0,-3,6)$ cumple la vieja y la nueva: $-72+12=-60$.
:::
### 2. Recta de soluciones
Supón que $\mathbf u$ y $\mathbf v$ son soluciones distintas. Entonces, para cualquier $t$,
:::anota
$$A\bigl(\n{1}{\mathbf u+t(\mathbf v-\mathbf u)}\bigr)=\mathbf b+t(\n{2}{\mathbf b-\mathbf b})=\mathbf b$$
1 arriba | cualquier punto de la recta que las une
2 abajo | se cancela: también es solución
:::
Toda la recta que pasa por las dos es solución. **Queda probado (b).**
:::usa matriz c
$A$ respeta sumas y múltiplos.
:::
:::cuenta Una sola ecuación
En $x+y=4$, $(1,3)$ y $(3,1)$ son soluciones. El punto medio, $(2,2)$, también.
:::
### 3. Despeje de abajo hacia arriba
Con un pivote en cada fila, el sistema queda en escalera. La última ecuación tiene una sola incógnita, con coeficiente distinto de cero: se despeja de una única manera. Con ella, la penúltima queda con una sola incógnita, y así hasta la primera. En ningún paso hubo más de un valor posible. **Queda probado (c).**
:::cuenta En el ejemplo
La última queda $20.83\,j=125$: $j=6$. Después, $24m=-60-12$ da $m=-3$. Al final, $100g=180-180$ da $g=0$.
:::
:::nota Falta de un pivote
Una fila queda $0=0$ o $0=k$. En el primer caso, hay infinitas soluciones o las decide el resto. En el segundo, ninguna.
:::

## Un ejemplo resuelto
Encuestas a 100 personas de una población de 900. Cada una pesa 9. Pero tu muestra representa 540 mujeres y 270 jóvenes, y el censo dice 480 y 390.

| | Mayores | Jóvenes |
|---|---|---|
| Hombres encuestados | 30 | 10 |
| Mujeres encuestadas | 40 | 20 |

El peso nuevo es $9+g+m\cdot\text{mujer}+j\cdot\text{joven}$. Cada total pendiente es una ecuación:

:::anota
$$\begin{aligned}100g+60m+30j&=\n{1}{0}\\60g+60m+20j&=\n{2}{-60}\\30g+20m+30j&=\n{3}{120}\end{aligned}$$
1 arriba | el total ya coincide
2 derecha | sobran 60 mujeres
3 abajo | faltan 120 jóvenes
:::

1. **Divide entre 10:** $10g+6m+3j=0$; $6g+6m+2j=-6$; $3g+2m+3j=12$.
1. **Elimina $g$.** Segunda menos $0.6$ veces la primera: $2.4m+0.2j=-6$. Tercera menos $0.3$ veces la primera: $0.2m+2.1j=12$.
1. **Elimina $m$.** Multiplica la última por 12 y réstale la otra: $25j=150$. Sale $j=6$.
1. **Hacia arriba:** $2.4m=-6-1.2$, así que $m=-3$. Y $10g=18-18$, así que $g=0$.

:::anota
$$\n{1}{9}+\n{2}{0}\n{3}{-3}+\n{4}{6}=12$$
1 arriba | el peso de antes
2 abajo | para todos
3 arriba | por ser mujer
4 abajo | por ser joven
:::

**Los pesos:** 9 para hombres mayores, 15 para hombres jóvenes, 6 para mujeres mayores y 12 para mujeres jóvenes. Cumplen: $40\cdot6+20\cdot12=480$ mujeres, $10\cdot15+20\cdot12=390$ jóvenes, y 900 en total.

## Problemas
### Sistema de dos por dos
$3a+6b=24$ y $6a+14b=54$. ¿Cuánto vale $b$?
:::respuesta 3
Correcto. Y $a=2$. Son las ecuaciones de la recta de los tres hogares.
:::
:::si 2
Ese es $a$.
:::
:::pista
Resta dos veces la primera a la segunda.
:::
:::solución
:::anota
$$(6a+14b)-\n{1}{(6a+12b)}=\n{2}{54-48}$$
1 arriba | el doble de la primera
2 abajo | queda $2b=6$, y $b=3$
:::
:::
### Ecuaciones compatibles
$2x+4y=10$ y $3x+6y=k$. ¿Con qué valor de $k$ hay solución?
:::respuesta 15
Correcto. Con 15, la segunda repite a la primera, y hay infinitas.
:::
:::si 11
Las ecuaciones se multiplican, no se les suma un número.
:::
:::pista
La segunda es 1.5 veces la primera, en el lado izquierdo.
:::
:::solución
:::anota
$$\n{1}{1.5}\cdot\n{2}{10}=15$$
1 arriba | cuánto creció el lado izquierdo
2 abajo | el derecho tiene que crecer igual
:::

Con cualquier otro $k$, no hay ninguna solución.
:::
### Hombres representados
En el ejemplo, ¿a cuántos hombres representan los pesos nuevos?
:::respuesta 420
Correcto. Es $900-480$.
:::
:::si 360
Ese era el total con el peso de 9.
:::
:::pista
30 hombres con peso de 9 y 10 con peso de 15.
:::
:::solución
:::anota
$$\n{1}{30\cdot9}+\n{2}{10\cdot15}=420$$
1 arriba | hombres mayores
2 abajo | hombres jóvenes
:::
:::
### Cuarta condición
Agregas una cuarta condición: que los hombres sean 420. ¿Qué pasa?
:::opciones
- Nada, ya se cumplía :: Correcto. Es el total menos las mujeres. No dice nada nuevo.
- El sistema se queda sin solución :: Eso pasaría si pidieras 430.
- Se vuelve más preciso :: Una ecuación que se deduce de las otras no agrega información.
:::
:::pista
¿Se puede armar con las que ya había?
:::
:::solución
Total menos mujeres da $900-480=420$.
:::
### Celda sin encuestados
Tu muestra no tiene ningún hombre joven. ¿Se puede calibrar por sexo y edad de todos modos?
:::pista
Las tres ecuaciones no miran las celdas, sino los totales. ¿Quién va a representar a los hombres jóvenes?
:::
:::solución
A veces el sistema tiene solución, y los totales coinciden. Pero los hombres jóvenes siguen sin estar: los reemplazan mujeres jóvenes y hombres mayores con más peso. Si ellos opinan distinto, hay un sesgo que los totales no muestran.
:::

## Cuándo no vale
- **Una solución puede existir y no ser útil.** Al calibrar pueden salir pesos negativos o enormes.
- **Más ecuaciones que incógnitas:** casi nunca hay solución exacta. Ahí se busca la más cercana, con una [[proyeccion|proyección]].
- **Redondear en medio** puede cambiar mucho el resultado si dos ecuaciones casi se repiten.

## En R
```r
A <- matrix(c(100, 60, 30,
               60, 60, 20,
               30, 20, 30), 3, byrow = TRUE)
solve(A, c(0, -60, 120))        # 0, -3, 6

library(survey)                 # con una base de 100 filas: mujer y joven, 0 o 1
d <- svydesign(~1, weights = ~peso, data = base)
calibrate(d, ~ mujer + joven, c(`(Intercept)` = 900, mujer = 480, joven = 390))
```

## Dónde leerlo
- Strang, <a href="https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index" target="_blank" rel="noreferrer">curso 18.06SC del MIT</a>, en inglés.
- @lohr(11.6), para la calibración.

## Explícalo sin mirar
1. Las dos maneras de leer un sistema.
1. Por qué no puede haber exactamente dos soluciones.
1. Qué significa una fila que termina en $0=0$, y una que termina en $0=5$.
