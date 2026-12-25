---
en: margin of error for a lead, difference of proportions in one sample
simbolos: [p_1, p_2, M, M_d]
alias: [margen de la diferencia, ventaja, empate técnico, diferencia entre candidatos, brecha, lead, diferencia de proporciones en una muestra]
preguntas: ["¿Quién va primero de verdad?", "¿Qué es un empate técnico?", "¿La ventaja es mayor que el margen?"]
respuesta: "Es la resta de dos porcentajes de la misma pregunta. Su margen es mayor que el publicado, porque lo que gana una opción suele perderlo la otra."
formula: |
  $$M_d=2\n{1}{M}\sqrt{\n{2}{p_1+p_2}-\n{3}{(p_1-p_2)^2}}$$
  1 arriba | el margen publicado, para un porcentaje de 50
  2 abajo | la gente que eligió una de las dos
  3 arriba | la ventaja al cuadrado: casi siempre poquísimo
  lee | el doble del margen publicado, por la raíz de lo que juntan las dos opciones menos su diferencia al cuadrado.
figura: diferencia-opciones
apuesta:
  p: "Una encuesta tiene un margen de ±3 puntos. Con solo dos opciones salen 52 y 48. ¿Cuál es el margen de la ventaja?"
  o: ["±6 puntos", "±3 puntos", "±1.5 puntos"]
  x: "Si una opción sube 3, la otra baja 3. La ventaja se mueve 6."
confunde:
  - [rondas, "**\"La ventaja es de 5 puntos y el margen es de 3, así que va primero.\"** Es falso que baste con eso. Ese 3 es el margen de cada porcentaje. El de la ventaja puede llegar al doble. Para comparar dos encuestas distintas, en cambio, el margen se multiplica por 1.4."]
---
## Notación
Son cuatro casas: dos prefieren la opción A, una la B y una ninguna.

- $p_1,\ p_2$ | **La parte de la población** que prefiere cada opción. | $\tfrac12$ y $\tfrac14$
- $\hat p_1,\ \hat p_2$ | **Lo mismo en tu muestra.** |
- $D_i$ | **La respuesta de la persona $i$ en puntos:** 1 si prefiere A, $-1$ si prefiere B y 0 si ninguna. | $1,\ 1,\ -1,\ 0$
- $d$ | **La ventaja real,** $p_1-p_2$. | $\tfrac14$
- $M$ | **El margen que se publica:** el de un porcentaje de 50. |
- $M_d$ | **El margen de la ventaja.** |

### Símbolos de fichas anteriores
- $n$ | **Cuántas entrevistas** hiciste. | 2
- $V,\ \operatorname{Cov}$ | **Varianza y covarianza** sobre todas las muestras posibles. |

:::anota
$$\frac{\n{1}{1+1}\n{2}{-1}+0}4=\n{3}{\tfrac14}$$
1 abajo | dos casas con A
2 arriba | una con B: resta
3 abajo | la ventaja es el promedio de estos puntos
:::

## Definición y supuestos
La **ventaja** es $\hat p_1-\hat p_2$: dos porcentajes de la **misma pregunta** en la **misma muestra**. Cada persona elige una sola opción.

Se supone que:

1. La muestra es aleatoria simple. Si no lo es, se multiplica al final por la raíz del [[deff|efecto de diseño]].
2. La población es mucho más grande que la muestra.

## Teorema
### a. Las dos partes se mueven al revés
:::anota
$$\operatorname{Cov}(\hat p_1,\hat p_2)=\n{1}{-\frac{p_1p_2}n}$$
1 abajo | negativa: quien elige A no elige B
:::
### b. Varianza de la ventaja
:::anota
$$V(\hat p_1-\hat p_2)=\frac{\n{1}{p_1+p_2}-\n{2}{(p_1-p_2)^2}}n$$
1 arriba | más votos entre las dos, más varianza
2 abajo | casi siempre muy chico
:::
### c. Del margen publicado al de la ventaja
:::anota
$$M_d=2M\sqrt{p_1+p_2-d^2}\ \n{1}{\le 2M}$$
1 abajo | llega al doble si solo hay dos opciones empatadas
:::

## Demostración
**El plan.** Dos porcentajes que dependen uno del otro parecen difíciles de restar. El truco es dar a cada persona un número, 1, $-1$ o 0. La ventaja es el promedio de esos números, y ya se conoce la varianza de un promedio.

