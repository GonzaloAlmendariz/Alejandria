---
en: summary index of outcomes
simbolos: ["z_j", "k", "r", "Z"]
alias: [índice de resultados, índice sumario, resultado compuesto, promedio de resultados estandarizados, índice de Anderson, índice de Kling, summary index, composite outcome, inverse covariance weighting]
preguntas: ["Medí cinco cosas parecidas, ¿las junto en una?", "¿Cómo evito hacer una prueba por cada resultado?"]
respuesta: "Es el promedio de varios resultados del mismo tema, puestos antes en la misma escala. Responde con una sola prueba y suele tener menos error que cada uno."
formula: |
  $$V(\n{1}{Z})=\frac{1+(\n{2}{k}-1)\,\n{3}{r}}{k}$$
  1 arriba | el promedio de los resultados
  2 arriba | cuántos resultados se juntan
  3 abajo | cuánto se parecen entre sí
  lee | la varianza del índice es uno más la cantidad de resultados menos uno por su correlación, todo dividido entre la cantidad de resultados.
figura: indice-resultados
apuesta:
  p: "Juntas cinco preguntas sobre bienestar en un promedio. ¿Cuándo baja más el error?"
  o: [Cuando las preguntas se parecen poco entre sí, Cuando se parecen mucho, Baja lo mismo siempre]
  x: "Si dos preguntas dicen casi lo mismo, la segunda agrega poca información. Ninguna le corrige el error a la otra."
confunde:
  - [muchas, "**\"Si pruebo cinco resultados, corregir el valor p es la única salida.\"** Es falso. También se puede hacer una sola prueba sobre su promedio. Cambia la pregunta: si el tema mejoró en conjunto, no cuál de los cinco."]
  - [sintetico, "El control sintético promedia lugares para armar una comparación. Aquí se promedian resultados de la misma persona."]
---
## Notación
Un programa de crianza mide tres cosas en cada familia: lectura con los hijos, juego y conversación. Cada una tiene su escala.
:::anota
$$z_{\n{1}{j}}=\frac{\n{2}{y_j}-\n{3}{\bar y_{0j}}}{\n{4}{s_{0j}}}$$
1 abajo | el resultado: lectura, juego o conversación
2 arriba | lo que se midió en la familia
3 arriba | promedio de las familias sin programa
4 abajo | desviación estándar de esas familias
:::

- $z_j$ | **El resultado j en la escala común.** Un 0 es el promedio del grupo sin programa. Un 1, una desviación estándar más. |
- $k$ | **Cuántos resultados se juntan.** |
- $Z$ | **El índice:** el promedio de los $k$ valores $z_j$ de una familia. |
- $r$ | **La correlación entre dos resultados cualesquiera.** Se supone la misma para todos los pares. |
- $\tau_j$ | **El efecto en el resultado j,** en desviaciones estándar. |
- $n$ | **Cuántas familias hay en cada grupo.** |

## Definición y supuestos
El índice de una familia es
:::anota
$$Z=\frac{\n{1}{z_1+z_2+\dots+z_k}}{\n{2}{k}}$$
1 arriba | los resultados, ya en la misma escala
2 abajo | todos pesan igual
:::

1. Todos los resultados están **orientados igual**: más es mejor. Si uno mide faltas o síntomas, se le cambia el signo.
1. Cada $z_j$ tiene varianza 1 dentro de cada grupo.
1. La correlación entre dos resultados cualesquiera es $r$.
1. El programa se sorteó, con $n$ familias por grupo.
1. La lista de resultados se decidió antes de ver los datos.

## Teorema
### a. Efecto en el índice
:::anota
$$\tau_Z=\frac{\n{1}{\tau_1+\dots+\tau_k}}{k}$$
1 arriba | el promedio de los efectos, estén o no relacionados
:::
### b. Varianza del índice
:::anota
$$V(Z)=\frac{\n{1}{1}+\n{2}{(k-1)\,r}}{k}$$
1 arriba | cada resultado por su cuenta
2 abajo | lo que comparten
:::
### c. Error estándar del efecto
:::anota
$$EE(\hat\tau_Z)=\n{1}{\sqrt{\frac2n}}\cdot\n{2}{\sqrt{\frac{1+(k-1)r}{k}}}$$
1 abajo | el error de un solo resultado
2 abajo | nunca pasa de 1
:::
### d. El límite
Al agregar cada vez más resultados, la varianza del índice no baja de $r$.

## Demostración
**El plan.** El índice es una suma dividida entre $k$. El promedio de una suma es la suma de promedios, y de ahí sale el efecto. La varianza de una suma junta las varianzas y las covarianzas, y solo hay que contar cuántas hay de cada una.

