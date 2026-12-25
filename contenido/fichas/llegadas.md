---
en: Poisson process
simbolos: []
alias: [proceso de Poisson, Poisson process, llegadas al azar, llegadas al servicio, tiempo entre llegadas]
preguntas: ["¿Por qué los pacientes llegan todos juntos y después nadie?", "Si llegan 6 por hora, ¿cuántos serán graves?"]
respuesta: "Si llegan sin ponerse de acuerdo y a ritmo parejo, la espera entre dos es exponencial. Por puro azar habrá grupos y ratos vacíos."
formula: |
  $$P(\text{nadie en }t)=e^{-\n{1}{\lambda}\,\n{2}{t}}$$
  1 abajo | llegadas por hora
  2 arriba | horas que se mira
  lee | la probabilidad de que no llegue nadie en un tiempo t es e elevado a menos lambda por t.
figura: llegadas
apuesta:
  p: "A una posta llegan 6 pacientes por hora, al azar. ¿Con qué frecuencia el siguiente llega antes de 2 minutos?"
  o: ["Casi una de cada cinco veces", "Casi nunca, porque llegan cada 10 minutos", "La mitad de las veces"]
  x: "Diez minutos es el promedio. Las esperas cortas son las más comunes, y unas pocas muy largas lo compensan."
confunde:
  - [poisson, "Esa ficha cuenta cuántos llegan en una hora. Esta mira cuándo llegan, y qué pasa al separarlos o juntarlos."]
  - [colas, "La fila depende también de cuánto toma atender. Aquí solo se mira la puerta."]
---
## Notación
A la emergencia de una posta llegan, en promedio, 6 pacientes por hora. Uno de cada cuatro es grave. Son datos inventados.
- $\lambda$ | **El ritmo:** cuántos llegan por hora, en promedio. | $6$
- $t$ | **El tiempo que se mira,** en horas. |
- $N(t)$ | **Cuántos llegan** en ese tiempo. |
- $T$ | **La espera** hasta la siguiente llegada. | $1/6$ de hora en promedio
- $p$ | **La probabilidad de que una llegada sea de cierto tipo.** | $0.25$ de ser grave

### Símbolos de fichas anteriores
- $e^{-\lambda t}$ | **La probabilidad de que una Poisson dé cero.** | $e^{-6}$ en una hora
- $P(A\mid B)$ | **La probabilidad de A si ocurrió B.** |

## Definición y supuestos
Son **llegadas al azar** cuando:
1. El ritmo es el mismo todo el tiempo que se mira.
1. Lo que pasó en un rato no cambia lo que pasa en otro.
1. No llegan dos en el mismo instante.

Entonces, los que llegan en $t$ horas siguen una [[poisson]] con promedio $\lambda t$.

## Teorema
### a. Esperas
La espera entre dos llegadas es [[exponencial]], con promedio $1/\lambda$:
:::anota
$$P(T>t)=e^{-\n{1}{\lambda t}}$$
1 abajo | llegadas esperadas en ese rato
:::
### b. Separación
Si cada llegada es grave con probabilidad $p$, los graves también llegan al azar, a ritmo $\lambda p$. Los leves, a ritmo $\lambda(1-p)$. Saber cuántos leves hubo no dice nada de los graves.
### c. Momento
Si se sabe que en un turno llegó uno, pudo llegar en cualquier momento por igual.

## Demostración
**El plan.** La espera larga es lo mismo que un conteo de cero. Para separar, se cuenta el total y luego se reparte. Para el momento, se compara un rato con el turno entero.

