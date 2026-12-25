---
en: inspection paradox, length-biased sampling
simbolos: []
alias: [paradoja de la inspección, inspection paradox, sesgo por duración, length-biased sampling, espera del bus, estadía promedio de los presentes]
preguntas: ["¿Por qué siempre espero más de la mitad del intervalo entre buses?", "Pregunté a los que estaban en el albergue. ¿Por qué sale una estadía tan larga?"]
respuesta: "Quien llega en un momento cualquiera cae más veces en un tramo largo. Por eso una visita encuentra estadías más largas que las del registro completo."
formula: |
  $$\n{1}{8}+\frac{\n{2}{36}}{8}=\n{3}{12.5}$$
  1 abajo | noches de la estadía promedio
  2 arriba | varianza de las estadías
  3 arriba | noches, entre los que se encuentran hoy
  lee | ocho, más treinta y seis entre ocho, son doce punto cinco noches.
figura: inspeccion
calculadora: inspeccion
apuesta:
  p: "En un albergue, la mitad de las estadías dura 2 noches y la mitad, 14. Se visita una noche cualquiera. ¿Qué parte de los presentes es de estadía larga?"
  o: ["Casi nueve de cada diez", "La mitad", "Dos de cada tres"]
  x: "Quien se queda 14 noches puede ser encontrado en cualquiera de ellas. Tiene siete veces más oportunidades."
confunde:
  - [amigos-amigos, "Es el mismo motivo con otra cosa: allí quien tiene muchos contactos aparece en muchas listas."]
  - [entrada-tardia, "Allí se sigue a los presentes hacia adelante. Aquí se mira cuánto dura lo que se encuentra en una visita."]
---
## Notación
En un albergue, la mitad de las estadías dura 2 noches y la otra mitad, 14. Son datos inventados.
- $X$ | **Lo que dura** una estadía o un tramo. | $2$ o $14$
- $f(x)$ | **La parte de las estadías** que dura $x$. | $1/2$ cada una
- $f_v(x)$ | **La parte de las estadías que se ven** en una visita y duran $x$. |
- $E_v(X)$ | **La duración promedio de lo que se ve** en una visita. |

### Símbolos de fichas anteriores
- $\mu,\;\sigma^2$ | **Promedio y varianza de las duraciones.** | $8$ y $36$
- $E(X^2)$ | **El promedio de los cuadrados.** Es $\mu^2+\sigma^2$. | $100$

## Definición y supuestos
Una **visita** ocurre en un momento cualquiera, sin relación con las duraciones. Encuentra el tramo que está en curso en ese momento.

Se supone que:
1. Las duraciones siguen el mismo patrón todo el tiempo.
1. El momento de la visita se elige al azar.

## Teorema
### a. Lo largo se ve más
:::anota
$$f_v(x)=\frac{\n{1}{x}\,f(x)}{\mu}$$
1 arriba | más duración, más ocasiones de ser visto
:::
### b. Duración promedio de lo que se ve
$E_v(X)=\mu+\dfrac{\sigma^2}{\mu}$.
### c. Lo que falta
Desde la visita hasta que termina el tramo pasa, en promedio, la mitad de (b):
:::anota
$$\text{espera}=\n{1}{\frac\mu2}+\n{2}{\frac{\sigma^2}{2\mu}}$$
1 abajo | si todo fuera parejo
2 arriba | lo que agrega la variación
:::

## Demostración
**El plan.** Se ponen todas las estadías en fila, una tras otra, y se clava un alfiler al azar en la fila. Cada estadía ocupa tanto largo como dura.

### 1. Un alfiler en la fila
En la fila hay $n$ estadías. Las que duran $x$ son $nf(x)$ y ocupan $nxf(x)$. El largo total es $n\mu$. El alfiler cae en ellas según la parte que ocupan:
$$\frac{nxf(x)}{n\mu}=\frac{xf(x)}{\mu}$$
**Queda probado (a).**
:::usa condicional
En un punto al azar, la probabilidad de una parte es lo que ocupa entre el total.
:::
:::cuenta El albergue
$\dfrac{14\cdot0.5}{8}=87.5\,\%$ de los presentes es de estadía larga.
:::
### 2. Promediar lo que se ve
Se multiplica cada duración por su nueva parte y se suma:
:::anota
$$\sum x\cdot\frac{xf(x)}{\mu}=\frac{\n{1}{E(X^2)}}{\mu}=\frac{\mu^2+\sigma^2}{\mu}$$
1 arriba | el promedio de los cuadrados
:::
**Queda probado (b).**
:::usa varianzas
El promedio de los cuadrados es el cuadrado del promedio más la varianza.
:::
:::cuenta Noches
$(4+196)/2=100$, y $100/8=12.5$.
:::
### 3. Partir el tramo
Dentro del tramo, el alfiler cae en cualquier punto por igual. En promedio cae en la mitad: falta tanto como lo que ya pasó. La espera es la mitad de (b). **Queda probado (c).**
:::usa esperanza-cont
Un punto parejo entre 0 y $x$ promedia $x/2$.
:::
:::cuenta Noches que faltan
$12.5/2=6.25$. Si todas las estadías fueran de 8, faltarían 4.
:::

## Un ejemplo resuelto
Pasa un bus cada 10 minutos en promedio. ¿Cuánto se espera en el paradero?

| Los buses vienen | Desviación | Tramo en que se cae | Espera |
|:--|--:|--:|--:|
| cada 10 minutos exactos | 0 | 10 | 5 |
| a los 5 y a los 15, alternados | 5 | 12.5 | 6.25 |
| al azar | 10 | 20 | 10 |

