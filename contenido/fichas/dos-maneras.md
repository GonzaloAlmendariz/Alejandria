---
en: vectors, observation space, variable space
simbolos: [x, "‖x‖"]
alias: [vector, vectores, flecha, norma, largo de un vector, espacio de variables, espacio de observaciones, base de datos como matriz, pitágoras, vector centrado]
preguntas: ["¿Qué es un vector?", "¿Una variable puede ser una flecha?"]
respuesta: "Una base se mira por filas o por columnas. Por filas, cada persona es un punto. Por columnas, cada variable es una flecha."
formula: |
  $$\lVert\n{1}{\mathbf x}-\n{2}{\bar x\mathbf 1}\rVert^2=\n{3}{(n-1)S^2}$$
  1 arriba | una columna, vista como flecha
  2 abajo | su promedio, repetido por persona
  3 arriba | la varianza, antes de dividir
  lee | una variable sin su promedio es una flecha, y su largo dice cuánto varía.
figura: dos-maneras
calculadora: dos-maneras
apuesta:
  p: "Encuestas a 3 personas y les preguntas 2 cosas. Si cada variable es una flecha, ¿cuántos ejes tiene el dibujo?"
  o: ["3, uno por persona", "2, uno por variable", "6, uno por dato"]
  x: "La flecha de una variable tiene un número por persona. Cada número avanza por su propio eje."
confunde:
  - [punto, "**\"Una base solo se puede dibujar con un punto por persona.\"** Es falso. También se dibuja con una flecha por variable, en un espacio con un eje por persona. La otra ficha compara dos de esas flechas por su ángulo."]
---
## Notación
:::anota
$$\n{1}{\mathbf x}=(1,2,3)\qquad\n{2}{\lVert\mathbf x\rVert}$$
1 abajo | la negrita avisa: es una lista
2 arriba | las rayas dobles: cuánto mide
:::

- $n$ | **Personas** en la base. | 3
- $\mathbf x$ | **Vector.** Una lista ordenada de números: una columna de la base. | $(1,2,3)$
- $x_i$ | **El número de la persona $i$.** | $x_2=2$
- $\mathbf 1$ | **La columna de unos.** | $(1,1,1)$
- $\lVert\mathbf x\rVert$ | **El largo** de la flecha. | 
- $\bar x$ | **El promedio** de la columna. | $2$
- $S^2$ | **La varianza,** con $n-1$. | $1$
- $a$ | **Un número que multiplica a toda la flecha.** |

## Definición y supuestos
Una base con $n$ personas y dos variables se puede dibujar de dos maneras.
- **Por filas:** cada persona es un punto y cada variable es un eje. Es el gráfico de puntos habitual.
- **Por columnas:** cada variable es una flecha y cada persona es un eje. La flecha sale del origen y avanza $x_1$ por el eje de la primera persona, $x_2$ por el de la segunda, y así.

Las dos dicen lo mismo. La segunda sirve para ver la regresión como geometría.

Con flechas se hacen dos cosas, y las dos van persona por persona:
:::anota
$$\mathbf x+\mathbf y=(\n{1}{x_1+y_1},\dots,\n{2}{x_n+y_n})$$
1 arriba | la primera persona
2 abajo | la última
:::
$$a\,\mathbf x=(ax_1,\dots,ax_n)$$

Con mil personas hay mil ejes. No se puede dibujar, pero los cálculos son los mismos.

## Teorema
### a. Largo de una flecha
:::anota
$$\lVert\mathbf x\rVert^2=\n{1}{x_1^2}+x_2^2+\dots+\n{2}{x_n^2}$$
1 arriba | la primera persona
2 abajo | y así, hasta la última
:::
### b. Largo sin el promedio y varianza
:::anota
$$\lVert\mathbf x-\bar x\mathbf 1\rVert^2=\n{1}{(n-1)}\n{2}{S^2}$$
1 abajo | las personas menos una
2 arriba | la varianza
:::
### c. Promedio y variación de una columna
:::anota
$$\lVert\mathbf x\rVert^2=\n{1}{n\bar x^2}+\n{2}{(n-1)S^2}$$
1 arriba | la parte del promedio
2 abajo | la parte que varía
:::

