---
en: difference in differences, DiD
simbolos: [DiD, ATT, DD]
alias: [diferencias en diferencias, dif en dif, doble diferencia, did, difference in differences, antes y después, línea de base, grupo de comparación, att, efecto en los tratados]
preguntas: ["Tengo antes y después en dos grupos, ¿cómo mido el efecto?", "¿Por qué no basta comparar antes y después?"]
respuesta: "Al cambio de quienes recibieron el programa le restas el cambio de quienes no. Ese segundo cambio sirve de contrafactual."
formula: |
  $$(\n{1}{\bar Y_{1,\text{desp}}-\bar Y_{1,\text{antes}}})-(\n{2}{\bar Y_{0,\text{desp}}-\bar Y_{0,\text{antes}}})$$
  1 arriba | cuánto cambiaron los que recibieron
  2 abajo | cuánto cambiaron los demás, sin programa
  lee | lo que cambió el grupo con programa menos lo que cambió el otro.
figura: did
calculadora: did
ejercicios: [c09-did-20]
apuesta:
  p: "En los distritos con programa el control de salud subió de 46 a 58 %. En los otros, de 50 a 55 %. ¿Cuánto aportó el programa?"
  o: [7 puntos, 12 puntos, 3 puntos]
  x: "12 es todo lo que subió. Los otros subieron 5 sin programa. Y 3 es comparar solo el final, cuando ya partían distintos."
confunde:
  - [sesgo-seleccion, "**\"Los dos grupos deben partir del mismo nivel.\"** Es falso. La diferencia de partida se resta. Lo que hace falta es que, sin el programa, los dos hubieran cambiado igual. Comparar solo después sí arrastra esa diferencia."]
  - [paralelas, "Esa es la condición que hace que esta resta sea un efecto."]
---
## Notación
Los dos números de abajo dicen quién y cuándo:
:::anota
$$\n{1}{\bar Y}_{\n{2}{1}\,\n{3}{0}}$$
1 arriba | la raya quiere decir promedio
2 abajo | el grupo: 1 es el que recibe
3 abajo | el momento: 0 es antes
:::

- $G_i$ | **Vale 1 si $i$ es del grupo que recibirá el programa.** |
- $t$ | **El momento:** 0 antes, 1 después. |
- $Y_{it}(0),\;Y_{it}(1)$ | **Lo que le pasaría en $t$** sin programa y con él. |
- $\bar Y_{gt}$ | **El promedio observado** del grupo $g$ en $t$. | $10,15$ y $12,14$
- $\text{ATT}$ | **El efecto en quienes lo recibieron,** después. | $3$
- $\text{DD}$ | **La doble resta.** | $(15-10)-(14-12)=3$
- $\sigma^2,\;n$ | **La varianza de cada medida** y cuántas personas hay por grupo. |
- $r$ | **La correlación entre las dos medidas** de una misma persona. |
- $\Delta$ | **Lo que habrían cambiado los dos grupos sin programa.** Se lee "delta". | $2$
- $\beta_0,\dots,\beta_3$ | **Los coeficientes de la regresión.** $\beta_3$ es la doble resta. | $12,-2,2,3$

## Definición y supuestos
:::anota
$$\text{ATT}=\n{1}{E}\bigl[\n{2}{Y_{i1}(1)}-\n{3}{Y_{i1}(0)}\mid \n{4}{G_i=1}\bigr]$$
1 abajo | el promedio de lo que sigue
2 arriba | lo que les pasó después, con programa
3 abajo | lo que les habría pasado sin él: nadie lo vio
4 arriba | solo quienes lo recibieron
lee | en promedio, cuánto cambió el programa a quienes lo recibieron.
:::

Se supone que:
1. **Tendencias paralelas.** Sin programa, los dos grupos habrían cambiado igual en promedio:
:::anota
$$\begin{aligned}&\n{1}{E[Y_{i1}(0)-Y_{i0}(0)\mid G=1]}\\&\quad=\n{2}{E[Y_{i1}(0)-Y_{i0}(0)\mid G=0]}\end{aligned}$$
1 arriba | lo que habría cambiado el grupo con programa
2 abajo | lo que cambió el otro: esto sí se ve
:::
1. **Nadie se anticipa.** Antes del programa, $Y_{i0}=Y_{i0}(0)$ también en el grupo 1.
1. El programa de unos no afecta a los otros.

