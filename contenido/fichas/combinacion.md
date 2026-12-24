---
en: linear combination, span
simbolos: [au+bv]
alias: [combinación lineal, espacio generado, span, subespacio, espacio de columnas, column space, coeficientes, predicciones posibles, plano]
preguntas: ["¿Qué es una combinación lineal?", "¿Qué predicciones puedo armar con mis variables?"]
respuesta: "Es estirar varias flechas y sumarlas. Todo lo que alcanzas así con las columnas de tu base son las predicciones posibles de una regresión."
formula: |
  $$\n{1}{a}\,\n{2}{\mathbf u}+\n{3}{b}\,\n{4}{\mathbf v}$$
  1 arriba | cuánto de la primera
  2 abajo | la primera flecha
  3 arriba | cuánto de la segunda
  4 abajo | la segunda flecha
  lee | tantas veces la primera flecha más tantas veces la segunda.
figura: combinacion
calculadora: combinacion
apuesta:
  p: "Tienes dos flechas que apuntan en direcciones distintas sobre una hoja. ¿A qué puntos llegas estirándolas y sumándolas?"
  o: ["A todos", "Solo a los que quedan entre las dos", "Solo a los que tienen coordenadas enteras"]
  x: "Puedes estirarlas, encogerlas y darles vuelta. Dos direcciones distintas bastan para toda la hoja."
confunde:
  - [rango, "**\"Con dos flechas siempre se llega a toda la hoja.\"** Es falso si están en la misma recta: solo se llega a los puntos de esa recta. En la otra ficha se pregunta si alguna flecha sobra. Aquí, adónde llegas con las que tienes."]
---
## Notación
:::anota
$$D=\n{1}{u_1v_2}-\n{2}{v_1u_2}$$
1 arriba | el primero de una por el segundo de la otra
2 abajo | al revés; si dan igual, apuntan a lo mismo
:::

- $\mathbf u,\ \mathbf v$ | **Las flechas** con las que cuentas. | $(2,1)$ y $(-1,1)$
- $a,\ b$ | **Cuánto usas de cada una.** Pueden ser negativos o fracciones. | $1$ y $1.5$
- $\mathbf p$ | **El punto** al que quieres llegar. | $(0.5,\,2.5)$
- $D$ | $u_1v_2-v_1u_2$. Dice si las flechas apuntan en direcciones distintas. | $3$
- $\mathbf 1,\ \mathbf x$ | En una regresión: **la columna de unos** y la de una variable. | 
- $k$ | **Cuántas veces una flecha es la otra,** si van en la misma recta. |

## Definición y supuestos
Una **combinación lineal** de $\mathbf u$ y $\mathbf v$ es cualquier flecha de la forma
$$a\,\mathbf u+b\,\mathbf v$$
Todas ellas juntas son el **espacio que generan**. Con más flechas es igual: $a\mathbf u+b\mathbf v+c\mathbf w+\cdots$

**En una regresión,** la recta $a+bx$ da una predicción por persona. Todas las predicciones juntas son una sola flecha:
:::anota
$$\n{1}{\hat{\mathbf y}}=\n{2}{a}\,\mathbf 1+\n{3}{b}\,\mathbf x$$
1 arriba | todas las predicciones, en una flecha
2 abajo | donde empieza la recta
3 arriba | cuánto sube por unidad de $x$
:::
Ajustar una recta es elegir una combinación de dos columnas.

## Teorema
### a. Suma de combinaciones
Si sumas dos combinaciones, o multiplicas una por un número, sale otra combinación de las mismas flechas. Además, el cero siempre está.
### b. Dos direcciones distintas
Si $D=u_1v_2-v_1u_2\ne0$, cada punto $\mathbf p$ se alcanza **con un solo par de coeficientes**:
:::anota
$$a=\frac{\n{1}{p_1v_2-v_1p_2}}{\n{2}{D}}$$
1 arriba | el cálculo de $D$, con $\mathbf p$ en lugar de $\mathbf u$
2 abajo | si fuera cero, no se podría dividir
:::
$$b=\frac{u_1p_2-p_1u_2}{D}$$
### c. Una sola dirección
Si $\mathbf v=k\,\mathbf u$, todas las combinaciones caen en la recta de $\mathbf u$.

## Demostración
**El plan.** Llegar a un punto es acertar en todas sus coordenadas a la vez, y cada una da una ecuación. En la hoja son dos, con dos incógnitas. Se elimina una, se despeja la otra y aparece el número $D$. Si no es cero, hay un solo par de coeficientes. (c) es el caso en que una flecha es la otra estirada.