### 1. Efecto en el índice
El efecto es una diferencia de promedios. El promedio de $Z$ en cada grupo es el promedio de los promedios de cada $z_j$. Al restar:
:::anota
$$\bar Z_1-\bar Z_0=\frac1k\sum_j\n{1}{(\bar z_{1j}-\bar z_{0j})}$$
1 arriba | la diferencia en el resultado j, que en promedio es $\tau_j$
:::
**Queda probado (a).** No se usó la correlación.
:::cuenta Con tres resultados
Con efectos de $0.12$, $0.21$ y $0.15$, el del índice es $0.48/3=0.16$.
:::
### 2. Varianza de la suma
La varianza de $z_1+\dots+z_k$ tiene una varianza por resultado y una covarianza por cada par ordenado:
:::anota
$$V\Bigl(\sum_j z_j\Bigr)=\n{1}{k\cdot1}+\n{2}{k(k-1)\cdot r}$$
1 arriba | $k$ varianzas de 1
2 abajo | pares ordenados, cada uno con covarianza $r$
:::
:::usa covarianza b
Con varianza 1, la covarianza de dos resultados es igual a su correlación.
:::
:::cuenta Con tres resultados y correlación de 0.4
$3+3\cdot2\cdot0.4=5.4$. Son seis pares ordenados: lectura con juego y juego con lectura cuentan por separado.
:::
### 3. Del total al promedio
Dividir entre $k$ divide la varianza entre $k^2$. Se cancela una $k$:
:::anota
$$V(Z)=\frac{k+k(k-1)r}{\n{1}{k^2}}=\frac{1+(k-1)r}{\n{2}{k}}$$
1 abajo | el cuadrado del divisor
2 abajo | queda una sola
:::
**Queda probado (b).** Como $r$ no pasa de 1, la fracción tampoco pasa de $k/k=1$.
:::cuenta Con tres resultados y correlación de 0.4
$5.4/9=0.6$. La misma cuenta por la fórmula: $(1+2\cdot0.4)/3=1.8/3=0.6$.
:::
### 4. Error estándar
El efecto compara dos promedios de $n$ familias. Su varianza es la de una familia por $2/n$:
:::anota
$$V(\hat\tau_Z)=\n{1}{\frac2n}\cdot\n{2}{V(Z)}$$
1 arriba | dos grupos de $n$
2 abajo | lo del paso 3
:::
Se saca la raíz. **Queda probado (c).**
:::cuenta Con 200 familias por grupo
Un solo resultado tiene $\sqrt{2/200}=0.1$. El índice, $0.1\cdot\sqrt{0.6}=0.077$.
:::
### 5. El límite
Separa la fracción de (b) en dos partes:
:::anota
$$\frac{1+(k-1)r}{k}=\n{1}{r}+\n{2}{\frac{1-r}{k}}$$
1 arriba | no depende de cuántos se junten
2 abajo | se achica al agregar resultados
:::
**Queda probado (d).**
:::cuenta Con correlación de 0.4
Con 3 resultados, $0.4+0.6/3=0.6$. Con 10, $0.4+0.6/10=0.46$. Con 100, $0.406$.
:::

## Un ejemplo resuelto
Con 200 familias por grupo, los efectos son $0.12$, $0.21$ y $0.15$ desviaciones estándar, cada uno con error de $0.1$. La correlación entre resultados es $0.4$.

- **Uno por uno:** los cocientes entre efecto y error son 1.2, 2.1 y 1.5. Solo el segundo pasa de 1.96, y con tres pruebas ese límite ya no vale: ve [[muchas|muchas pruebas]].
- **El índice:** el efecto es $0.16$ y el error $0.077$. El cociente es 2.07.

:::anota
$$\n{1}{0.16}\pm1.96\cdot\n{2}{0.077}\;\to\;\n{3}{0.01\text{ a }0.31}$$
1 arriba | el efecto promedio
2 abajo | con menos error que cada uno
3 arriba | no incluye el cero
:::
Hay indicios de que la crianza mejoró en conjunto. No se puede asegurar cuál de las tres cosas cambió.

