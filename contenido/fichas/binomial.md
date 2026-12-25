---
en: binomial distribution
simbolos: ["Bin(n, p)", "C(n, k)"]
alias: [distribución binomial, binomial, ensayos de Bernoulli, Bernoulli, conteo de aciertos, coeficiente binomial]
preguntas: ["¿Qué tan raro es que solo 1 de 10 diga que sí?", "¿Cuál es la probabilidad de encontrar al menos un caso?"]
respuesta: "La binomial dice cuántos casos con sí salen en n intentos, si todos tienen la misma probabilidad y ninguno influye en otro."
formula: |
  $$P(X=k)=\n{1}{\binom nk}\;\n{2}{p^k}\;\n{3}{(1-p)^{n-k}}$$
  1 arriba | en cuántos órdenes pueden salir los $k$ síes
  2 abajo | los que dijeron que sí
  3 arriba | los que dijeron que no
  lee | la probabilidad de $k$ síes es el número de órdenes posibles, por la probabilidad de los síes, por la de los noes.
figura: binomial
calculadora: binomial
apuesta:
  p: "El 30 % de los hogares usa un programa. Visitas 10 al azar. ¿Qué tan probable es encontrar uno solo o ninguno?"
  o: ["Cerca de 15 %", "Cerca de 1 %", "Cerca de 40 %"]
  x: "Sale 0.149. Uno de cada siete equipos encontraría eso, aunque el programa llegue al 30 %."
confunde:
  - [independencia, "**\"Si el 10 % tiene el problema, en 10 visitas encuentro uno.\"** Es falso. Uno es el promedio. En 10 visitas no aparece ninguno el 35 % de las veces."]
  - [error-estandar, "El error estándar de una proporción sale de esta distribución. Aquí se cuentan casos y allá se dividen entre $n$."]
  - [hipergeometrica, "La binomial supone que cada intento empieza de cero. Si se sortea sin reposición de una lista corta, va la hipergeométrica."]
---
## Notación
En las cuatro casas, una no tiene agua. Se sortea una casa tres veces, y puede volver a salir: $n=3$ y $p=0.25$.
- $X$ | **El conteo:** cuántos síes salieron. Cambia de una muestra a otra. | casas sin agua, de 0 a 3
- $k$ | **Un valor posible** del conteo. | 0, 1, 2 o 3
- $p$ | **La probabilidad de sí** en cada intento. | $0.25$
- $\binom nk$ | **El número de órdenes:** de cuántas formas se eligen $k$ lugares entre $n$. | $\binom31=3$
- $I_i$ | **La indicadora** del intento $i$: vale 1 si salió sí y 0 si no. |

### Símbolos de fichas anteriores
- $n$ | **El número de intentos** o de entrevistas. | $3$
- $E(\,\cdot\,),\;V(\,\cdot\,)$ | **El promedio y la varianza** de algo que depende del azar. |
- $\hat p$ | **La proporción de la muestra,** $X/n$. |

## Definición y supuestos
$X$ es binomial, y se escribe $X\sim\text{Bin}(n,p)$, cuando es la suma de $n$ indicadoras:
:::anota
$$X=\n{1}{I_1+I_2+\cdots+I_n}$$
1 abajo | un 1 por cada sí y un 0 por cada no
:::

Se supone que:
1. El número de intentos se fija antes. Entrevistar "hasta encontrar cinco" es otra distribución.
1. Cada intento tiene dos resultados.
1. La probabilidad $p$ es la misma en todos.
1. Son independientes: lo que sale en uno no cambia los otros.

El cuarto es el que más falla en encuestas. Dos personas de la misma vivienda se parecen, y el conteo varía más de lo que dice la fórmula.

## Teorema
### a. Probabilidad de cada conteo
:::anota
$$P(X=k)=\n{1}{\binom nk}\,\n{2}{p^k(1-p)^{n-k}}$$
1 arriba | cuántos órdenes
2 abajo | la probabilidad de cada orden
:::
### b. Media y varianza
:::anota
$$E(X)=\n{1}{np}\qquad V(X)=\n{2}{np(1-p)}$$
1 abajo | los síes esperados
2 abajo | es mayor cuando $p=0.5$
:::
### c. Proporción
:::anota
$$V\!\left(\tfrac Xn\right)=\frac{\n{1}{p(1-p)}}{\n{2}{n}}$$
1 arriba | la varianza de un solo sí o no
2 abajo | con más entrevistas, menos varía
:::

## Demostración
**El plan.** Contar directamente cuántas muestras dan $k$ síes es largo. Se empieza por un solo orden, que por independencia es un producto. Todos los órdenes con $k$ síes valen lo mismo, y basta multiplicar por cuántos son. La media y la varianza salen por otro camino más corto: sumar indicadoras.

