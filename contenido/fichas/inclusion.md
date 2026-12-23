---
en: inclusion probability
simbolos: ["πᵢ", "π", "πᵢⱼ", "p(s)"]
alias: [probabilidad de selección, probabilidad de inclusión, probabilidad conjunta, inclusion probability, second order inclusion probability, diseño muestral, probabilidad final de selección, representativa]
preguntas: ["¿Qué probabilidad tenía cada hogar de salir?", "Si todos tienen la misma probabilidad, ¿es una muestra aleatoria simple?"]
respuesta: "Es la probabilidad de que un hogar salga en la muestra. Se lee del diseño, que es la lista de muestras posibles."
formula: '\pi_i=\sum_{s\ni i}p(s)'
figura: inclusion
apuesta:
  p: "En un diseño, todos los hogares tienen 1 de cada 9 posibilidades de salir. ¿Es una muestra aleatoria simple?"
  o: ["No necesariamente", "Sí, eso la define", "Solo si salen más de 30"]
  x: "Falta saber qué grupos pueden salir juntos. Cuatro manzanas enteras también dan 1/9 a cada hogar, y son una muestra muy distinta."
confunde:
  - [peso-idea, "El peso es su inverso: si sales 1 de cada 9 veces, hablas por 9."]
  - [sorteado, "El sorteo simple es un diseño entre muchos. Este concepto sirve para todos."]
---
## Notación
Cuatro casas en dos calles: A y B en una, C y D en la otra. Se sortea una casa de cada calle.
- $\mathcal U$ | **La población.** | A, B, C, D
- $s$ | **Una muestra posible.** | por ejemplo, A y D
- $p(s)$ | **La probabilidad de que salga esa muestra.** Todas juntas suman 1. | $\tfrac14$ cada una
- $Z_i$ | **Si salió:** 1 si la casa $i$ está en la muestra, 0 si no. | cambia en cada sorteo
- $\pi_i$ | **Probabilidad de inclusión.** Se lee "pi", y no es 3.14. | $\tfrac12$ para todas
- $\pi_{ij}$ | **La de que salgan $i$ y $j$ juntas.** | A y B: $0$. A y C: $\tfrac14$
- $n$ | **Cuántas salen.** | $2$

## Definición y supuestos
Un **diseño** es la lista de muestras que pueden salir, con la probabilidad de cada una. De esa lista se leen
$$\pi_i=\sum_{s\ni i}p(s),\qquad\pi_{ij}=\sum_{s\ni i,j}p(s)$$
La primera suma recorre las muestras que contienen a $i$. La segunda, las que contienen a los dos.

El diseño es **probabilístico** si:
1. Conoces $p(s)$, o al menos $\pi_i$, de todas las unidades.
1. Ninguna $\pi_i$ es cero.

No se pide que sean iguales. Tampoco que la muestra sea una copia pequeña de la población.

## Teorema
### a. Una casa
$$E(Z_i)=\pi_i,\quad V(Z_i)=\pi_i(1-\pi_i)$$
### b. Dos casas
$$\operatorname{Cov}(Z_i,Z_j)=\pi_{ij}-\pi_i\pi_j$$
### c. Suman el tamaño
$$\sum_{i=1}^N\pi_i=E(\text{tamaño de la muestra})$$
### d. No definen el diseño
Dos diseños pueden tener las mismas $\pi_i$ y distintas $\pi_{ij}$. Entonces sus errores pueden ser distintos.

