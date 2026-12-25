---
en: estimating change, overlapping samples
simbolos: [P, "ρ"]
alias: [cambio entre rondas, comparación de dos encuestas, dos mediciones, panel rotativo, traslape, muestra panel, muestras independientes, tendencia, seguimiento, rotating panel, sample overlap]
preguntas: ["¿Bajó la aprobación o es el margen?", "¿Entrevisto a las mismas personas o a otras?", "¿Cómo comparo dos encuestas?"]
respuesta: "Es la diferencia entre dos encuestas. Su margen es mayor que el de cada una, y se achica si una parte de la gente se entrevista las dos veces."
formula: |
  $$V(\bar y_2-\bar y_1)=\n{1}{\frac{2S^2}{n}}\,(1-\n{2}{P}\,\n{3}{\rho})$$
  1 abajo | la varianza de una encuesta, dos veces
  2 arriba | qué parte de la muestra se repite
  3 abajo | cuánto se parecen sus dos respuestas
  lee | las dos varianzas sumadas, menos lo que se gana por entrevistar de nuevo a la misma gente.
figura: rondas
apuesta:
  p: "Una encuesta tiene un margen de ±3 puntos. Un mes después haces otra igual, con otra gente. ¿Cuál es el margen de la diferencia?"
  o: ["±4.2 puntos", "±3 puntos", "±6 puntos"]
  x: "Las dos encuestas se equivocan por separado. Las varianzas se suman, y el margen crece por raíz de 2: $3\\cdot1.41=4.2$."
confunde:
  - [intervalo, "**\"Los intervalos se tocan, así que no hubo cambio.\"** Es falso. Dos intervalos pueden pisarse un poco y la diferencia ser clara. Hay que calcular el margen de la diferencia, que es menor que la suma de los dos márgenes."]
---
## Notación
Mides a las cuatro casas dos veces. En la primera ronda gastan 2, 4, 6 y 8 soles. En la segunda, 3, 4, 8 y 9.

- $\bar y_1,\;\bar y_2$ | **El promedio de cada ronda.** | $5$ y $6$, si las mides todas
- $P$ | **Traslape:** qué parte de la muestra de la segunda ronda ya estuvo en la primera. | $1$ si repites a todas
- $\rho$ | **Correlación** entre lo que contesta una misma persona en las dos rondas. Se lee "ro". | $0.96$
- $S_1^2,\;S_2^2$ | **Varianza** de las respuestas en cada ronda. | $6.67$ y $8.67$
- $S_{12}$ | **Covarianza** entre las dos rondas. | $7.33$

### Símbolos de fichas anteriores
- $n$ | **Entrevistas en cada ronda,** el mismo número en las dos. |
- $S^2$ | **Varianza** de las respuestas, cuando es igual en las dos rondas. |
- $V,\;\operatorname{Cov}$ | **Varianza y covarianza** sobre todas las muestras posibles. |

## Definición y supuestos
Hay tres diseños: otra gente cada vez, $P=0$; la misma gente, un **panel**, $P=1$; o una parte repetida, un **panel rotativo**.

Se supone que:
1. Cada ronda es una muestra aleatoria simple de $n$ personas de una población muy grande.
1. Las $Pn$ personas repetidas se eligen al azar entre las de la primera ronda.
1. Personas distintas contestan de forma independiente.
1. Las preguntas y la manera de preguntar son las mismas.

## Teorema
### a. Varianza del cambio
:::anota
$$V(\bar y_2-\bar y_1)=\frac{S_1^2+S_2^2-\n{1}{2P\,S_{12}}}{n}$$
1 arriba | lo que se cancela al medir a la misma gente
:::
Si las dos rondas varían igual, es $\dfrac{2S^2}n(1-P\rho)$.
### b. Entrevistas para el mismo margen
:::anota
$$n_{\text{con traslape}}=n_{\text{sin traslape}}\,(\n{1}{1-P\rho})$$
1 arriba | con mitad repetida y correlación 0.8, un 40 % menos
:::
### c. El promedio de las dos rondas va al revés
:::anota
$$V\Bigl(\frac{\bar y_1+\bar y_2}2\Bigr)=\frac{S^2}{2n}(1\n{1}{+}P\rho)$$
1 abajo | repetir gente ayuda a medir el cambio y estorba para el nivel
:::

## Demostración
**El plan.** La varianza de una diferencia es la suma de las varianzas menos dos veces la covarianza. Solo las personas repetidas dan covarianza. Se cuenta cuántas son, y el resto es despejar. Para el promedio, el signo cambia.