## Problemas
### Resultados con el signo al revés
En desviaciones estándar, el programa subió la asistencia en 0.3, bajó las peleas en 0.1 y subió las notas en 0.2. ¿Cuál es el efecto en un índice donde más es mejor?
:::respuesta 0.2
Correcto.
:::
:::si 0.13
Bajar las peleas es una mejora. Antes de promediar se le cambia el signo.
:::
:::si 0.6
Falta dividir entre los tres resultados.
:::
:::pista
Las peleas entran como $+0.1$.
:::
:::solución
$(0.3+0.1+0.2)/3=0.2$.
:::
### Varianza con cuatro resultados
Cuatro resultados tienen correlación de 0.2 entre sí. ¿Cuál es la varianza del índice?
:::respuesta 0.4
Correcto.
:::
:::si 0.25
Eso ocurre si no tienen ninguna relación entre sí.
:::
:::si 0.45
Son tres los otros resultados de cada uno, no cuatro.
:::
:::pista
$(1+3\cdot0.2)/4$.
:::
:::solución
$(1+0.6)/4=0.4$.
:::
### Error estándar del índice
Hay 200 personas por grupo y 5 resultados con correlación de 0.55. ¿Cuál es el error estándar del efecto en el índice?
:::respuesta 0.08
Correcto. Baja de 0.1 a 0.08.
:::
:::si 0.064
Esa cuenta usa la varianza. Falta la raíz del factor.
:::
:::si 0.045
Dividiste entre la raíz de 5, como si los resultados no se parecieran en nada.
:::
:::si 0.1
Ese es el error de un solo resultado.
:::
:::pista
$\sqrt{2/200}\cdot\sqrt{(1+4\cdot0.55)/5}$.
:::
:::solución
$(1+2.2)/5=0.64$ y su raíz es $0.8$. Entonces $0.1\cdot0.8=0.08$.
:::
### Un solo resultado que cambia
Un programa sube mucho el ahorro y no cambia otros cuatro resultados del índice de bienestar económico. ¿Qué muestra el índice?
:::opciones
- Un efecto chico, la quinta parte del que hubo en el ahorro :: Correcto. Por eso junto al índice se publica cada componente.
- El mismo efecto que en el ahorro :: El índice promedia los cinco, y cuatro son cero.
- Ningún efecto :: Uno de los cinco sí cambió, y entra en el promedio.
:::
:::pista
Promedia un efecto y cuatro ceros.
:::
:::solución
La primera. $(\tau+0+0+0+0)/5=\tau/5$. Un índice sirve cuando se espera que todos sus componentes se muevan en la misma dirección.
:::
### Preguntas repetidas
Explica qué le pasa al índice si de seis resultados, cinco son preguntas casi iguales sobre lectura y una es sobre juego.
:::pista
¿Cuánto pesa cada tema?
:::
:::solución
La lectura pesa cinco sextos y el juego uno, aunque nadie lo haya decidido. Hay dos salidas: promediar primero las cinco de lectura y después juntar los dos temas, o usar pesos que dan menos importancia a lo repetido, como el índice de Anderson.
:::

## Cuándo no vale
- **Si los componentes no se mueven juntos.** El promedio de un efecto bueno y uno malo parece un efecto nulo.
- **Una desviación de un componente no es una del índice.** El índice varía menos: su propia desviación es la raíz de $V(Z)$. Hay que decir en cuál de las dos se informa.
- **Si se eligen los componentes después de ver los datos,** el índice repite el problema que quería evitar. Se fijan en el [[plan-analisis|plan de análisis previo]].
- **Si la meta es medir algo que no se ve,** como la autoestima, conviene un método que mida qué comparten las preguntas, como el análisis factorial.

## En R
```r
set.seed(3)
n <- 200; con <- rep(0:1, each = n); comun <- rnorm(2 * n)
y <- sapply(c(0.12, 0.21, 0.15), \(t) t * con + sqrt(0.4) * comun + sqrt(0.6) * rnorm(2 * n))
z <- apply(y, 2, \(v) (v - mean(v[con == 0])) / sd(v[con == 0]))
summary(lm(rowMeans(z) ~ con))$coefficients["con", 1:2]     # efecto y error estándar
```

## Para el informe
:::anota
"Los tres resultados {1:se juntaron en un índice definido antes del análisis}. El programa lo subió en {2:0.16 desviaciones estándar de sus componentes} (intervalo de 95 %: de 0.01 a 0.31). La tabla 5 muestra cada uno."
1 arriba | no se eligió por el resultado
2 abajo | la unidad se dice
:::

## Dónde leerlo
- <a href="https://blogs.worldbank.org/en/impactevaluations/measuring-what-matters--some-guidelines-for-index-creation----gu" target="_blank" rel="noreferrer">Guía para construir índices</a>, blog del Banco Mundial, en inglés. Compara promediar por igual, el índice de Anderson y el análisis factorial, y dice cuándo usar cada uno.
- Vignesh Somjit, <a href="https://vigneshsomjit.github.io/blog/summary-index.html" target="_blank" rel="noreferrer">Summary index</a>, en inglés. Explica paso a paso los pesos del índice de Anderson.

## Explícalo sin mirar
1. Por qué hay que orientar y estandarizar antes de promediar.
1. Por qué el error baja menos si los resultados se parecen.
1. Qué pregunta responde el índice y cuál deja sin responder.
1. Qué esconde un índice con un solo componente que cambió.
