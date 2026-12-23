---
en: difference in differences, DiD
simbolos: [DiD, ATT, DD]
alias: [diferencias en diferencias, dif en dif, doble diferencia, did, difference in differences, antes y después, línea de base, grupo de comparación, att, efecto en los tratados]
preguntas: ["Tengo antes y después en dos grupos, ¿cómo mido el efecto?", "¿Por qué no basta comparar antes y después?"]
respuesta: "Al cambio de quienes recibieron el programa le restas el cambio de quienes no. Ese segundo cambio hace de contrafactual."
formula: '(\bar Y_{1,\text{desp}}-\bar Y_{1,\text{antes}})-(\bar Y_{0,\text{desp}}-\bar Y_{0,\text{antes}})'
figura: did
calculadora: did
ejercicios: [c09-did-20]
apuesta:
  p: "En los distritos con programa el control de salud subió de 46 a 58 %. En los otros, de 50 a 55 %. ¿Cuánto aportó el programa?"
  o: [7 puntos, 12 puntos, 3 puntos]
  x: "12 es todo lo que subió. Los otros subieron 5 sin programa. Y 3 es comparar solo el final, cuando ya partían distintos."
confunde:
  - [sesgo-seleccion, "Comparar solo después arrastra la diferencia de partida. Aquí se resta."]
  - [paralelas, "Esa es la condición que hace que esta resta sea un efecto."]
---
## Notación
- $G_i$ | **Vale 1 si $i$ es del grupo que recibirá el programa.** |
- $t$ | **El momento:** 0 antes, 1 después. |
- $Y_{it}(0),\;Y_{it}(1)$ | **Lo que le pasaría en $t$** sin programa y con él. |
- $\bar Y_{gt}$ | **El promedio observado** del grupo $g$ en $t$. | $10,15$ y $12,14$
- $\text{ATT}$ | **El efecto en quienes lo recibieron,** después. | $3$
- $\text{DD}$ | **La doble resta.** | $(15-10)-(14-12)=3$

## Definición y supuestos
$$\text{ATT}=E\bigl[Y_{i1}(1)-Y_{i1}(0)\mid G_i=1\bigr]$$

Se supone que:
1. **Tendencias paralelas.** Sin programa, los dos grupos habrían cambiado igual en promedio:
$$\begin{aligned}&E[Y_{i1}(0)-Y_{i0}(0)\mid G=1]\\&\quad=E[Y_{i1}(0)-Y_{i0}(0)\mid G=0]\end{aligned}$$
1. **Nadie se anticipa.** Antes del programa, $Y_{i0}=Y_{i0}(0)$ también en el grupo 1.
1. El programa de unos no afecta a los otros.

**No** se supone que los grupos sean iguales. Pueden partir de lugares muy distintos.

## Teorema
### a. La doble resta es el efecto
Bajo 1, 2 y 3, $E(\text{DD})=\text{ATT}$.
### b. Es una interacción
En la regresión
$$y=\beta_0+\beta_1G+\beta_2t+\beta_3\,G\,t$$
el coeficiente $\hat\beta_3$ es exactamente $\text{DD}$.
### c. Su error estándar
Con $n$ personas por grupo y varianza $\sigma^2$, si son **otras personas** cada vez, $V(\text{DD})=\dfrac{4\sigma^2}n$. Si son **las mismas**, con correlación $r$ entre sus dos medidas, es $\dfrac{4\sigma^2(1-r)}n$.

