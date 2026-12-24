---
en: linear independence, rank
simbolos: [rango, d]
alias: [independencia lineal, rango, rank, colinealidad perfecta, colinealidad, multicolinealidad, por qué sale na en r, variable de referencia, categoría de referencia, trampa de las dummies, dummy variable trap]
preguntas: ["¿Por qué R me devolvió NA en un coeficiente?", "¿Qué es el rango de una matriz?"]
respuesta: "El rango cuenta cuántas columnas de tu base aportan algo nuevo. Las demás se arman con las que ya tenías."
formula: |
  $$\n{1}{X\mathbf d=\mathbf 0}\ \Rightarrow\ \n{2}{\mathbf d=\mathbf 0}$$
  1 arriba | si una mezcla de columnas da cero
  2 abajo | es porque no usaste ninguna
  lee | ninguna columna se puede armar con las otras.
figura: rango
calculadora: rango
apuesta:
  p: "Pones en una regresión la constante, una columna de norte y otra de sur. R da NA en sur. ¿Qué pasó?"
  o: ["Sobraba una columna", "R se equivocó", "En el sur faltan datos"]
  x: "Norte más sur da la constante. La tercera columna no agrega nada, y R la deja fuera."
confunde:
  - [independencia, "**\"Si dos variables están muy correlacionadas, R deja fuera una.\"** Es falso. La deja fuera solo si se arma exactamente con las otras. Si la correlación es alta, crecen los errores estándar. En la otra ficha, dos variables al azar no se dan información. Aquí, ninguna columna se arma con las otras."]
---
## Notación
:::anota
$$\n{1}{1}\cdot\mathbf 1\;\n{2}{-1}\cdot\text{norte}\;\n{2}{-1}\cdot\text{sur}=\n{3}{\mathbf 0}$$
1 arriba | la constante, una vez
2 abajo | menos norte, menos sur
3 arriba | no queda nada: una sobraba
:::

- $X$ | **La matriz** con tus columnas. | $\mathbf 1$, norte y sur
- $p$ | **Cuántas columnas** tiene. | 3
- $\mathbf d$ | **Coeficientes que dan cero.** | $(1,-1,-1)$
- $\text{rango}(X)$ | **El mayor número de columnas** que son independientes entre sí. | 2
- $\mathbf b$ | **Los coeficientes** de la regresión. | $(20,-8,0)$
- $\mathbf x_1,\dots,\mathbf x_p$ | **Las columnas de $X$.** |
- $t$ | **Cuántas veces sumas $\mathbf d$.** Puede ser cualquier número. |

## Definición y supuestos
Las columnas de $X$ son **independientes** si la única combinación que da cero es la que no usa ninguna:
:::anota
$$X\n{1}{\mathbf d}=\mathbf 0\ \n{2}{\Rightarrow}\ \mathbf d=\mathbf 0$$
1 arriba | cuánto pones de cada columna
2 abajo | se lee "entonces"
:::
El **rango** es el mayor número de columnas independientes que se pueden escoger.

## Teorema
### a. Columna redundante
Las columnas no son independientes si y solo si alguna se arma con las otras.
### b. Coeficientes únicos
Si $X\mathbf d=\mathbf 0$ con $\mathbf d\ne\mathbf 0$, dan **las mismas predicciones** $\mathbf b$ y
:::anota
$$\n{1}{\mathbf b}+\n{2}{t}\,\n{3}{\mathbf d}$$
1 arriba | tus coeficientes
2 abajo | la cantidad que quieras
3 arriba | la mezcla que da cero
:::
### c. Rango de $X'X$
$X'X\mathbf d=\mathbf 0$ si y solo si $X\mathbf d=\mathbf 0$. Por eso las ecuaciones normales tienen una sola solución justo cuando las columnas son independientes.

## Demostración
**El plan.** Si una columna sobra, hay una combinación de todas que da cero sin que sus coeficientes sean todos cero. Con esa idea se prueba todo. Se despeja la columna, se ve que esa combinación no cambia las predicciones y se comprueba que $X'X$ tiene las mismas. Al final se usa que una flecha de largo cero es cero.

