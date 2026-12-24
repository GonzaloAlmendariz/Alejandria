---
en: balanced sampling, cube method
simbolos: ["Σ xᵢ/πᵢ"]
alias: [método del cubo, muestreo equilibrado, muestra balanceada, muestreo balanceado, balanced sampling, cube method, deville tillé, samplecube, fase de vuelo, fase de aterrizaje]
preguntas: ["¿Cómo sorteo aulas que coincidan con el total por turno, ciclo y tamaño a la vez?", "¿Qué es el muestreo equilibrado que usa la ENDES?"]
respuesta: "Es un sorteo que respeta la probabilidad de cada unidad y, a la vez, reproduce casi exactamente los totales que ya conoces."
formula: |
  $$\n{1}{\sum_{i\in\mathcal S}\frac{x_i}{\pi_i}}=\n{2}{\sum_{i=1}^Nx_i}$$
  1 arriba | la matrícula total que estimas con las aulas que salieron
  2 abajo | la matrícula total del registro, que ya conoces
  lee | el total que estimas con la muestra es igual al que ya conoces.
figura: cubo
apuesta:
  p: "Conoces la matrícula de todas las aulas. ¿Por qué no elegir a mano la muestra que más se acerca al total?"
  o: ["Porque dejaría de ser un sorteo y no podrías calcular el error", "Porque tomaría demasiado tiempo", "Porque ninguna muestra da el total exacto"]
  x: "En el cubo cada aula conserva la probabilidad que le diste. A mano, algunas aulas no saldrían nunca y no sabrías cuáles."
confunde:
  - [calibracion, "**\"Si la muestra reproduce la matrícula, también acierta en lo que se pregunta.\"** Es falso, salvo que lo que preguntas dependa solo de la matrícula. Lo demás sigue sujeto al azar. El cubo iguala los totales antes de salir a campo. Calibrar los iguala después, cambiando los pesos."]
  - [estratos, "Estratificar es un caso particular: equilibras el número de elegidos en cada estrato."]
---
## Notación
Tres aulas de 10, 20 y 30 alumnos, cada una con probabilidad $\tfrac12$.
:::anota
$$s=(\n{1}{1},\n{2}{1},\n{3}{0})$$
1 arriba | el aula de 10 sale
2 abajo | la de 20 también
3 arriba | la de 30 no
:::
- $\pi$ | **Las probabilidades que fijas,** $(\pi_1,\dots,\pi_N)$. Es un punto dentro del cubo. | $(\tfrac12,\tfrac12,\tfrac12)$
- $s$ | **Una muestra,** $(s_1,\dots,s_N)$, con 1 si sale y 0 si no. Es una esquina. | $(1,1,0)$
- $x_i$ | **Lo que ya conoces** de cada unidad, antes de sortear. | $10,20,30$
- $a_i=x_i/\pi_i$ | **Lo que aporta al total estimado** si sale. | $20,40,60$
- $u$ | **Una dirección** en la que se puede avanzar. | por ejemplo, $(1,1,-1)$
- $K$ | **Cuántas condiciones** pides. | $1$
- $\lambda_1,\;\lambda_2$ | **Cuánto se puede avanzar** hacia cada lado antes de chocar. | $\tfrac12$ y $\tfrac12$
- $q$ | **El punto donde estás** en un paso cualquiera. |
- $m$ | **Cuántas unidades faltan decidir.** |

### Símbolos de fichas anteriores
- $N$ | **Cuántas unidades hay.** | $3$

## Definición y supuestos
Una muestra está **equilibrada** en $x$ si el total estimado es exacto:
:::anota
$$\sum_{i=1}^N\n{1}{a_i}\,\n{2}{s_i}=\n{3}{\sum_{i=1}^Nx_i}$$
1 arriba | lo que aporta el aula si sale: sus alumnos entre su probabilidad
2 abajo | 1 si sale, 0 si no
3 arriba | todos los alumnos del registro
lee | lo que suman las aulas que salieron es justo el total que ya conocías.
:::
Cada condición es una ecuación con las $s_i$ como incógnitas. Es un plano que corta el cubo, y pasa por $\pi$, porque $\sum a_i\pi_i=\sum x_i$.

