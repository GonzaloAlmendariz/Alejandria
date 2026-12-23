---
en: linear combination, span
simbolos: [au+bv]
alias: [combinación lineal, espacio generado, span, subespacio, espacio de columnas, column space, coeficientes, predicciones posibles, plano]
preguntas: ["¿Qué es una combinación lineal?", "¿Qué predicciones puedo armar con mis variables?"]
respuesta: "Estirar varias flechas y sumarlas. Todo lo que alcanzas así con las columnas de tu base son las predicciones posibles de una regresión."
formula: 'a\,\mathbf u+b\,\mathbf v'
figura: combinacion
calculadora: combinacion
apuesta:
  p: "Tienes dos flechas que apuntan en direcciones distintas sobre una hoja. ¿A qué puntos llegas estirándolas y sumándolas?"
  o: ["A todos", "Solo a los que quedan entre las dos", "Solo a los que tienen coordenadas enteras"]
  x: "Puedes estirarlas, encogerlas y darles vuelta. Dos direcciones distintas bastan para toda la hoja."
confunde:
  - [rango, "Allá se pregunta si alguna flecha sobra. Aquí, adónde llegas con las que tienes."]
---
## Notación
- $\mathbf u,\ \mathbf v$ | **Las flechas** con las que cuentas. | $(2,1)$ y $(-1,1)$
- $a,\ b$ | **Cuánto usas de cada una.** Pueden ser negativos o fracciones. | $1$ y $1.5$
- $\mathbf p$ | **El punto** al que quieres llegar. | $(0.5,\,2.5)$
- $D$ | $u_1v_2-v_1u_2$. Dice si las flechas apuntan en direcciones distintas. | $3$
- $\mathbf 1,\ \mathbf x$ | En una regresión: **la columna de unos** y la de una variable. | 

## Definición y supuestos
Una **combinación lineal** de $\mathbf u$ y $\mathbf v$ es cualquier flecha de la forma
$$a\,\mathbf u+b\,\mathbf v$$
Todas ellas juntas son el **espacio que generan**. Con más flechas es igual: $a\mathbf u+b\mathbf v+c\mathbf w+\cdots$

**En una regresión,** la recta $a+bx$ da una predicción por persona. Todas las predicciones juntas son una sola flecha:
$$\hat{\mathbf y}=a\,\mathbf 1+b\,\mathbf x$$
Ajustar una recta es elegir una combinación de dos columnas.

## Teorema
### a. No se sale de lo que generan
Si sumas dos combinaciones, o multiplicas una por un número, sale otra combinación de las mismas flechas. Además, el cero siempre está.
### b. Dos direcciones llenan la hoja
Si $D=u_1v_2-v_1u_2\ne0$, cada punto $\mathbf p$ se alcanza **con una sola receta**:
$$a=\frac{p_1v_2-v_1p_2}{D},\qquad b=\frac{u_1p_2-p_1u_2}{D}$$
### c. Una sola dirección no alcanza
Si $\mathbf v=k\,\mathbf u$, todas las combinaciones caen en la recta de $\mathbf u$.

## Demostración
### 1. Sumar y multiplicar
$$(a\mathbf u+b\mathbf v)+(c\mathbf u+d\mathbf v)=(a+c)\mathbf u+(b+d)\mathbf v$$
$$k(a\mathbf u+b\mathbf v)=(ka)\mathbf u+(kb)\mathbf v$$
Las dos tienen la misma forma. Con $a=b=0$ sale el cero. **Queda probado (a).**
:::usa dos-maneras
Las sumas de flechas van persona por persona, así que se reordenan como números.
:::
### 2. Escribir las dos condiciones
Llegar a $\mathbf p$ pide dos igualdades, una por coordenada:
$$au_1+bv_1=p_1,\qquad au_2+bv_2=p_2$$
### 3. Eliminar una incógnita
Multiplica la primera por $v_2$, la segunda por $v_1$, y resta. Los términos con $b$ se cancelan:
$$a\,(u_1v_2-v_1u_2)=p_1v_2-v_1p_2$$
Para dejar solo $b$: la segunda por $u_1$ menos la primera por $u_2$ da $bD=u_1p_2-p_1u_2$.
### 4. Despejar
Como $D\ne0$, se puede dividir, y cada incógnita queda con un solo valor. Al reemplazarlos se cumplen las dos igualdades. **Queda probado (b).**
:::cuenta En la figura
$D=2\cdot1-(-1)\cdot1=3$. Para $(0.5,2.5)$: $a=(0.5+2.5)/3=1$ y $b=(5-0.5)/3=1.5$.
:::
### 5. Cuando apuntan a lo mismo
$$a\mathbf u+bk\,\mathbf u=(a+bk)\,\mathbf u$$
Es siempre un múltiplo de $\mathbf u$. **Queda probado (c).**
:::nota Y las recetas se multiplican
En ese caso hay infinitos pares $(a,b)$ que llegan al mismo punto. Es lo que pasa en R cuando aparece un NA.
:::

