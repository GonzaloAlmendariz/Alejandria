---
en: ordinal regression, ordered logit, Likert scale
simbolos: ["θₖ", "P(Y≤k)"]
alias: [likert, escala likert, escala de acuerdo, logit ordenado, ordered logit, probit ordenado, modelo ordinal, variable ordinal, momios proporcionales, proportional odds, promedio de una escala, satisfacción, de 1 a 5, top two box, polr, svyolr]
preguntas: ["¿Puedo sacar el promedio de una escala de 1 a 5?", "¿Cómo analizo una pregunta de acuerdo o desacuerdo?"]
respuesta: "Las opciones tienen orden, pero no se conoce la distancia entre ellas. Muestra la distribución antes que el promedio."
formula: |
  $$\operatorname{logit}\n{1}{P(Y\le k)}=\n{2}{\theta_k}-\n{3}{\beta x}$$
  1 arriba | qué parte responde $k$ o menos
  2 abajo | el corte entre una opción y la siguiente
  3 arriba | cuánto se corre la actitud
  lee | cuánta gente queda debajo de un corte depende de dónde está el corte y de cuánto se corrió la gente.
figura: likert
calculadora: likert
apuesta:
  p: "En dos distritos la confianza promedia 3.0 de 5. ¿Opinan parecido?"
  o: ["No se puede saber con el promedio", "Sí", "Sí, si las muestras son grandes"]
  x: "Uno puede tener a casi todos en 3 y el otro, a la mitad en 1 y a la mitad en 5."
confunde:
  - [si-no, "**\"Si el promedio es igual, opinan igual.\"** Es falso. Un 3.0 puede venir de todos en 3, o de la mitad en 1 y la mitad en 5. La logística ordinal mira cada corte de la escala en vez del promedio."]
  - [fiabilidad, "Sumar varias preguntas Likert en un índice es otro tema, y ahí el promedio funciona mejor."]
---
## Notación
Una persona que responde 4:
:::anota
$$\n{1}{\theta_3}<\n{2}{A}\le\n{3}{\theta_4}$$
1 arriba | el corte entre 3 y 4
2 abajo | su actitud, que no se ve
3 arriba | el corte entre 4 y 5
:::

- $Y$ | **La respuesta,** de 1 a 5. |
- $A$ | **La actitud.** No se ve. | un número en una recta
- $\theta_1<\dots<\theta_4$ | **Los cortes.** Dónde se pasa de una opción a la siguiente. | $-1.5,\,-0.4,\,0.6,\,2$
- $\beta$ | **Cuánto se corre la actitud** al subir $x$ en 1. | $0.8$
- $P(Y\le k)$ | **Qué parte responde $k$ o menos.** | $P(Y\le3)=0.65$
- $F(t)=\dfrac1{1+e^{-t}}$ | **La curva logística.** Su inversa es el logit. | $F(0)=0.5$
- $k$ | **Una de las opciones,** de 1 a 5. | $3$
- $x$ | **La variable que explica.** | 0 y 1, para dos grupos

### Símbolos de fichas anteriores
- $p$ | **Una probabilidad cualquiera,** en la regla del logit. |
- $e^\beta$ | **Por cuánto se multiplican los momios** al subir $x$ en 1. | $2.23$

## Definición y supuestos
Se imagina que cada persona tiene una actitud $A=\beta x+\text{ruido}$, donde el ruido cumple $P(\text{ruido}\le t)=F(t)$. Responde $k$ si su actitud cae entre $\theta_{k-1}$ y $\theta_k$.

Se supone que:
1. Los cortes son **los mismos** para todos. "De acuerdo" quiere decir lo mismo en los dos grupos.
1. La dispersión del ruido es la misma en todos los grupos.

## Teorema
### a. El modelo
:::anota
$$\operatorname{logit}P(Y\le k)=\n{1}{\theta_k}-\n{2}{\beta x}$$
1 arriba | uno por cada corte
2 abajo | el mismo en todos los cortes
:::

