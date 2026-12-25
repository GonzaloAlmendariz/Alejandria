---
en: random forest, bagging, ensemble
simbolos: ["\\rho", "B"]
alias: [bosque aleatorio, random forest, bagging, ensamble, promedio de modelos, muchos árboles, ranger, fuera de bolsa, out of bag]
preguntas: ["¿Por qué mil árboles predicen mejor que uno?", "¿Cuántos árboles hacen falta?"]
respuesta: "Promedia muchos árboles hechos con muestras repetidas. Cada uno se equivoca distinto, y al promediar se cancela una parte de los errores."
formula: |
  $$\n{1}{\rho\,\sigma^2}+\n{2}{\frac{1-\rho}{B}\,\sigma^2}$$
  1 abajo | lo que comparten los árboles, no baja nunca
  2 arriba | lo propio de cada uno, baja con más árboles
  lee | ro por sigma al cuadrado, más uno menos ro entre be por sigma al cuadrado.
figura: bosque
calculadora: bosque
apuesta:
  p: "Los errores de los árboles tienen correlación 0.3. ¿Hasta dónde baja la varianza con infinitos árboles?"
  o: ["Al 30 %", "A cero", "A la mitad"]
  x: "Se cancela lo que cada árbol tiene de propio. Lo que comparten se queda."
confunde:
  - [arboles, "Un árbol se lee de arriba abajo. Un bosque predice mejor y ya no se puede leer."]
  - [boot-no, "También repite la muestra, pero para medir un error. Aquí se repite para fabricar árboles distintos."]
  - [impulso, "Ahí los árboles se hacen en fila y cada uno corrige al anterior. Aquí se hacen por separado y se promedian."]
---
## Notación
Cuatro casas y dos árboles que predicen su gasto semanal, en decenas de soles.

| Casa | Gasto, $y$ | Árbol 1 | Árbol 2 | Promedio |
|--:|--:|--:|--:|--:|
| 1 | 10 | 8 | 14 | 11 |
| 2 | 20 | 24 | 18 | 21 |
| 3 | 30 | 30 | 30 | 30 |
| 4 | 40 | 34 | 44 | 39 |

- $B$ | **Cuántos árboles** hay. | $2$
- $T_1,\;T_2$ | **Lo que predice cada árbol** para una casa. | $8$ y $14$
- $\bar T$ | **La predicción del bosque:** el promedio. | $11$
- $\sigma^2$ | **La varianza de un árbol:** cuánto cambiaría su predicción con otra muestra. |
- $\rho$ | **La correlación entre dos árboles:** cuánto se equivocan en lo mismo. |
- $y$ | **El valor verdadero** de la casa. | $10$

### Símbolos de fichas anteriores
- $V$ | **La varianza.** |
- $\sum$ | **Una suma** sobre todos los árboles. |

## Definición y supuestos
Un bosque se arma así:
1. Se saca una muestra de los mismos datos, con repetición, del mismo tamaño.
1. Se hace crecer un árbol sin podarlo. **En cada división solo se le deja elegir entre unas pocas variables al azar.**
1. Se repite cientos de veces y se promedian las predicciones.

El paso 2 parece una torpeza. Sirve para que los árboles no se parezcan entre sí.

Se supone que:
1. Todos los árboles tienen la misma varianza $\sigma^2$.
1. Cada par tiene la misma correlación $\rho$, que no es negativa.

## Teorema
### a. Varianza del promedio
:::anota
$$V(\bar T)=\n{1}{\rho\,\sigma^2}+\n{2}{\frac{1-\rho}{B}\,\sigma^2}$$
1 abajo | la parte común
2 arriba | la parte propia
:::
### b. El límite
Con infinitos árboles queda $\rho\,\sigma^2$.
### c. Por qué conviene que sean distintos
Para cada casa, el error del bosque es el error promedio de los árboles menos su desacuerdo:
:::anota
$$(\bar T-y)^2=\n{1}{\frac1B\sum(T_b-y)^2}-\n{2}{\frac1B\sum(T_b-\bar T)^2}$$
1 abajo | error al cuadrado de un árbol, en promedio
2 abajo | cuánto se separan los árboles entre sí
:::