### 1. Despeje de la columna redundante
Supón $d_1\mathbf x_1+\dots+d_p\mathbf x_p=\mathbf 0$ con, por ejemplo, $d_p\ne0$. Despeja:
:::anota
$$\n{1}{\mathbf x_p}=\n{2}{-\frac{d_1}{d_p}\mathbf x_1-\dots-\frac{d_{p-1}}{d_p}\mathbf x_{p-1}}$$
1 arriba | la columna que sobra
2 abajo | se arma con las otras
:::
Al revés, si $\mathbf x_p=c_1\mathbf x_1+\cdots$, pasa todo a un lado: es una combinación que da cero, y usa $-1$ de $\mathbf x_p$. **Queda probado (a).**
:::cuenta Norte y sur
$1\cdot\mathbf 1-1\cdot\text{norte}-1\cdot\text{sur}=\mathbf 0$. Entonces sur es $\mathbf 1$ menos norte.
:::
### 2. Predicciones iguales
:::anota
$$X(\mathbf b+t\mathbf d)=\n{1}{X\mathbf b}+t\,\n{2}{X\mathbf d}=X\mathbf b$$
1 arriba | la predicción de antes
2 abajo | esto es cero
:::
Al revés, si dos listas de coeficientes $\mathbf b$ y $\mathbf c$ dan lo mismo, $X(\mathbf b-\mathbf c)=\mathbf 0$. Si las columnas son independientes, $\mathbf b=\mathbf c$. **Queda probado (b).**
:::usa matriz c
Una matriz respeta sumas y múltiplos.
:::
:::cuenta Norte y sur
Con $t=12$, $(20,-8,0)$ pasa a $(32,-20,-12)$. En el norte sale $12$ y en el sur, $20$, con las dos listas.
:::
### 3. Paso a $X'X$
Si $X\mathbf d=\mathbf 0$, multiplica por $X'$ y sale $X'X\mathbf d=\mathbf 0$. Al revés, si $X'X\mathbf d=\mathbf 0$, multiplica por $\mathbf d'$:
:::anota
$$\n{1}{\mathbf d'X'}\,\n{2}{X\mathbf d}=\lVert X\mathbf d\rVert^2=\n{3}{0}$$
1 arriba | la misma flecha, escrita como fila
2 abajo | la flecha $X\mathbf d$
3 arriba | no mide nada: es cero
:::
Una flecha de largo cero es cero en todo: $X\mathbf d=\mathbf 0$. **Queda probado (c),** con (b) aplicado a $X'X$.
:::usa punto ficha
El producto de una flecha por sí misma es su largo al cuadrado.
:::
:::cuenta Dos hogares en cada zona
$X'X\mathbf d=\begin{pmatrix}4&2&2\\2&2&0\\2&0&2\end{pmatrix}\begin{pmatrix}1\\-1\\-1\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$.
:::

## Un ejemplo resuelto
Dos personas del norte gastan 10 y 14, y una del sur gasta 20. Las columnas son $(1,1,1)$, norte $(1,1,0)$ y sur $(0,0,1)$.

| Constante | Norte | Sur | Predicción | Error al cuadrado |
|---|---|---|---|---|
| 12 | 0 | 8 | 12, 12, 20 | 8 |
| 0 | 12 | 20 | 12, 12, 20 | 8 |
| 20 | −8 | 0 | 12, 12, 20 | 8 |

Tres listas de coeficientes distintas y la misma predicción. Para la persona del sur:
:::anota
$$\n{1}{12}+\n{2}{8}=\n{1}{0}+\n{2}{20}=\n{1}{20}+\n{2}{0}$$
1 arriba | la constante
2 abajo | lo que pone sur
:::
 R se queda con la última: deja en NA la columna que sobra. Con ella fuera, la constante es el promedio del sur, y el $-8$ es norte menos sur. El sur pasa a ser la **categoría de referencia**.

**Cuando casi se repiten,** R no avisa. Si dos variables tienen correlación $r$, el error estándar de cada coeficiente crece así, con lo demás igual:

