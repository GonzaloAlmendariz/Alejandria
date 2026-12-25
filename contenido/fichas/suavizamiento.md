---
en: simple exponential smoothing, Holt-Winters, ETS
simbolos: ["ℓ_t", "α"]
alias: [suavizamiento exponencial, suavización exponencial, Holt, Holt-Winters, ETS, alisado exponencial, exponential smoothing]
preguntas: ["¿Cómo pronostico dando más peso a lo reciente?", "¿Qué significa el alfa del suavizamiento?"]
respuesta: "Cada dato nuevo corrige el nivel anterior en una parte del error. El resultado es un promedio en el que lo reciente pesa más y lo antiguo se va olvidando."
formula: |
  $$\ell_t=\n{1}{\alpha}\,\n{2}{y_t}+(1-\alpha)\,\n{3}{\ell_{t-1}}$$
  1 abajo | cuánto se le cree al dato nuevo
  2 arriba | el dato de hoy
  3 abajo | lo que se creía ayer
  lee | el nivel de hoy es alfa por el dato de hoy, más uno menos alfa por el nivel de ayer.
figura: suavizamiento
calculadora: suavizamiento
apuesta:
  p: "Con $\\alpha=0.5$, ¿cuánto pesa el dato de hace tres semanas frente al de hoy?"
  o: ["La octava parte", "La tercera parte", "Lo mismo"]
  x: "Cada semana hacia atrás, el peso se multiplica por 0.5: la mitad, la cuarta y la octava parte."
confunde:
  - [media-bayes, "Las dos corrigen lo que se creía con un dato nuevo. Ahí el peso sale de los errores de cada fuente. Aquí se elige $\\alpha$ mirando con cuál se habría pronosticado mejor."]
---
## Notación
Cuatro semanas seguidas llegan 1, 3, 4 y 8 reclamos. Se parte de un nivel 1 y se usa $\alpha=0.5$.
- $t$ | **La semana,** de la primera a la última. |
- $y_t$ | **El dato** de la semana $t$. | $1,\;3,\;4,\;8$
- $\ell_t$ | **El nivel** después de ver ese dato. Es también el pronóstico para lo que viene. | $1,\;2,\;3,\;5.5$
- $\alpha$ | **Cuánto se corrige,** entre 0 y 1. | $0.5$
- $e_t=y_t-\ell_{t-1}$ | **El error:** el dato menos lo que se esperaba. | $8-3=5$
- $\sigma^2$ | **La varianza de esos errores.** |
- $k$ | **Cuántos periodos atrás** está un dato. |
- $h$ | **Cuántos periodos adelante** se pronostica. |
- $\hat y_{t+h}$ | **El pronóstico** para dentro de $h$ periodos. | $5.5$

### Símbolos de fichas anteriores
- $\sum$ | **Sumar** sobre todos los periodos. |
- $V$ | **La varianza.** |

## Definición y supuestos
Se avanza semana por semana. El pronóstico es una línea plana en el último nivel: $\hat y_{t+h}=\ell_t$.

Se supone que:
1. La serie no tiene una tendencia ni una estación claras.
1. Su nivel puede ir cambiando sin aviso.
1. Para (c), cada error tiene promedio cero, la misma varianza y no se relaciona con los otros.

**Con tendencia o estación** se agrega un nivel para cada una, con su propia corrección:

| Método | Qué sigue | Pronóstico |
|:--|:--|:--|
| Simple | el nivel | una línea plana |
| Holt | el nivel y la pendiente | una recta |
| Holt con freno | igual, y la pendiente se apaga | se curva hasta quedar plano |
| Holt-Winters | el nivel, la pendiente y cada mes | la recta más la forma del año |

## Teorema
### a. Un promedio que olvida
:::anota
$$\ell_t=\sum_{k=0}^{t-1}\n{1}{\alpha(1-\alpha)^k}\,y_{t-k}+\n{2}{(1-\alpha)^t}\,\ell_0$$
1 abajo | el peso del dato de hace $k$ periodos
2 arriba | lo que queda del comienzo
:::

Todos los pesos suman 1.
### b. Una corrección
:::anota
$$\ell_t=\ell_{t-1}+\n{1}{\alpha\,e_t}$$
1 abajo | una parte del error
:::
### c. El margen crece
:::anota
$$V(y_{t+h}-\ell_t)=\sigma^2\big[1+\n{1}{(h-1)\,\alpha^2}\big]$$
1 abajo | mientras más se corrige, más incierto lo lejano
:::

