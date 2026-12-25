---
en: relative importance, Shapley value, LMG decomposition, key driver analysis
simbolos: ["R^2", "S_1", "r_1"]
alias: [importancia relativa, importancia de variables, valor de shapley, shapley, LMG, relaimpo, análisis de impulsores, drivers, key drivers, qué pesa más en la satisfacción, descomposición del R cuadrado]
preguntas: ["¿Qué pesa más en la satisfacción, el precio o la atención?", "¿Cómo reparto lo que explica un modelo entre sus variables?"]
respuesta: "Reparte lo que explica el modelo. A cada variable le toca lo que agrega, en promedio, según si entra primera o después de las otras."
formula: |
  $$S_1=\frac{\n{1}{r_1^2}+\n{2}{(R^2-r_2^2)}}{2}$$
  1 arriba | lo que explica si entra primera
  2 abajo | lo que agrega si entra segunda
  lee | ese uno es el promedio de erre uno al cuadrado y de erre cuadrado menos erre dos al cuadrado.
figura: importancia-variables
calculadora: importancia-variables
apuesta:
  p: "El precio no tiene ningún efecto propio, pero va junto con la atención, que sí lo tiene. ¿Qué parte le toca al precio en este reparto?"
  o: ["Más que cero", "Cero", "La mitad exacta del total"]
  x: "Si entra primero, explica algo porque se parece a la atención. Al promediar los dos órdenes, le queda una parte."
confunde:
  - [importancia-desempeno, "**\"Esta variable explica el 40 %, así que si la mejoro sube el 40 %.\"** Es falso. El reparto describe diferencias entre clientes, no lo que pasaría al cambiar algo."]
  - [coeficiente-estandarizado, "Dice cuánto cambia el resultado si la variable sube. Este reparte lo explicado, y siempre suma el total."]
---
## Notación
Cuatro clientes calificaron a una tienda. Se anotó además si los atendieron rápido y si el precio les pareció justo.

| Cliente | Rápido, $x_1$ | Precio justo, $x_2$ | Nota, $y$ |
|--:|--:|--:|--:|
| 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 2 |
| 3 | 1 | 1 | 2 |
| 4 | 1 | 1 | 5 |

- $x_1,\;x_2$ | **Las dos variables:** rapidez y precio justo, 1 es sí. |
- $r_1,\;r_2$ | **La correlación de cada variable** con la nota, por separado. | $0.67$ y $0.58$
- $r_{12}$ | **La correlación entre las dos variables.** | $0.58$
- $S_1,\;S_2$ | **La parte que le toca** a cada una. | $0.31$ y $0.19$

### Símbolos de fichas anteriores
- $R^2$ | **Qué parte de las diferencias explica el modelo.** Con las dos variables. | $0.50$

## Definición y supuestos
Una variable explica $r_1^2$ si está sola. Si la otra ya estaba, agrega $R^2-r_2^2$. **La parte que le toca es el promedio de las dos:**
:::anota
$$S_1=\frac12\big[\n{1}{r_1^2}+\n{2}{(R^2-r_2^2)}\big]\qquad S_2=\frac12\big[r_2^2+(R^2-r_1^2)\big]$$
1 arriba | entra primera
2 abajo | entra segunda
:::
Con más variables se promedian todos los órdenes posibles. Con tres son 6, y con diez, más de tres millones. El programa los agrupa para no contarlos uno por uno.

Se supone que:
1. El modelo es una regresión lineal con esas variables.
1. $R^2$ es el del modelo con todas.
1. **Se busca describir diferencias entre personas.** Nada de esto pide ni prueba una causa.

## Teorema
### a. El reparto suma el total
$S_1+S_2=R^2$.
### b. Quién va primero, con dos variables
$S_1-S_2=r_1^2-r_2^2$. El orden es el mismo que el de las correlaciones simples.
### c. Una variable sin efecto propio
Si el coeficiente de $x_1$ en el modelo con las dos es cero, le toca igual $S_1=r_1^2/2$.

## Demostración
**El plan.** (a) y (b) salen de sumar y restar las dos fórmulas. En (c), un coeficiente cero dice que entrar segunda no agrega nada.

