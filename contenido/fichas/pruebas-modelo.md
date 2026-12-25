---
en: common statistical tests are linear models
simbolos: ["g_i", "b̂", "s_p"]
alias: [las pruebas son modelos lineales, common tests are linear models, prueba t como regresión, anova como regresión, variable indicadora, variable dummy]
preguntas: ["¿La prueba t y la regresión son lo mismo?", "¿Tengo que aprender todas las pruebas de memoria?"]
respuesta: "La prueba t es una regresión con una variable que vale 0 o 1. El análisis de varianza, una regresión con varias. Sale el mismo número."
formula: |
  $$\n{1}{\hat b}=\n{2}{\bar y_1-\bar y_0}=4$$
  1 arriba | la pendiente de la regresión
  2 abajo | la resta de los dos promedios
  lee | la pendiente es la diferencia de los dos promedios, cuatro.
figura: pruebas-modelo
apuesta:
  p: "Se hace una regresión del puntaje sobre una variable que vale 1 si la persona tomó el taller y 0 si no. ¿Qué es la pendiente?"
  o: ["La diferencia entre los dos promedios", "El promedio de quienes tomaron el taller", "La correlación entre taller y puntaje"]
  x: "Entre 0 y 1 hay un solo paso, y la recta pasa por los dos promedios."
confunde:
  - [dos-medias, "La versión de Welch usa una varianza por grupo. La regresión común usa una sola. Coinciden la diferencia y no el error."]
  - [likert, "**\"Las pruebas por rangos no tienen supuestos.\"** Son casi la misma prueba, hecha sobre los puestos. Si un grupo varía mucho más que otro, también se alteran."]
---
## Notación
Cuatro personas, dos en cada grupo. Son datos inventados.

| Persona | Grupo $g$ | Puntaje $y$ |
|:--|--:|--:|
| Ana | 0 | 2 |
| Beto | 0 | 4 |
| Carla | 1 | 6 |
| Dante | 1 | 8 |

- $g_i$ | **El grupo de la persona $i$:** 1 si tomó el taller, 0 si no. | $0,\,0,\,1,\,1$
- $\bar y_0,\;\bar y_1$ | **El promedio de cada grupo.** | $3$ y $7$
- $n_0,\;n_1$ | **Las personas de cada grupo.** | $2$ y $2$
- $\bar g$ | **El promedio de $g$:** la parte que tomó el taller. | $0.5$
- $\hat a,\;\hat b$ | **La altura y la pendiente de la recta.** | $3$ y $4$
- $s_p$ | **La desviación conjunta:** la que se calcula dentro de los grupos, juntando los dos. | $1.41$

### Símbolos de fichas anteriores
- $n$ | **Las personas en total.** | $4$
- $t$ | **La diferencia entre su error estándar.** | $2.83$
- $\sum$ | **Sumar sobre todas las personas.** |

## Definición y supuestos
La **prueba t clásica** compara dos promedios y supone que los grupos varían igual:
$$t=\frac{\bar y_1-\bar y_0}{s_p\sqrt{1/n_0+1/n_1}}$$
La **regresión** busca la recta $\hat a+\hat bg_i$ que deja menor la suma de residuos al cuadrado. Su $t$ es la pendiente entre su error estándar.

Se supone que:
1. Las personas son independientes.
1. Los dos grupos varían igual.
1. Los residuos son parecidos a una campana, o hay bastantes casos.

## Teorema
### a. La recta pasa por los dos promedios
$$\hat a=\bar y_0\qquad\hat b=\bar y_1-\bar y_0$$
### b. El error estándar es el mismo
:::anota
$$\text{EE}(\hat b)=\n{1}{s_p}\sqrt{\frac1{n_0}+\frac1{n_1}}$$
1 arriba | en la regresión se llama error residual
:::
### c. La $t$ es la misma
La $t$ de la pendiente es la $t$ de la prueba, con los mismos $n-2$ grados de libertad.

## Demostración
**El plan.** La recta solo puede elegir dos alturas, una para cada grupo. Lo mejor es poner cada una en su promedio. Después se mira qué queda en la fórmula del error.

### 1. Dos alturas libres
En $g=0$ la recta vale $a$, y en $g=1$ vale $a+b$. Son dos números cualesquiera. La suma de cuadrados se separa en una suma por grupo, y cada una es mínima en el promedio de ese grupo. Entonces $\hat a=\bar y_0$ y $\hat a+\hat b=\bar y_1$. **Queda probado (a).**
:::usa promedio-grupo
El número más cercano a un grupo de datos, con distancias al cuadrado, es su promedio.
:::
:::cuenta Las cuatro personas
$\hat a=3$ y $\hat b=7-3=4$.
:::
### 2. El error residual
Los residuos son las distancias de cada persona a su promedio. Su suma de cuadrados entre $n-2$ es justo $s_p^2$.
:::cuenta Los residuos
$-1,\,1,\,-1,\,1$. La suma de cuadrados es 4, y $4/2=2$. La desviación conjunta es $\sqrt2=1.41$.
:::
### 3. La dispersión de unos y ceros
En una recta, $\text{EE}(\hat b)=s_p/\sqrt{\sum(g_i-\bar g)^2}$. Con unos y ceros, $\bar g=n_1/n$ y
:::anota
$$\sum(g_i-\bar g)^2=\frac{n_0n_1}{n}=\frac{1}{\n{1}{1/n_0+1/n_1}}$$
1 abajo | lo que está dentro de la raíz en la prueba t
:::
Al reemplazar sale (b). Los numeradores son iguales por (a), y los denominadores por (b). **Quedan probados (b) y (c).**
:::usa recta
El error estándar de una pendiente es el residual entre la dispersión de la variable explicativa.
:::
:::cuenta La misma $t$
$\sum(g_i-0.5)^2=4\cdot0.25=1$. El error es $1.41/1=1.41$ y $t=4/1.41=2.83$. Con la fórmula de la prueba, $1.41\sqrt{1/2+1/2}$ da lo mismo.
:::

