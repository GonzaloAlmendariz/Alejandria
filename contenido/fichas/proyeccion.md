---
en: projection, least squares
simbolos: [ŷ, "X'X b = X'y"]
alias: [proyección, proyección ortogonal, mínimos cuadrados, ecuaciones normales, normal equations, least squares, valores ajustados, sombra, r cuadrado geométrico, r cuadrado, r2, R²]
preguntas: ["¿Qué es una proyección?", "¿Qué tiene que ver la regresión con una proyección?", "¿De dónde salen las ecuaciones normales?"]
respuesta: "Es el punto más cercano a tus datos entre los que se pueden armar con tus variables. El error queda en ángulo recto."
formula: |
  $$\n{1}{X'X}\,\n{2}{\mathbf b}=\n{3}{X'\mathbf y}$$
  1 arriba | tus variables contra ellas mismas
  2 abajo | lo que buscas: los coeficientes
  3 arriba | tus variables contra lo que explicas
  lee | busca los coeficientes que dejan el error perpendicular a cada columna de $X$.
figura: proyeccion
calculadora: proyeccion
ejercicios: [c06-proy-17]
apuesta:
  p: "Tres hogares de 1, 2 y 3 personas gastan 6, 6 y 12 soles al día en pasajes. ¿Qué recta se acerca más?"
  o: ["2 + 3 × personas", "0 + 4 × personas", "6 + 1 × personas"]
  x: "Sus errores al cuadrado suman 6. Las otras suman 8 y 14."
confunde:
  - [recta, "**\"En el gráfico de puntos, el error forma un ángulo recto con la recta.\"** Es falso. Ahí el error es vertical: va del gasto a su predicción. El ángulo recto está en el dibujo donde cada eje es una persona. Es el mismo cálculo de la otra ficha, y sirve con cualquier número de variables."]
---
## Notación
:::anota
$$\n{1}{\mathbf y}=\n{2}{X\mathbf b}+\n{3}{\mathbf e}$$
1 arriba | el gasto real
2 abajo | lo que dice la recta
3 arriba | el error de cada hogar
:::

- $\mathbf y$ | **Lo que quieres explicar.** Una flecha con un número por hogar. | $(6,6,12)$
- $X$ | **Tus columnas.** Aquí, unos y personas. | $\mathbf 1$ y $(1,2,3)$
- $\mathbf b$ | **Los coeficientes:** cuánto de cada columna. | $(2,3)$
- $\hat{\mathbf y}=X\mathbf b$ | **El punto más cercano** que se puede armar con las columnas. | $(5,8,11)$
- $\mathbf e=\mathbf y-\hat{\mathbf y}$ | **Lo que falta:** los residuos. Una sola flecha. | $(1,-2,1)$
- $X'$ | **La transpuesta.** Cada fila de $X'$ es una columna de $X$. |
- $\mathbf c$ | **Otra lista de coeficientes,** para comparar. | $(6,1)$
- $t$ | **Cuánto te mueves** en una dirección. |
- $\theta,\;R^2$ | **El ángulo entre $\mathbf y$ y $\hat{\mathbf y}$,** sin su promedio, y su coseno al cuadrado. | $30$ grados y $0.75$
- $\mathbf x$ | **Una columna cualquiera de $X$.** | $(1,2,3)$

## Figura recorrido-proyeccion | Proyección de tres hogares
Con tres hogares, cada recta es un punto de un plano. La mejor recta es el punto más cercano al gasto real.

## Definición y supuestos
Las combinaciones de las columnas de $X$ forman un plano, o algo parecido con más dimensiones. Casi nunca $\mathbf y$ está en él.

La **proyección** de $\mathbf y$ es el punto $X\mathbf b$ de ese plano que deja más corta la flecha $\mathbf y-X\mathbf b$. Su largo al cuadrado es la suma de los errores al cuadrado:
:::anota
$$\n{1}{\lVert\mathbf y-X\mathbf b\rVert^2}=\n{2}{\sum e_i^2}$$
1 arriba | el largo de lo que falta, al cuadrado
2 abajo | el error de cada hogar al cuadrado, sumado
:::