### 1. Sumar
:::anota
$$S_1+S_2=\frac12\big[r_1^2+R^2-\n{1}{r_2^2}+\n{1}{r_2^2}+R^2-r_1^2\big]=\n{2}{R^2}$$
1 arriba | se cancelan
2 abajo | quedan dos mitades del total
:::
**Queda probado (a).**
:::casas
Las correlaciones al cuadrado son $0.444$ y $0.333$, y $R^2=0.50$. Entonces $S_1=(0.444+0.167)/2=0.306$ y $S_2=(0.333+0.056)/2=0.194$. Suman 0.50.
:::
### 2. Restar
$$S_1-S_2=\tfrac12\big[r_1^2+R^2-r_2^2-r_2^2-R^2+r_1^2\big]=r_1^2-r_2^2$$
**Queda probado (b).**
:::casas
$0.306-0.194=0.111$, igual que $0.444-0.333$. Con dos variables, el reparto ordena igual que las correlaciones simples.
:::
### 3. Nada que agregar
Si el coeficiente de $x_1$ es cero, quitarla no cambia ninguna predicción. Entonces $R^2=r_2^2$, y entrar segunda agrega $0$. Queda $S_1=\frac12[r_1^2+0]$. **Queda probado (c).**
:::usa r-cuadrado
$R^2$ depende solo de las predicciones y de los datos.
:::
:::casas
Aquí las dos agregan algo: 0.167 y 0.056. Si el precio no agregara nada, le tocaría igual la mitad de 0.333, solo por ir junto con la rapidez.
:::

## Un ejemplo resuelto
Una cadena de farmacias pregunta por la atención y por el precio, y pide una nota general. Son 600 clientes, datos inventados. Las correlaciones con la nota son 0.6 para la atención y 0.5 para el precio. Entre ellas, 0.5.

Primero, lo que explican juntas:
:::anota
$$R^2=\frac{\n{1}{r_1^2+r_2^2}-\n{2}{2r_1r_2r_{12}}}{1-r_{12}^2}=\frac{0.61-0.30}{0.75}=0.413$$
1 arriba | lo de cada una por separado
2 abajo | lo que se contaría dos veces
:::

| | Primera | Segunda | Parte | En porcentaje |
|:--|--:|--:|--:|--:|
| Atención | 0.360 | 0.163 | 0.262 | 63 % |
| Precio | 0.250 | 0.053 | 0.152 | 37 % |
| Suma | | | 0.413 | 100 % |

**Cómo se lee.** El modelo explica el 41 % de las diferencias entre clientes. De eso, 63 % le toca a la atención.

**Cómo no se lee.** "La atención determina el 63 % de la satisfacción". Son dos errores: es el 63 % del 41 %, y es una descripción, no una causa.

