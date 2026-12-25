---
en: average run length
simbolos: []
alias: [falsas alarmas, ARL, average run length, espera promedio de una alarma, reglas de Western Electric, reglas de alarma, cuánto tarda en detectarse un cambio, alarmas en un tablero]
preguntas: ["Con veinte indicadores, ¿cuántas alarmas falsas tendré al año?", "¿Cuánto tarda el gráfico en avisar de un cambio?"]
respuesta: "Si una regla suena con probabilidad p cada mes, tarda 1/p meses en promedio. Vale para las falsas alarmas y para las verdaderas."
formula: |
  $$E(T)=\frac{\n{1}{1}}{\n{2}{p}}$$
  1 arriba | un mes
  2 abajo | probabilidad de que suene en un mes
  lee | la espera promedio hasta la alarma es uno entre la probabilidad de que suene cada mes.
figura: espera-alarma
apuesta:
  p: "Un proceso empeora de golpe en una desviación estándar. Con límites a tres desviaciones, ¿cuántos meses tarda en promedio el primer punto fuera?"
  o: ["44", "3", "12"]
  x: "Un cambio de una desviación casi siempre queda dentro de los límites. Por eso se usan además otras reglas."
confunde:
  - [muchas, "Es el mismo problema: probar muchas veces hace que algo salga por azar. Aquí se prueba cada mes."]
  - [poder, "La potencia es la probabilidad de detectar en un estudio. Aquí se pregunta cuánto se tarda."]
---
## Notación
Un gráfico de control con límites a tres desviaciones. Cada mes suena o no suena.

- $p$ | **Probabilidad de que suene en un mes.** | $0.0027$ si nada cambió
- $T$ | **Mes en que suena por primera vez.** |
- $\delta$ | **Cuánto cambió el promedio,** en desviaciones estándar. | $1$
- $m$ | **Meses por indicadores que se miran.** | $240$

### Símbolos de fichas anteriores
- $\Phi(z)$ | **Parte de una normal que queda por debajo de $z$.** | $\Phi(-2)=0.023$
- $E(\cdot)$ | **Promedio a la larga.** |

## Definición y supuestos
La **espera promedio** es $E(T)$. En los manuales se llama ARL. Se calcula dos veces: cuando nada cambió, y se quiere **larga**; y cuando sí cambió, y se quiere **corta**.

1. Los meses no dependen unos de otros.
1. La probabilidad de sonar es la misma cada mes.

## Teorema
### a. La espera promedio
$E(T)=1/p$.
### b. Alguna alarma en muchos intentos
Si se mira $m$ veces, $P(\text{al menos una})=1-(1-p)^m$.
### c. Con límites a tres desviaciones
Si el promedio se movió $\delta$ desviaciones,
:::anota
$$p=\n{1}{\Phi(\delta-3)}+\n{2}{\Phi(-\delta-3)}$$
1 arriba | sale por el lado del cambio
2 abajo | sale por el otro: casi nunca
:::

## Demostración
**El plan.** Se mira qué pasa el primer mes. O suena, y termina, o no suena, y todo vuelve a empezar.

### 1. El primer mes
Siempre se gasta un mes. Con probabilidad $1-p$ no suena, y la espera que queda tiene el mismo promedio que al inicio:
:::anota
$$E(T)=1+\n{1}{(1-p)}\,\n{2}{E(T)}$$
1 arriba | no sonó
2 abajo | se empieza de nuevo
:::
Entonces $p\,E(T)=1$. **Queda probado (a).**
:::cuenta Cuando nada cambió
$1/0.0027=370$ meses. En un gráfico mensual es una falsa alarma cada 31 años.
:::
### 2. Ninguna alarma
No sonar en $m$ intentos independientes tiene probabilidad $(1-p)^m$. Lo contrario es que suene al menos una vez. **Queda probado (b).**
:::cuenta Veinte indicadores en un año
$1-0.9973^{240}=0.48$. Casi uno de cada dos años tendrá alguna falsa alarma.
:::
### 3. Fuera de los límites
El dato, medido en desviaciones desde el centro viejo, es una normal con promedio $\delta$. Sale por arriba si pasa de 3, con probabilidad $1-\Phi(3-\delta)=\Phi(\delta-3)$. Sale por abajo si baja de $-3$, con probabilidad $\Phi(-3-\delta)$. Se suman. **Queda probado (c).**
:::cuenta Un cambio de una desviación
$\Phi(-2)+\Phi(-4)=0.0228$, y la espera es $1/0.0228=44$ meses.
:::

## Un ejemplo resuelto
| Cambio, en desviaciones | Suena cada mes | Espera promedio |
|--:|--:|--:|
| 0 | 0.3 % | 370 |
| 1 | 2.3 % | 44 |
| 2 | 16 % | 6.3 |
| 3 | 50 % | 2 |

:::anota
$$\frac{1}{\n{1}{\Phi(-1)}}=\frac1{0.159}=6.3$$
1 abajo | con un cambio de 2, faltan 1 para el límite
:::

