---
en: Poisson distribution
simbolos: ["λ"]
alias: [distribución de Poisson, Poisson, conteo de eventos, tasa, tasa de incidencia, sucesos raros, regla del tres, ley de los sucesos raros]
preguntas: ["¿Cinco reclamos en un día es mucho?", "Un distrito tuvo cero casos. ¿Su tasa es cero?", "¿Cómo se saca el intervalo de una tasa?"]
respuesta: "La Poisson describe conteos de hechos sueltos en un tiempo o un lugar, como reclamos por día. Su media y su varianza son el mismo número."
formula: |
  $$P(X=k)=\n{1}{e^{-\lambda}}\;\frac{\n{2}{\lambda^k}}{\n{3}{k!}}$$
  1 arriba | hace que todo sume 1
  2 arriba | crece mientras $k$ sea menor que $\lambda$
  3 abajo | después gana el factorial, y la probabilidad cae
  lee | la probabilidad de $k$ hechos es e elevado a menos lambda, por lambda a la $k$, entre $k$ factorial.
figura: poisson
calculadora: poisson
apuesta:
  p: "Una posta recibe 2 reclamos por día, en promedio. ¿En cuántos días del año tendrá 5 o más, solo por azar?"
  o: ["Cerca de 19", "Ninguno", "Cerca de 73"]
  x: "Cinco o más tiene probabilidad 0.053. En 365 días son unos 19."
confunde:
  - [binomial, "**\"Cero casos quiere decir que el riesgo es cero.\"** Es falso. Con cero casos entre 300 personas, el riesgo puede llegar a 1 %. La binomial cuenta síes entre un número fijo de intentos. La Poisson cuenta hechos sin un total de intentos."]
  - [varianzas, "En la Poisson, la varianza no es un dato aparte: es igual a la media."]
---
## Notación
En las cuatro casas se registran 2 reclamos por mes, en promedio.
- $X$ | **El conteo:** cuántos hechos ocurrieron en el periodo. | reclamos de este mes
- $\lambda$ | **La media del conteo,** por periodo. Se lee "lambda". | $2$
- $k$ | **Un valor posible** del conteo: 0, 1, 2 y así, sin tope. |
- $k!$ | **El factorial:** $1\cdot2\cdots k$. El de cero es 1. | $3!=6$
- $e$ | **El número** 2.718. Aquí $e^{-\lambda}$ es la probabilidad de cero hechos. | $e^{-2}=0.135$
- $\lambda_X,\;\lambda_Y$ | **Las medias** de dos conteos, uno por posta. |
- $m$ | **En cuántos ratos se parte el periodo.** Solo aparece en la demostración. |

### Símbolos de fichas anteriores
- $E(\,\cdot\,),\;V(\,\cdot\,)$ | **El promedio y la varianza** de algo que depende del azar. |
- $\binom mk$ | **El número de formas** de elegir $k$ ratos entre $m$. |

## Definición y supuestos
Parte el mes en muchos ratos cortos. En cada rato puede haber un reclamo o ninguno, con una probabilidad muy chica:
:::anota
$$\n{1}{m}\text{ ratos},\qquad\text{probabilidad }\n{2}{\frac\lambda m}\text{ en cada uno}$$
1 abajo | cada vez más, y más cortos
2 arriba | así la media sigue en $\lambda$
:::

La Poisson es lo que queda cuando $m$ crece sin límite. Se supone que:
1. Los hechos ocurren de a uno.
1. Que haya uno no hace más ni menos probable el siguiente.
1. La tasa es la misma en todo el periodo, o interesa solo el total.

La media crece con el tiempo y con la población. Si hay 2 reclamos por mes, en un año se esperan 24.

## Teorema
### a. Límite de la binomial
:::anota
$$\binom mk\n{1}{\Bigl(\frac\lambda m\Bigr)^k}\n{2}{\Bigl(1-\frac\lambda m\Bigr)^{m-k}}\longrightarrow\;e^{-\lambda}\frac{\lambda^k}{k!}$$
1 arriba | los ratos con reclamo
2 abajo | los ratos sin reclamo
:::
### b. Media igual a varianza
:::anota
$$\n{1}{E(X)}=\n{2}{V(X)}=\lambda$$
1 arriba | el conteo esperado
2 abajo | su raíz dice cuánto se mueve
:::
### c. Suma de conteos
:::anota
$$\n{1}{X+Y}\ \text{es Poisson, con media }\ \n{2}{\lambda_X+\lambda_Y}$$
1 arriba | dos postas independientes
2 abajo | las medias se suman
:::

## Demostración
**El plan.** En (a) se escribe la binomial y se separa en cuatro factores. Cada uno se acerca a un número cuando $m$ crece, y el producto es la fórmula. En (b), la media sale de correr la suma un lugar, y la varianza, de repetir el truco. En (c) aparece el desarrollo de una potencia.