### 1. Suma y multiplicación
:::anota
$$(a\mathbf u+b\mathbf v)+(c\mathbf u+d\mathbf v)=\n{1}{(a+c)}\mathbf u+\n{2}{(b+d)}\mathbf v$$
1 arriba | otra cantidad de $\mathbf u$
2 abajo | otra cantidad de $\mathbf v$
:::
$$k(a\mathbf u+b\mathbf v)=(ka)\mathbf u+(kb)\mathbf v$$
Las dos tienen la misma forma. Con $a=b=0$ sale el cero. **Queda probado (a).**
:::usa dos-maneras ficha
Las sumas de flechas van persona por persona, así que se reordenan como números.
:::
:::cuenta Con las flechas de la figura
$(\mathbf u+\mathbf v)+(2\mathbf u-\mathbf v)=3\mathbf u$. En números, $(1,2)+(5,1)=(6,3)$.
:::
### 2. Condición de cada coordenada
Llegar a $\mathbf p$ pide dos igualdades, una por coordenada:
:::anota
$$\begin{aligned}&\n{1}{au_1+bv_1=p_1}\\&\n{2}{au_2+bv_2=p_2}\end{aligned}$$
1 arriba | lo que avanza hacia la derecha
2 abajo | lo que avanza hacia arriba
:::
:::cuenta Llegar a (0.5, 2.5)
Con $a=1$ y $b=1.5$: $2-1.5=0.5$ y $1+1.5=2.5$. Se cumplen las dos.
:::
### 3. Eliminación de una incógnita
Multiplica la primera por $v_2$, la segunda por $v_1$, y resta:
:::anota
$$\begin{aligned}au_1v_2+\n{1}{bv_1v_2}&=p_1v_2\\au_2v_1+\n{2}{bv_2v_1}&=p_2v_1\end{aligned}$$
1 arriba | son iguales
2 abajo | al restar, desaparecen
:::
Queda:
:::anota
$$a\,(\n{1}{u_1v_2-v_1u_2})=p_1v_2-v_1p_2$$
1 abajo | esto es $D$
:::
Para dejar solo $b$: la segunda por $u_1$ menos la primera por $u_2$ da $bD=u_1p_2-p_1u_2$.
:::cuenta Llegar a (0.5, 2.5)
$3a=0.5\cdot1-(-1)\cdot2.5=3$, así que $a=1$.
:::
### 4. Despeje de los coeficientes
Como $D\ne0$, se puede dividir, y cada incógnita queda con un solo valor. Al reemplazarlos se cumplen las dos igualdades. **Queda probado (b).**
:::cuenta En la figura
$D=2\cdot1-(-1)\cdot1=3$. Para $(0.5,2.5)$: $a=(0.5+2.5)/3=1$ y $b=(5-0.5)/3=1.5$.
:::
### 5. Flechas en la misma recta
:::anota
$$a\mathbf u+bk\,\mathbf u=\n{1}{(a+bk)}\,\mathbf u$$
1 arriba | un solo número: sigues en la recta de $\mathbf u$
:::
**Queda probado (c).**
:::cuenta Si v es el doble de u
Con $a=1$ y $b=1.5$ sale $(1+3)\,\mathbf u=4\,\mathbf u$. Es $(8,4)$, en la misma recta que $(2,1)$.
:::
:::nota Infinitas soluciones
En ese caso hay infinitos pares $(a,b)$ que llegan al mismo punto. Es lo que pasa en R cuando aparece un NA.
:::

## Un ejemplo resuelto
Tres hogares tienen 1, 2 y 3 personas. ¿Qué predicciones de gasto puede dar una recta?

:::anota
$$a\,(1,1,1)+b\,(1,2,3)=(\n{1}{a+b},\ \n{2}{a+2b},\ \n{3}{a+3b})$$
1 arriba | hogar de 1 persona
2 abajo | hogar de 2
3 arriba | hogar de 3
:::

- Con $a=2$ y $b=3$: $(5,8,11)$.
- Con $a=8$ y $b=0$: $(8,8,8)$.

**Prueba con (6, 6, 12).** Los tres números deben subir lo mismo en cada paso: el del medio es el promedio de los extremos. En símbolos, $p_1-2p_2+p_3=0$. Aquí no se puede:
:::anota
$$\n{1}{6}-2\cdot\n{2}{6}+\n{1}{12}=\n{3}{6}$$
1 arriba | el primero y el último
2 abajo | el del medio, dos veces
3 arriba | tendría que dar 0
:::


