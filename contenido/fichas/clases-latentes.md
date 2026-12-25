---
en: latent class analysis, conditional independence
simbolos: ["\\pi_k", "p_{jk}", "Y_j"]
alias: [clases latentes, análisis de clases latentes, LCA, latent class analysis, poLCA, segmentar con preguntas de sí o no, perfiles, tipología]
preguntas: ["¿Hay tipos de personas según sus respuestas de sí o no?", "¿Cómo formo segmentos con preguntas de categorías?"]
respuesta: "Supone unos pocos tipos de personas que no se ven, con respuestas sin relación dentro de cada tipo. Da a cada persona la probabilidad de ser de cada uno."
formula: |
  $$P(\n{1}{y})=\sum_k\n{2}{\pi_k}\,\n{3}{\prod_jp_{jk}(y_j)}$$
  1 abajo | un conjunto de respuestas, como sí, sí, no
  2 arriba | tamaño de cada clase
  3 abajo | dentro de la clase, se multiplica
  lee | la probabilidad de unas respuestas es la suma, sobre las clases, de su tamaño por el producto de sus probabilidades.
figura: clases-latentes
apuesta:
  p: "Usar el banco por internet y comprar en línea van muy juntos en una encuesta. Dentro de cada tipo de persona, ¿qué relación se espera?"
  o: ["Ninguna: el tipo lo explica todo", "La misma que en todos", "Más fuerte"]
  x: "Es lo que supone el modelo. Las dos cosas van juntas porque hay personas digitales y personas que no lo son."
confunde:
  - [k-medias, "K medias junta casos cercanos y sirve para números. Aquí se trabaja con categorías, y cada persona tiene una probabilidad en lugar de un grupo fijo."]
  - [factorial, "En el factorial, lo que no se ve es un número: más o menos confianza. Aquí es un tipo: digital o no digital."]
---
## Notación
Una encuesta inventada pregunta tres cosas de sí o no: si la persona usa el banco por internet, si compra en línea y si hace trámites en línea.

- $Y_j$ | **La respuesta a la pregunta $j$:** 1 es sí y 0 es no. |
- $y$ | **Lo que contestó una persona** en las tres preguntas. | $1,1,0$
- $K$ | **Cuántas clases** hay. | $2$
- $k$ | **El número de la clase** de la que se habla. | $1$ es digital
- $J$ | **Cuántas preguntas** hay. | $3$
- $\pi_k$ | **El tamaño de la clase $k$:** qué parte de la gente es de ese tipo. | $0.4$ y $0.6$
- $p_{jk}$ | **La probabilidad de decir sí** a la pregunta $j$ en la clase $k$. |

| | Tamaño | Banco | Compra | Trámites |
|:--|--:|--:|--:|--:|
| Clase 1, "digital" | 0.4 | 0.9 | 0.8 | 0.7 |
| Clase 2, "presencial" | 0.6 | 0.2 | 0.1 | 0.3 |

Los nombres los pone quien analiza.

### Símbolos de fichas anteriores
- $P(A\mid B)$ | **La probabilidad de $A$ si se sabe que $B$ ocurrió.** |
- $\operatorname{Cov}$ | **La covarianza.** |
- $\prod$ | **Un producto** de varios números, como $\sum$ es una suma. |

## Definición y supuestos
Cada persona es de una sola clase y no se sabe de cuál. El modelo supone que:
1. **Dentro de una clase, las respuestas son independientes.** Saber que alguien usa el banco no dice nada más si ya se sabe que es digital.
1. Todas las personas de una clase tienen las mismas probabilidades.
1. El número de clases $K$ se elige aparte, probando varios.

## Teorema
### a. De qué clase es una persona
:::anota
$$P(\n{1}{k}\mid y)=\frac{\n{2}{\pi_k\,P(y\mid k)}}{\n{3}{\sum_h\pi_h\,P(y\mid h)}}$$
1 abajo | ser de la clase $k$
2 arriba | ser de esa clase y contestar así
3 abajo | contestar así, sea de la clase que sea
:::
### b. Por qué las respuestas van juntas
Con dos clases,
:::anota
$$\operatorname{Cov}(Y_i,Y_j)=\n{1}{\pi_1\pi_2}\,\n{2}{(p_{i1}-p_{i2})}\,\n{3}{(p_{j1}-p_{j2})}$$
1 abajo | mayor si las clases son parejas
2 arriba | cuánto separa las clases una pregunta
3 abajo | cuánto las separa la otra
:::
### c. Cuántas cosas se estiman
Son $(K-1)+KJ$. Con preguntas de sí o no hay $2^J-1$ proporciones para comprobarlas. Las primeras no pueden pasar de las segundas.

## Demostración
**El plan.** (a) es la regla de Bayes. Para (b) se calcula la probabilidad de dos sí a la vez, sumando sobre las clases, y se le resta el producto de los promedios. (c) es contar.

