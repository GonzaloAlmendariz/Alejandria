---
en: design effect
simbolos: [deff, deft, EDIS, "n_ef"]
alias: [efecto de diseño, efecto del diseño, DEFF, DEFT, EDIS, tamaño efectivo, design effect, moulton]
preguntas: ["¿Cuántas encuestas valen las mías?", "¿Por qué el margen de la ficha técnica puede estar mal?", "¿Cómo uso el EDIS de la ENDES?"]
respuesta: "Es cuántas veces cambia la varianza por elegir la muestra como la elegiste, en vez de sortearla simple con la misma cantidad de entrevistas."
formula: '\text{deff}=1+(b-1)\,\text{ICC}'
figura: cuantas-valen
calculadora: deff
ejercicios: [c02-deff-12]
apuesta:
  p: "Entrevistas a 1200 personas en 60 puntos, 20 por punto. Los vecinos se parecen poco: su correlación es 0.10. ¿A cuántas entrevistas simples equivalen?"
  o: [A unas 410, "A unas 1080", "A casi 1200"]
  x: "El parecido es chico, pero se repite con las 19 personas que acompañan a cada una: $1+19\\cdot0.10=2.9$, y $1200/2.9\\approx414$."
confunde:
  - [icc, "La ICC es una propiedad de la población. El efecto de diseño también depende de cuántos entrevistas en cada grupo."]
  - [desiguales, "Es solo la parte que viene de los pesos."]
---
## Notación
- $c,\;b$ | **Grupos que visitas y entrevistas en cada uno.** $n=cb$. | $1$ y $2$
- $C,\;B$ | **Grupos que hay y tamaño de cada uno.** $N=CB$. | $2$ y $2$
- $\rho$ | **La ICC,** la correlación entre dos del mismo grupo. | $0.6$
- $\text{deff}$ | **Efecto de diseño:** cociente de varianzas. | $2.4$
- $\text{deft}=\sqrt{\text{deff}}$ | **Cociente de errores estándar.** | $1.55$
- $n_{\text{ef}}=n/\text{deff}$ | **Muestra efectiva.** | $0.83$

## Definición y supuestos
$$\text{deff}=\frac{V(\text{estimador con tu diseño})}{V(\text{estimador con muestra simple del mismo tamaño})}$$
Puede ser menor que 1: con estratos por distrito, en la Ciudad es 0.32.

Para la fórmula corta de (b) se supone que:
1. Los grupos tienen un número parecido de entrevistas, $b$.
1. Visitas una parte chica de los grupos, así que se tratan como independientes.
1. Dos personas del mismo grupo tienen correlación $\rho$, y las de grupos distintos, cero.
1. Todos pesan lo mismo.

## Teorema
### a. Manzanas completas, sin aproximar
$$\text{deff}=\frac{N-1}{N-B}\,[1+(B-1)\rho]$$
### b. Una muestra en cada manzana
$$\text{deff}=1+(b-1)\rho$$
### c. Lo que vale tu muestra
$$n_{\text{ef}}=\frac{cb}{1+(b-1)\rho}<\frac c\rho$$
La desigualdad vale si $0<\rho<1$. Por más que alargues cada punto, no pasas de $c/\rho$.

## Demostración
### 1. Las dos varianzas, con manzanas completas
Con $c$ manzanas de $C$, la fracción que visitas es la misma que con $cB$ hogares de $CB$: $f=c/C$. Entonces
$$V_{\text{cong}}=(1-f)\frac{S_b^2}c,\qquad V_{\text{simple}}=(1-f)\frac{S^2}{cB}$$
y el cociente es $\text{deff}=B\,S_b^2/S^2$.
:::usa conglomerados
Con manzanas completas se trabaja con un número por manzana.
:::
### 2. Meter la correlación
$S_b^2=\dfrac{\text{SC}_{\text{entre}}}{B(C-1)}$ y $S^2=\dfrac{\text{SC}_{\text{total}}}{N-1}$. Al dividir,
$$\text{deff}=\frac{N-1}{C-1}\cdot\frac{\text{SC}_{\text{entre}}}{\text{SC}_{\text{total}}}=\frac{N-1}{C-1}\cdot\frac{1+(B-1)\rho}B$$
Y $B(C-1)=N-B$. **Queda probado (a).** Si hay muchas manzanas, el primer factor es casi 1.
:::usa icc
La parte (c) de esa ficha.
:::
:::cuenta En las cuatro casas
$\tfrac32\cdot[1+0.6]=2.4$. Con una manzana, los promedios posibles son 3 y 7: varianza 4. Con dos casas al azar era $\tfrac53$. Y $4\div\tfrac53=2.4$.
:::
### 3. Una muestra en cada manzana
El promedio es la suma de $n=cb$ datos entre $n$. La varianza de una suma junta las varianzas y las covarianzas de todas las parejas. Cada dato tiene varianza $\sigma^2$. Con cada uno de sus $b-1$ compañeros, la covarianza es $\rho\sigma^2$; con los demás, cero:
$$V(\bar y)=\frac1{n^2}\bigl[n\sigma^2+n(b-1)\rho\sigma^2\bigr]=\frac{\sigma^2}n\,[1+(b-1)\rho]$$
La simple es $\sigma^2/n$. **Queda probado (b).**
:::usa covarianza
La varianza de una suma incluye dos veces la covarianza de cada pareja, una por cada orden.
:::
:::nota Por qué el parecido chico importa
Cada persona aporta 1 de su propia varianza y $\rho$ por cada compañero. Con 19 compañeros, un $\rho$ de 0.10 ya pesa 1.9.
:::
### 4. El techo
$n_{\text{ef}}=n/\text{deff}=cb/(1+(b-1)\rho)$. Compara con $c/\rho$ multiplicando en cruz: hay que ver que $b\rho<1-\rho+b\rho$. Eso es $\rho<1$, que se cumple. **Queda probado (c).**
:::cuenta Un punto larguísimo
Con 60 puntos y $\rho=0.10$, ni con mil entrevistas en cada uno pasas de valer 600.
:::