### 1. Un orden cualquiera
Toma el orden en que los primeros $k$ intentos dan sí y el resto da no. Como son independientes, se multiplica:
:::anota
$$\n{1}{p\cdots p}\cdot\n{2}{(1-p)\cdots(1-p)}=p^k(1-p)^{n-k}$$
1 abajo | $k$ veces
2 arriba | $n-k$ veces
:::

Otro orden con los mismos síes tiene los mismos factores en otro lugar. El producto no cambia.
:::usa independencia
Si los intentos son independientes, la probabilidad de que pase todo es el producto.
:::
:::casas
Sin agua, con agua, con agua: $0.25\cdot0.75\cdot0.75=0.141$.
:::
### 2. Cuántos órdenes hay
Un orden queda decidido al elegir en qué lugares van los $k$ síes. Hay $\binom nk$ formas de elegirlos. Son casos que no pueden pasar a la vez, así que sus probabilidades se suman:
:::anota
$$P(X=k)=\n{1}{\binom nk}\,p^k(1-p)^{n-k}$$
1 arriba | sumar lo mismo tantas veces
:::

**Queda probado (a).**
:::usa contar-muestras
$\binom nk$ cuenta los grupos de $k$ elegidos entre $n$, sin que importe el orden.
:::
:::casas
Una sola casa sin agua en tres sorteos: $3\cdot0.141=0.42$. Puede ser la del primero, la del segundo o la del tercero.
:::
### 3. Media y varianza
Una indicadora vale 1 con probabilidad $p$. Su media es $p$. Como $1^2=1$ y $0^2=0$, la media de su cuadrado también es $p$:
:::anota
$$V(I_i)=\n{1}{p}-\n{2}{p^2}=p(1-p)$$
1 arriba | la media del cuadrado
2 abajo | el cuadrado de la media
:::

Se suman $n$ indicadoras. La media de una suma es la suma de las medias, y con independencia también se suman las varianzas. **Queda probado (b).**
:::usa independencia
Sin independencia aparecen covarianzas, y la varianza ya no es $np(1-p)$.
:::
:::casas
Se esperan $3\cdot0.25=0.75$ casas sin agua, con varianza $3\cdot0.1875=0.5625$.
:::
### 4. De conteo a proporción
La proporción es el conteo entre $n$. Una constante sale de la varianza al cuadrado:
:::anota
$$V\!\left(\tfrac Xn\right)=\frac{\n{1}{np(1-p)}}{\n{2}{n^2}}=\frac{p(1-p)}n$$
1 arriba | la varianza del conteo
2 abajo | la constante, al cuadrado
:::

**Queda probado (c).**
:::usa varianzas b
Al dividir entre $n$, la varianza se divide entre $n^2$.
:::

## Un ejemplo resuelto
Un informe dice que el 30 % de los hogares usa un programa. Un supervisor visita 10 hogares al azar y encuentra uno solo. ¿Contradice eso al informe?

Si el informe es cierto, encontrar uno o menos tiene esta probabilidad:
:::anota
$$\n{1}{0.7^{10}}+\n{2}{10\cdot0.3\cdot0.7^9}=0.028+0.121=0.149$$
1 abajo | ninguno de los diez
2 arriba | uno: puede ser cualquiera de los diez
:::

Pasa una de cada siete veces. Diez visitas no alcanzan para poner en duda el 30 %.

Con 50 visitas y 5 hogares, el mismo 10 %, la probabilidad baja a 0.0007. El porcentaje observado es igual y la evidencia es otra.

