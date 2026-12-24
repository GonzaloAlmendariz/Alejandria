---
en: expectation and variance of a continuous variable
simbolos: ["∫x f(x)dx"]
alias: [esperanza continua, varianza continua, media de una densidad, varianza de la uniforme, valor esperado con integral, promedio de una densidad]
preguntas: ["¿Cómo se calcula el promedio de una densidad?"]
respuesta: "La misma cuenta de siempre, valor por probabilidad, con una integral en lugar de la suma. Es el punto donde la densidad se equilibra."
formula: |
  $$\n{1}{E(X)}=\n{2}{\int}\n{3}{x}\,\n{4}{f(x)\,dx}$$
  1 arriba | el promedio
  2 abajo | suma de todas las partes
  3 arriba | el valor
  4 abajo | la probabilidad de caer en esa parte
  lee | suma cada valor multiplicado por la probabilidad de caer en su parte.
figura: esperanza-cont
confunde:
  - [esperanza, "**\"El promedio divide a la gente en dos mitades.\"** Es falso. Eso lo hace la mediana. El promedio es el punto de equilibrio, y unos pocos ingresos muy altos lo corren. En la otra ficha los valores se pueden contar. Aquí llenan un tramo."]
---
## La idea
Corta en tramos finos. Cada uno tiene probabilidad $f(x)\,dx$. Multiplica cada valor por su probabilidad y suma. Para la varianza, el "valor" es la distancia al centro, al cuadrado:
:::anota
$$V(X)=\int\n{1}{(x-\mu)^2}\,\n{2}{f(x)\,dx}=\n{3}{E(X^2)-\mu^2}$$
1 arriba | qué tan lejos cae del promedio, al cuadrado
2 abajo | cada cuánto cae ahí
3 arriba | la forma corta, igual que con sumas
:::

Todo lo que valía con sumas sigue valiendo: $E(aX+bY)=aE(X)+bE(Y)$ y $V(aX)=a^2V(X)$, porque las integrales también se separan.

**La uniforme entre $a$ y $b$** se usa todo el tiempo:
:::anota
$$E(X)=\n{1}{\frac{a+b}2}\qquad V(X)=\frac{\n{2}{(b-a)^2}}{\n{3}{12}}$$
1 abajo | justo el medio
2 arriba | el ancho del tramo, al cuadrado
3 abajo | sale de la integral de abajo
:::

## Demostración
**El plan.** Las dos integrales se simplifican antes de calcular. En la uniforme se mide desde el centro, y así el promedio es cero. En la fórmula corta se abre el cuadrado y se reconoce cada parte: una es el promedio y otra, el área total.

### Varianza de una uniforme
Mide desde el centro y llama $w=b-a$. La densidad es $1/w$ entre $-w/2$ y $w/2$. El promedio es 0, por simetría. Entonces
:::anota
$$V=\int_{\n{1}{-w/2}}^{w/2}\frac{\n{2}{x^2}}w\,dx=\frac1w\cdot\n{3}{\frac23\Bigl(\frac w2\Bigr)^3}=\frac{w^2}{12}$$
1 abajo | de un borde al otro, con el cero al medio
2 arriba | la distancia al centro, al cuadrado
3 abajo | $x^3/3$ en los dos bordes, que suman igual
:::
**Queda probado.**
:::usa pedacitos ficha
La antiderivada de $x^2$ es $x^3/3$.
:::
### Fórmula corta de la varianza
:::anota
$$V(X)=\int x^2f-2\mu\n{1}{\int xf}+\mu^2\n{2}{\int f}=E(X^2)\n{3}{-2\mu^2+\mu^2}$$
1 abajo | esto es el promedio, $\mu$
2 arriba | toda el área: vale 1
3 abajo | queda $-\mu^2$
:::
**Queda probado.**

## Un ejemplo resuelto
**Una densidad que crece:** $f(x)=2x$ entre 0 y 1.
:::anota
$$E(X)=\int_0^1\n{1}{x}\cdot\n{2}{2x}\,dx=\n{3}{\tfrac23}$$
1 arriba | el valor
2 abajo | la altura de la densidad ahí
3 arriba | pasado el medio: hay más gente a la derecha
:::

1. $E(X)=\int_0^12x^2\,dx=\tfrac23$.
1. $E(X^2)=\int_0^12x^3\,dx=\tfrac12$.
1. $V(X)=\tfrac12-\tfrac49=\tfrac1{18}=0.056$.

La mediana es 0.707 y el promedio, 0.667. La cola de la izquierda baja el promedio.

**Entrevistas entre 20 y 40 minutos:** promedio de 30 y varianza de $400/12=33.3$. La desviación es de 5.8 minutos.

**El redondeo.** Si anotas edades en años cumplidos, el error de redondeo es casi uniforme en un tramo de 1 año. Agrega una varianza de $1/12=0.083$, casi nada.

## Problemas
### Esperanza de otra densidad
$f(x)=3x^2$ entre 0 y 1. ¿Cuánto vale $E(X)$?
:::respuesta 0.75
Correcto.
:::
:::si 1
Ese es el total. Falta multiplicar por $x$.
:::
:::pista
$\int_0^13x^3\,dx$.
:::
:::solución
$3/4$.
:::
### Espera de un bus
El bus pasa cada 15 minutos y llegas en un momento cualquiera. ¿Cuál es la desviación estándar de tu espera?
:::respuesta 4.33 0.02
Correcto.
:::
:::si 18.75 sin-raiz
Esa es la varianza.
:::
:::si 7.5
Ese es el promedio.
:::
:::pista
La espera es uniforme entre 0 y lo que tarda en pasar el siguiente bus. ¿Cuál es la varianza de una uniforme?
:::
:::pista
$15/\sqrt{12}$.
:::
:::solución
:::anota
$$\frac{\n{1}{15}}{\n{2}{\sqrt{12}}}=4.33$$
1 arriba | la espera va de 0 a 15 minutos
2 abajo | la raíz del 12 de la uniforme
:::
:::
### Punto de equilibrio de una densidad
Una variable toma valores entre 0 y 1 y su densidad es $f(x)=2x$, que sube en línea recta. ¿Dónde está su esperanza?
:::opciones
- Entre 0.5 y 1 :: Correcto. Hay más probabilidad a la derecha y el equilibrio se corre hacia allá, hasta 0.67.
- En 0.5 :: Ese es el centro del intervalo. Sería la esperanza si la densidad fuera plana.
- En 1 :: Ahí la densidad es más alta. La esperanza toma en cuenta todos los valores.
:::
:::pista
¿Hay más probabilidad a la izquierda o a la derecha de 0.5?
:::
:::solución
$E(X)=\int_0^1 x\cdot2x\,dx=\tfrac23\approx0.67$.
:::

## Cuándo no vale
- **Hay densidades sin promedio.** Con Pareto y $\alpha\le1$, la integral crece sin parar. Con $\alpha\le2$ no hay varianza, y el error estándar de una muestra no es confiable.
- **El promedio puede caer donde no hay nadie,** si la densidad tiene dos cerros.

## En R
```r
f <- function(x) 2 * x
integrate(function(x) x * f(x), 0, 1)             # 0.667
integrate(function(x) (x - 2/3)^2 * f(x), 0, 1)   # 0.0556
```

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 6, y @lohr(A.2).
