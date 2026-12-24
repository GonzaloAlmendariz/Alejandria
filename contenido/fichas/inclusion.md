---
en: inclusion probability
simbolos: ["πᵢ", "π", "πᵢⱼ", "p(s)"]
alias: [probabilidad de selección, probabilidad de inclusión, probabilidad conjunta, inclusion probability, second order inclusion probability, diseño muestral, probabilidad final de selección, representativa, selección dentro del hogar]
preguntas: ["¿Qué probabilidad tenía cada hogar de salir?", "Si todos tienen la misma probabilidad, ¿es una muestra aleatoria simple?"]
respuesta: "Es la probabilidad de que un hogar salga en la muestra. Se lee del diseño, que es la lista de muestras posibles."
formula: |
  $$\n{1}{\pi_i}=\n{2}{\sum_{s\ni i}}\;\n{3}{p(s)}$$
  1 arriba | qué tan seguido sale la casa $i$; no es 3.14
  2 abajo | recorre solo las muestras donde está esa casa
  3 arriba | qué tan seguido sale esa muestra
  lee | la probabilidad de que salga una casa es la suma de las probabilidades de las muestras donde está.
figura: inclusion
apuesta:
  p: "En un diseño, todos los hogares tienen 1 de cada 9 posibilidades de salir. ¿Es una muestra aleatoria simple?"
  o: ["No necesariamente", "Sí, eso la define", "Solo si salen más de 30"]
  x: "Falta saber qué grupos pueden salir juntos. Cuatro manzanas enteras también dan 1/9 a cada hogar, y son una muestra muy distinta."
confunde:
  - [sorteado, "**\"Si todos tienen la misma probabilidad de salir, el error es el de una muestra simple.\"** Es falso. También importa qué pares pueden salir juntos. El sorteo simple es un diseño entre muchos, y este concepto sirve para todos."]
  - [peso-idea, "El peso es su inverso: si sales 1 de cada 9 veces, representas a 9."]
---
## Notación
Cuatro casas en dos calles: A y B en una, C y D en la otra. Se sortea una casa de cada calle.
:::anota
$$\n{1}{\pi}_{\n{2}{AC}}=\n{3}{\tfrac14}$$
1 arriba | la probabilidad de salir
2 abajo | dos letras abajo: las dos casas juntas
3 arriba | sale una de cada cuatro veces
:::
- $\mathcal U$ | **La población.** | A, B, C, D
- $s$ | **Una muestra posible.** | por ejemplo, A y D
- $p(s)$ | **La probabilidad de que salga esa muestra.** Todas juntas suman 1. | $\tfrac14$ cada una
- $Z_i$ | **Si salió:** 1 si la casa $i$ está en la muestra, 0 si no. | cambia en cada sorteo
- $\pi_i$ | **Probabilidad de inclusión.** Se lee "pi", y no es 3.14. | $\tfrac12$ para todas
- $\pi_{ij}$ | **La de que salgan $i$ y $j$ juntas.** | A y B: $0$. A y C: $\tfrac14$
- $n$ | **Cuántas salen.** | $2$

## Definición y supuestos
Un **diseño** es la lista de muestras que pueden salir, con la probabilidad de cada una. De esa lista se leen
:::anota
$$\n{1}{\pi_i}=\n{2}{\sum_{s\ni i}}p(s),\qquad\n{3}{\pi_{ij}}=\n{4}{\sum_{s\ni i,j}}p(s)$$
1 arriba | la casa $i$
2 abajo | suma las muestras que tienen a $i$
3 arriba | las casas $i$ y $j$ en la misma muestra
4 abajo | suma solo las que tienen a las dos
lee | busca todas las muestras donde aparece la casa y suma sus probabilidades.
:::


El diseño es **probabilístico** si:
1. Conoces $p(s)$, o al menos $\pi_i$, de todas las unidades.
1. Ninguna $\pi_i$ es cero.

No se pide que sean iguales. Tampoco que la muestra sea una copia pequeña de la población.

## Teorema
### a. Media y varianza de una indicadora
:::anota
$$\n{1}{E(Z_i)}=\pi_i,\quad V(Z_i)=\n{2}{\pi_i}\,\n{3}{(1-\pi_i)}$$
1 arriba | qué parte de los sorteos la incluye
2 abajo | parte de veces que sale
3 arriba | parte de veces que se queda fuera
:::
### b. Covarianza de dos indicadoras
:::anota
$$\operatorname{Cov}(Z_i,Z_j)=\n{1}{\pi_{ij}}-\n{2}{\pi_i\pi_j}$$
1 arriba | qué tan seguido salen juntas
2 abajo | qué tan seguido saldrían juntas si fueran independientes
:::
### c. Suma de las probabilidades
:::anota
$$\n{1}{\sum_{i=1}^N\pi_i}=\n{2}{E(\text{tamaño de la muestra})}$$
1 abajo | la probabilidad de cada casa, sumadas todas
2 arriba | cuántas casas salen, en promedio
:::
### d. Diseños con las mismas probabilidades
Dos diseños pueden tener las mismas $\pi_i$ y distintas $\pi_{ij}$. Entonces sus errores pueden ser distintos.