## Un ejemplo resuelto
Las mismas 1200 entrevistas, con $\rho=0.10$ y un porcentaje cercano al 50 %:

| Reparto | deff | Valen | Margen |
|---|---|---|---|
| Sorteo simple | 1 | 1200 | ±2.8 |
| 120 puntos de 10 | 1.9 | 632 | ±3.9 |
| 60 puntos de 20 | 2.9 | 414 | ±4.8 |

Una ficha técnica que informa ±2.8 en el tercer caso promete más de lo que tiene.
:::nota Cuidado con el EDIS
La ENDES publica un "efecto del diseño (EDIS)" que es un cociente de **errores estándar**, o sea el deft. Para la muestra efectiva hay que elevarlo al cuadrado. En la zona urbana de 2016, anemia en niños tiene 13 664 casos y EDIS de 1.399: valen $13\,664/1.399^2\approx6981$, no 9767.
:::

## Problemas
### Diez por manzana
Entrevistas a 10 hogares por manzana y la ICC es 0.20. ¿Cuál es el efecto de diseño?
:::respuesta 2.8
Correcto: 1 + 9 × 0.20.
:::
:::si 3
Contaste a los 10. Cada persona se parece a los otros 9, no a sí misma.
:::
:::si 2
Eso es $10\cdot0.20$. Son 9 compañeros, y falta sumar el 1 de la propia varianza.
:::
:::pista
¿Cuántos compañeros tiene cada persona?
:::
:::solución
$1+(10-1)\cdot0.20=2.8$.
:::
### Lee una tabla ajena
Una tabla publica un efecto de diseño de 2 y aclara que compara errores estándar. ¿Cuántas entrevistas simples valen 1000 casos?
:::respuesta 250
Correcto. La varianza crece 4 veces.
:::
:::si 500
Usaste el 2 como cociente de varianzas. Es de errores estándar: elévalo al cuadrado.
:::
:::si 707.1
Dividiste entre la raíz de 2. Va al revés: hay que elevar al cuadrado.
:::
:::pista
Es un deft.
:::
:::solución
$\text{deff}=2^2=4$ y $1000/4=250$.
:::
### Escuelas
En rendimiento escolar, la ICC es 0.40. Encuestas a 50 colegios. ¿Cuántos alumnos efectivos ganas al pasar de 10 a 20 alumnos por colegio?
:::respuesta 7.58 0.3
Correcto: 500 encuestas más para ganar menos de 8.
:::
:::si 500
Esas son las encuestas nuevas, no lo que valen.
:::
:::pista
Calcula $n_{\text{ef}}$ en los dos casos.
:::
:::solución
$500/4.6\approx108.7$ y $1000/8.6\approx116.3$. La diferencia es 7.6. El techo es $50/0.40=125$.
:::
### ¿De quién es el efecto?
Una colega dice: "mi encuesta tiene un efecto de diseño de 1.5". ¿Qué le falta decir?
:::opciones
- De qué variable :: Correcto. En el mismo cuadro de la ENDES 2016 urbana va de 1.2 a 9.4, al cuadrado.
- De qué año :: Ayuda, pero dentro de una misma encuesta y año también cambia mucho.
- Nada, es un número de la encuesta :: Cada variable tiene su ICC, y por eso su efecto de diseño.
:::
:::pista
¿De qué depende la ICC?
:::
:::solución
La primera. Tener desagüe y ser zurdo no se agrupan igual en el mapa.
:::
### Traer un dato de otra encuesta
Una encuesta parecida tuvo deff de 2.9 con 20 entrevistas por punto. La tuya hará 8. Encuentra el efecto de diseño que puedes esperar y explica por qué no usarías el 2.9.
:::pista
Despeja primero $\rho$.
:::
:::solución
$\rho=(2.9-1)/19=0.10$. Con 8 por punto, $1+7\cdot0.10=1.7$. El efecto de diseño depende de $b$. La ICC viaja mejor de una encuesta a otra, aunque tampoco es fija.
:::

## Cuándo no vale
- **La fórmula corta es para planear.** Con estratos, pesos o puntos de tamaño distinto, calcúlalo con los datos.
- **Si visitas una parte grande de los grupos,** exagera. En la Ciudad solo hay 36 manzanas.
- **No se aplica a diferencias dentro del grupo.** Al comparar hombres y mujeres de los mismos barrios, el efecto de diseño puede ser menor que 1: [[rao-scott|Rao-Scott]].

## En R
```r
deff_plan <- function(b, icc) 1 + (b - 1) * icc
deff_plan(b = c(5, 10, 20, 30), icc = 0.05)   # 1.20 1.45 1.95 2.45

library(survey)
r <- svymean(~aprueba, d, deff = TRUE)
c(deff = deff(r), deft = sqrt(deff(r)))
```

## Para el informe
"El efecto de diseño de esta estimación es 1.9, por lo que las 1200 entrevistas equivalen a 632 de una muestra aleatoria simple. El margen de error es de ±3.9 puntos."

## Dónde leerlo
@lohr(7.4) lo define y reúne ejemplos. @lohr(5.2) deduce la versión con conglomerados completos.

## Explícalo sin mirar
1. Por qué un parecido de 0.10 puede costar dos tercios de la muestra.
1. Por qué va $b-1$ y no $b$.
1. Qué hay que hacer con el EDIS antes de usarlo.
1. Por qué alargar cada punto tiene un techo.
