---
en: summation notation
simbolos: ["Σ"]
alias: [sumatoria, sigma mayúscula, notación de suma, índice, doble suma]
preguntas: ["¿Cómo se lee una sumatoria?", "¿Qué puedo sacar fuera de una suma?"]
respuesta: "Σ es una orden: recorre los elementos de una lista y ve sumando lo que está a su derecha."
formula: '\sum_{i=1}^{N}y_i=y_1+y_2+\cdots+y_N'
figura: sumatoria
---
## La idea
Debajo de $\sum$ está dónde empieza el índice y arriba dónde termina. A la derecha está lo que se suma en cada vuelta. Con las cuatro casas, que gastan 2, 4, 6 y 8:
$$\sum_{i=1}^{4}y_i=2+4+6+8=20$$
A veces debajo dice $i\in\mathcal S$. Se lee "para cada unidad que está en la muestra": si salieron A y D, sumas solo 2 y 8.

Tres reglas bastan para seguir casi todas las demostraciones de la app.

**1. Una constante sale de la suma.** Es sacar factor común.
$$\sum_{i=1}^{N}c\,y_i=c\sum_{i=1}^{N}y_i$$
**2. Una suma de sumas se puede partir.**
$$\sum_{i=1}^{N}(x_i+y_i)=\sum_{i=1}^{N}x_i+\sum_{i=1}^{N}y_i$$
**3. Sumar $N$ veces la misma constante da $N$ por ella.**
$$\sum_{i=1}^{N}c=N\,c$$
Lo que **no** se puede es pasar un cuadrado hacia adentro. El cuadrado de la suma, $20^2=400$, no es la suma de los cuadrados, $4+16+36+64=120$. La diferencia, 280, son los productos de cada casa con las demás, contados en los dos órdenes:
$$\Bigl(\sum_{i=1}^{N}y_i\Bigr)^2=\sum_{i=1}^{N}y_i^2+\sum_{i=1}^{N}\sum_{j\ne i}y_iy_j$$
La **doble suma** se lee de afuera hacia adentro: fija una casa $i$, recorre todas las otras $j$, y pasa a la siguiente $i$.

## Un ejemplo resuelto
Demostremos que las distancias a la media siempre suman cero, con la figura en "Sumar yᵢ − 5" para comprobarlo.
$$\begin{aligned}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})&=\sum_{i=1}^{N}y_i-\sum_{i=1}^{N}\bar y_{\mathcal U}\\[6pt]&=\sum_{i=1}^{N}y_i-N\,\bar y_{\mathcal U}\\[6pt]&=\sum_{i=1}^{N}y_i-\sum_{i=1}^{N}y_i=0\end{aligned}$$
La primera línea usa la regla 2 y la segunda la regla 3, porque $\bar y_{\mathcal U}$ es la misma para todos. En la tercera, $N\bar y_{\mathcal U}$ es la suma total, por la definición de promedio.

## Problemas
### Una constante adentro
Con $y$ = 2, 4, 6 y 8, calcula $\sum_{i=1}^{4}(3y_i+1)$.
:::respuesta 64
Correcto: 3 × 20 + 4 = 64.
:::
:::si 61
Sumaste el 1 una sola vez. Está adentro, así que se suma en las cuatro vueltas.
:::
:::si 60
Te falta el 1, que se suma cuatro veces.
:::
:::pista
Parte la suma en dos y usa la regla 1 y la regla 3.
:::
:::solución
$$\sum_{i=1}^{4}(3y_i+1)=3\sum_{i=1}^{4}y_i+4\cdot1=3\cdot20+4=64$$
:::
### Los productos cruzados
Tres hogares tienen 1, 2 y 5 personas. ¿Cuánto vale $\sum_{i=1}^{3}\sum_{j\ne i}y_iy_j$?
:::respuesta 34
Correcto. Cada pareja entra dos veces.
:::
:::si 17
Contaste cada pareja una vez. La doble suma pasa por (1, 2) y también por (2, 1).
:::
:::si 64
Ese es el cuadrado de la suma. Falta restarle los cuadrados.
:::
:::pista
Usa el cuadrado de la suma menos la suma de los cuadrados.
:::
:::solución
$$8^2-(1+4+25)=64-30=34$$
Por el otro camino: $2\,(1\cdot2+1\cdot5+2\cdot5)=2\cdot17=34$.
:::
### La otra forma de la varianza
Demuestra que $\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2=\sum_{i=1}^{N}y_i^2-N\bar y_{\mathcal U}^2$.
:::pista
Abre el cuadrado y aplica las reglas 1, 2 y 3. Recuerda que $\sum y_i=N\bar y_{\mathcal U}$.
:::
:::solución
$$\begin{aligned}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2&=\sum_{i=1}^{N}y_i^2-2\bar y_{\mathcal U}\sum_{i=1}^{N}y_i+N\bar y_{\mathcal U}^2\\[6pt]&=\sum_{i=1}^{N}y_i^2-2N\bar y_{\mathcal U}^2+N\bar y_{\mathcal U}^2\\[6pt]&=\sum_{i=1}^{N}y_i^2-N\bar y_{\mathcal U}^2\end{aligned}$$
Con las casas: $120-4\cdot25=20$, igual que $9+1+1+9$.
:::

## Cuándo no vale
- Las reglas 1 y 3 piden que $c$ no dependa del índice. En $\sum x_iy_i$ no puedes sacar $x_i$, porque cambia en cada vuelta.
- $\sum x_iy_i$ no es $\sum x_i\cdot\sum y_i$. Con 1, 2 y 3, 4 da 11 contra 21.

## En R
```r
y <- c(2, 4, 6, 8)
sum(y)            # 20
sum(y^2)          # 120
sum(y)^2          # 400
sum(y - mean(y))  # 0
```

## Dónde leerlo
Lohr usa esta notación sin presentarla desde @lohr(2.2). Con las tres reglas y la doble suma puedes seguir @lohr(2.9).
