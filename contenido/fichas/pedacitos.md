---
en: definite integral, Riemann sum
simbolos: ["∫", "∫f(x)dx", "dx"]
alias: [integral, integral definida, integrar, área bajo la curva, sumas de Riemann, teorema fundamental del cálculo, antiderivada, primitiva, cálculo integral, suma continua]
preguntas: ["¿Qué es una integral?", "¿Qué significa el símbolo de la integral?"]
respuesta: "Una integral se calcula cortando en tramos, multiplicando cada altura por su ancho y sumando. Mientras más finos los tramos, más se acerca la suma a un solo número."
formula: |
  $$\n{1}{\int_a^b}\n{2}{f(x)}\,\n{3}{dx}$$
  1 abajo | una S estirada: suma, desde $a$ hasta $b$
  2 arriba | la altura de cada tramo
  3 abajo | su ancho, finísimo
  lee | suma, desde $a$ hasta $b$, la altura de cada tramo por su ancho.
figura: pedacitos
calculadora: pedacitos
apuesta:
  p: "Un equipo empieza lento, llega a 12 entrevistas por hora a media jornada y termina lento. ¿Cómo sabes cuántas hizo en 4 horas?"
  o: ["Sumando ritmo por tiempo, en tramos cortos", "Multiplicando 12 por 4", "Con el ritmo del final"]
  x: "Cada tramo tiene su ritmo. Con 12 por 4 dirías 48 y fueron 32."
confunde:
  - [altura, "**\"Con tramos muy finos, la suma ya es exacta.\"** Es falso en general. Se acerca al valor exacto, y la cota del error baja a la mitad al duplicar los tramos. La otra ficha pasa de cuánto hay a qué tan rápido cambia. Esta, de la velocidad a cuánto se juntó."]
---
## Notación
- $f(x)$ | **El ritmo o la altura** en cada punto. | entrevistas por hora
- $a,\ b$ | **Dónde empieza y dónde termina.** | 0 y 4 horas
- $n$ | **En cuántos tramos** cortas. | 8
- $\Delta x$ | **El ancho de un tramo,** $(b-a)/n$. | media hora
- $\int$ | **Una S alargada, de suma.** |
- $dx$ | **El ancho,** cuando los tramos se hacen muy finos. |
- $F$ | **Una función cuya derivada es $f$.** Se llama antiderivada. | $6x^2-x^3$
- $S_n$ | **La suma con $n$ tramos.** Al crecer $n$ se acerca a la integral. |
- $x_{i-1},\;x_i$ | **Dónde empieza y dónde termina el tramo $i$.** |
- $u,\;v$ | **Dos números fijos** que multiplican a dos funciones. |
- $g(x)$ | **Otra función,** para la suma de dos. |

### Símbolos de fichas anteriores
- $M$ | **Un número que la pendiente de $f$ no pasa.** |

## Definición y supuestos
Corta la jornada en $n$ tramos iguales. Toma el ritmo al comienzo de cada uno, multiplica por lo que dura y suma:
:::anota
$$S_n=\n{1}{\sum_{i=1}^n}\n{2}{f(x_{i-1})}\,\n{3}{\Delta x}$$
1 abajo | suma, del primer tramo al último
2 arriba | entrevistas por hora al empezar el tramo
3 abajo | cuánto dura: media hora
lee | cada tramo aporta su ritmo por su duración, y los sumas todos.
:::
La **integral** es el número al que se acerca $S_n$ cuando $n$ crece:
:::anota
$$\int_a^bf(x)\,dx=\n{1}{\lim_{n\to\infty}}\n{2}{S_n}$$
1 abajo | corta en más y más tramos, sin parar
2 arriba | la suma con $n$ tramos
:::
Se lee "integral de $a$ a $b$ de efe de equis". Sus unidades son las de $f$ por las de $x$: entrevistas por hora, por horas, son entrevistas.

Aquí se supone que $f$ tiene derivada y que esa derivada no pasa de un número $M$. Alcanza con mucho menos, pero la prueba es más larga.

