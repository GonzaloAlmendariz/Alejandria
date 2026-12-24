---
en: Rao-Scott test
simbolos: ["δ", "F"]
alias: [Rao-Scott, rao scott, ji cuadrado corregido, chi cuadrado con encuestas, chi cuadrado corregido, chi cuadrado por conglomerados, svychisq, design-based chi-square, corrección de segundo orden]
preguntas: ["¿Puedo usar chi cuadrado si encuesté aulas completas?", "¿Por qué comparar por turno es más riesgoso que por sexo?", "¿Qué hace svychisq?"]
respuesta: "Es la chi cuadrado común dividida entre el efecto de diseño de la comparación."
formula: |
  $$\n{1}{X^2_{\text{RS}}}=\frac{\n{2}{X^2}}{\n{3}{\delta}},\qquad\delta=\frac{\n{4}{V_{\text{diseño}}(d)}}{\n{5}{V_{\text{suelta}}(d)}}$$
  1 abajo | la chi cuadrado corregida
  2 arriba | la común
  3 abajo | el efecto de diseño
  4 arriba | lo que varía la diferencia, con tus aulas
  5 abajo | con personas independientes
  lee | la chi cuadrado común, dividida entre el efecto de diseño de la diferencia.
figura: rao-scott
apuesta:
  p: "Dos tablas idénticas, con los mismos 200 alumnos de 10 aulas: 60 % contra 40 %. Una compara turnos, con cinco aulas en cada uno. La otra, mujeres y varones de las mismas aulas. ¿En cuál hay más evidencia de una diferencia?"
  o: [En la de sexo, En la de turno, Igual en las dos]
  x: "Cada aula tiene mujeres y varones, y lo particular de esa aula afecta a los dos por igual. Por turno, dos aulas muy favorables bastan para producir una diferencia."
confunde:
  - [ji, "**\"El chi cuadrado común sirve para cualquier encuesta.\"** Es falso con conglomerados. Supone personas sorteadas una por una, y si no lo fueron da falsas alarmas de más, o de menos cuando se compara dentro de las mismas aulas."]
  - [deff, "El divisor es un efecto de diseño, pero de la diferencia entre grupos y no de un porcentaje."]
---
## Notación
Diez aulas de 20 alumnos. Dicen que sí 60 de 100 en un grupo y 40 de 100 en el otro.
:::anota
$$\n{1}{d}=\n{2}{p_1}-\n{3}{p_2}=0.60-0.40=0.20$$
1 abajo | la diferencia que se compara
2 arriba | la parte de síes del primer grupo
3 abajo | la del segundo
:::
- $p_1,\;p_2$ | **El porcentaje de cada grupo.** | $0.60$ y $0.40$
- $n_1,\;n_2$ | **Cuántas personas hay en cada uno.** | $100$ y $100$
- $d=p_1-p_2$ | **La diferencia.** | $0.20$
- $p$ | **El porcentaje de los dos juntos.** | $0.50$
- $X^2$ | **La chi cuadrado común.** | $8.00$
- $V_{\text{suelta}}$ | **La varianza de $d$ si las personas fueran independientes.** | $0.0048$
- $V_{\text{diseño}}$ | **La varianza de $d$ con tu diseño,** desde las aulas. | $0.0125$ o $0.0040$
- $\delta$ | **El divisor.** | $2.60$ o $0.83$
- $b,\;\rho$ | **Alumnos por aula y correlación entre compañeros.** |
- $D$ | **Lo que se aparta una casilla de lo esperado.** Es igual en las cuatro. | $10$
- $Z$ | **Una variable normal** con centro en 0 y desviación 1. En esta ficha no es una indicadora. |

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de cada alumno.** Solo aparece en el paso 5. |

## Definición y supuestos
Un aula muy favorable sube a las mujeres y a los varones a la vez. Si comparas aulas, eso aumenta el error. Si comparas dentro del aula, no:
:::boceto pares 70 50 35 15 60 40 85 65 45 25

La **prueba de Rao-Scott** divide la chi cuadrado común entre el efecto de diseño de lo que compara. En una tabla de 2 por 2 se compara una sola diferencia, y el divisor es
:::anota
$$\n{1}{\delta}=\frac{V_{\text{diseño}}(d)}{V_{\text{suelta}}(d)},\qquad V_{\text{suelta}}(d)=\n{2}{\frac{p_1(1-p_1)}{n_1}}+\n{3}{\frac{p_2(1-p_2)}{n_2}}$$
1 arriba | la letra delta
2 arriba | lo que varía el primer porcentaje
3 abajo | lo que varía el segundo
lee | cuántas veces más varía la diferencia por haber encuestado aulas enteras.
:::

