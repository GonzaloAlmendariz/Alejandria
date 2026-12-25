---
en: Bland-Altman analysis, limits of agreement
simbolos: ["D", "\\bar d", "s_d"]
alias: [bland altman, bland-altman, límites de acuerdo, concordancia, acuerdo entre dos métodos, comparar dos instrumentos, comparar dos balanzas, limits of agreement]
preguntas: ["¿Puedo reemplazar un método caro por uno barato?", "Dos medidas tienen correlación 0.97. ¿Dan lo mismo?"]
respuesta: "Se resta una medida de la otra en cada caso. El promedio de las restas es el sesgo, y su dispersión dice cuánto pueden diferir en un caso cualquiera."
formula: |
  $$\n{1}{\bar d}\pm1.96\,\n{2}{s_d}$$
  1 arriba | diferencia promedio entre los dos métodos
  2 abajo | cuánto cambia esa diferencia de un caso a otro
  lee | de barra, más o menos uno punto noventa y seis por ese de.
figura: limites-acuerdo
calculadora: limites-acuerdo
apuesta:
  p: "Una balanza marca siempre 5 kilos de más. ¿Qué correlación tiene con la balanza correcta?"
  o: ["1", "0.95", "Depende de las personas"]
  x: "La correlación pregunta si suben juntas, y suben exactamente juntas. No pregunta si dan lo mismo."
confunde:
  - [correlacion, "**\"La correlación es 0.97, así que los dos métodos son intercambiables.\"** Es falso. La correlación no ve un error que se repite siempre."]
  - [kappa, "Kappa es para categorías, como sí o no. Estos límites son para números, como soles o kilos."]
  - [intervalo, "Un intervalo dice dónde puede estar un promedio. Estos límites dicen dónde cae la diferencia de un caso, y no se angostan con más casos."]
---
## Notación
Cuatro casas anotaron su gasto en un diario, el método $A$. Después se les preguntó cuánto gastaron, el método $B$.

| Casa | Diario, $A$ | Pregunta, $B$ | $D=B-A$ |
|--:|--:|--:|--:|
| 1 | 2 | 3 | 1 |
| 2 | 4 | 4 | 0 |
| 3 | 6 | 8 | 2 |
| 4 | 8 | 9 | 1 |

- $A,\;B$ | **Lo que da cada método** en el mismo caso. |
- $D$ | **La diferencia** entre los dos, siempre en el mismo orden. |
- $\bar d$ | **El sesgo:** la diferencia promedio. | $1$
- $s_d$ | **La desviación estándar de las diferencias.** | $0.82$
- $\delta,\;\sigma_d$ | **El sesgo y la desviación reales,** con infinitos casos. |

### Símbolos de fichas anteriores
- $n$ | **Cuántos casos** se midieron con los dos métodos. | $4$
- $\operatorname{Corr}$ | **La correlación.** | $0.96$

## Definición y supuestos
Los **límites de acuerdo** son
:::anota
$$\n{1}{\bar d-1.96\,s_d}\quad\text{y}\quad\n{2}{\bar d+1.96\,s_d}$$
1 abajo | el límite de abajo
2 arriba | el límite de arriba
:::
Entre ellos cae la diferencia en cerca de 95 de cada 100 casos.

Se supone que:
1. Los casos son independientes y cada uno se midió una vez con cada método.
1. **Las diferencias siguen más o menos una curva normal.** Se mira en un histograma.
1. El sesgo y la dispersión son parecidos en los casos chicos y en los grandes. Se mira en el gráfico, con el promedio de los dos métodos en el eje horizontal.

**Cuánta diferencia se acepta se decide antes,** y no sale de la estadística. Depende de para qué se usa la medida.

## Teorema
### a. Qué parte de los casos queda dentro
Si las diferencias son normales, 95 % de ellas cae entre $\delta-1.96\,\sigma_d$ y $\delta+1.96\,\sigma_d$.
### b. Lo que la correlación no ve
Si $B'=B+c$, con cualquier número $c$, la correlación con $A$ no cambia y el sesgo cambia en $c$.
### c. Error de cada límite
:::anota
$$\operatorname{EE}\approx\n{1}{\sigma_d}\sqrt{\frac{1+\n{2}{1.96^2/2}}{n}}=\sigma_d\sqrt{\frac{2.92}{n}}$$
1 arriba | dispersión de las diferencias
2 arriba | el error de estimar esa dispersión
:::

## Demostración
**El plan.** (a) es una propiedad de la curva normal. (b) usa que una suma fija no cambia cómo se mueven dos cosas juntas. En (c) hay dos errores, el del promedio y el de la dispersión, y se suman sus varianzas.