### 1. Separación en factores
:::anota
$$\n{1}{\frac{m(m-1)\cdots(m-k+1)}{m^k}}\cdot\frac{\lambda^k}{k!}\cdot\n{2}{\Bigl(1-\frac\lambda m\Bigr)^m}\cdot\n{3}{\Bigl(1-\frac\lambda m\Bigr)^{-k}}$$
1 arriba | se acerca a 1
2 abajo | se acerca a $e^{-\lambda}$
3 arriba | se acerca a 1
:::

El primero es un producto de $k$ cocientes como $(m-1)/m$, y todos se acercan a 1. El tercero también, porque $k$ no crece. El segundo es la definición de $e^{-\lambda}$. Queda $e^{-\lambda}\lambda^k/k!$. **Queda probado (a).**
:::usa binomial a
Es la probabilidad de $k$ síes en $m$ intentos con probabilidad $\lambda/m$.
:::
:::cuenta Con λ = 2 y k = 0
Con 10 ratos, $0.8^{10}=0.107$. Con 1000, $0.998^{1000}=0.135$. Ya es $e^{-2}$.
:::
### 2. Media
El término de $k=0$ vale cero. En los demás, una $k$ se cancela con el factorial:
:::anota
$$E(X)=\sum_{k\ge1}\n{1}{k}\,e^{-\lambda}\frac{\lambda^k}{k!}=\lambda\sum_{k\ge1}\n{2}{e^{-\lambda}\frac{\lambda^{k-1}}{(k-1)!}}=\lambda$$
1 abajo | se cancela con la última de $k!$
2 abajo | otra vez las probabilidades de una Poisson: suman 1
:::
:::usa esperanza ficha
La esperanza es cada valor por su probabilidad.
:::
### 3. Varianza
Con $k(k-1)$ se cancelan dos factores y salen dos $\lambda$. Entonces $E[X(X-1)]=\lambda^2$. Como $X^2=X(X-1)+X$:
:::anota
$$V(X)=\n{1}{\lambda^2+\lambda}-\n{2}{\lambda^2}=\lambda$$
1 arriba | el promedio de $X^2$
2 abajo | el cuadrado de la media
:::

**Queda probado (b).**
:::cuenta Con λ = 2
$E(X^2)=4+2=6$ y $V(X)=6-4=2$.
:::
### 4. Suma
Para que la suma sea $k$, la primera vale $j$ y la segunda, $k-j$. Se suman todos los repartos:
:::anota
$$e^{-(\lambda_X+\lambda_Y)}\frac1{k!}\n{1}{\sum_j\binom kj\lambda_X^{\,j}\,\lambda_Y^{\,k-j}}=e^{-(\lambda_X+\lambda_Y)}\frac{(\lambda_X+\lambda_Y)^k}{k!}$$
1 abajo | es $(\lambda_X+\lambda_Y)^k$, desarrollado
:::

Es la fórmula con media $\lambda_X+\lambda_Y$. **Queda probado (c).**
:::usa independencia
Con conteos independientes, la probabilidad de cada reparto es un producto.
:::

## Un ejemplo resuelto
Una posta recibe 2 reclamos por día. Hoy llegaron 5. ¿Pasó algo?

| Reclamos | 0 | 1 | 2 | 3 | 4 | 5 o más |
|:--|--:|--:|--:|--:|--:|--:|
| Probabilidad | 0.135 | 0.271 | 0.271 | 0.180 | 0.090 | 0.053 |

Un día con 5 o más ocurre 5 de cada 100 veces sin que nada haya cambiado: unos 19 días al año. Un solo día no es una señal.

**En una semana** se esperan 14, con desviación $\sqrt{14}=3.7$. Si llegan 30, son 4.3 desviaciones de más: ahí sí hay que mirar.

**Una tasa con su intervalo.** En un distrito de 4000 nacimientos hubo 12 muertes. La tasa es 3 por mil. El azar de un conteo de 12 va de 6.2 a 21.0, y la tasa, de 1.6 a 5.2 por mil. Se calcula arriba, en la calculadora.