Para (b) se supone que hay muchas unidades primarias, de modo que $d$ sigue la curva normal. Para (c), que las aulas tienen $b$ alumnos, que dos compañeros tienen correlación $\rho$, y que dos alumnos de aulas distintas, cero.

## Teorema
### a. Chi cuadrado común como cociente
:::anota
$$X^2=\frac{\n{1}{d^2}}{\n{2}{p(1-p)\bigl(\frac1{n_1}+\frac1{n_2}\bigr)}}$$
1 arriba | la diferencia que viste, al cuadrado
2 abajo | lo que variaría por azar, con personas independientes
:::
### b. Falsas alarmas de la prueba común
$X^2$ se comporta como $\delta\cdot Z^2$, con $Z$ normal estándar. La probabilidad de falsa alarma deja de ser 5 % y pasa a ser
:::anota
$$P\bigl(|Z|>\n{1}{1.96}/\n{2}{\sqrt\delta}\bigr)$$
1 arriba | el corte nominal
2 abajo | lo baja: con $\delta=4$ el corte real es 0.98
:::
### c. Valor de $\delta$
:::anota
$$\begin{aligned}\text{entre aulas:}&\quad\delta=\n{1}{1+(b-1)\rho}\\[14pt]\text{dentro del aula:}&\quad\delta=\n{2}{1-\rho}\end{aligned}$$
1 arriba | el parecido entre compañeros aumenta la varianza
2 abajo | aquí la reduce: se cancela al restar
:::
"Dentro" quiere decir que cada aula aporta la mitad a cada grupo.

## Demostración
**El plan.** El chi cuadrado suma cuatro casillas, y así no se ve qué tiene que ver con el diseño. Las cuatro tienen la misma distancia, y todo se reduce a una diferencia al cuadrado entre su varianza. Esa varianza es la de personas independientes. Al cambiarla por la del diseño aparece $\delta$, que se calcula en los dos últimos pasos.

### 1. Diferencia en las cuatro casillas
En la fila 1 esperas $n_1p$ síes y hubo $n_1p_1$. Como $p=\tfrac{n_1p_1+n_2p_2}{n_1+n_2}$, la distancia es
:::anota
$$D=\n{1}{n_1p_1}-\n{2}{n_1p}=\n{3}{\frac{n_1n_2}{n_1+n_2}}\,d$$
1 arriba | los síes que hubo
2 abajo | los que esperabas si no hay relación
3 arriba | solo depende de cuánta gente hay
:::

