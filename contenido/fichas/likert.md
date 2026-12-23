---
en: ordinal regression, ordered logit, Likert scale
simbolos: ["θₖ", "P(Y≤k)"]
alias: [likert, escala likert, escala de acuerdo, logit ordenado, ordered logit, probit ordenado, modelo ordinal, variable ordinal, momios proporcionales, proportional odds, promedio de una escala, satisfacción, de 1 a 5, top two box, polr, svyolr]
preguntas: ["¿Puedo sacar el promedio de una escala de 1 a 5?", "¿Cómo analizo una pregunta de acuerdo o desacuerdo?"]
respuesta: "Las opciones tienen orden, pero nadie sabe qué distancia hay entre ellas. Muestra la distribución antes que el promedio."
formula: '\operatorname{logit}P(Y\le k)=\theta_k-\beta x'
figura: likert
calculadora: likert
apuesta:
  p: "En dos distritos la confianza promedia 3.0 de 5. ¿Opinan parecido?"
  o: ["No se puede saber con el promedio", "Sí", "Sí, si las muestras son grandes"]
  x: "Uno puede ser tibio, con casi todos en 3, y el otro estar partido entre 1 y 5."
confunde:
  - [si-no, "Es la misma logística, repetida en cada corte de la escala."]
  - [fiabilidad, "Sumar varias preguntas Likert en un índice es otro tema, y ahí el promedio funciona mejor."]
---
## Notación
- $Y$ | **La respuesta,** de 1 a 5. |
- $A$ | **La actitud.** No se ve. | un número en una recta
- $\theta_1<\dots<\theta_4$ | **Los cortes.** Dónde se pasa de una opción a la siguiente. | $-1.5,\,-0.4,\,0.6,\,2$
- $\beta$ | **Cuánto se corre la actitud** al subir $x$ en 1. | $0.8$
- $P(Y\le k)$ | **Qué parte responde $k$ o menos.** | $P(Y\le3)=0.65$
- $F(t)=\dfrac1{1+e^{-t}}$ | **La curva logística.** Su inversa es el logit. | $F(0)=0.5$

## Definición y supuestos
Se imagina que cada persona tiene una actitud $A=\beta x+\text{ruido}$, donde el ruido cumple $P(\text{ruido}\le t)=F(t)$. Responde $k$ si su actitud cae entre $\theta_{k-1}$ y $\theta_k$.

Se supone que:
1. Los cortes son **los mismos** para todos. "De acuerdo" quiere decir lo mismo en los dos grupos.
1. La dispersión del ruido es la misma en todos los grupos.

## Teorema
### a. El modelo
$$\operatorname{logit}P(Y\le k)=\theta_k-\beta x$$
### b. Momios proporcionales
Al subir $x$ en 1, los momios de responder más de $k$ se multiplican por $e^\beta$, **el mismo número en todos los cortes**.
### c. El promedio
$$E(Y)=1+\sum_{k=1}^{4}P(Y>k)$$
Bajo (1) y (2), si $\beta>0$ el promedio sube.

## Demostración
### 1. De la actitud a la respuesta
Responder $k$ o menos es tener $A\le\theta_k$, o sea, ruido $\le\theta_k-\beta x$. Su probabilidad es $F(\theta_k-\beta x)$. Aplica el logit, que deshace $F$. **Queda probado (a).**
:::usa si-no
$p=F(\eta)$ es lo mismo que $\operatorname{logit}p=\eta$.
:::
:::cuenta Con $x=0$ y $x=1$
$P(Y\le3)$ es $F(0.6)=0.65$ y $F(0.6-0.8)=0.45$. Responden 4 o 5 el 35 % y el 55 %.
:::
### 2. Los momios de estar por encima
$P(Y>k)=1-P(Y\le k)$, y cambiar $p$ por $1-p$ cambia el signo del logit: $\operatorname{logit}P(Y>k)=\beta x-\theta_k$. Al subir $x$ en 1 sube en $\beta$, para cualquier $k$. **Queda probado (b).**
### 3. Contar los escalones
$Y$ es 1 más el número de cortes que superó: $Y=1+\sum_{k=1}^4\mathbf 1(Y>k)$. Toma esperanzas. La de una indicadora es su probabilidad. Por el paso 2, con $\beta>0$ suben los cuatro sumandos, y con ellos el promedio. **Queda probado (c).**
:::usa esperanza
$E(\mathbf 1)=P$.
:::
:::nota Qué rescata esto
Si los dos grupos usan igual la escala y se dispersan igual, el promedio ordena bien. No mide distancias, pero no miente en la dirección.
:::

## Un ejemplo resuelto
**Cuando el promedio se da vuelta.** Las actitudes siguen campanas normales, con cortes en 1.5, 2.5, 3.5 y 4.5.

