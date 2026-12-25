---
en: Net Promoter Score
simbolos: [NPS]
alias: [NPS, índice de recomendación, net promoter score, promotores, detractores, satisfacción, satisfacción del cliente, recomendaría, saldo de opinión, diferencia de porcentajes en la misma pregunta]
preguntas: ["¿Cuál es el margen de error de un NPS?", "¿El NPS subió de verdad?", "¿Cuántas encuestas necesito para un NPS?"]
respuesta: "Es el porcentaje de quienes te recomendarían mucho menos el de quienes no. Es una resta, y su margen es mayor que el de un porcentaje."
formula: |
  $$\text{NPS}=\n{1}{p}-\n{2}{d},\qquad V=\frac{\n{3}{p+d}-\n{4}{(p-d)^2}}n$$
  1 abajo | promotores: dan 9 o 10
  2 arriba | detractores: dan de 0 a 6
  3 arriba | cuánta gente está en los extremos
  4 abajo | lo que descuenta que un lado domine
  lee | promotores menos detractores, y su varianza crece con la gente que está en los extremos.
figura: nps
apuesta:
  p: "Un NPS sale de 400 encuestas: 50 % de promotores y 20 % de detractores. Es 30. ¿De cuánto es su margen al 95 %?"
  o: [Unos 8 puntos, Unos 5 puntos, Unos 2 puntos]
  x: "Los 5 puntos son de un solo porcentaje. Aquí se restan dos que se mueven en sentido contrario, y el margen sube a 7.7."
confunde:
  - [cuanta-gente, "**\"Con 400 encuestas el margen es de 5 puntos.\"** Es falso para una resta. Con 50 % de promotores y 20 % de detractores es de 7.7. La otra ficha calcula la muestra para un solo porcentaje. Aquí hace falta entre dos y cuatro veces más gente para el mismo margen."]
---
## Notación
La pregunta es "¿qué tan probable es que nos recomiende, de 0 a 10?". Las cuatro casas contestan 10, 9, 7 y 4. Las dos primeras son **promotoras**, la tercera es **pasiva** (7 u 8) y la última, **detractora**.

:::anota
$$\text{NPS}=\frac{\n{1}{1}+1+\n{2}{0}+\n{3}{(-1)}}4=0.25$$
1 arriba | una promotora
2 abajo | la pasiva
3 arriba | la detractora
:::

- $p,\;d$ | **La parte de promotores y de detractores.** | $0.5$ y $0.25$
- $X_i$ | **El puntaje de cada persona:** 1, 0 o −1. | $1,1,0,-1$
- $\text{NPS}=p-d$ | **El índice.** Se suele publicar multiplicado por 100. | $0.25$
- $\hat p,\;\hat d$ | **Lo mismo, estimado con tu muestra.** |

### Símbolos de fichas anteriores
- $n$ | **Cuántas personas contestaron.** | $4$
- $E,\;V,\;\operatorname{Cov}$ | **Esperanza, varianza y covarianza.** |

## Definición y supuestos
El NPS es el promedio de un puntaje que solo puede valer 1, 0 o −1. **Todo lo que sabes de un promedio sirve aquí.** Lo mismo vale para cualquier saldo de opinión: aprueban menos desaprueban, mejoró menos empeoró.

Se supone que:
1. Las personas salen de una muestra aleatoria simple, y la población es grande.
1. Cada quien cae en uno solo de los tres grupos.
1. Para el intervalo, que haya bastantes promotores y detractores para usar la curva normal.

## Teorema
### a. Sin sesgo
$E(\hat p-\hat d)=p-d$.
### b. Varianza
:::anota
$$V(\hat p-\hat d)=\frac{\n{1}{p+d}-\n{2}{(p-d)^2}}{n}$$
1 arriba | la gente que no es pasiva
2 abajo | el índice, al cuadrado
:::
### c. Peor caso
:::anota
$$V(\hat p-\hat d)\le\frac{\n{1}{1}}n=\n{2}{4}\cdot\frac{0.25}n$$
1 arriba | mitad promotores y mitad detractores
2 abajo | cuatro veces el peor caso de un porcentaje
:::

## Demostración
**El plan.** Se le pone a cada persona un 1, un 0 o un −1, y el índice se vuelve un promedio. Con eso (a) es inmediato y (b) solo pide la varianza de un puntaje. Para (c) se busca el reparto que la hace más grande.