## Teorema
### a. Teorema fundamental
Si $F'(x)=f(x)$, entonces
:::anota
$$\n{1}{\int_a^bf(x)\,dx}=\n{2}{F(b)}-\n{3}{F(a)}$$
1 arriba | todo lo que se juntó
2 abajo | lo que marcaba el contador al final
3 arriba | lo que marcaba al empezar
:::
Es el **teorema fundamental del cálculo**.
### b. Error de una suma con $n$ tramos
:::anota
$$\n{1}{\Bigl|S_n-\int_a^bf\Bigr|}\le\frac{\n{2}{M}(b-a)^2}{\n{3}{2n}}$$
1 abajo | cuánto falla la suma
2 arriba | lo más rápido que cambia el ritmo
3 abajo | el doble de tramos, la mitad de falla
:::
### c. Linealidad
$$\int(uf+vg)\,dx=u\int f\,dx+v\int g\,dx$$

## Demostración
**El plan.** La suma $S_n$ tiene cada vez más sumandos, y no se puede hacer hasta el final. Se compara, tramo por tramo, con los cambios de $F$, que al sumarse se cancelan casi todos. Lo que falla en cada tramo es tan chico que el total de fallas también se va a cero.

### 1. Error en un tramo
Cerca de $x_{i-1}$, $F$ se parece a su recta, y la pendiente de esa recta es $f(x_{i-1})$. En un paso de ancho $\Delta x$, lo que falla no pasa de $\tfrac12M\Delta x^2$:
:::anota
$$\n{1}{F(x_i)-F(x_{i-1})}=\n{2}{f(x_{i-1})\,\Delta x}+\n{3}{\text{resto}_i}$$
1 arriba | lo que se juntó en el tramo
2 abajo | el rectángulo: altura por ancho
3 arriba | la puntita que el rectángulo no cubre
:::
:::usa taylor b
La segunda derivada de $F$ es la derivada de $f$, que no pasa de $M$.
:::
:::cuenta Entre la hora 1 y la 1.5
Se hacen $F(1.5)-F(1)=5.125$ entrevistas. Con el ritmo del comienzo salen $9\cdot0.5=4.5$. El resto es 0.625.
:::
### 2. Suma de los tramos
A la izquierda, todo lo del medio se cancela y queda $F(b)-F(a)$. A la derecha queda $S_n$ más los restos:
:::anota
$$\n{1}{F(b)-F(a)}=\n{2}{S_n}+\n{3}{\sum\text{resto}_i}$$
1 arriba | solo quedan el final y el comienzo
2 abajo | los rectángulos
3 arriba | todas las puntitas juntas
:::
:::usa altura b
Sumar los cambios de cada tramo da el cambio total.
:::
:::cuenta Cuatro tramos de una hora
Los ritmos son 0, 9, 12 y 9: $S_4=30$. Los restos suman 2, y $30+2=32$.
:::
### 3. Límite de los restos
Son $n$ restos, y cada uno mide como máximo $\tfrac12M\bigl(\tfrac{b-a}n\bigr)^2$. Juntos, como máximo $\tfrac{M(b-a)^2}{2n}$. Al crecer $n$, eso va a cero. Entonces $S_n$ se acerca a $F(b)-F(a)$, y esa distancia es la cota. **Quedan probados (a) y (b).**
:::cuenta La jornada
$f(x)=12x-3x^2$ y $F(x)=6x^2-x^3$. Entonces:
:::anota
$$F(4)-F(0)=\n{1}{96}-\n{2}{64}-\n{3}{0}=32$$
1 arriba | $6\cdot4^2$
2 abajo | $4^3$
3 arriba | al empezar no había ninguna
:::
:::
### 4. Suma de dos funciones
En cada $S_n$, una suma de $uf+vg$ se separa en dos sumas con $u$ y $v$ afuera. Lo mismo pasa con el número al que se acercan. **Queda probado (c).**
:::cuenta Por separado
$\int_0^412x\,dx=96$ y $\int_0^43x^2\,dx=64$. La resta es 32.
:::

## Un ejemplo resuelto
Un equipo entrevista 4 horas. Su ritmo es $f(x)=12x-3x^2$ entrevistas por hora: empieza en 0, llega a 12 en la hora 2 y vuelve a 0.

**Con 4 tramos de una hora,** mirando el ritmo al empezar cada uno: $0+9+12+9=30$.

