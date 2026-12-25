---
en: expected value
simbolos: ["E[X]", "E(X)", "μ", E]
alias: [valor esperado, esperanza matemática, insesgado, estimador insesgado, unbiased, linealidad, media, mean]
preguntas: ["¿A qué promedio llegaría si repito muchas veces?", "¿Qué quiere decir que un estimador es insesgado?"]
respuesta: Es el promedio de todos los resultados posibles, dando a cada uno el peso de su probabilidad.
formula: |
  $$\n{1}{E(X)}=\n{2}{\sum_{x}}{\n{3}{x\,}}{\n{4}{P(X=x)}}$$
  1 arriba | a dónde llegas en promedio
  2 abajo | recorre todo lo que puede salir
  3 arriba | un resultado
  4 abajo | qué tan seguido sale
  lee | multiplica cada resultado por su probabilidad y suma todo.
figura: casas-muestras
apuesta:
  p: "En el pueblo de cuatro casas haces las seis muestras posibles de dos y promedias los seis promedios. ¿Qué sale?"
  o: [El promedio verdadero exacto, Algo cercano al verdadero, Depende de cuánto gaste cada casa]
  x: "Sale exacto, gasten lo que gasten las casas. Una muestra suelta puede fallar, pero las fallas hacia arriba y hacia abajo se compensan."
confunde:
  - [varianzas, "**\"Insesgado quiere decir que el resultado está cerca del real.\"** Es falso. Los resultados de todas las muestras posibles promedian el valor real, y uno solo puede quedar lejos. Cuánto se alejan lo dice la varianza."]
  - [limite-central, "Insesgado habla de todas las muestras posibles del mismo tamaño. Los grandes números hablan de una sola muestra que crece."]
---
## Notación
La mayúscula es el número que todavía no sale. La minúscula, uno de los que pueden salir.
:::anota
$$P(\n{1}{\bar y}=\n{2}{5})=\n{3}{\tfrac26}$$
1 arriba | el promedio de la pareja que salga
2 abajo | un resultado posible
3 arriba | dos de las seis parejas dan 5
lee | la probabilidad de que el promedio salga 5 es dos sextos.
:::

- $X$ | **Una variable aleatoria.** Un número que depende del azar. | el promedio $\bar y$ de la pareja que salga
- $x$ | **Un valor posible de $X$.** | $3,4,5,6$ o $7$
- $P(X=x)$ | **La probabilidad de ese valor.** Todas suman 1. | $P(\bar y=5)=\tfrac26$
- $E(X)$ | **La esperanza.** Un número fijo, aunque $X$ no lo sea. | $5$
- $a,\;b$ | **Constantes.** No dependen del azar. | $\tfrac12$, un gasto $y_i$
- $Z_i$ | **La indicadora de inclusión.** Vale 1 si la unidad $i$ salió. | $E(Z_A)=\tfrac12$
- $Y$ | **Otra variable aleatoria** del mismo sorteo. |
- $\mathcal S$ | **La muestra,** las casas que salieron. $X(\mathcal S)$ es lo que vale $X$ con esa muestra. | $\{A,D\}$
- $y_i,\;N$ | **El gasto de la casa $i$** y cuántas casas hay. | $2,4,6,8$ y $4$
- $\bar y,\;n$ | **El promedio de la muestra** y cuántas casas tiene. | con $\{A,D\}$: $5$ y $2$
- $\bar y_{\mathcal U}$ | **El promedio de todas las casas.** | $5$

## Definición y supuestos
Si $X$ puede tomar los valores $x_1,x_2,\dots$, su esperanza es
:::anota
$$E(X)=\n{1}{\sum_{x}}{\n{2}{x\,}}{\n{3}{P(X=x)}}$$
1 abajo | suma, resultado por resultado
2 arriba | lo que sale
3 abajo | su peso: lo frecuente cuenta más
lee | multiplica cada resultado por su probabilidad y suma.
:::
Si todos los resultados pesan igual, es el promedio simple.

Un estimador es **insesgado** cuando su esperanza es justo lo que quieres saber. Si no, la diferencia es su **sesgo**:
:::anota
$$\n{1}{E(\bar y)}-\n{2}{\bar y_{\mathcal U}}$$
1 arriba | a dónde llega tu método, en promedio
2 abajo | el valor real
:::

Lo que sigue supone que:
1. Hay una cantidad finita de resultados. Es lo que pasa al sortear en una población real.
1. Todas las variables se calculan sobre el mismo sorteo.

