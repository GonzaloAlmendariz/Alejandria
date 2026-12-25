---
en: random walk, unit root
simbolos: ["y_t"]
alias: [paseo al azar, random walk, caminata aleatoria, raíz unitaria, unit root, serie no estacionaria, estacionariedad, regresión espuria, prueba de Dickey-Fuller]
preguntas: ["¿El dólar volverá a su nivel normal?", "¿Por qué dos series sin relación salen significativas?"]
respuesta: "Es una serie que cada día parte de donde quedó y suma un cambio al azar. No tiene un nivel al que volver, y se aleja cada vez más."
formula: |
  $$y_t=\n{1}{y_{t-1}}+\n{2}{\varepsilon_t}$$
  1 abajo | donde quedó ayer
  2 abajo | un cambio al azar
  lee | el valor de hoy es el de ayer más un cambio que nadie puede prever.
figura: paseo-azar
apuesta:
  p: "Una serie sube o baja al azar cada día, sin preferencia. Lleva un mes subiendo. ¿Qué se espera mañana?"
  o: ["Lo mismo que hoy", "Que siga subiendo", "Que baje, porque ya subió mucho"]
  x: "El cambio de mañana no sabe nada de los anteriores. El mejor pronóstico es el último valor."
confunde:
  - [dos-tendencias, "Allí se advierte que dos series que crecen se parecen siempre. Aquí se ve que pasa incluso sin tendencia."]
  - [regresion-media, "Una medición con ruido vuelve hacia su promedio. Un paseo al azar no tiene promedio al que volver."]
---
## Notación
El precio del dólar en un país inventado empieza en un valor conocido y cada día cambia al azar.

- $y_t$ | **El valor del día $t$,** medido desde el inicio. $y_0=0$. |
- $\varepsilon_t$ | **El cambio del día.** Promedio 0, independiente de los demás. |
- $\sigma$ | **Desviación del cambio de un día.** | $2$ céntimos
- $h$ | **Días hacia adelante que se pronostica.** | $25$

### Símbolos de fichas anteriores
- $V(\cdot),\;\text{Cov}(\cdot,\cdot)$ | **Varianza y covarianza.** |
- $E(\cdot)$ | **Promedio a la larga.** |

## Definición y supuestos
:::anota
$$y_t=\n{1}{\varepsilon_1+\varepsilon_2+\dots+\varepsilon_t}$$
1 abajo | todo lo que pasó queda dentro
:::

1. Los cambios tienen promedio 0 y la misma varianza $\sigma^2$.
1. Son independientes.

**La diferencia con una serie estable:** si $y_t=0.8\,y_{t-1}+\varepsilon_t$, cada golpe se va olvidando y la serie vuelve a su nivel. Con 1 en vez de 0.8, **ningún golpe se olvida.** Por eso se dice que tiene una raíz unitaria.

## Teorema
### a. Se aleja sin límite
$V(y_t)=t\,\sigma^2$.
### b. El mejor pronóstico es el último valor
$E(y_{t+h}\mid y_t)=y_t$, con error de $\sigma\sqrt h$.
### c. Los valores cercanos se parecen
Para $s\le t$,
:::anota
$$\text{Corr}(y_s,y_t)=\sqrt{\frac{\n{1}{s}}{\n{2}{t}}}$$
1 arriba | el día anterior
2 abajo | el día posterior
:::

## Demostración
**El plan.** Se escribe la serie como una suma de cambios independientes y se cuentan cuáles comparten dos días.

### 1. Varianza
$y_t$ es la suma de $t$ cambios independientes, cada uno con varianza $\sigma^2$. **Queda probado (a).**
:::usa var-combinacion
La varianza de una suma de variables independientes es la suma de sus varianzas.
:::
:::cuenta Un mes de cambios
Con $\sigma=2$ y 25 días, la varianza es $25\cdot4=100$ y la desviación, 10 céntimos.
:::
### 2. Pronóstico
Desde hoy faltan $h$ cambios:
:::anota
$$y_{t+h}=y_t+\n{1}{\varepsilon_{t+1}+\dots+\varepsilon_{t+h}}$$
1 abajo | promedio 0, varianza $h\sigma^2$
:::
Lo que falta no depende de lo que ya pasó. En promedio vale 0 y su desviación es $\sigma\sqrt h$. **Queda probado (b).**
:::cuenta A 25 días
El intervalo de 95 % es el valor de hoy $\pm1.96\cdot10$: unos 20 céntimos a cada lado.
:::
### 3. Parecido entre dos días
$y_s$ e $y_t$ comparten los primeros $s$ cambios. Los demás son independientes. Entonces $\text{Cov}(y_s,y_t)=s\sigma^2$, y
:::anota
$$\frac{\n{1}{s\,\sigma^2}}{\n{2}{\sqrt{s\sigma^2}\sqrt{t\sigma^2}}}=\sqrt{\frac st}$$
1 arriba | lo que comparten
2 abajo | las dos desviaciones
:::
**Queda probado (c).**
:::cuenta Días 81 y 100
$\sqrt{0.81}=0.9$. Diecinueve días después, todavía se parecen casi por completo.
:::

## Un ejemplo resuelto
**¿Qué pasa al comparar dos paseos que no tienen relación?** Se simularon miles de parejas y a cada una se le ajustó una recta.

| Largo de las series | Veces que la relación salió significativa |
|--:|--:|
| 20 | 49 % |
| 50 | 67 % |
| 200 | 84 % |