### 1. Varianza de una diferencia
:::anota
$$V(\bar y_2-\bar y_1)=V(\bar y_1)+V(\bar y_2)-\n{1}{2\operatorname{Cov}(\bar y_1,\bar y_2)}$$
1 abajo | si suben y bajan juntas, la diferencia se mueve menos
:::
:::usa var-combinacion ficha
En la varianza de una resta, la covarianza entra con signo menos.
:::
:::cuenta En las cuatro casas
Si las mides a todas en las dos rondas, los cambios son 1, 0, 2 y 1. Su varianza es $6.67+8.67-2\cdot7.33=0.67$, mucho menos que la de cada ronda.
:::
### 2. Solo cuentan las personas repetidas
Cada promedio es una suma dividida entre $n$. Al cruzar las dos sumas aparecen parejas de personas. Las parejas de gente distinta dan cero:
:::anota
$$\operatorname{Cov}(\bar y_1,\bar y_2)=\frac1{n^2}\cdot\n{1}{Pn}\cdot\n{2}{S_{12}}=\frac{PS_{12}}n$$
1 abajo | cuántas personas están en las dos
2 arriba | lo que aporta cada una
:::
Se reemplaza en el paso 1, con $V(\bar y_1)=S_1^2/n$ y $V(\bar y_2)=S_2^2/n$. Con varianzas iguales, $S_{12}=\rho S^2$. **Queda probado (a).**
:::usa covarianza
La covarianza de dos sumas es la suma de las covarianzas de todas las parejas.
:::
:::cuenta Con diez entrevistas por ronda
Con las varianzas de las casas y nadie repetido, $V=(6.67+8.67)/10=1.53$. Si repites a cinco, $P=0.5$: $(15.33-7.33)/10=0.80$. Si repites a todos, $0.07$.
:::
### 3. Entrevistas necesarias
Para llegar a una varianza $V_0$ hacen falta $n=2S^2(1-P\rho)/V_0$. Sin traslape son $2S^2/V_0$. El cociente es $1-P\rho$. **Queda probado (b).**
:::cuenta Con diez entrevistas por ronda
Con $\rho=0.96$ y $P=0.5$, alcanza con $1-0.48=0.52$: unas cinco entrevistas informan tanto sobre el cambio como diez de gente nueva.
:::
### 4. El promedio
En una suma la covarianza entra con signo más, y el $\tfrac12$ sale al cuadrado:
:::anota
$$\frac14\Bigl(\frac{2S^2}n+\n{1}{2}\cdot\frac{P\rho S^2}n\Bigr)=\frac{S^2}{2n}(1+P\rho)$$
1 arriba | volver a medir a la misma gente agrega poco sobre el nivel
:::
**Queda probado (c).**
:::cuenta Si repites a todos y contestan lo mismo
Con $P=1$ y $\rho=1$ queda $S^2/n$: dos rondas valen por una.
:::

## Un ejemplo resuelto
En marzo aprueba al alcalde el 42 % de 1200 personas. En abril, el 38 % de otras 1200. El [[deff|efecto de diseño]] es 1.5. ¿Bajó?
:::anota
$$\sqrt{1.5\cdot\frac{\n{1}{0.42\cdot0.58}+\n{2}{0.38\cdot0.62}}{1200}}=2.4\text{ puntos}$$
1 arriba | marzo
2 abajo | abril
:::
El margen de la diferencia es $1.96\cdot2.45=4.8$. **Los 4 puntos no se distinguen del azar.**

**Si tres de cada cuatro personas hubieran sido las mismas** y la correlación fuera 0.6, la varianza se multiplica por $1-0.75\cdot0.6=0.55$. El margen baja a 3.6 y los mismos 4 puntos ya se distinguen.

| Qué quieres saber | Qué conviene |
|:--|:--|
| Cuánto cambió | Repetir a la mayor parte |
| El nivel de cada mes | Da lo mismo |
| El promedio del año | Gente nueva cada vez |
| Quiénes cambiaron | Repetir a todos |

Un panel rotativo busca un punto medio: cada mes entra gente nueva y sale la que ya contestó varias veces.