### b. Momios proporcionales
Al subir $x$ en 1, los momios de responder más de $k$ se multiplican por $e^\beta$, **el mismo número en todos los cortes**.
### c. Promedio de la escala
:::anota
$$E(Y)=\n{1}{1}+\sum_{k=1}^{4}\;\n{2}{P(Y>k)}$$
1 arriba | nadie responde menos de 1
2 abajo | qué parte supera cada corte
:::

Bajo (1) y (2), si $\beta>0$ el promedio sube.

## Demostración
**El plan.** La actitud no se ve, solo la opción marcada. Cada opción es un tramo de la actitud, así que marcar $k$ o menos es quedar por debajo de un corte. De ese modo cada corte es una logística, y el promedio sale de contar cuántos cortes supera cada persona.

### 1. De la actitud a la respuesta
Responder $k$ o menos es tener $A\le\theta_k$:
:::anota
$$P(\n{1}{\beta x+\text{ruido}}\le\theta_k)=\n{2}{F(\theta_k-\beta x)}$$
1 arriba | la actitud
2 abajo | pasa $\beta x$ al otro lado y usa la curva
:::

Aplica el logit, que deshace $F$. **Queda probado (a).**
:::usa si-no ficha
$p=F(\eta)$ es lo mismo que $\operatorname{logit}p=\eta$.
:::
:::cuenta Con $x=0$ y $x=1$
$P(Y\le3)$ es $F(0.6)=0.65$ y $F(0.6-0.8)=0.45$. Responden 4 o 5 el 35 % y el 55 %.
:::
### 2. Los momios de estar por encima
$P(Y>k)=1-P(Y\le k)$, y cambiar $p$ por $1-p$ cambia el signo del logit:
:::anota
$$\operatorname{logit}P(Y>k)=\n{1}{\beta x}-\n{2}{\theta_k}$$
1 arriba | sube en $\beta$ cuando $x$ sube en 1
2 abajo | esto no se mueve con $x$
:::

**Queda probado (b).**
:::cuenta El corte 3
Con $x=1$, $0.8-0.6=0.2$, y $F(0.2)=0.55$. Con $x=0$, $F(-0.6)=0.35$.
:::
### 3. Promedio como suma de cortes
$Y$ es 1 más el número de cortes que superó:
:::anota
$$Y=1+\sum_{k=1}^4\n{1}{\mathbf 1(Y>k)}$$
1 abajo | vale 1 si superó el corte $k$, y 0 si no
:::

Toma esperanzas. La de una indicadora es su probabilidad. Por el paso 2, con $\beta>0$ suben los cuatro sumandos, y con ellos el promedio. **Queda probado (c).**
:::usa esperanza b
$E(\mathbf 1)=P$.
:::
:::cuenta Con $x=0$ y $x=1$
Con $x=0$ superan los cuatro cortes el 82, 60, 35 y 12 %. El promedio es $1+1.89=2.89$. Con $x=1$ es 3.46.
:::
:::nota Uso válido del promedio
Si los dos grupos usan igual la escala y se dispersan igual, el promedio ordena bien. No mide distancias, pero la dirección es correcta.
:::

## Un ejemplo resuelto
**Promedios en orden contrario.** Las actitudes siguen campanas normales, con cortes en 1.5, 2.5, 3.5 y 4.5.

| Grupo | Actitud media | Desviación | Promedio de 1 a 5 | Responde 5 |
|---|---|---|---|---|
| A | 4.2 | 0.6 | 4.18 | 31 % |
| B | 4.6 | 2.0 | 4.02 | 52 % |

El 52 % de B sale de medir qué tan lejos queda el último corte:
:::anota
$$\frac{\n{1}{4.5}-\n{2}{4.6}}{\n{3}{2.0}}=-0.05$$
1 arriba | el corte para responder 5
2 arriba | la actitud media de B
3 abajo | la desviación: hay gente muy lejos, a los dos lados
:::