### 1. Esperar es contar cero
La espera pasa de $t$ solo si en ese rato no llegó nadie. En una Poisson de promedio $\lambda t$, eso tiene probabilidad $e^{-\lambda t}$. Como lo anterior no importa, vale desde cualquier llegada. **Queda probado (a).**
:::usa poisson
La probabilidad de cero hechos es $e$ elevado a menos el promedio.
:::
:::cuenta Menos de dos minutos
$1-e^{-6\cdot2/60}=1-e^{-0.2}=18\,\%$.
:::
### 2. Contar y repartir
Que haya $g$ graves y $l$ leves pide que lleguen $g+l$, y que de ellos $g$ sean graves. Con $m=\lambda t$:
$$e^{-m}\frac{m^{g+l}}{(g+l)!}\cdot\frac{(g+l)!}{g!\;l!}p^g(1-p)^l$$
Se cancela $(g+l)!$. Se reparte $e^{-m}=e^{-mp}e^{-m(1-p)}$ y queda un producto:
:::anota
$$\n{1}{e^{-mp}\frac{(mp)^g}{g!}}\cdot\n{2}{e^{-m(1-p)}\frac{(m(1-p))^l}{l!}}$$
1 abajo | solo los graves
2 arriba | solo los leves
:::
Cada parte es una Poisson, y ninguna depende de la otra. **Queda probado (b).**
:::usa binomial
De un total fijo, los que son de un tipo siguen una binomial.
:::
:::cuenta Una hora sin graves
Los graves llegan a $6\cdot0.25=1.5$ por hora. $e^{-1.5}=22\,\%$.
:::
### 3. Un rato contra el turno
El turno dura $h$ horas y llegó uno. Que llegara en las primeras $s$ horas es uno en $s$ y ninguno después:
:::anota
$$\frac{\n{1}{\lambda s\,e^{-\lambda s}}\cdot e^{-\lambda(h-s)}}{\n{2}{\lambda h\,e^{-\lambda h}}}=\frac sh$$
1 arriba | uno en el primer rato
2 abajo | uno en todo el turno
:::
Solo importa qué parte del turno es ese rato. **Queda probado (c).**
:::usa condicional
Se divide la probabilidad de las dos cosas entre la de lo que ya se sabe.
:::
:::cuenta Primer cuarto del turno
En un turno de 8 horas, las primeras 2 tienen $2/8=25\,\%$.
:::

## Un ejemplo resuelto
La posta tiene 6 llegadas por hora. Tres preguntas del jefe de turno:

| Pregunta | Cuenta | Respuesta |
|:--|:--|--:|
| ¿Dos en menos de 2 minutos? | $1-e^{-0.2}$ | 18 % |
| ¿Media hora sin nadie? | $e^{-3}$ | 5 % |
| ¿Una hora sin graves? | $e^{-1.5}$ | 22 % |

**"Vienen todos juntos" no prueba nada.** Las llegadas repartidas al azar se amontonan. Lo raro sería que vinieran cada 10 minutos.

**Dos puertas.** Si por una llegan 2 por hora y por la otra 4, sin relación entre ellas, en total llegan 6 al azar. Juntar es tan simple como sumar los ritmos.