## Demostración
**El plan.** (a) es la varianza de un promedio de cosas que van juntas. (b) la lleva al límite. (c) es la misma cuenta que parte una varianza en dos.

### 1. Sumar varianzas y covarianzas
La suma de $B$ árboles tiene $B$ varianzas y $B(B-1)$ covarianzas, cada una de $\rho\sigma^2$. Al dividir entre $B$, todo queda entre $B^2$:
$$V(\bar T)=\frac{B\sigma^2+B(B-1)\rho\sigma^2}{B^2}=\frac{\sigma^2}{B}+\rho\sigma^2-\frac{\rho\sigma^2}{B}$$
Se juntan los dos términos con $B$ abajo. **Queda probado (a).**
:::usa var-combinacion
La varianza de una suma es la suma de las varianzas más todas las covarianzas.
:::
:::casas
Con $\sigma^2=36$, $\rho=0.25$ y 2 árboles: $9+27/2=22.5$. Con 100 árboles: $9+0.27=9.27$.
:::
### 2. Muchos árboles
Si $B$ crece sin parar, $(1-\rho)/B$ se acerca a 0. **Queda probado (b).**
:::casas
Se llega a 9 y no se baja de ahí. Pasar de 100 a 10\,000 árboles solo quitaría 0.27.
:::
### 3. Partir el error
$T_b-y=(T_b-\bar T)+(\bar T-y)$. Se eleva al cuadrado y se promedia sobre los árboles. El producto cruzado es $2(\bar T-y)$ por el promedio de $T_b-\bar T$, que es cero. Queda
$$\frac1B\sum(T_b-y)^2=\frac1B\sum(T_b-\bar T)^2+(\bar T-y)^2$$
Se despeja. **Queda probado (c).**
:::casas
En la casa 1, los errores son $-2$ y $4$: al cuadrado, 4 y 16, en promedio 10. Los árboles se separan 3 de su promedio: 9. El bosque tiene $10-9=1$, que es $(11-10)^2$.
:::

## Un ejemplo resuelto
Se predice cuántas horas viaja cada estudiante. Un árbol solo tiene varianza 40. Son datos inventados.

| Bosque | Correlación | 10 árboles | 500 árboles |
|:--|--:|--:|--:|
| Eligen entre todas las variables | 0.6 | 25.6 | 24.0 |
| Eligen entre unas pocas al azar | 0.2 | 11.2 | **8.1** |

:::anota
$$\n{1}{0.2\cdot40}+\n{2}{\frac{0.8}{500}\cdot40}=8.06$$
1 abajo | la parte común
2 abajo | la parte propia, ya casi nada
:::

**Bajar la correlación sirvió más que agregar árboles.** Con 0.6, ni un millón de árboles baja de 24.

**Un regalo: no hace falta apartar datos.** Al sacar una muestra con repetición, cerca del 37 % de los casos queda fuera de cada árbol. Cada caso se predice con los árboles que no lo vieron, y se mide así el error.