**No** se supone que los grupos sean iguales. Pueden partir de lugares muy distintos.

## Teorema
### a. Doble resta y efecto
Bajo 1, 2 y 3, $E(\text{DD})=\text{ATT}$.
### b. Doble resta como interacción
En la regresión
:::anota
$$y=\n{1}{\beta_0}+\n{2}{\beta_1}G+\n{3}{\beta_2}t+\n{4}{\beta_3}\,G\,t$$
1 abajo | el grupo sin programa, antes
2 arriba | cuánto más tenía el otro, antes
3 abajo | cuánto cambió el grupo sin programa
4 arriba | cuánto más cambió el otro
:::
el coeficiente $\hat\beta_3$ es exactamente $\text{DD}$.
### c. Error estándar
Con $n$ personas por grupo, varianza $\sigma^2$ y correlación $r$ entre las dos medidas de cada persona:
:::anota
$$V(\text{DD})=\frac{\n{1}{4\sigma^2}}{\n{2}{n}}\,\n{3}{(1-r)}$$
1 arriba | cuatro promedios, cuatro errores
2 abajo | personas en cada grupo
3 abajo | baja si son las mismas personas
:::
Si encuestas a **otras personas** cada vez, $r=0$ y queda $4\sigma^2/n$.

## Demostración
**El plan.** El grupo con programa cambia por dos motivos: el programa y lo que habría pasado de todos modos. Para separarlos se suma y se resta su resultado sin programa. El segundo motivo es igual al cambio del otro grupo, y al restar se cancela. Después se comprueba que una regresión da ese mismo número, y se calcula su varianza.

### 1. Cambio del grupo con programa
En el grupo 1, el cambio esperado es $E[Y_{i1}(1)-Y_{i0}(0)\mid G=1]$, por el supuesto 2. Suma y resta $Y_{i1}(0)$:
:::anota
$$\begin{aligned}&\n{1}{E[Y_{i1}(1)-Y_{i1}(0)\mid G=1]}\\&\quad+\n{2}{E[Y_{i1}(0)-Y_{i0}(0)\mid G=1]}\end{aligned}$$
1 arriba | el ATT: con programa menos sin programa
2 abajo | lo que habría cambiado igual, sin programa
:::
:::usa contrafactual a
$Y_{i1}(0)$ existe para quien recibió el programa, aunque nadie lo haya visto.
:::
:::cuenta En el grupo 1
Subió 5, de 10 a 15. Son $3$ del programa más $2$ que habría subido igual.
:::
### 2. Resta del otro grupo
El cambio esperado del grupo 0 es $E[Y_{i1}(0)-Y_{i0}(0)\mid G=0]$. Por el supuesto 1 es igual al segundo término de arriba. Llama $\Delta$ a los dos:
:::anota
$$E(\text{DD})=\bigl(\text{ATT}+\n{1}{\Delta}\bigr)-\n{2}{\Delta}=\text{ATT}$$
1 arriba | lo que habría cambiado el grupo 1
2 abajo | lo que cambió el grupo 0: es igual y se cancela
:::
**Queda probado (a).**
:::cuenta Con los cuatro promedios
Sin programa, el grupo 1 habría pasado de 10 a 12. Pasó a 15. El efecto es 3.
:::
### 3. Coeficientes de la regresión
La regresión puede reproducir los cuatro promedios sin error: $\beta_0=\bar Y_{00}$, $\beta_1=\bar Y_{10}-\bar Y_{00}$, $\beta_2=\bar Y_{01}-\bar Y_{00}$, y lo que falta para $\bar Y_{11}$ es $\beta_3$. **Queda probado (b).**
:::usa interaccion
Con dos variables de sí o no, la interacción es una diferencia de diferencias.
:::
:::cuenta Con los cuatro promedios
$\beta_0=12$, $\beta_1=-2$, $\beta_2=2$ y $\beta_3=3$. Suman $12-2+2+3=15$.
:::
### 4. Varianza
Con personas distintas son cuatro promedios independientes, y cada uno aporta $\sigma^2/n$. Con las mismas personas, el cambio de cada una tiene varianza $2\sigma^2-2r\sigma^2$, y se restan dos promedios de cambios:
:::anota
$$V(\text{DD})=\n{1}{2}\cdot\frac{\n{2}{2\sigma^2(1-r)}}{\n{3}{n}}$$
1 abajo | dos grupos
2 arriba | lo que varía el cambio de una persona
3 abajo | personas por grupo
:::
**Queda probado (c).**
:::usa covarianza b
La varianza de una resta baja cuando las dos medidas tienen covarianza positiva.
:::
:::cuenta Con 100 personas por grupo
Si $\sigma=10$ y son personas distintas, $V=4\cdot100/100=4$ y el error es 2. Con las mismas personas y $r=0.75$, $V=1$ y el error es 1.
:::

