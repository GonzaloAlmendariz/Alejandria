---
en: control chart, statistical process control
simbolos: ["x̄", "R̄", "σ"]
alias: [gráfico de control, control estadístico de procesos, carta de control, Shewhart, SPC, XmR, límites de control, variación común, causa especial, indicador mensual, seguimiento mensual]
preguntas: ["¿Esta baja del mes es para preocuparse?", "¿Cómo sé si un indicador cambió de verdad?", "¿Cada cuánto debo pedir explicaciones?"]
respuesta: "Es la historia de un indicador con dos límites. Entre ellos, los cambios de un mes a otro son los de siempre. Fuera de ellos, algo distinto pasó."
formula: |
  $$\text{límites}=\n{1}{\bar x}\pm2.66\,\n{2}{\bar R}$$
  1 arriba | el promedio de los meses
  2 abajo | lo que suele cambiar de un mes a otro
  lee | los límites son el promedio, más y menos 2.66 veces el cambio medio de un mes a otro.
figura: grafico-control
apuesta:
  p: "La asistencia fue de 62, 66, 61, 65, 63 y 67 %. Este mes bajó a 60. ¿Qué le pides al equipo?"
  o: ["Nada especial, está dentro de lo usual", "Una explicación de la baja", "Volver a lo que hacía el mes pasado"]
  x: "Sube y baja unos 4 puntos cada mes sin que nada cambie. Pedir una explicación hará que alguien invente una."
confunde:
  - [mirar-antes, "**\"Si el dato de este mes es peor que el anterior, el servicio empeoró.\"** Es falso casi siempre. Dos meses seguidos nunca salen iguales. La otra ficha trata cuándo parar un experimento; esta, cuándo reaccionar ante un indicador que se sigue siempre."]
  - [variaciones, "Allí se calcula cuánto subió o bajó. Aquí, si ese cambio es mayor que el de siempre."]
---
## Notación
Un centro de salud anota cada mes qué parte de las citas se cumplió.
:::anota
$$\n{1}{\bar R}=\text{promedio de }\n{2}{|x_t-x_{t-1}|}$$
1 abajo | el cambio medio, sin importar si sube o baja
2 arriba | este mes contra el anterior
:::

- $x_t$ | **El dato del mes** $t$. |
- $\bar x$ | **El promedio** de todos los meses que se usan para fijar los límites. |
- $\sigma$ | **Lo que varía un mes cualquiera** cuando nada ha cambiado. | sigma

## Definición y supuestos
El dato de un mes tiene dos clases de movimiento:

- **De siempre:** el clima, los feriados, quién faltó. Está todos los meses.
- **Especial:** algo cambió. Una máquina rota, un mensaje nuevo, otra forma de contar.

Los límites separan una de otra. Se dibujan a tres $\sigma$ del promedio:
:::anota
$$\bar x\pm3\cdot\n{1}{\frac{\bar R}{1.128}}$$
1 abajo | así se estima $\sigma$, con los cambios
:::

1. Los meses no dependen unos de otros: sin tendencia ni estación del año marcada.
1. Los datos siguen más o menos una curva normal.
1. Los límites salen de un periodo en que nada especial pasó. Conviene tener al menos 12 datos.

## Teorema
### a. De los cambios a la variación
Si nada cambia, el cambio medio de un mes a otro es
:::anota
$$E|x_t-x_{t-1}|=\n{1}{\frac{2}{\sqrt\pi}}\,\sigma=1.128\,\sigma$$
1 abajo | y $3/1.128=2.66$
:::
### b. Una falsa alarma cada 370 meses
Si nada cambia, un mes sale de los límites con probabilidad de 0.0027.
### c. Ocho seguidos del mismo lado
Si nada cambia, ocho meses seguidos caen del mismo lado del promedio con probabilidad de
:::anota
$$2\cdot\Bigl(\frac12\Bigr)^{\n{1}{8}}=\n{2}{\frac1{128}}$$
1 arriba | ocho monedas
2 abajo | todos arriba o todos abajo
:::

## Demostración
**El plan.** El cambio entre dos meses también es normal. Se calcula el promedio de su tamaño y se despeja $\sigma$. Lo demás es leer la curva normal y contar monedas.

