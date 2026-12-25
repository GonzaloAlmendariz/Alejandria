---
en: weighted regression, survey weights in regression
simbolos: [B]
alias: [regresión ponderada, ponderar una regresión, svyglm, pesos en regresión, weighted least squares, wls, regresión con factores de expansión, solon haider wooldridge, coeficiente censal]
preguntas: ["¿Debo usar los pesos en una regresión?", "¿Por qué cambia el coeficiente al ponderar?"]
respuesta: "Con pesos estimas la recta que saldría de un censo. Sin pesos, la de tu muestra. Si difieren mucho, el efecto cambia entre grupos."
formula: |
  $$b_w=\frac{\sum \n{1}{w_i}(x_i-\bar x_w)y_i}{\n{2}{\sum w_i(x_i-\bar x_w)^2}}$$
  1 arriba | a cuántas personas representa
  2 abajo | cuánto varía $x$, contando a cada quien por su peso
  lee | la pendiente de siempre, con cada persona contada tantas veces como diga su peso.
figura: pesos-regresion
calculadora: pesos-regresion
apuesta:
  p: "En el norte, 800 hogares, el efecto es 1. En el sur, 200 hogares, es 3. ¿Qué da una regresión con los mil hogares, sin que falte nadie?"
  o: ["Puede dar 2, según cuánto varíe x en cada zona", "1.4, el promedio de los hogares", "2, siempre"]
  x: "La regresión da más peso a la zona donde x varía más. Si en el sur varía el doble, sale 2.0 aun con un censo."
confunde:
  - [peso, "**\"Con pesos, el coeficiente es el efecto promedio de la población.\"** Es falso. Es el de la recta que saldría de un censo, y esa recta da más importancia a las zonas donde x varía más."]
  - [robusto, "Ponderar cambia el coeficiente. El error robusto no lo cambia."]
---
## Notación
:::anota
$$\n{1}{\bar x}_{\n{2}{w}}$$
1 arriba | el promedio de $x$
2 abajo | con pesos: cada quien cuenta por los que representa
:::

- $w_i$ | **El peso de la persona $i$.** A cuántas representa. |
- $\bar x_w$ | **El promedio ponderado de $x$.** |
- $b_w$ | **La pendiente ponderada.** | $2.0$
- $B$ | **La pendiente censal.** La que saldría con toda la población. | $2.0$
- $N_g,\;\beta_g$ | **Tamaño y pendiente de la zona $g$.** | $800,200$ y $1,3$
- $V_g$ | **La varianza de $x$ dentro de la zona.** | $1$ y $4$
- $x,\;y$ | **La variable que explica y el resultado.** |
- $q_i$ | **Cualquier dato de la persona $i$.** Sirve para decir que los pesos expanden bien todo. |
- $g$ | **La zona.** | norte y sur

### Símbolos de fichas anteriores
- $\mathcal S,\;\mathcal U$ | **La muestra y la población.** |
- $\bar x_{\mathcal U}$ | **El promedio de $x$ en la población.** |
- $\tilde x_i$ | **La distancia de $x_i$ al promedio de su zona.** |
- $\varepsilon_i$ | **Lo que el modelo no explica** en la persona $i$. |
- $a,\;b$ | **La altura y la pendiente** de una recta cualquiera. |

## Definición y supuestos
La recta ponderada es la que hace más chica esta suma:
:::anota
$$\sum\n{1}{w_i}\;\n{2}{(y_i-a-bx_i)^2}$$
1 arriba | cada persona, repetida $w_i$ veces
2 abajo | lo que se aparta de la recta, al cuadrado
:::

Se supone que los pesos expanden bien, para cualquier $q$:
:::anota
$$E\Bigl(\n{1}{\sum_{\mathcal S}w_iq_i}\Bigr)=\n{2}{\sum_{\mathcal U}q_i}$$
1 arriba | tu muestra, con pesos
2 abajo | toda la población
:::

En (c) se agrega un modelo: el promedio de $Y$ dado $x$ es una recta, la misma para todos.

## Teorema
### a. Recta que se estima
$b_w$ es un cociente de dos totales estimados, y apunta a

:::anota
$$B=\frac{\n{1}{\sum_{\mathcal U}}(x_i-\bar x_{\mathcal U})y_i}{\sum_{\mathcal U}(x_i-\bar x_{\mathcal U})^2}$$
1 arriba | toda la población, como en un censo
:::

### b. Promedio de los efectos por zona
Si el modelo controla por zona,

:::anota
$$B=\frac{\sum_g\n{1}{N_gV_g}\;\n{2}{\beta_g}}{\sum_gN_gV_g}$$
1 arriba | cuántos son, por cuánto varía ahí $x$
2 arriba | el efecto en esa zona
:::

No es el efecto promedio, $\sum_g\tfrac{N_g}N\beta_g$, salvo que $V_g$ o $\beta_g$ sean iguales.
### c. Caso en que no hacen falta pesos
Si la recta es la misma para todos y la probabilidad de entrar depende solo de $x$, la pendiente **sin** pesos también es insesgada, y suele ser más precisa.

