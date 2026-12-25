---
en: regression estimator, difference estimator
simbolos: ["ȳ_r", B, "ρ"]
alias: [estimador de regresión, estimador de diferencia, regression estimator, difference estimator, variable auxiliar, ajuste por regresión en muestreo]
preguntas: ["¿Cómo aprovecho un promedio que ya conozco?", "¿Cuándo uso regresión y no razón?", "¿Cuánto baja el error un dato del censo?"]
respuesta: "Corrige el promedio de tu muestra con un dato que conoces de toda la población. Si tu muestra salió con más de eso, le quita lo que corresponde."
formula: |
  $$\bar y_r=\n{1}{\bar y}+\n{2}{B}\,(\n{3}{\bar x_{\mathcal U}}-\n{4}{\bar x})$$
  1 abajo | lo que dio tu muestra
  2 arriba | cuánto cambia $y$ cuando $x$ sube uno
  3 abajo | el promedio real de $x$, del censo
  4 arriba | el que salió en tu muestra
  lee | el promedio de la muestra, más lo que le falta o le sobra de $x$, pasado a $y$ con la pendiente.
figura: estimador-regresion
apuesta:
  p: "Un dato del censo tiene una correlación de 0.8 con lo que mides. ¿Cuánto baja el error estándar si lo usas?"
  o: ["40 %", "80 %", "64 %"]
  x: "El error se multiplica por la raíz de $1-0.8^2=0.36$, que es 0.6."
