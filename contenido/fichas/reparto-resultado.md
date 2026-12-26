---
en: fractional multinomial logit, share regression
simbolos: []
alias: [fractional multinomial logit, fmlogit, regresión de porcentajes que suman 100, regresión Dirichlet, dirichlet regression, reparto del gasto como resultado, curvas de Engel]
preguntas: ["¿Cómo explico el reparto del gasto con una regresión?", "¿Cómo hago que las partes predichas sumen 100?"]
respuesta: "Se modela cada parte frente a una de referencia. Las predicciones quedan entre 0 y 100 % y suman 100. El signo del coeficiente no dice si la parte sube."
formula: |
  $$\n{1}{p_j}=\frac{e^{\n{2}{a_j+b_jx}}}{\n{3}{\sum_m e^{a_m+b_mx}}}$$
  1 abajo | una parte
  2 arriba | su propio puntaje
  3 abajo | la suma de todos
  lee | cada parte es su puntaje, siempre positivo, entre la suma de los puntajes.
figura: reparto-resultado
apuesta:
  p: "Al subir el ingreso, vivienda tiene coeficiente -0.1 y comida, -0.5. ¿Qué pasa con la parte de vivienda?"
  o: ["Puede subir", "Baja seguro", "No cambia"]
  x: "La comida baja mucho más y deja espacio. Con partes de un total importa cada coeficiente comparado con los otros."
confunde:
  - [multinomial, "La cuenta es la misma. Allí cada persona elige una sola opción. Aquí cada hogar reparte entre todas."]
  - [regresion-proporcion, "Es el caso de dos partes. Con una sola parte modelada, la otra es lo que falta para 100."]
---
## Notación
Un gasto inventado en tres partes. $x$ es el nivel de ingreso: 0 es bajo y 1, medio.

| Parte | Con $x=0$ | $b_j$ |
|:--|--:|--:|
| Comida | 50 % | $-0.5$ |
| Vivienda | 30 % | $-0.1$ |
| Otros (referencia) | 20 % | $0$ |

- $p_j$ | **Promedio de la parte $j$** entre los hogares con ese $x$. |
- $a_j$ | **Punto de partida** de cada parte. En la referencia es 0. | $\ln(50/20)=0.92$
- $b_j$ | **Cuánto cambia el puntaje** de la parte $j$ cuando $x$ sube 1. |
- $\bar b$ | **Promedio de los $b_j$,** pesado por las partes. | $-0.28$
- $x$ | **Nivel de ingreso.** |
- $S$ | **Suma de los puntajes,** lo que va abajo. |
- $m$ | **Recorre todas las partes** en la suma de abajo. |

### Símbolos de fichas anteriores
- $e$ | **Base del logaritmo natural.** |

## Definición y supuestos
Cada parte tiene un puntaje positivo, y se divide entre la suma. La referencia tiene puntaje 1.

1. En promedio, las partes siguen esa fórmula. No importa cómo se reparten los hogares alrededor.
1. Los hogares son independientes, o se corrige el error por conglomerado.
1. Los ceros se dejan como están. Se promedian igual que los demás.

## Teorema
### a. Siempre suman 100
Para cualquier $x$, cada $p_j$ está entre 0 y 1, y suman 1.
### b. Cuándo sube una parte
:::anota
$$\frac{dp_j}{dx}=p_j\,(\n{1}{b_j}-\n{2}{\bar b}\,)$$
1 abajo | su coeficiente
2 arriba | el promedio de todos
:::
Una parte sube si su coeficiente es **mayor que el promedio,** aunque sea negativo.
### c. La referencia no importa
Con otra parte de referencia cambian los coeficientes y no cambian las partes.

## Demostración
**El plan.** Se llama $S$ a la suma de abajo y se deriva la división. Los términos se ordenan solos en un promedio.

### 1. Suma y límites
Cada puntaje $e^{a_j+b_jx}$ es positivo y $S$ es la suma de todos. Cada uno entre $S$ queda entre 0 y 1, y al sumarlos da $S/S=1$. **Queda probado (a).**
:::cuenta Con ingreso medio
Puntajes: $2.5e^{-0.5}=1.52$, $1.5e^{-0.1}=1.36$ y 1. Suman 3.87. Las partes son 39, 35 y 26 %.
:::
### 2. La derivada
Conviene derivar el logaritmo: $\ln p_j=a_j+b_jx-\ln S$. La derivada de $\ln S$ es
:::anota
$$\frac{1}{S}\sum_mb_m\,e^{a_m+b_mx}=\n{1}{\sum_mb_m\,p_m}=\bar b$$
1 abajo | promedio con las partes de peso
:::
Entonces el cambio de $\ln p_j$ es $b_j-\bar b$. Se multiplica por $p_j$ para volver a la parte. **Queda probado (b).**
:::cuenta Vivienda
$\bar b=0.5\cdot(-0.5)+0.3\cdot(-0.1)+0.2\cdot0=-0.28$. El cambio es $0.3\cdot(-0.1+0.28)=0.054$: sube 5.4 puntos por unidad, con un coeficiente negativo.
:::
### 3. Otra referencia
Si a todos los $a_j$ se les resta un número y a todos los $b_j$ otro, arriba y abajo quedan multiplicados por lo mismo y se cancela. Cambiar de referencia es restar los números de la nueva. **Queda probado (c).**
:::cuenta Referencia vivienda
Los $b_j$ pasan a $-0.4$, $0$ y $0.1$. El promedio pasa a $-0.18$. Vivienda sube $0.3\cdot0.18=0.054$, igual que antes.
:::