## Demostración
**El plan.** Cada parte responde algo distinto: qué recta se estima con pesos, qué promedia cuando el efecto cambia por zona y cuándo los pesos sobran. En las dos primeras se abren las sumas y se reconoce el total que hay en cada una. En la última basta ver que, con $x$ fijo, entrar en la muestra no informa sobre el error.

### 1. Recta a partir de totales
Abre las sumas. Arriba queda
:::anota
$$\n{1}{\sum w_ix_iy_i}-\frac{\n{2}{\sum w_ix_i\sum w_iy_i}}{\n{3}{\sum w_i}}$$
1 arriba | el total de $x$ por $y$
2 arriba | el total de $x$, por el total de $y$
3 abajo | cuántos son todos
:::

Y abajo, lo mismo con $x$ en vez de $y$. Son totales ponderados. Cada uno estima sin sesgo su total en la población, y con esos totales se arma $B$. **Queda probado (a).** Como hay un cociente, es insesgado solo de forma aproximada, igual que el promedio ponderado.
:::usa peso a
Cada persona cuenta por $w_i$, y las sumas estiman totales.
:::
:::cuenta Tres personas
Pesos 1, 1 y 2, $x$ de 0, 1 y 1, e $y$ de 1, 3 y 5. Arriba: $13-\tfrac{3\cdot14}4=2.5$. Abajo: $3-\tfrac{3^2}4=0.75$. La pendiente es 3.33.
:::
### 2. Mezcla de zonas
Controlar por zona es restar a cada quien el promedio de la suya. Dentro de la zona $g$,

:::anota
$$\sum_{i\in g}\tilde x_iy_i=\beta_g\sum_{i\in g}\tilde x_i^2=\n{1}{\beta_g}\;\n{2}{N_gV_g}$$
1 arriba | el efecto en la zona
2 abajo | lo que esa zona pesa en la mezcla
:::

Suma las zonas arriba y abajo. **Queda probado (b).**
:::usa residuos a
$\hat\beta=\sum\tilde x_iy_i/\sum\tilde x_i^2$, con $\tilde x$ medida desde el promedio del grupo.
:::
:::cuenta Norte y sur
$\dfrac{800\cdot1\cdot1+200\cdot4\cdot3}{800\cdot1+200\cdot4}=\dfrac{3200}{1600}=2.0$. El efecto promedio de los hogares es $0.8\cdot1+0.2\cdot3=1.4$.
:::
### 3. Selección que depende solo de $x$
Escribe $Y_i=\alpha+\beta x_i+\varepsilon_i$ con $E(\varepsilon_i\mid x_i)=0$. Entre quienes entraron,
:::anota
$$E(\n{1}{\varepsilon_i}\mid\n{2}{x_i},\,\n{3}{\text{entró}})=0$$
1 arriba | lo que la recta no explica
2 abajo | la barra se lee: entre quienes tienen este $x$
3 arriba | haber entrado no agrega información
:::
 Entonces $E(b)=\beta$ sin pesos. **Queda probado (c).** Los pesos desiguales solo agregan variación.
:::usa desiguales
El aumento de varianza por pesos desiguales.
:::
:::nota Selección que depende de $y$
Falla el paso: quienes entran con un $x$ dado son los de $\varepsilon$ alto o bajo. Ahí hacen falta los pesos.
:::

## Un ejemplo resuelto
La encuesta toma 50 hogares de cada zona, aunque el norte tiene 800 y el sur 200.

| Qué calculas | Resultado |
|---|---|
| Efecto promedio de los 1000 hogares | 1.4 |
| Regresión con los 1000, o con la muestra ponderada | 2.0 |
| Regresión con la muestra sin ponderar | 2.6 |

**Sin ponderar,** el sur cuenta de más por dos motivos:
:::anota
$$\frac{50\cdot1\cdot1+\n{1}{50}\cdot\n{2}{4}\cdot3}{50\cdot1+50\cdot4}=\frac{650}{250}=2.6$$
1 arriba | media muestra, y solo un quinto de los hogares
2 arriba | su $x$ varía cuatro veces más
:::

**Ponderar quita el primero.** El segundo es propio de la regresión.

**Para obtener 1.4,** deja que el efecto cambie por zona, con una interacción, y promedia los dos efectos.
:::anota
$$\n{1}{0.8}\cdot1+\n{2}{0.2}\cdot3=1.4$$
1 arriba | el norte: 800 de 1000
2 abajo | el sur: 200 de 1000
:::