## Demostración
### 1. Una variable que vale 0 o 1
$Z_i$ vale 1 en las muestras que contienen a $i$ y 0 en las demás. Su promedio sobre todos los sorteos es la suma de las probabilidades de las primeras:
$$E(Z_i)=\sum_{s\ni i}1\cdot p(s)+\sum_{s\not\ni i}0\cdot p(s)=\pi_i$$
Como $0^2=0$ y $1^2=1$, $Z_i^2=Z_i$. Entonces
$$V(Z_i)=E(Z_i^2)-E(Z_i)^2=\pi_i-\pi_i^2=\pi_i(1-\pi_i)$$
**Queda probado (a).**
:::usa esperanza
El promedio de una variable de 0 y 1 es una probabilidad.
:::
:::cuenta En las cuatro casas
A sale en dos de las cuatro muestras: $\pi_A=\tfrac24$. Su varianza es $\tfrac14$.
:::
### 2. El producto también es 0 o 1
$Z_iZ_j$ vale 1 solo cuando salen las dos. Por el mismo argumento, $E(Z_iZ_j)=\pi_{ij}$. Y la covarianza es el promedio del producto menos el producto de los promedios. **Queda probado (b).**
:::usa covarianza
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta En las cuatro casas
A y B: $0-\tfrac14=-\tfrac14$. Si sale una, la otra no. A y C: $\tfrac14-\tfrac14=0$. Son dos sorteos aparte.
:::
### 3. Contar a los que salieron
El tamaño de la muestra es $\sum_iZ_i$. La esperanza de una suma es la suma de las esperanzas, y cada una es $\pi_i$. **Queda probado (c).** Si el tamaño es siempre $n$, las $\pi_i$ suman $n$.
:::cuenta En las cuatro casas
$\tfrac12+\tfrac12+\tfrac12+\tfrac12=2$.
:::
### 4. Un ejemplo basta
Para probar (d) alcanza con mostrar dos diseños. Con cualquier pareja posible, $\pi_i=\tfrac12$ y $\pi_{AB}=\tfrac16$. Con una casa de cada calle, $\pi_i=\tfrac12$ y $\pi_{AB}=0$. **Queda probado (d).**

Si las casas gastan 2, 4, 6 y 8, el error del promedio al cuadrado es $\tfrac53$ en el primero y $\tfrac12$ en el segundo.
:::nota Dónde entra en el error
Al calcular la varianza de una suma aparecen las covarianzas de (b), y en ellas está $\pi_{ij}$. Por eso para estimar bastan las $\pi_i$, y para el error no.
:::

## Un ejemplo resuelto
**Aulas y alumnos.** Sorteas 40 aulas de 200 y, en cada una, 10 alumnos. ¿Qué probabilidad tenía un alumno de un aula de 25?

Primero tiene que salir su aula, y después él dentro de su aula:
$$\pi_i=\frac{40}{200}\cdot\frac{10}{25}=0.2\cdot0.4=0.08$$
En un aula de 40 alumnos, $0.2\cdot0.25=0.05$. Aunque los dos pasos fueron sorteos simples, los alumnos no tienen la misma probabilidad.

¿Y dos compañeros de un aula de 25? Salen juntos si sale el aula y luego los dos: $0.2\cdot\tfrac{10\cdot9}{25\cdot24}=0.03$. Si fueran sorteos independientes sería $0.08^2=0.0064$. Los compañeros llegan juntos casi cinco veces más seguido.
:::usa condicional
La probabilidad de las dos etapas es la de la primera por la de la segunda, si ya salió el aula.
:::

