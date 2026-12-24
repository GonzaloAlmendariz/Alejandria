---
en: design effect
simbolos: [deff, deft, EDIS, "n_ef"]
alias: [efecto de diseño, efecto del diseño, DEFF, DEFT, EDIS, tamaño efectivo, design effect, moulton, muestra compleja, complex sample]
preguntas: ["¿A cuántas entrevistas equivalen las mías?", "¿Por qué el margen de la ficha técnica puede estar mal?", "¿Cómo uso el EDIS de la ENDES?"]
respuesta: "Es cuántas veces cambia la varianza por elegir la muestra como la elegiste, en vez de sortearla simple con la misma cantidad de entrevistas."
formula: |
  $$\n{1}{\text{deff}}=\n{2}{1}+\n{3}{(b-1)}\,\n{4}{\text{ICC}}$$
  1 arriba | por cuánto se multiplica la varianza
  2 abajo | cada persona, consigo misma
  3 arriba | los demás entrevistados de tu manzana
  4 abajo | cuánto se parecen dos de la misma manzana
  lee | uno, más los otros entrevistados de la manzana multiplicados por lo que se parecen.
figura: cuantas-valen
calculadora: deff
ejercicios: [c02-deff-12]
apuesta:
  p: "Entrevistas a 1200 personas en 60 puntos, 20 por punto. Los vecinos se parecen poco: su correlación es 0.10. ¿A cuántas entrevistas simples equivalen?"
  o: [A unas 410, "A unas 1080", "A casi 1200"]
  x: "El parecido es chico, pero se repite con las 19 personas que acompañan a cada una: $1+19\\cdot0.10=2.9$, y $1200/2.9\\approx414$."
confunde:
  - [icc, "**\"La precisión se recupera entrevistando a más gente en cada punto.\"** Es falso. Con 60 puntos y una correlación de 0.10, la muestra efectiva no pasa de 600, por más que alargues cada punto. La ICC es de la población. El efecto de diseño también depende de cuántos entrevistas en cada grupo."]
  - [desiguales, "Es solo la parte que viene de los pesos."]
---
## Notación
Las cuatro casas en dos manzanas, como en la ficha de [[icc|correlación intraclase]]. Visitas una manzana.
:::anota
$$\n{1}{n}=\n{2}{c}\,\n{3}{b}$$
1 arriba | todas tus entrevistas
2 abajo | cuántas manzanas visitas
3 arriba | cuántas haces en cada una
:::

- $c,\;b$ | **Grupos que visitas y entrevistas en cada uno.** $n=cb$. | $1$ y $2$
- $C,\;B$ | **Grupos que hay y tamaño de cada uno.** $N=CB$. | $2$ y $2$
- $\rho$ | **La ICC,** la correlación entre dos del mismo grupo. | $0.6$
- $\text{deff}$ | **Efecto de diseño:** cociente de varianzas. | $2.4$
- $\text{deft}=\sqrt{\text{deff}}$ | **Cociente de errores estándar.** | $1.55$
- $n_{\text{ef}}=n/\text{deff}$ | **Muestra efectiva.** | $0.83$
- $S_b^2$ | **La varianza entre los promedios de los grupos,** entre $C-1$. | $8$

### Símbolos de fichas anteriores
- $S^2,\;\sigma^2$ | **La varianza de los datos,** entre $N-1$ y entre $N$. | $\tfrac{20}3$ y $5$
- $N,\;f$ | **Cuántas unidades hay** y qué parte de ellas visitas. | $4$ y $\tfrac12$
- $\text{SC}_{\text{entre}},\;\text{SC}_{\text{total}}$ | **Las sumas de cuadrados,** entre grupos y total. | $16$ y $20$

## Figura recorrido-deff | Efecto de diseño en una tabla
Doce entrevistas y una tabla de doce por doce. El efecto de diseño es el largo de cada fila.

## Definición y supuestos
:::anota
$$\text{deff}=\frac{\n{1}{V(\text{estimador con tu diseño})}}{\n{2}{V(\text{estimador con muestra simple del mismo tamaño})}}$$
1 arriba | cuánto varía tu resultado
2 abajo | cuánto variaría sorteando persona por persona
lee | cuántas veces más varía tu encuesta que una sorteada simple con la misma cantidad de gente.
:::
Puede ser menor que 1: con estratos por distrito, en la Ciudad es 0.32.