### 1. Una curva normal
$(D-\delta)/\sigma_d$ sigue una normal con promedio 0 y desviación 1. Entre $-1.96$ y $1.96$ cae el 95 %. Se despeja $D$. **Queda probado (a).**
:::usa normal
Una normal, menos su promedio y entre su desviación, es la normal estándar.
:::
:::casas
Las diferencias son 1, 0, 2 y 1. $\bar d=1$ y $s_d=\sqrt{(0+1+1+0)/3}=0.82$. Los límites son $-0.6$ y $2.6$.
:::
### 2. Un número fijo no se nota
$\operatorname{Cov}(A,B+c)=\operatorname{Cov}(A,B)$ y $V(B+c)=V(B)$, porque sumar lo mismo a todos no cambia las distancias al promedio. La correlación se arma solo con esas dos cosas. En cambio, el promedio de $B+c-A$ es el de antes más $c$. **Queda probado (b).**
:::usa covarianza
La covarianza se calcula con distancias al promedio.
:::
:::casas
La correlación entre diario y pregunta es 0.96. Si la pregunta diera 100 soles más en cada casa, seguiría siendo 0.96, y el sesgo sería 101.
:::
### 3. Dos errores que se suman
El límite es $\bar d+1.96\,s_d$. La varianza de $\bar d$ es $\sigma_d^2/n$. Con diferencias normales, la de $s_d$ es cerca de $\sigma_d^2/(2n)$, y las dos son independientes. Entonces
:::anota
$$V\approx\n{1}{\frac{\sigma_d^2}{n}}+1.96^2\cdot\n{2}{\frac{\sigma_d^2}{2n}}=\frac{\sigma_d^2}{n}(1+1.92)$$
1 arriba | por estimar el sesgo
2 arriba | por estimar la dispersión
:::
Se saca la raíz. **Queda probado (c).**
:::usa var-combinacion
La varianza de una suma de independientes es la suma, y un número que multiplica sale al cuadrado.
:::
:::nota Lo que se usa sin demostrar aquí
Que con datos normales el promedio y la dispersión son independientes, y cuánto varía $s_d$. Son resultados conocidos de la curva normal.
:::
:::casas
Con 4 casas, el error de cada límite es $0.82\sqrt{2.92/4}=0.70$. Es casi tan grande como la dispersión: cuatro casos no alcanzan para decidir nada.
:::

## Un ejemplo resuelto
Se quiere reemplazar un diario de gasto de 14 días por una sola pregunta. Los dos métodos se aplicaron a 100 hogares. Son datos inventados.

La correlación es 0.90. La pregunta da en promedio 120 soles menos, y las diferencias tienen desviación estándar de 150.
:::anota
$$\n{1}{-120}\pm1.96\cdot\n{2}{150}=\;-414\;\text{ y }\;174$$
1 arriba | el sesgo: la pregunta se queda corta
2 abajo | cuánto cambia de un hogar a otro
:::

En un hogar cualquiera, la pregunta puede dar 414 soles menos o 174 más que el diario. El error de cada límite es $150\sqrt{2.92/100}=26$ soles.

**¿Sirve?** Depende del uso:
- **Para decidir si un hogar es pobre,** no. Se equivocaría en cientos de soles con cada uno.
- **Para el promedio de una región,** quizá. El sesgo de 120 soles se puede corregir si es parecido en todas partes, y las diferencias de cada hogar se promedian.