No hace falta que las variables sean independientes.
:::casas
$$\begin{aligned}E(\bar y)&=3\cdot\tfrac16+4\cdot\tfrac16+5\cdot\tfrac26\\&\quad+6\cdot\tfrac16+7\cdot\tfrac16=5\end{aligned}$$
:::

## Teorema
Para dos variables aleatorias $X$ e $Y$ y dos constantes $a$ y $b$:
### a. Linealidad
:::anota
$$E(\n{1}{aX+bY})=\n{2}{a}E(X)+bE(Y)$$
1 abajo | dos cosas al azar, combinadas
2 arriba | un número fijo: sale tal cual
:::
### b. Esperanza de una indicadora
:::anota
$$\n{1}{E(Z)}=\n{2}{P(Z=1)}$$
1 arriba | el promedio de unos y ceros
2 abajo | la parte de unos
:::
### c. Media de una muestra aleatoria simple
:::anota
$$\n{1}{E(\bar y)}=\n{2}{\bar y_{\mathcal U}}$$
1 arriba | el promedio de todas las muestras posibles
2 abajo | el promedio de todas las casas
:::

## Demostración
**El plan.** Cuesta calcular la esperanza de una suma sin saber si $X$ e $Y$ se influyen. La salida es volver al sorteo. Cada muestra posible $\mathcal S$ tiene una probabilidad $P(\mathcal S)$, y una vez que sale, $X$ e $Y$ toman valores concretos, $X(\mathcal S)$ e $Y(\mathcal S)$. Al sumar muestra por muestra, las dos partes se separan solas. (c) aplica esa regla al promedio.

### 1. Suma sobre las muestras
:::anota
$$E(X)=\n{1}{\sum_{\mathcal S}}{\n{2}{X(\mathcal S)}}\,\n{3}{P(\mathcal S)}$$
1 abajo | ahora recorre muestras, no resultados
2 arriba | lo que da esa muestra
3 abajo | la probabilidad de que salga
:::
Si varias muestras dan el mismo $x$, sus probabilidades se juntan en $P(X=x)$. Agrupar los términos no cambia la suma.
:::usa contar-muestras
Qué muestras existen y cuánto pesa cada una.
:::
:::casas
A y D da 5, y B y C también. En la definición aparecen juntas como $5\cdot\tfrac26$; aquí, como $5\cdot\tfrac16+5\cdot\tfrac16$.
:::
### 2. Separación de la suma
:::anota
$$\begin{aligned}&E(aX+bY)\\[4pt]&\quad=\sum_{\mathcal S}\bigl[\n{1}{aX(\mathcal S)+bY(\mathcal S)}\bigr]P(\mathcal S)\\[16pt]&\quad=\n{2}{a\sum_{\mathcal S}X(\mathcal S)P(\mathcal S)}\\[4pt]&\qquad+b\sum_{\mathcal S}Y(\mathcal S)P(\mathcal S)\\[16pt]&\quad=a\n{3}{E(X)}+bE(Y)\end{aligned}$$
1 derecha | lo que vale la combinación en esa muestra
2 derecha | $a$ es igual en todas las muestras: sale
3 derecha | la suma del renglón de arriba
:::
En ningún momento hizo falta saber si $X$ e $Y$ se influyen. **Queda probado (a).** Con más de dos variables se repite el argumento.
:::usa sumatorias
Una constante sale de la suma y una suma de sumas se puede partir.
:::
:::casas
Sean $X=Z_A$ e $Y=Z_B$. Su suma vale 2 en una pareja, 1 en cuatro y 0 en una:
$$\tfrac16(2+4+0)=1=\tfrac12+\tfrac12$$
:::
### 3. Variable que vale 0 o 1
:::anota
$$E(Z)=\n{1}{1\cdot P(Z=1)}+\n{2}{0\cdot P(Z=0)}=P(Z=1)$$
1 arriba | las veces que sale
2 abajo | las que no, multiplicadas por cero
:::
**Queda probado (b).** Por eso una probabilidad se puede tratar como un promedio de ceros y unos.
:::casas
La casa A está en 3 de las 6 parejas: $E(Z_A)=\tfrac36$.
:::
### 4. Promedio de la muestra
Escribe $\bar y$ con las indicadoras. Cada $y_i$ es una constante, así que entra (a), y para $E(Z_i)$ entra (b):
:::anota
$$\begin{aligned}E(\bar y)&=E\Bigl(\n{1}{\frac1n\sum_{i=1}^{N}Z_iy_i}\Bigr)\\[16pt]&=\frac1n\sum_{i=1}^{N}y_i\,\n{2}{E(Z_i)}\\[16pt]&=\frac1n\sum_{i=1}^{N}y_i\cdot\n{3}{\frac nN}=\bar y_{\mathcal U}\end{aligned}$$
1 derecha | el promedio, escrito con etiquetas 0 o 1
2 derecha | lo único que cambia con el sorteo
3 derecha | la probabilidad de salir; las $n$ se cancelan
:::
**Queda probado (c).** El sorteo solo entró por $P(Z_i=1)=n/N$. Cualquier diseño que dé a todos esa misma probabilidad tiene una media insesgada.
:::usa sorteado
La media escrita con indicadoras y la probabilidad de salir, n/N.
:::
:::casas
$$\tfrac12\cdot\tfrac12(2+4+6+8)=5$$
:::