Para la fórmula corta de (b) se supone que:
1. Los grupos tienen un número parecido de entrevistas, $b$.
1. Visitas una parte chica de los grupos, así que se tratan como independientes.
1. Dos personas del mismo grupo tienen correlación $\rho$, y las de grupos distintos, cero.
1. Todos pesan lo mismo.

## Teorema
### a. Manzanas completas, fórmula exacta
:::anota
$$\text{deff}=\n{1}{\frac{N-1}{N-B}}\,[1+\n{2}{(B-1)\rho}]$$
1 arriba | casi 1 si hay muchas manzanas
2 abajo | el parecido con todos los vecinos
:::
### b. Muestra dentro de cada manzana
:::anota
$$\text{deff}=1+\n{1}{(b-1)}\,\n{2}{\rho}$$
1 arriba | solo los vecinos que entrevistas
2 abajo | la ICC: cuánto se parecen
:::
### c. Muestra efectiva y su límite
:::anota
$$\n{1}{n_{\text{ef}}}=\frac{cb}{1+(b-1)\rho}<\n{2}{\frac c\rho}$$
1 abajo | a cuántas entrevistas simples equivalen las tuyas
2 arriba | el límite: aquí ya no está $b$
:::
La desigualdad vale si $0<\rho<1$. Por más que alargues cada punto, no pasas de $c/\rho$.

## Demostración
**El plan.** Se comparan dos varianzas con la misma cantidad de entrevistas: la de las manzanas y la de la muestra simple. Al dividirlas casi todo se cancela y queda la variación entre manzanas, que ya se sabe escribir con $\rho$. (b) cuenta las parejas de vecinos, y (c) alarga cada punto para ver hasta dónde se llega.

### 1. Las dos varianzas con manzanas completas
Con $c$ manzanas de $C$, la fracción que visitas es la misma que con $cB$ hogares de $CB$: $f=c/C$. Entonces
:::anota
$$V_{\text{cong}}=\n{1}{(1-f)}\frac{S_b^2}{\n{2}{c}},\qquad V_{\text{simple}}=(1-f)\frac{S^2}{\n{3}{cB}}$$
1 arriba | es la misma en las dos: se cancela
2 abajo | manzanas visitadas
3 abajo | hogares visitados
:::
y el cociente es $\text{deff}=B\,S_b^2/S^2$.
:::usa conglomerados
Con manzanas completas se trabaja con un número por manzana.
:::
:::cuenta En las cuatro casas
Los promedios 3 y 7 dan $S_b^2=8$. Entonces $\text{deff}=2\cdot8\div\tfrac{20}3=2.4$.
:::
### 2. Sustitución de la correlación
$S_b^2=\dfrac{\text{SC}_{\text{entre}}}{B(C-1)}$ y $S^2=\dfrac{\text{SC}_{\text{total}}}{N-1}$. Al dividir, la $B$ de adelante se cancela con la de $S_b^2$:
:::anota
$$\text{deff}=\frac{N-1}{C-1}\cdot\n{1}{\frac{\text{SC}_{\text{entre}}}{\text{SC}_{\text{total}}}}=\frac{N-1}{C-1}\cdot\n{2}{\frac{1+(B-1)\rho}B}$$
1 arriba | la parte que es diferencia entre manzanas
2 abajo | lo mismo, escrito con la ICC
:::
Y $B(C-1)=N-B$. **Queda probado (a).** Si hay muchas manzanas, el primer factor es casi 1.
:::usa icc c
La parte (c) de esa ficha.
:::
:::cuenta En las cuatro casas
$\tfrac32\cdot[1+0.6]=2.4$. Con una manzana, los promedios posibles son 3 y 7: varianza 4. Con dos casas al azar era $\tfrac53$. Y $4\div\tfrac53=2.4$.
:::
### 3. Muestra dentro de cada manzana
La varianza de una suma junta lo que varía cada dato y lo que varía junto con los demás. Dibujado para una persona, con 20 entrevistas por manzana y un parecido de 0.10:
:::boceto companeros 20 0.1

