---
en: omitted variable bias, confounding
simbolos: ["γδ", "γ", "δ"]
alias: [sesgo por variable omitida, omitted variable bias, ovb, confusión, confusor, confounder, variable de confusión, endogeneidad, correlación espuria, causalidad, tercera variable, correlación no es causalidad]
preguntas: ["¿Qué pasa si falta una variable en la regresión?", "¿Hacia dónde se equivoca mi coeficiente?"]
respuesta: "Si falta algo que se mueve con x y también mueve a y, el coeficiente de x se queda con una parte que no le toca."
formula: |
  $$\n{1}{b_{\text{corta}}}=\n{2}{\hat\beta}+\n{3}{\hat\gamma}\,\n{4}{\hat\delta}$$
  1 arriba | lo que sale si falta $z$
  2 abajo | lo que saldría con $z$
  3 arriba | cuánto mueve $z$ a $y$
  4 abajo | cuánto va $z$ con $x$
  lee | el coeficiente corto es el largo más el sesgo por la variable que falta.
figura: sombra
calculadora: omitida
ejercicios: [c08-omitida-19]
apuesta:
  p: "En La Ciudad, cada año más de estudios viene con 1.9 soles más de gasto. Los distritos con más estudios también son los más caros. Entre hogares del mismo distrito, ¿la diferencia será...?"
  o: [Menor, Igual, Mayor]
  x: "Baja a 1.1. El resto venía del distrito, que sube el gasto en la misma dirección."
confunde:
  - [malos, "**\"Con más entrevistas se corrige.\"** Es falso. El intervalo se angosta alrededor de un valor equivocado, porque falta una variable que mueve a $x$ y a $y$. Con un mal control pasa otra cosa: sobra una consecuencia."]
  - [sesgo-seleccion, "Es el mismo problema. Allá se cuenta con grupos, y aquí, con coeficientes."]
---
## Notación
Con las cuatro casas de [[residuos|la ficha anterior]].
- $\hat\beta$ | **Larga.** El coeficiente de $x$ cuando $z$ está incluida. | $1$
- $\hat\gamma$ | **Lo que agrega $z$,** también en la larga. | $8$
- $b_{\text{corta}}$ | **Corta.** El coeficiente de $x$ cuando $z$ falta. | $2$
- $\hat\delta$ | **Cuánto cambia $z$ cuando $x$ sube en 1.** Es la pendiente de $z$ sobre $x$. | $0.125$
- $\hat\gamma\hat\delta$ | **El sesgo por omitir $z$.** | $1$
- $x,\;y,\;z$ | **Estudios, gasto y zona.** $z$ es la variable que falta en la corta. | $z$: 0 periferia, 1 centro
- $\beta,\;\gamma$ | **Los valores del modelo,** los que se quieren saber. Con sombrero son los calculados con los datos. |
- $\varepsilon$ | **Lo que el modelo no explica.** En promedio es cero. |
- $P(w)$ | **La pendiente de una columna $w$ sobre $x$.** En esta ficha $P$ no es una probabilidad. | $P(z)=0.125$

### Símbolos de fichas anteriores
- $u_i=x_i-\bar x$ | **La distancia de $x_i$ a su promedio.** | $-4,0,0,4$
- $e,\;e'$ | **Los residuos** de la larga y de la corta. |
- $\hat\alpha,\;a$ | **El punto de partida** de la larga y de la corta. |

## Definición y supuestos
:::boceto caminos 1

Hay dos regresiones con las mismas personas:
:::anota
$$\begin{aligned}\text{larga: }y&=\hat\alpha+\hat\beta x+\n{1}{\hat\gamma z}+e\\[10pt]\text{corta: }y&=a+\n{2}{b_{\text{corta}}\,x}+e'\end{aligned}$$
1 arriba | la corta deja esto fuera
2 abajo | y una parte pasa a este coeficiente
:::

La igualdad (a) es aritmética y no supone nada. Para (b), que habla de sesgo, se supone además un modelo: $Y=\alpha+\beta x+\gamma z+\varepsilon$, donde $\beta$ es lo que quieres y el promedio de $\varepsilon$ es cero para cualquier $x$ y $z$.

## Teorema
### a. Relación entre la corta y la larga
:::anota
$$b_{\text{corta}}=\n{1}{\hat\beta}+\n{2}{\hat\gamma\,\hat\delta}$$
1 arriba | entre casas de la misma zona
2 abajo | lo que se agrega por no mirar la zona
:::

### b. El sesgo
Bajo el modelo, con $x$ y $z$ dados,

:::anota
$$E(b_{\text{corta}})=\n{1}{\beta}+\n{2}{\gamma\,\hat\delta}$$
1 arriba | lo que quieres saber
2 abajo | el sesgo: no baja al aumentar $n$
:::

### c. Signo del sesgo
El signo del sesgo es el de $\gamma$ por el de $\hat\delta$.

## Demostración
**El plan.** Hay dos regresiones con los mismos datos y se quiere pasar de una a la otra. La pendiente de una suma es la suma de las pendientes. Entonces se reemplaza $y$ por la regresión larga y se calcula la pendiente de cada sumando. Quedan $\hat\beta$ y lo que traía $z$.

