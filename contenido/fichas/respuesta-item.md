---
en: item response theory, Rasch model, 2PL, 3PL
simbolos: ["θ", "b_j"]
alias: [teoría de respuesta al ítem, TRI, IRT, modelo de Rasch, Rasch, modelo de dos parámetros, dificultad del ítem, función de información, curva característica]
preguntas: ["¿Cómo se comparan alumnos que respondieron preguntas distintas?", "¿Qué es el modelo de Rasch?"]
respuesta: "Pone a personas y preguntas en la misma escala. Acertar depende de la distancia entre lo que la persona sabe y lo difícil que es la pregunta."
formula: |
  $$\ln\frac{p_{ij}}{1-p_{ij}}=\n{1}{\theta_i}-\n{2}{b_j}$$
  1 arriba | la habilidad de la persona $i$
  2 abajo | la dificultad de la pregunta $j$
  lee | el logaritmo de los momios de acertar es la habilidad de la persona menos la dificultad de la pregunta.
figura: respuesta-item
apuesta:
  p: "Dos alumnos responden las mismas 20 preguntas y aciertan 12 cada uno, pero no las mismas. Según el modelo de Rasch, ¿quién sabe más?"
  o: ["Los dos igual", "El que acertó las difíciles", "El que acertó las fáciles"]
  x: "En este modelo, el total de aciertos contiene toda la información sobre la habilidad. Cuáles acertó no agrega nada."
confunde:
  - [analisis-items, "La dificultad clásica es la parte que acierta, y cambia con el grupo. Aquí la dificultad es un punto de la escala y no depende de quién respondió, si el modelo se cumple."]
  - [si-no, "Es una regresión logística en la que nadie midió la $x$: la habilidad también se estima."]
---
## Notación
Una prueba de cinco preguntas, con dificultades inventadas.
- $\theta_i$ | **La habilidad** de la persona $i$. Se lee "theta". No se observa. | $0$ es el promedio
- $\theta_A$, $\theta_B$ | **Las habilidades** de dos personas, Ana y Beto. | separadas por $1$
- $b_j$ | **La dificultad** de la pregunta $j$, en la misma escala. | $-1.5,-0.5,0,0.5,1.5$
- $p_{ij}$ | **La probabilidad** de que la persona $i$ acierte la pregunta $j$. | $0.5$ si $\theta_i=b_j$
- $R$ | **El total de aciertos** de una persona. | $3$
- $I(\theta)$ | **La información:** cuánto precisa la prueba a alguien con esa habilidad. | $0.98$
- $a_j$ | **La discriminación** de la pregunta, en el modelo de dos parámetros. | $1$ en Rasch

### Símbolos de fichas anteriores
- $\ln\frac p{1-p}$ | **El logaritmo de los momios.** |
- $\text{EE}$ | **El error estándar.** | $1.01$
- $\ell$ | **El logaritmo de la verosimilitud.** |

## Definición y supuestos
Despejando la probabilidad queda una curva en forma de S:
:::anota
$$p_{ij}=\frac{1}{1+e^{-(\n{1}{\theta_i-b_j})}}$$
1 abajo | la distancia entre la persona y la pregunta
:::

Se supone que:
1. **La prueba mide una sola cosa.** Si mezcla lectura y cálculo, un solo $\theta$ no alcanza.
1. **Con la misma habilidad, acertar una pregunta no ayuda a acertar otra.** Falla cuando varias preguntas dependen de un mismo texto.
1. **Todas discriminan igual.** Es lo propio de Rasch.

Hay dos versiones que piden menos:
- **Dos parámetros:** se multiplica por $a_j$, y hay preguntas que separan mejor que otras.
- **Tres parámetros:** se agrega un piso $c_j$, por ejemplo 0.25, para quienes adivinan.

## Teorema
### a. Comparar personas sin mirar la pregunta
:::anota
$$\frac{\text{momios de Ana}}{\text{momios de Beto}}=e^{\theta_A-\theta_B}\n{1}{\ \text{en cualquier pregunta}}$$
1 abajo | la dificultad no aparece
:::
### b. El total de aciertos lo dice todo
:::anota
$$P(\text{cuáles acertó}\mid R)\ \n{1}{\text{no depende de }\theta}$$
1 abajo | saber cuáles no agrega nada sobre la habilidad
:::
### c. Error de la habilidad
:::anota
$$\text{EE}(\hat\theta)\approx\frac1{\sqrt{I(\theta)}},\qquad I(\theta)=\sum_j\n{1}{p_j(1-p_j)}$$
1 abajo | es máximo cuando la dificultad iguala a la habilidad
:::

## Demostración
**El plan.** (a) es una resta en la que la dificultad se cancela. (b) se ve con la probabilidad de un patrón completo: la habilidad solo aparece multiplicada por el total. (c) sale de la curvatura de la verosimilitud.

