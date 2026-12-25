---
en: linear discriminant analysis
simbolos: ["Δ", "w"]
alias: [análisis discriminante, análisis discriminante lineal, linear discriminant analysis, LDA, función discriminante, discriminante de Fisher, clasificar a un caso nuevo]
preguntas: ["¿Cómo asigno a una persona nueva a uno de dos grupos conocidos?", "¿Qué combinación de variables separa mejor a dos grupos?"]
respuesta: "Busca el puntaje que mejor separa dos grupos ya conocidos y pone el corte a la mitad. Una variable que por sí sola no los distingue puede mejorar el resultado."
formula: |
  $$\text{puntaje}=\n{1}{1.56}\,x_1-\n{2}{0.94}\,x_2$$
  1 arriba | la variable que separa a los grupos
  2 abajo | la que ayuda a corregirla
  lee | uno punto cinco seis por equis uno, menos cero punto nueve cuatro por equis dos.
figura: discriminante
calculadora: discriminante
apuesta:
  p: "Una variable tiene el mismo promedio en los dos grupos. ¿Puede ayudar a separarlos?"
  o: ["Sí, si va junto con otra que sí los separa", "No, es ruido", "Solo con muchos casos"]
  x: "Sirve para descontar lo que la otra variable tiene de ajeno al grupo."
confunde:
  - [si-no, "La logística llega a un puntaje parecido sin suponer que las variables sean normales. Con preguntas de sí o no como datos, conviene la logística."]
  - [k-medias, "K medias inventa los grupos. Aquí los grupos se conocen y se aprende a reconocerlos."]
---
## Notación
Dos grupos de hogares, con y sin deuda atrasada. Dos variables con desviación 1 en cada grupo y correlación de 0.6. En la primera los grupos se separan 1 desviación. En la segunda, nada. Son datos inventados.
- $d_1,\;d_2$ | **La diferencia entre los promedios de los grupos** en cada variable. | $1$ y $0$
- $w_1,\;w_2$ | **Los pesos del puntaje.** | $1.56$ y $-0.94$
- $\Delta^2$ | **La separación del mejor puntaje, al cuadrado.** | $1.56$

### Símbolos de fichas anteriores
- $\rho$ | **La correlación entre las dos variables,** dentro de cada grupo. | $0.6$
- $\Phi$ | **La parte de una campana a la izquierda de un valor.** |
- $V(\,)$ | **La varianza.** |
- $x_1,\;x_2$ | **Las variables de un hogar.** |

## Definición y supuestos
Un **puntaje** suma las variables con pesos. Su **separación** es la distancia entre los promedios de los dos grupos, en desviaciones del propio puntaje:
$$\frac{w_1d_1+w_2d_2}{\sqrt{w_1^2+2\rho w_1w_2+w_2^2}}$$
Se supone que:
1. Los dos grupos tienen las mismas varianzas y correlaciones.
1. Para que el corte sea el mejor posible, las variables son normales y los grupos, del mismo tamaño.

## Teorema
### a. Los mejores pesos
:::anota
$$w_1=\frac{d_1-\n{1}{\rho d_2}}{1-\rho^2}\qquad w_2=\frac{d_2-\n{2}{\rho d_1}}{1-\rho^2}$$
1 arriba | lo que la otra variable ya explica
2 arriba | por eso puede ser negativo
:::
### b. La separación que logran
$$\Delta^2=w_1d_1+w_2d_2=\frac{d_1^2-2\rho d_1d_2+d_2^2}{1-\rho^2}$$
### c. Los errores que quedan
Con el corte a la mitad, se equivoca en $\Phi(-\Delta/2)$ de los casos.

## Demostración
**El plan.** La diferencia $d$ se escribe con los pesos óptimos. Entonces, la separación de cualquier otro puntaje es una correlación por $\Delta$, y una correlación no pasa de 1.

### 1. Reescribir la diferencia
Los pesos de (a) son la solución de $d_1=w_1+\rho w_2$ y $d_2=\rho w_1+w_2$. Sea $S=w_1x_1+w_2x_2$ ese puntaje y $U=u_1x_1+u_2x_2$ otro cualquiera. Entonces
$$u_1d_1+u_2d_2=u_1w_1+\rho(u_1w_2+u_2w_1)+u_2w_2=\operatorname{Cov}(U,S)$$
:::cuenta Los hogares
$w_1=1/0.64=1.5625$ y $w_2=-0.6/0.64=-0.9375$. Se cumple $1.5625-0.6\cdot0.9375=1$ y $0.6\cdot1.5625-0.9375=0$.
:::
### 2. Nadie separa más
La separación de $U$ es $\operatorname{Cov}(U,S)/\sqrt{V(U)}$, que es la correlación entre $U$ y $S$ por $\sqrt{V(S)}$. Es máxima cuando la correlación es 1, o sea, cuando $U$ es $S$. **Queda probado (a).** Y para el propio $S$, la separación es $V(S)/\sqrt{V(S)}=\sqrt{V(S)}$, con $V(S)=w_1d_1+w_2d_2$. Al reemplazar los pesos sale (b). **Queda probado (b).**
:::usa covarianza
Una correlación está siempre entre −1 y 1.
:::
:::cuenta Los hogares
$\Delta^2=1.5625$ y $\Delta=1.25$. Con la primera variable sola, la separación es 1.
:::
### 3. El corte a la mitad
Los puntajes de los dos grupos son dos campanas iguales, a distancia $\Delta$ en desviaciones. El corte queda a $\Delta/2$ de cada centro, y del otro lado cae $\Phi(-\Delta/2)$ de cada una. Mover el corte baja un error y sube el otro más. **Queda probado (c).**
:::cuenta Los hogares
$\Phi(-0.625)=26.6\,\%$. Con una sola variable, $\Phi(-0.5)=30.9\,\%$.
:::

