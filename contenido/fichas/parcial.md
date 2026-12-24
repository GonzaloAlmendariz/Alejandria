---
en: partial derivative, holding other variables constant
simbolos: ["∂f/∂x"]
alias: [derivada parcial, partial derivative, manteniendo constante lo demás, ceteris paribus, derivada cruzada, derivada total, efecto parcial, lo demás constante]
preguntas: ["¿Qué significa manteniendo constante lo demás?", "¿Qué es una derivada parcial?"]
respuesta: "La pendiente cuando mueves una sola variable y dejas quietas las otras. Es lo que dice un coeficiente de regresión con controles."
formula: |
  $$\frac{\n{1}{\partial f}}{\n{2}{\partial x}}$$
  1 arriba | cuánto cambia la altura
  2 abajo | cuando mueves solo $x$; la d curva avisa que hay otras quietas
  lee | cuánto cambia $f$ cuando se mueve solo $x$ y lo demás queda quieto.
figura: parcial
calculadora: parcial
apuesta:
  p: "Ingreso = 500 + 80 × estudios + 20 × edad. ¿Qué dice el 80?"
  o: ["Un año más de estudios, a la misma edad", "Un año más de estudios, en general", "Lo que gana alguien sin estudios"]
  x: "Se movió una variable y la otra quedó quieta. En la práctica, quien estudia un año más también es un año mayor."
confunde:
  - [interaccion, "**\"El coeficiente dice cuánto cambia $y$ siempre que $x$ sube uno.\"** Es falso si las otras variables se mueven con $x$. Dice cuánto cambia $y$ con las demás quietas. Si hay una interacción, además depende del valor de la otra variable."]
---
## Notación
- $f(x,z)$ | **La altura** depende de dos variables: es una superficie. | ingreso según estudios y edad
- $\dfrac{\partial f}{\partial x}$ | **Derivada parcial:** la pendiente al mover $x$ con $z$ quieta. Se lee "de efe, de equis". | 80
- $\dfrac{df}{dx}$ | **Derivada total:** la pendiente si $z$ se mueve junto con $x$. |
- $\dfrac{\partial^2f}{\partial z\,\partial x}$ | **Derivada cruzada:** cuánto cambia la pendiente en $x$ al mover $z$. |
- $x,\;z$ | **Las dos variables que se pueden mover.** | estudios y edad
- $\Delta x,\;\Delta z,\;\Delta f$ | **Cuánto se mueve cada variable** y cuánto cambia la altura. |
- $\beta_1$ | **El efecto de $x$ cuando $z$ es cero.** |
- $\beta_3$ | **Cuánto cambia ese efecto cuando $z$ sube en 1.** |

### Símbolos de fichas anteriores
- $h$ | **Un paso muy pequeño** en $x$. |

:::anota
$$\frac{\n{1}{\partial}f}{\partial x}\qquad\frac{\n{2}{d}f}{dx}$$
1 arriba | d curva: lo demás, quieto
2 arriba | d recta: lo demás se mueve también
:::

## Definición y supuestos
:::anota
$$\frac{\partial f}{\partial x}=\lim_{h\to0}\frac{f(\n{1}{x+h},\,\n{2}{z})-f(x,\,\n{2}{z})}h$$
1 arriba | un año más de estudios
2 arriba | la misma edad las dos veces
lee | compara a dos personas de la misma edad que solo se diferencian en los estudios.
:::
Se calcula como una derivada común, y $z$ se trata como un número fijo.

En una superficie es un corte: la cortas con un plano recto en la dirección de $x$, y miras la pendiente de la curva que queda.

Se supone que las derivadas parciales existen y son continuas, es decir, sin saltos.

