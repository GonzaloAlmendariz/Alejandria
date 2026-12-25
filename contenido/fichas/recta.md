---
en: linear regression, conditional expectation function, least squares
simbolos: ["E(Y|X)", b, "R²"]
alias: [regresión lineal, regresión, mínimos cuadrados, mco, ols, least squares, recta de regresión, pendiente, intercepto, coeficiente de regresión, r cuadrado, residuo, promedio condicional, valor ajustado, r2, regresión simple]
preguntas: ["¿Qué calcula en realidad una regresión?", "¿De dónde sale la pendiente?"]
respuesta: "Para cada valor de x hay un promedio de y. La regresión es la recta que pasa lo más cerca posible de esos promedios."
formula: |
  $$\n{1}{b}=\frac{\n{2}{S_{xy}}}{\n{3}{S_x^2}},\qquad \n{4}{a}=\bar y-b\,\bar x$$
  1 abajo | cuánto sube $y$ por cada paso de $x$
  2 arriba | cuánto se mueven juntas
  3 abajo | cuánto se mueve $x$ sola
  4 arriba | la altura de la recta en $x=0$
  lee | la pendiente es lo que se mueven juntas, repartido entre lo que se mueve $x$.
figura: escalera
calculadora: recta
apuesta:
  p: "Borras los datos de 900 hogares. Guardas solo el gasto promedio de cada nivel de estudios y cuántos hogares tiene. ¿Puedes recuperar la recta?"
  o: ["Sí, la misma", Solo una parecida, "No, hacen falta los hogares"]
  x: "Sale idéntica si cada promedio pesa según su número de hogares."
confunde:
  - [covarianza, "**\"Si $y$ sube $b$ cuando $x$ sube uno, entonces $x$ sube $1/b$ cuando $y$ sube uno.\"** Es falso, salvo que los puntos formen una recta exacta. La correlación no cambia si inviertes $x$ e $y$. La pendiente sí."]
  - [promedio-grupo, "El promedio por grupo puede tener cualquier forma. La recta lo resume en dos números."]
---
## Notación
Tres hogares tienen 1, 2 y 3 personas que trabajan, y gastan 4, 3 y 8.
:::anota
$$\n{1}{e_i}=\n{2}{y_i}-\n{3}{\hat y_i}$$
1 abajo | el residuo: lo que la recta no alcanza
2 arriba | lo que gasta el hogar número $i$
3 abajo | el sombrero: lo que la recta dice que gastaría
:::

- $x_i,\;y_i$ | **Los dos datos de cada caso.** | $1,2,3$ y $4,3,8$
- $\bar x,\;\bar y$ | **Sus promedios.** | $2$ y $5$
- $u_i=x_i-\bar x$ | **La distancia de $x$ a su promedio.** Suma cero. | $-1,0,1$
- $b$ | **La pendiente.** Cuánto cambia $y$ en la recta cuando $x$ sube en 1. | $2$
- $a$ | **La altura de la recta en $x=0$.** | $1$
- $\hat y_i=a+bx_i$ | **El valor ajustado.** | $3,5,7$
- $e_i=y_i-\hat y_i$ | **El residuo.** Lo que la recta no alcanza. | $1,-2,1$
- $R^2$ | **Qué parte de la variación de $y$ recoge la recta.** | $0.57$
- $v_i=y_i-\bar y$ | **La distancia de $y$ a su promedio.** Suma cero. | $-1,-2,3$
- $c$ | **Cuánto se aparta una recta del centro.** En la mejor recta vale cero. | $0$
- $r$ | **La correlación** entre $x$ e $y$. | $0.76$
- $g,\;n_g,\;\bar y_g$ | **Un grupo de casos con el mismo $x$,** cuántos son y el promedio de sus $y$. |

### Símbolos de fichas anteriores
- $n$ | **Cuántos casos hay.** | $3$
- $S_{xy},\;S_x^2$ | **La covarianza de $x$ con $y$ y la varianza de $x$.** | $2$ y $1$

## Definición y supuestos
:::boceto residuos 4 3 8