### 1. Resta de dos personas
:::anota
$$(\theta_A-\n{1}{b_j})-(\theta_B-\n{1}{b_j})=\theta_A-\theta_B$$
1 abajo | la misma pregunta: se cancela
:::

La resta de dos logaritmos de momios es el logaritmo de su razón. **Queda probado (a).** Con $a_j$ distintos no se cancelaría.
:::usa log
Restar logaritmos es dividir.
:::
:::cuenta Dos alumnos separados por 1
$e^1=2.72$: en cualquier pregunta, los momios de Ana son 2.72 veces los de Beto.
:::
### 2. Probabilidad de un patrón
Se multiplican las probabilidades de cada respuesta. Con $x_j=1$ si acierta y 0 si falla:
:::anota
$$P(x_1,\dots,x_k)=\frac{e^{\n{1}{\theta R}}\cdot\n{2}{e^{-\sum x_jb_j}}}{\prod(1+e^{\theta-b_j})}$$
1 arriba | la habilidad solo ve el total
2 abajo | lo que cambia según cuáles acertó
:::

Al comparar dos patrones con el mismo $R$, el factor $e^{\theta R}$ y el denominador son iguales y se van. Queda solo la dificultad. **Queda probado (b).**
:::usa condicional
Dividir entre la probabilidad de $R$ quita lo que tienen en común todos los patrones con ese total.
:::
:::cuenta Una de dos
Dificultades 0 y 1, un solo acierto: que sea la fácil tiene probabilidad $\frac1{1+e^{-1}}=0.73$, para cualquier habilidad.
:::
### 3. Curvatura
El logaritmo de esa probabilidad se deriva en $\theta$:
:::anota
$$\ell'(\theta)=\n{1}{R}-\sum p_j\qquad-\ell''(\theta)=\n{2}{\sum p_j(1-p_j)}$$
1 arriba | se estima igualando los aciertos esperados al total
2 abajo | cuanto más curva, más precisa
:::

La varianza de la estimación es aproximadamente uno entre esa curvatura. **Queda probado (c).**
:::usa verosimilitud
La segunda derivada en el máximo dice cuánto se conoce el valor.
:::
:::cuenta Las cinco preguntas, con habilidad 0
Las probabilidades son 0.82, 0.62, 0.50, 0.38 y 0.18. $I=0.15+0.23+0.25+0.23+0.15=1.02$, y el error, 0.99.
:::

## Un ejemplo resuelto
Una alumna acierta 3 de las 5 preguntas. Se busca la habilidad en la que se esperan 3 aciertos:

| Aciertos | Habilidad estimada | Error |
|--:|--:|--:|
| 1 | −1.66 | 1.20 |
| 2 | −0.50 | 1.01 |
| 3 | 0.50 | 1.01 |
| 4 | 1.66 | 1.20 |

Le corresponde 0.50. El intervalo $0.50\pm1.96\cdot1.01$ va de −1.5 a 2.5: con cinco preguntas casi no se sabe nada de una persona. Para un promedio de mil alumnos, en cambio, puede alcanzar.

**Para qué sirve de verdad.** Si otro grupo responde otra prueba con algunas preguntas en común, esas preguntas ponen las dos pruebas en la misma escala. Así una evaluación nacional reparte cuadernillos distintos y compara a todos, y compara un año con otro.

