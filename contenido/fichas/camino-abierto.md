---
en: path rules, d-separation
simbolos: []
alias: [camino abierto, camino cerrado, d-separación, d-separation, reglas de caminos, Wright, path tracing, bloquear un camino, colisionador en un camino]
preguntas: ["¿Por qué dos variables se relacionan si ninguna causa a la otra?", "¿Cómo sé si un camino está cerrado?"]
respuesta: "Un camino une dos variables siguiendo flechas, en cualquier dirección. Está abierto si nada lo corta. La relación que se ve suma todos los caminos abiertos."
formula: |
  $$r_{XY}=\sum_{\n{1}{\text{caminos abiertos}}}\n{2}{\text{producto de sus flechas}}$$
  1 abajo | los que dejan pasar relación
  2 arriba | se multiplican a lo largo
  lee | la correlación entre dos variables es la suma de lo que llega por cada camino abierto.
figura: camino-abierto
apuesta:
  p: "Dos causas sin relación producen el mismo resultado. Se analizan solo los casos donde el resultado ocurrió. ¿Qué pasa entre las dos causas?"
  o: ["Aparece una relación negativa", "Siguen sin relación", "Aparece una relación positiva"]
  x: "Si ocurrió y no fue por una causa, es más probable que haya sido por la otra."
confunde:
  - [causas, "Allí están las tres piezas básicas. Aquí se siguen caminos largos, con varias piezas seguidas."]
  - [correlacion-parcial, "Es la cuenta que se usa cuando algo se deja fijo. Aquí se ve qué caminos abre y cuáles cierra."]
---
## Notación
Todas las variables están en desviaciones estándar. Cada flecha lleva un número: cuánto sube la variable de llegada cuando la de salida sube una desviación.

- $X,\;Y$ | **Las dos variables que interesan.** | capacitación y ventas
- $Z$ | **Una tercera variable,** en el medio de un camino. |
- $a,\;b$ | **Los números de dos flechas seguidas.** | $0.6$ y $0.5$
- $p,\;q$ | **Los números de dos flechas que llegan a la misma variable.** | $0.6$ y $0.6$
- $r_{XY\cdot Z}$ | **Correlación entre $X$ e $Y$ con $Z$ fija.** |

### Símbolos de fichas anteriores
- $r_{XY},\;r_{XZ},\;r_{ZY}$ | **Correlación entre dos variables.** |

## Definición y supuestos
En un camino, cada variable del medio es de uno de tres tipos:
:::anota
$$\n{1}{X\to Z\to Y}\qquad\n{2}{X\leftarrow Z\to Y}\qquad\n{3}{X\to Z\leftarrow Y}$$
1 abajo | paso
2 abajo | causa común
3 abajo | choque de flechas
:::

**Un camino está cerrado** si tiene un choque que nadie fijó, o si se fijó alguna de sus otras variables. Fijar una consecuencia del choque también lo abre, aunque menos. **Fijar** es comparar solo entre personas con el mismo valor: controlar, separar en grupos o elegir la muestra.

1. El diagrama tiene todas las causas comunes.
1. No hay vueltas: ninguna variable se causa a sí misma.
1. Para las cuentas, las relaciones son rectas y los demás factores son independientes.

## Teorema
### a. Paso y causa común
La correlación que llega es $ab$. Con $Z$ fija, es cero.
### b. Choque
Si $X$ e $Y$ no tienen relación y las dos llevan a $Z$, la correlación es cero. Con $Z$ fija es
:::anota
$$r_{XY\cdot Z}=\frac{\n{1}{-pq}}{\sqrt{(1-p^2)(1-q^2)}}$$
1 arriba | negativa si las dos suben $Z$
:::
### c. Varios caminos
La correlación total es la suma de los productos de los caminos abiertos.

## Demostración
**El plan.** La correlación con una variable fija tiene una fórmula conocida. Se reemplaza en cada pieza y se ve cuándo da cero.

### 1. Paso y causa común
Con variables en desviaciones, la correlación entre los dos extremos de una flecha es su número: $r_{XZ}=a$ y $r_{ZY}=b$. En los dos casos $Y=bZ+\dots$, con lo demás independiente de $X$. Entonces $r_{XY}=b\cdot r_{XZ}=ab$.
:::usa correlacion-parcial
La correlación entre $X$ e $Y$ con $Z$ fija tiene arriba $r_{XY}-r_{XZ}r_{ZY}$.
:::
Arriba queda $ab-ab=0$. **Queda probado (a).**
:::cuenta Causa común
Las ganas llevan a capacitarse (0.6) y a vender (0.5). Sin ningún efecto de la capacitación, la correlación sería $0.6\cdot0.5=0.30$.
:::
### 2. Choque
$X$ e $Y$ son independientes: $r_{XY}=0$. En la misma fórmula, arriba queda
:::anota
$$\n{1}{0}-\n{2}{pq}$$
1 abajo | sin relación en la población
2 arriba | lo que agrega fijar $Z$
:::
y abajo $\sqrt{(1-p^2)(1-q^2)}$. **Queda probado (b).**
:::cuenta Dos causas de un ascenso
Mérito y contactos llevan a un ascenso, con 0.6 cada uno. Entre personas del mismo cargo, su correlación es $-0.36/0.64=-0.56$.
:::
### 3. Varios caminos
Escribe $Y$ como la suma de lo que le llega de cada causa directa. La correlación con $X$ se reparte en la misma suma. Cada causa se reemplaza por las suyas hasta llegar a $X$, y cada recorrido deja un producto. Los que pasan por un choque no aportan, porque las dos ramas son independientes. **Queda probado (c).**
:::cuenta Efecto y causa común a la vez
Con un efecto directo de 0.2 y la causa común de antes, la correlación es $0.2+0.30=0.50$. Más de la mitad no es efecto.
:::

