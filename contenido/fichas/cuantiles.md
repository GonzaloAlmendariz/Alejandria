---
en: quantiles, percentiles and interquartile range
simbolos: ["Q₁", "Q₃", "RIC", "IQR", "P90"]
alias: [percentil, percentiles, cuartil, cuartiles, quintil, decil, rango intercuartílico, rango intercuartil, IQR, diagrama de caja, boxplot, caja y bigotes, interquartile range, razón de percentiles]
preguntas: ["¿Qué quiere decir percentil 80?", "¿Cómo se lee un diagrama de caja?"]
respuesta: "Un cuantil es el valor que deja una parte dada de los datos por debajo. Los cuartiles, los quintiles y los percentiles son cuantiles con nombre propio."
formula: |
  $$\n{1}{\text{RIC}}=\n{2}{Q_3}-\n{3}{Q_1}$$
  1 arriba | rango intercuartílico: el ancho de la mitad central
  2 arriba | deja por debajo al 75 %
  3 abajo | deja por debajo al 25 %
  lee | el rango intercuartílico es el tercer cuartil menos el primero.
figura: cuantiles
confunde:
  - [centro, "**\"Estar en el percentil 80 es haber respondido bien el 80 %.\"** Es falso. Es tener un puntaje más alto que el 80 % de las personas. Con una prueba muy difícil, eso puede ser acertar la mitad. La mediana, de la otra ficha, es el percentil 50."]
  - [densidad, "Allí se parte de una curva. Aquí, de una lista de datos."]
---
## La idea
Ordena los datos de menor a mayor. El cuantil 0.25 es el valor donde llevas recorrida la cuarta parte. Los que se usan más tienen nombre:

- **Cuartiles** $Q_1$, $Q_2$ y $Q_3$: 0.25, 0.50 y 0.75. El segundo es la [[centro|mediana]].
- **Quintiles y deciles:** cortan en cinco y en diez partes. "El quintil más pobre" es la gente por debajo del primer corte.
- **Percentiles:** cortan en cien.

El **rango intercuartílico** mide dispersión sin elevar nada al cuadrado, y un valor extremo no lo mueve. La mediana y el RIC son para datos asimétricos lo que la media y la desviación estándar para los simétricos.

El **diagrama de caja** dibuja esos números: la caja va de $Q_1$ a $Q_3$, la línea de adentro es la mediana y los bigotes llegan hasta el último dato que no está muy lejos. Muestra bien el centro, la dispersión y los [[atipicos|valores atípicos]]. No muestra si hay dos grupos: para eso hace falta un histograma.

Para comparar los extremos se dividen dos percentiles:
:::anota
$$\frac{\n{1}{P_{90}}}{\n{2}{P_{10}}}$$
1 arriba | lo que supera solo el 10 % con más ingreso
2 abajo | lo que no alcanza el 10 % con menos
:::

## Un ejemplo resuelto
Ocho hogares gastan 4, 6, 7, 9, 10, 12, 15 y 30 soles en transporte. El primer cuartil está en el lugar $1+0.25\cdot(8-1)=2.75$: entre el segundo dato y el tercero, a tres cuartos del camino.
:::anota
$$Q_1=\n{1}{6}+\n{2}{0.75}\cdot(7-6)=6.75$$
1 arriba | el segundo dato
2 abajo | lo que falta recorrer hasta el tercero
:::

De la misma forma, la mediana es 9.5 y $Q_3=12+0.25\cdot(15-12)=12.75$. El rango intercuartílico es $12.75-6.75=6$ soles: la mitad central de los hogares cabe en 6 soles.
:::nota Programas que no coinciden
Hay al menos nueve maneras de repartir el tramo entre dos datos. Con estos ocho hogares, $Q_1$ sale entre 6 y 6.75 según cuál se use. Con cientos de casos la diferencia desaparece. R usa la de este ejemplo.
:::

## Problemas
### Rango intercuartílico de cinco datos
Cinco talleres duraron 3, 5, 8, 10 y 14 horas. ¿Cuál es el rango intercuartílico?
:::respuesta 5
Correcto.
:::
:::si 11
Ese es el rango: el mayor menos el menor.
:::
:::si 8
Esa es la mediana.
:::
:::pista
Con cinco datos, $Q_1$ está en el lugar $1+0.25\cdot4=2$.
:::
:::solución
$Q_1$ es el segundo dato, 5. $Q_3$ es el cuarto, 10. El rango intercuartílico es $10-5=5$ horas.
:::
### Lectura de un percentil
Un alumno está en el percentil 80 de una prueba nacional. ¿Qué se sabe?
:::opciones
- Su puntaje supera al del 80 % de los alumnos :: Correcto. El percentil habla de su posición, no de sus aciertos.
- Respondió bien el 80 % de las preguntas :: Eso sería un porcentaje de aciertos.
- Está a 80 puntos del mejor :: El percentil no mide distancias.
:::
:::pista
¿Porcentaje de qué: de preguntas o de personas?
:::
:::solución
El percentil 80 es el valor que deja por debajo al 80 % de las personas. No dice cuántas preguntas acertó ni cuánto le falta para el puntaje más alto.
:::
### Razón entre percentiles
En una región, el percentil 90 del ingreso es 4200 soles y el percentil 10 es 600. ¿Cuántas veces mayor es el primero?
:::respuesta 7
Correcto.
:::
:::si 3600
Restaste. La pregunta pide cuántas veces.
:::
:::pista
Divide.
:::
:::solución
$4200/600=7$. Quien empieza el 10 % con más ingreso tiene siete veces lo de quien cierra el 10 % con menos.
:::

## Cuándo no vale
- **Un percentil extremo necesita muchos casos.** El percentil 99 de 200 entrevistas depende de dos personas.
- **En una encuesta con pesos,** los cuantiles también llevan pesos: se acumula el peso, no los casos.
- **Los quintiles de una encuesta no siempre son los del país.** Dividir en cinco partes la muestra de un distrito pobre no da los quintiles nacionales. Usa los cortes publicados.

## En R
```r
y <- c(4, 6, 7, 9, 10, 12, 15, 30)
quantile(y)            # 4.00 6.75 9.50 12.75 30.00
IQR(y)                 # 6
quantile(y, 0.9)       # 19.5
boxplot(y, horizontal = TRUE)
```

## Para el informe
"El gasto mediano es de 9.5 soles (RIC: 6.8 a 12.8; n = 8)." El rango intercuartílico se escribe con sus dos extremos: dice más que la resta.

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/explore-numerical" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 5, en inglés, para la caja y sus partes. @lohr(7.2) trata los pesos con los que se calculan en una encuesta.