## Problemas
### La parte de una variable
En una encuesta de colegios, el trato explica 0.30 por sí solo. La limpieza, 0.20. Las dos juntas, 0.36. ¿Qué parte le toca al trato?
:::respuesta 0.23 0.003
Correcto.
:::
:::si 0.3
Eso es si entra primero. Falta promediar con lo que agrega si entra segundo.
:::
:::si 0.16
Eso es lo que agrega si entra segundo: $0.36-0.20$.
:::
:::pista
$[0.30+(0.36-0.20)]/2$.
:::
:::solución
$(0.30+0.16)/2=0.23$. A la limpieza le toca $0.36-0.23=0.13$.
:::
### Variables independientes
Dos variables sin relación entre sí tienen correlaciones de 0.5 y 0.3 con la satisfacción. ¿Cuánto es la parte de la primera?
:::respuesta 0.25 0.003
Correcto.
:::
:::si 0.5
Esa es la correlación. Falta elevarla al cuadrado.
:::
:::si 0.34
Ese es el total de las dos: $0.25+0.09$.
:::
:::pista
Si no van juntas, ¿cambia algo que entre primera o segunda?
:::
:::solución
Da lo mismo el orden, y le toca $0.5^2=0.25$. El reparto solo se complica cuando las variables van juntas.
:::
### Sin efecto propio
En el modelo con las dos, el coeficiente del precio es cero. Solo, el precio explica 0.16. ¿Qué parte le toca?
:::respuesta 0.08 0.002
Correcto.
:::
:::si 0
Eso es lo que agrega si entra segundo. El reparto lo promedia con lo que explica solo.
:::
:::si 0.16
Eso es lo que explica solo. Falta promediarlo con cero.
:::
:::pista
Parte (c).
:::
:::solución
$(0.16+0)/2=0.08$. Un gráfico de barras lo mostraría como si importara.
:::
### Decidir con el gráfico
Un gráfico de importancia pone "limpieza del local" primera, con 45 %. La gerencia quiere gastar todo en limpieza. ¿Qué le dirías?
:::opciones
- Que el gráfico no dice cuánto subiría la satisfacción :: Correcto. Falta saber cuánto se puede mejorar, cuánto cuesta y si es causa.
- Que está bien, es la que más pesa :: Pesa más para distinguir clientes. Si el local ya está limpio, casi no hay qué mejorar.
- Que gaste en la segunda, para repartir el riesgo :: No hay ninguna razón en los datos para eso.
:::
:::pista
¿Qué pasa si todos los locales ya están limpios?
:::
:::solución
Se mira además la nota actual de cada aspecto, como en [[importancia-desempeno]], y se prueba el cambio en unos pocos locales antes de gastar en todos.
:::
### Dos variables casi iguales
Demuestra que si $x_1$ y $x_2$ son la misma variable, a cada una le toca la mitad.
:::pista
¿Cuánto agrega la segunda si es igual a la primera?
:::
:::solución
Si son iguales, $r_1=r_2$ y la segunda no agrega nada, así que $R^2=r_1^2$. Queda $S_1=\frac12[r_1^2+0]$, y lo mismo $S_2$. Por eso, preguntar tres veces casi lo mismo le quita importancia a cada pregunta.
:::

## Cuándo no vale
- **No es causal.** Dice qué distingue a los clientes contentos de los descontentos.
- **Depende de qué variables se pusieron.** Agregar una parecida le quita parte a la que ya estaba.
- **Con pocas personas, los porcentajes bailan mucho.** Se acompañan de un intervalo, repitiendo la muestra con [[boot-no]].
- **Si $R^2$ es chico,** se reparte muy poco. Un 60 % de 0.05 no sirve para decidir.
- **Con un modelo que no es una regresión** se usa [[importancia-desordenar]], y para una sola persona, [[explicar-caso]].

## En R
```r
r1 <- 0.6; r2 <- 0.5; r12 <- 0.5
R2 <- (r1^2 + r2^2 - 2 * r1 * r2 * r12) / (1 - r12^2)
c(R2, (r1^2 + R2 - r2^2) / 2, (r2^2 + R2 - r1^2) / 2)      # 0.413, 0.262 y 0.152
x1 <- c(0, 0, 1, 1); x2 <- c(0, 1, 1, 1); y <- c(1, 2, 2, 5)
summary(lm(y ~ x1 + x2))$r.squared                         # 0.50
# con más variables: relaimpo::calc.relimp(modelo, type = "lmg", rela = TRUE)
```

## Para el informe
"Atención y precio explican juntos el 41 % de las diferencias en la nota. De esa parte, cerca de dos tercios corresponden a la atención. Es una descripción de los clientes de hoy, y no una predicción de lo que pasaría al mejorarla."

## Dónde leerlo
<a href="https://prof.bht-berlin.de/fileadmin/prof/groemp/downloads/amstat07mayp139.pdf" target="_blank" rel="noreferrer">Ulrike Grömping</a>, autora del paquete relaimpo de R, explica este reparto, lo compara con otro y advierte para qué no sirve. En inglés.

## Explícalo sin mirar
1. Qué dos números se promedian.
1. Por qué las partes suman el total.
1. Cómo una variable sin efecto propio recibe una parte.
1. Por qué no sirve sola para decidir dónde gastar.
:::modelo Cómo una variable sin efecto propio recibe una parte.
El reparto promedia lo que explica la variable cuando entra primera y cuando entra después. Si va junto con otra que sí importa, al entrar primera explica algo prestado. Al entrar segunda no agrega nada. El promedio de las dos no es cero.
- Entrar primera le da lo que comparte con la otra.
- Entrar segunda le da solo lo propio.
- Le queda la mitad de lo que explicaba sola.
falta | Leer cualquier barra mayor que cero como prueba de que esa variable influye.
:::
