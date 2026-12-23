---
en: Rao-Scott test
simbolos: ["δ", "F"]
alias: [Rao-Scott, rao scott, ji cuadrado corregido, chi cuadrado con encuestas, chi cuadrado corregido, chi cuadrado por conglomerados, svychisq, design-based chi-square, corrección de segundo orden]
preguntas: ["¿Puedo usar chi cuadrado si encuesté aulas completas?", "¿Por qué comparar por turno es más riesgoso que por sexo?", "¿Qué hace svychisq?"]
respuesta: "Es la chi cuadrado de siempre, dividida entre lo que tu muestra perdió o ganó por encuestar grupos enteros."
formula: 'X^2_{\text{RS}}=\frac{X^2}\delta,\qquad\delta=\frac{V_{\text{diseño}}(d)}{V_{\text{suelta}}(d)}'
figura: rao-scott
apuesta:
  p: "Dos tablas idénticas, con los mismos 200 alumnos de 10 aulas: 60 % contra 40 %. Una compara turnos, con cinco aulas en cada uno. La otra, mujeres y varones de las mismas aulas. ¿En cuál le crees más a la diferencia?"
  o: [En la de sexo, En la de turno, Igual en las dos]
  x: "Cada aula tiene mujeres y varones, y lo raro de esa aula afecta a los dos por igual. Por turno, dos aulas entusiastas bastan para inventar una diferencia."
confunde:
  - [ji, "Es la prueba de partida, para personas sorteadas una por una."]
  - [deff, "El divisor es un efecto de diseño, pero de la diferencia entre grupos y no de un porcentaje."]
---
## Notación
Diez aulas de 20 alumnos. Dicen que sí 60 de 100 en un grupo y 40 de 100 en el otro.
- $p_1,\;p_2$ | **El porcentaje de cada grupo.** | $0.60$ y $0.40$
- $n_1,\;n_2$ | **Cuántas personas hay en cada uno.** | $100$ y $100$
- $d=p_1-p_2$ | **La diferencia.** | $0.20$
- $p$ | **El porcentaje de los dos juntos.** | $0.50$
- $X^2$ | **La chi cuadrado común.** | $8.00$
- $V_{\text{suelta}}$ | **La varianza de $d$ si las personas fueran sueltas.** | $0.0048$
- $V_{\text{diseño}}$ | **La varianza de $d$ con tu diseño,** desde las aulas. | $0.0125$ o $0.0040$
- $\delta$ | **El divisor.** | $2.60$ o $0.83$
- $b,\;\rho$ | **Alumnos por aula y correlación entre compañeros.** |

## Definición y supuestos
La **prueba de Rao-Scott** divide la chi cuadrado común entre el efecto de diseño de lo que compara. En una tabla de 2 por 2 se compara una sola diferencia, y el divisor es
$$\delta=\frac{V_{\text{diseño}}(d)}{V_{\text{suelta}}(d)},\qquad V_{\text{suelta}}(d)=\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}$$

Para (b) se supone que hay muchas unidades primarias, de modo que $d$ sigue la curva normal. Para (c), que las aulas tienen $b$ alumnos, que dos compañeros tienen correlación $\rho$, y que dos alumnos de aulas distintas, cero.

## Teorema
### a. La común es un cociente al cuadrado
$$X^2=\frac{d^2}{p(1-p)\bigl(\frac1{n_1}+\frac1{n_2}\bigr)}$$
### b. Sin relación, crece $\delta$ veces
$X^2$ se comporta como $\delta\cdot Z^2$, con $Z$ normal estándar. La probabilidad de falsa alarma deja de ser 5 % y pasa a ser
$$P\bigl(|Z|>1.96/\sqrt\delta\bigr)$$
### c. Cuánto vale $\delta$
$$\begin{aligned}\text{entre aulas:}&\quad\delta=1+(b-1)\rho\\\text{dentro del aula:}&\quad\delta=1-\rho\end{aligned}$$
"Dentro" quiere decir que cada aula aporta la mitad a cada grupo.

