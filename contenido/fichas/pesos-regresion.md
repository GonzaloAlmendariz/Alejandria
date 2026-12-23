---
en: weighted regression, survey weights in regression
simbolos: [B]
alias: [regresión ponderada, ponderar una regresión, svyglm, pesos en regresión, weighted least squares, wls, regresión con factores de expansión, solon haider wooldridge, coeficiente censal]
preguntas: ["¿Debo usar los pesos en una regresión?", "¿Por qué cambia el coeficiente al ponderar?"]
respuesta: "Con pesos estimas la recta que saldría de un censo. Sin pesos, la de tu muestra. Si difieren mucho, el efecto cambia entre grupos."
formula: 'b_w=\frac{\sum w_i(x_i-\bar x_w)y_i}{\sum w_i(x_i-\bar x_w)^2}'
figura: pesos-regresion
calculadora: pesos-regresion
apuesta:
  p: "En el norte, 800 hogares, el efecto es 1. En el sur, 200 hogares, es 3. ¿Qué da una regresión con los mil hogares, sin que falte nadie?"
  o: ["Puede dar 2, según cuánto varíe x en cada zona", "1.4, el promedio de los hogares", "2, siempre"]
  x: "La regresión da más peso a la zona donde x varía más. Si en el sur varía el doble, sale 2.0 aun con un censo."
confunde:
  - [peso, "El peso corrige a quién entrevistaste. No convierte un coeficiente en el efecto promedio."]
  - [robusto, "Ponderar cambia el coeficiente. El error robusto no lo toca."]
---
## Notación
- $w_i$ | **El peso de la persona $i$.** A cuántas representa. |
- $\bar x_w$ | **El promedio ponderado de $x$.** |
- $b_w$ | **La pendiente ponderada.** | $2.0$
- $B$ | **La pendiente censal.** La que saldría con toda la población. | $2.0$
- $N_g,\;\beta_g$ | **Tamaño y pendiente de la zona $g$.** | $800,200$ y $1,3$
- $V_g$ | **La varianza de $x$ dentro de la zona.** | $1$ y $4$

## Definición y supuestos
La recta ponderada hace mínima $\sum w_i(y_i-a-bx_i)^2$. Es la recta de siempre, con cada persona repetida $w_i$ veces.

Se supone que los pesos expanden bien: $E\bigl(\sum_{\mathcal S}w_iq_i\bigr)=\sum_{\mathcal U}q_i$ para cualquier $q$. En (c) se agrega un modelo: el promedio de $Y$ dado $x$ es una recta, la misma para todos.

## Teorema
### a. Lo que estima
$b_w$ es un cociente de dos totales estimados, y apunta a
$$B=\frac{\sum_{\mathcal U}(x_i-\bar x_{\mathcal U})y_i}{\sum_{\mathcal U}(x_i-\bar x_{\mathcal U})^2}$$
### b. Qué mezcla
Si el modelo controla por zona,
$$B=\frac{\sum_gN_gV_g\,\beta_g}{\sum_gN_gV_g}$$
No es el efecto promedio, $\sum_g\tfrac{N_g}N\beta_g$, salvo que $V_g$ o $\beta_g$ sean iguales.
### c. Cuándo el peso sobra
Si la recta es la misma para todos y la probabilidad de entrar depende solo de $x$, la pendiente **sin** pesos también es insesgada, y suele ser más precisa.

## Demostración
### 1. Una recta hecha de totales
Abre las sumas. Arriba queda $\sum w_ix_iy_i-\dfrac{\sum w_ix_i\sum w_iy_i}{\sum w_i}$, y abajo lo mismo con $x$ en vez de $y$. Son totales ponderados. Cada uno estima sin sesgo su total en la población, y con esos totales se arma $B$. **Queda probado (a).** Como hay un cociente, es insesgado solo de forma aproximada, igual que el promedio ponderado.
:::usa peso
Cada persona cuenta por $w_i$, y las sumas estiman totales.
:::
### 2. Mezclar zonas
Controlar por zona es restar a cada quien el promedio de la suya. Dentro de la zona $g$,
$$\sum_{i\in g}\tilde x_iy_i=\beta_g\sum_{i\in g}\tilde x_i^2=\beta_g\,N_gV_g$$
Suma las zonas arriba y abajo. **Queda probado (b).**
:::usa residuos
$\hat\beta=\sum\tilde x_iy_i/\sum\tilde x_i^2$, con $\tilde x$ medida desde el promedio del grupo.
:::
:::cuenta Norte y sur
$\dfrac{800\cdot1\cdot1+200\cdot4\cdot3}{800\cdot1+200\cdot4}=\dfrac{3200}{1600}=2.0$. El efecto promedio de los hogares es $0.8\cdot1+0.2\cdot3=1.4$.
:::
### 3. Si entrar depende solo de $x$
Escribe $Y_i=\alpha+\beta x_i+\varepsilon_i$ con $E(\varepsilon_i\mid x_i)=0$. Entre quienes entraron, $E(\varepsilon_i\mid x_i,\text{entró})$ sigue siendo cero, porque a igual $x$ entrar fue al azar respecto de $\varepsilon$. Entonces $E(b)=\beta$ sin pesos. **Queda probado (c).** Los pesos desiguales solo agregan variación.
:::usa desiguales
Lo que cuestan los pesos que varían sin necesidad.
:::
:::nota Si entrar depende de $y$
Falla el paso: quienes entran con un $x$ dado son los de $\varepsilon$ alto o bajo. Ahí hacen falta los pesos.
:::

