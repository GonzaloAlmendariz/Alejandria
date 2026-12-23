---
en: random sampling and random assignment
simbolos: []
alias: [validez interna, validez externa, muestreo aleatorio y asignación aleatoria, random sampling, random assignment, internal validity, external validity]
preguntas: ["¿Es lo mismo una muestra al azar que un experimento?", "¿Para quién vale el resultado de mi estudio?"]
respuesta: "Un sorteo decide a quién estudias y otro quién recibe el programa. El primero permite hablar de todos; el segundo, de causas."
formula: 'V(\hat\tau)=\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}-\frac{S_\tau^2}N'
figura: dos-sorteos
apuesta:
  p: "Sorteas 1000 personas de todo el país y ves que quienes hacen deporte duermen mejor. ¿Qué puedes afirmar?"
  o: [Que en el país van juntos, Que el deporte hace dormir mejor, Ninguna de las dos cosas]
  x: "El sorteo de la muestra te deja hablar del país. Pero nadie sorteó quién hace deporte, así que no sabes si es la causa."
confunde:
  - [sorteo, "Esa ficha trata solo del segundo sorteo."]
  - [sorteado, "Esa trata solo del primero."]
---
## Notación
- $N$ | **La población de la que quieres hablar.** | $4$ casas
- $n$ | **Las unidades del estudio.** $n=n_1+n_0$. | por ejemplo, $3$
- $Z_i$ | **Primer sorteo:** 1 si $i$ entra al estudio. | sale en 3 de cada 4
- $T_i$ | **Segundo sorteo:** 1 si, estando en el estudio, recibe el programa. | $n_1$ de las $n$
- $\tau$ | **El efecto promedio en la población.** | $1.5$
- $\tau_{\mathcal S}$ | **El efecto promedio en los que entraron al estudio.** Cambia con el primer sorteo. | con A, B y C: $2$

## Definición y supuestos
Son dos preguntas, y cada una tiene su sorteo:

| | El programa se sorteó | El programa no se sorteó |
|:--|:--|:--|
| **La muestra se sorteó** | Un efecto, y vale para la población | Una descripción de la población, sin causas |
| **La muestra no se sorteó** | Un efecto, solo para esa gente | Ni una cosa ni la otra |

Casi todas las encuestas están arriba a la derecha. Casi todos los experimentos, abajo a la izquierda. Tener los dos sorteos es raro y caro.

Para el teorema se supone que los dos son aleatorios simples, uno después del otro, y que todos participan y cumplen.

## Teorema
### a. Solo el segundo sorteo
$$E(\hat\tau\mid\mathcal S)=\tau_{\mathcal S}$$
### b. Los dos
$$E(\hat\tau)=\tau$$
### c. La varianza con los dos
$$V(\hat\tau)=\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}-\frac{S_\tau^2}N$$
Aquí $S_1^2$, $S_0^2$ y $S_\tau^2$ son de la población entera.

## Demostración
### 1. Fijar la muestra
Una vez que sabes quiénes entraron, solo queda el segundo sorteo. Es el teorema de la ficha anterior, con el estudio en el papel de la población. **Queda probado (a).** Aunque la muestra sea de voluntarios, el efecto que estimas es de verdad: el de ellos.
:::usa sorteo
La diferencia de medias es insesgada para quienes entraron al sorteo.
:::
:::cuenta En las cuatro casas
Si entran A, B y C, el promedio de $\hat\tau$ sobre los sorteos es $\tfrac{3+2+1}3=2$.
:::
### 2. Promediar sobre las muestras
$\tau_{\mathcal S}$ es la media de los $\tau_i$ en una muestra aleatoria simple. Por eso
$$E(\hat\tau)=E\bigl[E(\hat\tau\mid\mathcal S)\bigr]=E(\tau_{\mathcal S})=\tau$$
**Queda probado (b).** El primer sorteo es el que permite pasar de $\tau_{\mathcal S}$ a $\tau$.
:::usa promedio-grupo
La esperanza total, con la muestra como grupo.
:::
:::cuenta En las cuatro casas
Los cuatro estudios posibles dan $2$, $\tfrac53$, $\tfrac43$ y $1$. Promedian $1.5$.
:::
### 3. Partir la varianza
$$V(\hat\tau)=V\bigl[E(\hat\tau\mid\mathcal S)\bigr]+E\bigl[V(\hat\tau\mid\mathcal S)\bigr]$$
La primera parte es la varianza de una media muestral:
$$V(\tau_{\mathcal S})=\Bigl(1-\frac nN\Bigr)\frac{S_\tau^2}n=\frac{S_\tau^2}n-\frac{S_\tau^2}N$$
La segunda es el promedio de la varianza del sorteo dentro del estudio. Como las varianzas de una muestra aleatoria simple son insesgadas, sus $s^2$ se vuelven $S^2$ al promediar:
$$E\bigl[V(\hat\tau\mid\mathcal S)\bigr]=\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}-\frac{S_\tau^2}n$$
Al sumar, los $S_\tau^2/n$ se cancelan. **Queda probado (c).**