### 1. El índice como promedio
Al sumar los puntajes, cada promotor suma 1 y cada detractor resta 1:
:::anota
$$\frac1n\sum_iX_i=\frac{\n{1}{\text{promotores}}-\n{2}{\text{detractores}}}n=\hat p-\hat d$$
1 arriba | suman uno cada uno
2 abajo | restan uno cada uno
:::
Y $E(X_i)=1\cdot p+0\cdot(1-p-d)+(-1)\cdot d=p-d$. **Queda probado (a).**
:::usa esperanza ficha
El promedio de una muestra aleatoria simple tiene como esperanza el promedio de la población.
:::
:::cuenta En las cuatro casas
$(1+1+0-1)/4=0.25$, y $0.5-0.25=0.25$.
:::
### 2. Varianza de un puntaje
Al elevar al cuadrado, 1 y −1 dan lo mismo:
:::anota
$$V(X)=\n{1}{E(X^2)}-E(X)^2=\n{2}{(p+d)}-(p-d)^2$$
1 arriba | promedio de los cuadrados
2 abajo | los dos extremos valen 1 al cuadrado
:::
Con $n$ personas independientes se divide entre $n$. **Queda probado (b).**
:::usa varianzas ficha
La varianza es el promedio de los cuadrados menos el cuadrado del promedio.
:::
:::cuenta En las cuatro casas
$0.75-0.0625=0.6875$. Es la varianza de $1,1,0,-1$ dividida entre 4.
:::
### 3. El mismo resultado con una resta
Quien es promotor no puede ser detractor, así que $\hat p$ y $\hat d$ tienen covarianza negativa, $-pd/n$. En una resta, eso **suma**:
:::anota
$$\frac{p(1-p)}n+\frac{d(1-d)}n\n{1}{+}\frac{2\,\n{2}{pd}}n$$
1 arriba | menos por menos
2 abajo | cuando sube un grupo, el otro baja
:::
Al desarrollar queda $\bigl[p+d-(p-d)^2\bigr]/n$, lo mismo que en el paso 2.
:::usa covarianza b
La varianza de una resta lleva menos dos veces la covarianza.
:::
:::cuenta En las cuatro casas
$0.25+0.1875+0.25=0.6875$.
:::
### 4. El reparto que más varía
$p+d$ no puede pasar de 1, y $(p-d)^2$ no puede bajar de 0. Las dos cosas ocurren a la vez con $p=d=\tfrac12$, y ahí la varianza es $1/n$. En un porcentaje, el peor caso es $0.25/n$. **Queda probado (c).**
:::cuenta Con 400 encuestas
Peor caso del índice: $1.96\cdot\sqrt{1/400}=9.8$ puntos. De un porcentaje: 4.9.
:::

## Un ejemplo resuelto
Una clínica encuesta a 400 pacientes: 200 promotores, 120 pasivos y 80 detractores.

:::anota
$$\text{NPS}=\n{1}{0.50}-\n{2}{0.20}=0.30\qquad V=\frac{\n{3}{0.70}-0.09}{400}=0.001525$$
1 arriba | 200 de 400
2 abajo | 80 de 400
3 arriba | promotores más detractores
:::
:::anota
$$100\cdot(0.30\pm1.96\cdot\n{1}{0.0391})=30\pm\n{2}{7.7}$$
1 arriba | la raíz de la varianza
2 abajo | de 22 a 38 puntos
:::

El año pasado fue 24, también con 400 encuestas y un margen parecido. La diferencia es 6 y su margen es $\sqrt2\cdot7.7\approx10.8$. **No hay evidencia de que haya subido.**

:::nota El índice esconde cosas distintas
Un NPS de 30 puede ser 30 % de promotores y ningún detractor, o 65 % y 35 %. En el segundo caso uno de cada tres clientes se fue molesto. Muestra siempre los tres porcentajes.
:::