En símbolos, para los $n=cb$ datos:
:::anota
$$\begin{aligned}V(\bar y)&=\frac1{n^2}\bigl[\n{1}{n\sigma^2}+\n{2}{n(b-1)\rho\sigma^2}\bigr]\\[18pt]&=\n{3}{\frac{\sigma^2}n}\,[1+(b-1)\rho]\end{aligned}$$
1 arriba | cada persona, por sí sola
2 derecha | cada persona con sus $b-1$ compañeros; con los demás, cero
3 abajo | sacas esto de los dos: es la varianza simple
:::
**Queda probado (b).**
:::usa covarianza b
La varianza de una suma incluye dos veces la covarianza de cada pareja, una por cada orden.
:::
:::cuenta 20 entrevistas por manzana
Con $\rho=0.10$, $1+19\cdot0.10=2.9$. La varianza es casi el triple.
:::
:::nota Efecto de una correlación baja
Cada persona aporta 1 de su propia varianza y $\rho$ por cada compañero. Con 19 compañeros, un $\rho$ de 0.10 ya pesa 1.9.
:::
### 4. Límite de la muestra efectiva
Compara $\tfrac{cb}{1+(b-1)\rho}$ con $\tfrac c\rho$ multiplicando en cruz:
:::anota
$$\n{1}{b\rho}<1-\rho+\n{2}{b\rho}\;\Rightarrow\;\n{3}{\rho<1}$$
1 arriba | está a los dos lados
2 abajo | se quita
3 arriba | siempre se cumple, salvo vecinos idénticos
:::
**Queda probado (c).**
:::cuenta Con muchas entrevistas por punto
Con 60 puntos y $\rho=0.10$, ni con mil entrevistas en cada uno la muestra efectiva pasa de 600.
:::

## Un ejemplo resuelto
Las mismas 1200 entrevistas, con $\rho=0.10$ y un porcentaje cercano al 50 %:

| Reparto | deff | Muestra efectiva | Margen |
|---|---|---|---|
| Sorteo simple | 1 | 1200 | ±2.8 |
| 120 puntos de 10 | 1.9 | 632 | ±3.9 |
| 60 puntos de 20 | 2.9 | 414 | ±4.8 |

La última fila, paso por paso:
:::anota
$$1+\n{1}{19}\cdot0.10=2.9\qquad\frac{1200}{2.9}\approx\n{2}{414}\qquad\frac{\n{3}{98}}{\sqrt{414}}\approx4.8$$
1 arriba | los otros 19 de su punto
2 abajo | la muestra efectiva
3 arriba | 1.96 por 50, en puntos
:::

Una ficha técnica que informa ±2.8 en ese caso declara un margen menor que el real.
:::nota EDIS de la ENDES
La ENDES publica un "efecto del diseño (EDIS)" que es un cociente de **errores estándar**, o sea el deft. Para la muestra efectiva hay que elevarlo al cuadrado. En la zona urbana de 2016, anemia en niños tiene 13 664 casos y EDIS de 1.399. Equivalen a $13\,664/1.399^2\approx6981$. Sin elevarlo al cuadrado saldría 9767.
:::

:::repite
- Correlación intraclase | 0.10 | 0.05 | 0.15 | 0.08
- Puntos | 60 | 80 | 50 | 100
- Entrevistas por punto | 20 | 15 | 12 | 11
- Los demás de su punto :: las entrevistas por punto, menos una | 19 | 14 | 11 | [10]
- Efecto de diseño :: 1 más los demás por la correlación | 2.9 | 1.7 | [2.65] | [1.8]
- Muestra efectiva :: todas las entrevistas entre el efecto de diseño | 414 | [706] | [226] | [611]
si Efecto de diseño | 3.0 | 1.75 | 2.80 | 1.88 | Contaste a la persona entre los demás de su punto. Va uno menos.
si Muestra efectiva | 3480 | 2040 | 1590 | 1980 | Multiplicaste. La muestra efectiva es menor que las entrevistas, y se divide.
:::