## Teorema
### a. Cambio de las dos variables
Si $f$ cambia en $\Delta f$,
:::anota
$$\n{1}{\Delta f}\approx\n{2}{\frac{\partial f}{\partial x}\Delta x}+\n{3}{\frac{\partial f}{\partial z}\Delta z}$$
1 abajo | el cambio total
2 arriba | lo que aporta mover $x$
3 abajo | lo que aporta mover $z$
:::
### b. Derivada total
Si $z$ cambia con $x$,
:::anota
$$\frac{df}{dx}=\n{1}{\frac{\partial f}{\partial x}}+\n{2}{\frac{\partial f}{\partial z}}\cdot\n{3}{\frac{dz}{dx}}$$
1 arriba | lo que hace $x$ por su cuenta
2 abajo | lo que hace $z$
3 arriba | cuánto cambia $z$ con $x$
:::
### c. Modelo con interacción
Si $f=\beta_0+\beta_1x+\beta_2z+\beta_3xz$, entonces la derivada cruzada es $\beta_3$, y
:::anota
$$\frac{\partial f}{\partial x}=\n{1}{\beta_1}+\n{2}{\beta_3}\,\n{3}{z}$$
1 arriba | el efecto de $x$ cuando $z$ es cero
2 abajo | cuánto crece ese efecto por cada $z$
3 arriba | la edad de la persona, por ejemplo
:::

## Demostración
**El plan.** Las dos variables se mueven a la vez y no se sabe cuánto aportó cada una. Se mueven por turnos, primero una y después la otra, y cada paso se aproxima con la derivada de una sola variable. (b) divide ese resultado entre el avance. (c) deja quieta a $z$ y deriva.

### 1. Una variable por paso
Suma y resta $f(x,z+\Delta z)$:
:::anota
$$\begin{aligned}\Delta f=\ &\n{1}{f(x+\Delta x,z+\Delta z)-f(x,z+\Delta z)}\\[16pt]&+\n{2}{f(x,z+\Delta z)-f(x,z)}\end{aligned}$$
1 derecha | se mueve solo $x$
2 derecha | se mueve solo $z$
:::
:::cuenta Un año más de estudios y dos menos de edad
Con $500+80x+20z$. Mover primero la edad cambia $20\cdot(-2)=-40$. Después los estudios, 80. En total, 40.
:::
### 2. Aproximación de cada paso
Cada parte tiene una sola variable en movimiento, así que se aproxima con su derivada por el paso. La primera se mide en $z+\Delta z$ y no en $z$, pero como las derivadas son continuas, la diferencia se pierde al achicar los pasos. **Queda probado (a).**
:::usa derivada b
Cerca de un punto, una curva es casi una recta.
:::
:::cuenta Con interacción
Con $500+80x+20z+1.5xz$, de $(10,30)$ a $(11,31)$. Las derivadas son 125 y 35, y suman 160. El cambio exacto es 161.5: falta el producto de los dos pasos.
:::
### 3. División entre el avance
Si $z$ depende de $x$, divide (a) entre $\Delta x$ y achica: $\Delta z/\Delta x\to dz/dx$. **Queda probado (b).**
:::cuenta Cuando la edad baja con los estudios
$z$ baja 2 por cada año de estudios. La derivada total es $80+20\cdot(-2)=40$.
:::
:::nota Relación con la variable omitida
La regresión corta da la derivada total, y la larga, la parcial. La diferencia es lo que explica $z$ por cuánto se mueve $z$ con $x$.
:::
:::usa omitida a
Ahí se demuestra la misma fórmula con regresiones.
:::
### 4. Derivada cruzada
Con $z$ fija, $\beta_0+\beta_2z$ es constante y lo demás es $(\beta_1+\beta_3z)\,x$. Su pendiente es $\beta_1+\beta_3z$. Al derivar esto respecto de $z$ queda $\beta_3$. **Queda probado (c).**
:::cuenta A los 20 y a los 40 años
$80+1.5\cdot20=110$ y $80+1.5\cdot40=140$. La diferencia, 30, repartida en 20 años es 1.5.
:::

## Un ejemplo resuelto
:::anota
$$\text{ingreso}=\n{1}{500}+\n{2}{80}\,\text{estudios}+\n{3}{20}\,\text{edad}$$
1 arriba | el punto de partida, en soles
2 abajo | por cada año de estudios, a la misma edad
3 arriba | por cada año de edad, con los mismos estudios
:::

**Entre las personas de tu base,** quienes tienen un año más de estudios son en promedio 2 años **menores**, porque las generaciones jóvenes estudiaron más. Entonces la comparación simple da
:::anota
$$\n{1}{80}+\n{2}{20}\cdot\n{3}{(-2)}=\n{4}{40}$$
1 arriba | por estudiar un año más
2 abajo | lo que vale cada año de edad
3 arriba | son dos años menores
4 abajo | lo que ves al comparar sin controlar la edad
:::
Los dos números son correctos. Responden preguntas distintas.