**El gráfico es bueno para lo grande y lento para lo pequeño.** Un empeoramiento de una desviación puede durar años sin que un punto salga.

**Agregar reglas acorta las dos esperas.** Con cuatro reglas clásicas a la vez, incluidas dos de tres más allá de dos desviaciones y ocho seguidos de un lado, la falsa alarma llega cada 92 puntos en vez de cada 370. En un tablero con veinte indicadores mensuales son casi tres al año.

## Problemas
### Espera de una falsa alarma
Una regla suena por azar una de cada 50 semanas. ¿Cuántas falsas alarmas se esperan en tres años de 52 semanas?
:::respuesta 3.12 0.01
Correcto.
:::
:::si 0.96
La división va al revés: son 156 semanas entre 50.
:::
:::pista
Tres años son 156 semanas.
:::
:::solución
$156/50=3.12$.
:::
### Detección en tres meses
Un cambio de tres desviaciones suena cada mes con probabilidad 0.5. ¿Cuál es la probabilidad de detectarlo en los primeros tres meses?
:::respuesta 0.875 0.001
Correcto.
:::
:::si 1.5
Una probabilidad no pasa de 1. No se suman los meses.
:::
:::pista
Primero, la de no detectarlo en ninguno de los tres.
:::
:::solución
$1-0.5^3=0.875$.
:::
### Alarmas en un tablero
Un tablero tiene 10 indicadores mensuales, y cada uno suena por azar el 1 % de los meses. ¿Cuántas falsas alarmas se esperan en un año?
:::respuesta 1.2 0.01
Correcto.
:::
:::si 0.12
Eso es para un solo indicador.
:::
:::pista
Son 120 miradas.
:::
:::solución
$120\cdot0.01=1.2$. Si se sabe de antemano, nadie se asusta con la primera.
:::
### Seis meses sin alarmas
Hace seis meses cambió el sistema de citas. Ningún punto salió de los límites y el informe dice que el cambio no tuvo efecto. ¿Qué le respondes?
:::opciones
- Que un efecto de una desviación tendría solo 13 % de probabilidad de haber sonado :: Correcto. Hay que mirar rachas o hacer una suma acumulada.
- Que está bien, porque seis meses bastan :: Bastan para un cambio enorme.
- Que hay que acercar los límites a una desviación :: Sonaría en uno de cada tres meses sin que nada cambie.
:::
:::pista
$1-(1-0.0228)^6$.
:::
:::solución
$1-0.9772^6=0.13$. El silencio de una regla lenta no dice casi nada.
:::
### Sin memoria
Demuestra que, si pasaron $a$ meses sin alarma, la probabilidad de pasar otros $b$ sin ella es la misma que al inicio.
:::pista
Escribe $P(T>a+b)$ entre $P(T>a)$.
:::
:::solución
$P(T>a)=(1-p)^a$, porque son $a$ meses sin sonar. Entonces $P(T>a+b\mid T>a)=(1-p)^{a+b}/(1-p)^a=(1-p)^b=P(T>b)$. Llevar mucho tiempo sin alarmas no la hace más probable ni menos.
:::

## Cuándo no vale
- **El promedio engaña un poco.** La mitad de las falsas alarmas llega antes de 257 meses, no de 370, porque unas pocas esperas son larguísimas.
- **Si los límites se calcularon con pocos meses,** la probabilidad de sonar es otra, por lo común mayor.
- **Con las reglas de rachas,** los meses ya no son intentos independientes y la fórmula simple no alcanza. Se calcula con simulación.

## En R
```r
p <- function(d) pnorm(d - 3) + pnorm(-d - 3)
round(1 / p(0:3), 1)                 # 370.4, 43.9, 6.3 y 2.0
round(1 - (1 - p(0))^240, 2)         # 0.48
round(log(.5) / log(1 - p(0)))       # 256.4, redondeado
```

## Para el informe
"El tablero sigue 20 indicadores. Por azar se espera cerca de una falsa alarma cada año y medio con límites a tres desviaciones."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm" target="_blank" rel="noreferrer">manual del NIST</a> compara la espera con una regla y con varias. En inglés.

## Explícalo sin mirar
1. Por qué la espera promedio es uno entre la probabilidad.
1. Por qué no sonar en seis meses no prueba que nada cambió.
1. Qué se gana y qué se pierde al agregar reglas.
:::modelo Por qué la espera promedio es uno entre la probabilidad.
Cada mes se gasta un intento. Si suena, se terminó. Si no, uno queda exactamente como al principio, con la misma espera por delante. Eso da una ecuación en la que la espera es un mes más la parte de las veces que hay que empezar de nuevo, y al resolverla queda uno entre la probabilidad.
- Siempre se gasta un mes.
- Si no suena, se vuelve a empezar igual.
- De ahí sale una ecuación con la espera a los dos lados.
falta | Que cada mes tenga la misma probabilidad y no dependa de los anteriores.
:::