### 1. La ventaja es un promedio
Los que prefieren A suman 1 y los que prefieren B restan 1. Al dividir entre $n$ queda $\hat p_1-\hat p_2$. Así que la ventaja es el promedio de los $D_i$.
:::cuenta En las cuatro casas
$(1+1-1+0)/4=0.25$, igual que $0.50-0.25$.
:::
### 2. La varianza de una respuesta
$D_i^2$ vale 1 para quien eligió A o B y 0 para los demás, así que su promedio es $p_1+p_2$. El promedio de $D_i$ es $d$. La varianza es el promedio de los cuadrados menos el cuadrado del promedio:
:::anota
$$\n{1}{p_1+p_2}-\n{2}{(p_1-p_2)^2}$$
1 abajo | el promedio de los cuadrados
2 arriba | el cuadrado del promedio
:::
:::usa varianzas ficha
La varianza es el promedio de los cuadrados menos el cuadrado del promedio.
:::
:::cuenta En las cuatro casas
$0.75-0.0625=0.6875$.
:::
### 3. La varianza del promedio
Con $n$ personas independientes, la varianza del promedio es la de una, dividida entre $n$. **Queda probado (b).**
:::usa var-combinacion
La varianza de un promedio de $n$ datos independientes es la de uno entre $n$.
:::
:::cuenta Con dos entrevistas
$0.6875/2=0.34375$.
:::
### 4. La covarianza
La varianza de una resta es $V(\hat p_1)+V(\hat p_2)-2\operatorname{Cov}$. Las dos primeras son $p_1(1-p_1)/n$ y $p_2(1-p_2)/n$. Al igualar con el paso 3 y despejar:
$$2\operatorname{Cov}=\frac{p_1-p_1^2+p_2-p_2^2-(p_1+p_2)+(p_1-p_2)^2}n=-\frac{2p_1p_2}n$$
**Queda probado (a).**
:::cuenta En las cuatro casas
$-0.5\cdot0.25/2=-0.0625$.
:::
### 5. El margen publicado
El margen de un porcentaje de 50 es $M=1.96\sqrt{0.25/n}$, así que $1.96/\sqrt n=2M$. El de la ventaja es $1.96\sqrt{(p_1+p_2-d^2)/n}$. Se reemplaza y sale la fórmula. Como $p_1+p_2$ no pasa de 1, la raíz tampoco. **Queda probado (c).**
:::cuenta Dos opciones empatadas
$p_1+p_2=1$ y $d=0$. La raíz vale 1 y el margen es el doble.
:::

## Un ejemplo resuelto
Una encuesta de 1200 personas publica ±2.8 puntos. La primera opción tiene 34 % y la segunda, 29 %. Son datos inventados.
:::anota
$$M_d=2\cdot\n{1}{2.83}\sqrt{\n{2}{0.63}-\n{3}{0.0025}}=\n{4}{4.5}$$
1 abajo | el margen publicado, con dos decimales
2 arriba | 34 más 29, en proporción
3 abajo | 0.05 al cuadrado
4 arriba | la ventaja es 5: pasa por poco
:::

**Si la encuesta fue por manzanas,** con un efecto de diseño de 1.5, el margen es $4.5\cdot\sqrt{1.5}=5.5$. Ahora la ventaja de 5 no alcanza. La misma cifra cambia de lectura según cómo se hizo el campo.

