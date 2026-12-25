---
en: conjugate priors, beta-binomial model
simbolos: ["Beta(a, b)"]
alias: [bayes completo, estimación bayesiana, intervalo creíble, intervalo bayesiano, distribución a priori, a priori, previa, posterior, distribución beta, prior, credible interval, conjugadas]
preguntas: ["¿Cómo combino una encuesta anterior con una nueva?", "¿Qué es un intervalo creíble?"]
respuesta: "Lo que creías antes se escribe como si fueran entrevistas ya hechas. Se suman a las nuevas, y el resultado es una distribución para el valor real."
formula: |
  $$\begin{aligned}&\text{Beta}(\n{1}{a},\n{2}{b})\ \to\\[6pt]&\quad\text{Beta}(a+\n{3}{k},\ b+\n{4}{n-k})\end{aligned}$$
  1 arriba | síes que ya contabas
  2 arriba | noes que ya contabas
  3 abajo | síes nuevos
  4 abajo | noes nuevos
  lee | a los síes y noes que ya contabas les sumas los nuevos.
figura: conjugados
confunde:
  - [intervalo, "**\"Un intervalo de confianza de 95 % contiene el valor real con probabilidad de 95 %.\"** Es falso una vez calculado: acertó o no acertó. El 95 % describe el método, que acierta 95 de cada 100 veces. Uno creíble sí describe el valor, si aceptas lo que supusiste."]
---
## La idea
El teorema de Bayes, para un valor que puede ser cualquiera entre 0 y 1:
:::anota
$$\n{1}{f(p\mid\text{datos})}\ \n{2}{\propto}\ \n{3}{L(p)}\cdot\n{4}{f(p)}$$
1 arriba | lo que crees después de la encuesta
2 abajo | "en proporción a": al final se ajusta el área a 1
3 arriba | lo que dice la encuesta
4 abajo | lo que creías antes
lee | lo que crees después sale de multiplicar lo que creías por lo que viste.
:::

La **distribución beta** sirve para escribir lo que crees de una proporción:
:::anota
$$f(p)\propto\n{1}{p^{a-1}}\n{2}{(1-p)^{b-1}}$$
1 arriba | más síes la llevan a la derecha
2 abajo | más noes, a la izquierda
:::
Su promedio es $\dfrac a{a+b}$, como si ya hubieras visto $a$ síes y $b$ noes. Beta(1, 1) es plana: no prefiere ningún valor.

Se llama **conjugada** porque antes y después tienen la misma forma. Solo cambian los números.

## Demostración
**El plan.** El producto de dos funciones puede no tener una forma conocida. Aquí las dos son potencias de $p$ y de $1-p$, así que los exponentes se suman y queda otra beta. La segunda parte reescribe su promedio para ver cuánto pesa cada fuente.

### Suma de entrevistas
Viste $k$ síes de $n$:
:::anota
$$\n{1}{p^k(1-p)^{n-k}}\cdot\n{2}{p^{a-1}(1-p)^{b-1}}=p^{\n{3}{a+k-1}}(1-p)^{b+n-k-1}$$
1 arriba | los datos
2 abajo | lo que creías
3 arriba | misma base: los exponentes se suman
:::
Es la forma de una Beta$(a+k,\,b+n-k)$. Dos densidades proporcionales, las dos con área 1, son la misma. **Queda probado.**
:::usa verosimilitud a
La verosimilitud de $k$ síes de $n$ es $p^k(1-p)^{n-k}$.
:::
### Promedio de las dos fuentes
:::anota
$$\frac{a+k}{a+b+n}=\n{1}{\frac{a+b}{a+b+n}}\cdot\n{2}{\frac a{a+b}}+\n{3}{\frac n{a+b+n}}\cdot\n{4}{\frac kn}$$
1 arriba | qué parte de las entrevistas es vieja
2 abajo | lo que creías
3 arriba | qué parte es nueva
4 abajo | lo que viste
:::
Es un promedio, y cada parte pesa según sus entrevistas. **Queda probado.**

## Un ejemplo resuelto
Una encuesta anterior dio 30 %. Como pasó un año, decides que valga por 50 entrevistas: Beta(15, 35). Ahora haces 150 y 60 dicen que sí, 40 %.
1. **Después:** Beta(75, 125).
1. **Promedio:** $75/200=0.375$.
1. **Intervalo creíble de 95 %:** de 0.309 a 0.443.
1. **Probabilidad de que sea más de 35 %:** 0.77.

:::anota
$$0.375=\n{1}{\tfrac14}\cdot0.30+\n{2}{\tfrac34}\cdot0.40$$
1 arriba | 50 de las 200 entrevistas son viejas
2 abajo | 150 son nuevas, y pesan más
:::

La probabilidad de pasar de 35 % no se puede obtener de un intervalo de confianza. A cambio, depende de esas 50 entrevistas que decidiste.

**Sin preferencias,** con Beta(1, 1): Beta(61, 91), con promedio de 0.401 e intervalo de 0.325 a 0.480. Casi igual que el de confianza, que va de 0.322 a 0.478.

## Problemas
### Actualización de una beta
Empiezas con Beta(4, 6) y ves 12 síes de 20. ¿Cuál es el promedio después?
:::respuesta 0.533
Correcto.
:::
:::si 0.6
Ese es solo el dato nuevo.
:::
:::si 0.5 sin-pesos
Promediaste 0.4 y 0.6 por igual. Pesan 10 y 20.
:::
:::pista
Beta(16, 14).
:::
:::solución
:::anota
$$\frac{\n{1}{4+12}}{\n{2}{10+20}}=\frac{16}{30}=0.533$$
1 arriba | síes de antes y de ahora
2 abajo | todas las entrevistas, de antes y de ahora
:::
:::
### Peso de la información previa
Con Beta(10, 10) y 180 entrevistas nuevas, ¿qué porcentaje pesa lo que creías antes?
:::respuesta 10 %
Correcto.
:::
:::si 11.1
Es sobre el total, 200.
:::
:::pista
Una Beta(a, b) equivale a entrevistar a a + b personas. ¿Cuántas hay en total?
:::
:::pista
$20/200$.
:::
:::solución
Beta(10, 10) equivale a 20 entrevistas. Con las 180 nuevas son 200, y $20/200=0.10$, el 10 %.
:::
### Ningún sí entre 30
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
- **La información previa se justifica,** y conviene mostrar qué pasa con otras opciones razonables. Si el resultado cambia mucho, los datos aportan poco.
- **Beta(0, 0) no es "no saber nada".** No es una densidad: su área no es finita.
- **Con conglomerados,** $k$ de $n$ exagera la precisión. Una salida es usar el tamaño efectivo.
- **La previa es una decisión y se defiende.** Cómo se elige está en [[elegir-previa]], y qué se escribe, en [[informe-bayes]].
- **Para describir porcentajes que cambian de un lugar a otro** se usa la misma curva: [[beta-porcentajes]].

## En R
```r
a <- 15 + 60; b <- 35 + 90
a / (a + b)                            # 0.375
qbeta(c(0.025, 0.975), a, b)           # 0.309 0.443
pbeta(0.35, a, b, lower.tail = FALSE)  # 0.77
```

## Para el informe
:::anota
"Con {1:un peso de 50 entrevistas} para la medición anterior, la proporción estimada es de 37.5 % (intervalo creíble de 95 %: 30.9 a 44.3). {2:Sin usarla sería de 40.1 %.}"
1 arriba | es una decisión del análisis, y se declara
2 abajo | así se ve cuánto pesó esa decisión
:::

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, las clases de Bayes y distribuciones conjugadas.