## Problemas
### Lee la lista
Tres muestras posibles: {A, D}, {B, D} y {C, D}, con probabilidades 0.5, 0.3 y 0.2. ¿Cuánto vale $\pi_B+\pi_D$?
:::respuesta 1.3
Correcto. Las probabilidades de inclusión no suman 1, sino el tamaño de la muestra.
:::
:::si 0.6
Contaste a D una sola vez. Está en las tres muestras.
:::
:::si 0.3
Esa es solo la de B.
:::
:::pista
¿En qué muestras está D?
:::
:::solución
$\pi_B=0.3$ y $\pi_D=0.5+0.3+0.2=1$.
:::
### Dos etapas
Sorteas 30 manzanas de 600 y, en cada una, 8 viviendas. ¿Qué probabilidad tiene una vivienda de una manzana con 40?
:::respuesta 0.01
Correcto: 0.05 × 0.2.
:::
:::si 0.25
Sumaste. Las dos cosas tienen que pasar, así que se multiplican.
:::
:::si 0.2
Falta la primera etapa: que salga su manzana.
:::
:::pista
Primero su manzana, después ella.
:::
:::solución
$\dfrac{30}{600}\cdot\dfrac8{40}=0.05\cdot0.2=0.01$.
:::
### ¿Quién queda fuera?
En una encuesta telefónica se sortean números de celular. ¿Qué pasa con quien no tiene celular?
:::opciones
- Su probabilidad es cero y ningún cálculo posterior lo recupera :: Correcto. Puedes suponer que se parece a los demás, pero eso ya no sale del diseño.
- Tiene la misma probabilidad que los demás, porque el sorteo es al azar :: El azar solo actúa entre los números que están en la lista.
- Se arregla dándole un peso más grande :: No hay a quién darle el peso: no puede aparecer en ninguna muestra.
:::
:::pista
¿En cuántas de las muestras posibles aparece?
:::
:::solución
En ninguna. $\pi_i=0$ y el diseño deja de ser probabilístico para la población completa.
:::
### Muestra simple
En una muestra simple de 5 personas entre 20, ¿cuánto vale $\pi_{ij}$ para dos personas distintas?
:::respuesta 0.0526 0.0006
Correcto. Es un poco menos que 0.25 al cuadrado.
:::
:::si 0.0625
Eso sería si las dos salieran de manera independiente. Al salir una, queda un lugar menos.
:::
:::si 0.25
Esa es la de una sola persona.
:::
:::pista
La primera sale con $5/20$. Si ya salió, quedan 4 lugares para 19.
:::
:::solución
$\dfrac{5\cdot4}{20\cdot19}=\dfrac{20}{380}\approx0.0526$.
:::
### El tamaño que cambia
Lanzas una moneda por cada una de las cuatro casas y entra si sale cara. Muestra que $\pi_i=\tfrac12$, que las indicadoras no tienen covarianza y que el tamaño de la muestra puede ir de 0 a 4.
:::pista
¿Cuánto vale $\pi_{ij}$ si las monedas son independientes?
:::
:::solución
Cada casa entra con probabilidad $\tfrac12$. Dos entran juntas con $\tfrac12\cdot\tfrac12=\tfrac14=\pi_i\pi_j$, y la covarianza es 0. El tamaño promedio es 2 por (c), pero hay una posibilidad de 16 de quedarte sin nadie. Se llama muestreo de Bernoulli, y casi siempre conviene más un diseño de tamaño fijo.
:::

## Cuándo no vale
- **Con cuotas,** el encuestador elige a quién acercarse. No hay una probabilidad conocida, y ponerle una es un supuesto.
- **Si la lista está incompleta,** quienes faltan tienen probabilidad cero.
- **Si no todos responden,** la probabilidad de tener su dato es menor que $\pi_i$, y no la conoces. Se estima: [[no-responde|quién no responde]].

## En R
```r
s <- combn(4, 2)                        # las seis parejas
sapply(1:4, function(i) mean(colSums(s == i)))   # 0.5 0.5 0.5 0.5
una <- s[, !(colSums(s <= 2) %in% c(0, 2))]      # una por calle
sapply(1:4, function(i) mean(colSums(una == i))) # 0.5 0.5 0.5 0.5
```

## Para el informe
"La probabilidad final de selección de cada alumno es el producto de la probabilidad de su aula y la suya dentro del aula."

## Dónde leerlo
- @lohr(2.2) presenta las muestras probabilísticas con poblaciones muy chicas, como aquí.
- @lohr(6.4) usa las probabilidades conjuntas.

## Explícalo sin mirar
1. Qué es un diseño, sin usar la palabra "azar".
1. Por qué las probabilidades de inclusión suman $n$ y no 1.
1. Dos diseños con las mismas probabilidades y distinto error.
1. Por qué una lista incompleta no se arregla con pesos.