## Demostración
**El plan.** Una flecha con muchos ejes no se puede dibujar, pero su largo sí se calcula: cada persona agrega un eje perpendicular, y se usa Pitágoras cada vez. Eso da (a). Sin el promedio, ese largo al cuadrado es la varianza por $n-1$. (c) junta las dos partes, y el cruce vale cero porque las distancias al promedio suman cero.

### 1. Largo con dos personas
:::boceto pitagoras 4 3

La flecha $(x_1,x_2)$ avanza $x_1$ a la derecha y $x_2$ hacia arriba. Por Pitágoras, su largo al cuadrado es $x_1^2+x_2^2$.
:::cuenta La flecha (4, 3)
$16+9=25$. El largo es 5.
:::
### 2. Largo con más personas
Sobre ese piso, sube $x_3$. El piso y la subida forman otro ángulo recto:
:::anota
$$\lVert\mathbf x\rVert^2=(\n{1}{x_1^2+x_2^2})+\n{2}{x_3^2}$$
1 arriba | el piso, ya medido
2 abajo | la subida
:::
Cada persona agrega un eje perpendicular a todos los anteriores, y se repite el argumento. **Queda probado (a).**
:::cuenta En la figura
$(1,2,6)$: $1+4+36=41$. El largo es $\sqrt{41}=6.40$.
:::
### 3. Resta del promedio
Restar $\bar x\mathbf 1$ quita el mismo número a todos. Queda la flecha $(x_1-\bar x,\dots,x_n-\bar x)$. Por (a), su largo al cuadrado es
:::anota
$$\sum_{i=1}^n(\n{1}{x_i-\bar x})^2=\n{2}{(n-1)S^2}$$
1 abajo | cuánto se aparta cada persona
2 arriba | la varianza, sin dividir todavía
:::
por la definición de $S^2$. **Queda probado (b).**
:::usa n-1 ficha
Se divide entre $n-1$ porque a esa flecha le falta una dirección.
:::
:::cuenta Con (1, 2, 3)
Sin el promedio queda $(-1,0,1)$. Su largo al cuadrado es 2, que es $(3-1)\cdot1$.
:::
### 4. Suma de las dos partes
Escribe $x_i=\bar x+(x_i-\bar x)$, eleva al cuadrado y suma:
:::anota
$$\sum x_i^2=\n{1}{n\bar x^2}+2\bar x\n{2}{\sum(x_i-\bar x)}+\n{3}{\sum(x_i-\bar x)^2}$$
1 arriba | el promedio, una vez por persona
2 abajo | cero: lo que sobra y lo que falta se compensan
3 arriba | lo que varía
:::
**Queda probado (c).**
:::usa sumatorias
Los desvíos respecto del promedio siempre suman cero.
:::
:::cuenta Con (1, 2, 3)
$1+4+9=14$, y $3\cdot2^2+2\cdot1=14$.
:::
:::nota Relación con Pitágoras
El promedio y lo que varía son dos flechas en ángulo recto. La columna original es el lado largo.
:::

## Un ejemplo resuelto
Tres personas tienen 1, 2 y 3 hijos, y dedican 1, 2 y 6 horas al día a cuidarlos.

| Persona | Hijos | Horas | Horas sin el promedio |
|---|---|---|---|
| 1 | 1 | 1 | −2 |
| 2 | 2 | 2 | −1 |
| 3 | 3 | 6 | 3 |

1. **Promedio de horas:** $9/3=3$.
1. **Largo al cuadrado de horas:** $1+4+36=41$.
1. **La parte del promedio:** $3\cdot3^2=27$.
1. **Lo que varía:** $4+1+9=14$. Entonces $S^2=14/2=7$.

:::anota
$$\n{1}{27}+\n{2}{14}=\n{3}{41}$$
1 arriba | la parte del promedio
2 abajo | lo que varía
3 arriba | el largo al cuadrado: coincide
:::