| Correlación | Factor de inflación, VIF | El error se multiplica por |
|---|---|---|
| 0.5 | 1.33 | 1.15 |
| 0.9 | 5.26 | 2.29 |
| 0.99 | 50.3 | 7.09 |

El origen de ese factor está en la ficha de la [[inversa]].

## Problemas
### Rango con cuatro distritos
Pones una columna por cada uno de cuatro distritos, más la constante. ¿Cuál es el rango?
:::respuesta 4
Correcto. Son 5 columnas y una sobra.
:::
:::si 5
Las cuatro columnas de distrito suman la constante.
:::
:::si 3
Solo sobra una.
:::
:::pista
¿Cuántas quedan después de sacar una?
:::
:::solución
Hay 4 columnas de distritos y una constante. Los distritos suman la constante, así que una sobra: $5-1=4$.
:::
### Coeficientes con otra constante
En el ejemplo, pon la constante en 5. ¿Cuánto debe valer sur para que la predicción sea la misma?
:::respuesta 15
Correcto. Y norte, 7.
:::
:::si 8
Eso era con la constante en 12.
:::
:::pista
La persona del sur debe seguir con 20.
:::
:::solución
:::anota
$$\n{1}{5}+\n{2}{15}=20\qquad5+\n{3}{7}=12$$
1 arriba | la constante
2 abajo | sur
3 arriba | norte
:::
:::
### Independencia de tres columnas
$(1,2,3)$, $(1,1,1)$ y $(3,5,7)$.
:::opciones
- No, la tercera se arma con las otras :: Correcto. Es dos veces la primera más la segunda.
- Sí, ninguna es múltiplo de otra :: No basta mirar de a dos. Prueba combinar.
- Sí, son tres columnas de tres números :: El tamaño permite que lo sean. No lo garantiza.
:::
:::pista
Prueba $2\,(1,2,3)+(1,1,1)$.
:::
:::solución
:::anota
$$\n{1}{(2,4,6)}+\n{2}{(1,1,1)}=(3,5,7)$$
1 arriba | dos veces la primera
2 abajo | la segunda, tal cual
:::
:::
### Categorías de referencia distintas
Dos colegas corren la misma regresión. Uno da un coeficiente de 8 para sur y el otro de −8 para norte. Las predicciones son iguales. ¿Quién se equivocó?
:::pista
¿Qué categoría dejó fuera cada uno?
:::
:::solución
Nadie. Usaron otra categoría de referencia. El primero compara sur con norte y el segundo, norte con sur.
:::
### Edad, año de encuesta y año de nacimiento
Quieres separar el efecto de la edad, del año de la encuesta y del año de nacimiento. Los pones como tres columnas de números, con la constante. ¿Qué va a pasar?
:::pista
Año de la encuesta menos año de nacimiento.
:::
:::solución
Edad es año de la encuesta menos año de nacimiento, casi exactamente. Una sobra y R da NA. Ningún programa lo resuelve: hay que suponer algo más para separar los tres.
:::

## Cuándo no vale
- **Si solo quieres predecir,** una columna que sobra no afecta el resultado: la predicción es la misma.
- **Sacar una variable "por colineal" puede causar sesgo.** Puede ser el control que necesitabas. Un error estándar grande dice que tus datos no separan las dos cosas, y eso es información.
- **Un VIF de 10 no es un límite exacto.** Mira si el intervalo es útil para tu decisión.

## En R
```r
gasto <- c(10, 14, 20)
norte <- c(1, 1, 0)
sur   <- c(0, 0, 1)

coef(lm(gasto ~ norte + sur))       # 20, -8, NA
qr(cbind(1, norte, sur))$rank       # 2
coef(lm(gasto ~ 0 + norte + sur))   # 12 y 20
```

## Dónde leerlo
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
- @lohr(11.6) y @lohr(4.4): al calibrar pasa lo mismo si pides totales que se repiten, como hombres, mujeres y todos.

## Explícalo sin mirar
1. Qué significa el NA de R.
1. Por qué la predicción es única aunque los coeficientes no lo sean.
1. Qué es la categoría de referencia.
