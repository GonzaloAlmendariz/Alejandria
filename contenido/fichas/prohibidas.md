---
en: staggered adoption, forbidden comparisons, two-way fixed effects bias
simbolos: [TWFE, "ATT(g,t)"]
alias: [entrada escalonada, adopción escalonada, staggered, comparaciones prohibidas, forbidden comparisons, goodman bacon, callaway sant'anna, sun abraham, pesos negativos, twfe, implementación por etapas, borusyak]
preguntas: ["El programa llegó en años distintos, ¿puedo usar efectos fijos?", "¿Por qué la regresión da cero si todos los efectos son positivos?"]
respuesta: "Quien ya recibió el programa no sirve para saber qué le habría pasado a quien recién lo recibe. La regresión habitual los compara igual."
formula: '\hat\beta=\tfrac12\,\text{permitida}+\tfrac12\,\text{prohibida}'
figura: prohibidas
calculadora: prohibidas
apuesta:
  p: "Un programa llega en años distintos y sus efectos reales son 2, 6 y 2. ¿Puede la regresión habitual dar cero?"
  o: ["Sí, y sin nada de azar", "No, debe quedar entre 2 y 6", "Solo con muy pocos datos"]
  x: "Una de sus comparaciones resta parte de un efecto que todavía está creciendo."
confunde:
  - [eventos, "Allí todos empiezan a la vez. Aquí las fechas distintas crean malas comparaciones."]
  - [panel, "Los efectos fijos de grupo y de año están bien definidos. El problema es lo que comparan con fechas distintas."]
---
## Notación
Dos manzanas y tres años. Sin programa, las dos irían 10, 11, 12.

| | Año 1 | Año 2 | Año 3 |
|---|---|---|---|
| Temprana | 10 | **13** | **18** |
| Tardía | 10 | 11 | **14** |

- $E_t,\;L_t$ | **Los promedios de la temprana y de la tardía** en el año $t$. |
- $D_{gt}$ | **Vale 1 si el grupo $g$ ya tiene programa en $t$.** Arriba, en negrita. |
- $a,\;b$ | **El efecto en la temprana,** en su primer y segundo año. | $2$ y $6$
- $c$ | **El efecto en la tardía,** en su primer año. | $2$
- $\hat\beta$ | **El coeficiente de la regresión habitual,** con efectos fijos de grupo y de año. | $0$

## Definición y supuestos
La **regresión habitual** es $y_{gt}=\alpha_g+\delta_t+\beta D_{gt}+e_{gt}$.

Se supone que las tendencias sin programa son paralelas y que nadie se anticipa. Lo que **no** se supone es que el efecto sea siempre el mismo.

- **Comparación permitida:** la temprana, del año 1 al 2, contra la tardía, que todavía no recibe.
- **Comparación prohibida:** la tardía, del año 2 al 3, contra la temprana, que ya recibió.

## Teorema
### a. Lo que hace la regresión
$$\begin{aligned}\hat\beta&=\tfrac12\underbrace{\bigl[(E_2-E_1)-(L_2-L_1)\bigr]}_{\text{permitida}}\\&\quad+\tfrac12\underbrace{\bigl[(L_3-L_2)-(E_3-E_2)\bigr]}_{\text{prohibida}}\end{aligned}$$
### b. Lo que estima
La permitida da $a$. La prohibida da $c-(b-a)$. Entonces
$$\hat\beta=a+\frac{c-b}2$$
### c. Cuándo acierta
Si el efecto no cambia con el tiempo ni entre grupos, $a=b=c$, y $\hat\beta$ es ese efecto.

## Demostración
### 1. Lo que sobra de $D$
Por la ficha de residuos, $\hat\beta=\sum\tilde Dy/\sum\tilde D^2$, donde $\tilde D$ es $D$ sin lo que explican el grupo y el año. Con una tabla completa, eso es
$$\tilde D_{gt}=D_{gt}-\bar D_g-\bar D_t+\bar D$$
Las filas de $D$ son $0,1,1$ y $0,0,1$. Sus promedios son $\tfrac23$ y $\tfrac13$; los de cada año, $0,\tfrac12,1$; el general, $\tfrac12$.
$$\begin{aligned}\text{temprana:}\;&-\tfrac16,\;\tfrac13,\;-\tfrac16\\\text{tardía:}\;&\tfrac16,\;-\tfrac13,\;\tfrac16\end{aligned}$$
:::usa residuos
Controlar es usar solo lo que sobra de la variable.
:::
:::nota Mira el año 3 de la temprana
Tiene programa y su peso es **negativo**. Mientras mejor le va, más baja $\hat\beta$.
:::
### 2. Hacer la cuenta
$\sum\tilde D^2=4\cdot\tfrac1{36}+2\cdot\tfrac19=\tfrac13$. Multiplica por 3:
$$\hat\beta=\tfrac12\bigl(-E_1+2E_2-E_3+L_1-2L_2+L_3\bigr)$$
Reparte $2E_2$ y $2L_2$ entre los dos corchetes. **Queda probado (a).**
:::cuenta Con la tabla
$\tfrac12(-10+26-18+10-22+14)=0$.
:::
### 3. Qué ve cada comparación
Llama $s_2,s_3$ a los cambios sin programa, iguales en las dos.
- Permitida: $(s_2+a)-s_2=a$.
- Prohibida: la tardía cambia $s_3+c$. La temprana, $s_3+(b-a)$, porque su efecto pasa de $a$ a $b$. La resta es $c-(b-a)$.

Promedia: $\tfrac12\bigl(a+c-b+a\bigr)=a+\tfrac{c-b}2$. **Queda probado (b).** Con $a=b=c$ queda $a$. **Queda probado (c).**
:::usa did
Cada corchete es una doble resta.
:::

## Un ejemplo resuelto
**Cómo se arregla.** Compara a cada grupo solo con quienes **todavía no** reciben o **nunca** recibieron, y calcula un efecto por grupo y año: $\text{ATT}(g,t)$. Agrega una manzana que nunca recibe, con 10, 11 y 12.

| Efecto | Cuenta | Da |
|---|---|---|
| Temprana, año 2 | $(13-10)-(11-10)$ | 2 |
| Temprana, año 3 | $(18-10)-(12-10)$ | 6 |
| Tardía, año 3 | $(14-11)-(12-11)$ | 2 |

El promedio es 3.33. La regresión habitual, con esas mismas tres manzanas, da 2.

Después **eliges cómo promediar**: por año desde el programa, por grupo, por población. Es una decisión tuya y se puede explicar. La regresión la tomaba por ti, y con pesos negativos.

:::nota Por qué importa en el Perú
Los programas rara vez empiezan el mismo día. Juntos entró a 70 distritos en 2005, a 251 más en 2006 y a 317 más en 2007.
:::

## Problemas
### La prohibida
Los efectos de la temprana son 1 y luego 4. El de la tardía, 3. ¿Cuánto da la regresión habitual?
:::respuesta 0.5
Correcto. Los tres efectos son de 1 o más.
:::
:::si 2.667
Ese es el promedio de los tres efectos.
:::
:::si 0
Esa es la comparación prohibida. Falta promediarla con la permitida.
:::
:::pista
$a+\tfrac{c-b}2$.
:::
:::solución
$1+\tfrac{3-4}2=0.5$.
:::
### Hacerla negativa
La temprana tiene efecto 2 en su primer año y la tardía también. ¿Qué efecto debe tener la temprana en su segundo año para que la regresión dé −2?
:::respuesta 10
Correcto. Mientras más útil el programa, peor se ve.
:::
:::si 6
Con 6 da cero.
:::
:::pista
Despeja $b$ en $-2=2+\tfrac{2-b}2$.
:::
:::solución
$-8=2-b$, $b=10$.
:::
### Hasta cuándo
Todos los distritos terminan recibiendo el programa, y los últimos entran en 2010. ¿Hasta qué año puedes estimar efectos sin comparaciones prohibidas?
:::respuesta 2009 0.4
Correcto. Desde 2010 no queda nadie sin programa.
:::
:::si 2010
Ese año los últimos ya tienen programa.
:::
:::pista
¿Quién sirve de comparación?
:::
:::solución
Hasta 2009.
:::
### ¿Se arregla el supuesto?
Usas un método nuevo que evita las comparaciones prohibidas. ¿Qué supuesto ya no necesitas?
:::opciones
- Que el efecto sea igual para todos y en todo momento :: Correcto. Las tendencias paralelas y la falta de anticipación siguen haciendo falta.
- Tendencias paralelas :: Sigue siendo el corazón de la comparación.
- Que no haya derrames :: Ningún método lo resuelve solo.
:::
:::pista
¿Qué falla en (b)?
:::
:::solución
La primera.
:::
### El efecto se apaga
El efecto de la temprana baja de $a$ a $b<a$, y la tardía repite el primer año, $c=a$. ¿La regresión habitual exagera o se queda corta frente al promedio de los tres?
:::pista
Compara $a+\tfrac{a-b}2$ con $\tfrac{2a+b}3$.
:::
:::solución
$\tfrac{3a-b}2-\tfrac{2a+b}3=\tfrac{5(a-b)}6>0$. Exagera. La prohibida atribuye a la tardía lo que en realidad es el efecto de la temprana al apagarse.
:::

## Cuándo no vale
- **Con una sola fecha de entrada** y un grupo que nunca recibe, no hay comparación prohibida.
- **Los pesos de un medio son de este caso.** Con más grupos, la regresión es un promedio de todas las dobles restas posibles, y cada una pesa según el tamaño y la fecha. Lo demostró Goodman-Bacon.
- **Los métodos nuevos dan un poco distinto entre sí,** porque eligen comparaciones distintas. Que coincidan es buena señal.

## En R
```r
d <- data.frame(g = rep(c("temprana", "tardia"), each = 3), t = rep(1:3, 2),
                y = c(10, 13, 18, 10, 11, 14), D = c(0, 1, 1, 0, 0, 1))
coef(lm(y ~ D + g + factor(t), d))["D"]           # 0

library(did)                                      # Callaway y Sant'Anna
m <- att_gt(yname = "y", tname = "anio", idname = "distrito",
            gname = "primer_anio", data = base, control_group = "notyettreated")
aggte(m, type = "dynamic")
```

## Para el informe
"El programa entró por etapas entre 2005 y 2007. Se estimó un efecto por cohorte y año, con distritos que aún no lo recibían como comparación, y se promedió por años desde la entrada."

## Dónde leerlo
- La sección 5 de la <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> trata la entrada por etapas.
- <a href="https://bettercarenetwork.org/sites/default/files/2026-01/peru_cash_transfer_punishment.pdf" target="_blank" rel="noreferrer">Juntos y el castigo físico</a> compara cuatro de estos métodos con la ENDES.

## Explícalo sin mirar
1. La tabla de seis números y las dos comparaciones.
1. Por qué un efecto que crece empuja el resultado hacia abajo.
1. Qué arreglan los métodos nuevos y qué no.
1. Un programa peruano que haya entrado por etapas y a quién usarías para comparar.