## Demostración
**El plan.** Para (a) se reemplaza el nivel de ayer por su propia fórmula, una y otra vez, y se ve cómo se forman los pesos. Para (b) solo se reordena. Con (b), el nivel futuro es el de hoy más las correcciones que falten, y para (c) basta sumar sus varianzas.

### 1. Hacia atrás
Se pone en la fórmula la expresión de $\ell_{t-1}$:
:::anota
$$\ell_t=\alpha y_t+\n{1}{\alpha(1-\alpha)}y_{t-1}+\n{2}{(1-\alpha)^2}\ell_{t-2}$$
1 abajo | peso del dato anterior
2 abajo | falta abrir este nivel
:::

Cada vez que se repite, aparece un dato más con un factor $(1-\alpha)$ más. Al llegar al comienzo queda $(1-\alpha)^t\ell_0$.

Los pesos suman 1 porque en cada paso se reparte lo que había: de $(1-\alpha)^k$, una parte $\alpha$ va al dato y el resto sigue. **Queda probado (a).**
:::usa sumatorias
Se abre la suma término por término.
:::
:::cuenta Con las cuatro semanas
Los pesos son 0.5, 0.25, 0.125 y 0.0625, y queda 0.0625 para el comienzo. La suma: $4+1+0.375+0.0625+0.0625=5.5$.
:::
### 2. El error
$\alpha y_t+(1-\alpha)\ell_{t-1}=\ell_{t-1}+\alpha(y_t-\ell_{t-1})$, y el paréntesis es $e_t$. **Queda probado (b).**
:::cuenta Con las cuatro semanas
En la última: $3+0.5\cdot5=5.5$.
:::
### 3. Lo que falta para llegar
Dentro de $h$ periodos el dato será el nivel anterior más su error, y ese nivel ya habrá recibido $h-1$ correcciones:
:::anota
$$y_{t+h}-\ell_t=\n{1}{e_{t+h}}+\n{2}{\alpha(e_{t+1}+\dots+e_{t+h-1})}$$
1 abajo | el error de ese día
2 abajo | $h-1$ correcciones
:::

Los errores no se relacionan, así que las varianzas se suman: $\sigma^2+(h-1)\alpha^2\sigma^2$. **Queda probado (c).**
:::usa var-combinacion
La varianza de una suma de cosas sin relación es la suma de sus varianzas, con cada número al cuadrado.
:::
:::cuenta Con las cuatro semanas
A cinco semanas: $1+4\cdot0.25=2$. La varianza es el doble que a una semana.
:::

## Un ejemplo resuelto
Una línea de ayuda recibe unas 50 llamadas por día. Con los datos de un año se eligió $\alpha=0.3$, el valor con menos error al pronosticar el día siguiente. Los errores tienen una desviación de 5. Hoy llegaron 60.
:::anota
$$\ell=50+\n{1}{0.3}\cdot\n{2}{10}=\n{3}{53}$$
1 arriba | se corrige 30 %
2 abajo | llegaron 10 más
3 arriba | pronóstico para cada día que viene
:::

- **Para mañana,** el margen es $1.96\cdot5=9.8$: entre 43 y 63 llamadas.
- **Para dentro de 12 días,** la desviación es $5\sqrt{1+11\cdot0.09}=7.05$, y el margen, 13.8.

**Leer el $\alpha$.** Cerca de 0, la serie va y viene sobre un nivel estable, y conviene promediar mucho. Cerca de 1, cambia de nivel a cada rato y solo importa el último dato.