## Problemas
### Margen de una ventaja
Una encuesta de 900 personas, con muestra simple, da 45 % y 41 %. ¿Cuál es el margen de la ventaja, en puntos?
:::respuesta 6.05 0.03 puntos
Correcto. La ventaja es de 4: no se distingue de cero.
:::
:::si 3.27
Ese es el margen de cada porcentaje.
:::
:::si 6.53
Duplicaste el margen. Eso vale cuando las dos opciones juntan el 100 %.
:::
:::pista
$0.45+0.41-0.04^2=0.8584$.
:::
:::solución
$$1.96\sqrt{\frac{0.8584}{900}}=1.96\cdot0.0309=0.0605$$
:::
### Con el margen publicado
Un diario informa ±3 puntos, y las dos primeras opciones tienen 30 % y 20 %. ¿Cuál es el margen de la ventaja?
:::respuesta 4.2 puntos
Correcto. La ventaja es de 10, así que está clara.
:::
:::si 6
El doble es el máximo. Aquí las dos opciones juntan solo la mitad de la gente.
:::
:::si 3
Ese es el de cada porcentaje, y vale para uno cercano a 50.
:::
:::pista
$0.30+0.20-0.10^2=0.49$.
:::
:::solución
$$2\cdot3\cdot\sqrt{0.49}=6\cdot0.7=4.2$$
:::
### Encuesta por manzanas
El margen de una ventaja sale ±4 puntos con la fórmula de muestra simple. El efecto de diseño es 2.25. ¿Cuál es el margen con el diseño?
:::respuesta 6 puntos
Correcto.
:::
:::si 9 sin-raiz
Multiplicaste por el efecto de diseño. Va su raíz.
:::
:::si 4
Falta contar que los vecinos se parecen.
:::
:::pista
$\sqrt{2.25}=1.5$.
:::
:::solución
$$4\cdot1.5=6$$
:::
### Titular de prensa
Salen 36 % y 32 %, y el margen de la ventaja es de ±5 puntos. ¿Qué titular es correcto?
:::opciones
- "La primera opción tiene 4 puntos más, dentro del margen de error" :: Correcto. Da la cifra y dice que la encuesta no alcanza para asegurar el orden.
- "Las dos opciones están empatadas" :: La encuesta no muestra que sean iguales. Lo real puede ser una ventaja de 9 puntos.
- "La primera opción va adelante" :: La diferencia real también puede ser de un punto en contra.
:::
:::pista
¿Entre qué valores puede estar la ventaja real?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El margen solo cuenta el azar del sorteo.** No incluye a quienes no contestan, ni cómo se preguntó, ni lo que cambie después. En elecciones, el error real suele ser mucho mayor: [[promedio-encuestas|error de las encuestas electorales]].
- **Para comparar dos encuestas** la cuenta es otra: [[rondas|cambio entre rondas]].
- **Para comparar hombres con mujeres** en la misma encuesta, las dos muestras son de personas distintas. Las varianzas se suman y no hay covarianza.
- **Si hay pesos o manzanas,** se crea la variable 1, $-1$, 0 y se calcula su promedio con el diseño declarado.
- **Si son dos grupos distintos de personas,** la covarianza es cero y la cuenta es más simple: [[intervalos-cruzados]].

## En R
```r
ventaja <- function(p1, p2, n, deff = 1) 196 * sqrt(deff * (p1 + p2 - (p1 - p2)^2) / n)
round(ventaja(.34, .29, 1200), 1)              # 4.5
round(ventaja(.34, .29, 1200, 1.5), 1)         # 5.5
round(ventaja(.45, .41, 900), 2)               # 6.05
# con la base: d <- update(d, D = (voto == "A") - (voto == "B")); svymean(~D, d)
```

## Para el informe
:::anota
"La primera opción supera a la segunda por {1:5 puntos, con un margen de ±5.5 para esa diferencia}. Con esta encuesta {2:no se puede asegurar cuál va primero}."
1 arriba | el margen de la ventaja, con el diseño
2 abajo | tampoco se dice que empatan
:::

## Dónde leerlo
- <a href="https://www.surveypractice.org/article/3063-practical-guidance-on-calculating-sampling-error-in-election-polls" target="_blank" rel="noreferrer">Survey Practice, guía para calcular el error en encuestas electorales</a>, abierto y en inglés. Trae la fórmula y la variable 1, $-1$, 0 para diseños complejos.
- <a href="https://www.pewresearch.org/methods/2016/09/08/understanding-the-margin-of-error-in-election-polls/" target="_blank" rel="noreferrer">Pew Research Center (2016)</a>, abierto. Explica el margen de una ventaja y el de un cambio, sin fórmulas.

## Explícalo sin mirar
1. Por qué el margen de la ventaja es mayor que el publicado.
1. Qué número se le da a cada persona para probarlo.
1. Cuándo llega justo al doble.
1. Qué se escribe cuando la ventaja está dentro del margen.
:::modelo Por qué el margen de la ventaja es mayor que el publicado.
Las dos opciones salen de la misma muestra, y cada persona elige una sola. Si por azar entran más personas de una opción, entran menos de la otra. Un porcentaje sube y el otro baja, así que la diferencia se mueve más que cada uno.
- Los dos porcentajes se mueven en sentido contrario.
- La diferencia junta los dos movimientos.
falta | Decir de qué depende el aumento: de cuánta gente juntan las dos opciones.
:::