## Demostración
### 1. Las cuatro casillas se alejan lo mismo
En la fila 1 esperas $n_1p$ síes y hubo $n_1p_1$. Como $p=\tfrac{n_1p_1+n_2p_2}{n_1+n_2}$, la distancia es $n_1(p_1-p)=\tfrac{n_1n_2}{n_1+n_2}\,d$. En las otras casillas es la misma, con más o con menos. Llámala $D$.
:::usa ji
$X^2=\sum(O-E)^2/E$.
:::
:::cuenta En el ejemplo
Esperas 50 y hubo 60. $D=\tfrac{100\cdot100}{200}\cdot0.2=10$.
:::
### 2. Sumar
$$X^2=D^2\Bigl[\frac1{n_1p}+\frac1{n_1(1-p)}+\frac1{n_2p}+\frac1{n_2(1-p)}\Bigr]=\frac{D^2}{p(1-p)}\Bigl(\frac1{n_1}+\frac1{n_2}\Bigr)$$
porque $\tfrac1p+\tfrac1{1-p}=\tfrac1{p(1-p)}$. Y $D=d\big/\bigl(\tfrac1{n_1}+\tfrac1{n_2}\bigr)$. Reemplaza y se cancela una vez el paréntesis. **Queda probado (a).**
### 3. Separar en dos cocientes
Si no hay relación, los dos porcentajes reales son iguales, y con muestras grandes el denominador de (a) y $V_{\text{suelta}}$ casi coinciden. Entonces
$$X^2\approx\frac{d^2}{V_{\text{suelta}}}=\underbrace{\frac{d^2}{V_{\text{diseño}}}}_{Z^2}\cdot\underbrace{\frac{V_{\text{diseño}}}{V_{\text{suelta}}}}_\delta$$
La prueba común avisa cuando $\delta Z^2>1.96^2$, o sea $|Z|>1.96/\sqrt\delta$. **Queda probado (b).**
:::usa valor-p
$d$ entre su error estándar correcto es normal estándar si no hay relación.
:::
### 4. Entre aulas
Cada grupo es un conjunto de aulas completas. La varianza de cada porcentaje se multiplica por $1+(b-1)\rho$, y la de la diferencia también.
:::usa deff
El efecto de diseño de un promedio.
:::
### 5. Dentro del aula
Con varianza $\sigma^2$ por alumno, en un aula hay $\tfrac b2$ de cada grupo. Los dos promedios tienen varianza $\tfrac{2\sigma^2}b[1+(\tfrac b2-1)\rho]$ y covarianza $\rho\sigma^2$, porque cualquier par es de compañeros:
$$V(d_{\text{aula}})=\frac{4\sigma^2}b\Bigl[1+\Bigl(\frac b2-1\Bigr)\rho-\frac b2\rho\Bigr]=\frac{4\sigma^2}b(1-\rho)$$
Con sueltos sería $\tfrac{4\sigma^2}b$. **Queda probado (c).**
:::usa covarianza
$V(A-B)=V(A)+V(B)-2\operatorname{Cov}(A,B)$.
:::
:::nota Qué se canceló
Lo que tiene de especial el aula está en los dos lados de la resta.
:::

## Un ejemplo resuelto
Síes de 20 alumnos. Mañana: 16, 8, 12, 15 y 9. Noche: 12, 4, 8, 11 y 5.

**Por turno.**
1. Porcentajes de la mañana: 0.80, 0.40, 0.60, 0.75 y 0.45. Su varianza muestral es 0.03125. La de la noche, igual.
1. $V_{\text{diseño}}=0.03125/5+0.03125/5=0.0125$.
1. $V_{\text{suelta}}=0.24/100+0.24/100=0.0048$.
1. $\delta=2.604$ y $8.00/2.604=3.07$. Con 10 aulas y 2 turnos hay 8 grados de libertad, y $p=0.118$.

**Por sexo.** Las diferencias entre mujeres y varones de cada aula tienen varianza 0.04. Entre 10 aulas, $0.004$. El divisor es 0.833 y sale $8.00/0.833=9.60$. Con 9 grados de libertad, $p=0.013$.

La chi cuadrado común da 8.00 y $p=0.005$ en los dos casos. No sabe que hay aulas.

:::nota Tablas más grandes
Hay varias comparaciones a la vez, cada una con su divisor. La versión de primer orden usa el promedio. La de segundo orden toma en cuenta además cuánto varían, y se compara con una F. Es la que usa R si no pides otra. Se enuncia aquí y se abre en [[rao-dentro|Rao-Scott por dentro]].
:::