| Grupo | Actitud media | Desviación | Promedio de 1 a 5 | Responde 5 |
|---|---|---|---|---|
| A | 4.2 | 0.6 | 4.18 | 31 % |
| B | 4.6 | 2.0 | 4.02 | 52 % |

B tiene la actitud más alta y el promedio más bajo. Es más disperso: los de abajo bajan hasta 1, y los de arriba chocan con el techo de 5.

Un modelo ordinal común tampoco lo salva, porque supone la misma dispersión. **Las barras sí lo muestran.** Por eso van primero.

**Qué reportar.** La distribución entera, y el porcentaje que respondió 4 o 5. Después, si quieres, el promedio, comprobando que cuente la misma historia.

## Problemas
### Promedio y porcentaje
Las respuestas del 1 al 5 son 40, 5, 10, 5 y 40 %. ¿Cuánto vale el promedio?
:::respuesta 3
Correcto. Y casi nadie respondió 3.
:::
:::pista
Es simétrico.
:::
:::solución
$0.4+0.1+0.3+0.2+2=3.0$. El 45 % confía, y el 45 % desconfía.
:::
### Los momios
$\beta=0.5$. ¿Por cuánto se multiplican los momios de responder "muy de acuerdo"?
:::respuesta 1.649
Correcto. Y también los de responder 4 o 5, o 3 o más.
:::
:::si 0.5
Ese es el corrimiento de la actitud. Falta $e$ elevado a eso.
:::
:::pista
$e^{0.5}$.
:::
:::solución
$1.65$, igual en todos los cortes.
:::
### De un corte a un porcentaje
$\theta_3=0.4$ y $\beta=0.9$. ¿Qué proporción responde 4 o 5 cuando $x=1$?
:::respuesta 0.6225
Correcto.
:::
:::si 0.3775
Esa es la de quienes responden 3 o menos.
:::
:::si 0.4013
Esa es la de $x=0$.
:::
:::pista
$P(Y>3)=F(0.9-0.4)$.
:::
:::solución
$1/(1+e^{-0.5})=0.622$. Con $x=0$ era 0.401.
:::
### "No sabe"
Un 12 % marcó "no sabe". ¿Qué haces?
:::opciones
- Lo muestro aparte y digo sobre quiénes calculo lo demás :: Correcto. No es un punto de la escala, y su tamaño ya es un resultado.
- Lo pongo en 3, que es neutral :: No saber no es ser neutral.
- Lo borro sin decirlo :: Cambia el denominador y nadie se entera.
:::
:::pista
¿Está entre "en desacuerdo" y "de acuerdo"?
:::
:::solución
La primera.
:::
### El techo
Una política mejora la actitud de todos en la misma cantidad. En el distrito que ya estaba en 4.7 el promedio casi no se mueve, y en el que estaba en 3 sube medio punto. ¿Se puede decir que en el segundo funcionó mejor?
:::pista
¿Qué responde alguien que ya marcaba 5?
:::
:::solución
No con el promedio. Donde casi todos marcan 5, no hay adónde subir. Es un efecto techo de la escala. Compara la actitud del modelo, o di que la escala no alcanza a verlo.
:::

## Cuándo no vale
- **Donde no hay acuerdo.** Unos piden no promediar nunca una escala ordenada, porque puede inventar o invertir diferencias. Otros responden que el modelo ordinal también supone cosas que no se ven. Las dos posturas aceptan mostrar siempre la distribución.
- **Los momios proporcionales pueden fallar.** Un programa puede mover a los que estaban en 1 y no tocar a los de 4. Compara los cortes uno por uno.
- **Entre idiomas o culturas,** el supuesto 1 es el más frágil.

## En R
```r
prop.table(table(base$x, base$conf), 1)            # primero, las barras

library(MASS)
m <- polr(factor(conf) ~ x, data = base, Hess = TRUE)
predict(m, data.frame(x = 0:1), type = "probs")    # y no solo exp(coef(m))

library(survey)
svyolr(factor(conf) ~ x, design = d)               # con conglomerados y pesos
```

## Para el informe
"El 55 % de quienes recibieron información confía mucho o bastante (4 o 5), frente al 35 % del resto. La figura muestra la distribución completa."

## Dónde leerlo
- @lohr(11.5) es la logística de sí o no con encuestas, que es la pieza de cada corte.
- Un <a href="https://arxiv.org/pdf/2306.13538" target="_blank" rel="noreferrer">tutorial de modelos ordinales con encuestas</a>, en inglés.

## Explícalo sin mirar
1. La campana y los cuatro cortes.
1. Dos distribuciones con el mismo promedio y nada en común.
1. Cómo un grupo con mejor actitud puede tener peor promedio.
1. Qué mostrarías de la próxima pregunta Likert que analices.