**El método.** Empieza en $\pi$ y repite:
1. Elige una dirección $u$ dentro del corte: que cumpla $\sum_ia_iu_i=0$ en cada condición, y que no toque las coordenadas que ya son 0 o 1.
1. Avanza hacia un lado o hacia el otro hasta chocar con una cara. Si a un lado hay una distancia $\lambda_1$ y al otro $\lambda_2$, ve al primero con probabilidad $\tfrac{\lambda_2}{\lambda_1+\lambda_2}$.

Cuando ya no hay dirección posible, termina el **vuelo**. Si quedan coordenadas sin decidir, se **aterriza**: se decide lo que falta relajando las condiciones.

Hace falta conocer $x$ de **todas** las unidades antes del sorteo.

## Teorema
### a. Probabilidades de inclusión
:::anota
$$\n{1}{E(s_i)}=\n{2}{\pi_i}$$
1 arriba | qué tan seguido termina saliendo
2 abajo | la probabilidad que fijaste
:::
### b. Equilibrio durante el vuelo
En todo el vuelo se cumple
:::anota
$$\n{1}{\sum_ia_i\,s_i}=\n{2}{\sum_ix_i}$$
1 arriba | el total estimado, en cada punto del camino
2 abajo | el que ya conoces
:::
### c. Unidades sin decidir
Al terminar el vuelo, hay como máximo $K$ coordenadas que no son 0 ni 1.

## Demostración
**El plan.** Las probabilidades son un punto dentro de un cubo, y las muestras son sus esquinas. Se camina al azar desde ese punto hacia los bordes. Hay que probar tres cosas: que en promedio nadie sale favorecido, que los totales no cambian en el camino y que se puede seguir mientras queden más unidades libres que condiciones.

### 1. Posición esperada después de un paso
Estás en un punto $q$. Vas a $q+\lambda_1u$ con probabilidad $\tfrac{\lambda_2}{\lambda_1+\lambda_2}$ y a $q-\lambda_2u$ con $\tfrac{\lambda_1}{\lambda_1+\lambda_2}$. La posición esperada es
:::anota
$$\n{1}{\frac{\lambda_2}{\lambda_1+\lambda_2}}(q+\n{2}{\lambda_1u})+\n{3}{\frac{\lambda_1}{\lambda_1+\lambda_2}}(q-\lambda_2u)=\n{4}{q}$$
1 arriba | si el otro lado está lejos, vas más seguido a este
2 abajo | cuánto avanzas
3 arriba | la distancia de un lado es la probabilidad del otro
4 abajo | $\lambda_1\lambda_2$ entra sumando y restando: se cancela
:::
:::usa esperanza ficha
Cada destino por su probabilidad.
:::
:::cuenta En las tres aulas
Con $u=(1,1,-1)$ desde el centro, los dos lados miden $\tfrac12$. Vas a $(1,1,0)$ o a $(0,0,1)$ con la misma probabilidad. El promedio es el centro.
:::
### 2. Posición esperada al final
Después de cada paso, la posición esperada es donde estabas. Entonces la esperada al final es donde empezaste, que es $\pi$. El aterrizaje decide las coordenadas que faltan respetando su valor como probabilidad. **Queda probado (a).**
:::usa promedio-grupo a
El promedio de los promedios condicionales, paso a paso.
:::
:::cuenta En las tres aulas
Sale $(1,1,0)$ o $(0,0,1)$, cada una la mitad de las veces. Cada aula entra con probabilidad $\tfrac12$, como se fijó.
:::
### 3. Total estimado constante
Al avanzar $\lambda u$ desde $q$, el total estimado pasa a ser
:::anota
$$\sum_ia_i(q_i+\lambda u_i)=\n{1}{\sum_ia_iq_i}+\lambda\,\n{2}{\sum_ia_iu_i}$$
1 arriba | el que tenías
2 abajo | elegiste $u$ para que esto sea cero
:::

Al empezar era exacto y lo sigue siendo. **Queda probado (b).**
:::cuenta En las tres aulas
$20\cdot1+40\cdot1+60\cdot(-1)=0$.
:::
### 4. Fin del vuelo
Supón que quedan $m$ coordenadas libres. Buscas $m$ números que cumplan $K$ ecuaciones iguales a cero.
:::anota
$$\n{1}{m}>\n{2}{K}$$
1 arriba | aulas todavía en duda
2 abajo | condiciones que pediste
:::
Mientras sea así, hay más incógnitas que ecuaciones y siempre existe una solución que no es toda ceros: se puede seguir volando. El vuelo solo para cuando $m\le K$. Cada paso decide al menos una coordenada, así que termina. **Queda probado (c).**
:::cuenta En las tres aulas
Al empezar, $m=3$ y $K=1$: se puede avanzar. Después del primer paso las tres ya son 0 o 1, y el vuelo termina.
:::
:::nota Resultado de álgebra que se usa
Que un sistema con más incógnitas que ecuaciones, igualado a cero, tiene soluciones distintas de cero. Se demuestra en [[nucleo|núcleo]], capítulo 16.
:::