## Un ejemplo resuelto
Una cadena de tiendas ve una correlación de 0.50 entre capacitación y ventas. El diagrama tiene tres caminos:

| Camino | Tipo | Aporta |
|:--|:--|--:|
| Capacitación → ventas | El efecto | 0.20 |
| Capacitación ← ganas → ventas | Causa común | 0.30 |
| Capacitación → ascenso ← ventas | Choque, cerrado | 0 |

Al fijar las ganas, se cierra el segundo y queda el efecto. **Al fijar también el cargo, se abre el tercero** y el resultado vuelve a torcerse.

## Problemas
### Correlación total
El efecto directo es 0.3. Una causa común lleva a las dos variables con 0.4 y 0.5. ¿Qué correlación se ve?
:::respuesta 0.5 0.001
Correcto.
:::
:::si 0.3
Es solo el efecto. Falta el camino que pasa por la causa común.
:::
:::pista
$0.3+0.4\cdot0.5$.
:::
:::solución
$0.3+0.2=0.5$.
:::
### Selección por un choque
Dos causas independientes llevan a contestar una encuesta, con 0.5 y 0.6. ¿Qué correlación aparece entre ellas si se fija haber contestado?
:::respuesta -0.433 0.002
Correcto.
:::
:::si -0.3
Falta dividir entre la raíz.
:::
:::pista
$-0.30/\sqrt{0.75\cdot0.64}$.
:::
:::solución
$-0.30/0.693=-0.433$.
:::
### Cadena de tres flechas
Una cadena tiene flechas de 0.8, 0.5 y 0.5. ¿Qué correlación llega de un extremo al otro?
:::respuesta 0.2 0.001
Correcto. Los caminos largos pesan poco.
:::
:::si 1.8
A lo largo de un camino se multiplica. Se suma entre caminos distintos.
:::
:::pista
Multiplica los tres.
:::
:::solución
$0.8\cdot0.5\cdot0.5=0.2$.
:::
### Estado de un camino
El camino es $X\leftarrow A\to B\leftarrow D\to Y$ y no se fija nada. ¿Está abierto?
:::opciones
- No, en $B$ chocan dos flechas :: Correcto. Está cerrado sin hacer nada. Fijar $B$ lo abriría.
- Sí, porque nadie lo cerró :: Un choque lo cierra por su cuenta.
- Sí, porque $A$ y $D$ son causas :: Son causas de cosas distintas. En $B$ se corta.
:::
:::pista
Mira las dos flechas que llegan a cada variable del medio.
:::
:::solución
Si por algún motivo se fijó $B$, el camino se vuelve a cerrar al fijar $A$ o $D$.
:::
### Fijar cerca de la causa común
Demuestra que en $X\leftarrow Z\to W\to Y$, fijar $W$ también deja en cero la correlación entre $X$ e $Y$.
:::pista
Calcula las tres correlaciones con las flechas $a$, $c$ y $b$.
:::
:::solución
$r_{XW}=ac$, $r_{WY}=b$ y $r_{XY}=acb$. Con $W$ fija, arriba queda $acb-ac\cdot b=0$. No hizo falta medir $Z$: basta cualquier variable del camino que no sea un choque.
:::

## Cuándo no vale
- **Falta una causa común en el diagrama.** Los caminos que no se dibujan siguen abiertos en los datos.
- **Hay vueltas en el tiempo.** Ventas de hoy llevan a capacitación de mañana. Se dibuja una variable por periodo: [[confusor-cambia]].
- **Las relaciones no son rectas.** Las reglas de abierto y cerrado siguen valiendo. Los productos, no.

## En R
```r
choque <- function(p, q) -p * q / sqrt((1 - p^2) * (1 - q^2))
round(choque(c(0.6, 0.5), 0.6), 3)                         # -0.562 y -0.433
set.seed(9); n <- 1e5; z <- rnorm(n)                       # la causa común
x <- 0.6 * z + 0.8 * rnorm(n); y <- 0.5 * z + sqrt(0.75) * rnorm(n)
round(c(cor(x, y), cor(resid(lm(x ~ z)), resid(lm(y ~ z)))), 2)   # cerca de 0.30 y de 0
```

## Para el informe
"La relación entre capacitación y ventas puede venir de tres caminos. El análisis cierra el de la motivación y no controla el cargo, que es una consecuencia de las dos."

## Dónde leerlo
El <a href="https://mixtape.scunning.com/03-directed_acyclical_graphs" target="_blank" rel="noreferrer">capítulo sobre diagramas de Scott Cunningham</a> muestra los choques con simulaciones. El <a href="https://arxiv.org/pdf/1508.04633" target="_blank" rel="noreferrer">manual de DAGitty</a> da las reglas y un programa que las aplica. En inglés.

## Explícalo sin mirar
1. Qué es un camino abierto.
1. Qué hace fijar una causa común y qué hace fijar un choque.
1. Por qué los caminos largos pesan poco.
:::modelo Qué hace fijar una causa común y qué hace fijar un choque.
Fijar una causa común corta la relación que venía de ella, porque se compara entre personas iguales en eso. Fijar un choque hace lo contrario. Si dos causas llevan al mismo resultado y se mira solo a quienes tienen ese resultado, faltar una hace más probable la otra, y aparece una relación que no existía.
- La causa común abierta crea relación, y fijarla la quita.
- El choque está cerrado, y fijarlo la crea.
- Elegir la muestra por esa variable es una forma de fijarla.
falta | Que un camino se corta con una sola variable bien elegida.
:::