confunde:
  - [razon, "**\"Si conozco un total, siempre divido y multiplico.\"** Es falso. La razón supone que la recta pasa por cero: sin personas no hay gasto. Si la recta empieza en otro punto, la regresión aprovecha mejor el mismo dato."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8 soles. Tienen 1, 2, 2 y 3 personas, y eso se sabe de todas.

- $x_i$ | **El dato que conoces de todos,** o al menos su promedio. | $1,2,2,3$
- $\bar x_{\mathcal U}$ | **Su promedio en toda la población.** | $2$
- $\bar x$ | **Su promedio en tu muestra.** |
- $B$ | **La pendiente:** cuánto sube el gasto por una persona más. | $3$
- $\bar y_r$ | **El promedio corregido.** |
- $\rho$ | **La correlación** entre $x$ e $y$ en la población. | $\sqrt{0.9}$

### Símbolos de fichas anteriores
- $S_y^2,\ S_x^2,\ S_{xy}$ | **Varianzas y covarianza** en la población. | $\tfrac{20}3,\ \tfrac23,\ 2$
- $n,\ N$ | **Tamaño de la muestra y de la población.** | $2$ y $4$
- $e_i$ | **Lo que la casa $i$ se aparta de la recta.** | $0,-1,1,0$

:::anota
$$B=\frac{S_{xy}}{S_x^2}=\frac{\n{1}{2}}{\n{2}{2/3}}=\n{3}{3}$$
1 arriba | cuánto suben juntas
2 abajo | cuánto varía el número de personas
3 arriba | soles por persona más
:::

## Definición y supuestos
La muestra es aleatoria simple. De $x$ se conoce el promedio real, por un censo o un registro. Se define
$$\bar y_r=\bar y+B(\bar x_{\mathcal U}-\bar x)$$

**No hace falta que la relación sea una recta perfecta.** El sorteo garantiza el resultado, y la recta solo decide cuánto se gana.

Tres casos con nombre propio:

- $B=1$ es el **estimador de diferencia**. Sirve si $x$ es la misma variable medida antes, como el gasto del año pasado.
- $B=\bar y/\bar x$ da la [[razon|razón]].
- $B$ calculada con la muestra es el **estimador de regresión**, el más usado.

## Teorema
### a. No se desvía, sea cual sea B
Si $B$ es un número fijo, elegido sin mirar la muestra:
:::anota
$$E(\bar y_r)=\n{1}{\bar y_{\mathcal U}}$$
1 abajo | también con una $B$ mal elegida
:::
### b. Su varianza
:::anota
$$V(\bar y_r)=\Bigl(1-\frac nN\Bigr)\frac{\n{1}{S_y^2-2BS_{xy}+B^2S_x^2}}n$$
1 arriba | la varianza de lo que se aparta de la recta
:::
### c. La mejor pendiente y lo que se gana
:::anota
$$B=\frac{S_{xy}}{S_x^2}\;\Rightarrow\;V(\bar y_r)=\n{1}{V(\bar y)}\,(\n{2}{1-\rho^2})$$
1 abajo | la que tenías sin usar $x$
2 arriba | lo que $x$ no explica
:::

## Demostración
**El plan.** $\bar y_r$ parece tener dos partes que cambian con el sorteo. En realidad es el promedio de una sola variable nueva, así que valen las fórmulas del promedio simple. Queda elegir la pendiente que la haga variar lo menos posible.

### 1. Una sola variable
Define $z_i=y_i-B(x_i-\bar x_{\mathcal U})$. Su promedio en la muestra es exactamente $\bar y_r$.
:::cuenta En las cuatro casas
Con $B=3$: $2-3(1-2)=5$, $4-0=4$, $6-0=6$ y $8-3(3-2)=5$.
:::
### 2. Su promedio en la población
Al promediar en toda la población, $x_i-\bar x_{\mathcal U}$ se cancela y queda $\bar y_{\mathcal U}$. El promedio de una muestra simple no se desvía del de la población. **Queda probado (a).**
:::usa esperanza ficha
El promedio de una muestra simple es insesgado.
:::
:::cuenta En las cuatro casas
$(5+4+6+5)/4=5$, el gasto promedio real. Con cualquier otra $B$ también da 5.
:::
### 3. La varianza
Es la del promedio de $z$: $(1-n/N)S_z^2/n$. Y $z$ es una resta, así que su varianza lleva las dos varianzas y la covarianza. **Queda probado (b).**
:::usa error-estandar
La varianza del promedio de una muestra simple.
:::
:::usa var-combinacion ficha
En la varianza de una resta, la covarianza entra con signo menos.
:::
:::cuenta En las cuatro casas
$\tfrac{20}3-2\cdot3\cdot2+9\cdot\tfrac23=\tfrac23$. Con dos casas: $(1-\tfrac24)\cdot\tfrac{2/3}2=0.167$. Sin corregir era 1.667.
:::
### 4. La mejor pendiente
Como función de $B$, lo de arriba es una parábola que abre hacia arriba. Completa el cuadrado:
:::anota
$$S_x^2\n{1}{\Bigl(B-\frac{S_{xy}}{S_x^2}\Bigr)^2}+\n{2}{S_y^2-\frac{S_{xy}^2}{S_x^2}}$$
1 abajo | nunca es negativo: el mínimo es cero
2 arriba | lo que queda cuando el cuadrado es cero
:::
El mínimo está en $B=S_{xy}/S_x^2$. Lo que queda es $S_y^2(1-\rho^2)$, porque $\rho^2=S_{xy}^2/(S_x^2S_y^2)$. **Queda probado (c).**
:::cuenta En las cuatro casas
$\rho^2=4/(\tfrac23\cdot\tfrac{20}3)=0.9$. Queda el 10 %: $0.1\cdot1.667=0.167$.
:::

## Un ejemplo resuelto
Son datos inventados. En 100 colegios sorteados, el gasto promedio en agua es de 48 soles por día y hay 290 alumnos en promedio. En toda la región, el promedio es de 300 alumnos. La pendiente es 0.15 soles por alumno.
:::anota
$$\bar y_r=48+\n{1}{0.15}\,(\n{2}{300-290})=\n{3}{49.5}$$
1 abajo | soles por un alumno más
2 arriba | a tu muestra le faltan 10
3 abajo | se sube 1.50
:::

**El error.** La desviación del gasto es 12, así que sin corregir el error es $12/\sqrt{100}=1.2$. La correlación es 0.8:
:::anota
$$1.2\cdot\sqrt{1-\n{1}{0.64}}=1.2\cdot0.6=\n{2}{0.72}$$
1 arriba | la correlación al cuadrado
2 abajo | como si hubieras visitado 278 colegios
:::

## Problemas
### Promedio corregido
El gasto promedio de la muestra es 60. El jefe de hogar tiene en promedio 42 años en tu muestra y 40 en el censo. El gasto sube 1.5 soles por año de edad. ¿Cuál es el promedio corregido?
:::respuesta 57
Correcto. Tu muestra salió algo mayor, y eso inflaba el gasto.
:::
:::si 63
Corregiste hacia el otro lado. Tu muestra tiene de más, así que se resta.
:::
:::si 120
Sumaste la pendiente por los 40 años del censo. Va la diferencia entre los dos promedios.
:::
:::pista
$40-42=-2$.
:::
:::solución
$$60+1.5\,(40-42)=57$$
:::
### Error corregido
La desviación de $y$ es 20 y hay 400 entrevistas en una población enorme. La correlación con el dato del censo es 0.6. ¿Cuál es el error estándar con el estimador de regresión?
:::respuesta 0.8
Correcto.
:::
:::si 1
Ese es el error sin usar el dato del censo.
:::
:::si 0.64 sin-raiz
Multiplicaste por $1-\rho^2$. Eso va con la varianza. Con el error va su raíz.
:::
:::pista
$20/\sqrt{400}=1$ y $1-0.36=0.64$.
:::
:::solución
$$1\cdot\sqrt{0.64}=0.8$$
:::
### Entrevistas que se ahorran
Haces 300 entrevistas y usas un dato con correlación de 0.5. ¿Cuántas entrevistas harían falta sin ese dato para el mismo error?
:::respuesta 400
Correcto. El dato vale por 100 entrevistas.
:::
:::si 600
Dividiste entre la correlación. Va $1-\rho^2$, que es 0.75.
:::
:::si 225
Multiplicaste. Sin el dato hacen falta más, no menos.
:::
:::pista
La varianza se multiplica por 0.75.
:::
:::solución
$$\frac{300}{1-0.25}=400$$
:::
### Dato antiguo
Tienes el promedio de alumnos por colegio de un censo de hace doce años. Desde entonces cerraron muchos colegios rurales. ¿Lo usas para corregir?
:::opciones
- No, porque la corrección llevaría tu resultado hacia una población que ya no existe :: Correcto. El teorema pide el promedio real de hoy.
- Sí, porque la correlación con el gasto sigue siendo alta :: La correlación decide cuánto baja la varianza. El error aquí está en el promedio con que comparas.
- Sí, porque cualquier $B$ es insesgada :: Eso vale si $\bar x_{\mathcal U}$ es el verdadero.
:::
:::pista
¿Qué dato de la fórmula sería incorrecto?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con $B$ calculada en la misma muestra** aparece un sesgo pequeño, que se vuelve despreciable con muestras grandes. Con menos de 30 casos se nota.
- **Si $x$ se midió distinto** en tu encuesta y en el censo, la diferencia entre los dos promedios es de preguntas y no de personas.
- **Con varios datos conocidos a la vez** se usa la [[calibracion|calibración]], que hace lo mismo cambiando los pesos.
- **Una $x$ con poca correlación** casi no ayuda: con 0.3, el error baja 5 %.

## En R
```r
y <- c(2, 4, 6, 8); x <- c(1, 2, 2, 3); B <- cov(x, y) / var(x)
m <- combn(4, 2)
r <- apply(m, 2, \(s) mean(y[s]) + B * (mean(x) - mean(x[s])))
c(B = B, promedio = mean(r), varianza = round(mean((r - 5)^2), 3))    # 3 5 0.167
round(1.2 * sqrt(1 - .8^2), 2)                                        # 0.72
# con una base: survey::svyglm() y predict(), o calibrate(d, ~x, totales)
```

## Para el informe
:::anota
"El gasto promedio es de 49.5 soles por día, {1:ajustado al promedio de alumnos del censo escolar}. {2:El error estándar baja de 1.2 a 0.72}."
1 arriba | qué dato y de dónde sale
2 abajo | lo que se ganó
:::

## Dónde leerlo
- @lohr(4.1) trata la razón y @lohr(4.2), la regresión.
- <a href="https://math.umd.edu/~slud/s440/RegressionF25.pdf" target="_blank" rel="noreferrer">Slud, notas de la Universidad de Maryland (2025)</a>, abiertas y en inglés. Muestran qué cambia cuando la pendiente se calcula con la misma muestra.

## Explícalo sin mirar
1. Qué se corrige y con qué dato.
1. Por qué no se desvía aunque la pendiente esté mal.
1. De qué depende cuánto baja el error.
1. En qué se diferencia de la razón.
:::modelo Por qué no se desvía aunque la pendiente esté mal.
Lo que se suma es la pendiente por la diferencia entre el promedio real de $x$ y el de la muestra. Esa diferencia es a veces positiva y a veces negativa, y en promedio, sobre todas las muestras, es cero. Multiplicarla por cualquier número fijo sigue dando cero.
- La corrección vale cero en promedio.
- La pendiente decide la varianza.
falta | Decir que la pendiente tiene que ser fija. Si se calcula con la misma muestra, queda un sesgo pequeño.
:::