No se supone nada sobre cómo se generaron los datos. Es geometría.

## Teorema
### a. Ángulo recto en el punto más cercano
$X\mathbf b$ es el punto más cercano **si y solo si** el error es perpendicular a cada columna:
:::anota
$$\n{1}{X'}(\n{2}{\mathbf y-X\mathbf b})=\n{3}{\mathbf 0}$$
1 arriba | cada columna
2 abajo | el error
3 arriba | un cero por columna: ángulo recto
:::
### b. Ecuaciones normales
$$X'X\,\mathbf b=X'\mathbf y$$
Con una sola columna, es una división:
:::anota
$$b=\frac{\n{1}{\mathbf x\cdot\mathbf y}}{\n{2}{\mathbf x\cdot\mathbf x}}$$
1 arriba | cuánto apuntan al mismo lado
2 abajo | el largo de $x$, al cuadrado
:::
### c. Pitágoras y el R²
Si hay columna de unos,
:::anota
$$\begin{aligned}&\n{1}{\sum(y_i-\bar y)^2}\\&\quad=\n{2}{\sum(\hat y_i-\bar y)^2}+\n{3}{\sum e_i^2}\end{aligned}$$
1 arriba | cuánto varía el gasto
2 abajo | lo que explica la recta
3 abajo | lo que no explica
:::
y $R^2=\cos^2\theta$, con $\theta$ el ángulo entre $\mathbf y$ y $\hat{\mathbf y}$ sin su promedio.

## Demostración
**El plan.** Hay infinitas combinaciones de las columnas, y se busca la más cercana a $\mathbf y$. Se prueba que es la que deja el error en ángulo recto: cualquier otra suma un cuadrado, y sin ángulo recto todavía se puede mejorar. Ese ángulo, escrito columna por columna, da las ecuaciones. El triángulo que se forma da el $R^2$.

### 1. Distancia mínima con ángulo recto
Toma cualquier otra lista de coeficientes $\mathbf c$. Escribe su error así:
:::anota
$$\mathbf y-X\mathbf c=\n{1}{(\mathbf y-X\mathbf b)}+\n{2}{X(\mathbf b-\mathbf c)}$$
1 arriba | este es $\mathbf e$, en ángulo recto con el plano
2 abajo | un paso dentro del plano
:::
$\mathbf e$ es perpendicular a cada columna, y por eso también a cualquier combinación de ellas. Por Pitágoras,
:::anota
$$\lVert\mathbf y-X\mathbf c\rVert^2=\n{1}{\lVert\mathbf e\rVert^2}+\n{2}{\lVert X(\mathbf b-\mathbf c)\rVert^2}$$
1 arriba | lo mínimo
2 abajo | lo que aumenta por apartarte: nunca es negativo
:::
:::usa perpendicular
Si dos flechas son perpendiculares, los cuadrados de los largos se suman.
:::
:::cuenta La recta 6 + 1x
Su error al cuadrado es 14. El de la mejor es 6. Los 8 que sobran son el largo al cuadrado entre $(5,8,11)$ y $(7,8,9)$.
:::
### 2. Mejora sin ángulo recto
Supón que $\mathbf e\cdot\mathbf x\ne0$ para alguna columna $\mathbf x$. Muévete $t$ en esa dirección:
:::anota
$$\lVert\mathbf e-t\mathbf x\rVert^2=\lVert\mathbf e\rVert^2-\n{1}{2t\,\mathbf e\cdot\mathbf x}+\n{2}{t^2\,\mathbf x\cdot\mathbf x}$$
1 arriba | con un $t$ pequeño, esto pesa más
2 abajo | lo que agrega el paso
:::
Con $t=\dfrac{\mathbf e\cdot\mathbf x}{\mathbf x\cdot\mathbf x}$ queda menos que antes:
:::anota
$$\lVert\mathbf e\rVert^2-\n{1}{\frac{(\mathbf e\cdot\mathbf x)^2}{\mathbf x\cdot\mathbf x}}$$
1 arriba | lo que se acortó
:::
No estabas en el más cercano. **Queda probado (a).**
:::cuenta Desde la recta 6 + 1x
El error es $(-1,-2,3)$ y su producto con $(1,2,3)$ es 4. Con $t=4/14=0.29$, el error al cuadrado baja de $14$ a $12.86$.
:::
### 3. Obtención de las ecuaciones normales
Cada fila de $X'$ es una columna de $X$, así que $X'\mathbf e$ junta todos los productos punto en una lista. Pedir que sean cero es
:::anota
$$\n{1}{X'\mathbf y}-\n{2}{X'X\mathbf b}=\mathbf 0$$
1 arriba | pasa al otro lado
2 abajo | y queda la ecuación que resuelve R
:::
Son tantas ecuaciones como columnas. Con una columna, $\mathbf x\cdot\mathbf y=b\,\mathbf x\cdot\mathbf x$. **Queda probado (b).**
:::usa producto
$X'X$ guarda los productos punto entre columnas.
:::
:::cuenta En los tres hogares
$3a+6b=24$ y $6a+14b=54$. Sale $a=2$ y $b=3$.
:::
### 4. Descomposición sin el promedio
Como $\mathbf e\perp\mathbf 1$, los residuos suman cero y el promedio de $\hat{\mathbf y}$ es $\bar y$. Entonces
:::anota
$$\n{1}{\mathbf y-\bar y\mathbf 1}=(\n{2}{\hat{\mathbf y}-\bar y\mathbf 1})+\n{3}{\mathbf e}$$
1 arriba | el lado largo
2 abajo | un lado, dentro del plano
3 arriba | el otro, en ángulo recto
:::
El paréntesis está en el plano, y $\mathbf e$ le es perpendicular. Pitágoras da la igualdad de (c).
:::cuenta En los tres hogares
$(-2,-2,4)=(-3,0,3)+(1,-2,1)$.
:::
### 5. R² y ángulo
En ese triángulo recto, $\cos\theta$ es el lado que explica la recta entre el lado largo. Al cuadrado:
:::anota
$$\cos^2\theta=\frac{\n{1}{\sum(\hat y_i-\bar y)^2}}{\n{2}{\sum(y_i-\bar y)^2}}=R^2$$
1 arriba | lo que explica la recta
2 abajo | todo lo que varía
:::
**Queda probado (c).**
:::cuenta En los tres hogares
$24=18+6$. $R^2=18/24=0.75$. El coseno es 0.866: 30 grados.
:::

## Un ejemplo resuelto
Tres hogares tienen 1, 2 y 3 personas, y gastan 6, 6 y 12 soles al día en pasajes.

| Recta | Predicción | Error | Suma de cuadrados |
|---|---|---|---|
| $8+0x$ | 8, 8, 8 | −2, −2, 4 | 24 |
| $6+1x$ | 7, 8, 9 | −1, −2, 3 | 14 |
| $0+4x$ | 4, 8, 12 | 2, −2, 0 | 8 |
| $\mathbf{2+3x}$ | 5, 8, 11 | 1, −2, 1 | **6** |

**La comprobación** no necesita comparar con ninguna otra recta. El error $(1,-2,1)$ da cero contra las dos columnas:
:::anota
$$\n{1}{1-2+1}=0\qquad\n{2}{1-4+3}=0$$
1 arriba | contra los unos
2 abajo | contra personas
:::
Son dos ceros porque el plano tiene dos direcciones.

**Relación con n − 1.** El promedio también es una proyección, sobre la columna de unos. Al quitarlo, al error le quedan dos direcciones y no tres. Por eso la varianza se divide entre 2.

## Problemas
### Pendiente con otros gastos
Los mismos hogares gastan 6, 4 y 8. ¿Cuál es la pendiente?
:::respuesta 1
Correcto. La recta es $4+x$.
:::
:::si 3
Esa era la pendiente del ejemplo.
:::
:::pista
$3a+6b=18$ y $6a+14b=38$.
:::
:::solución
De la primera, $a=6-2b$. En la segunda: $36-12b+14b=38$, y $b=1$.
:::
### R² con otros gastos
¿Cuánto vale el $R^2$ con esos gastos, 6, 4 y 8?
:::respuesta 0.25
Correcto. El ángulo es de 60 grados.
:::
:::si 0.5
Ese es el coseno. Falta elevarlo al cuadrado.
:::
:::si 0.75
Esa es la parte que no explica.
:::
:::pista
Predicciones 5, 6 y 7. El promedio es 6.
:::
:::solución
:::anota
$$R^2=\frac{\n{1}{1+0+1}}{\n{2}{0+4+4}}=\frac28=0.25$$
1 arriba | lo que explica la recta
2 abajo | todo lo que varía
:::
:::
### Comprobación de residuos
Alguien te muestra los residuos 2, −1 y −1 para los hogares de 1, 2 y 3 personas, y dice que vienen de esta regresión.
:::opciones
- No pueden ser :: Correcto. Suman cero, pero contra personas dan −3.
- Sí, porque suman cero :: Falta la segunda condición.
- Depende de los gastos :: Con cualquier gasto, los residuos cumplen los dos ceros.
:::
:::pista
Multiplícalos por personas.
:::
:::solución
$2\cdot1-1\cdot2-1\cdot3=-3\ne0$.
:::
### Largo del error en una proyección
Proyectas $(3,4)$ sobre la dirección $(1,0)$. ¿Cuánto mide lo que falta?
:::respuesta 4
Correcto. La proyección es $(3,0)$.
:::
:::si 5
Ese es el largo de la flecha completa.
:::
:::si 3
Ese es el largo de la proyección.
:::
:::pista
¿Cuál es el punto más cercano sobre el eje horizontal?
:::
:::solución
El punto más cercano sobre el eje horizontal es $(3,0)$. Falta $(3,4)-(3,0)=(0,4)$, que mide 4.
:::
### Calibración como proyección
En una encuesta, calibras con sexo y edad. ¿Por qué ayuda si esas variables explican bien tu respuesta?
:::pista
¿Qué parte de $\mathbf y$ está en el plano de las variables de control, y qué parte no?
:::
:::solución
Lo que el sexo y la edad explican se estima sin error, porque los totales del censo se conocen. Solo aporta error lo que queda fuera del plano: el residuo. Mientras más corto sea, menor es la varianza.
:::

## Cuándo no vale
- **Una proyección no demuestra causalidad.** Que la flecha del error sea corta no dice que el tamaño del hogar produzca el gasto.
- **La predicción siempre es única, pero los coeficientes pueden no serlo.** Si una columna se arma con las otras, hay infinitos $\mathbf b$. Mira [[rango|independencia y rango]].
- **Con pesos cambia el ángulo recto.** Si el tercer hogar pesa el doble, salen 1.64 y 3.27, y los ceros se cumplen al multiplicar cada error por su peso.

## En R
```r
personas <- c(1, 2, 3)
gasto    <- c(6, 6, 12)
m <- lm(gasto ~ personas)
coef(m)                          # 2 y 3
resid(m)                         # 1, -2, 1

X <- model.matrix(m)
crossprod(X, resid(m))           # dos ceros
solve(crossprod(X), crossprod(X, gasto))   # 2 y 3, a mano
```

## De vuelta a Lohr
- @lohr(11.1) usa las ecuaciones normales, y @lohr(11.2) las escribe con pesos: $X'WX\mathbf b=X'W\mathbf y$. La $W$ lleva los pesos.
- @lohr(11.6) muestra la calibración como regresión.

En inglés, <a href="https://textbooks.math.gatech.edu/ila/least-squares.html" target="_blank" rel="noreferrer">Interactive Linear Algebra, sección 6.5</a>, tiene una figura donde se arrastra $\mathbf y$.

## Explícalo sin mirar
1. Qué distancia se minimiza.
1. Por qué el error tiene que quedar en ángulo recto.
1. Cuántos ceros se cumplen y por qué.
1. Qué ángulo es el R².