## Problemas
### Zonas con la misma varianza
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
:::anota
$$\frac{\n{1}{800\cdot1}+\n{2}{200\cdot3}}{1000}=1.4$$
1 arriba | el norte
2 arriba | el sur, ya sin el 4
:::
:::
### Regresión sin pesos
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
### Zonas rurales sobrerrepresentadas
Entrevistaste de más a las zonas rurales. Tu regresión incluye la variable rural y crees que el efecto es el mismo en todas partes. ¿Qué haces?
:::opciones
- Reporto las dos, con y sin peso :: Correcto. Si se parecen, se elige la más precisa. Si difieren mucho, el supuesto de un solo efecto está en duda.
- Sin peso, y no lo menciono :: Tu supuesto puede fallar, y comparar cuesta poco.
- Siempre con peso, porque la muestra lo trae :: Es una opción prudente para describir a la población. Aquí podría reducir la precisión sin ninguna ventaja.
:::
:::pista
¿Qué dice (c), y qué supone?
:::
:::solución
La primera. Muchos equipos usan siempre el peso porque nadie está seguro de conocer todo el diseño. También es una postura defendible.
:::
### Estudio sobre pobreza
Un estudio entrevista de más a hogares pobres para tener suficientes, y estudia qué se asocia con la pobreza. ¿Se puede ir sin pesos?
:::opciones
- No, entrar dependió del resultado :: Correcto. Es la situación donde ponderar importa más.
- Sí, si controlo por muchas variables :: Ningún control corrige una selección hecha según $y$.
- Sí, la pendiente no se altera nunca :: Entre los que entraron con un mismo $x$ hay demasiados pobres.
:::
:::pista
¿La probabilidad de entrar depende de $x$ o de $y$?
:::
:::solución
La primera.
:::
### Base con personas repetidas
Demuestra que si los pesos son enteros, la recta ponderada es la recta común de una base donde cada persona aparece $w_i$ veces. ¿Por qué entonces no conviene hacerlo así en la práctica?
:::pista
Compara la suma de errores en las dos bases.
:::
:::solución
$\sum w_ie_i^2$ es la suma de $e_i^2$ con cada persona repetida: la misma función, el mismo mínimo. Pero el programa creería que hay $\sum w_i$ entrevistas y daría un error estándar demasiado chico. La pendiente es correcta y el error, no.
:::

## Cuándo no vale
- **El peso de la encuesta no es el "weights" de cualquier función.** En `lm` se interpreta como precisión, y los errores salen mal. Usa `svyglm`.
- **Un coeficiente ponderado describe a la población. No por eso es causal.**
- **Con pesos muy desiguales,** pocos casos deciden la recta. Mira cuáles.
- **El modelo es multinivel.** Hace falta un peso por nivel: [[pesos-niveles]].

## En R
```r
library(survey)
# datos inventados: cuatro manzanas en cada zona
hogares <- data.frame(zona = rep(c("norte", "sur"), each = 12), manzana = rep(1:8, each = 3),
  w = rep(c(40, 10), each = 12), x = c(rep(2:4, 4), rep(c(1, 3, 5), 4)),
  y = c(6, 6, 6,   5, 7, 9,    6, 7, 8,    7, 8, 9,
        8, 12, 16, 6, 14, 22,  7, 13, 19,  9, 15, 21))
d <- svydesign(ids = ~manzana, strata = ~zona, weights = ~w, data = hogares)
m <- svyglm(y ~ x + zona, design = d)            # la recta del censo
round(coef(summary(m))["x", ], 3)
coef(lm(y ~ x + zona, data = hogares))["x"]      # 2.6: sin pesos
```

:::salida R 4.3.3 y survey 4.2.1
  {1:Estimate} {2:Std. Error}    {3:t value}   {4:Pr(>|t|)}
     {1:2.000}      {2:0.289}      {3:6.928}      {4:0.002}
1 arriba | lo que cambia $y$ por cada punto de $x$, con pesos
2 abajo | el error estándar, por manzanas y estratos
3 arriba | la primera entre la segunda
4 abajo | el valor p, con 4 grados de libertad
:::

Con tu base, y un efecto distinto en cada zona:

```r
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~manzana, strata = ~zona, weights = ~w,
               nest = TRUE, data = base)
s <- svyglm(y ~ x * zona, design = d)            # un efecto por zona

sum(c(0.8, 0.2) * c(1, 3))                       # 1.4: promedio de los hogares
(800 * 1 * 1 + 200 * 4 * 3) / (800 + 800)        # 2.0: lo que da la regresión
```

## Para el informe
:::anota
"Los coeficientes se estimaron con los pesos de la encuesta y {1:describen la relación en la población}. Sin pesos, el coeficiente principal {2:pasa de 2.0 a 2.6}."
1 arriba | la recta que daría un censo
2 abajo | avisa que el efecto cambia entre zonas
:::

## De vuelta a Lohr
- @lohr(11.2) define la recta de la población y la estima con los pesos.
- @lohr(11.4) discute si conviene usarlos.
- Solon, Haider y Wooldridge ordenan <a href="https://www.nber.org/papers/w18859" target="_blank" rel="noreferrer">para qué se pondera</a>, en inglés.

## Explícalo sin mirar
1. Qué recta estima la regresión ponderada.
1. Por qué ni con un censo sale el efecto promedio.
1. Cuándo el peso no hace falta y cuándo es indispensable.
1. Qué harías si con pesos y sin pesos te salen números muy distintos.
