---
en: staggered adoption, forbidden comparisons, two-way fixed effects bias
simbolos: [TWFE, "ATT(g,t)"]
alias: [entrada escalonada, adopción escalonada, staggered, comparaciones prohibidas, forbidden comparisons, goodman bacon, callaway sant'anna, sun abraham, pesos negativos, twfe, implementación por etapas, borusyak, cohorte]
preguntas: ["El programa llegó en años distintos, ¿puedo usar efectos fijos?", "¿Por qué la regresión da cero si todos los efectos son positivos?"]
respuesta: "Quien ya recibió el programa no sirve para saber qué le habría pasado a quien recién lo recibe. La regresión habitual hace esa comparación de todos modos."
formula: |
  $$\hat\beta=\tfrac12\,\n{1}{\text{permitida}}+\tfrac12\,\n{2}{\text{prohibida}}$$
  1 arriba | contra quien todavía no recibe
  2 abajo | contra quien ya recibió
  lee | el resultado es el promedio de una comparación válida y de otra que no lo es.
figura: prohibidas
calculadora: prohibidas
apuesta:
  p: "Un programa llega en años distintos y sus efectos reales son 2, 6 y 2. ¿Puede la regresión habitual dar cero?"
  o: ["Sí, y sin nada de azar", "No, debe quedar entre 2 y 6", "Solo con muy pocos datos"]
  x: "Una de sus comparaciones resta parte de un efecto que todavía está creciendo."
confunde:
  - [panel, "**\"Con efectos fijos de grupo y de año, la regresión da el efecto promedio.\"** Es falso si el programa llega en fechas distintas y su efecto cambia con el tiempo. Los efectos fijos están bien definidos. El problema es que usan como control a quienes ya lo recibieron."]
  - [eventos, "Allí todos empiezan a la vez. Aquí las fechas distintas crean malas comparaciones."]
---
## Notación
Dos manzanas y tres años. Sin programa, las dos irían 10, 11, 12.

| | Año 1 | Año 2 | Año 3 |
|---|---|---|---|
| Temprana | 10 | **13** | **18** |
| Tardía | 10 | 11 | **14** |

:::anota
$$\n{1}{E}_{\n{2}{3}}=\n{3}{18}$$
1 arriba | la manzana temprana
2 abajo | en el año 3
3 arriba | en negrita: ya tiene programa
:::

- $E_t,\;L_t$ | **Los promedios de la temprana y de la tardía** en el año $t$. |
- $D_{gt}$ | **Vale 1 si el grupo $g$ ya tiene programa en $t$.** Arriba, en negrita. |
- $a,\;b$ | **El efecto en la temprana,** en su primer y segundo año. | $2$ y $6$
- $c$ | **El efecto en la tardía,** en su primer año. | $2$
- $\hat\beta$ | **El coeficiente de la regresión habitual,** con efectos fijos de grupo y de año. | $0$
- $\alpha_g,\;\delta_t$ | **Un número por grupo y uno por año.** Son los efectos fijos. |
- $\tilde D_{gt}$ | **Lo que queda de $D$** al quitar el promedio de su grupo y el de su año. | entre $-\tfrac13$ y $\tfrac13$
- $s_2,\;s_3$ | **El cambio sin programa** hacia el año 2 y hacia el año 3. | $1$ y $1$

## Definición y supuestos
La **regresión habitual** es:
:::anota
$$y_{gt}=\n{1}{\alpha_g}+\n{2}{\delta_t}+\n{3}{\beta}\,\n{4}{D_{gt}}+e_{gt}$$
1 arriba | lo propio de cada manzana
2 abajo | lo de cada año
3 arriba | un solo efecto, igual siempre
4 abajo | 1 si ya tiene programa
:::

Se supone que las tendencias sin programa son paralelas y que nadie se anticipa. Lo que **no** se supone es que el efecto sea siempre el mismo.

- **Comparación permitida:** la temprana, del año 1 al 2, contra la tardía, que todavía no recibe.
- **Comparación prohibida:** la tardía, del año 2 al 3, contra la temprana, que ya recibió.

## Teorema
### a. Descomposición de la regresión
:::anota
$$\begin{aligned}\hat\beta&=\tfrac12\n{1}{\bigl[(E_2-E_1)-(L_2-L_1)\bigr]}\\[4pt]&\quad+\tfrac12\n{2}{\bigl[(L_3-L_2)-(E_3-E_2)\bigr]}\end{aligned}$$
1 arriba | permitida: la tardía todavía no recibe
2 abajo | prohibida: la temprana ya recibió
:::
### b. Valor que estima
La permitida da $a$. La prohibida da $c-(b-a)$. Entonces
:::anota
$$\hat\beta=\n{1}{a}+\n{2}{\frac{c-b}2}$$
1 arriba | el efecto del primer año
2 abajo | si $b$ creció mucho, esto resta
:::
### c. Caso sin sesgo
Si el efecto no cambia con el tiempo ni entre grupos, $a=b=c$, y $\hat\beta$ es ese efecto.

## Demostración
**El plan.** La regresión da un solo número y no dice qué comparó. Para verlo se calcula el residuo de $D$, que es el peso de cada promedio en la cuenta. Al agrupar esos pesos aparecen dos dobles restas, una permitida y otra prohibida. Después se reemplaza cada promedio por lo que contiene y se ve qué aporta cada una.

### 1. Residuo de $D$
Por la ficha de residuos, $\hat\beta=\sum\tilde Dy/\sum\tilde D^2$, donde $\tilde D$ es $D$ sin lo que explican el grupo y el año. Con una tabla completa, eso es
:::anota
$$\tilde D_{gt}=\n{1}{D_{gt}}-\n{2}{\bar D_g}-\n{3}{\bar D_t}+\n{4}{\bar D}$$
1 arriba | si tiene programa
2 abajo | el promedio de su fila
3 arriba | el de su columna
4 abajo | el general, que se restó dos veces
:::
Las filas de $D$ son $0,1,1$ y $0,0,1$. Sus promedios son $\tfrac23$ y $\tfrac13$; los de cada año, $0,\tfrac12,1$; el general, $\tfrac12$.
:::anota
$$\begin{aligned}\text{temprana:}\;&-\tfrac16,\;\tfrac13,\;\n{1}{-\tfrac16}\\[6pt]\text{tardía:}\;&\tfrac16,\;-\tfrac13,\;\tfrac16\end{aligned}$$
1 derecha | año 3: tiene programa y pesa en contra
:::
Mientras más alto es el resultado de la temprana en el año 3, más baja $\hat\beta$.
:::usa residuos a
Controlar es usar solo lo que sobra de la variable.
:::
:::cuenta La temprana en el año 3
$1-\tfrac23-1+\tfrac12=-\tfrac16$. Ya tiene programa y aun así cuenta en contra.
:::
### 2. Cálculo del coeficiente
$\sum\tilde D^2=4\cdot\tfrac1{36}+2\cdot\tfrac19=\tfrac13$. Multiplica por 3:
:::anota
$$\hat\beta=\tfrac12\bigl(-E_1+\n{1}{2E_2}-E_3+L_1-\n{1}{2L_2}+L_3\bigr)$$
1 arriba | uno para cada corchete
:::
**Queda probado (a).**
:::cuenta Con la tabla
$\tfrac12(-10+26-18+10-22+14)=0$.
:::
### 3. Valor de cada comparación
Llama $s_2,s_3$ a los cambios sin programa, iguales en las dos.
- Permitida: $(s_2+a)-s_2=a$.
- Prohibida: el efecto de la temprana pasa de $a$ a $b$, y ese cambio también se resta.

:::anota
$$\n{1}{(s_3+c)}-\n{2}{(s_3+b-a)}=c-(b-a)$$
1 arriba | la tardía, que recién recibe
2 abajo | la temprana, cuyo efecto sigue creciendo
:::

Promedia: $\tfrac12\bigl(a+c-b+a\bigr)=a+\tfrac{c-b}2$. **Queda probado (b).** Con $a=b=c$ queda $a$. **Queda probado (c).**
:::usa did a
Cada corchete es una doble resta.
:::
:::cuenta Con la tabla
La permitida da 2. La prohibida, $2-(6-2)=-2$. El promedio es 0, aunque los tres efectos son positivos.
:::

## Un ejemplo resuelto
**Solución.** Compara a cada grupo solo con quienes **todavía no** reciben o **nunca** recibieron, y calcula un efecto por grupo y año: $\text{ATT}(g,t)$. Agrega una manzana que nunca recibe, con 10, 11 y 12.

| Efecto | Cuenta | Da |
|---|---|---|
| Temprana, año 2 | $(13-10)-(11-10)$ | 2 |
| Temprana, año 3 | $(18-10)-(12-10)$ | 6 |
| Tardía, año 3 | $(14-11)-(12-11)$ | 2 |

La segunda fila, por partes:
:::anota
$$\n{1}{(18-10)}-\n{2}{(12-10)}=6$$
1 arriba | la temprana, desde antes de recibir
2 abajo | la que nunca recibe, en ese tiempo
:::

El promedio es 3.33. La regresión habitual, con esas mismas tres manzanas, da 2.

Después **eliges cómo promediar**: por año desde el programa, por grupo, por población. Es una decisión tuya y se puede explicar. La regresión la toma sin avisar, y puede usar pesos negativos.

:::nota Un caso peruano
Los programas rara vez empiezan el mismo día. Juntos entró a 70 distritos en 2005, a 251 más en 2006 y a 317 más en 2007.
:::

## Problemas
### Resultado con efecto creciente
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
:::anota
$$\n{1}{1}+\frac{\n{2}{3}-\n{3}{4}}{2}=0.5$$
1 abajo | la temprana, primer año
2 arriba | la tardía
3 arriba | la temprana, segundo año
:::
:::
### Efecto que vuelve negativa la regresión
La temprana tiene efecto 2 en su primer año y la tardía también. ¿Qué efecto debe tener la temprana en su segundo año para que la regresión dé −2?
:::respuesta 10
Correcto. Mientras más crece el efecto, más baja el coeficiente.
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
### Último año con comparación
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
Para comparar hace falta un distrito que todavía no recibe el programa. Los últimos entran en 2010, así que el último año con comparación es 2009.
:::
### Supuesto que ya no hace falta
Usas un método nuevo que evita las comparaciones prohibidas. ¿Qué supuesto ya no necesitas?
:::opciones
- Que el efecto sea constante :: Correcto. Debe ser igual para todos y en todo momento. Las tendencias paralelas y la falta de anticipación siguen haciendo falta.
- Tendencias paralelas :: La comparación sigue dependiendo de ese supuesto.
- Que no haya derrames :: Ningún método lo resuelve solo.
:::
:::pista
¿Qué falla en (b)?
:::
:::solución
La primera.
:::
### Efecto que disminuye
El efecto de la temprana baja de $a$ a $b<a$, y la tardía repite el primer año, $c=a$. ¿La regresión habitual da más o menos que el promedio de los tres?
:::pista
Compara $a+\tfrac{a-b}2$ con $\tfrac{2a+b}3$.
:::
:::solución
$\tfrac{3a-b}2-\tfrac{2a+b}3=\tfrac{5(a-b)}6>0$. Da más. La prohibida atribuye a la tardía lo que en realidad es la caída del efecto en la temprana.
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
:::anota
"El programa entró {1:por etapas} entre 2005 y 2007. Se estimó un efecto por cohorte y año, con distritos que aún no lo recibían como comparación, y se promedió {2:por años desde la entrada}."
1 arriba | en fechas distintas: por eso no va la regresión habitual
2 abajo | tú eliges cómo promediar, y lo dices
:::

## Dónde leerlo
- La sección 5 de la <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> trata la entrada por etapas.
- <a href="https://bettercarenetwork.org/sites/default/files/2026-01/peru_cash_transfer_punishment.pdf" target="_blank" rel="noreferrer">Juntos y el castigo físico</a> compara cuatro de estos métodos con la ENDES.

## Explícalo sin mirar
1. La tabla de seis números y las dos comparaciones.
1. Por qué un efecto que crece baja el resultado.
1. Qué corrigen los métodos nuevos y qué no.
1. Un programa peruano que haya entrado por etapas y a quién usarías para comparar.