## Un ejemplo resuelto
En las tres aulas, la condición es
:::anota
$$\n{1}{20}\,s_1+40\,s_2+60\,s_3=\n{2}{60}$$
1 arriba | 10 alumnos entre un medio
2 abajo | $10+20+30$, los alumnos que hay
:::

Corta al cubo en un cuadrilátero con cuatro puntas:

| Punta | Qué significa | Total estimado |
|---|---|---|
| $(0,0,1)$ | Sale la de 30 | 60 |
| $(1,1,0)$ | Salen la de 10 y la de 20 | 60 |
| $(0,1,\tfrac13)$ | Sale la de 20; la de 30, en duda | hay que aterrizar |
| $(1,0,\tfrac23)$ | Sale la de 10; la de 30, en duda | hay que aterrizar |

Aterrizar en $(0,1,\tfrac13)$ es sortear el aula de 30 con probabilidad un tercio. Si sale, el total estimado es 100, y si no, 40.

Si se lanza una moneda por aula, el error estándar del total es
:::anota
$$\sqrt{\n{1}{10^2}+20^2+30^2}=\n{2}{37.4}$$
1 arriba | el aula de 10 aporta 0 o 20: siempre falla por 10
2 abajo | alumnos, de un total de 60
:::

Con el cubo queda cerca de 21. Con tres aulas el aterrizaje influye mucho. Con más aulas influye cada vez menos.

:::nota Uso en la ENDES
La ficha técnica de la ENDES dice que usa muestreo equilibrado, "conocido también como el método del cubo", con niños menores de 5 años y mujeres en edad fértil entre sus variables.
:::

## Problemas
### Total estimado con dos aulas
Cuatro aulas de 15, 25, 35 y 45 alumnos, con probabilidad $\tfrac12$ cada una. ¿Qué total estima la muestra que tiene a la primera y a la última?
:::respuesta 120
Correcto: es el total real, así que está equilibrada.
:::
:::si 60
Esos son los alumnos de la muestra. Cada uno pesa 2.
:::
:::pista
Cada alumno pesa $1/\pi=2$.
:::
:::solución
:::anota
$$\n{1}{2\cdot(15+45)}=120=\n{2}{15+25+35+45}$$
1 arriba | cada alumno que salió representa a dos
2 abajo | todos los que hay
:::
También lo está la de 25 y 35.
:::
### Probabilidad de un paso del vuelo
Estás en $(1,\tfrac14,\tfrac12)$, con las aulas de 10, 20 y 30. La dirección es $(0,3,-2)$. Hacia un lado llegas a $(1,1,0)$ y hacia el otro a $(1,0,\tfrac23)$. ¿Con qué probabilidad vas al primero?
:::respuesta 0.25
Correcto. Es también la probabilidad que tenía pendiente el aula de 20.
:::
:::si 0.75
Al revés: es más probable ir al lado que está más cerca.
:::
:::si 0.5
Solo si las dos distancias fueran iguales.
:::
:::pista
Para que el promedio no se mueva, es más probable ir al lado que está más cerca.
:::
:::pista
Las distancias son $\lambda_1=\tfrac14$ y $\lambda_2=\tfrac1{12}$.
:::
:::solución
:::anota
$$\frac{\n{1}{1/12}}{\n{2}{1/4+1/12}}=\frac{1/12}{1/3}=\frac14$$
1 arriba | la distancia al otro lado
2 abajo | las dos distancias juntas
:::
:::
### Corte de tamaño fijo
Tres aulas iguales, con probabilidad $\tfrac23$ cada una, y la única condición es que salgan dos. ¿Qué figura es el corte y cuántas veces hay que aterrizar?
:::opciones
- Un triángulo cuyas puntas son esquinas del cubo, y nunca hay que aterrizar :: Correcto. Sus puntas son $(1,1,0)$, $(1,0,1)$ y $(0,1,1)$, y cada una sale un tercio de las veces. Es la muestra simple.
- Un cuadrado, y hay que aterrizar la mitad de las veces :: El plano $s_1+s_2+s_3=2$ solo toca tres esquinas.
- Una línea, y siempre hay que aterrizar :: En tres dimensiones, una ecuación deja un plano.
:::
:::pista
¿Qué esquinas suman 2?
:::
:::solución
La primera.
:::
### Variables para equilibrar
Vas a sortear aulas para medir el consumo de alcohol. ¿Qué variables usarías para equilibrar?
:::opciones
- Turno, ciclo y número de matriculados :: Correcto. Son pocas, las conoces de todas las aulas y es probable que tengan relación con el consumo.
- Todas las del registro, unas cuarenta :: Con cuarenta condiciones y pocas aulas casi no hay fase de vuelo, y casi todo se decide al aterrizar.
- El consumo que declaró cada aula el año pasado en una muestra :: Solo lo tienes de algunas aulas. Hace falta el dato de todas.
:::
:::pista
¿De qué tienes el dato en todas las aulas?
:::
:::solución
La primera. Unas pocas variables, relacionadas con lo que mides.
:::
### Estratificación como caso particular
Muestra que pedir equilibrio en una variable que vale $\pi_i$ si la unidad está en el estrato $h$, y 0 si no, fija cuántas salen de ese estrato.
:::pista
¿Cuánto vale $a_i=x_i/\pi_i$ en cada caso?
:::
:::solución
$a_i$ vale 1 para las del estrato y 0 para las demás. La condición dice que $\sum_{i\in h}s_i=\sum_{i\in h}\pi_i$. A la izquierda está el número de elegidas en el estrato y a la derecha, un número fijo. Si es entero, se cumple siempre. Con una condición así por estrato se obtiene un diseño estratificado.
:::