### 1. El cambio entre dos meses
Los dos meses tienen el mismo promedio y no dependen uno del otro. Su resta tiene promedio cero y varianza $2\sigma^2$:
:::anota
$$x_t-x_{t-1}=\n{1}{\sqrt2\,\sigma}\,Z$$
1 abajo | $Z$ es una normal estándar
:::
### 2. El tamaño medio de una normal
Falta el promedio de $|Z|$. Las dos mitades de la curva son iguales:
:::anota
$$E|Z|=2\int_0^\infty z\,\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz=\n{1}{\frac{2}{\sqrt{2\pi}}}$$
1 abajo | la integral de $z\,e^{-z^2/2}$ vale 1
:::
### 3. Se juntan
$$E|x_t-x_{t-1}|=\sqrt2\,\sigma\cdot\frac2{\sqrt{2\pi}}=\frac{2\sigma}{\sqrt\pi}$$
**Queda probado (a).**
:::cuenta El 2.66
$2/\sqrt\pi=1.128$ y $3/1.128=2.66$. Con $\bar R=3.64$, $\sigma$ es 3.2 y los límites quedan a 9.7 puntos.
:::
### 4. Fuera de los límites
En una curva normal, 99.73 % queda a menos de tres $\sigma$. Queda fuera 0.27 %, y $1/0.0027=370$. **Queda probado (b).**
:::cuenta Dos años de seguimiento
La probabilidad de alguna falsa alarma en 24 meses es $1-0.9973^{24}=0.06$. Con límites a dos $\sigma$ sería de $1-0.9545^{24}=0.67$.
:::
### 5. Las ocho monedas
Cada mes cae arriba o abajo del promedio con probabilidad de un medio. Ocho arriba tienen $1/256$ y ocho abajo, otro tanto. **Queda probado (c).**
:::cuenta Comparada con la otra señal
$1/128=0.008$. Es una señal algo menos exigente, y detecta cambios chicos que duran.
:::

## Un ejemplo resuelto
Citas cumplidas en doce meses, en porcentaje. Datos inventados: 62, 66, 61, 65, 63, 67, 64, 60, 65, 63, 66 y 62.

- **Promedio:** 63.7.
- **Cambios de un mes a otro:** 4, 5, 4, 2, 4, 3, 4, 5, 2, 3 y 4. Su promedio es 3.64.
- **Límites:** $63.7\pm2.66\cdot3.64$, de 54 a 73.3.

**El mes siguiente sale 58.** Está dentro. Reunir al equipo para explicar esa baja es buscar una causa que no existe.

**La meta es 65.** Está entre los límites, y este centro la alcanza unos meses sí y otros no, por azar. La cumplió en 5 de 12 sin que nada mejorara. Para cumplirla siempre no hace falta más esfuerzo cada mes. Hace falta cambiar algo que suba todo el proceso.

**Tres señales para mirar:**

1. Un punto fuera de los límites.
1. Ocho seguidos del mismo lado del promedio.
1. Dos de tres seguidos cerca del mismo límite, a más de dos $\sigma$.

Usar muchas reglas a la vez aumenta las falsas alarmas.