**Con 8 tramos de media hora:**
:::anota
$$(\n{1}{0+5.25+9+11.25}+\n{2}{12+11.25+9+5.25})\cdot\n{3}{0.5}=31.5$$
1 arriba | el ritmo sube
2 abajo | y después baja
3 arriba | cada tramo dura media hora
:::

**Con la antiderivada:** 32.

Las antiderivadas que hacen falta en este curso:

| Función | Antiderivada |
|---|---|
| $x^k$, con $k\ne-1$ | $x^{k+1}/(k+1)$ |
| $1/x$ | $\ln x$ |
| $e^{kx}$ | $e^{kx}/k$ |

Para comprobar una, derívala.

## Problemas
### Integral de un cuadrado
¿Cuánto vale $\int_0^3x^2\,dx$?
:::respuesta 9
Correcto.
:::
:::si 27
Falta dividir entre 3.
:::
:::pista
¿Qué función tiene como derivada $x^2$?
:::
:::pista
$3^3/3$.
:::
:::solución
:::anota
$$\int_0^3x^2\,dx=\n{1}{\frac{3^3}3}-\n{2}{\frac{0^3}3}=9$$
1 arriba | la antiderivada $x^3/3$ al final
2 abajo | al comienzo
:::
:::
### Aproximación con tres tramos
Aproxima $\int_0^3x^2\,dx$ con 3 tramos, usando la altura al empezar cada uno.
:::respuesta 5
Correcto. Se queda corta porque la función sube.
:::
:::si 14
Usaste la altura al final de cada tramo.
:::
:::pista
Los tramos empiezan en 0, 1 y 2. ¿Qué altura tiene la curva en cada uno?
:::
:::pista
$0+1+4$.
:::
:::solución
Los tramos miden 1 y empiezan en 0, 1 y 2. Sus alturas son 0, 1 y 4, que suman 5. El valor real, 9, queda entre 5 y 14.
:::
### Primeras dos horas
En el ejemplo, ¿cuántas entrevistas se hicieron en las primeras dos horas?
:::respuesta 16
Correcto. La mitad: el ritmo es simétrico.
:::
:::si 24
Eso sería a 12 por hora desde el comienzo.
:::
:::pista
Halla la función que acumula las encuestas y evalúala en dos horas.
:::
:::pista
$F(2)=6\cdot4-8$.
:::
:::solución
El ritmo es $12x-3x^2$ y lo acumulado, $6x^2-x^3$. En dos horas: $6\cdot4-8=16$.
:::
### Unidades de una integral
Una curva muestra soles gastados por día, a lo largo de un mes. ¿Qué es el área debajo?
:::opciones
- El gasto total del mes, en soles :: Correcto. Soles por día, por días, son soles.
- El gasto promedio por día :: Para eso falta dividir entre los días.
- El gasto del último día :: Esa es una altura.
:::
:::pista
Multiplica las unidades de los dos ejes.
:::
:::solución
El gasto total.
:::
### Tramos negativos
El cambio mensual de una aprobación es positivo cinco meses y negativo tres. ¿Qué mide la integral de esa curva en los ocho meses?
:::pista
Los tramos negativos, ¿suman o restan?
:::
:::solución
El cambio total entre el inicio y el final. Las partes de abajo del cero restan. Si subió 20 puntos y bajó 14, la integral es 6, aunque el área pintada sea de 34.
:::

## Cuándo no vale
- **Para calcular con el teorema hace falta una fórmula de la antiderivada.** La de la curva normal existe, pero no se puede escribir con funciones comunes. Por eso hay tablas, y R suma tramos muy finos.
- **Si $f$ crece sin límite** en algún punto, la suma puede no acercarse a ningún número.
- **Una integral es un área solo si $f\ge0$.**

## En R
```r
f <- function(x) 12 * x - 3 * x^2
x <- seq(0, 3.5, by = 0.5)
sum(f(x) * 0.5)               # 31.5
integrate(f, 0, 4)            # 32
integrate(dnorm, -1.96, 1.96) # 0.95
```

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/unit-3-the-definite-integral-and-its-applications" target="_blank" rel="noreferrer">MIT, curso 18.01SC, unidad 3</a>, en inglés. Empieza por las sumas de Riemann.

## Explícalo sin mirar
1. Qué se corta, qué se multiplica y qué se suma.
1. Por qué basta con mirar $F$ en los extremos.
1. Qué unidades tiene una integral.