## Cuándo no vale
- **El error no es el de una muestra simple.** Se calcula con lo que queda de $y$ sin explicar por las $x$. Aquí se enuncia sin demostrar.
- **Con muy pocas unidades o muchas condiciones,** se pierde el equilibrio en el aterrizaje.
- **Equilibrar por algo sin relación con lo que mides** no reduce el error.
- **La falta de respuesta rompe el equilibrio** que lograste. Suele hacer falta [[calibracion|calibrar]] después, con las mismas variables.

:::anota
$$\n{1}{N}=5\text{ aulas},\quad\n{2}{K}=4\text{ condiciones}$$
1 arriba | pocas aulas
2 abajo | un paso de vuelo y hasta cuatro por aterrizar
:::

## En R
```r
library(sampling)
marco <- data.frame(alumnos = round(runif(36, 15, 45)), noche = rep(0:1, 18))
pik <- inclusionprobabilities(marco$alumnos, 8)      # según tamaño, 8 aulas
X <- cbind(pik, marco$alumnos, marco$noche * marco$alumnos)
s <- samplecube(X, pik, comment = FALSE)             # 1 = elegida
rbind(estimado = colSums((X / pik)[s > 0.5, ]), real = colSums(X))
```

## Para el informe
:::anota
"Las aulas se seleccionaron con muestreo equilibrado (método del cubo), con {1:probabilidad proporcional a la matrícula} y {2:equilibrio por turno y ciclo}."
1 arriba | esto va en los pesos
2 abajo | la muestra coincide con el registro en estas dos cosas
:::

## Dónde leerlo
- Deville y Tillé (2004), <i lang="en">Efficient balanced sampling: the cube method</i>.
- Tillé (2011), más aplicado: <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2011002/article/11609-eng.pdf" target="_blank" rel="noreferrer">artículo de Statistics Canada</a>.

## Explícalo sin mirar
1. Qué es una esquina del cubo y qué es el punto de partida.
1. Por qué avanzar así no cambia las probabilidades.
1. Por qué el total estimado se mantiene durante el vuelo.
1. Cuándo hay que aterrizar y qué se pierde.
:::modelo Por qué caminar así no cambia las probabilidades.
En cada paso hay dos destinos posibles, uno a cada lado. La moneda no es pareja: el lado más cercano tiene más probabilidad, justo la necesaria para que el promedio de los dos destinos sea el punto de partida. Si una coordenada está en 1/4 y puede ir a 0 o a 1, va a 0 con 3/4 y a 1 con 1/4. En promedio sigue en 1/4.
- Se sortea entre dos destinos.
- El más cercano es más probable.
- En promedio no se mueve, y eso vale en cada paso.
falta | Decir que la moneda es de mitad y mitad.
:::