## Problemas
### Error estándar de la diferencia
Una encuesta tiene un error estándar de 2 puntos y la siguiente, con otra gente, de 2.5. ¿Cuál es el de la diferencia?
:::respuesta 3.2 0.02 puntos
Correcto.
:::
:::si 4.5
Sumaste los errores estándar. Se suman las varianzas, que son sus cuadrados.
:::
:::si 0.5
Los restaste. Restar los promedios no resta los errores: los dos aportan.
:::
:::pista
$\sqrt{2^2+2.5^2}$.
:::
:::solución
$$\sqrt{4+6.25}=3.2$$
:::
### Entrevistas con traslape
Con gente nueva en cada ronda harían falta 1000 entrevistas por ronda para ver el cambio que te interesa. Decides repetir a la mitad. Las respuestas de una persona tienen correlación 0.8. ¿Cuántas hacen falta?
:::respuesta 600 entrevistas
Correcto.
:::
:::si 200
Eso sería con todas las personas repetidas. Aquí se repite la mitad.
:::
:::si 500
Usaste el traslape como si la correlación fuera 1.
:::
:::pista
$1-P\rho$ con $P=0.5$ y $\rho=0.8$.
:::
:::solución
$$1000\,(1-0.4)=600$$
:::
### Intervalos que se tocan
Marzo: 45 %, de 42 a 48. Abril: 40 %, de 37 a 43. Son dos muestras distintas. ¿Cambió?
:::opciones
- Sí se distingue, porque el margen de la diferencia es 4.2 y el cambio es 5 :: Correcto. Los intervalos se pisan y aun así la diferencia es clara.
- No, porque los intervalos se pisan entre 42 y 43 :: Esa regla es demasiado exigente. Hay que calcular el margen de la diferencia.
- No se puede saber sin la base de datos :: Alcanza con los dos márgenes: $\sqrt{3^2+3^2}=4.2$.
:::
:::pista
¿Cuál es el margen de la diferencia si cada una tiene ±3?
:::
:::solución
La primera.
:::
### Gente que se pierde
Un panel empezó con 1000 personas y en la segunda ronda contestan 650. Entre esas 650, la aprobación subió 6 puntos. ¿Qué dices?
:::opciones
- Que subió 6 puntos entre quienes siguieron, y comparo cómo eran los que se fueron :: Correcto. Con la primera ronda se puede ver si los que se perdieron eran distintos.
- Que la aprobación subió 6 puntos en la población :: Los 350 que faltan pudieron cambiar de otra manera.
- Que se reemplaza a los 350 por gente parecida y se compara :: Los nuevos no tienen primera ronda. Sirven para el nivel y no para el cambio de cada persona.
:::
:::pista
¿Quién deja de contestar un panel?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Cambió algo más que la opinión:** otra pregunta, otro orden, otra empresa, otro modo. El cambio del instrumento se confunde con el de la gente.
- **Estar en un panel cambia a la gente.** Quien contesta varias veces aprende el tema o se cansa.
- **Con conglomerados también cuenta repetir las manzanas** aunque cambien las viviendas: parte de la covarianza queda.
- **Muchas comparaciones seguidas:** con doce meses, algún "cambio" sale por azar. Mira la [[muchas|serie completa]].

## En R
```r
p <- c(.42, .38); n <- 1200; deff <- 1.5
ee <- 100 * sqrt(deff * sum(p * (1 - p)) / n)
1.96 * ee * sqrt(1 - c(0, .75) * .6)          # 4.8 3.6
# con las dos bases juntas y la persona como conglomerado:
# svyby(~aprueba, ~ronda, d, svymean, covmat = TRUE) y luego svycontrast()
```

## Para el informe
:::anota
"La aprobación pasó de 42 a 38 %. {1:La diferencia, de 4 puntos, tiene un margen de ±4.8}, así que {2:no se distingue de la variación por el muestreo}."
1 arriba | el margen de la diferencia, no el de cada encuesta
2 abajo | no dice que no haya cambiado
:::

## Dónde leerlo
- @lohr(4.3) trata la comparación de dos grupos de una misma encuesta.
- <a href="https://eprints.soton.ac.uk/454868/1/10.1515_jos_2015_0012.pdf" target="_blank" rel="noreferrer">Oguz Alper y Berger (2015)</a>, abierto y en inglés, calculan el error del cambio en la pobreza de Turquía con un panel rotativo.

## Explícalo sin mirar
1. Por qué el margen de un cambio es mayor que el de una encuesta.
1. Por qué repetir a la gente lo achica.
1. Cuándo conviene gente nueva.
1. Por qué no alcanza con mirar si los intervalos se pisan.
:::modelo Por qué repetir a la gente lo achica.
Si entrevisto a otras personas, parte de la diferencia es que son otras. Con las mismas, quien estaba alto en la primera sigue alto en la segunda, y al restar eso se cancela. Queda sobre todo lo que cambió.
- Las diferencias entre personas se cancelan al restar.
- Cuánto se cancela depende de la correlación y de cuántos se repiten.
- Para el promedio de las dos rondas pasa lo contrario.
falta | Decir que hay más datos. El número de entrevistas es el mismo.
:::