## Problemas
### Probabilidad de acertar
La habilidad de una persona es 1 y la dificultad de la pregunta, 0. ¿Cuál es la probabilidad de que acierte, según Rasch?
:::respuesta 0.731
Correcto.
:::
:::si 0.5
Eso pasa cuando la habilidad y la dificultad son iguales.
:::
:::si 2.72
Esos son los momios. Falta pasarlos a probabilidad.
:::
:::pista
$1/(1+e^{-1})$.
:::
:::solución
Los momios son $e^1=2.72$ y la probabilidad, $2.72/3.72=0.731$.
:::
### Error de una prueba a la medida
Una prueba tiene 20 preguntas y, para cierta persona, todas tienen probabilidad 0.5 de acierto. ¿Cuál es el error estándar de su habilidad?
:::respuesta 0.447
Correcto.
:::
:::si 0.2
Falta la raíz.
:::
:::si 0.224
Usaste $1/\sqrt{20}$. Cada pregunta informa 0.25, no 1.
:::
:::pista
$I=20\cdot0.25$.
:::
:::solución
$1/\sqrt5=0.447$. Es el mejor caso: si las preguntas fueran muy fáciles o muy difíciles para ella, el error sería mayor.
:::
### Prueba demasiado difícil
Una prueba pensada para sexto grado se toma en tercero. Casi todos aciertan menos de lo que se logra al azar. ¿Qué se puede concluir de esos alumnos?
:::opciones
- Casi nada: la prueba no tiene información a ese nivel :: Correcto. Todas las dificultades están lejos de su habilidad y $p(1-p)$ es casi cero.
- Que su habilidad es muy baja, con precisión :: Se sabe que está debajo de la prueba. No se sabe cuánto.
- Que hay que sumar puntos a todos :: Sumar una constante no agrega información.
:::
:::pista
¿Cuánto vale $p(1-p)$ cuando $p$ es casi cero?
:::
:::solución
Se agregan preguntas fáciles, o se usa una prueba que se adapta: si acierta, la siguiente es más difícil. Llega a la misma precisión con menos preguntas.
:::
### Todo correcto
Un alumno acierta las 20 preguntas. ¿Qué habilidad le da la máxima verosimilitud?
:::opciones
- No tiene: crece sin límite :: Correcto. Con cualquier habilidad, una mayor explica mejor un puntaje perfecto.
- La dificultad de la pregunta más difícil :: Ahí la probabilidad de acertar esa pregunta es 0.5. Con más habilidad, el puntaje perfecto es más probable.
- El promedio más dos desviaciones :: Eso supone algo sobre la población, que no está en sus respuestas.
:::
:::pista
¿Dónde se cumple $\sum p_j=20$?
:::
:::solución
Los programas agregan la distribución de la población y dan un valor finito. Ese valor está corrido hacia el promedio, y por eso las evaluaciones grandes usan otro método para describir grupos.
:::
### Total de aciertos con dos parámetros
Muestra que, en el modelo de dos parámetros, lo que importa es $\sum a_jx_j$ y no el total de aciertos.
:::pista
Escribe $a_j(\theta-b_j)$ en la probabilidad de un patrón.
:::
:::solución
En el numerador queda $e^{\sum x_ja_j(\theta-b_j)}=e^{\theta\sum a_jx_j}\cdot e^{-\sum x_ja_jb_j}$. La habilidad aparece multiplicada por $\sum a_jx_j$: un puntaje en que cada acierto pesa según su discriminación.

Dos personas con el mismo total pueden tener habilidades distintas. Es más preciso, y más difícil de explicar a un alumno que pregunta por qué sacó menos.
:::

## Cuándo no vale
- **Con pocos casos.** Rasch se puede usar con unas 200 personas. Con dos parámetros hacen falta más de 500, y con tres, miles.
- **Si la prueba mide varias cosas,** se separa antes con un [[factorial|análisis factorial]].
- **Si una pregunta funciona distinto en un grupo,** la escala no es la misma para todos: [[item-sesgado|funcionamiento diferencial]].
- **Para diez preguntas de una encuesta corta,** el total de aciertos dice casi lo mismo.
- **Si la prueba se toma en computadora,** el modelo permite elegir cada pregunta según la persona: [[prueba-adaptativa]].

## En R
```r
b <- c(-1.5, -0.5, 0, 0.5, 1.5); p <- function(t) plogis(t - b)
round(p(0), 2)                                              # 0.82 0.62 0.50 0.38 0.18
hab <- function(R) uniroot(function(t) sum(p(t)) - R, c(-9, 9))$root
round(sapply(1:4, hab), 2)                                  # -1.66 -0.50 0.50 1.66
1 / sqrt(sum(p(0.5) * (1 - p(0.5))))                        # 1.01
# con datos: mirt::mirt(R, 1, itemtype = "Rasch")
```

## Para el informe
"Los puntajes se calcularon con un modelo de Rasch. Doce preguntas comunes permiten comparar los dos años en la misma escala. El promedio subió 0.15 desviaciones estándar."

## Dónde leerlo
Un <a href="https://www.stat.cmu.edu/~brian/PIER-methods/For%202013-02-28/Readings/Interactive%20pdf%20on%20Item%20Response%20Theory.pdf" target="_blank" rel="noreferrer">texto de la Universidad Carnegie Mellon</a>, en inglés, con las tres versiones y la función de información. Más corto, el de <a href="https://web.pdx.edu/~newsomj/pmclass/item%20response%20theory%20and%20rasch%20models.pdf" target="_blank" rel="noreferrer">Jason Newsom</a>.

## Explícalo sin mirar
1. Qué quiere decir que personas y preguntas estén en la misma escala.
1. Por qué en Rasch basta el total de aciertos.
1. Cuándo informa más una pregunta.
1. Cómo se comparan dos pruebas distintas.
:::modelo Cuándo informa más una pregunta.
Una pregunta informa más cuando es difícil adivinar si la persona la va a acertar, es decir, cuando la probabilidad es cercana a la mitad. Si es muy fácil para ella, ya sabía que acertaría. Si es muy difícil, ya sabía que fallaría. Por eso conviene que la dificultad esté cerca de la habilidad, y una prueba para un grupo muy variado necesita preguntas de todos los niveles.
- El mejor caso es una probabilidad de un medio.
- Una respuesta que ya se esperaba no enseña nada.
- La dificultad debe parecerse a la habilidad.
falta | Decir que las más difíciles son siempre las que más informan.
:::