En las otras casillas es la misma, con más o con menos.
:::usa ji
$X^2=\sum(O-E)^2/E$.
:::
:::cuenta En el ejemplo
Esperas 50 y hubo 60. $D=\tfrac{100\cdot100}{200}\cdot0.2=10$.
:::
### 2. Suma de las casillas
:::anota
$$\begin{aligned}X^2&=\n{1}{D^2}\Bigl[\frac1{n_1p}+\frac1{n_1(1-p)}+\frac1{n_2p}+\frac1{n_2(1-p)}\Bigr]\\[18pt]&=\frac{D^2}{\n{2}{p(1-p)}}\Bigl(\frac1{n_1}+\frac1{n_2}\Bigr)\end{aligned}$$
1 arriba | la misma distancia en las cuatro casillas
2 abajo | sale de juntar $\tfrac1p$ con $\tfrac1{1-p}$
:::
Y $D=d\big/\bigl(\tfrac1{n_1}+\tfrac1{n_2}\bigr)$. Reemplaza y se cancela una vez el paréntesis. **Queda probado (a).**
:::cuenta En el ejemplo
Esperas 50 en cada casilla: $10^2\cdot\tfrac4{50}=8$. Por (a), $\dfrac{0.2^2}{0.25\cdot0.02}=8$.
:::
### 3. Separación en dos cocientes
Si no hay relación, los dos porcentajes reales son iguales, y con muestras grandes el denominador de (a) y $V_{\text{suelta}}$ casi coinciden. Entonces
:::anota
$$X^2\approx\frac{d^2}{V_{\text{suelta}}}=\n{1}{\frac{d^2}{V_{\text{diseño}}}}\cdot\n{2}{\frac{V_{\text{diseño}}}{V_{\text{suelta}}}}$$
1 arriba | $Z^2$: la diferencia contra su error correcto
2 abajo | $\delta$; el $V_{\text{diseño}}$ entra y sale
:::
La prueba común da significativo cuando $\delta Z^2>1.96^2$, o sea $|Z|>1.96/\sqrt\delta$. **Queda probado (b).**
:::usa valor-p ficha
$d$ entre su error estándar correcto es normal estándar si no hay relación.
:::
:::cuenta Aulas enteras
Con $\delta=2.60$ el corte baja a $1.96/1.61=1.22$. La falsa alarma pasa de 5 a 22 %.
:::
### 4. Comparación entre aulas
Cada grupo es un conjunto de aulas completas:
:::anota
$$V(d)=\n{1}{[1+(b-1)\rho]}\cdot\n{2}{\bigl[V_{\text{suelta}}(p_1)+V_{\text{suelta}}(p_2)\bigr]}$$
1 arriba | el mismo factor en los dos turnos: sale
2 abajo | la varianza con personas independientes
:::
:::usa deff b
El efecto de diseño de un promedio.
:::
:::cuenta Aulas de 20
Con $\rho=0.10$, $1+19\cdot0.10=2.9$: la varianza de la diferencia es casi el triple.
:::
### 5. Comparación dentro del aula
Con varianza $\sigma^2$ por alumno, en un aula hay $\tfrac b2$ de cada grupo. Los dos promedios tienen varianza $\tfrac{2\sigma^2}b[1+(\tfrac b2-1)\rho]$ y covarianza $\rho\sigma^2$, porque cualquier par es de compañeros:
:::anota
$$V(d_{\text{aula}})=\frac{4\sigma^2}b\Bigl[1+\n{1}{\Bigl(\frac b2-1\Bigr)\rho}-\n{2}{\frac b2\rho}\Bigr]=\frac{4\sigma^2}b\n{3}{(1-\rho)}$$
1 arriba | el parecido con los de tu grupo suma
2 abajo | el parecido con los del otro grupo resta
3 arriba | la resta es mayor, por uno
:::
Con alumnos independientes sería $\tfrac{4\sigma^2}b$. **Queda probado (c).**
:::usa covarianza b
$V(A-B)=V(A)+V(B)-2\operatorname{Cov}(A,B)$.
:::
:::cuenta Aulas de 20
Con $\rho=0.10$, $1+9\cdot0.10-10\cdot0.10=0.90$. La varianza es menor que con alumnos independientes.
:::
:::nota Término que se cancela
El efecto común del aula está en los dos lados de la resta.
:::

## Un ejemplo resuelto
Síes de 20 alumnos. Mañana: 16, 8, 12, 15 y 9. Noche: 12, 4, 8, 11 y 5.

**Por turno.**
1. Porcentajes de la mañana: 0.80, 0.40, 0.60, 0.75 y 0.45. Su varianza muestral es 0.03125. La de la noche, igual.
1. Con el diseño y con personas independientes:

:::anota
$$V_{\text{diseño}}=\n{1}{\frac{0.03125}5}+\frac{0.03125}5=0.0125$$
1 abajo | cinco aulas por turno: divides entre 5
:::
:::anota
$$V_{\text{suelta}}=\n{1}{\frac{0.24}{100}}+\frac{0.24}{100}=0.0048$$
1 abajo | $0.6\cdot0.4$, entre los 100 alumnos
:::
:::anota
$$\delta=\frac{0.0125}{0.0048}=\n{1}{2.604}\qquad\frac{8.00}{2.604}=\n{2}{3.07}$$
1 arriba | la chi cuadrado común sale 2.6 veces mayor
2 abajo | con 8 grados de libertad, $p=0.118$
:::
Son 8 grados de libertad porque hay 10 aulas y 2 turnos.

**Por sexo.** Las diferencias entre mujeres y varones de cada aula tienen varianza 0.04.
:::anota
$$\delta=\frac{\n{1}{0.04/10}}{0.0048}=\n{2}{0.833}\qquad\frac{8.00}{0.833}=\n{3}{9.60}$$
1 arriba | la varianza de las brechas, entre 10 aulas
2 abajo | menor que 1: comparar dentro del aula redujo la varianza
3 arriba | con 9 grados de libertad, $p=0.013$
:::

La chi cuadrado común da 8.00 y $p=0.005$ en los dos casos, porque no toma en cuenta las aulas.

:::nota Tablas más grandes
Hay varias comparaciones a la vez, cada una con su divisor. La versión de primer orden usa el promedio. La de segundo orden toma en cuenta además cuánto varían, y se compara con una F. Es la que usa R si no pides otra. Aquí se enuncia, y se demuestra en [[rao-dentro|la demostración de Rao-Scott]].
:::