## Un ejemplo resuelto
La encuesta toma 50 hogares de cada zona, aunque el norte tiene 800 y el sur 200.

| Qué calculas | Resultado |
|---|---|
| Efecto promedio de los 1000 hogares | 1.4 |
| Regresión con los 1000, o con la muestra ponderada | 2.0 |
| Regresión con la muestra sin ponderar | 2.6 |

**Sin ponderar:** $\dfrac{50\cdot1\cdot1+50\cdot4\cdot3}{50\cdot1+50\cdot4}=\dfrac{650}{250}=2.6$. El sur cuenta de más por dos motivos: lo entrevistaste de más y su $x$ varía más.

**Ponderar quita el primero.** El segundo es propio de la regresión.

**Para el 1.4** hay que preguntar por él: deja que el efecto cambie por zona, con una interacción, y promedia los dos efectos con 0.8 y 0.2.

## Problemas
### Otra varianza
Si en el sur $x$ variara igual que en el norte ($V=1$ en los dos), ¿cuánto daría la regresión ponderada?
:::respuesta 1.4
Correcto. Con varianzas iguales sí coincide con el efecto promedio.
:::
:::si 2
Eso pasa con $V=4$ en el sur.
:::
:::pista
En (b), los $V_g$ se cancelan.
:::
:::solución
$(800+600)/1000=1.4$.
:::
### Sin pesos
Mismo caso, con 50 hogares por zona y varianzas iguales. ¿Cuánto da sin ponderar?
:::respuesta 2
Correcto: el punto medio entre 1 y 3.
:::
:::si 1.4
Ese es el ponderado. Aquí cada zona tiene 50.
:::
:::pista
Cada zona cuenta la mitad.
:::
:::solución
$(50\cdot1+50\cdot3)/100=2$.
:::
### ¿Hace falta el peso?
Entrevistaste de más a las zonas rurales. Tu regresión incluye la variable rural y crees que el efecto es el mismo en todas partes. ¿Qué haces?
:::opciones
- Reporto las dos, con y sin peso, y si se parecen elijo la más precisa :: Correcto. Si difieren mucho, el supuesto de un solo efecto está en duda.
- Sin peso, y no lo menciono :: Tu supuesto puede fallar, y comparar cuesta poco.
- Siempre con peso, porque la muestra lo trae :: Es una opción prudente para describir a la población. Aquí podría costar precisión sin dar nada.
:::
:::pista
¿Qué dice (c), y qué supone?
:::
:::solución
La primera. Muchos equipos usan siempre el peso porque nadie está seguro de conocer todo el diseño. También es una postura defendible.
:::
### Eligieron por el resultado
Un estudio entrevista de más a hogares pobres para tener suficientes, y estudia qué se asocia con la pobreza. ¿Se puede ir sin pesos?
:::opciones
- No, entrar dependió del resultado :: Correcto. Es la situación donde ponderar importa más.
- Sí, si controlo por muchas variables :: Ningún control arregla haber elegido por $y$.
- Sí, la pendiente no se altera nunca :: Entre los que entraron con un mismo $x$ hay demasiados pobres.
:::
:::pista
¿La probabilidad de entrar depende de $x$ o de $y$?
:::
:::solución
La primera.
:::
### Repetir personas
Demuestra que si los pesos son enteros, la recta ponderada es la recta común de una base donde cada persona aparece $w_i$ veces. ¿Por qué entonces no conviene hacerlo así en la práctica?
:::pista
Compara la suma de errores en las dos bases.
:::
:::solución
$\sum w_ie_i^2$ es la suma de $e_i^2$ con cada persona repetida: la misma función, el mismo mínimo. Pero el programa creería que hay $\sum w_i$ entrevistas y daría un error estándar ridículo. La pendiente es correcta y el error, no.
:::

## Cuándo no vale
- **El peso de la encuesta no es el "weights" de cualquier función.** En `lm` se interpreta como precisión, y los errores salen mal. Usa `svyglm`.
- **Un coeficiente ponderado describe a la población. No por eso es causal.**
- **Con pesos muy desiguales,** pocos casos deciden la recta. Mira cuáles.

## En R
```r
library(survey)
d <- svydesign(ids = ~manzana, strata = ~zona, weights = ~w, data = base)
m <- svyglm(y ~ x + zona, design = d)            # la recta del censo

s <- svyglm(y ~ x * zona, design = d)            # un efecto por zona
sum(c(0.8, 0.2) * c(1, 3))                       # 1.4: promedio de los hogares
(800 * 1 * 1 + 200 * 4 * 3) / (800 + 800)        # 2.0: lo que da la regresión
```

## Para el informe
"Los coeficientes se estimaron con los pesos de la encuesta y describen la relación en la población. Sin pesos, el coeficiente principal pasa de 2.0 a 2.6."

## De vuelta a Lohr
- @lohr(11.2) define la recta de la población y la estima con los pesos.
- @lohr(11.4) discute si conviene usarlos.
- Solon, Haider y Wooldridge ordenan <a href="https://www.nber.org/papers/w18859" target="_blank" rel="noreferrer">para qué se pondera</a>, en inglés.

## Explícalo sin mirar
1. Qué recta estima la regresión ponderada.
1. Por qué ni con un censo sale el efecto promedio.
1. Cuándo el peso sobra y cuándo es indispensable.
1. Qué harías si con pesos y sin pesos te salen números muy distintos.
