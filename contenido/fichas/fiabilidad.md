---
en: reliability, attenuation, Cronbach's alpha
simbolos: ["α", "r"]
alias: [confiabilidad, alfa de Cronbach, alpha, cronbach, error de medición, atenuación, attenuation, spearman-brown, consistencia interna, test-retest, medir con ruido]
preguntas: ["¿Qué mide el alfa de Cronbach?", "¿Cuántas preguntas necesita una escala?", "¿Por qué mis correlaciones salen tan bajas?"]
respuesta: "Es la parte de la variación de tu medida que es señal y no ruido. Con poca fiabilidad, las relaciones se ven más débiles de lo que son."
formula: |
  $$\n{1}{r}=\frac{\n{2}{V(T)}}{\n{3}{V(T)+V(E)}}$$
  1 arriba | entre 0 y 1: qué parte es señal
  2 arriba | lo que distingue a las personas, sin el ruido
  3 abajo | todo lo que varían las respuestas: valor verdadero más ruido
  lee | de todo lo que varían las respuestas, qué parte se debe al valor verdadero.
figura: fiabilidad
calculadora: fiabilidad
apuesta:
  p: "Dos cosas tienen una correlación real de 0.60. Mides cada una con una fiabilidad de 0.50. ¿Qué correlación verás?"
  o: ["0.30", "0.60", "0.42"]
  x: "Se multiplica por la raíz del producto de las fiabilidades: $0.60\\cdot\\sqrt{0.5\\cdot0.5}=0.30$. El ruido la reduce a la mitad."
confunde:
  - [validez, "**\"Si el alfa es alto, la escala mide lo que dice.\"** Es falso. Un alfa alto indica que las respuestas a las preguntas se parecen entre sí. Que midan el concepto es otra propiedad, la validez, y se argumenta aparte."]
  - [icc, "La cuenta es la misma: preguntas dentro de una persona, en vez de vecinos dentro de una manzana."]
---
## Notación
:::anota
$$\n{1}{X}=\n{2}{T}+\n{3}{E}$$
1 arriba | lo que contesta
2 abajo | su valor verdadero
3 arriba | el ruido de ese día
:::

- $T$ | **El valor verdadero** de la persona en lo que mides. Nunca se ve. | varianza $4$
- $E$ | **El ruido de una medición:** el día, el ánimo, una distracción. | varianza $6$
- $X=T+E$ | **Lo que contesta.** | varianza $10$
- $r=V(T)/V(X)$ | **Fiabilidad.** | $0.4$
- $X,\;X'$ | **Dos mediciones de lo mismo,** con ruidos distintos. |
- $k$ | **Cuántas preguntas** promedias. | $4$
- $\alpha$ | **Alfa de Cronbach,** calculada con las respuestas. | $0.73$
- $X,\;Y$ | **Dos variables medidas,** cada una con su ruido. | dos índices
- $T_x,\;T_y$ | **Sus valores verdaderos.** |
- $r_x,\;r_y$ | **La fiabilidad de cada una.** |

## Definición y supuestos
**Modelo clásico de medición.** $X=T+E$, donde:
1. El ruido tiene promedio cero. Si no, además hay sesgo.
1. El ruido no se relaciona con el valor verdadero.
1. Los ruidos de dos mediciones, o de dos variables, no se relacionan entre sí.

**Medidas paralelas** son las que comparten el mismo $T$ y tienen la misma varianza de ruido. (a) y (c) las suponen.