La **recta de mínimos cuadrados** es la que deja menos área amarilla entre todas las rectas posibles:
:::anota
$$\sum e_i^2=\n{1}{\sum_{i=1}^{n}}\bigl(\n{2}{y_i}-\n{3}{(a+bx_i)}\bigr)^2$$
1 abajo | junta los cuadrados de todos los hogares
2 arriba | el punto
3 abajo | la recta, a la altura de ese punto
:::

Solo se supone que $x$ no vale lo mismo en todos los casos. No hace falta que la relación sea recta, ni que los residuos sean normales, ni que $x$ cause $y$. Todo lo que sigue es aritmética de una lista.

## Teorema
### a. La recta
:::anota
$$b=\frac{\n{1}{\sum u_iy_i}}{\n{2}{\sum u_i^2}}=\frac{S_{xy}}{S_x^2}$$
1 arriba | cada $y$, según qué tan lejos del centro está su $x$
2 abajo | cuánto varía $x$ en total
:::

:::anota
$$a=\n{1}{\bar y-b\,\bar x}$$
1 abajo | la recta pasa por los dos promedios
:::

### b. Propiedades de los residuos
:::anota
$$\n{1}{\sum e_i=0},\qquad\n{2}{\sum e_ix_i=0}$$
1 arriba | lo que falta por arriba se compensa por abajo
2 abajo | lo que sobra ya no sube ni baja con $x$
:::

### c. Recta con los promedios por grupo
La recta es la misma si reemplazas cada $y_i$ por el promedio de quienes comparten su $x$.
### d. Proporción explicada
:::anota
$$R^2=1-\frac{\n{1}{\sum e_i^2}}{\n{2}{\sum(y_i-\bar y)^2}}=r^2$$
1 arriba | lo que la recta no recoge
2 abajo | todo lo que varía $y$
:::

## Demostración
**El plan.** Hay que elegir dos números a la vez, $a$ y $b$. Primero se ve que la recta pasa por el centro de los datos, y así solo queda $b$. Luego se completa un cuadrado, que da la mejor pendiente y también lo que sobra. Con ese sobrante se prueba lo demás.

Llama $v_i=y_i-\bar y$. Las $u_i$ y las $v_i$ suman cero.
### 1. Paso por el centro
Cualquier recta se puede escribir como $\bar y+c+b\,(x-\bar x)$. Su suma de errores es

:::anota
$$\sum(v_i-bu_i-c)^2=\sum(v_i-bu_i)^2+\n{1}{n\,c^2}$$
1 abajo | nunca resta: el mínimo está en $c=0$
:::

porque el término cruzado, $-2c\sum(v_i-bu_i)$, es cero. Con $c=0$, la recta pasa por $(\bar x,\bar y)$, y eso es $a=\bar y-b\bar x$.
:::usa sumatorias
Las distancias al promedio suman cero.
:::
:::cuenta Una recta corrida
Con $b=2$ y $c=1$, los errores son 0, $-3$ y 0. Suman 9 al cuadrado: los 6 de la mejor recta más $3\cdot1^2$.
:::
### 2. Pendiente de mínimos cuadrados
Abre el cuadrado y completa:
$$\sum(v_i-bu_i)^2=\sum v_i^2-2b\sum u_iv_i+b^2\sum u_i^2$$
:::anota
$$=\sum u_i^2\n{1}{\Bigl(b-\frac{\sum u_iv_i}{\sum u_i^2}\Bigr)^2}+\n{2}{\sum v_i^2-\frac{\bigl(\sum u_iv_i\bigr)^2}{\sum u_i^2}}$$
1 arriba | lo único que mueves al elegir $b$: hazlo cero
2 abajo | aquí no hay ninguna $b$: es lo que queda
:::

El cuadrado vale cero en $b=\sum u_iv_i/\sum u_i^2$. Además $\sum u_iv_i=\sum u_iy_i$, porque $\bar y\sum u_i=0$. **Queda probado (a).**
:::cuenta Tres hogares
$\sum u_iv_i=(-1)(-1)+0+(1)(3)=4$ y $\sum u_i^2=2$. $b=2$ y $a=5-2\cdot2=1$.
:::
### 3. Suma de los residuos
$e_i=v_i-bu_i$ suma cero. Y

:::anota
$$\sum e_iu_i=\sum u_iv_i-\n{1}{b\sum u_i^2}=0$$
1 abajo | por la fórmula de $b$, esto también es $\sum u_iv_i$
:::