### 1. Regla de Bayes
$P(k\mid y)=P(k\text{ y }y)/P(y)$. Arriba, ser de la clase y contestar así: $\pi_kP(y\mid k)$. Abajo se suma lo mismo sobre todas las clases. Por el supuesto 1, $P(y\mid k)$ es un producto. **Queda probado (a).**
:::usa condicional
Una probabilidad condicional es la de las dos cosas juntas, dividida entre la de lo que ya se sabe.
:::
:::cuenta Alguien que contestó sí, sí, no
Clase 1: $0.4\cdot0.9\cdot0.8\cdot0.3=0.0864$. Clase 2: $0.6\cdot0.2\cdot0.1\cdot0.7=0.0084$. La primera es $0.0864/0.0948=91\,\%$.
:::
### 2. Los promedios y el producto
Dentro de una clase, $E(Y_iY_j)=p_{ik}p_{jk}$, por independencia. En toda la población se promedia con los tamaños. Entonces
:::anota
$$\operatorname{Cov}=\n{1}{\pi_1p_{i1}p_{j1}+\pi_2p_{i2}p_{j2}}-\n{2}{(\pi_1p_{i1}+\pi_2p_{i2})(\pi_1p_{j1}+\pi_2p_{j2})}$$
1 abajo | los dos sí a la vez
2 arriba | producto de los promedios
:::
Se desarrolla y se usa $\pi_1-\pi_1^2=\pi_1\pi_2$, porque $\pi_1+\pi_2=1$. Queda $\pi_1\pi_2(p_{i1}p_{j1}+p_{i2}p_{j2}-p_{i1}p_{j2}-p_{i2}p_{j1})$, que se escribe como el producto de las dos restas. **Queda probado (b).**
:::usa covarianza a
$\operatorname{Cov}(Y_1,Y_2)=E(Y_1Y_2)-E(Y_1)E(Y_2)$.
:::
:::cuenta Banco y compra
Los dos sí a la vez: $0.4\cdot0.72+0.6\cdot0.02=0.30$. Los promedios son 0.48 y 0.38. $0.30-0.1824=0.1176$. Con la fórmula: $0.24\cdot0.7\cdot0.7=0.1176$.
:::
### 3. Contar
Los tamaños suman 1, así que se estiman $K-1$. Hay una probabilidad por pregunta y por clase: $KJ$. Con $J$ preguntas de sí o no hay $2^J$ conjuntos de respuestas y sus proporciones suman 1, así que quedan $2^J-1$ libres. **Queda probado (c).**
:::cuenta Tres preguntas y dos clases
Se estiman $1+6=7$ y hay $8-1=7$. El modelo reproduce los datos siempre y no se puede comprobar. Con cuatro preguntas se estiman 9 y hay 15.
:::

## Un ejemplo resuelto
Con el modelo de la notación, se quiere saber de qué clase es cada persona:

| Banco, compra, trámites | Probabilidad de ser digital |
|:--|--:|
| sí, sí, sí | 0.98 |
| sí, sí, no | 0.91 |
| sí, no, no | 0.22 |
| no, no, no | 0.01 |

:::anota
$$\frac{\n{1}{0.4\cdot0.9\cdot0.2\cdot0.3}}{0.0216+\n{2}{0.6\cdot0.2\cdot0.9\cdot0.7}}=\frac{0.0216}{0.0972}=\n{3}{0.22}$$
1 arriba | digital, y contesta sí, no, no
2 abajo | presencial, y contesta lo mismo
3 arriba | probablemente es presencial
:::
Quien solo usa el banco no es digital. **Una suma de respuestas** le daría un punto de tres. Las clases aprovechan que las preguntas separan distinto.

**Cuántas clases.** Se ajustan modelos con 1, 2, 3 y más clases, y se comparan con el [[criterios|BIC]]. También se mira si las clases se distinguen, si son de un tamaño útil (al menos 50 personas) y si se pueden explicar.