## Demostración
**El plan.** Un diseño puede tener muchísimas muestras posibles. En vez de recorrerlas, se mira una casa con una variable que vale 1 o 0, y su promedio es la probabilidad de salir. Con dos casas se hace lo mismo con el producto. Para (d) basta un ejemplo: dos diseños con las mismas $\pi_i$ y distinto error.

### 1. Variable que vale 0 o 1
$Z_i$ vale 1 en las muestras que contienen a $i$ y 0 en las demás. Su promedio sobre todos los sorteos es la suma de las probabilidades de las primeras:
:::anota
$$E(Z_i)=\n{1}{\sum_{s\ni i}1\cdot p(s)}+\n{2}{\sum_{s\not\ni i}0\cdot p(s)}=\pi_i$$
1 arriba | muestras donde está: cuentan 1
2 abajo | muestras donde no está: cuentan 0 y desaparecen
:::
Como $0^2=0$ y $1^2=1$, $Z_i^2=Z_i$. Entonces
:::anota
$$V(Z_i)=\n{1}{E(Z_i^2)}-\n{2}{E(Z_i)^2}=\pi_i-\pi_i^2=\n{3}{\pi_i(1-\pi_i)}$$
1 arriba | como $Z_i^2=Z_i$, esto es $\pi_i$
2 abajo | esto es $\pi_i$ por $\pi_i$
3 arriba | sacas $\pi_i$ de los dos términos
:::
**Queda probado (a).**
:::usa esperanza b
El promedio de una variable de 0 y 1 es una probabilidad.
:::
:::cuenta En las cuatro casas
A sale en dos de las cuatro muestras: $\pi_A=\tfrac24$. Su varianza es $\tfrac14$.
:::
### 2. Producto de dos indicadoras
$Z_iZ_j$ vale 1 solo cuando salen las dos. Por el mismo argumento, $E(Z_iZ_j)=\pi_{ij}$. Y la covarianza es el promedio del producto menos el producto de los promedios:
:::anota
$$\operatorname{Cov}(Z_i,Z_j)=\n{1}{E(Z_iZ_j)}-\n{2}{E(Z_i)E(Z_j)}=\pi_{ij}-\pi_i\pi_j$$
1 arriba | el producto vale 1 solo si salen las dos
2 abajo | por el paso 1, cada una es su $\pi$
:::
**Queda probado (b).**
:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta En las cuatro casas
A y B: $0-\tfrac14=-\tfrac14$. Si sale una, la otra no. A y C: $\tfrac14-\tfrac14=0$. Son dos sorteos aparte.
:::
### 3. Tamaño como suma de indicadoras
Cada casa que salió aporta un 1, así que contar la muestra es sumar las $Z_i$:
:::anota
$$E\Bigl(\n{1}{\sum_iZ_i}\Bigr)=\sum_i\n{2}{E(Z_i)}=\sum_i\pi_i$$
1 arriba | cuántas casas salieron
2 abajo | ya sabes cuánto vale: $\pi_i$
:::
**Queda probado (c).** Si el tamaño es siempre $n$, las $\pi_i$ suman $n$.
:::cuenta En las cuatro casas
$\tfrac12+\tfrac12+\tfrac12+\tfrac12=2$.
:::
### 4. Ejemplo con dos diseños
Para probar (d) alcanza con mostrar dos diseños. Con cualquier pareja posible, $\pi_i=\tfrac12$ y $\pi_{AB}=\tfrac16$. Con una casa de cada calle, $\pi_i=\tfrac12$ y $\pi_{AB}=0$. **Queda probado (d).**

Si las casas gastan 2, 4, 6 y 8, la varianza del promedio es distinta con cada uno:
:::anota
$$V_{\text{cualquier pareja}}=\n{1}{\tfrac53}\qquad V_{\text{una por calle}}=\n{2}{\tfrac12}$$
1 arriba | puede salir la pareja 2 y 4, o la 6 y 8
2 abajo | esas parejas ya no pueden salir
:::
:::cuenta De dónde salen
Con cualquier pareja, los promedios son 3, 4, 5, 5, 6 y 7: varianza $\tfrac{10}6$. Con una casa por calle son 4, 5, 5 y 6: varianza $\tfrac24$.
:::
:::nota Relación con el error estándar
Al calcular la varianza de una suma aparecen las covarianzas de (b), y en ellas está $\pi_{ij}$. Por eso para estimar bastan las $\pi_i$, y para el error no.
:::

## Un ejemplo resuelto
**Aulas y alumnos.** Sorteas 40 aulas de 200 y, en cada una, 10 alumnos. ¿Qué probabilidad tenía un alumno de un aula de 25?