## Problemas
### Margen de un índice
En 900 encuestas hay 40 % de promotores y 30 % de detractores. ¿Cuál es el margen del índice al 95 %, en puntos?
:::respuesta 5.43 0.06 puntos
Correcto. Un porcentaje de 40 con esa muestra tendría 3.2.
:::
:::si 3.2
Ese es el margen del porcentaje de promotores. El índice lleva los dos.
:::
:::si 4.38
Sumaste las dos varianzas por separado. Los grupos se excluyen entre sí, y eso agrega $2pd$.
:::
:::pista
$V=\bigl[0.7-0.1^2\bigr]/900$.
:::
:::solución
$$196\sqrt{\frac{0.70-0.01}{900}}=196\cdot0.02769=5.43$$
:::
### Muestra para un margen de 5 puntos
Esperas 50 % de promotores y 20 % de detractores. ¿Cuántas encuestas hacen falta para un margen de 5 puntos al 95 %?
:::respuesta 938 2
Correcto.
:::
:::si 385
Esa es la muestra para un porcentaje. Aquí la varianza de cada respuesta es 0.61 y no 0.25.
:::
:::si 1537
Usaste el peor caso, con varianza 1. Sirve si no sabes nada, y aquí ya tienes una idea.
:::
:::pista
$n=1.96^2\,\bigl[p+d-(p-d)^2\bigr]/0.05^2$.
:::
:::solución
$$n=\frac{3.8416\cdot0.61}{0.0025}=937.4$$
Se redondea hacia arriba: 938.
:::
### Dos sedes
La sede Norte tiene un índice de 35 y la Sur, de 27, con 150 encuestas cada una y un margen de 12 puntos en ambas. ¿Qué se puede decir?
:::opciones
- Que con estos datos no se distinguen :: Correcto. El margen de la diferencia es de unos 17 puntos.
- Que Norte atiende mejor por 8 puntos :: La diferencia es más chica que su margen.
- Que las dos atienden igual :: No distinguirlas no prueba que sean iguales. Faltan casos para saberlo.
:::
:::pista
El margen de una diferencia es $\sqrt{12^2+12^2}$.
:::
:::solución
La primera. $\sqrt{12^2+12^2}=17$, y la diferencia es 8.
:::
### Mismo índice, distinto margen
Dos empresas tienen un índice de 20 con 500 encuestas. En A, 25 % de promotores y 5 % de detractores. En B, 55 % y 35 %. ¿Cuál tiene más margen?
:::opciones
- B, porque hay más gente en los extremos :: Correcto. La varianza por persona es 0.86 en B y 0.26 en A.
- A, porque tiene menos promotores :: Con más pasivos, el índice cambia menos de una muestra a otra.
- Las dos igual, porque el índice y la muestra son iguales :: La varianza también depende de cuánta gente no es pasiva.
:::
:::pista
Compara $p+d$ en las dos.
:::
:::solución
La primera. En A, $0.30-0.04=0.26$, con margen de 4.5 puntos. En B, $0.90-0.04=0.86$, con 8.1.
:::

## Cuándo no vale
- **Si contestan sobre todo los muy contentos y los muy molestos,** el índice tiene [[no-responde|sesgo por falta de respuesta]], y el margen no lo cuenta.
- **Los cortes son una convención.** Un 6 cuenta como detractor y un 8, como pasivo. En otro país o por otro medio, la gente usa la escala de otra forma.
- **Con pocas encuestas o un índice cerca de 100** la curva normal no sirve bien. Hay fórmulas ajustadas que agregan unos pocos casos.
- **Con conglomerados o pesos** se multiplica por el efecto de diseño, o se calcula el promedio del puntaje con el paquete de encuestas.

## En R
```r
nota <- rep(c(10, 8, 3), c(200, 120, 80))
x <- (nota >= 9) - (nota <= 6)                       # 1, 0, -1
m <- 100 * mean(x); ee <- 100 * sd(x) / sqrt(length(x))
round(c(nps = m, li = m - 1.96 * ee, ls = m + 1.96 * ee), 1)   # 30.0 22.3 37.7

# con diseño complejo
# svymean(~ I((nota >= 9) - (nota <= 6)), d)
```

## Para el informe
:::anota
"El índice de recomendación fue {1:30 (IC 95 %: 22 a 38)}: 50 % de promotores, 30 % de pasivos y 20 % de detractores. {2:La diferencia con 2025 (24) está dentro del margen de error.}"
1 arriba | siempre con su intervalo
2 abajo | así no se celebra una subida que no se probó
:::

## Dónde leerlo
- @lohr(2.3) da la varianza de un promedio, que es la que se usa aquí.
- <a href="https://www.r-bloggers.com/2016/01/net-promoter-score-confidence-intervals-2-maths-and-stats/" target="_blank" rel="noreferrer">Esta nota</a> llega a la misma varianza y <a href="https://measuringu.com/nps-significance-test/" target="_blank" rel="noreferrer">esta otra</a> muestra la versión ajustada para comparar dos índices con pocos casos. Las dos están en inglés.

## Explícalo sin mirar
1. Por qué el margen de un índice es mayor que el de un porcentaje.
1. Por qué la covarianza entre promotores y detractores es negativa.
1. Qué se pierde al publicar solo el índice.
1. Cómo se compara el índice de dos años.
:::modelo Por qué el margen de un índice es mayor que el de un porcentaje.
El índice resta dos porcentajes de la misma pregunta. Si en una muestra caen por azar más promotores, suele haber menos detractores, y las dos cosas mueven la resta en la misma dirección. Por eso varía más que cada porcentaje por separado.
- Es una resta, y las varianzas se suman.
- Los dos grupos se mueven en sentido contrario, y eso agrega más.
- En el peor caso la varianza es cuatro veces la de un porcentaje.
falta | Decir que el margen es el doble siempre. Es el doble solo en el peor caso.
:::