Si la población es enorme, el último término desaparece y la cuenta usual, $s_1^2/n_1+s_0^2/n_0$, es insesgada para la varianza. Lo que en un experimento suelto era prudencia de más, aquí es justo lo necesario.
:::usa entre-dentro
La varianza total es la de entre más la de dentro.
:::
:::cuenta En las cuatro casas
Con $n_1=2$ y $n_0=1$: $\tfrac56+\tfrac{20}3-\tfrac5{12}=\tfrac{85}{12}$.
:::

## Un ejemplo resuelto
Una ONG prueba un curso con 300 personas que se inscribieron por internet y sortea quién lo toma primero. El curso sube la probabilidad de conseguir empleo en 9 puntos, con error estándar de 4. ¿Qué puede decir?

**Lo que sí:** en gente como la que se inscribió, el curso ayudó. El segundo sorteo lo respalda.

**Lo que no:** que ayudaría 9 puntos a cualquier desempleado de la ciudad. Quien se inscribe por internet tiene conexión, tiempo y ganas.

**Lo que haría falta:** sortear a los participantes de una lista de desempleados, o estudiar para quién cambia el efecto y volver a pesar los grupos.

## Problemas
### ¿Qué se sorteó?
Un hospital invita a sus pacientes a probar una dieta. De los que aceptan, un sorteo decide quién la sigue y quién no. ¿Qué se puede concluir?
:::opciones
- El efecto de la dieta en pacientes como los que aceptaron :: Correcto. Hubo sorteo del programa, no de la muestra.
- El efecto de la dieta en toda la población :: Los que aceptan suelen ser distintos. Falta el primer sorteo.
- Nada sobre el efecto, porque son voluntarios :: Dentro de los voluntarios sí hubo sorteo, y la comparación es buena.
:::
:::pista
Busca los dos sorteos por separado.
:::
:::solución
Es la casilla de abajo a la izquierda. El efecto es de verdad, para esa gente.
:::
### Otra mezcla
En el estudio, el 80 % vive en la ciudad y el efecto es de 5 puntos allí y de 1 en el campo. En el país, el 50 % vive en la ciudad. Si dentro de cada zona el efecto fuera el mismo, ¿cuánto sería en el país?
:::respuesta 3
Correcto: 0.5 × 5 + 0.5 × 1.
:::
:::si 4.2
Ese es el efecto promedio en el estudio. Usa los pesos del país.
:::
:::pista
Es un promedio por grupo, con otros pesos.
:::
:::solución
$0.5\cdot5+0.5\cdot1=3$. Supone que lo único que cambia entre el estudio y el país es esa mezcla.
:::
### La parte que aporta cada sorteo
Un estudio toma $n=100$ unidades de una población enorme, 50 en cada grupo. $S_1^2=S_0^2=25$ y $S_\tau^2=4$. ¿Qué parte de $V(\hat\tau)$ se debe a qué unidades entraron al estudio?
:::respuesta 0.04
Correcto. El 4 %: casi todo el error viene del segundo sorteo.
:::
:::si 1
Esa es la varianza total, 25/50 + 25/50. Falta la parte.
:::
:::si 0.96
Esa es la parte del segundo sorteo.
:::
:::pista
Con $N$ enorme, la varianza de $\tau_{\mathcal S}$ es $S_\tau^2/n$.
:::
:::solución
El total es $\tfrac{25}{50}+\tfrac{25}{50}=1$ y la parte del primer sorteo, $\tfrac4{100}=0.04$.
:::
### Cuando no hay primer sorteo
Demuestra que el error de usar el estudio para hablar de la población, $E(\hat\tau\mid\mathcal S)-\tau$, vale cero si todas las unidades tienen el mismo efecto.
:::pista
¿Cuánto vale $\tau_{\mathcal S}$ en ese caso?
:::
:::solución
Si $\tau_i=\tau$ para todos, el promedio en cualquier grupo es $\tau$. Entonces $\tau_{\mathcal S}=\tau$ sea cual sea la muestra, incluso de voluntarios. Lo que impide generalizar no es la falta de sorteo por sí sola, sino que el efecto varíe junto con quién entra.
:::

## Cuándo no vale
- **Una muestra al azar en la que contesta la mitad** ya no es del todo una muestra al azar.
- **Un lugar no es una persona.** Aunque sortees personas de una ciudad, el estudio sigue siendo de esa ciudad y de ese año.

## En R
```r
y0 <- c(2, 4, 6, 8); y1 <- c(5, 6, 7, 8); tau <- y1 - y0
est <- combn(4, 3)                          # los cuatro estudios posibles
apply(est, 2, function(s) mean(tau[s]))     # 2, 1.667, 1.333, 1
mean(apply(est, 2, function(s) mean(tau[s])))   # 1.5
```

## Para el informe
"La asignación fue aleatoria entre 300 inscritos. Los resultados describen el efecto en personas que se inscriben por su cuenta, y no necesariamente en el resto."

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 4, sobre validez interna y externa.
- @lohr(1.3): a qué población representa una muestra.

## Explícalo sin mirar
1. Qué permite afirmar cada sorteo por separado.
1. Un ejemplo de cada una de las cuatro casillas.
1. Cómo se usa la varianza total para juntar los dos azares.