## Problemas
### Porcentaje de falsas alarmas
Comparas escuelas rurales y urbanas con la chi cuadrado común, y el divisor correcto es 4. ¿Qué porcentaje de las veces verás una diferencia que no existe?
:::respuesta 32.7 0.6 %
Correcto: una de cada tres.
:::
:::si 5 vecinos
Ese es el valor nominal. El corte de 1.96 equivale aquí a 0.98.
:::
:::si 20
No se multiplica por 4. Hay que mirar la curva normal más allá de $1.96/2$.
:::
:::pista
Por encima de 0.98 desviaciones, a cada lado, queda un 16.35 %.
:::
:::solución
:::anota
$$P\Bigl(|Z|>\frac{1.96}{\n{1}{\sqrt4}}\Bigr)=P(|Z|>\n{2}{0.98})=0.327$$
1 abajo | la raíz del divisor
2 arriba | basta casi un error estándar para que dé significativo
:::
:::
### Divisor mínimo sin significancia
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
:::anota
$$\delta=\frac{\n{1}{8}}{\n{2}{5.32}}=1.50\;\Rightarrow\;1+\n{3}{19}\rho=1.5\;\Rightarrow\;\rho\approx0.026$$
1 arriba | la chi cuadrado común
2 abajo | lo que hay que pasar con 8 grados de libertad
3 arriba | los compañeros de cada alumno, en aulas de 20
:::
:::
### Aulas por turno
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
### Divisor con aulas idénticas
Las cinco aulas de la mañana dicen 12 de 20 y las cinco de la noche, 8 de 20. ¿Cuánto vale el divisor?
:::respuesta 0
Correcto, y la prueba no se puede calcular: habría que dividir entre cero.
:::
:::si 1
Eso sería con personas independientes. Aquí las aulas de un turno no varían nada.
:::
:::pista
¿Cuál es la varianza de cinco números iguales?
:::
:::solución
$V_{\text{diseño}}=0$. En datos reales es casi imposible y conviene revisar la base.
:::
### Diferencia que cambia según el aula
En (c), "dentro del aula" da un divisor menor que 1. Da un ejemplo en que comparar mujeres y varones de las mismas aulas tenga un divisor mucho mayor que 1.
:::pista
La fórmula supone la misma correlación entre todos los compañeros, sean del sexo que sean.
:::
:::solución
Si en unas aulas las mujeres dicen que sí mucho más que los varones y en otras es al revés, la diferencia por aula varía mucho. Por ejemplo, 10 de 10 contra 0 de 10 en cinco aulas, y al revés en las otras cinco. La diferencia por aula es 1 o −1. Por eso el divisor se calcula con los datos y no se supone.
:::

## Cuándo no vale
- **Con pocas aulas** el divisor también se estima con mucho error. Usa la versión F.
- **Con celdas vacías** no se puede calcular.
- **No corrige una muestra sesgada** ni la falta de respuesta. Solo corrige el error por azar.

:::anota
$$E=\n{1}{n_1\,p}=0\;\Rightarrow\;\n{2}{\frac{(O-E)^2}{0}}$$
1 arriba | nadie dijo que sí en ningún grupo
2 abajo | no se puede dividir: junta categorías
:::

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
:::anota
"La diferencia entre turnos no es estadísticamente significativa ({1:chi cuadrado con corrección de Rao-Scott de segundo orden}, F = 3.07, {2:gl = 1 y 8}, p = 0.118)."
1 arriba | indica que encuestaste aulas completas
2 abajo | 8: diez aulas menos dos turnos
:::

## Dónde leerlo
@lohr(10.2) muestra el efecto del diseño en la chi cuadrado y @lohr(10.3), las correcciones.

## Explícalo sin mirar
1. Por qué dos tablas iguales pueden llevar a conclusiones opuestas.
1. Qué se cancela al comparar mujeres y varones de la misma aula.
1. Qué le pasa a la tasa de falsas alarmas si ignoras las aulas.
1. Qué escribirías en tu informe, además de "chi cuadrado".
:::modelo Qué se cancela al comparar mujeres y varones de la misma aula.
Lo que tiene de particular cada aula. Si un aula es muy entusiasta, sube la respuesta de sus mujeres y también la de sus varones. Al restar los dos grupos, ese entusiasmo desaparece. Por turno no se cancela, porque cada aula está en un solo grupo.
- El efecto del aula entra en los dos grupos.
- Al restar se va.
- La comparación puede ser más precisa que con personas sueltas.
falta | Decir que el conglomerado siempre agranda el error. En esta comparación lo achica.
:::