## Un ejemplo resuelto
Control de salud al día, con 400 niños encuestados en cada casilla.

| | Antes | Después | Cambio |
|---|---|---|---|
| Con programa | 46 % | 58 % | 12 |
| Sin programa | 50 % | 55 % | 5 |

:::anota
$$\n{1}{(58-46)}-\n{2}{(55-50)}=\n{3}{7}$$
1 arriba | subió 12 donde hubo programa
2 abajo | subió 5 donde no hubo
3 arriba | puntos que aportó el programa
:::

**Error,** si son niños distintos: cada porcentaje tiene varianza $p(1-p)/400$, y las cuatro suman $0.00247$. La raíz es $5.0$ puntos.

:::anota
$$7\pm\n{1}{1.96}\cdot\n{2}{4.97}=\n{3}{-2.7\text{ a }16.7}$$
1 arriba | para acertar 95 de cada 100 veces
2 abajo | el error estándar, en puntos
3 arriba | el cero está dentro
:::

Con 1600 entrevistas todavía no se distingue de cero. **La doble resta es menos precisa:** cada resta suma varianza. Si se sortearon distritos, hay que agrupar por distrito y el intervalo es aún más ancho.

## Problemas
### Error estándar con las mismas personas
$\sigma=20$, 200 personas por grupo y una correlación de 0.6 entre sus dos medidas. ¿Cuál es el error estándar?
:::respuesta 1.789 0.01
Correcto. Con personas distintas sería 2.83.
:::
:::si 2.828 resta
Ese es con personas distintas cada vez.
:::
:::si 3.2 sin-raiz
Esa es la varianza.
:::
:::pista
$4\cdot400\cdot0.4/200$.
:::
:::solución
:::anota
$$\sqrt{\frac{4\cdot\n{1}{20^2}\cdot\n{2}{(1-0.6)}}{\n{3}{200}}}=\sqrt{3.2}=1.79$$
1 arriba | cuánto varían las personas, al cuadrado
2 arriba | lo que queda por ser las mismas
3 abajo | personas por grupo
:::
:::
### Valor contrafactual
Una zona pasa de 20 a 26 y otra, sin programa, de 18 a 21. ¿Cuánto habría valido la primera después, sin programa?
:::respuesta 23
Correcto. El efecto es 3.
:::
:::si 21
Ese es el valor de la otra zona. Lo que se comparte es el cambio, no el nivel.
:::
:::pista
A 20 súmale el cambio de la otra.
:::
:::solución
$20+3=23$.
:::
### Grupos con distinto nivel inicial
Los distritos con programa son mucho más pobres que los otros. ¿Invalida eso la comparación?
:::opciones
- No por sí solo: lo que importa es que hubieran cambiado igual :: Correcto. Pero si los pobres venían recuperándose más rápido, sí hay un problema.
- Sí, los grupos deben ser iguales al comienzo :: Eso haría falta para comparar solo después.
- No, la doble resta elimina cualquier diferencia :: Elimina las que no cambian con el tiempo.
:::
:::pista
Lee el supuesto 1: ¿habla de niveles o de cambios?
:::
:::solución
La primera.
:::
### Anticipación del programa
Las familias sabían que el programa venía y postergaron el control para recibir el bono. ¿Qué le pasa a la doble resta?
:::opciones
- Sale de más, porque el "antes" bajó por el propio programa :: Correcto. Parte de la subida es recuperar lo postergado.
- Sale de menos :: El punto de partida bajó, así que el cambio se ve mayor.
- Nada, porque el programa no había empezado :: Empezó a actuar cuando se supo.
:::
:::pista
¿Qué supuesto falla?
:::
:::solución
La primera. Ayuda tomar como "antes" un momento previo al anuncio.
:::
### Orden de las dos restas
Demuestra que restar primero entre grupos y después entre momentos da lo mismo. ¿Qué nombre tendría cada resta?
:::pista
Escribe las dos con los cuatro promedios.
:::
:::solución
$(\bar Y_{11}-\bar Y_{01})-(\bar Y_{10}-\bar Y_{00})$ tiene los mismos cuatro términos con los mismos signos. Es la diferencia después menos la diferencia antes: "la brecha se movió en 3". La segunda resta mide el sesgo de selección y lo quita, si no cambió.
:::
### Cálculo ajeno del efecto de un programa
El ahorro promedio de quienes recibieron un programa pasó de 30 a 42 soles. En el grupo sin programa pasó de 28 a 35. Una línea del cálculo tiene un error y las siguientes arrastran su resultado. ¿En cuál empieza?
:::calculo 3
- Cambio con programa | $42-30=12$
- Cambio sin programa | $35-28=7$
- Efecto del programa | $42-35=7$
- Efecto sobre el valor inicial | $7/30=23$ %
corrige | $12-7=5$ | Se restaron los niveles finales, y los grupos ya empezaban distintos. Se restan los cambios. El efecto es de 5 soles, 17 % del valor inicial.
:::
:::pista
¿Los dos grupos empezaban en el mismo nivel?
:::
:::solución
El error está en el efecto del programa. La diferencia final, 7, incluye los 2 soles que ya había al inicio. Con los cambios queda $12-7=5$, y $5/30=17$ %.
:::

