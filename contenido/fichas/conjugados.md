---
en: conjugate priors, beta-binomial model
simbolos: ["Beta(a, b)"]
alias: [bayes completo, estimación bayesiana, intervalo creíble, intervalo bayesiano, distribución a priori, a priori, previa, posterior, prior, beta binomial, distribución beta, credible interval, conjugadas]
preguntas: ["¿Cómo combino una encuesta anterior con una nueva?", "¿Qué es un intervalo creíble?"]
respuesta: "Lo que creías antes se escribe como si fueran encuestas ya hechas. Se suman a las nuevas, y el resultado es una distribución para el valor real."
formula: '\text{Beta}(a,b)\ \to\ \text{Beta}(a+k,\ b+n-k)'
figura: conjugados
confunde:
  - [intervalo, "Uno de confianza habla de la receta: acierta 95 de cada 100 veces. Uno creíble habla del valor, si aceptas lo que supusiste."]
---
## La idea
El teorema de Bayes, para un valor que puede ser cualquiera entre 0 y 1:
$$\underbrace{f(p\mid\text{datos})}_{\text{después}}\ \propto\ \underbrace{L(p)}_{\text{datos}}\cdot\underbrace{f(p)}_{\text{antes}}$$
$\propto$ quiere decir "proporcional a". La constante se arregla al final, para que el área sea 1.

La **distribución beta** sirve para escribir lo que crees de una proporción:
$$f(p)\propto p^{a-1}(1-p)^{b-1}$$
Su promedio es $\dfrac a{a+b}$. Se lee como si ya hubieras visto $a$ síes y $b$ noes. Beta(1, 1) es plana: no prefiere ningún valor.

Se llama **conjugada** porque antes y después tienen la misma forma. Solo cambian los números.

## Demostración
### Sumar encuestas
Viste $k$ síes de $n$:
$$p^k(1-p)^{n-k}\cdot p^{a-1}(1-p)^{b-1}=p^{a+k-1}(1-p)^{b+n-k-1}$$
Es la forma de una Beta$(a+k,\,b+n-k)$. Dos densidades proporcionales, las dos con área 1, son la misma. **Queda probado.**
:::usa verosimilitud
La verosimilitud de $k$ síes de $n$ es $p^k(1-p)^{n-k}$.
:::
### Queda entre las dos
$$\frac{a+k}{a+b+n}=\frac{a+b}{a+b+n}\cdot\frac a{a+b}+\frac n{a+b+n}\cdot\frac kn$$
El promedio de después es un promedio con pesos entre lo que creías y lo que viste. Cada parte pesa según sus encuestas. **Queda probado.**

## Un ejemplo resuelto
Una encuesta anterior dio 30 %. Como pasó un año, decides que valga por 50 entrevistas: Beta(15, 35). Ahora haces 150 y 60 dicen que sí, 40 %.
1. **Después:** Beta(75, 125).
1. **Promedio:** $75/200=0.375$. Es $\tfrac14\cdot0.30+\tfrac34\cdot0.40$.
1. **Intervalo creíble de 95 %:** de 0.309 a 0.443.
1. **Probabilidad de que sea más de 35 %:** 0.77.

La última frase no se puede decir con un intervalo de confianza. El precio es que depende de esas 50 entrevistas que decidiste.

**Sin preferencias,** con Beta(1, 1): Beta(61, 91), con promedio de 0.401 e intervalo de 0.325 a 0.480. Casi igual que el de confianza, que va de 0.322 a 0.478.

## Problemas
### Actualizar
Empiezas con Beta(4, 6) y ves 12 síes de 20. ¿Cuál es el promedio después?
:::respuesta 0.533
Correcto.
:::
:::si 0.6
Ese es solo el dato nuevo.
:::
:::si 0.5
Promediaste 0.4 y 0.6 por igual. Pesan 10 y 20.
:::
:::pista
Beta(16, 14).
:::
:::solución
$16/30=0.533$.
:::
### Cuánto pesa
Con Beta(10, 10) y 180 encuestas nuevas, ¿qué porcentaje pesa lo que creías antes?
:::respuesta 10
Correcto.
:::
:::si 11.1
Es sobre el total, 200.
:::
:::pista
$20/200$.
:::
:::solución
10 %.
:::
### Nadie dijo que sí
0 de 30 conocen un programa. Empiezas con Beta(1, 1). ¿Qué dice el promedio de después?
:::opciones
- Cerca de 3 % :: Correcto. Es 1/32. No ver ninguno en 30 no prueba que sean cero.
- 0 % :: Eso dice el máximo verosímil.
- 50 % :: Eso creías antes de preguntar.
:::
:::pista
Beta(1, 31).
:::
:::solución
$1/32=3.1\,\%$.
:::

## Cuándo no vale
- **Lo de antes hay que justificarlo** y mostrar qué pasa con otras opciones razonables. Si el resultado cambia mucho, los datos dicen poco.
- **Beta(0, 0) no es "no saber nada".** No es una densidad: su área no es finita.
- **Con conglomerados,** $k$ de $n$ exagera. Una salida es usar el tamaño efectivo.

## En R
```r
a <- 15 + 60; b <- 35 + 90
a / (a + b)                            # 0.375
qbeta(c(0.025, 0.975), a, b)           # 0.309 0.443
pbeta(0.35, a, b, lower.tail = FALSE)  # 0.77
```

## Para el informe
"Se combinó la encuesta con la medición anterior, a la que se le dio un peso de 50 entrevistas. La proporción estimada es de 37.5 % (intervalo creíble de 95 %: 30.9 a 44.3). Sin usar la medición anterior sería de 40.1 %."

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, las clases de Bayes y distribuciones conjugadas.