## Problemas
### Dos de cinco
El 20 % de los expedientes tiene un error. Se revisan 5, elegidos al azar entre miles. ¿Cuál es la probabilidad de que justo 2 tengan error?
:::respuesta 0.205
Correcto.
:::
:::si 0.02
Esa es la probabilidad de un solo orden. Hay 10 formas de ubicar los dos errores.
:::
:::si 0.4
Eso es dos quintos, la proporción que pregunta el problema, no su probabilidad.
:::
:::pista
$\binom52=10$.
:::
:::solución
$10\cdot0.2^2\cdot0.8^3=10\cdot0.02048=0.205$.
:::
### Al menos un caso
El 10 % de los niños de una zona tiene anemia severa. Se examina a 20 al azar. ¿Cuál es la probabilidad de encontrar al menos uno?
:::respuesta 0.878
Correcto.
:::
:::si 0.122
Esa es la probabilidad de no encontrar ninguno.
:::
:::si 2
Ese es el número esperado de casos.
:::
:::pista
Es más corto calcular la probabilidad de cero.
:::
:::solución
Ninguno: $0.9^{20}=0.122$. Al menos uno: $1-0.122=0.878$. Aun con 20 niños, una de cada ocho veces no aparece ningún caso.
:::
### Desviación del conteo
Se hacen 100 llamadas y cada una se contesta con probabilidad 0.5. ¿Cuál es la desviación estándar del número de llamadas contestadas?
:::respuesta 5
Correcto.
:::
:::si 25
Esa es la varianza. Falta la raíz.
:::
:::si 0.05
Esa es la desviación de la proporción. Se pide la del conteo.
:::
:::pista
$np(1-p)$ y después la raíz.
:::
:::solución
$\sqrt{100\cdot0.5\cdot0.5}=5$ llamadas. Lo habitual es que contesten entre 40 y 60.
:::
### Personas de una misma vivienda
Se visitan 50 viviendas y se entrevista a 4 personas en cada una. Se cuenta cuántas de las 200 votarían por un candidato. ¿Se puede usar la binomial con $n=200$?
:::opciones
- No: en una vivienda se opina parecido, y el conteo varía más :: Correcto. Falla la independencia. El efecto de diseño dice cuánto más varía.
- Sí, porque son 200 respuestas de sí o no :: Tener dos resultados no basta. También hace falta que una respuesta no diga nada de la otra.
- No, porque 200 es una muestra muy grande :: La binomial vale con cualquier tamaño.
:::
:::pista
¿Saber qué dijo una persona ayuda a adivinar qué dirá quien vive con ella?
:::
:::solución
Las personas de una vivienda se parecen. Las 200 respuestas informan menos que 200 respuestas independientes. Con la binomial, el margen saldría demasiado angosto. Se corrige con el [[deff|efecto de diseño]].
:::
### Conteo más probable
Demuestra que $P(X=k+1)$ es mayor que $P(X=k)$ solo mientras $k+1<(n+1)p$.
:::pista
Divide una probabilidad entre la otra. Los factoriales se cancelan casi todos.
:::
:::solución
$$\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac p{1-p}$$
Es mayor que 1 cuando $(n-k)p>(k+1)(1-p)$. Al ordenar queda $k+1<(n+1)p$. Las barras suben hasta cerca de $np$ y después bajan: el conteo más probable está junto al promedio.
:::

## Cuándo no vale
- **Si se sortea sin reposición de una lista corta,** el conteo varía menos: [[hipergeometrica|hipergeométrica]]. Con una muestra menor que el 5 % de la población, la diferencia no se nota.
- **Si la probabilidad cambia de una persona a otra** y no se sabe cómo, o si hay grupos parecidos, el conteo varía más.
- **Con preguntas que se dejan de hacer** al llegar a cierto número de casos, el total de intentos ya no está fijo.

## En R
```r
dbinom(2, 5, 0.2)            # 0.2048
pbinom(1, 10, 0.3)           # 0.1493
pbinom(5, 50, 0.3)           # 0.00072
1 - dbinom(0, 20, 0.1)       # 0.878
binom.test(1, 10)$conf.int   # 0.0025 0.445
```

## Para el informe
"Se visitaron 10 hogares y uno usaba el programa. Si la cobertura fuera de 30 %, un resultado así o menor aparecería en el 15 % de las muestras de ese tamaño, de modo que la verificación no contradice la cifra."

## Dónde leerlo
<a href="https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/05%3A_Distributions_and_Densities/5.01%3A_Important_Distributions" target="_blank" rel="noreferrer">Introduction to Probability</a>, de Grinstead y Snell, sección 5.1, en inglés: las distribuciones de conteos, con sus simulaciones.

## Explícalo sin mirar
1. De dónde sale cada parte de la fórmula.
1. Qué cuatro condiciones hacen falta.
1. Por qué 1 de 10 y 5 de 50 no dicen lo mismo.
1. Qué cambia si se entrevista a varias personas de la misma vivienda.
:::modelo Por qué 1 de 10 y 5 de 50 no dicen lo mismo.
Las dos muestras tienen 10 % de síes. Con 10 visitas, el conteo cambia mucho por azar, y encontrar uno solo pasa a menudo aunque la proporción real sea 30 %. Con 50 visitas se esperan 15 y el azar mueve el conteo unos tres hacia cada lado. Encontrar 5 queda muy lejos.
- Las dos proporciones observadas son iguales.
- Con más intentos, la proporción varía menos.
- La distancia se mide contra lo que mueve el azar.
falta | Decir solo que 50 es más que 10, sin decir qué cambia en el azar.
:::