Como $x_i=\bar x+u_i$, también $\sum e_ix_i=0$. **Queda probado (b).** Lo que sobra no guarda ninguna relación recta con $x$.
:::cuenta Tres hogares
$1-2+1=0$ y $1\cdot1-2\cdot2+1\cdot3=0$.
:::
### 4. Agrupar los hogares
Toma un grupo $g$ de $n_g$ casos con el mismo $x_g$ y promedio $\bar y_g$. Para cualquier recta,
:::anota
$$\begin{aligned}&\sum_{i\in g}(y_i-a-bx_g)^2\\[6pt]&\quad=\n{1}{\sum_{i\in g}(y_i-\bar y_g)^2}+\n{2}{n_g(\bar y_g-a-bx_g)^2}\end{aligned}$$
1 abajo | dentro del grupo: la recta no lo cambia
2 abajo | solo usa el promedio del grupo y su tamaño
:::

Hacer mínimo el total es hacer mínima la suma de los segundos. **Queda probado (c).**
:::usa entre-dentro a
La misma partición: dentro del grupo y entre grupos.
:::
:::cuenta Dos hogares con el mismo $x$
Gastan 3 y 7, con promedio 5. Frente a una recta que ahí vale 4: $1+9=10$. Separado: $(4+4)+2\cdot(5-4)^2=10$.
:::
### 5. El R cuadrado
El último renglón del paso 2 dice que $\sum e_i^2=\sum v_i^2-\dfrac{(\sum u_iv_i)^2}{\sum u_i^2}$. Divide entre $\sum v_i^2$:

:::anota
$$\frac{\n{1}{\sum e_i^2}}{\sum v_i^2}=1-\n{2}{\frac{(\sum u_iv_i)^2}{\sum u_i^2\sum v_i^2}}=1-r^2$$
1 arriba | lo que sobra
2 abajo | la correlación, al cuadrado
:::

**Queda probado (d).**
:::usa covarianza ficha
$r$ es la covarianza dividida entre el producto de las dos desviaciones estándar.
:::
:::cuenta Tres hogares
$r^2=\dfrac{4^2}{2\cdot14}=0.571$. Los residuos al cuadrado suman 6, y $6/14=0.429$. Juntos dan 1.
:::

## Un ejemplo resuelto
Una encuesta da el gasto diario promedio por años de estudio.

| Años | Hogares | Gasto promedio |
|---|---|---|
| 6 | 20 | 14 |
| 11 | 50 | 20 |
| 16 | 30 | 30 |

**Los centros.** $\bar x=\tfrac{120+550+480}{100}=11.5$ y $\bar y=\tfrac{280+1000+900}{100}=21.8$.

**Las sumas,** con cada fila repetida según sus hogares:
- $\sum u^2=20\cdot30.25+50\cdot0.25+30\cdot20.25=1225$
- $\sum uv=2010$, que sale así:

:::anota
$$\n{1}{20}(\n{2}{-5.5})(\n{3}{-7.8})+50(-0.5)(-1.8)+30(4.5)(8.2)=2010$$
1 arriba | los hogares con 6 años de estudio
2 abajo | están 5.5 años debajo del promedio
3 arriba | y gastan 7.8 soles menos que el promedio
:::

**La recta:**
:::anota
$$b=\frac{\n{1}{2010}}{\n{2}{1225}}=\n{3}{1.64}$$
1 arriba | lo que suben juntos
2 abajo | lo que varían los estudios
3 arriba | soles más por cada año
:::

Y $a=21.8-1.641\cdot11.5=2.93$.

**Pendiente por tramo.** De 6 a 11 años sube 1.2 por año, y de 11 a 16 sube 2. La recta da un número intermedio. Antes de reportarla, mira la tabla.