## Un ejemplo resuelto
Tres hogares tienen 1, 2 y 3 personas. ¿Qué predicciones de gasto puede dar una recta?

$$a\,(1,1,1)+b\,(1,2,3)=(a+b,\ a+2b,\ a+3b)$$

- Con $a=2$ y $b=3$: $(5,8,11)$.
- Con $a=8$ y $b=0$: $(8,8,8)$.

**¿Puede dar (6, 6, 12)?** Los tres números deben subir de manera pareja: el del medio es el promedio de los extremos. En símbolos, $p_1-2p_2+p_3=0$. Aquí $6-12+12=6$. No se puede.

Las predicciones posibles forman un **plano** dentro de un espacio de tres dimensiones. Si el gasto real cae fuera, hay que buscar el punto del plano más cercano. De eso trata la [[proyeccion|proyección]].

## Problemas
### Calcular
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
$3-8=-5$.
:::
### Encontrar la receta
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
$a+b=10$ y $a-b=4$. Entonces $a=7$ y $b=3$.
:::
### ¿Salió de una recta?
Los hogares tienen 1, 2 y 3 personas. Alguien dice que su recta predijo 5, 8 y 12. ¿Es posible?
:::opciones
- No, las predicciones deben subir lo mismo en cada paso :: Correcto. De 5 a 8 sube 3, y de 8 a 12 sube 4.
- Sí, con la pendiente adecuada :: Ninguna pendiente sube 3 y luego 4.
- Depende de los datos reales :: Los datos deciden qué recta se elige. Cualquiera de ellas sube parejo.
:::
:::pista
Prueba $p_1-2p_2+p_3$.
:::
:::solución
$5-16+12=1$, y debería ser 0.
:::
### Tres columnas
Tu base tiene la columna de unos, una de mujer y otra de hombre, con 0 y 1. ¿Cuántas direcciones distintas hay de verdad?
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
$\mathbf 1=\text{mujer}+\text{hombre}$. La tercera no lleva a ningún lugar nuevo.
:::
### El promedio también lo es
El promedio de una muestra se arma multiplicando cada dato por un número y sumando. ¿Qué números son? ¿Y en el estimador con pesos de una encuesta?
:::pista
Escribe $\bar y=\tfrac1n y_1+\tfrac1n y_2+\cdots$
:::
:::solución
En el promedio simple, todos los números son $1/n$. Con pesos, son $w_i/\sum w_i$. Los dos son combinaciones lineales de los datos, y por eso su varianza se calcula con las mismas reglas.
:::

## Cuándo no vale
- **Multiplicar flechas entre sí no es una combinación.** Educación por edad no se arma con educación y edad: hay que agregarla como otra columna.
- **Un cuadrado tampoco.** $x^2$ es una columna nueva. La regresión con $x$ y $x^2$ sigue siendo lineal, porque combina columnas.
- **Alcanzar no es explicar.** Que una combinación se acerque mucho no dice que una variable cause la otra.

## En R
```r
u <- c(2, 1); v <- c(-1, 1)
1 * u + 1.5 * v                       # 0.5 y 2.5
solve(cbind(u, v), c(0.5, 2.5))       # la receta: 1 y 1.5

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