## Cuándo no vale
- **Si los grupos no iban a cambiar igual.** Es lo que hay que defender. Mira [[paralelas|tendencias paralelas]].
- **Si el programa llegó en fechas distintas.** La regresión habitual puede dar un resultado muy equivocado. Mira [[prohibidas|comparaciones prohibidas]].
- **Con pocos grupos.** Dos distritos son dos datos, aunque encuestes a muchas personas en ellos.
- **Si en el lugar del programa ocurrió otra cosa en esas fechas.** Un grupo del mismo lugar que no podía recibirlo permite descontarla: ve [[triple-diferencia|triple diferencia]].
- **Si entre una ronda y otra cambió la gente,** la resta mezcla el efecto con ese cambio: ve [[cambio-composicion|cambio de composición]].

## En R
```r
d <- data.frame(g = c(1, 1, 0, 0), t = c(0, 1, 0, 1), y = c(10, 15, 12, 14))
coef(lm(y ~ g * t, d))["g:t"]                    # 3

library(estimatr)                                # con datos reales
lm_robust(y ~ g * t, data = base, clusters = distrito, weights = w)
```

## Para el informe
:::anota
"En los distritos con programa el control de salud creció {1:7 puntos porcentuales más} que en los de comparación (IC 95 %: {2:−2.7 a 16.7})."
1 arriba | la doble resta: 12 menos 5
2 abajo | incluye el cero: podría no haber efecto
:::

## Dónde leerlo
- La <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> empieza por este caso de dos por dos y construye el resto encima, en inglés.
- Un caso limeño: el <a href="https://docs.iza.org/dp12019.pdf" target="_blank" rel="noreferrer">Metropolitano y el empleo</a>, con la ENAHO.

## Explícalo sin mirar
1. Qué quita cada una de las dos restas.
1. Por qué los grupos pueden partir de niveles distintos.
1. Cuánto aumenta la varianza al restar dos veces.
1. Un programa que conozcas: quién sería el grupo de comparación.