## Teorema
### a. Correlación entre dos mediciones
:::anota
$$\operatorname{Corr}(\n{1}{X,X'})=\frac{\n{2}{V(T)}}{V(X)}=r$$
1 abajo | la misma pregunta, hecha dos veces
2 arriba | lo único que se repite
:::

### b. Atenuación de las correlaciones
:::anota
$$\begin{aligned}\;\n{1}{\operatorname{Corr}(X,Y)}&=\,\n{2}{\operatorname{Corr}(T_x,T_y)}\\[6pt]&\quad\cdot\n{3}{\sqrt{r_xr_y}}\end{aligned}$$
1 arriba | la que ves en tu tabla
2 arriba | la verdadera, sin ruido
3 abajo | menor que 1: la reduce
:::

### c. Fiabilidad de un promedio de $k$ preguntas
:::anota
$$r_k=\frac{\n{1}{k\,r}}{1+\n{2}{(k-1)\,r}}$$
1 arriba | más preguntas, más señal
2 abajo | por esto nunca pasa de 1
:::

## Demostración
**El plan.** La parte verdadera, $T$, no se ve. Pero el ruido de una medición no se relaciona con nada, así que al cruzar dos mediciones desaparece y queda $T$. Esa idea se usa con una pregunta repetida, luego con dos variables y al final con $k$ preguntas.

### 1. Covarianza entre dos mediciones
:::anota
$$\begin{aligned}\operatorname{Cov}(X,X')&=\,\n{1}{\operatorname{Cov}(T,T)}+\operatorname{Cov}(T,E')\\[6pt]&\quad+\,\n{2}{\operatorname{Cov}(E,T)+\operatorname{Cov}(E,E')}\end{aligned}$$
1 arriba | lo verdadero consigo mismo: es $V(T)$
2 abajo | cero, igual que la de arriba: el ruido no sigue a nada
:::

Queda $V(T)$. Divide entre $V(X)$, que es la varianza de las dos. **Queda probado (a).**
:::usa covarianza ficha
La covarianza se reparte entre los sumandos.
:::
:::cuenta Varianzas de 6 y 4
Si la parte verdadera tiene varianza 6 y el ruido 4, $V(X)=10$. La covarianza entre las dos mediciones es 6, y la correlación, $6/10=0.60$.
:::
:::nota Estimación de la fiabilidad
$T$ no se ve, pero la correlación entre dos mediciones sí.
:::
### 2. Dos variables
Igual que antes, $\operatorname{Cov}(X,Y)=\operatorname{Cov}(T_x,T_y)$. Lo que cambia es el denominador:
:::anota
$$\operatorname{Corr}(X,Y)=\n{1}{\frac{\operatorname{Cov}(T_x,T_y)}{\sqrt{V(T_x)V(T_y)}}}\;\n{2}{\sqrt{r_xr_y}}$$
1 arriba | la correlación verdadera
2 abajo | sale de $V(X)=V(T_x)/r_x$, una vez por variable
:::

**Queda probado (b).**
:::cuenta Con los números de la apuesta
$0.60\cdot\sqrt{0.25}=0.30$.
:::
### 3. El promedio de $k$ preguntas
La parte verdadera no cambia: su varianza sigue siendo $V(T)$. El ruido promedia y su varianza queda en $V(E)/k$. Con $V(X)=1$, $V(T)=r$ y $V(E)=1-r$:
:::anota
$$r_k=\frac{\n{1}{r}}{r+\n{2}{\frac{1-r}k}}=\n{3}{\frac{kr}{1+(k-1)r}}$$
1 arriba | lo verdadero no cambia
2 abajo | el ruido se reparte entre las $k$ preguntas
3 arriba | lo mismo, multiplicado por $k$ arriba y abajo
:::

**Queda probado (c).**
:::usa error-estandar b
Promediar $k$ ruidos independientes divide la varianza entre $k$.
:::
:::cuenta De una pregunta a dos
Con $r=0.40$ y $k=2$: $\dfrac{2\cdot0.40}{1+1\cdot0.40}=\dfrac{0.8}{1.4}=0.57$.
:::
:::nota Relación con el efecto de diseño
$1+(k-1)r$ es el efecto de diseño. Allá el parecido reducía la información, porque querías gente distinta. Aquí ayuda, porque quieres preguntas que midan lo mismo.
:::

## Un ejemplo resuelto
Cuatro preguntas sobre confianza en la policía tienen correlación de 0.40 entre sí.

:::anota
$$r_4=\frac{\n{1}{4}\cdot0.40}{1+\n{2}{3}\cdot0.40}=\frac{1.6}{2.2}=\n{3}{0.73}$$
1 arriba | cuatro preguntas
2 abajo | las otras tres
3 arriba | de 0.40 a 0.73 solo por promediar
:::

**El alfa de Cronbach** llega al mismo número desde las varianzas:
:::anota
$$\alpha=\n{1}{\frac k{k-1}}\Bigl(1-\frac{\n{2}{\sum_jV(X_j)}}{\n{3}{V(\sum_jX_j)}}\Bigr)$$
1 abajo | un ajuste: con cuatro preguntas, $4/3$
2 arriba | cada pregunta por su lado
3 abajo | la suma: varía más si las preguntas van juntas
:::

Con cuatro preguntas de varianza 1, la suma tiene varianza $4+12\cdot0.40=8.8$, y $\alpha=\tfrac43(1-\tfrac4{8.8})=0.73$. Cuando las preguntas no son paralelas, alfa queda por debajo de la fiabilidad o igual, siempre que los ruidos no se relacionen. Eso se enuncia sin demostrar.

:::nota Valores de referencia
El "más de 0.70" que se cita a menudo es una convención. Para comparar promedios de grupos grandes basta con menos. Para decidir sobre una persona, 0.70 es poco.
:::

## Problemas
### Cálculo del alfa
Tres preguntas tienen varianza 1 y covarianza 0.5 entre cada par. ¿Cuánto vale alfa?
:::respuesta 0.75
Correcto.
:::
:::si 0.5 n-menos-1
Falta el factor $\tfrac k{k-1}$, que es 1.5.
:::
:::pista
La varianza de la suma es $3+6\cdot0.5=6$.
:::
:::solución
$1.5\,(1-\tfrac36)=0.75$. Con (c): $\tfrac{1.5}{1+1}=0.75$.
:::
### Número de preguntas
Una pregunta sola tiene fiabilidad de 0.30. ¿Cuántas parecidas hacen falta para llegar a 0.75?
:::respuesta 7
Correcto.
:::
:::si 2.5
La fiabilidad no crece en proporción al número de preguntas.
:::
:::pista
Despeja $k$: $k=\dfrac{r_k(1-r)}{r(1-r_k)}$.
:::
:::solución
$\dfrac{0.75\cdot0.70}{0.30\cdot0.25}=7$.
:::
### Corrección por atenuación
Ves una correlación de 0.28 entre dos índices con fiabilidades de 0.70 y 0.80. ¿Cuál sería sin ruido, según el modelo?
:::respuesta 0.374 0.004
Correcto.
:::
:::si 0.21
Multiplicaste. Para deshacer el ruido se divide.
:::
:::si 0.5
Dividiste entre el producto. Va su raíz.
:::
:::pista
El ruido achica la correlación. Al quitarlo tiene que salir más grande.
:::
:::pista
$0.28/\sqrt{0.56}$.
:::
:::solución
:::anota
$$\frac{\n{1}{0.28}}{\n{2}{\sqrt{0.70\cdot0.80}}}=\frac{0.28}{0.748}=0.374$$
1 arriba | la que viste
2 abajo | cuánto la redujo el ruido
:::

Sirve como orientación. Como estimación tiene su propio error, porque las fiabilidades también se estiman.
:::
### Una pregunta escrita al revés
Alfa sale 0.15 en una escala de cinco preguntas. Cuatro están escritas en positivo ("confío en...") y una en negativo ("desconfío de..."). ¿Qué haces primero?
:::opciones
- Invertir la pregunta negativa :: Correcto. Con el código al revés, su covarianza con las demás es negativa y baja el alfa.
- Borrar las preguntas hasta que suba :: Puede quedarte una escala que mide otra cosa.
- Agregar más entrevistas :: Alfa no depende del número de personas, salvo por su propio error.
:::
:::pista
¿Qué signo tienen las covarianzas de esa pregunta?
:::
:::solución
La primera.
:::
### Ruido en la variable explicativa
En una recta que predice $Y$ con $X=T+E$, la pendiente es $\operatorname{Cov}(X,Y)/V(X)$. Muestra que queda multiplicada por la fiabilidad de $X$. ¿Y si el ruido está solo en $Y$?
:::pista
Reemplaza $\operatorname{Cov}(X,Y)=\operatorname{Cov}(T,Y)$.
:::
:::solución
:::anota
$$\frac{\operatorname{Cov}(T,Y)}{V(X)}=\n{1}{\frac{\operatorname{Cov}(T,Y)}{V(T)}}\cdot\n{2}{\frac{V(T)}{V(X)}}=\beta\,r$$
1 arriba | la pendiente verdadera
2 abajo | la fiabilidad de $X$
:::

La pendiente se acerca a cero. Si el ruido está solo en $Y$, el numerador y el denominador no cambian: la pendiente queda igual y solo crece su error estándar.
:::

## Cuándo no vale
- **Alfa alto no prueba que la escala mida una sola cosa.** Con muchas preguntas sube, aunque midan dos temas. Para eso está el [[factorial|análisis factorial]].
- **Alfa alto no dice qué mide.** Eso es [[validez|validez]].
- **Si el ruido se repite entre preguntas,** por ejemplo por contestar siempre "de acuerdo", alfa sale más alto de lo debido.
- **Si quien pone el dato es una persona que clasifica respuestas,** se mide el [[kappa|acuerdo entre codificadores]].
- **Para saber si una persona cambió,** la fiabilidad se convierte en puntos: [[cambio-detectable]]. Y en un índice de carencias el alfa no corresponde: [[indice-escala]].
- **En una regresión** el error de la variable explicativa achica su pendiente: [[error-en-x]].
- **Si el alfa sale muy bajo,** primero se busca una pregunta escrita al revés: [[caso-escala]].
- **Un solo número junta todos los errores.** Para saber si vienen de quien corrige, de la tarea o del día, se separan: [[generalizabilidad]].

## En R
```r
sb <- function(r, k) k * r / (1 + (k - 1) * r)
sb(0.40, 4)                    # 0.727

alfa <- function(X) {          # X: una columna por pregunta
  k <- ncol(X); V <- cov(X)
  k / (k - 1) * (1 - sum(diag(V)) / sum(V))
}
V <- matrix(.4, 4, 4); diag(V) <- 1
4 / 3 * (1 - sum(diag(V)) / sum(V))    # 0.727
```

## Para el informe
:::anota
"El índice promedia cuatro preguntas de 1 a 5 ({1:alfa de Cronbach = 0.73}). {2:Una pregunta se invirtió} antes de promediar."
1 arriba | van juntas; no dice qué miden
2 abajo | estaba escrita al revés
:::

## Dónde leerlo
@lohr(16.3) trata el error de medición en encuestas.

## Explícalo sin mirar
1. Por qué dos mediciones muestran la fiabilidad si el valor verdadero no se ve.
1. Qué le hace el ruido a una correlación.
1. Por qué más preguntas parecidas dan una medida mejor.
1. Qué no dice un alfa alto.