**Con interacción.** Si $\text{ingreso}=500+80\,\text{estudios}+20\,\text{edad}+1.5\,\text{estudios}\times\text{edad}$, un año de estudios suma $80+1.5\cdot20=110$ a los 20 años, y $80+1.5\cdot40=140$ a los 40.

## Problemas
### Cálculo de una derivada parcial
$f(x,z)=x^2z+3z$. ¿Cuánto vale $\partial f/\partial x$ en $x=2$, $z=5$?
:::respuesta 20
Correcto. El $3z$ no tiene $x$, así que no cuenta.
:::
:::si 23
El $3z$ es constante cuando se mueve $x$.
:::
:::si 7
Esa es la derivada respecto de $z$: $x^2+3$.
:::
:::pista
$2xz$.
:::
:::solución
:::anota
$$\frac{\partial f}{\partial x}=\n{1}{2xz}+\n{2}{0}=2\cdot2\cdot5=20$$
1 arriba | $z$ se queda multiplicando, como un número
2 abajo | $3z$ no tiene $x$: no se mueve
:::
:::
### Cálculo de una derivada total
$\partial f/\partial x=3$, $\partial f/\partial z=-2$, y $z$ sube 4 por cada unidad de $x$. ¿Cuánto cambia $f$ por unidad de $x$?
:::respuesta -5
Correcto. El signo se da vuelta: es la paradoja de Simpson con derivadas.
:::
:::si 3
Eso es con $z$ quieta.
:::
:::si 11
El segundo efecto es negativo.
:::
:::pista
Hay un cambio directo por $x$ y otro que llega a través de $z$.
:::
:::pista
$3+(-2)\cdot4$.
:::
:::solución
El cambio directo es 3. Por $z$ llega $(-2)\cdot4=-8$. En total, $3-8=-5$.
:::
### Efecto igual a cero
El efecto de un programa es $6-0.5\times\text{(hijos)}$. ¿Con cuántos hijos el efecto es cero?
:::respuesta 12
Correcto. Dentro de los datos, casi nadie llega a eso: el efecto es positivo para todos.
:::
:::si 3
Despeja: $6=0.5\times$ hijos.
:::
:::pista
Iguala el efecto a cero y despeja los hijos.
:::
:::pista
$6/0.5$.
:::
:::solución
Se iguala a cero: $6-0.5\cdot\text{hijos}=0$. Sale $6/0.5=12$.
:::
### Financiar un año de estudios
Quieres saber si conviene financiar un año más de estudios a jóvenes de 18 años. ¿Qué número te sirve?
:::opciones
- El parcial, a la misma edad :: Correcto. La política mueve los estudios y no la edad. Aun así, falta que sea causal.
- El total, sin controlar :: Ese mezcla el efecto de pertenecer a generaciones distintas.
- El promedio de los dos :: No responde ninguna pregunta.
:::
:::pista
¿Qué cambia la política y qué deja igual?
:::
:::solución
El parcial.
:::
### Edad y edad al cuadrado
Un modelo tiene edad y edad al cuadrado. ¿Tiene sentido leer el coeficiente de edad "manteniendo constante la edad al cuadrado"?
:::pista
¿Puedes mover una sin la otra?
:::
:::solución
No. Las dos se mueven juntas. El efecto de un año más es la derivada total: $\beta_1+2\beta_2\,\text{edad}$. Por eso se informa a edades concretas, o con un gráfico.
:::

## Cuándo no vale
- **"Manteniendo constante" describe un cálculo.** En los datos nadie mantuvo fija la edad de las personas.
- **Puede describir algo imposible,** como más hijos con el mismo tamaño de hogar.
- **Con pasos grandes,** la aproximación (a) se equivoca si hay curvas o interacciones.

## En R
```r
f <- expression(x^2 * z + 3 * z)
eval(D(f, "x"), list(x = 2, z = 5))      # 20

m <- lm(ingreso ~ estudios * edad, base)
library(marginaleffects)
slopes(m, variables = "estudios", newdata = datagrid(edad = c(20, 40)))
```

## Dónde leerlo
- <a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, el capítulo 10.
- @lohr(11.4), sobre cómo leer coeficientes en encuestas.

## Explícalo sin mirar
1. Qué se deja quieto y qué se mueve.
1. Por qué la regresión corta y la larga dan números distintos.
1. Qué le hace una interacción a la derivada parcial.