Casi toda la flecha de horas es promedio. Por eso, para estudiar por qué unas personas dedican más horas que otras, primero se resta.

## Problemas
### Largo de una flecha
¿Cuánto mide $(3,4,12)$?
:::respuesta 13
Correcto.
:::
:::si 169
Ese es el largo al cuadrado. Falta la raíz.
:::
:::si 19
Sumaste los números. Se suman los cuadrados y se saca la raíz.
:::
:::pista
$9+16+144$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{9}+16+144}=\sqrt{169}=13$$
1 abajo | 3 al cuadrado, y así con los otros
:::
:::
### Varianza a partir de una columna
La columna es $(2,4,9)$. ¿Cuánto vale $S^2$?
:::respuesta 13
Correcto.
:::
:::si 26
Ese es el largo al cuadrado sin el promedio. Falta dividir entre $n-1$.
:::
:::si 8.67 n-menos-1
Dividiste entre 3. Con $n=3$, se divide entre 2.
:::
:::pista
El promedio es 5. Los desvíos son $-3$, $-1$ y $4$.
:::
:::solución
$(9+1+16)/2=13$.
:::
### Varianza a partir de tres datos
De una columna sabes tres cosas: son 5 personas, el promedio es 8 y la suma de los cuadrados es 500. ¿Cuánto vale $S^2$?
:::respuesta 45
Correcto. No hizo falta ver los datos.
:::
:::si 180
Falta dividir entre $n-1=4$.
:::
:::si 36 n-menos-1
Dividiste entre 5.
:::
:::pista
La parte del promedio es $5\cdot64=320$.
:::
:::solución
:::anota
$$\frac{\n{1}{500}-\n{2}{320}}{\n{3}{4}}=45$$
1 arriba | la suma de los cuadrados
2 arriba | la parte del promedio
3 abajo | cinco personas menos una
:::
:::
### Variable sin variación
Las 200 personas respondieron lo mismo. Quitas el promedio. ¿Qué flecha queda?
:::opciones
- Una sin largo, toda en cero :: Correcto. Una variable que no varía no puede explicar nada.
- La columna de unos :: Esa es la dirección que acabas de quitar.
- Una de largo 200 :: Cada desvío es cero, así que la suma de cuadrados también.
:::
:::pista
¿Cuánto vale cada desvío?
:::
:::solución
La flecha cero.
:::
### Puntos y ejes de una encuesta
Encuestaste a 1200 personas con 40 preguntas. ¿Cuántos puntos y ejes hay en la vista por filas? ¿Y cuántas flechas y ejes en la vista por columnas?
:::pista
En una, las personas son puntos. En la otra, son ejes.
:::
:::solución
Por filas: 1200 puntos con 40 ejes. Por columnas: 40 flechas con 1200 ejes. Es la misma tabla.
:::

## Cuándo no vale
- **Códigos que no son cantidades.** Si 1 es Lima y 2 es Cusco, sumar o promediar esa columna no dice nada. Se convierte en columnas de 0 y 1.
- **Filas en distinto orden.** Las dos columnas deben tener a la misma persona en la misma fila.
- **Comparar largos con distintas unidades.** Una flecha en soles es más larga que la misma en miles de soles.
- **Con pesos de encuesta** el largo se mide de otra forma: cada cuadrado se multiplica por su peso.

## En R
```r
hijos <- c(1, 2, 3)
horas <- c(1, 2, 6)

plot(hijos, horas)              # por filas: tres puntos
sqrt(sum(horas^2))              # por columnas: el largo, 6.40

d <- horas - mean(horas)        # -2, -1, 3
sum(d^2)                        # 14
sum(d^2) / 2 == var(horas)      # TRUE
```

## Dónde leerlo
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
- @lohr(11.1) escribe la regresión con columnas.

## Explícalo sin mirar
1. Las dos maneras de dibujar una base.
1. Por qué el largo de una columna sin su promedio es la varianza.
1. Cuántos ejes hacen falta para mil personas.