Primero tiene que salir su aula, y después él dentro de su aula:
:::anota
$$\pi_i=\n{1}{\frac{40}{200}}\cdot\n{2}{\frac{10}{25}}=0.2\cdot0.4=\n{3}{0.08}$$
1 abajo | que salga su aula: 40 de 200
2 arriba | que salga él, si ya salió su aula
3 abajo | 8 de cada 100 sorteos lo incluyen
:::
En un aula de 40 alumnos, $0.2\cdot0.25=0.05$. Aunque los dos pasos fueron sorteos simples, los alumnos no tienen la misma probabilidad.

¿Y dos compañeros de un aula de 25?
:::anota
$$\pi_{ij}=\n{1}{0.2}\cdot\n{2}{\frac{10}{25}}\cdot\n{3}{\frac{9}{24}}=0.03$$
1 arriba | sale su aula, una sola vez para los dos
2 abajo | sale el primero
3 arriba | quedan 9 lugares para 24 compañeros
:::

Si fueran sorteos independientes sería $0.08^2=0.0064$. Los compañeros salen juntos casi cinco veces más seguido.
:::usa condicional a
La probabilidad de las dos etapas es la de la primera por la de la segunda, si ya salió el aula.
:::

## Problemas
### Probabilidades a partir de la lista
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
### Vivienda en dos etapas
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
:::anota
$$\n{1}{\frac{30}{600}}\cdot\n{2}{\frac8{40}}=0.05\cdot0.2=0.01$$
1 arriba | que salga su manzana
2 abajo | que salga ella dentro de su manzana
:::
:::
### Personas sin celular
En una encuesta telefónica se sortean números de celular. ¿Qué pasa con quien no tiene celular?
:::opciones
- Su probabilidad es cero y ningún cálculo posterior lo recupera :: Correcto. Puedes suponer que se parece a los demás, pero eso ya no sale del diseño.
- Tiene la misma probabilidad que los demás, porque el sorteo es al azar :: El azar solo actúa entre los números que están en la lista.
- Se corrige dándole un peso más grande :: No hay a quién darle el peso: no puede aparecer en ninguna muestra.
:::
:::pista
¿En cuántas de las muestras posibles aparece?
:::
:::solución
En ninguna. $\pi_i=0$ y el diseño deja de ser probabilístico para la población completa.
:::
### Probabilidad conjunta en una muestra simple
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
:::anota
$$\n{1}{\frac5{20}}\cdot\n{2}{\frac4{19}}=\frac{20}{380}\approx0.0526$$
1 arriba | la primera: 5 lugares para 20 personas
2 abajo | la segunda: queda un lugar menos y una persona menos
:::
:::
### Muestreo de Bernoulli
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
- **Si no todos responden,** la probabilidad de tener su dato es menor que $\pi_i$, y no la conoces. Se estima: [[no-responde|sesgo por falta de respuesta]].

:::anota
$$P(\text{tener su dato})=\n{1}{\pi_i}\cdot\n{2}{P(\text{responde})}$$
1 arriba | la conoces: sale del diseño
2 abajo | esta no la conoce nadie
:::

## En R
```r
s <- combn(4, 2)                        # las seis parejas
sapply(1:4, function(i) mean(colSums(s == i)))   # 0.5 0.5 0.5 0.5
una <- s[, !(colSums(s <= 2) %in% c(0, 2))]      # una por calle
sapply(1:4, function(i) mean(colSums(una == i))) # 0.5 0.5 0.5 0.5
```

## Para el informe
:::anota
"La probabilidad final de selección de cada alumno es {1:la probabilidad de su aula} por {2:la suya dentro del aula}."
1 arriba | en el ejemplo, 40 de 200
2 abajo | en el ejemplo, 10 de 25: depende del tamaño del aula
:::

## Dónde leerlo
- @lohr(2.2) presenta las muestras probabilísticas con poblaciones muy chicas, como aquí.
- @lohr(6.4) usa las probabilidades conjuntas.

## Explícalo sin mirar
1. Qué es un diseño, sin usar la palabra "azar".
1. Por qué las probabilidades de inclusión suman $n$ y no 1.
1. Dos diseños con las mismas probabilidades y distinto error.
1. Por qué una lista incompleta no se corrige con pesos.
:::modelo Por qué las probabilidades de inclusión suman $n$ y no 1.
Cada probabilidad dice si una casa entra o no, y entran varias a la vez. Al sumarlas se obtiene cuántas casas entran en promedio. Si la muestra siempre tiene $n$ casas, la suma es $n$. Con cuatro casas y dos sorteadas, cada una tiene 1/2, y $4 \times \tfrac{1}{2} = 2$.
- Entran varias casas a la vez.
- La suma de las indicadoras es el tamaño de la muestra.
- La esperanza de cada indicadora es su probabilidad.
falta | Pensar que las casas compiten por un solo lugar. Las probabilidades suman 1 solo cuando sale una.
:::