## Problemas
### Media hora sin llamadas
Una línea recibe 4 llamadas por hora, al azar. ¿Qué probabilidad hay de pasar 30 minutos sin ninguna?
:::respuesta 13.5 0.1 %
Correcto.
:::
:::si 1.83
Esa es la de una hora entera.
:::
:::si 50
Media hora es la mitad del tiempo, pero la probabilidad no va en proporción.
:::
:::pista
Se esperan 2 llamadas en media hora.
:::
:::solución
$e^{-4\cdot0.5}=e^{-2}=0.135$.
:::
### Día sin reclamos graves
Llegan 5 reclamos por día y uno de cada cinco es grave. ¿Qué probabilidad hay de un día sin reclamos graves?
:::respuesta 36.8 0.1 %
Correcto.
:::
:::si 0.67
Ese es un día sin ningún reclamo.
:::
:::si 80
Esa es la probabilidad de que un reclamo no sea grave.
:::
:::pista
Los graves llegan a ritmo $5\cdot0.2$.
:::
:::solución
$e^{-1}=0.368$. Más de uno de cada tres días.
:::
### Tres accidentes en una semana
En una carretera hay 12 accidentes por año. Esta semana hubo tres y un diario habla de una causa nueva. ¿Qué se revisa primero?
:::opciones
- Cuántas semanas así se esperan en varios años, solo por azar :: Correcto. En una semana dada es muy raro. En alguna de cientos de semanas y de carreteras, no tanto.
- Nada: tres en una semana es imposible al azar :: Es poco común y ocurre. El azar hace grupos.
- El promedio, que ahora será de 156 por año :: Una semana no cambia el ritmo de un año.
:::
:::pista
¿En cuántas semanas y carreteras se podría haber visto lo mismo?
:::
:::solución
La probabilidad en una semana es cerca de 0.17 %. Con 100 carreteras parecidas y 52 semanas, se esperan unas nueve al año. Igual se revisa la carretera: el azar no prueba que no haya causa.
:::
### De qué puerta viene el siguiente
Por la puerta A llegan $\lambda_A$ por hora y por la B, $\lambda_B$, sin relación. Demuestra que la siguiente llegada viene de A con probabilidad $\lambda_A/(\lambda_A+\lambda_B)$.
:::pista
Usa (b) al revés: parte de una sola fila con ritmo $\lambda_A+\lambda_B$ y separa cada llegada con probabilidad $p$.
:::
:::solución
Se toma una fila con ritmo $\lambda=\lambda_A+\lambda_B$ y se manda cada llegada a A con probabilidad $p=\lambda_A/\lambda$. Por (b), a A llegan $\lambda p=\lambda_A$ por hora y a B, $\lambda_B$, sin relación: es la misma situación del problema. En esa fila, la siguiente llegada es de A con probabilidad $p$. Con 2 y 4 por hora, es $2/6$.
:::

## Cuándo no vale
- **Si el ritmo cambia con la hora.** A las 8 de la mañana llegan más que a las 3 de la tarde. Se parte el día en tramos.
- **Si llegan en grupo,** como una familia o un bus. Hay más ratos vacíos y más avalanchas de lo que dice la fórmula.
- **Si se dan citas,** las llegadas son más parejas que al azar.
- **Si una llegada trae otras,** como en un contagio.

## En R
```r
round(100 * c(1 - exp(-0.2), exp(-3), exp(-1.5)))     # 18 5 22
set.seed(1)
llega <- cumsum(rexp(60000, rate = 6))                # 60 mil llegadas
round(100 * mean(diff(llega) < 2 / 60))               # cerca de 18
grave <- runif(60000) < 0.25
round(1 / mean(diff(llega[grave])), 1)                # cerca de 1.5 por hora
```

## Para el informe
"Llegan 6 pacientes por hora en promedio. Aun con un ritmo parejo, en 5 de cada 100 medias horas no llegará nadie, y muchas veces llegarán dos casi juntos."

## Dónde leerlo
Los <a href="https://www.sfu.ca/~lockhart/richard/380/16_1/Lectures/PoissonProcesses/web.pdf" target="_blank" rel="noreferrer">apuntes de un curso de Simon Fraser</a> demuestran los tres resultados y varios más. En inglés.

## Explícalo sin mirar
1. Por qué las llegadas al azar se ven amontonadas.
1. Qué pasa si se miran solo los casos graves.
1. Cuándo no se puede usar en una posta.
:::modelo Por qué las llegadas al azar se ven amontonadas.
Entre dos llegadas, las esperas cortas son las más comunes, y unas pocas largas las compensan. Por eso hay ratos con varias seguidas y otros vacíos, sin que nadie las organice. Para que llegaran cada 10 minutos tendrían que ponerse de acuerdo.
- Las esperas cortas son las más frecuentes.
- Unas pocas muy largas dejan ratos vacíos.
- Que lleguen parejas exige alguna organización.
falta | Buscar una causa para cada grupo de llegadas.
:::