Las predicciones posibles forman un **plano** dentro de un espacio de tres dimensiones. Si el gasto real cae fuera, hay que buscar el punto del plano más cercano. De eso trata la [[proyeccion|proyección]].

## Problemas
### Segunda coordenada de una combinación
$3\,(2,1)-2\,(1,4)$. ¿Cuál es la segunda coordenada?
:::respuesta -5
Correcto. La flecha completa es $(4,-5)$.
:::
:::si 11
Sumaste. El segundo coeficiente es negativo.
:::
:::si 4
Esa es la primera coordenada.
:::
:::pista
$3\cdot1-2\cdot4$.
:::
:::solución
:::anota
$$3\,(2,\n{1}{1})-2\,(1,\n{2}{4})=(4,\n{3}{-5})$$
1 arriba | 3 por 1
2 abajo | 2 por 4, que se resta
3 arriba | la segunda coordenada
:::
:::
### Coeficientes de una combinación
$\mathbf u=(1,1)$ y $\mathbf v=(1,-1)$. ¿Cuánto de $\mathbf u$ hace falta para llegar a $(10,4)$?
:::respuesta 7
Correcto. Y 3 de $\mathbf v$.
:::
:::si 3
Eso es lo que hace falta de $\mathbf v$.
:::
:::pista
Suma las dos ecuaciones: $2a=14$.
:::
:::solución
:::anota
$$\begin{aligned}&a+\n{1}{b}=10\\&a-\n{2}{b}=4\end{aligned}$$
1 arriba | aquí la $b$ suma
2 abajo | aquí resta: al sumar las dos, se cancela
:::

Queda $2a=14$. Entonces $a=7$ y $b=3$.
:::
### Predicciones de una recta
Los hogares tienen 1, 2 y 3 personas. Alguien dice que su recta predijo 5, 8 y 12. ¿Es posible?
:::opciones
- No, deben subir lo mismo en cada paso :: Correcto. De 5 a 8 sube 3, y de 8 a 12 sube 4.
- Sí, con la pendiente adecuada :: Ninguna pendiente sube 3 y luego 4.
- Depende de los datos reales :: Los datos deciden qué recta se elige. En cualquiera de ellas la subida es constante.
:::
:::pista
Prueba $p_1-2p_2+p_3$.
:::
:::solución
$5-16+12=1$, y debería ser 0.
:::
### Direcciones distintas en tres columnas
Tu base tiene la columna de unos, una de mujer y otra de hombre, con 0 y 1. ¿Cuántas direcciones distintas hay?
:::respuesta 2
Correcto. Mujer más hombre da la columna de unos.
:::
:::si 3
Suma las dos últimas columnas y mira qué sale.
:::
:::pista
¿Se puede armar una con las otras?
:::
:::solución
$\mathbf 1=\text{mujer}+\text{hombre}$. La tercera no agrega ninguna dirección nueva.
:::
### Promedio como combinación lineal
El promedio de una muestra se arma multiplicando cada dato por un número y sumando. ¿Qué números son? ¿Y en el estimador con pesos de una encuesta?
:::pista
Escribe $\bar y=\tfrac1n y_1+\tfrac1n y_2+\cdots$
:::
:::solución
En el promedio simple, todos los números son $1/n$. Con pesos, son $w_i/\sum w_i$. Los dos son combinaciones lineales de los datos, y por eso su varianza se calcula con las mismas reglas.
:::

## Cuándo no vale
- **El producto de dos variables no es una combinación lineal.** Educación por edad no se arma con educación y edad: hay que agregarla como otra columna.
- **Un cuadrado tampoco.** $x^2$ es una columna nueva. La regresión con $x$ y $x^2$ sigue siendo lineal, porque combina columnas.
- **Un buen ajuste no implica causalidad.** Que una combinación se acerque mucho no dice que una variable cause la otra.

## En R
```r
u <- c(2, 1); v <- c(-1, 1)
1 * u + 1.5 * v                       # 0.5 y 2.5
solve(cbind(u, v), c(0.5, 2.5))       # los coeficientes: 1 y 1.5

X <- cbind(1, c(1, 2, 3))             # unos y personas
X %*% c(2, 3)                         # predicciones: 5, 8, 11
```

## Dónde leerlo
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
- Strang, <a href="https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index" target="_blank" rel="noreferrer">curso 18.06SC del MIT</a>, en inglés: la primera sesión trata de esto.

## Explícalo sin mirar
1. Qué dos cosas se pueden hacer con las flechas.
1. Cuándo dos flechas alcanzan toda la hoja.
1. Por qué las predicciones de una recta forman un plano.
