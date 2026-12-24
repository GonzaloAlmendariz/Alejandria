---
en: optimization, first-order condition
simbolos: ["f'(x) = 0"]
alias: [mínimo, máximo, óptimo, optimización, optimizar, condición de primer orden, segunda derivada, punto crítico, función convexa, convexidad, mejor resumen]
preguntas: ["¿Cómo se encuentra un mínimo?", "¿Por qué el promedio es el mejor resumen?"]
respuesta: "En el fondo de una curva suave la pendiente es cero: a un lado baja y al otro sube. Se iguala la derivada a cero."
formula: |
  $$\n{1}{f'}(\n{2}{x^*})=\n{3}{0}$$
  1 arriba | la pendiente de la curva
  2 abajo | el punto que buscas; la estrella lo distingue
  3 arriba | plano: ni sube ni baja
  lee | en el punto más bajo, la pendiente es cero.
figura: minimo
calculadora: minimo
ejercicios: [c07-minimo-18]
apuesta:
  p: "Cuatro casas gastan 2, 4, 6 y 8. Las resumes con un número y cuentas el cuadrado de cada error. ¿Cuál eliges?"
  o: ["5", "4", "6"]
  x: "El promedio. Con 5, los cuadrados suman 20. Con 4 o con 6, 24."
confunde:
  - [optimo-manzana, "**\"El promedio es el número que menos se equivoca.\"** Es falso si no se dice cómo se mide el error. Con 1, 2 y 9, las distancias al promedio suman 10, y a la mediana, 8. El promedio gana cuando los errores van al cuadrado. La otra ficha es un caso con costos de campo."]
---
## Notación
- $f(x)$ | **Lo que quieres achicar.** | la suma de errores al cuadrado
- $x^*$ | **Donde está lo menor.** | 5
- $f'(x)$ | **La pendiente.** | $0$ en $x^*$
- $f''(x)$ | **La segunda derivada:** cómo cambia la pendiente. | 8
- $c$ | En el ejemplo: **el número con que resumes** los datos. |

### Símbolos de fichas anteriores
- $x_i,\;n$ | **Los datos y cuántos son.** |
- $\bar x$ | **El promedio.** | 5

Dos rayitas quieren decir que derivaste dos veces:
:::anota
$$\n{1}{f''(x)}=\n{2}{8}$$
1 arriba | cuánto cambia la pendiente por cada paso
2 abajo | positiva: la curva se abre como un tazón
:::

## Definición y supuestos
$x^*$ es un **mínimo** de $f$ si $f(x^*)\le f(x)$ para todo $x$ permitido. Con $\ge$, es un máximo.

Está **adentro** si te puedes mover un poco a los dos lados. Está en el **borde** si es el último valor permitido.

Se usa un hecho sin demostrarlo aquí: si la derivada es positiva en todo un tramo, la función sube en ese tramo, y si es negativa, baja.

## Teorema
### a. Condición necesaria
Si $x^*$ es un mínimo de adentro y ahí hay derivada, $f'(x^*)=0$.
### b. Condición suficiente
Si $f''\ge0$ en todas partes y $f'(x^*)=0$, entonces $x^*$ es el mínimo de toda la función.
### c. Promedio como mínimo
:::anota
$$\n{1}{\sum}(\n{2}{x_i}-\n{3}{c})^2$$
1 arriba | suma lo de todas las casas
2 abajo | lo que gasta la casa número $i$
3 arriba | el número con que las resumes
lee | el promedio es el número que hace más chica la suma de errores al cuadrado.
:::
Es mínima en $c=\bar x$, el promedio.

## Demostración
**El plan.** Para (a) se supone lo contrario: si la pendiente no fuera cero, un paso corto llegaría más abajo. Para (b) se sigue la pendiente de izquierda a derecha y se ve que la curva primero baja y después sube. (c) aplica las dos a la suma de errores al cuadrado.

### 1. Pendiente distinta de cero
Supón $f'(x^*)>0$. Cerca de $x^*$ la curva se parece a una recta que sube, así que un paso pequeño a la izquierda la baja. Si $f'(x^*)<0$, se baja hacia la derecha. En los dos casos había algo menor. **Queda probado (a).**
:::usa derivada b
Lo que sobra respecto de la recta es mucho menor que el paso.
:::
:::cuenta Un paso a la izquierda
En $c=6$ la pendiente es 8 y la suma, 24. Un paso de 0.1 a la izquierda la baja a 23.24.
:::
### 2. Pendiente que nunca baja
Con $f''\ge0$, la pendiente $f'$ nunca baja. Vale 0 en $x^*$, así que es negativa o cero antes, y positiva o cero después. La función baja hasta $x^*$ y luego sube. **Queda probado (b).**
:::cuenta Las cuatro casas
La pendiente vale $-8$ en $c=4$, 0 en 5 y 8 en 6. La suma baja hasta 5 y después sube.
:::
:::nota Funciones convexas
Una función así se llama convexa. Tiene un solo fondo, aunque puede ser plano.
:::
### 3. Derivada de la suma de cuadrados
Con la cadena, la derivada de $(x_i-c)^2$ respecto de $c$ es $-2(x_i-c)$. En total:
:::anota
$$\begin{aligned}-2\n{1}{\sum(x_i-c)}&=0\\[16pt]\sum x_i&=\n{2}{nc}\\[16pt]c&=\n{3}{\frac{\sum x_i}n}\end{aligned}$$
1 derecha | los de arriba y los de abajo se compensan
2 derecha | $c$ se restó una vez por casa: $n$ veces
3 derecha | eso es el promedio, $\bar x$
:::
La segunda derivada es $2n$, siempre positiva. Por (b), es el mínimo. **Queda probado (c).**
:::usa reglas
La cadena: el dos baja, y la derivada de adentro es $-1$.
:::
:::cuenta En las cuatro casas
:::anota
$$-2\,(\n{1}{20}-\n{2}{4\cdot3})=\n{3}{-16}$$
1 arriba | lo que gastan las cuatro juntas
2 abajo | cuatro casas, si respondes $c=3$
3 arriba | negativa: conviene subir
:::
En $c=6$ da 8: conviene bajar.
:::

## Un ejemplo resuelto
Casas que gastan 2, 4, 6 y 8.

| $c$ | 3 | 5 | 6 | 8 |
|---|---|---|---|---|
| Suma de cuadrados | 36 | 20 | 24 | 56 |
| Pendiente | −16 | 0 | 8 | 24 |

Se puede comprobar sin derivar. Para cualquier $c$, la suma vale:
:::anota
$$\n{1}{20}+\n{2}{4}\n{3}{(c-5)^2}$$
1 arriba | el mínimo posible
2 abajo | una vez por casa
3 arriba | lo que te alejas del promedio, al cuadrado: nunca resta
:::

**Relación con $n-1$.** Tu promedio es el número que hace más chica esa suma en tu muestra. Medida desde el promedio real, siempre sale igual o más grande. Por eso se divide entre $n-1$.

**El margen de la ficha técnica** usa $p=0.5$ porque ahí $p(1-p)$ es máximo: su derivada es $1-2p$. Con 600 casos el margen es de 4.0 puntos. Si la proporción fuera de 30 %, sería de 3.7, y si fuera de 10 %, de 2.4.

## Problemas
### Pendiente en un punto
Casas que gastan 3, 7, 8 y 10. ¿Cuánto vale la pendiente en $c=5$?
:::respuesta -16
Correcto. Es negativa: conviene ir a la derecha, hasta 7.
:::
:::si 16
Cuida el signo: es $-2\sum(x_i-c)$.
:::
:::si -8
Falta el 2.
:::
:::pista
Los desvíos desde 5 son $-2,2,3,5$.
:::
:::solución
:::anota
$$-2\,(\n{1}{-2}+\n{2}{2+3+5})=-2\cdot8=-16$$
1 arriba | la casa de 3 queda debajo de 5
2 abajo | las de 7, 8 y 10 quedan encima
:::
:::
### Mínimo de una parábola
$f(x)=x^2-6x+20$. ¿Dónde está el mínimo?
:::respuesta 3
Correcto. Ahí vale 11.
:::
:::si 11
Ese es el valor mínimo. Se pregunta dónde está.
:::
:::pista
$2x-6=0$.
:::
:::solución
$x=3$.
:::
### Suma desde el promedio real
Tu muestra fue 2 y 4. El promedio real es 5. ¿Cuánto más suman los cuadrados medidos desde 5 que desde tu promedio?
:::respuesta 8
Correcto. Es $n$ por el cuadrado del error del promedio: $2\cdot2^2$.
:::
:::si 10
Esa es la suma desde 5. Réstale la de tu promedio.
:::
:::pista
Desde 3: $1+1$. Desde 5: $9+1$.
:::
:::solución
$10-2=8$.
:::
### Suma de errores absolutos
Con las casas 2, 4, 6 y 8, ahora cuentas el error sin elevarlo al cuadrado. ¿Qué número conviene?
:::opciones
- Cualquiera entre 4 y 6 :: Correcto. En ese tramo, lo que baja en unas sube en otras. Ahí está la mediana.
- Solo el 5 :: Funciona, pero 4.3 da la misma suma: 8.
- El 6 :: También funciona, y no es el único.
:::
:::pista
Suma los errores con 4, con 5 y con 6.
:::
:::solución
Siempre 8. La curva es plana entre 4 y 6, con esquinas: por eso la derivada no la encuentra sola.
:::
### Mínimo en el borde
Solo puedes elegir entre 6 y 10 para resumir las casas 2, 4, 6 y 8 con error al cuadrado. ¿Cuál es el mejor, y cuánto vale ahí la pendiente?
:::pista
Entre 6 y 10, ¿la función sube o baja?
:::
:::solución
El mejor es 6, y la pendiente vale 8. No es cero, porque el mínimo quedó en el borde: la suma bajaría más a la izquierda, fuera de lo permitido.
:::

## Cuándo no vale
- **Pendiente cero no asegura un mínimo.** También la hay en una cima y en un descanso, como $x^3$ en cero.
- **En las esquinas y en los bordes** el mínimo puede no tener pendiente cero.
- **Con varios valles,** la derivada encuentra uno y no avisa que hay otro más hondo.

## En R
```r
x <- c(2, 4, 6, 8)
f <- function(c) sum((x - c)^2)
optimize(f, c(0, 14))$minimum     # 5
mean(x)                           # 5

g <- function(c) sum(abs(x - c))
sapply(c(4, 5, 6), g)             # 8, 8, 8
```

## Dónde leerlo
- <a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, la parte de optimización.
- MIT, curso 18.01SC, unidad 2.

## Explícalo sin mirar
1. Por qué en el fondo la pendiente es cero.
1. Qué agrega la segunda derivada.
1. Qué número resume mejor si cuentas el error al cuadrado, y cuál si lo cuentas sin elevar.