## Un ejemplo resuelto
Un sorteo municipal reparte vales entre 200 inscritos: 10 vales de 300 soles y 40 de 50 soles. Te inscribes. ¿Cuánto esperas recibir?

**Los valores y sus probabilidades.** 300 con probabilidad $10/200=0.05$; 50 con $40/200=0.2$; 0 con $0.75$.
:::anota
$$E(X)=\n{1}{300\cdot0.05}+\n{2}{50\cdot0.2}+\n{3}{0\cdot0.75}=\n{4}{25}$$
1 arriba | 10 de los 200 ganan 300
2 abajo | 40 de los 200 ganan 50
3 arriba | los demás, nada
4 abajo | soles por inscrito
:::
**El mismo resultado por otro camino.** Se reparten $10\cdot300+40\cdot50=5000$ soles entre 200 personas: 25 por persona. La esperanza es el promedio de la población de inscritos.
:::nota Límite de la esperanza
Nadie recibe 25 soles. La esperanza no es el resultado más probable, que aquí es 0. Es el promedio de todos los resultados.
:::

:::repite
- Inscritos | 200 | 200 | 100 | 500
- Vales grandes | 10 | 5 | 4 | 10
- Soles de cada uno | 300 | 200 | 100 | 500
- Vales chicos | 40 | 20 | 10 | 50
- Soles de cada vale chico | 50 | 30 | 30 | 80
- Aporte de los grandes :: soles por la probabilidad de recibirlos | 15 | 5 | 4 | [10]
- Aporte de los chicos :: la misma cuenta, con los vales chicos | 10 | 3 | [3] | [8]
- Esperanza :: la suma de los dos aportes | 25 | [8] | [7] | [18]
si Aporte de los grandes | 3000 | 1000 | 400 | 5000 | Son todos los soles de los vales grandes. Falta dividirlos entre los inscritos.
si Aporte de los chicos | 2000 | 600 | 300 | 4000 | Son todos los soles de los vales chicos. Falta dividirlos entre los inscritos.
si Esperanza | 12.50 | 4 | 3.50 | 9 | Dividiste entre dos. Cada aporte ya lleva su probabilidad, así que solo se suman.
:::