Debería ser 5 %. **Y empeora con más datos,** al revés de lo que se espera.

:::anota
$$\text{valores }y_t\;\Rightarrow\;\n{1}{84\,\%}\qquad\text{cambios }y_t-y_{t-1}\;\Rightarrow\;\n{2}{5\,\%}$$
1 arriba | falsas alarmas
2 abajo | las que corresponden
:::

**La salida más simple es comparar los cambios,** que sí son independientes.

## Problemas
### Error de un pronóstico a 16 días
El cambio diario de un precio tiene desviación de 3 soles. ¿Cuál es el error de un pronóstico a 16 días?
:::respuesta 12 0.05 soles
Correcto.
:::
:::si 48
Se suman las varianzas, no las desviaciones.
:::
:::pista
$3\sqrt{16}$.
:::
:::solución
$12$ soles. Para duplicar el error hay que ir cuatro veces más lejos.
:::
### Pronóstico de un paseo
Un precio que se comporta como un paseo al azar valió 48, 50 y 53 en los últimos tres días. ¿Cuál es el mejor pronóstico para mañana?
:::respuesta 53 0.001
Correcto.
:::
:::si 55.5
Eso prolonga la subida. En un paseo al azar, haber subido no dice nada del siguiente cambio.
:::
:::si 50.33
Ese es el promedio de los tres. La serie no vuelve a un promedio.
:::
:::pista
El cambio de mañana tiene promedio 0.
:::
:::solución
$53$, el último valor.
:::
### Parecido entre dos fechas
En un paseo al azar que empezó en 0, ¿cuál es la correlación entre el valor del día 36 y el del día 100?
:::respuesta 0.6 0.001
Correcto.
:::
:::si 0.36
Falta la raíz.
:::
:::pista
$\sqrt{36/100}$.
:::
:::solución
$0.6$. Con 100 días no hay 100 datos independientes.
:::
### Serie con nivel o sin nivel
La temperatura de enero en una ciudad fue muy alta este año. El tipo de cambio también. ¿En cuál esperarías que el próximo año esté más cerca de lo habitual?
:::opciones
- En la temperatura, porque tiene un nivel al que vuelve :: Correcto. El tipo de cambio se parece más a un paseo: se queda donde está.
- En las dos por igual :: Una olvida los golpes y la otra los guarda.
- En el tipo de cambio, porque el mercado corrige :: Si se supiera que va a bajar, ya habría bajado.
:::
:::pista
¿Cuál recuerda lo que pasó?
:::
:::solución
Antes de decir que algo "volverá a lo normal" hay que ver si tiene un nivel normal.
:::
### Cambios de varios días
Demuestra que los cambios de dos semanas que no se superponen no tienen correlación, aunque los valores sí la tengan.
:::pista
Escribe cada cambio semanal como suma de cambios diarios.
:::
:::solución
El cambio de la primera semana es $y_7-y_0=\varepsilon_1+\dots+\varepsilon_7$ y el de la segunda, $y_{14}-y_7=\varepsilon_8+\dots+\varepsilon_{14}$. No comparten ningún cambio diario, y todos son independientes. Su covarianza es 0. En cambio, $y_7$ e $y_{14}$ comparten siete.
:::

## Cuándo no vale
- **Pocas series son un paseo exacto.** Muchas vuelven a su nivel, pero tan lento que en 30 años no se nota.
- **La prueba para distinguirlas detecta poco** con series cortas. No rechazar que sea un paseo no prueba que lo sea.
- **Con tendencia,** el pronóstico agrega el cambio promedio por día.
- **Comparar solo los cambios pierde algo:** no se ve si dos series se mueven juntas a la larga. Para eso está la [[cointegracion]].

## En R
```r
set.seed(7)
sig <- function(n, f = identity) mean(replicate(2000, {
  a <- f(cumsum(rnorm(n))); b <- f(cumsum(rnorm(n))); summary(lm(a ~ b))$coef[2, 4] < .05 }))
round(c(valores = sig(50), cambios = sig(50, diff)), 2)     # cerca de 0.66 y 0.05
2 * sqrt(25); sqrt(81 / 100)                                # 10 y 0.9
```

## Para el informe
"Las dos series se comportan como paseos al azar, así que se compararon sus cambios mensuales y no sus niveles. En los cambios no hay relación."

## Dónde leerlo
El <a href="https://otexts.com/fpp2/stationarity.html" target="_blank" rel="noreferrer">libro de Hyndman y Athanasopoulos</a> explica qué es una serie estable y cómo se consigue una con diferencias. En inglés.

## Explícalo sin mirar
1. Por qué un paseo al azar se aleja cada vez más.
1. Por qué el mejor pronóstico es el último valor.
1. Por qué dos paseos sin relación parecen relacionados.
:::modelo Por qué dos paseos sin relación parecen relacionados.
Cada paseo se queda mucho tiempo arriba o abajo de donde empezó, porque no olvida nada. Al ponerlos juntos, es fácil que los dos tengan una larga parte alta y otra baja, y eso da una correlación. La prueba cree que cada día es un dato nuevo, cuando casi todo lo de hoy ya estaba ayer.
- Los valores vecinos comparten casi toda su historia.
- Hay muchos menos datos independientes de los que parece.
- Los cambios de un día a otro sí son independientes.
falta | Que con más días el problema empeora en vez de mejorar.
:::