:::anota
$$\frac{\n{1}{10}}2+\frac{\n{2}{25}}{2\cdot10}=6.25$$
1 arriba | el mismo promedio en los tres casos
2 arriba | varianza de los intervalos
:::

La empresa dice "pasa uno cada 10 minutos" y es verdad. El pasajero dice "espero 10 minutos" y también. **La espera se baja con más buses o con buses más parejos.** Lo segundo no cuesta un bus nuevo.

**En una encuesta** pasa igual: preguntar a los presentes en un hospital, una cárcel o un comedor sobrerrepresenta a los que se quedan mucho. Se corrige dando a cada uno un peso de 1 entre su duración.

## Problemas
### Espera en el paradero
Los intervalos entre buses promedian 20 minutos, con una desviación de 10. ¿Cuánto se espera en promedio?
:::respuesta 12.5 0.1 minutos
Correcto.
:::
:::si 10
Esa sería la espera si pasaran parejos.
:::
:::si 25
Ese es el tramo en que se cae. La espera es la mitad.
:::
:::pista
$20/2+100/40$.
:::
:::solución
$10+2.5=12.5$ minutos.
:::
### Estadía corregida
Una noche se encuentra a tres personas en un albergue. Sus estadías completas duran 2, 10 y 10 noches. ¿Cuál es la estimación de la estadía promedio, con un peso de 1 entre la duración?
:::respuesta 4.29 0.02 noches
Correcto.
:::
:::si 7.33
Ese es el promedio de los que se encontraron, sin corregir.
:::
:::pista
Suma de peso por duración, entre suma de pesos: $3/(\frac12+\frac1{10}+\frac1{10})$.
:::
:::solución
Cada peso por su duración da 1, así que arriba queda 3. Abajo, $0.7$. $3/0.7=4.29$ noches.
:::
### Duración del desempleo
Una encuesta pregunta a quienes hoy están sin empleo cuánto tiempo llevan. El promedio es 9 meses. Un informe dice: "quien pierde su empleo tarda 9 meses en encontrar otro". ¿Es correcto?
:::opciones
- No: hoy se encuentra más a los que tardan mucho, y todavía no terminan :: Correcto. La mayoría de quienes pierden el empleo puede encontrar otro pronto y casi no aparecer en la encuesta.
- Sí, si la muestra es al azar :: La muestra de personas es buena. Lo que está cargado es la duración de lo que se encuentra.
- No, porque son 18 meses :: Duplicar da el tramo completo de los que se encuentran hoy, no el de quien pierde su empleo.
:::
:::pista
¿Quién tiene más oportunidades de estar desempleado el día de la encuesta?
:::
:::solución
Para saber cuánto tarda quien pierde su empleo se sigue desde el comienzo a los que lo pierden en un periodo, con una [[supervivencia|curva de duración]].
:::
### Regreso al promedio real
Demuestra que, entre los que se encuentran en una visita, el promedio de $1/X$ es $1/\mu$.
:::pista
Multiplica $1/x$ por $f_v(x)$ y suma.
:::
:::solución
$\sum\frac1x\cdot\frac{xf(x)}{\mu}=\frac1\mu\sum f(x)=\frac1\mu$. Por eso, uno entre el promedio de $1/X$ recupera el promedio real. En el albergue: $\frac78\cdot\frac1{14}+\frac18\cdot\frac12=\frac18$.
:::

## Cuándo no vale
- **Si la visita sigue a las llegadas,** como cuando se va al paradero mirando el horario.
- **Si el servicio está creciendo,** hoy hay más estadías recientes que en un año parejo.
- **El peso de 1 entre la duración** necesita la duración completa. Quien sigue adentro solo sabe cuánto lleva.

## En R
```r
x <- c(2, 14)
c(mean(x), mean(x^2) / mean(x))                    # 8 y 12.5
set.seed(1)
noches <- sample(x, 1e5, replace = TRUE)
visto <- sample(noches, 1e5, replace = TRUE, prob = noches)
round(c(mean(visto), 1 / mean(1 / visto)), 1)      # cerca de 12.5 y, corregido, 8
```

## Para el informe
"Las personas presentes el día de la visita tenían estadías de 12.5 noches en promedio. Según el registro de ingresos, una estadía dura 8. La visita encuentra más veces a quienes se quedan más tiempo."

## Dónde leerlo
Allen Downey muestra <a href="https://allendowney.github.io/ProbablyOverthinkingIt/inspection.html" target="_blank" rel="noreferrer">el mismo efecto en aulas, trenes, carreras y cárceles</a>, con datos reales y la corrección. En inglés.

## Explícalo sin mirar
1. Por qué en una visita se encuentran más estadías largas.
1. Cómo bajar la espera del bus sin agregar buses.
1. Qué está mal en promediar el tiempo que llevan los desempleados de hoy.
:::modelo Por qué en una visita se encuentran más estadías largas.
Una estadía de 14 noches se puede encontrar en 14 noches distintas, y una de 2, en dos. Aunque ingresen en igual número, cualquier noche hay siete veces más personas de estadía larga. El promedio de los presentes no es el de los que ingresan.
- Cada estadía se puede ver tantas noches como dura.
- Ingresan en igual número y se ven en distinta proporción.
- Presentes e ingresos son dos poblaciones distintas.
falta | Decir que la muestra de la visita fue mal sorteada.
:::