## Problemas
### Dado cargado
Un dado muestra el 6 con probabilidad 0.5 y cada uno de los otros números con 0.1. ¿Cuál es su esperanza?
:::respuesta 4.5
Correcto.
:::
:::si 3.5
Esa es la de un dado equilibrado. Aquí el 6 pesa más.
:::
:::si 3
Te falta sumar los otros cinco números: 0.1 × (1 + 2 + 3 + 4 + 5).
:::
:::pista
Multiplica cada número por su probabilidad y suma los seis productos.
:::
:::solución
:::anota
$$\n{1}{0.1}\,(1+2+3+4+5)+\n{2}{0.5\cdot6}=4.5$$
1 abajo | los cinco primeros pesan igual
2 arriba | el 6 pesa cinco veces más
:::
:::
### Suma de tres indicadoras
En una muestra aleatoria simple de 30 entre 120 personas, ¿cuál es la esperanza de $Z_1+Z_2+Z_3$?
:::respuesta 0.75
Correcto. No importó que las tres dependan entre sí.
:::
:::si 0.25
Esa es la de una sola persona. Aquí se suman tres.
:::
:::si 0.015625
Multiplicaste las tres probabilidades. Eso sería la probabilidad de que salieran las tres, y solo si fueran independientes.
:::
:::pista
Usa (a) con a = b = 1, y después (b).
:::
:::solución
$3\cdot\tfrac{30}{120}=0.75$. La linealidad no pide independencia.
:::
### Error de una muestra y sesgo
Entrevistas a 100 hogares sorteados y su promedio sale 3 soles por encima del de la ciudad. ¿Qué puedes decir del método?
:::opciones
- Nada todavía, es una sola muestra :: Correcto. Una muestra puede fallar aunque el método sea insesgado.
- Está sesgado hacia arriba :: Ese es el error de una muestra. El sesgo es el error promedio de todas.
- Es insesgado, porque 3 soles es poco :: El tamaño de una falla no dice si el método es insesgado.
:::
:::pista
¿Dónde aparece "una muestra" en la definición de esperanza?
:::
:::solución
Con una sola muestra no se puede juzgar el sesgo. Se demuestra con la teoría, como en el paso 4, o se revisa repitiendo muchas veces.
:::
### Promedio con pesos distintos
Un colega propone estimar la media con $\hat m=\sum_{i=1}^{n}c_iY_i$, donde las $Y_i$ son los $n$ datos en el orden en que salieron, cada uno con $E(Y_i)=\bar y_{\mathcal U}$. ¿Qué deben cumplir las constantes $c_i$ para que $\hat m$ sea insesgado? Demuéstralo.
:::pista
Aplica la linealidad y exige que el resultado sea $\bar y_{\mathcal U}$ sea cual sea ese número.
:::
:::solución
:::anota
$$E(\n{1}{\hat m})=\n{3}{\sum_{i=1}^{n}c_i}\n{2}{E(Y_i)}=\bar y_{\mathcal U}\sum_{i=1}^{n}c_i$$
1 arriba | el sombrero: calculado con tus datos
2 abajo | la esperanza de cada dato es el promedio real
3 arriba | tiene que valer 1
:::
Es igual a $\bar y_{\mathcal U}$ para cualquier población solo si $\sum c_i=1$. La media usa $c_i=1/n$, pero no es la única. Quedarse con el primer dato, $c_1=1$, también es insesgado. Lo que distingue a la media es que varía menos.
:::
### Esperanza de un producto
Encuentra en las cuatro casas un ejemplo de que $E(XY)$ puede ser distinto de $E(X)E(Y)$.
:::pista
Prueba con las indicadoras de dos casas.
:::
:::solución
Con $X=Z_A$ e $Y=Z_B$, el producto vale 1 solo si salen las dos: $E(Z_AZ_B)=\tfrac16$. En cambio, $E(Z_A)E(Z_B)=\tfrac14$. La diferencia, $-\tfrac1{12}$, es la [[covarianza|covarianza]].
:::

## Cuándo no vale
- **La esperanza de una raíz no es la raíz de la esperanza.** Por eso $s^2$ es insesgada y $s$ no. Lo mismo pasa con cocientes y logaritmos. Con un azar que da 0 o 4, mitad y mitad:
:::anota
$$\n{1}{E(\sqrt X)}=1\qquad\n{2}{\sqrt{E(X)}}=1.41$$
1 arriba | raíz de cada uno, 0 y 2, y promedias
2 abajo | promedias, 2, y sacas la raíz
:::
- **Insesgado no quiere decir preciso.** Quedarse con el primer entrevistado es insesgado y casi inútil.
- **Una esperanza no es una predicción para un caso.** Es un promedio sobre muchos.
- **Para decidir,** el promedio de muchas repeticiones puede no alcanzar: [[valor-esperado]].

## En R
```r
y <- c(2, 4, 6, 8)
medias <- combn(y, 2, mean)   # los seis promedios
medias                        # 3 4 5 5 6 7
mean(medias) == mean(y)       # TRUE
```

## Para el informe
:::anota
"La media muestral es un {1:estimador insesgado} bajo el diseño usado, una {2:muestra aleatoria simple sin reemplazo}."
1 arriba | no se inclina hacia un lado
2 abajo | por qué puedes decirlo: así se sorteó
:::

## De vuelta a Lohr
- @lohr(A.2): variables aleatorias, esperanza y sus propiedades.
- @lohr(2.2): el sesgo de un estimador, con todas las muestras posibles a la vista.
- @lohr(2.9): la misma demostración del paso 4, en su notación.

## Explícalo sin mirar
1. Por qué la esperanza de una indicadora es una probabilidad.
1. Por qué la linealidad no necesita independencia.
1. Qué diferencia hay entre el error de una muestra y el sesgo de un método.
1. Qué parte del sorteo usa la demostración de que la media es insesgada.
:::modelo Por qué la esperanza de una indicadora es una probabilidad.
Una indicadora solo vale 1 o 0. Vale 1 con probabilidad $p$ y 0 con probabilidad $1 - p$. Su esperanza es $1 \times p + 0 \times (1 - p)$, que es $p$.
- Solo hay dos valores posibles.
- Cada valor se multiplica por su probabilidad.
- El término del cero desaparece.
falta | Decir que la esperanza es el valor más probable. Con $p = 0.3$, la esperanza es 0.3 y la indicadora nunca vale eso.
:::