## Demostración
### 1. Sumar y restar lo que no se ve
En el grupo 1, el cambio esperado es $E[Y_{i1}(1)-Y_{i0}(0)\mid G=1]$, por el supuesto 2. Suma y resta $Y_{i1}(0)$:
$$\begin{aligned}&\underbrace{E[Y_{i1}(1)-Y_{i1}(0)\mid G=1]}_{\text{ATT}}\\&\quad+\underbrace{E[Y_{i1}(0)-Y_{i0}(0)\mid G=1]}_{\text{lo que habría cambiado igual}}\end{aligned}$$
:::usa contrafactual
$Y_{i1}(0)$ existe para quien recibió el programa, aunque nadie lo haya visto.
:::
### 2. Restar el otro grupo
El cambio esperado del grupo 0 es $E[Y_{i1}(0)-Y_{i0}(0)\mid G=0]$. Por el supuesto 1 es igual al segundo término de arriba. Al restar, se cancela. **Queda probado (a).**
:::cuenta Con los cuatro promedios
Sin programa, el grupo 1 habría pasado de 10 a 12. Pasó a 15. El efecto es 3.
:::
### 3. Cuatro promedios, cuatro coeficientes
La regresión puede calzar los cuatro promedios sin error: $\beta_0=\bar Y_{00}$, $\beta_1=\bar Y_{10}-\bar Y_{00}$, $\beta_2=\bar Y_{01}-\bar Y_{00}$, y lo que falta para $\bar Y_{11}$ es $\beta_3$. **Queda probado (b).**
:::usa interaccion
Con dos variables de sí o no, la interacción es una diferencia de diferencias.
:::
### 4. La varianza
Con personas distintas son cuatro promedios independientes, y cada uno aporta $\sigma^2/n$. Con las mismas personas, el cambio de cada una tiene varianza $2\sigma^2-2r\sigma^2$, y se restan dos promedios de cambios: $2\cdot\tfrac{2\sigma^2(1-r)}n$. **Queda probado (c).**
:::usa covarianza
La varianza de una resta baja cuando las dos cosas van juntas.
:::

## Un ejemplo resuelto
Control de salud al día, con 400 niños encuestados en cada casilla.

| | Antes | Después | Cambio |
|---|---|---|---|
| Con programa | 46 % | 58 % | 12 |
| Sin programa | 50 % | 55 % | 5 |

**Efecto:** $12-5=7$ puntos.

**Error,** si son niños distintos: cada porcentaje tiene varianza $p(1-p)/400$, y las cuatro suman $0.00247$. La raíz es $5.0$ puntos.

**Intervalo:** $7\pm9.7$, de −2.7 a 16.7. Con 1600 encuestas todavía no se distingue de cero. **Restar dos veces cuesta:** cada resta suma varianza. Si se sortearon distritos, hay que agrupar por distrito y el intervalo es aún más ancho.

## Problemas
### Las mismas personas
$\sigma=20$, 200 personas por grupo y una correlación de 0.6 entre sus dos medidas. ¿Cuál es el error estándar?
:::respuesta 1.789 0.01
Correcto. Con personas distintas sería 2.83.
:::
:::si 2.828
Ese es con personas distintas cada vez.
:::
:::si 3.2
Esa es la varianza.
:::
:::pista
$4\cdot400\cdot0.4/200$.
:::
:::solución
$\sqrt{3.2}=1.79$.
:::
### Lo que habría pasado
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
### ¿Qué hace falta?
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
### Se anticiparon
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
### La cuenta no depende del orden
Demuestra que restar primero entre grupos y después entre momentos da lo mismo. ¿Qué nombre tendría cada resta?
:::pista
Escribe las dos con los cuatro promedios.
:::
:::solución
$(\bar Y_{11}-\bar Y_{01})-(\bar Y_{10}-\bar Y_{00})$ tiene los mismos cuatro términos con los mismos signos. Es la diferencia después menos la diferencia antes: "la brecha se movió en 3". La segunda resta mide el sesgo de selección y lo quita, si no cambió.
:::

## Cuándo no vale
- **Si los grupos no iban a cambiar igual.** Es lo que hay que defender. Mira [[paralelas|tendencias paralelas]].
- **Si el programa llegó en fechas distintas.** La regresión habitual puede dar cualquier cosa. Mira [[prohibidas|comparaciones prohibidas]].
- **Con pocos grupos.** Dos distritos son dos datos, por más personas que encuestes en ellos.

## En R
```r
d <- data.frame(g = c(1, 1, 0, 0), t = c(0, 1, 0, 1), y = c(10, 15, 12, 14))
coef(lm(y ~ g * t, d))["g:t"]                    # 3

library(estimatr)                                # con datos reales
lm_robust(y ~ g * t, data = base, clusters = distrito, weights = w)
```

## Para el informe
"En los distritos con programa el control de salud creció 7 puntos porcentuales más que en los de comparación (IC 95 %: −2.7 a 16.7)."

## Dónde leerlo
- La <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> empieza por este caso de dos por dos y construye el resto encima, en inglés.
- Un caso limeño: el <a href="https://docs.iza.org/dp12019.pdf" target="_blank" rel="noreferrer">Metropolitano y el empleo</a>, con la ENAHO.

## Explícalo sin mirar
1. Qué quita cada una de las dos restas.
1. Por qué los grupos pueden partir de niveles distintos.
1. Cuánto cuesta restar dos veces.
1. Un programa que conozcas: quién sería el grupo de comparación.