## Problemas
### Cuántas falsas alarmas
Comparas escuelas rurales y urbanas con la chi cuadrado común, y el divisor correcto es 4. ¿Qué porcentaje de las veces verás una diferencia que no existe?
:::respuesta 32.7 0.6
Correcto: una de cada tres.
:::
:::si 5
Eso creerías. El corte de 1.96 vale como si fuera 0.98.
:::
:::si 20
No se multiplica por 4. Hay que mirar la curva normal más allá de $1.96/2$.
:::
:::pista
Por encima de 0.98 desviaciones, a cada lado, queda un 16.35 %.
:::
:::solución
$P(|Z|>0.98)=0.327$.
:::
### Desde qué divisor
La chi cuadrado común da 8 en una tabla de 2 por 2 y tienes 8 grados de libertad. El corte de la F al 5 % es 5.32. ¿Desde qué divisor deja de ser significativa?
:::respuesta 1.504 0.01
Correcto. Con 20 alumnos por aula basta una correlación de 0.03 para llegar ahí.
:::
:::si 2.08
Usaste el corte 3.84, que supone infinitas aulas.
:::
:::pista
$8/\delta=5.32$.
:::
:::solución
$\delta=8/5.32=1.50$. Y $1+19\rho=1.5$ da $\rho\approx0.026$.
:::
### ¿Qué ayuda más?
Vas a comparar turnos con 200 alumnos por turno. ¿Qué plan conviene?
:::opciones
- 20 aulas de 10 por turno :: Correcto. La información sobre el turno viene de cuántas aulas hay.
- 5 aulas de 40 por turno :: Tendrías 8 grados de libertad y un divisor de $1+39\rho$.
- Da igual, son 200 en cada uno :: La chi cuadrado común diría eso.
:::
:::pista
Mira el divisor entre aulas.
:::
:::solución
La primera. Si comparas por sexo, los dos planes son casi iguales.
:::
### Aulas idénticas
Las cinco aulas de la mañana dicen 12 de 20 y las cinco de la noche, 8 de 20. ¿Cuánto vale el divisor?
:::respuesta 0
Correcto, y la prueba no se puede calcular: habría que dividir entre cero.
:::
:::si 1
Eso sería con personas sueltas. Aquí las aulas de un turno no varían nada.
:::
:::pista
¿Cuál es la varianza de cinco números iguales?
:::
:::solución
$V_{\text{diseño}}=0$. En datos reales es casi imposible y conviene revisar la base.
:::
### Cuando la brecha cambia de aula en aula
En (c), "dentro del aula" da un divisor menor que 1. Da un ejemplo en que comparar mujeres y varones de las mismas aulas tenga un divisor mucho mayor que 1.
:::pista
La fórmula supone la misma correlación entre todos los compañeros, sean del sexo que sean.
:::
:::solución
Si en unas aulas las mujeres dicen que sí mucho más que los varones y en otras es al revés, la diferencia por aula varía muchísimo. Por ejemplo, 10 de 10 contra 0 de 10 en cinco aulas, y al revés en las otras cinco. La diferencia por aula es 1 o −1. Por eso el divisor se calcula con los datos y no se supone.
:::

## Cuándo no vale
- **Con pocas aulas** el divisor mismo es inseguro. Usa la versión F.
- **Con celdas vacías** no se puede calcular.
- **No arregla una mala muestra** ni la falta de respuesta. Solo corrige el error por azar.

## En R
```r
library(survey)
si   <- c(16, 8, 12, 15, 9, 12, 4, 8, 11, 5)
base <- data.frame(
  aula  = rep(1:10, each = 20),
  turno = rep(c("mañana", "noche"), each = 100),
  resp  = unlist(lapply(si, \(s) rep(c("si", "no"), c(s, 20 - s)))))
chisq.test(table(base$turno, base$resp), correct = FALSE)

d <- svydesign(ids = ~aula, strata = ~turno,
               weights = ~1, data = base)
svychisq(~turno + resp, d)    # F = 3.07, p = 0.118
```

## Para el informe
"La diferencia entre turnos no es estadísticamente significativa (chi cuadrado con corrección de Rao-Scott de segundo orden, F = 3.07, gl = 1 y 8, p = 0.118)."

## Dónde leerlo
@lohr(10.2) muestra el efecto del diseño en la chi cuadrado y @lohr(10.3), las correcciones.

## Explícalo sin mirar
1. Por qué dos tablas iguales pueden llevar a conclusiones opuestas.
1. Qué se cancela al comparar mujeres y varones de la misma aula.
1. Qué le pasa a la tasa de falsas alarmas si ignoras las aulas.
1. Qué escribirías en tu informe, además de "chi cuadrado".