### 1. Pendiente de una suma
La pendiente de cualquier columna $w$ sobre $x$ es

:::anota
$$P(w)=\frac{\sum \n{1}{u_i}w_i}{\sum u_i^2},\qquad u_i=x_i-\bar x$$
1 arriba | pesos fijos: dependen solo de $x$
:::

Es una suma con pesos fijos. Entonces $P(cw+dw')=cP(w)+dP(w')$.
:::usa recta a
$b=\sum u_iy_i/\sum u_i^2$.
:::
:::cuenta Las cuatro casas
Los pesos $u_i/32$ son $-\tfrac18$, 0, 0 y $\tfrac18$. La pendiente del gasto es $\tfrac{32-16}8=2$.
:::
### 2. Cuatro pendientes
- $P(1)=0$, porque $\sum u_i=0$.
- $P(x)=1$, porque $\sum u_ix_i=\sum u_i^2$.
- $P(z)=\hat\delta$, por definición.
- $P(e)=0$. Los residuos de la larga suman cero con los unos y con $x$.
:::usa residuos ficha
Paso 1: $\sum e_iw_i=0$ para cada variable incluida.
:::
:::cuenta Con los mismos pesos
$P(1)=\tfrac{1-1}8=0$, $P(x)=\tfrac{14-6}8=1$ y $P(z)=\tfrac{1-0}8=0.125$.
:::
### 3. Pendiente de la regresión larga
La corta es $P(y)$, y $y$ es la suma de la larga:
:::anota
$$b_{\text{corta}}=\hat\alpha\n{1}{P(1)}+\hat\beta\n{2}{P(x)}+\hat\gamma\n{3}{P(z)}+\n{4}{P(e)}$$
1 arriba | cero
2 abajo | uno
3 arriba | $\hat\delta$
4 abajo | cero
:::

Queda $\hat\beta+\hat\gamma\hat\delta$. **Queda probado (a).**
:::cuenta Las cuatro casas
$1+8\cdot0.125=2$.
:::
### 4. Esperanza de la corta
Aplica $P$ al modelo en vez de a la larga:
:::anota
$$b_{\text{corta}}=\beta+\gamma\hat\delta+\n{1}{P(\varepsilon)}$$
1 abajo | cambia con la muestra; en promedio, cero
:::

Con $x$ y $z$ dados, $P(\varepsilon)$ es una suma con pesos fijos de cosas con promedio cero. **Queda probado (b).** (c) es el signo de un producto.
:::usa esperanza a
Las constantes salen y la esperanza de una suma es la suma.
:::
:::cuenta Una muestra cualquiera
Con $\beta=1$ y $\gamma=8$, si los errores de A y de D son 1 y $-3$, $P(\varepsilon)=\tfrac{-3-1}8=-0.5$ y la corta da 1.5. En el promedio de muchas muestras da 2.
:::
:::nota Efecto del tamaño de la muestra
$\gamma\hat\delta$ no se achica con $n$. Con más entrevistas, el intervalo se angosta alrededor de un valor equivocado.
:::

## Un ejemplo resuelto
Quienes ven noticias confían 6 puntos más en la municipalidad. Sospechas del interés en la política, que no preguntaste.

**1. ¿Va con ver noticias?** Sí, seguro. Supón que entre quienes ven noticias hay 30 puntos más de interesados: $\delta=0.30$.

**2. ¿Mueve la confianza?** Aquí hay que pensar.
- Si los interesados confían 10 puntos más, el sesgo es $0.30\cdot10=3$. Quedan 3 de los 6.
- Si confían 10 menos, el sesgo es −3. Sin él, la diferencia sería 9.

La primera, por partes:
:::anota
$$\n{1}{6}-\n{2}{0.30}\cdot\n{3}{10}=\n{4}{3}$$
1 arriba | lo que viste
2 abajo | $\delta$: los interesados de más entre quienes ven noticias
3 arriba | $\gamma$: lo que un interesado confía de más
4 abajo | lo que queda para las noticias
:::

**3. ¿Qué haría falta para borrarlo todo?** Que $\gamma\delta=6$. Con $\delta=0.30$, los interesados tendrían que confiar 20 puntos más. ¿Lo crees posible?

| | $z$ va con más $x$ | $z$ va con menos $x$ |
|---|---|---|
| **$z$ sube $y$** | Sale de más | Sale de menos |
| **$z$ baja $y$** | Sale de menos | Sale de más |

:::nota Para el informe
Escribe los dos signos antes de abrir los datos. Si no puedes decidirlos, la relación es descriptiva, y así se dice.
:::