## Problemas
### Límite de arriba
En 80 personas, una balanza barata marca en promedio 4 gramos más que la de laboratorio. Las diferencias tienen desviación estándar de 10. ¿Cuál es el límite de acuerdo de arriba, en gramos?
:::respuesta 23.6 0.1
Correcto.
:::
:::si 14
Sumaste una desviación estándar. Entre una y otra cae solo el 68 %.
:::
:::si 19.6
Falta sumar el sesgo, 4.
:::
:::pista
$4+1.96\cdot10$.
:::
:::solución
$4+19.6=23.6$. El de abajo es $4-19.6=-15.6$.
:::
### Casos necesarios
Se quiere que el error estándar de cada límite sea la décima parte de la desviación de las diferencias. ¿Cuántos casos hacen falta?
:::respuesta 292 8
Correcto.
:::
:::si 100
Eso basta para el sesgo. El límite tiene además el error de la dispersión.
:::
:::si 29.2
Falta elevar 0.1 al cuadrado.
:::
:::pista
$\sqrt{2.92/n}=0.1$.
:::
:::solución
$n=2.92/0.01=292$. Con 100 casos, el error sería 0.17 desviaciones.
:::
### Correlación muy alta
Un informe compara dos formas de medir el área de una chacra. La correlación es 0.98 y concluye que "son equivalentes". ¿Qué falta?
:::opciones
- El sesgo y los límites de acuerdo :: Correcto. Con 0.98, una forma podría dar siempre el doble que la otra.
- Una prueba de que 0.98 es distinto de 0 :: Dos formas de medir lo mismo siempre van juntas. Esa prueba no dice nada.
- Nada, 0.98 es casi perfecto :: Es casi perfecto para saber si suben juntas.
:::
:::pista
¿Qué correlación hay entre los metros y los pies?
:::
:::solución
Entre metros y pies la correlación es 1 y los números son muy distintos. Hacen falta las diferencias.
:::
### Mucha variedad de casos
Los mismos dos métodos se prueban en hogares de un solo barrio y la correlación es 0.6. En todo el país da 0.95. ¿En cuál concuerdan mejor?
:::opciones
- No se sabe con las correlaciones :: Correcto. En el país hay hogares muy distintos, y eso sube la correlación aunque los métodos se equivoquen lo mismo.
- En el país :: La correlación sube porque los hogares son más variados, no porque los métodos coincidan más.
- En el barrio, porque los hogares se conocen :: Nada de eso está en los datos.
:::
:::pista
¿Con qué se compara el error en cada lugar?
:::
:::solución
Se comparan los límites de acuerdo, que van en soles y no dependen de cuán distintos sean los hogares entre sí.
:::
### Un método que da el doble
Demuestra que si $B=2A$, la correlación es 1, y calcula el sesgo cuando $A$ vale 2, 4, 6 y 8.
:::pista
$\operatorname{Cov}(A,2A)=2V(A)$.
:::
:::solución
$V(B)=4V(A)$, así que la correlación es $\dfrac{2V(A)}{\sqrt{V(A)\cdot4V(A)}}=1$. Las diferencias son 2, 4, 6 y 8: el sesgo es 5, y crece con el gasto. En ese caso los límites con un número fijo no sirven y se comparan los cocientes.
:::

## Cuándo no vale
- **Si la diferencia crece con el tamaño,** se trabaja con logaritmos y los límites salen como cocientes: "entre 20 % menos y 27 % más".
- **Si ningún método es exacto,** los límites dicen cuánto difieren, no cuál se equivoca.
- **Una prueba $t$ no contesta la pregunta.** Dice si el sesgo es distinto de cero. Un sesgo nulo con enormes diferencias en cada caso pasaría la prueba.
- **Con varias mediciones por persona** la cuenta cambia, porque las diferencias dejan de ser independientes.

## En R
```r
A <- c(2, 4, 6, 8); B <- c(3, 4, 8, 9); d <- B - A
mean(d) + c(-1.96, 0, 1.96) * sd(d)                  # -0.60, 1 y 2.60
c(cor(A, B), cor(A, B + 100))                        # 0.965 las dos
sd(d) * sqrt(2.92 / length(d))                       # 0.70, error de cada límite
plot((A + B) / 2, d); abline(h = mean(d) + c(-1.96, 0, 1.96) * sd(d), lty = c(2, 1, 2))
```

## Para el informe
"En 100 hogares, la pregunta única dio en promedio 120 soles menos que el diario. En un hogar cualquiera la diferencia va de 414 soles menos a 174 más. Sirve para promedios corregidos y no para clasificar hogares."

## Dónde leerlo
El artículo original, de <a href="https://www-users.york.ac.uk/~mb55/msc/clinimet/week3/limagree.htm" target="_blank" rel="noreferrer">Bland y Altman</a>, está abierto en la página de uno de los autores. Es corto, en inglés, y compara dos aparatos para medir la respiración.

## Explícalo sin mirar
1. Qué se resta y qué dice el promedio de esas restas.
1. Por qué una correlación alta no prueba que dos métodos den lo mismo.
1. Qué error tiene cada límite y qué lo reduce.
1. Quién decide si los límites son aceptables.
:::modelo Por qué una correlación alta no prueba que dos métodos den lo mismo.
La correlación dice si las dos medidas suben y bajan juntas. Una que marque siempre 5 de más, o el doble, sube y baja exactamente igual y da números distintos. Además, la correlación sube cuando los casos son muy variados, aunque los métodos fallen lo mismo.
- No ve un error que se repite siempre.
- Crece si los casos son más distintos entre sí.
- Lo que contesta la pregunta son las diferencias.
falta | Decir que una prueba $t$ sin significancia demuestra que concuerdan.
:::