El corte queda casi en el centro de la campana, y un poco más de la mitad lo pasa.

B tiene la actitud más alta y el promedio más bajo. Es más disperso: los de actitud baja llegan hasta 1, y los de actitud alta no pueden pasar de 5.

Un modelo ordinal común tampoco lo corrige, porque supone la misma dispersión. **Las barras sí lo muestran.** Por eso van primero.

**Reporte.** La distribución entera, y el porcentaje que respondió 4 o 5. Después, si quieres, el promedio, si lleva a la misma conclusión.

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
:::anota
$$\n{1}{1}\cdot\n{2}{0.40}+2\cdot0.05+3\cdot0.10+4\cdot0.05+5\cdot0.40=3.0$$
1 arriba | la respuesta
2 abajo | qué parte la dio
:::

El 45 % confía, y el 45 % desconfía.
:::
### Momios de "muy de acuerdo"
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
Los momios se multiplican por $e^\beta$: $e^{0.5}=1.65$. Es igual en todos los cortes.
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
:::anota
$$F(\n{1}{0.9}-\n{2}{0.4})=\frac1{1+e^{-0.5}}=0.622$$
1 arriba | lo que sube la actitud por $x$
2 abajo | el corte entre 3 y 4
:::

Con $x=0$ era 0.401.
:::
### Respuestas "no sabe"
Un 12 % marcó "no sabe". ¿Qué haces?
:::opciones
- Lo muestro aparte y lo declaro :: Correcto. También se dice sobre quiénes se calcula lo demás. No es un punto de la escala, y su tamaño ya es un resultado.
- Lo pongo en 3, que es neutral :: No saber no es ser neutral.
- Lo borro sin decirlo :: Cambia el denominador y quien lee no lo sabe.
:::
:::pista
¿Está entre "en desacuerdo" y "de acuerdo"?
:::
:::solución
La primera.
:::
### Efecto techo
Una política mejora la actitud de todos en la misma cantidad. En el distrito que ya estaba en 4.7 el promedio casi no se mueve, y en el que estaba en 3 sube medio punto. ¿Se puede decir que en el segundo funcionó mejor?
:::pista
¿Qué responde alguien que ya marcaba 5?
:::
:::solución
No con el promedio. Donde casi todos marcan 5, no hay adónde subir. Es un efecto techo de la escala. Compara la actitud del modelo, o aclara que la escala no permite medirlo.
:::

## Cuándo no vale
- **Donde no hay acuerdo.** Unos piden no promediar nunca una escala ordenada, porque puede inventar o invertir diferencias. Otros responden que el modelo ordinal también supone cosas que no se ven. Las dos posturas aceptan mostrar siempre la distribución.
- **Los momios proporcionales pueden fallar.** Un programa puede mover a los que estaban en 1 y no tocar a los de 4. Compara los cortes uno por uno.
- **Entre idiomas o culturas,** el supuesto 1 es el más frágil.
- **Para un informe,** casi siempre basta con dibujar las respuestas: [[acuerdo-grafico|gráfico de una escala de acuerdo]].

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
:::anota
"{1:El 55 % de quienes recibieron información} confía mucho o bastante (4 o 5), frente al 35 % del resto. {2:La figura muestra la distribución completa}."
1 arriba | un porcentaje, no un promedio
2 abajo | para que quien lee compruebe el resumen
:::

## Dónde leerlo
- @lohr(11.5) es la logística de sí o no con encuestas, que es la pieza de cada corte.
- Un <a href="https://arxiv.org/pdf/2306.13538" target="_blank" rel="noreferrer">tutorial de modelos ordinales con encuestas</a>, en inglés.

## Explícalo sin mirar
1. La campana y los cuatro cortes.
1. Dos distribuciones muy distintas con el mismo promedio.
1. Cómo un grupo con mejor actitud puede tener peor promedio.
1. Qué mostrarías de la próxima pregunta Likert que analices.