## Problemas
### Nivel después de un dato
El nivel es 200 y $\alpha=0.2$. Llega un dato de 250. ¿Cuál es el nuevo nivel?
:::respuesta 210
Correcto.
:::
:::si 240
Cambiaste los pesos. El dato nuevo pesa 0.2 y lo anterior, 0.8.
:::
:::si 225
Promediaste por igual.
:::
:::pista
El error es 50. Se corrige la quinta parte.
:::
:::solución
$200+0.2\cdot50=210$.
:::
### Peso de un dato antiguo
Con $\alpha=0.4$, ¿qué peso tiene el dato de hace dos periodos?
:::respuesta 0.144 0.0005
Correcto.
:::
:::si 0.16
Elevaste 0.4 al cuadrado. Lo que se repite es lo que no se corrige, 0.6.
:::
:::si 0.24
Ese es el de hace un periodo.
:::
:::pista
$0.4\cdot0.6^2$.
:::
:::solución
$0.4\cdot0.36=0.144$.
:::
### Desviación a nueve periodos
Los errores tienen desviación 4 y $\alpha=0.5$. ¿Cuál es la desviación del pronóstico a 9 periodos?
:::respuesta 6.93 0.01
Correcto.
:::
:::si 4
Esa es la de un periodo.
:::
:::si 12
Sería con $\alpha=1$, donde cada error se queda entero.
:::
:::pista
$1+8\cdot0.25$.
:::
:::solución
$4\sqrt3=6.93$.
:::
### Alfa igual a uno
El programa elige $\alpha=1$. ¿Qué está haciendo?
:::opciones
- Repite el último dato :: Correcto. El nivel es siempre el dato más reciente, y lo demás se olvida por completo.
- Promedia toda la serie :: Eso se parece a un $\alpha$ muy chico.
- Falló :: Es un resultado válido. Dice que el pasado no agrega nada al último dato.
:::
:::pista
Reemplaza $\alpha$ por 1 en la fórmula.
:::
:::solución
$\ell_t=y_t$. Pasa mucho con precios. También puede señalar una tendencia que el método simple no sigue.
:::
### Antigüedad de lo que se usa
Demuestra que, con una serie muy larga, la edad promedio de los datos, contada con sus pesos, es $(1-\alpha)/\alpha$ periodos.
:::pista
Llama $m$ a esa edad promedio. Con peso $\alpha$ la edad es 0. Con el resto, es un periodo más que la de ayer.
:::
:::solución
El promedio cumple $m=\alpha\cdot0+(1-\alpha)(1+m)$. Al despejar, $m\,\alpha=1-\alpha$ y $m=(1-\alpha)/\alpha$. Con $\alpha=0.2$ son 4 periodos; con 0.5, uno.
:::

## Cuándo no vale
- **Con tendencia,** el método simple llega siempre tarde. Se usa Holt, y mejor con freno: una recta que no para suele exagerar a largo plazo.
- **Con estación,** Holt-Winters. Si el salto de cada diciembre crece con las ventas, en su forma multiplicativa.
- **No explica nada.** Dice qué viene si todo sigue igual, no por qué.
- **Con pocos datos,** el nivel inicial pesa mucho. Con 10 periodos y $\alpha=0.1$ todavía vale 35 %.
- **Si casi todos los meses son cero** se usa otro método: [[demanda-intermitente]].
- **Para detectar un cambio en vez de pronosticar,** se usa el mismo promedio con límites: [[ewma]].

## En R
```r
y <- c(1, 3, 4, 8); a <- .5; l <- 1
for (v in y) l <- l + a * (v - l); l                                     # 5.5
a * (1 - a)^(0:3)                                                        # 0.5 0.25 0.125 0.0625
round(5 * sqrt(1 + 11 * .3^2), 2)                                        # 7.05
f <- HoltWinters(Nile, beta = FALSE, gamma = FALSE); round(f$alpha, 2)   # 0.25, lo elige solo
```
Con el paquete `forecast`, `ets(y)` prueba las variantes y da los intervalos.

## Para el informe
"El pronóstico usa suavizamiento exponencial, que da más peso a los días recientes. El peso se eligió con los datos de 2025. Para mañana se esperan 53 llamadas, entre 43 y 63."

## Dónde leerlo
<a href="https://otexts.com/fpp2/exponential-smoothing.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 7</a>, de Hyndman y Athanasopoulos, en inglés: el método simple, los de tendencia y estación, y el modelo que da sus intervalos.

## Explícalo sin mirar
1. Qué hace el método con cada dato nuevo.
1. Qué significa un $\alpha$ grande y uno chico.
1. Por qué los pesos bajan cada vez más.
1. Qué pasa con el margen al alejarse.
:::modelo Qué significa un $\alpha$ grande y uno chico.
El alfa dice cuánto le creo al último dato. Si es grande, el pronóstico cambia mucho con cada dato, porque supongo que la serie de verdad se movió. Si es chico, casi no lo muevo, porque supongo que fue una variación pasajera. No lo elijo a gusto: pruebo cuál habría pronosticado mejor los datos que ya tengo.
- Grande: sigue de cerca lo último.
- Chico: promedia mucha historia.
- Se elige con los errores de pronóstico.
falta | Decir que siempre conviene un alfa grande por ser lo más actual.
:::