## Problemas
### Día sin reclamos
Una oficina recibe 3 quejas por día, en promedio. ¿Cuál es la probabilidad de un día sin quejas?
:::respuesta 0.05
Correcto.
:::
:::si 0.95
Esa es la probabilidad de recibir al menos una.
:::
:::pista
Con $k=0$, la fórmula queda en $e^{-\lambda}$.
:::
:::solución
$e^{-3}=0.0498$. Uno de cada veinte días.
:::
### Dos postas juntas
Una posta recibe 1.5 reclamos por día y otra, 2.5. ¿Cuál es la probabilidad de que en un día no haya reclamos en ninguna de las dos?
:::respuesta 0.018
Correcto.
:::
:::si 0.305
Sumaste las dos probabilidades. Tienen que pasar las dos cosas a la vez.
:::
:::pista
La suma es Poisson. ¿Con qué media?
:::
:::solución
La media es $1.5+2.5=4$, y $e^{-4}=0.018$. También sale al multiplicar: $0.223\cdot0.082=0.018$.
:::
### Desviación en una semana
Un hospital recibe un caso cada dos días, en promedio. ¿Cuál es la desviación estándar del número de casos en una semana?
:::respuesta 1.87
Correcto.
:::
:::si 3.5
Esa es la media de la semana, y también la varianza. Falta la raíz.
:::
:::si 4.95
Multiplicaste la desviación de un día por 7. Lo que se multiplica por 7 es la varianza.
:::
:::pista
Primero la media de los siete días.
:::
:::solución
La media es $0.5\cdot7=3.5$. La desviación es $\sqrt{3.5}=1.87$ casos.
:::
### Cero casos entre trescientos
Se vacunó a 300 personas y ninguna tuvo una reacción grave. ¿Hasta qué riesgo, en porcentaje, es compatible con ese cero en 95 de cada 100 estudios?
:::respuesta 1 %
Correcto. Es la "regla del tres": 3 entre el número de personas.
:::
:::si 0
Con riesgo de 0.5 % se esperan 1.5 casos, y un cero aparece el 22 % de las veces.
:::
:::si 5
Ese es el 5 % que se deja fuera, no el riesgo.
:::
:::pista
Busca la media $\lambda$ que da cero con probabilidad 0.05.
:::
:::solución
$e^{-\lambda}=0.05$ da $\lambda=3.0$ casos esperados. En 300 personas es un riesgo de $3/300=1$ %. Con riesgos mayores, el cero sería muy raro.
:::
### Varianza mayor que la media
En 200 comunidades se cuentan los casos de dengue. La media es 4 y la varianza, 12. ¿Qué indica?
:::opciones
- Los casos no aparecen sueltos: unas comunidades tienen más riesgo, o un caso trae otros :: Correcto. La Poisson daría varianza 4. Se usa la binomial negativa.
- Hay un error de cálculo, porque la varianza tiene que ser 4 :: Eso vale solo si los conteos son Poisson. Los datos no están obligados.
- La muestra es muy grande :: El tamaño no cambia la relación entre la media y la varianza.
:::
:::pista
¿Un caso de dengue hace más probable otro cerca?
:::
:::solución
Falla que los hechos sean sueltos o que la tasa sea igual en todas partes. La varianza es tres veces la media. Con la Poisson, los errores estándar saldrían demasiado chicos: [[binomial-negativa|binomial negativa]].
:::

## Cuándo no vale
- **Si un hecho trae otros,** como contagios o reclamos por un mismo corte de luz. La varianza supera a la media.
- **Si el conteo tiene un tope cercano.** Los hijos vacunados de una familia no pasan del número de hijos: ahí va la [[binomial]].
- **Si los periodos o las poblaciones son distintos,** se comparan tasas, no conteos, con una [[regresion-conteos|regresión de Poisson]]. Un distrito con el doble de gente tiene el doble de casos con el mismo riesgo.
- **Si hay muchos más ceros** de los que da $e^{-\lambda}$, puede haber dos grupos: quienes nunca podrían tener el hecho y los demás.
- **Si las personas estuvieron tiempos distintos,** se divide entre el tiempo de cada una: [[incidencia|tasa de incidencia]].
- **Las llegadas al azar forman cola** aunque el personal alcance en promedio: ve [[colas|espera y ocupación]].
- **Cuándo llega cada uno,** y qué pasa si se separan por tipo, está en [[llegadas]].
- **Para vigilar un conteo mes a mes,** los límites salen de esta distribución: [[grafico-conteos]].

## En R
```r
dpois(0:4, 2)                      # 0.135 0.271 0.271 0.180 0.090
1 - ppois(4, 2)                    # 0.0527
poisson.test(12, T = 4)$conf.int   # 1.55 5.24, por mil nacimientos
-log(0.05)                         # 3.00
```

## Para el informe
:::anota
"Hubo 12 muertes en 4000 nacimientos: {1:3.0 por mil} ({2:IC 95 %: 1.6 a 5.2})."
1 arriba | la tasa, con su base
2 abajo | con 12 casos, el azar pesa mucho
:::

## Dónde leerlo
<a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.6.6.19, en inglés: fórmulas y propiedades. La deducción desde la binomial está en <a href="https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/05%3A_Distributions_and_Densities/5.01%3A_Important_Distributions" target="_blank" rel="noreferrer">Introduction to Probability</a>, sección 5.1.

## Explícalo sin mirar
1. Cómo se llega a la Poisson desde la binomial.
1. Por qué cinco reclamos en un día no son una señal.
1. Qué dice un cero entre 300 personas.
1. Qué revela una varianza mayor que la media.
:::modelo Qué dice un cero entre 300 personas.
No dice que el riesgo sea cero. Si el riesgo fuera de medio por ciento, se esperarían uno o dos casos y aun así saldría cero muchas veces. Con un riesgo de 1 % se esperan 3 casos y un cero sale solo 5 de cada 100 veces. Por eso el cero permite descartar riesgos mayores que 1 %, y ninguno menor.
- Un cero es compatible con riesgos chicos.
- El límite sale de cuántos casos se esperaban.
- El límite baja con más personas: 3 entre $n$.
falta | Decir "no hay riesgo".
:::