## Problemas
### Coeficiente de la variable omitida
La corta da 0.10, la larga 0.25 y $\hat\delta=0.3$. ¿Cuánto vale $\hat\gamma$?
:::respuesta -0.5
Correcto. La variable omitida sesgaba hacia abajo.
:::
:::si 0.5
Revisa el signo: corta menos larga es −0.15.
:::
:::si -0.045
Hay que dividir entre 0.3, no multiplicar.
:::
:::pista
$0.10=0.25+\hat\gamma\cdot0.3$.
:::
:::solución
:::anota
$$\hat\gamma=\frac{\n{1}{0.10-0.25}}{\n{2}{0.3}}=-0.5$$
1 arriba | corta menos larga: el sesgo
2 abajo | $\hat\delta$
:::
:::
### Clases de reforzamiento
Los alumnos que van a reforzamiento sacan peores notas. Van, sobre todo, quienes ya tenían notas bajas. ¿Qué le pasa al coeficiente de reforzamiento si falta la nota previa?
:::opciones
- Sale de menos :: Correcto. Puede hasta cambiar de signo. Tener buena nota previa sube la nota ($\gamma>0$) y va con menos reforzamiento ($\delta<0$).
- Sale de más :: La nota previa y el reforzamiento van en sentido contrario.
- No cambia :: La nota previa mueve las dos cosas.
:::
:::pista
Escribe el signo de $\gamma$ y el de $\delta$.
:::
:::solución
Positivo por negativo da negativo. El programa puede servir y parecer que daña.
:::
### Bomberos y daños
Mientras más bomberos van a un incendio, más daño hay. ¿Qué falta y qué hace?
:::opciones
- El tamaño del incendio, que hace salir el coeficiente de más :: Correcto. Sube el daño y sube los bomberos.
- La experiencia de los bomberos, que lo hace salir de menos :: Puede influir, pero no explica que más bomberos vayan con más daño.
- Nada, los bomberos hacen daño :: ¿A qué incendios se manda a más gente?
:::
:::pista
¿Qué mueve a las dos?
:::
:::solución
La primera. Más por más.
:::
### Un programa sorteado
El programa se sorteó y falta la educación previa. ¿Qué vale el sesgo, en promedio sobre los sorteos?
:::respuesta 0
Correcto. En un sorteo cualquiera puede haber un desbalance, y en promedio no.
:::
:::pista
¿Qué relación hay entre un sorteo y la educación previa?
:::
:::solución
El promedio de $\hat\delta$ es 0. Por eso el sorteo protege también de las variables que no conoces.
:::
### Dos variables omitidas
Faltan dos variables, $z_1$ y $z_2$. Escribe el sesgo. ¿Puede ser cero aunque las dos importen?
:::pista
$P$ se aplica igual a una suma más larga.
:::
:::solución
$b_{\text{corta}}=\hat\beta+\hat\gamma_1\hat\delta_1+\hat\gamma_2\hat\delta_2$. Se pueden cancelar. Y agregar solo una de las dos puede alejarte de $\hat\beta$: controlar más no siempre acerca.
:::

## Cuándo no vale
- **La igualdad vale con las mismas personas** en las dos regresiones. Si agregar $z$ te hace perder casos, cambian dos cosas a la vez.
- **Larga no quiere decir causal.** Solo descuenta $z$. Puede faltar otra.
- **Si $z$ se parece mucho a $x$,** agregarla quita el sesgo y vuelve impreciso el coeficiente: [[colinealidad]].
- **No todo lo que se puede agregar conviene.** Mira [[malos|los malos controles]].
- **Para explicar la brecha entre dos grupos** con varias variables a la vez, se usa [[oaxaca|la descomposición de Oaxaca y Blinder]].
- **En una logística, el coeficiente cambia al agregar controles aunque no haya sesgo:** [[coeficientes-logit]].
- **Entre amigos o vecinos,** lo omitido suele ser aquello que los unió: [[contagio-parecido]].
- **Un control mal medido** quita solo una parte del sesgo: [[control-mal-medido]].
- **No se midió la causa común.** A veces otra variable del mismo camino la reemplaza: [[conjunto-control]].

## En R
```r
casas <- data.frame(x = c(6, 10, 10, 14), z = c(0, 0, 1, 1),
                    y = c(16, 20, 28, 32))
corta <- coef(lm(y ~ x, casas))["x"]
larga <- coef(lm(y ~ x + z, casas))
delta <- coef(lm(z ~ x, casas))["x"]
c(corta, larga["x"] + larga["z"] * delta)     # 2 2
```

## Para el informe
:::anota
"No se midió {1:el interés en la política}. Si {2:los interesados ven más noticias y confían más}, la asociación reportada está sobrestimada."
1 arriba | lo que falta
2 abajo | más por más: sale de más
:::

## Dónde leerlo
- @lohr(11.4) discute qué se puede concluir de una regresión con datos de encuesta.
- Las <a href="https://ocw.mit.edu/courses/14-387-applied-econometrics-mostly-harmless-big-data-fall-2014/" target="_blank" rel="noreferrer">láminas del curso 14.387 del MIT</a> desarrollan la misma fórmula con salarios y años de estudio, en inglés.

## Explícalo sin mirar
1. Las dos condiciones para que una variable ausente estorbe.
1. La fórmula, señalando cada parte en la figura.
1. Por qué encuestar a más gente no ayuda.
1. Una relación de tus encuestas: qué falta y hacia dónde sesga.