## Un ejemplo resuelto
La primera variable es el gasto del hogar y la segunda, el tamaño de la familia. Los hogares con deuda gastan más. El tamaño es igual en los dos grupos.

**¿Por qué ayuda el tamaño?** Las familias grandes también gastan más, tengan deuda o no. El puntaje resta esa parte: un gasto alto **para el tamaño que tiene** es una señal más clara que un gasto alto a secas.

Un hogar nuevo tiene gasto de 0.8 y tamaño de 1:
:::anota
$$\n{1}{1.5625\cdot0.8-0.9375\cdot1}=0.31\;<\;\n{2}{0.78}$$
1 arriba | su puntaje
2 abajo | la mitad entre los promedios, 0 y 1.56
:::
Se clasifica sin deuda. Con el gasto solo, 0.8 pasaba de la mitad y se habría clasificado con deuda.

**El error baja de 30.9 a 26.6 %.** Todavía es alto: uno de cada cuatro hogares mal clasificado. Para una política eso puede ser demasiado.

## Problemas
### Error con una separación
Un puntaje separa a dos grupos del mismo tamaño en 2 desviaciones. ¿Qué porcentaje queda mal clasificado?
:::respuesta 15.9 0.2 %
Correcto.
:::
:::si 2.3
Usaste las 2 desviaciones completas. El corte está a la mitad.
:::
:::si 84.1
Esos son los bien clasificados.
:::
:::pista
$\Phi(-1)$.
:::
:::solución
$\Phi(-1)=15.9\,\%$.
:::
### Separación con dos variables
Dos variables sin relación entre sí separan a los grupos en 0.6 y 0.8 desviaciones. ¿Cuánto separa el mejor puntaje?
:::respuesta 1 0.01
Correcto.
:::
:::si 1.4
Las separaciones no se suman. Se suman sus cuadrados.
:::
:::si 0.8
Esa es la de la mejor variable sola. La otra también aporta.
:::
:::pista
Con $\rho=0$, $\Delta^2=d_1^2+d_2^2$.
:::
:::solución
$\sqrt{0.36+0.64}=1$.
:::
### Un grupo muy chico
Solo 5 de cada 100 hogares tienen deuda atrasada. Si se usa el corte a la mitad, ¿qué pasa?
:::opciones
- Casi todos los marcados serán hogares sin deuda :: Correcto. El 26.6 % de 95 es mucho más que el 73.4 % de 5.
- Nada, el corte no depende del tamaño de los grupos :: El error total depende mucho de cuántos hay de cada uno.
- No marcará a nadie :: Eso pasaría si el corte se moviera para tener el menor error total.
:::
:::pista
De 100 hogares, ¿cuántos sin deuda pasan el corte?
:::
:::solución
Se marcan 25 sin deuda y 4 con deuda. El corte se elige según cuánto cuesta cada error: [[clasificacion]] y [[resultado-raro]].
:::
### Cuándo no ayuda
Demuestra que si $d_2=\rho d_1$, la segunda variable no agrega nada.
:::pista
Reemplaza en (a) y en (b).
:::
:::solución
$w_2=(\rho d_1-\rho d_1)/(1-\rho^2)=0$, y $\Delta^2=d_1^2(1-\rho^2)/(1-\rho^2)=d_1^2$. La diferencia que muestra la segunda variable es justo la que hereda de la primera. Es el caso contrario al del ejemplo: aquí la variable sí tiene promedios distintos, y no sirve.
:::

## Cuándo no vale
- **Si un grupo varía mucho más que el otro,** la frontera no es una recta. Está la versión cuadrática, `qda`.
- **Con datos de sí o no** o muy inclinados, la [[si-no|logística]] es más segura.
- **El error calculado sobre los mismos datos** sale optimista. Se mide con casos que no se usaron: [[validacion-cruzada]].
- **El peso no dice qué causa qué.** Un peso negativo puede ser solo una corrección, como aquí.

## En R
```r
S <- matrix(c(1, 0.6, 0.6, 1), 2); d <- c(1, 0)
w <- solve(S, d); w                          # 1.5625 -0.9375
D <- sqrt(sum(w * d)); D                     # 1.25
round(100 * pnorm(-c(1, D) / 2), 1)          # 30.9 y 26.6
# MASS::lda(grupo ~ gasto + tamano, data = base, CV = TRUE) da el error honesto
```

## Para el informe
"Un puntaje con dos variables clasifica bien a tres de cada cuatro hogares. Se probó con hogares que no se usaron para construirlo."

## Dónde leerlo
Las notas de Helwig, de la Universidad de Minnesota, desarrollan <a href="https://users.stat.umn.edu/~helwig/notes/discla-Notes.pdf" target="_blank" rel="noreferrer">la regla con costos y tamaños distintos</a>, y por qué el error sobre los mismos datos es optimista. En inglés.

## Explícalo sin mirar
1. Qué busca el puntaje.
1. Cómo ayuda una variable que no distingue a los grupos.
1. Cuándo no conviene cortar a la mitad.
:::modelo Cómo ayuda una variable que no distingue a los grupos.
Va junto con la otra variable por razones que no tienen que ver con el grupo. El gasto sube con el tamaño de la familia, haya deuda o no. Al restar esa parte queda un gasto limpio, donde la diferencia entre los grupos resalta más. Por eso su peso sale negativo: no mide el grupo, corrige a la otra.
- Está relacionada con la variable que sí separa.
- Permite descontar una variación ajena.
- Baja el error aunque su promedio sea igual.
falta | Decir que el peso negativo significa que las familias grandes tienen menos deuda.
:::