## Un ejemplo resuelto
Las tres salidas dicen lo mismo de las cuatro personas:

| Análisis | Resultado |
|:--|:--|
| Prueba t con varianzas iguales | $t=2.83$ |
| Regresión sobre $g$ | pendiente 4, $t=2.83$ |
| Análisis de varianza | $F=8$, que es $2.83^2$ |

:::anota
$$\n{1}{\frac{4}{1.41}}=2.83\qquad 2.83^2=\n{2}{8}$$
1 arriba | la pendiente entre su error
2 abajo | la $F$ del análisis de varianza
:::

**Con tres grupos** se usan dos variables de unos y ceros. El grupo que queda sin variable es la referencia, y cada pendiente es una diferencia contra él.

**Las pruebas por rangos** son casi lo mismo: se cambia cada valor por su puesto y se corre la regresión. Con más de diez casos por grupo, la regresión sobre los puestos da un valor p muy cercano al de Mann-Whitney o Kruskal-Wallis.

**¿Para qué sirve saberlo?** Para agregar lo que falta: un control, una interacción, errores robustos. Con la regresión son una palabra más en el código. Con las pruebas sueltas hay que buscar otra con otro nombre.

## Problemas
### Altura y pendiente
El grupo sin taller promedia 52 puntos y el grupo con taller, 58. En la regresión con unos y ceros, ¿cuánto vale la pendiente?
:::respuesta 6 0.02 puntos
Correcto.
:::
:::si 58
Ese es el promedio del grupo con taller: la altura más la pendiente.
:::
:::si 52
Esa es la altura de la recta, el grupo que vale 0.
:::
:::pista
De 0 a 1 la recta sube de un promedio al otro.
:::
:::solución
$58-52=6$ puntos.
:::
### De la F a la t
Con dos grupos, el análisis de varianza da $F=6.25$. ¿Cuánto vale la $t$ de la regresión, sin signo?
:::respuesta 2.5 0.02
Correcto.
:::
:::si 6.25
Esa es la $F$. La $t$ es su raíz.
:::
:::si 3.125
La relación es una raíz y no la mitad.
:::
:::pista
$F=t^2$.
:::
:::solución
$\sqrt{6.25}=2.5$.
:::
### Referencia con tres grupos
Se comparan costa, sierra y selva con dos variables de unos y ceros: sierra y selva. ¿Qué dice la pendiente de selva?
:::opciones
- Cuánto se aleja la selva de la costa :: Correcto. La costa vale 0 en las dos variables y es la referencia.
- Cuánto se aleja la selva del promedio de las tres :: Eso sale con otra manera de escribir las variables.
- Cuánto se aleja la selva de la sierra :: Esa diferencia es la resta de las dos pendientes.
:::
:::pista
¿Qué vale cada variable en la costa?
:::
:::solución
La altura es el promedio de la costa, y cada pendiente, una diferencia contra ella. Conviene elegir como referencia el grupo con el que más interesa comparar.
:::
### Dispersión de unos y ceros
Demuestra que $\sum(g_i-\bar g)^2=n_0n_1/n$.
:::pista
Hay $n_1$ personas a distancia $1-n_1/n$ y $n_0$ a distancia $n_1/n$.
:::
:::solución
$1-n_1/n=n_0/n$. La suma es $n_1(n_0/n)^2+n_0(n_1/n)^2=n_0n_1(n_0+n_1)/n^2=n_0n_1/n$. Es máxima con los grupos del mismo tamaño: por eso repartir por mitades da el menor error.
:::

## Cuándo no vale
- **Si los grupos varían distinto,** la regresión común falla igual que la t clásica. Se piden errores robustos y sale casi la de Welch: [[robusto]].
- **Con conteos en una tabla** el modelo es otro, una regresión de conteos: [[regresion-conteos]].
- **Con muestras muy chicas,** la versión por rangos es una mala aproximación. Se usa la prueba exacta.
- **Si cada persona aparece más de una vez,** hace falta una pieza por persona: [[medidas-repetidas]].

## En R
```r
g <- c(0, 0, 1, 1); y <- c(2, 4, 6, 8)
t.test(y ~ g, var.equal = TRUE)$statistic      # -2.83: R resta al revés
summary(lm(y ~ g))$coefficients                # 4, 1.41 y 2.83
anova(lm(y ~ g))$F[1]                          # 8
```

## Para el informe
"La diferencia se estimó con una regresión sobre el grupo, que equivale a la prueba t, y permitió agregar la edad como control."

## Dónde leerlo
<a href="https://lindeloev.github.io/tests-as-linear" target="_blank" rel="noreferrer">Lindeløv</a> pone cada prueba al lado de su modelo y dice cuáles son exactas y cuáles una aproximación. En inglés.

## Explícalo sin mirar
1. Por qué la pendiente es la diferencia de los promedios.
1. Qué es el grupo de referencia.
1. Qué se gana al usar la regresión en lugar de la prueba.
:::modelo Por qué la pendiente es la diferencia de los promedios.
La variable solo vale 0 o 1, así que la recta tiene que acertar en dos lugares. En cada uno, lo que deja menos error es el promedio del grupo. La pendiente es lo que sube la recta al avanzar una unidad, y de 0 a 1 hay exactamente una. Por eso sube de un promedio al otro.
- La variable toma dos valores.
- La recta pasa por los dos promedios.
- De un grupo al otro hay un solo paso.
falta | Decir que la pendiente es el promedio del grupo que vale 1.
:::