## Problemas
### Efecto de diseño con diez por manzana
Entrevistas a 10 hogares por manzana y la ICC es 0.20. ¿Cuál es el efecto de diseño?
:::respuesta 2.8
Correcto: 1 + 9 × 0.20.
:::
:::si 3
Contaste a los 10. Cada persona se parece a los otros 9, no a sí misma.
:::
:::si 2 vecinos
Eso es $10\cdot0.20$. Son 9 compañeros, y falta sumar el 1 de la propia varianza.
:::
:::pista
¿Cuántos compañeros tiene cada persona?
:::
:::solución
:::anota
$$1+\n{1}{(10-1)}\cdot\n{2}{0.20}=2.8$$
1 arriba | sus compañeros, sin contarse
2 abajo | lo que se parece a cada uno
:::
:::
### Muestra efectiva a partir de un deft
Una tabla publica un efecto de diseño de 2 y aclara que compara errores estándar. ¿A cuántas entrevistas simples equivalen 1000 casos?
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
:::anota
$$\text{deff}=\n{1}{2^2}=4\qquad\frac{1000}{\n{2}{4}}=250$$
1 arriba | de errores estándar a varianzas: al cuadrado
2 abajo | la muestra se divide entre el de varianzas
:::
:::
### Aumento de alumnos por colegio
En rendimiento escolar, la ICC es 0.40. Encuestas a 50 colegios. ¿Cuántos alumnos efectivos ganas al pasar de 10 a 20 alumnos por colegio?
:::respuesta 7.58 0.3
Correcto: 500 entrevistas más para ganar menos de 8.
:::
:::si 500 vecinos
Esas son las entrevistas nuevas. Falta calcular a cuántas equivalen.
:::
:::pista
Calcula $n_{\text{ef}}$ en los dos casos.
:::
:::solución
:::anota
$$\frac{500}{\n{1}{4.6}}\approx108.7\qquad\frac{1000}{\n{2}{8.6}}\approx116.3\qquad\frac{50}{0.40}=\n{3}{125}$$
1 abajo | $1+9\cdot0.40$
2 abajo | $1+19\cdot0.40$: casi el doble, como la muestra
3 arriba | el límite, por más alumnos que agregues
:::
La diferencia es 7.6.
:::
### Efecto de diseño de cada variable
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
### Efecto de diseño de otra encuesta
Una encuesta parecida tuvo deff de 2.9 con 20 entrevistas por punto. La tuya hará 8. Encuentra el efecto de diseño que puedes esperar y explica por qué no usarías el 2.9.
:::pista
Despeja primero $\rho$.
:::
:::solución
$\rho=(2.9-1)/19=0.10$. Con 8 por punto, $1+7\cdot0.10=1.7$. El efecto de diseño depende de $b$. La ICC cambia menos de una encuesta a otra, aunque tampoco es fija.
:::

## Cuándo no vale
- **La fórmula corta es para planear.** Con estratos, pesos o puntos de tamaño distinto, calcúlalo con los datos.
- **Si visitas una parte grande de los grupos,** la fórmula sobrestima el efecto. En la Ciudad solo hay 36 manzanas.
- **No se aplica a diferencias dentro del grupo.** Al comparar hombres y mujeres de los mismos barrios, el efecto de diseño puede ser menor que 1: [[rao-scott|Rao-Scott]].

:::anota
$$V(\bar y_{H}-\bar y_{M})=V(\bar y_H)+V(\bar y_M)-\n{1}{2\operatorname{Cov}(\bar y_H,\bar y_M)}$$
1 abajo | viven en los mismos barrios: lo que comparten se resta
:::

## En R
```r
deff_plan <- function(b, icc) 1 + (b - 1) * icc
deff_plan(b = c(5, 10, 20, 30), icc = 0.05)   # 1.20 1.45 1.95 2.45

library(survey)
# "replace" compara con una muestra simple de una población enorme
r <- svymean(~aprueba, d, deff = "replace")
c(deff = deff(r), deft = sqrt(deff(r)))
```

## Para el informe
:::anota
"El efecto de diseño {1:de esta estimación} es 1.9, por lo que las 1200 entrevistas {2:equivalen a 632} de una muestra aleatoria simple. El margen de error es de ±3.9 puntos."
1 arriba | de esta, no de la encuesta: cada variable tiene el suyo
2 abajo | 1200 entre 1.9
:::

## Dónde leerlo
@lohr(7.4) lo define y reúne ejemplos. @lohr(5.2) deduce la versión con conglomerados completos.

## Explícalo sin mirar
1. Por qué un parecido de 0.10 puede reducir la muestra efectiva a un tercio.
1. Por qué va $b-1$ y no $b$.
1. Qué hay que hacer con el EDIS antes de usarlo.
1. Por qué hacer más entrevistas por punto tiene un límite.
:::modelo Por qué va $b - 1$ y no $b$.
Cada persona se parece a las otras de su punto, no a sí misma. Si hay $b$ personas en el punto, las otras son $b - 1$. El 1 del comienzo es la propia persona. Con 20 por punto y correlación de 0.10, el efecto es $1 + 19 \times 0.10 = 2.9$.
- El 1 es la varianza propia.
- Cada compañero agrega una covarianza.
- Los compañeros son $b - 1$.
falta | Olvidar que con una sola persona por punto el efecto es 1: no hay compañeros.
:::