## Problemas
### Varianza con 20 árboles
Cada árbol tiene varianza 50 y la correlación es 0.4. ¿Cuánto es la varianza del promedio de 20 árboles?
:::respuesta 21.5 0.1
Correcto.
:::
:::si 2.5
Dividiste 50 entre 20. Eso valdría si los árboles no tuvieran nada en común.
:::
:::si 20
Ese es el límite con infinitos árboles. Falta la parte propia: $0.6\cdot50/20$.
:::
:::pista
$0.4\cdot50+0.6\cdot50/20$.
:::
:::solución
$20+1.5=21.5$.
:::
### El mínimo posible
Con esos mismos árboles, varianza 50 y correlación 0.4, ¿qué porcentaje de la varianza de un árbol se puede quitar como máximo?
:::respuesta 60 %
Correcto.
:::
:::si 40
Eso es lo que queda, no lo que se quita.
:::
:::si 100
Para llegar a cero, los árboles no tendrían que tener nada en común.
:::
:::pista
¿Qué parte es propia de cada árbol?
:::
:::solución
Queda $\rho=0.4$ de la varianza. Se quita $1-0.4=60\,\%$.
:::
### Error del bosque
Para un caso, los árboles tienen un error al cuadrado promedio de 30, y se separan de su promedio 18, también al cuadrado. ¿Cuánto es el error al cuadrado del bosque?
:::respuesta 12 0.05
Correcto.
:::
:::si 48
Sumaste. El desacuerdo se resta.
:::
:::si 18
Ese es el desacuerdo. Falta restarlo de 30.
:::
:::pista
Parte (c).
:::
:::solución
$30-18=12$. Si todos los árboles predijeran lo mismo, el desacuerdo sería 0 y el bosque no mejoraría nada.
:::
### Más árboles
Un analista sube de 500 a 5000 árboles "para que no se sobreajuste". ¿Qué cambia?
:::opciones
- Casi nada, y tarda diez veces más :: Correcto. La parte propia ya era muy chica. Más árboles no sobreajustan ni mejoran.
- Se sobreajusta más :: En un bosque, agregar árboles no sobreajusta: es un promedio más estable. Eso pasa con los árboles en fila.
- Mejora en la misma proporción :: La mejora se acaba en $\rho\sigma^2$.
:::
:::pista
¿Qué término tiene $B$?
:::
:::solución
Con $\rho=0.3$, pasar de 500 a 5000 árboles baja la varianza de 30.14 % a 30.01 % de la de un árbol.
:::
### Promedio y peor árbol
Demuestra que el error al cuadrado del bosque nunca es mayor que el error promedio de sus árboles.
:::pista
¿Qué signo tiene el desacuerdo?
:::
:::solución
Por (c), es el error promedio menos una suma de cuadrados dividida entre $B$. Una suma de cuadrados no es negativa, así que el resultado es menor o igual. Eso no impide que un árbol suelto, por suerte, le gane al bosque.
:::

## Cuándo no vale
- **No sale de lo que vio.** Promedia valores de la muestra: si el gasto mayor fue 900, nunca predirá 1000. Con una tendencia que sigue creciendo se queda corto.
- **No es para leer un coeficiente.** Para saber qué usó, están [[importancia-desordenar]] y [[efecto-en-modelo]].
- **Con pocos datos o una relación casi recta,** una regresión le gana: [[comparar-simple]].
- **En encuestas con conglomerados,** se repiten conglomerados enteros. Si no, el error de los casos que quedan fuera sale demasiado bueno.

## En R
```r
v <- function(rho, B, s2 = 40) rho * s2 + (1 - rho) / B * s2
rbind(todas = v(0.6, c(10, 500)), pocas = v(0.2, c(10, 500)))   # 25.6 24.0 y 11.2 8.1
(1 - 1 / 1000)^1000                                  # 0.37 queda fuera de cada árbol
y <- 10; arb <- c(8, 14)
c(mean((arb - y)^2) - mean((arb - mean(arb))^2), (mean(arb) - y)^2)   # 1 y 1
# ranger::ranger(y ~ ., data = base, num.trees = 500)
```

## Para el informe
"Se usó un bosque de 500 árboles. El error se midió con los casos que cada árbol no vio, y es 12 % menor que el de una regresión con las mismas variables."

## Dónde leerlo
La <a href="https://www.stat.cmu.edu/~cshalizi/dm/20/lectures/06/lecture-06.html" target="_blank" rel="noreferrer">clase sobre bosques de Cosma Shalizi</a>, de Carnegie Mellon, explica las dos fórmulas de esta ficha y compara bosques con árboles en fila. En inglés.

## Explícalo sin mirar
1. Cómo se arma un bosque.
1. Qué parte del error se cancela y cuál no.
1. Por qué se limita la elección de variables.
1. Por qué no hace falta apartar datos.
:::modelo Por qué se limita la elección de variables.
Si todos los árboles pueden usar la mejor variable, todos empiezan igual y se equivocan en lo mismo. Al promediarlos no se cancela casi nada. Al esconder variables al azar, cada árbol sale un poco peor y muy distinto de los demás. El promedio gana más por lo distinto que lo que pierde por lo peor.
- El límite de la varianza es $\rho\sigma^2$.
- Esconder variables baja $\rho$.
- Cada árbol suelto empeora un poco, y el conjunto mejora.
falta | Decir que agregar más árboles puede reemplazar a que sean distintos.
:::