## Un ejemplo resuelto
| Parte | Ingreso bajo | Ingreso medio | Cambio | Coeficiente |
|:--|--:|--:|--:|--:|
| Comida | 50.0 | 39.1 | $-10.9$ | $-0.5$ |
| Vivienda | 30.0 | 35.0 | $5.0$ | $-0.1$ |
| Otros | 20.0 | 25.8 | $5.8$ | $0$ |

**En el informe van las tres primeras columnas.** El coeficiente de vivienda es negativo porque se compara con otros, que sube más. Quien lea solo esa columna diría lo contrario de lo que pasa.

## Problemas
### Parte a partir de los puntajes
Los puntajes de tres partes son 2, 1 y 1. ¿Qué porcentaje le toca a la primera?
:::respuesta 50 0.001 %
Correcto.
:::
:::si 66.7
Se divide entre la suma de los tres, no de dos.
:::
:::pista
$2/(2+1+1)$.
:::
:::solución
$2/4=50\,\%$.
:::
### Promedio de los coeficientes
Las partes son 60, 30 y 10 %, y sus coeficientes, $-1$, $0$ y $0$. ¿Cuánto es $\bar b$?
:::respuesta -0.6 0.001
Correcto.
:::
:::si -0.333
Es el promedio simple. Cada coeficiente pesa según su parte.
:::
:::pista
$0.6\cdot(-1)$.
:::
:::solución
$-0.6+0+0=-0.6$. Las dos partes con coeficiente cero suben.
:::
### Cambio de una parte
Una parte es 40 %, su coeficiente es $-0.2$ y el promedio de los coeficientes, $-0.5$. ¿Cuántos puntos cambia por cada unidad de $x$, al inicio?
:::respuesta 12 0.001 puntos
Correcto. Sube, con coeficiente negativo.
:::
:::si -8
Falta restar el promedio.
:::
:::pista
$40\cdot(-0.2+0.5)$.
:::
:::solución
$40\cdot0.3=12$.
:::
### Elección de la referencia
Un colega prefiere "comida" como referencia y a ti te salió con "otros". Los coeficientes son distintos. ¿Quién tiene razón?
:::opciones
- Los dos, las partes predichas son las mismas :: Correcto. Se comparan las partes, no los coeficientes.
- Quien usó la parte más grande :: El tamaño no cambia las predicciones.
- Ninguno, hay que hacer una regresión por parte :: También se puede, pero podría predecir partes negativas.
:::
:::pista
¿Qué pasa al multiplicar todos los puntajes por el mismo número?
:::
:::solución
Cambiar de referencia multiplica todos los puntajes por el mismo número. Al dividir entre la suma, ese número se cancela.
:::
### Los cambios suman cero
Al subir $x$, cada parte cambia $p_j(b_j-\bar b)$, donde $\bar b=\sum p_jb_j$. Demuestra que los cambios de todas las partes suman cero.
:::pista
Suma $p_j(b_j-\bar b)$ y separa en dos sumas.
:::
:::solución
$\sum p_jb_j-\bar b\sum p_j$. La primera suma es $\bar b$ por definición y la segunda es $\bar b\cdot1$. La resta es 0. Lo que una parte gana sale de las otras.
:::

## Cuándo no vale
- **Los ceros son otra decisión.** En tabaco, primero se decide fumar y después cuánto. Conviene modelar las dos cosas aparte.
- **Interesan los soles.** Una parte puede bajar mientras el gasto sube: [[parte-cantidad]].
- **Hay muchos hogares lejos de 0 y de 100, y solo se quiere un promedio.** Una regresión lineal por parte, con las mismas variables, también da predicciones que suman 100 y se lee en puntos.

## En R
```r
partes <- function(x) { e <- c(50, 30, 20) * exp(c(-0.5, -0.1, 0) * x); round(100 * e / sum(e), 1) }
rbind(partes(0), partes(1))                      # 50 30 20 y 39.1 35.0 25.8
# Con una base: g es una tabla de partes, con la referencia en la primera columna
# m <- nnet::multinom(g ~ ingreso); predict(m, nueva, "probs")   # el error, por remuestreo
```

## Para el informe
"Al pasar de ingreso bajo a medio, la parte del gasto en comida baja de 50 a 39 % y la de vivienda sube de 30 a 35 %. Se usó una regresión logística multinomial para partes."

## Dónde leerlo
Las <a href="https://www.stata.com/meeting/germany10/germany10_buis.pdf" target="_blank" rel="noreferrer">láminas de Maarten Buis sobre proporciones</a> comparan esta regresión con otras, con el presupuesto de ciudades como ejemplo. En inglés.

## Explícalo sin mirar
1. Cómo se logra que las partes sumen 100.
1. Por qué una parte con coeficiente negativo puede subir.
1. Qué cambia con otra referencia y qué no.
:::modelo Por qué una parte con coeficiente negativo puede subir.
El coeficiente compara esa parte con la de referencia, no con cero. Si vivienda tiene un coeficiente un poco negativo y comida uno muy negativo, el puntaje de comida cae mucho más. Como todo se divide entre la suma, y la suma bajó, a vivienda le toca un pedazo mayor. Sube cuando su coeficiente es mayor que el promedio de todos.
- El coeficiente es una comparación con la referencia.
- Lo que importa es estar por encima del promedio.
- La suma de abajo también cambia.
falta | Que en el informe se muestran las partes predichas y no los coeficientes.
:::
