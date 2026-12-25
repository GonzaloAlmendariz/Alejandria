---
en: law of large numbers
simbolos: ["ε"]
alias: [ley de los grandes números, law of large numbers, ley débil de los grandes números, falacia del jugador, gambler's fallacy, se compensa a la larga]
preguntas: ["¿Por qué un promedio se vuelve confiable con más casos?", "Salieron cinco caras seguidas. ¿Ahora toca sello?"]
respuesta: "El promedio de muchos casos se acerca al valor real. No porque el azar se corrija, sino porque lo raro del comienzo pesa cada vez menos."
formula: |
  $$P(|\bar x-\mu|\ge\varepsilon)\le\n{1}{\frac{\sigma^2}{n\,\varepsilon^2}}\to\n{2}{0}$$
  1 abajo | baja al crecer la muestra
  2 arriba | fallar por más de épsilon se vuelve imposible
  lee | la probabilidad de alejarse épsilon o más baja hasta cero.
figura: grandes-numeros
apuesta:
  p: "Una moneda normal da 10 caras seguidas. ¿Qué pasará en las 990 siguientes?"
  o: ["Cerca de 495 caras, como siempre", "Más sellos, para compensar", "Más caras, está de racha"]
  x: "La moneda no recuerda. El porcentaje baja a 50.5 % sin que nada compense."
confunde:
  - [limite-central, "Este teorema dice adónde llega el promedio. El del límite central dice qué forma tiene lo que falta para llegar."]
  - [mal-elegidos, "**\"Con un millón de respuestas ya no hay error.\"** Con más respuestas el promedio se acerca al de quienes responden, que puede no ser el de todos."]
---
## Notación
Una moneda normal que se lanza muchas veces. Cada cara vale 1 y cada sello, 0.
- $\varepsilon$ | **La distancia que se tolera.** Se lee épsilon. | $0.02$
- $S_n$ | **La suma de los primeros $n$ casos:** aquí, las caras. |

### Símbolos de fichas anteriores
- $\bar x$ | **El promedio de los $n$ casos.** |
- $\mu,\;\sigma$ | **El promedio y la desviación** de un caso. | $0.5$ y $0.5$
- $n$ | **Cuántos casos** se juntaron. |
- $V(\,),\;P(\,)$ | **La varianza y la probabilidad.** |

## Definición y supuestos
**Acercarse** quiere decir esto: se elige una tolerancia, tan chica como se quiera. La probabilidad de que el promedio se aleje más que eso baja hasta cero.

Se supone que:
1. Todos los casos vienen de la misma población, con el mismo promedio.
1. Unos no dependen de otros.
1. La varianza existe. Con [[cola-larga|colas muy largas]] puede no existir.

## Teorema
### a. El promedio se acerca
$P(|\bar x-\mu|\ge\varepsilon)\le\dfrac{\sigma^2}{n\varepsilon^2}$, que tiende a cero.
### b. La suma se aleja
La desviación de la suma alrededor de lo esperado es
:::anota
$$\sigma\n{1}{\sqrt n}$$
1 abajo | crece: en cantidad, el azar no se compensa
:::

## Demostración
**El plan.** El promedio varía cada vez menos. Una variable que casi no varía no puede alejarse de su centro, y Chebyshev pone el número.

### 1. Cuánto varía el promedio
La varianza de la suma es $n\sigma^2$, porque los casos no dependen unos de otros. La del promedio es $n\sigma^2/n^2=\sigma^2/n$.
:::usa error-estandar
El error estándar de un promedio es la desviación dividida entre la raíz de la muestra.
:::
:::cuenta Cien lanzamientos
De la suma: $100\cdot0.25=25$, con desviación de 5 caras. Del promedio: 0.05, o sea 5 puntos.
:::
### 2. Poner el límite
Chebyshev, con varianza $\sigma^2/n$ y distancia $\varepsilon$, da $\sigma^2/(n\varepsilon^2)$. Con $\varepsilon$ fijo, baja a cero cuando $n$ crece. **Queda probado (a).**
:::usa chebyshev
La probabilidad de alejarse es, como mucho, la varianza entre la distancia al cuadrado.
:::
:::cuenta Diez mil lanzamientos
$\varepsilon=0.02$: $0.25/(10\,000\cdot0.0004)=0.0625$. Como mucho, 6 veces de cada 100 sale fuera de 48 a 52 %.
:::
### 3. La suma va al revés
La varianza de la suma es $n\sigma^2$ y su raíz, $\sigma\sqrt n$, crece. **Queda probado (b).**
:::cuenta De cien a diez mil
La desviación pasa de 5 caras a 50. En porcentaje baja de 5 puntos a 0.5.
:::

## Un ejemplo resuelto
Salen 10 caras en los 10 primeros lanzamientos. Después la moneda hace lo de siempre:

| Lanzamientos | Caras esperadas | Porcentaje | Caras de más |
|--:|--:|--:|--:|
| 10 | 10 | 100 % | 5 |
| 100 | 55 | 55 % | 5 |
| 1000 | 505 | 50.5 % | 5 |

:::anota
$$\frac{\n{1}{10}+\n{2}{495}}{1000}=50.5\,\%$$
1 arriba | la racha, que nadie borró
2 abajo | la mitad de las 990 siguientes
:::

**Las 5 caras de más siguen ahí.** No llegaron sellos a compensarlas. Se perdieron entre mil. Creer que "ya toca sello" es la falacia del jugador.

**En campo pasa igual.** Si las 20 primeras entrevistas del día salieron raras, no se arregla nada pidiendo que las siguientes las equilibren. Se deja que se diluyan.

## Problemas
### Racha diluida
En 20 lanzamientos salieron 14 caras. Se lanza 980 veces más. ¿Qué porcentaje de caras se espera en total?
:::respuesta 50.4 0.05 %
Correcto.
:::
:::si 50
La moneda es pareja, y las 4 caras de más del comienzo no desaparecen.
:::
:::si 70
Ese es el porcentaje de los 20 primeros.
:::
:::pista
$(14+490)/1000$.
:::
:::solución
$504/1000=50.4\,\%$.
:::
### Cantidad y porcentaje
Con 400 entrevistas y una proporción de 50 %, el número de síes tiene una desviación de 10. ¿Cuál es con 6400 entrevistas?
:::respuesta 40 0.2
Correcto. En porcentaje bajó de 2.5 a 0.6 puntos.
:::
:::si 160
Creció como la muestra. Crece como su raíz.
:::
:::si 2.5
Eso le pasa al porcentaje, que baja. La cantidad sube.
:::
:::pista
La muestra es 16 veces más grande.
:::
:::solución
$10\cdot\sqrt{16}=40$.
:::
### Un millón de clics
Un medio publica una encuesta abierta en su web y junta un millón de respuestas. ¿Qué garantiza la ley de los grandes números?
:::opciones
- Que el resultado se acerca al promedio de quienes suelen responder ahí :: Correcto. Nada dice sobre los demás.
- Que se acerca al promedio del país :: Haría falta que cada respuesta viniera de esa población, al azar.
- Nada, porque son demasiadas :: Más respuestas afinan el promedio. El problema es de quiénes.
:::
:::pista
¿De qué población salen los casos?
:::
:::solución
Con más respuestas se conoce con gran precisión un número que quizá no interesa.
:::
### También la varianza
Demuestra que el promedio de los cuadrados de los casos se acerca a $\sigma^2+\mu^2$.
:::pista
Los cuadrados también son casos independientes de una misma población. ¿Cuál es su promedio?
:::
:::solución
Sea $Y=X^2$. Su promedio es $E(X^2)=\sigma^2+\mu^2$. Si $Y$ tiene varianza, el teorema vale para ella: el promedio de los $Y$ se acerca a $E(Y)$. Como además $\bar x$ se acerca a $\mu$, la resta $\overline{x^2}-\bar x^2$ se acerca a $\sigma^2$. Por eso la varianza de una muestra grande sirve en lugar de la real.
:::

## Cuándo no vale
- **No corrige una muestra mal elegida.** Con más casos el sesgo se queda igual y el margen de error lo esconde mejor.
- **Con casos parecidos entre sí,** como vecinos de una manzana, avanza mucho más lento: [[icc]].
- **Si la población cambia mientras se mide,** no hay un solo valor al que llegar.
- **No dice nada de un caso.** Conocer bien el promedio no ayuda a adivinar a una persona.

## En R
```r
set.seed(1); x <- rbinom(10000, 1, 0.5)
n <- c(10, 100, 1000, 10000)
round(100 * cumsum(x)[n] / n, 1)      # el porcentaje se acerca a 50
cumsum(x)[n] - n / 2                  # las caras de más no tienen por qué bajar
```

## Para el informe
"El porcentaje acumulado se estabilizó después de unas 600 entrevistas. Eso muestra precisión, no que la muestra represente a toda la ciudad."

## Dónde leerlo
La clase 17 del curso CS2800 de Cornell llega a este teorema <a href="https://www.cs.cornell.edu/courses/cs2800/2017sp/lectures/lec17-chebychev.html" target="_blank" rel="noreferrer">desde Chebyshev, con el ejemplo de la altura de una puerta</a>. En inglés.

## Explícalo sin mirar
1. Por qué el porcentaje se acerca a 50 si nada compensa la racha.
1. Qué pasa con la cantidad de caras de más.
1. Por qué un millón de respuestas voluntarias no basta.
:::modelo Por qué el porcentaje se acerca a 50 si nada compensa la racha.
Las caras de más del comienzo siguen en la cuenta. Lo que cambia es entre cuántos lanzamientos se reparten. Cinco caras de más son mucho entre diez y casi nada entre mil. La moneda no hace nada para arreglarlo: no recuerda lo que salió. El porcentaje se acerca porque el comienzo pesa cada vez menos.
- Las caras de más no se borran.
- Se reparten entre más lanzamientos.
- La moneda no recuerda.
falta | Decir que después salen más sellos para equilibrar.
:::