## Problemas
### El límite de arriba
Un indicador promedia 50 y su cambio medio de un mes a otro es de 4. ¿Cuál es el límite superior?
:::respuesta 60.64
Correcto.
:::
:::si 62
Multiplicaste el cambio medio por 3. El 3 va con $\sigma$, que es menor que el cambio medio.
:::
:::si 54
Sumaste el cambio una vez. Con ese límite habría alarmas a cada rato.
:::
:::pista
$50+2.66\cdot4$.
:::
:::solución
$50+10.64=60.64$.
:::
### Alarmas de un tablero grande
Un ministerio sigue 40 indicadores cada mes, con límites a tres $\sigma$. Si nada cambia en ninguno, ¿cuántas falsas alarmas se esperan en un año?
:::respuesta 1.3
Correcto: cerca de una por año.
:::
:::si 0.108
Es lo que se espera en un solo mes.
:::
:::si 21.8
Es lo que saldría con límites a dos $\sigma$.
:::
:::pista
¿Cuántos datos hay en el año?
:::
:::solución
$40\cdot12\cdot0.0027=1.3$.
:::
### Límites de un porcentaje
Cada mes se revisan 100 expedientes, y en promedio el 20 % tiene errores. Para porcentajes, $\sigma=\sqrt{p(1-p)/n}$. ¿Cuál es el límite superior, como proporción?
:::respuesta 0.32
Correcto: hasta 32 de cada 100.
:::
:::si 0.24
Sumaste una sola $\sigma$.
:::
:::si 0.28
Sumaste dos.
:::
:::pista
$\sqrt{0.2\cdot0.8/100}=0.04$.
:::
:::solución
$0.2+3\cdot0.04=0.32$. En inglés, este gráfico se llama *p-chart*.
:::
### Después de un cambio
En marzo se empezó a enviar un recordatorio. Desde entonces, nueve meses seguidos están por encima del promedio anterior, todos dentro de los límites. ¿Qué concluyes?
:::opciones
- Que el proceso cambió, y conviene calcular límites nuevos desde marzo :: Correcto. Nueve seguidos del mismo lado es muy raro si nada cambia, hay una causa conocida y el cambio duró.
- Que no pasó nada, porque ninguno salió de los límites :: Esa es solo una de las señales.
- Que el recordatorio causó la mejora, con seguridad :: Es la explicación más probable. Otra cosa pudo ocurrir en marzo, y sin comparación no se descarta.
:::
:::pista
¿Qué probabilidad tienen ocho caras seguidas?
:::
:::solución
La primera.
:::
### Reaccionar a todo
Una jefa cambia el horario del personal cada vez que baja el indicador, y lo devuelve cuando sube. Explica por qué el indicador puede terminar variando **más** que antes.
:::pista
¿Qué pasa con las causas de siempre cuando se agrega otra cada mes?
:::
:::solución
Las bajas eran parte de lo usual y se habrían ido solas. Cada cambio de horario agrega un movimiento propio al del azar. El indicador lleva ahora los dos.
:::

## Cuándo no vale
- **Con estación del año.** Si todos los eneros bajan, se compara enero con enero o se quita antes la [[descomposicion-serie|estacionalidad]].
- **Si cada mes depende del anterior,** los cambios son chicos y los límites salen demasiado estrechos: ve [[autocorrelacion|autocorrelación]].
- **Con meses de tamaño muy distinto.** Un porcentaje sobre 20 casos varía más que uno sobre 500, y sus límites se calculan mes a mes.
- **Estar dentro de los límites no es estar bien.** Un servicio puede ser malo de manera muy estable.
- **Un cambio pequeño que dura** puede tardar años en sacar un punto. Para eso está la [[suma-acumulada|suma acumulada]].

## En R
```r
x <- c(62, 66, 61, 65, 63, 67, 64, 60, 65, 63, 66, 62)
r <- mean(abs(diff(x)))
round(mean(x) + c(-2.66, 0, 2.66) * r, 1)     # 54.0 63.7 73.3
1 - pnorm(3) + pnorm(-3)                       # 0.0027
```

## Para el informe
:::anota
"Entre enero y diciembre, el cumplimiento de citas {1:varió entre 60 y 67 %, dentro de lo usual (54 a 73 %)}. {2:No hay señal de mejora ni de deterioro}. La meta de 65 % {3:se alcanza unos meses sí y otros no, y así seguirá si no cambia el proceso}."
1 arriba | el rango, con sus límites
2 abajo | lo que dice todo el año
3 abajo | qué esperar de la meta
:::

## Dónde leerlo
- NHS England, <a href="https://www.england.nhs.uk/wp-content/uploads/2019/12/making-data-count-strengthening-your-decisions.pdf" target="_blank" rel="noreferrer">Making Data Count: Strengthening your decisions</a>, en inglés. Explica por qué comparar dos meses engaña y cuándo recalcular los límites.
- Mohammed, Worthington y Woodall, 2008, <a href="https://elft.nhs.uk/sites/default/files/import-news/Mohammed-et-al-2008-Plotting-basic-control-charts.pdf" target="_blank" rel="noreferrer">Plotting basic control charts</a>, en inglés. Trae las fórmulas para cada clase de dato.

## Explícalo sin mirar
1. Qué dos clases de movimiento tiene un indicador.
1. Por qué los límites se calculan con los cambios de un mes a otro.
1. Qué significa que la meta quede entre los límites.
1. Por qué no se usan límites más estrechos.