## Problemas
### De qué clase es
Hay 40 % de personas digitales, que dicen sí a tres preguntas con probabilidad 0.9, 0.8 y 0.7. El resto, con 0.2, 0.1 y 0.3. Alguien contesta no, no, sí. ¿Qué probabilidad tiene de ser digital?
:::respuesta 0.041 0.002
Correcto.
:::
:::si 0.4
Ese es el tamaño de la clase, antes de ver las respuestas.
:::
:::si 0.0056
Eso es ser digital y contestar así. Falta dividir entre todas las maneras de contestar así.
:::
:::pista
Digital: $0.4\cdot0.1\cdot0.2\cdot0.7$. Presencial: $0.6\cdot0.8\cdot0.9\cdot0.3$.
:::
:::solución
$0.0056/(0.0056+0.1296)=0.041$.
:::
### Cantidades por estimar
Con 6 preguntas de sí o no y 3 clases, ¿cuántas cantidades se estiman?
:::respuesta 20
Correcto. Hay 63 proporciones para comprobarlas.
:::
:::si 18
Esas son las probabilidades de cada pregunta. Faltan los tamaños.
:::
:::si 21
Sumaste tres tamaños. El tercero es lo que falta para 1.
:::
:::pista
$(K-1)+KJ$.
:::
:::solución
$2+18=20$.
:::
### Covarianza que explican las clases
Dos clases del mismo tamaño. En una pregunta, sus probabilidades de sí difieren en 0.6. En otra, en 0.4. ¿Qué covarianza espera el modelo entre las dos preguntas?
:::respuesta 0.06
Correcto.
:::
:::si 0.24
Falta multiplicar por los tamaños, 0.5 por 0.5.
:::
:::si 0.12
Multiplicaste por un solo tamaño. Van los dos.
:::
:::pista
$0.25\cdot0.6\cdot0.4$.
:::
:::solución
$0.5\cdot0.5\cdot0.6\cdot0.4=0.06$.
:::
### Clases en fila
Un análisis encuentra cuatro clases: las que dicen sí a casi nada, a algo, a bastante y a casi todo, con las preguntas siempre en el mismo orden. ¿Qué conviene pensar?
:::opciones
- Que no hay tipos: hay más y menos de una sola cosa :: Correcto. El método parte en pedazos algo continuo. Un puntaje lo cuenta mejor.
- Que hay cuatro tipos de personas bien definidos :: Los tipos se distinguen por el perfil. Aquí todos tienen el mismo, más alto o más bajo.
- Que faltan clases :: Con más clases saldrían más pedazos de lo mismo.
:::
:::pista
Dibuja las cuatro líneas. ¿Se cruzan?
:::
:::solución
Si las líneas son paralelas, se usa un puntaje o un [[respuesta-item|modelo de respuesta al ítem]]. Las clases sirven cuando los perfiles se cruzan.
:::
### Una pregunta que no separa
Demuestra que si una pregunta tiene la misma probabilidad de sí en las dos clases, no tiene covarianza con ninguna otra, y que tampoco cambia la probabilidad de ser de cada clase.
:::pista
Mira qué factor se hace cero en (b), y qué factor se cancela en (a).
:::
:::solución
En (b), $p_{i1}-p_{i2}=0$, así que la covarianza es cero con cualquier otra pregunta. En (a), la probabilidad de esa respuesta es la misma en las dos clases: multiplica a todos los términos, arriba y abajo, y se cancela. Conviene sacarla del análisis.
:::

## Cuándo no vale
- **Siempre encuentra clases,** las haya o no. Se comprueba con otra muestra o con otra mitad de los datos.
- **Si dos preguntas dicen casi lo mismo,** se rompe la independencia dentro de la clase, y aparece una clase de más para taparlo.
- **Asignar a cada persona su clase más probable** y seguir como si fuera un dato pierde la duda. Hay métodos de tres pasos que la conservan.
- **Con menos de 300 personas** los resultados cambian mucho de una muestra a otra. Y se prueba con varios puntos de partida, porque el cálculo puede quedarse en una solución mala.

## En R
```r
tam <- c(.4, .6); p <- rbind(c(.9, .8, .7), c(.2, .1, .3))
clase <- function(y) { l <- tam * apply(p, 1, function(q) prod(q^y * (1 - q)^(1 - y))); l / sum(l) }
round(sapply(list(c(1,1,1), c(1,1,0), c(1,0,0), c(0,0,0)), clase)[1, ], 2)   # 0.98, 0.91, 0.22 y 0.01
# Con datos (1 = no, 2 = sí):
# library(poLCA); m <- poLCA(cbind(banco, compra, tramites, correo) ~ 1, d, nclass = 2, nrep = 20); m$bic
```

## Para el informe
"Las respuestas se describen bien con tres perfiles: digital (31 %), mixto (24 %) y presencial (45 %). El número de perfiles se eligió con el BIC y se repitió en dos mitades de la muestra, con resultados parecidos."

## Dónde leerlo
- <a href="https://osctr.ouhsc.edu/sites/default/files/2025-07/What_is_LCA.pdf" target="_blank" rel="noreferrer">Una introducción corta de la Universidad de Oklahoma</a>, en inglés, con los tropiezos más comunes.
- <a href="https://stats.oarc.ucla.edu/mplus/dae/latent-class-analysis/" target="_blank" rel="noreferrer">El ejemplo de UCLA</a> separa tres tipos de bebedores con nueve preguntas y muestra cómo se elige el número de clases.

## Explícalo sin mirar
1. Qué supone el modelo dentro de cada clase.
1. Por qué dos respuestas van juntas aunque dentro de cada clase no tengan relación.
1. Cómo se calcula de qué clase es una persona.
1. Qué indica que las líneas de las clases sean paralelas.
:::modelo Por qué dos respuestas van juntas aunque dentro de cada clase no tengan relación.
Porque la clase empuja las dos. En la clase digital casi todos usan el banco y casi todos compran en línea; en la otra, casi nadie hace ninguna de las dos. Al mezclar los dos grupos, quien hace una cosa suele hacer la otra. Dentro de cada grupo, saber una no agrega nada sobre la otra.
- La clase cambia la probabilidad de las dos respuestas.
- Al mezclar clases aparece la relación.
- Dentro de una clase, las respuestas son independientes.
falta | Decir que una respuesta causa la otra.
:::
