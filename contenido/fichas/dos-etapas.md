---
en: two-stage sampling and probability proportional to size
simbolos: [PPS, PPT]
alias: [bietápico, dos etapas, muestreo bietápico, probabilidad proporcional al tamaño, PPT, PPS, proporcional al tamaño, two-stage sampling, multietápico, muestra autoponderada, self-weighting, medida de tamaño]
preguntas: ["Sorteé aulas según su tamaño, ¿tengo que ponderar?", "¿Cómo sorteo colegios y luego alumnos?", "¿Qué es una muestra autoponderada?"]
respuesta: "Sorteas grupos dándole más opciones al más grande, y en cada uno eliges el mismo número de personas. Las dos cosas se cancelan y todos pesan igual."
formula: '\pi_i=\underbrace{\frac{c\,M_g}M}_{\text{grupo}}\cdot\underbrace{\frac b{M_g}}_{\text{persona}}=\frac{cb}M'
figura: dos-etapas
calculadora: dos-etapas
apuesta:
  p: "Sorteaste las aulas en proporción a su tamaño y encuestaste a todos los alumnos de cada una. ¿Necesitas pesos?"
  o: ["Sí", "No, el sorteo según tamaño ya equilibra todo", "Solo si alguien no respondió"]
  x: "El aula grande sale más seguido y además trae más alumnos: cuenta dos veces. Se cancela solo si eliges el mismo número en cada aula."
confunde:
  - [conglomerados, "Allí encuestas a todos los del grupo. Aquí haces un segundo sorteo adentro."]
  - [horvitz, "El sorteo según tamaño es un caso de probabilidades desiguales."]
---
## Notación
Cuatro aulas de 40, 30, 20 y 10 alumnos. Se elige una, y en ella a 5 alumnos.
- $M_g$ | **El tamaño del grupo $g$.** | $40,30,20,10$
- $M=\sum_gM_g$ | **El total de personas.** | $100$
- $c,\;b$ | **Grupos que eliges y personas en cada uno.** | $1$ y $5$
- $p_g=M_g/M$ | **La probabilidad del grupo en cada extracción.** | $0.4,\,0.3,\,0.2,\,0.1$
- $\bar y_{\mathcal Ug}$ | **El promedio real del grupo.** |
- $S_g^2$ | **La varianza dentro del grupo.** |
- $\bar y_g$ | **El promedio de tus $b$ encuestas** en ese grupo. |
- $\bar y$ | **El promedio de todas tus encuestas.** |

## Definición y supuestos
**Dos etapas:** primero se sortean grupos y después personas dentro de los que salieron. **Proporcional al tamaño:** la probabilidad de un grupo es proporcional a $M_g$.

Para (b) y (c) se supone que:
1. Haces $c$ extracciones de grupos, con reposición y probabilidades $p_g$.
1. En cada extracción eliges $b$ personas con muestra simple. Si un grupo sale dos veces, se eligen de nuevo.
1. $M_g$ es el tamaño real y $b\le M_g$.

En la práctica se sortea sin reposición. Si visitas pocos grupos de muchos, la diferencia es chica y el error real suele ser algo menor.