## Problemas
### Tres grupos iguales
Tres grupos del mismo tamaño, con $x=0,1,2$, promedian 10, 12 y 20. ¿Cuál es la pendiente?
:::respuesta 5
Correcto. Con tres valores parejos, el del medio no influye.
:::
:::si 2
Ese es solo el primer tramo.
:::
:::si 10
Es el cambio total. Falta dividir entre los 2 pasos.
:::
:::pista
$u=-1,0,1$.
:::
:::solución
:::anota
$$\frac{\n{1}{-10}+0+\n{2}{20}}{\n{3}{1+0+1}}=5$$
1 arriba | el primer grupo, un paso a la izquierda
2 arriba | el último, un paso a la derecha
3 abajo | el del medio no cuenta
:::
:::
### Cálculo del intercepto
$\bar x=12$, $\bar y=30$ y $b=1.5$. ¿Cuánto vale $a$?
:::respuesta 12
Correcto.
:::
:::si 48
Se resta $b\bar x$.
:::
:::si 18
Eso es $b\bar x$. Falta restarlo de 30.
:::
:::pista
La recta pasa por los dos promedios.
:::
:::solución
$30-1.5\cdot12=12$.
:::
### Pendiente al intercambiar las variables
En los tres hogares, $\sum u_iv_i=4$, $\sum u_i^2=2$ y $\sum v_i^2=14$. ¿Qué pendiente sale si predices $x$ a partir de $y$?
:::respuesta 0.2857
Correcto. No es $1/2$. El producto de las dos pendientes es $R^2$.
:::
:::si 0.5
Darle la vuelta a la recta no da la otra recta.
:::
:::si 2
Esa predice $y$ con $x$.
:::
:::pista
Cambian los papeles: divide entre la variación de $y$.
:::
:::solución
$4/14=0.286$. Y $2\cdot0.2857=0.571=R^2$.
:::
### Relación en forma de U
Los promedios forman una U simétrica y los grupos pesan igual. ¿Qué sale?
:::opciones
- Pendiente cero, aunque la relación sea fuerte :: Correcto. La recta solo ve la parte recta.
- Pendiente grande, porque hay relación :: Lo que baja a la izquierda cancela lo que sube a la derecha.
- No se puede calcular :: Se puede. Solo hace falta que $x$ varíe.
:::
:::pista
Suma $u_iy_i$ con $x=-1,0,1$ e $y=4,0,4$.
:::
:::solución
$-4+0+4=0$. Un $R^2$ de cero no dice que no haya relación.
:::
### Un caso en el promedio
Demuestra que si $x_i=\bar x$ para una persona, su valor no influye en la pendiente.
:::pista
¿Cuánto vale su $u_i$?
:::
:::solución
$b=\sum u_iy_i/\sum u_i^2$, y para esa persona $u_i=0$ arriba y abajo. Mover su $y$ sube o baja la recta entera, sin girarla. Quienes están en los extremos de $x$ son quienes más la giran.
:::

## Cuándo no vale
- **La cuenta siempre vale. La interpretación no.** Que $b=1.64$ no dice que estudiar un año más haga gastar 1.64.
- **Si la relación es curva,** la recta es la mejor aproximación para los $x$ que tienes. Con otra mezcla de $x$, sale otra pendiente.
- **Fuera de los datos** no hay promedio que seguir. No uses la recta para $x=25$ si nadie pasa de 18.
- **Antes de informarla,** mira la [[diagnostico|forma de los residuos]] y si un solo [[influencia|caso influyente]] la decide.

## En R
```r
x <- c(1, 2, 3); y <- c(4, 3, 8)
coef(lm(y ~ x))                          # 1 2
cov(x, y) / var(x)                       # 2

g <- data.frame(x = c(6, 11, 16), y = c(14, 20, 30), n = c(20, 50, 30))
coef(lm(y ~ x, g, weights = n))          # 2.93 1.64
```

## Para el informe
:::anota
"{1:Cada año adicional de estudios} se asocia con 1.64 soles más de gasto diario. {2:La relación es descriptiva} y no implica un efecto de estudiar."
1 arriba | un paso de $x$
2 abajo | la cuenta no dice por qué
:::

## De vuelta a Lohr
- @lohr(4.2) usa esta recta para mejorar un estimador, con la población como referencia.
- @lohr(11.1) la repasa antes de hacerla con una encuesta compleja.

## Explícalo sin mirar
1. Qué se promedia en cada escalón y qué hace la recta con eso.
1. Por qué los residuos suman cero.
1. Por qué la recta de $y$ con $x$ no es la de $x$ con $y$ dada vuelta.
1. Qué mirarías antes de resumir una tabla en una pendiente.
