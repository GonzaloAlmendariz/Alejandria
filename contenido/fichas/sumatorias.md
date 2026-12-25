---
en: summation notation
simbolos: ["Σ"]
alias: [sumatoria, sigma mayúscula, notación de suma, índice, doble suma]
preguntas: ["¿Cómo se lee una sumatoria?", "¿Qué puedo sacar fuera de una suma?"]
respuesta: "El signo Σ indica una suma: recorre los elementos de una lista y suma lo que está a su derecha."
formula: |
  $$\n{1}{\sum}_{\n{2}{i=1}}^{\n{3}{N}}{\n{4}{y_i}}=y_1+y_2+\cdots+y_N$$
  1 arriba | suma
  2 abajo | empieza en la casa 1
  3 arriba | termina en la última
  4 abajo | lo que sumas en cada vuelta
  lee | suma lo que gasta cada casa, desde la primera hasta la última.
figura: sumatoria
confunde:
  - [esperanza, "**\"La suma de los cuadrados es el cuadrado de la suma.\"** Es falso. Con 1 y 2, los cuadrados suman 5 y el cuadrado de la suma es 9. La esperanza también es una suma, y en ella cada valor se multiplica por su probabilidad."]
---
## La idea
El signo $\sum$ es una S griega, de suma. Con las cuatro casas, que gastan 2, 4, 6 y 8:
:::anota
$$\sum_{\n{2}{i=1}}^{\n{1}{4}}{\n{3}{y_i}}=\n{4}{2+4+6+8}=20$$
1 arriba | hasta la casa 4
2 abajo | $i$ es el número de casa; empieza en 1
3 arriba | lo que gasta esa casa
4 abajo | una vuelta por casa
lee | suma lo que gasta cada casa, desde la 1 hasta la 4.
:::
A veces debajo dice $i\in\mathcal S$. Se lee "para cada unidad que está en la muestra": si salieron A y D, sumas solo 2 y 8.

Tres reglas bastan para seguir casi todas las demostraciones de la app.

**1. Una constante sale de la suma.** Es sacar factor común.
:::anota
$$\sum_{i=1}^{N}{\n{1}{c\,}}y_i=\n{2}{c\sum_{i=1}^{N}y_i}$$
1 arriba | el mismo número en todas las vueltas
2 abajo | multiplicas una sola vez, al final
:::
**2. Una suma de sumas se puede partir.**
:::anota
$$\sum_{i=1}^{N}{\n{1}{(x_i+y_i)}}=\n{2}{\sum_{i=1}^{N}x_i}+\n{3}{\sum_{i=1}^{N}y_i}$$
1 arriba | agua y luz de cada casa
2 abajo | toda el agua
3 abajo | toda la luz
:::
**3. Sumar $N$ veces la misma constante da $N$ por ella.**
:::anota
$$\sum_{i=1}^{N}{\n{1}{c}}=\n{2}{N\,c}$$
1 arriba | no lleva $i$: no cambia de casa en casa
2 abajo | $c$ sumado tantas veces como casas hay
:::
Lo que **no** se puede es pasar un cuadrado hacia adentro. El cuadrado de la suma, $20^2=400$, no es la suma de los cuadrados, $4+16+36+64=120$. Faltan los productos de cada casa con las demás:
:::anota
$$\n{1}{\Bigl(\sum_{i=1}^{N}y_i\Bigr)^2}=\n{2}{\sum_{i=1}^{N}y_i^2}+\n{3}{\sum_{i=1}^{N}\sum_{j\ne i}y_iy_j}$$
1 arriba | primero sumas: 20 por 20 es 400
2 abajo | cada casa por sí misma: 120
3 arriba | cada casa por las otras tres: 280
:::
La **doble suma** se lee de afuera hacia adentro: fija una casa $i$, recorre todas las otras $j$, y pasa a la siguiente $i$.

## Un ejemplo resuelto
Demostremos que las distancias a la media siempre suman cero, con la figura en "Sumar yᵢ − 5" para comprobarlo.
:::anota
$$\begin{aligned}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})&=\sum_{i=1}^{N}y_i-\n{1}{\sum_{i=1}^{N}\bar y_{\mathcal U}}\\[16pt]&=\sum_{i=1}^{N}y_i-\n{2}{N\,\bar y_{\mathcal U}}\\[16pt]&=\sum_{i=1}^{N}y_i-\sum_{i=1}^{N}y_i\n{3}{=0}\end{aligned}$$
1 derecha | el promedio, sumado una vez por casa
2 derecha | es siempre el mismo: lo multiplicas por $N$
3 derecha | $N$ veces el promedio es el total, y se cancelan
:::
La primera línea usa la regla 2 y la segunda, la regla 3.

## Problemas
### Suma con una constante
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
:::anota
$$\sum_{i=1}^{4}(3y_i+1)=\n{1}{3\sum_{i=1}^{4}y_i}+\n{2}{4\cdot1}=3\cdot20+4=64$$
1 arriba | el 3 sale; adentro queda 20
2 abajo | el 1 se suma en las cuatro vueltas
:::
:::
### Productos cruzados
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
:::anota
$$\n{1}{8^2}-\n{2}{(1+4+25)}=64-30=34$$
1 arriba | los tres hogares suman 8
2 abajo | cada uno por sí mismo, que no se pide
:::
Por el otro camino: $2\,(1\cdot2+1\cdot5+2\cdot5)=2\cdot17=34$.
:::
### Forma alternativa de la suma de cuadrados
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
- **Una suma dentro de otra** se practica en [[suma-doble]]. Si la notación completa es nueva, conviene empezar por [[leer-formula]] y [[letras-simbolos]].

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