## Teorema
### a. Todos pesan igual
$$\pi_i=\frac{c\,M_g}M\cdot\frac b{M_g}=\frac{cb}M$$
### b. El promedio simple es insesgado
$$E(\bar y)=\bar y_{\mathcal U}$$
### c. Las dos fuentes de error
$$V(\bar y)=\frac1c\Bigl[V_1+V_2\Bigr]$$
$V_1=\sum_gp_g(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2$ viene de qué grupos salen, y $V_2=\sum_gp_g\bigl(1-\tfrac b{M_g}\bigr)\tfrac{S_g^2}b$, de qué personas.

## Demostración
### 1. El tamaño se cancela
En $c$ extracciones, el número esperado de veces que sale el grupo es $cM_g/M$. Si sale, cada persona entra con $b/M_g$. Al multiplicar, $M_g$ se va. **Queda probado (a).** Sin reposición es la probabilidad de inclusión, si ningún $cM_g/M$ pasa de 1.
:::usa inclusion
Dos etapas: se multiplican las probabilidades.
:::
:::cuenta Con las cuatro aulas
$\tfrac{40}{100}\cdot\tfrac5{40}=0.05$ y $\tfrac{10}{100}\cdot\tfrac5{10}=0.05$.
:::
### 2. Una sola extracción
Sea $G$ el grupo que sale. Dentro de él tienes una muestra simple, así que $E(\bar y_G\mid G=g)=\bar y_{\mathcal Ug}$. Promedia sobre los grupos con sus probabilidades:
$$E(\bar y_G)=\sum_g\frac{M_g}M\,\bar y_{\mathcal Ug}=\bar y_{\mathcal U}$$
$\bar y$ es el promedio de $c$ extracciones con esa misma esperanza. **Queda probado (b).**
:::usa promedio-grupo
El promedio de los promedios condicionales, con sus pesos, es el promedio total.
:::
### 3. Partir la varianza
La varianza de $\bar y_G$ es la de los promedios condicionales más el promedio de las varianzas condicionales:
$$V(\bar y_G)=\underbrace{\sum_gp_g(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2}_{\text{qué grupo}}+\underbrace{\sum_gp_g\Bigl(1-\frac b{M_g}\Bigr)\frac{S_g^2}b}_{\text{qué personas}}$$
:::usa entre-dentro
$V(Y)=V[E(Y\mid G)]+E[V(Y\mid G)]$.
:::
### 4. Promediar extracciones
Las $c$ extracciones son independientes y tienen la misma varianza. La de su promedio es esa entre $c$. **Queda probado (c).**
:::nota Qué se puede bajar
$b$ solo aparece en el segundo sumando. Encuestar a más personas por grupo no toca el primero. Para bajar todo hacen falta más grupos.
:::

## Un ejemplo resuelto
**El error que más importa.** En las aulas de 40, 30, 20 y 10 dicen que sí el 40, 50, 60 y 70 %. El valor real es 50 %.

Sorteas según tamaño y encuestas al aula completa. Al juntar a todos los alumnos de muchas repeticiones, el aula $g$ aporta en proporción a $p_gM_g$, es decir, a $M_g^2$:
$$\frac{1600\cdot40+900\cdot50+400\cdot60+100\cdot70}{1600+900+400+100}=\frac{140\,000}{3000}\approx46.7\,\%$$
Las aulas grandes, que aquí opinan peor, pesan de más.

**Dos arreglos.** Usa los pesos, que son proporcionales a $1/M_g$. O promedia los porcentajes de las aulas sin mirar cuántos alumnos trajeron: es lo mismo.

## Problemas
### Dos aulas
De esas cuatro aulas se eligen dos según tamaño, y 5 alumnos en cada una. ¿Qué probabilidad tiene un alumno del aula de 20? Responde en porcentaje.
:::respuesta 10
Correcto, igual que cualquier otro.
:::
:::si 5
Esa es con una sola aula.
:::
:::si 25
Esa es la de salir dentro de su aula, 5/20. Falta la probabilidad del aula.
:::
:::pista
$2\cdot\tfrac{20}{100}\cdot\tfrac5{20}$.
:::
:::solución
$0.40\cdot0.25=0.10$. Su peso es 10.
:::
### El registro estaba viejo
La lista decía 40 alumnos y al llegar hay 32. Sorteaste 10 aulas de una población de 2000 alumnos según la lista, y eliges 8 en esta aula. ¿Cuánto pesa cada uno?
:::respuesta 20
Correcto. Con 40 alumnos habría sido 25.
:::
:::si 25
Usaste el tamaño de la lista en las dos etapas. Dentro del aula cuentan los 32 que hay.
:::
:::pista
El aula salió con el dato viejo. Los alumnos salen con el real.
:::
:::solución
$\pi=\dfrac{10\cdot40}{2000}\cdot\dfrac8{32}=0.2\cdot0.25=0.05$. El peso es 20.
:::
### ¿Cuál no necesita pesos?
¿Cuál de estos diseños puede analizarse sin ponderar?
:::opciones
- Aulas según tamaño y 10 alumnos en cada una :: Correcto. El tamaño se cancela.
- Aulas al azar y 10 alumnos en cada una :: El alumno del aula chica tiene más opciones.
- Aulas según tamaño y todos sus alumnos :: El aula grande cuenta dos veces.
:::
:::pista
Multiplica las dos probabilidades y mira si queda $M_g$.
:::
:::solución
La primera. También sirve sortear aulas al azar y encuestar a todos.
:::
### Más alumnos o más aulas
En un diseño según tamaño con 10 aulas, $V_1=40$ y $V_2=60$ con 10 alumnos por aula. ¿Cuánto vale $V(\bar y)$ si duplicas las aulas y dejas 10 alumnos en cada una?
:::respuesta 5
Correcto: la mitad de lo que tenías.
:::
:::si 7
Eso es lo que sale si duplicas los alumnos por aula, con aulas grandes: solo baja $V_2$.
:::
:::si 10
Ese es el valor con 10 aulas.
:::
:::pista
$(40+60)/20$.
:::
:::solución
$100/20=5$. Duplicar alumnos en vez de aulas cuesta las mismas encuestas y deja la varianza cerca de 7.
:::
### Promediar promedios
Demuestra que, con aulas sorteadas según tamaño y encuestadas completas, la media ponderada con pesos proporcionales a $1/M_g$ es el promedio simple de los promedios de aula.
:::pista
Suma dentro de cada aula primero.
:::
:::solución
$\sum_{g}\sum_{i\in g}\tfrac1{M_g}y_i=\sum_g\bar y_g$, porque la suma de los $M_g$ alumnos entre $M_g$ es su promedio. Los pesos suman $\sum_gM_g\cdot\tfrac1{M_g}=c$. El cociente es $\tfrac1c\sum_g\bar y_g$.
:::

## Cuándo no vale
- **Si un grupo es enorme,** $cM_g/M$ puede pasar de 1. Ese grupo entra seguro y se sortea entre los demás.
- **Si la medida de tamaño es vieja,** los pesos dejan de ser iguales y hay que calcularlos.
- **Todos pesan igual, pero no es una muestra simple.** El error sigue siendo el de los conglomerados.

## En R
```r
M <- c(40, 30, 20, 10); p <- c(40, 50, 60, 70)
weighted.mean(p, M)       # 50, el real
weighted.mean(p, M^2)     # 46.7, según tamaño y aula completa sin pesos

library(survey)           # peso = 1 / (prob_aula * prob_alumno)
d <- svydesign(ids = ~aula, strata = ~facultad, weights = ~peso, data = base)
```

## Para el informe
"Muestra bietápica: aulas con probabilidad proporcional al número de matriculados y diez alumnos por aula con sorteo simple. La muestra es autoponderada."

## Dónde leerlo
@lohr(5.3) trata las dos etapas con grupos sorteados por igual. @lohr(6.2) y @lohr(6.3), las probabilidades proporcionales al tamaño.

## Explícalo sin mirar
1. Por qué el tamaño del aula se cancela.
1. Qué pasa si sorteas según tamaño y encuestas a todos.
1. Las dos fuentes de error, y cuál no baja con más alumnos por aula.
1. Qué haces si el registro de matrícula estaba viejo.
