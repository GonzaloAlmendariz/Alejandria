---
en: event study, dynamic effects
simbolos: ["θₖ", k]
alias: [estudio de eventos, event study, efectos dinámicos, dynamic effects, leads and lags, adelantos y rezagos, gráfico de eventos, período de referencia, tiempo relativo, coeficientes previos, cohorte]
preguntas: ["¿Cómo leo un gráfico de estudio de eventos?", "¿El efecto aparece desde el inicio o crece?"]
respuesta: "Repite la doble resta para cada período contra el justo anterior al programa. Antes debería dar cero y después muestra cómo crece el efecto."
formula: |
  $$\theta_k=(\n{1}{\bar Y_{1,k}-\bar Y_{1,-1}})-(\n{2}{\bar Y_{0,k}-\bar Y_{0,-1}})$$
  1 arriba | con programa, desde justo antes de empezar
  2 abajo | sin programa, en ese mismo tiempo
  lee | lo que cambió un grupo desde el periodo anterior al programa menos lo que cambió el otro en ese tiempo.
figura: eventos
apuesta:
  p: "En el gráfico, los tres puntos previos están un poco por encima de cero, todos. ¿Es señal de una tendencia?"
  o: ["No necesariamente: todos se miden contra el mismo período", "Sí, tres de tres no es azar", "Sí, y hay que descartar el estudio"]
  x: "Si el período de referencia salió bajo por azar, todos los demás suben juntos. Sus errores tienen correlación de 0.5."
confunde:
  - [did, "**\"Cada punto muestra el cambio respecto del período anterior.\"** Es falso. Todos se miden contra un mismo período, el justo anterior al programa. La doble resta es un solo punto de este gráfico."]
  - [paralelas, "Los puntos previos en cero apoyan el supuesto. No lo prueban."]
---
## Notación
:::anota
$$\n{1}{\theta}_{\n{2}{k}}=\n{3}{D_k}-\n{4}{D_{-1}}$$
1 arriba | cuánto cambió la brecha
2 abajo | períodos desde el programa; negativo es antes
3 arriba | la brecha en ese momento
4 abajo | la brecha justo antes de empezar
:::

- $k$ | **El período, contado desde el programa.** $k=0$ es el primero con programa. | $-3,\dots,2$
- $D_k=\bar Y_{1,k}-\bar Y_{0,k}$ | **La brecha entre los dos grupos** en $k$. |
- $-1$ | **El período de referencia,** el último sin programa. | $\theta_{-1}=0$ siempre
- $\theta_k=D_k-D_{-1}$ | **Cuánto cambió la brecha** desde la referencia. |
- $s^2$ | **La varianza de cada $D_k$.** |
- $K$ | **Cuántos períodos hay.** | $6$

## Definición y supuestos
1. Todos los del grupo 1 empiezan **en la misma fecha**, y el grupo 0 no recibe nunca.
1. Tendencias paralelas entre $-1$ y cada $k$.
1. Nadie se anticipa.

Para (c) se supone, además, que las brechas de períodos distintos son independientes y de igual varianza, como cuando se encuesta a gente nueva cada vez.

## Teorema
### a. Efecto en cada período
Si $k\ge0$, $E(\theta_k)$ es el efecto en los que recibieron, tras $k$ períodos. Si $k<0$, es cero.
### b. Regresión equivalente
Con una constante por grupo, una por período y una variable $G\cdot\mathbf 1(\text{período}=k)$ para cada $k\ne-1$, los coeficientes son los $\theta_k$.
### c. Correlación entre los puntos
:::anota
$$V(\hat\theta_k)=\n{1}{2}\,\n{2}{s^2}\quad\operatorname{Corr}(\hat\theta_j,\hat\theta_k)=\n{3}{\tfrac12}$$
1 arriba | dos brechas, dos errores
2 abajo | lo que varía una brecha
3 arriba | la mitad de su error es la misma
:::

## Demostración
**El plan.** Cada punto del gráfico es una doble resta contra el mismo período de referencia, así que (a) ya está casi demostrada. Para (b) se cuentan promedios y parámetros: si hay tantos de unos como de otros, la regresión copia los promedios. Para (c) se mira qué comparten dos puntos, que es la referencia.

### 1. Doble resta en cada punto
Es una doble resta:
:::anota
$$\theta_k=\n{1}{D_k}-\n{2}{D_{-1}}$$
1 arriba | el "después"
2 abajo | el "antes"
:::
Para $k\ge0$, da el efecto en ese período. Para $k<-1$ no hay programa en ninguno de los dos momentos: el efecto es cero y, con tendencias paralelas, también la resta. **Queda probado (a).**
:::usa did a
$E(\text{DD})=\text{ATT}$.
:::
:::cuenta Con brechas inventadas
Las brechas son 4, 4 y 6 en los períodos $-2$, $-1$ y $0$. Entonces $\theta_{-2}=0$ y $\theta_0=2$.
:::
### 2. Coeficientes de la regresión
Con $K$ períodos y dos grupos hay $2K$ promedios. Los parámetros son otros tantos:
:::anota
$$\n{1}{K}+\n{2}{1}+\n{3}{(K-1)}=2K$$
1 arriba | una constante por período
2 abajo | una por el grupo
3 arriba | una por período, menos la referencia
:::
La regresión reproduce los promedios sin error. En $-1$ la brecha es la constante de grupo, y en $k$ es esa constante más el coeficiente. Resta: el coeficiente es $D_k-D_{-1}$. **Queda probado (b).**
:::usa interaccion
Tantos coeficientes como promedios.
:::
:::cuenta De −3 a 2
Son 6 períodos y 12 promedios. Los parámetros son $6+1+5=12$.
:::
### 3. Referencia compartida
$V(D_k-D_{-1})=2s^2$, por independencia. Para dos puntos distintos,
:::anota
$$\operatorname{Cov}(\n{1}{D_j}-\n{2}{D_{-1}},\;\n{1}{D_k}-\n{2}{D_{-1}})=\n{3}{V(D_{-1})}=s^2$$
1 arriba | son de años distintos: no tienen relación
2 abajo | la misma referencia en los dos puntos
3 arriba | solo queda lo que comparten
:::
Divide entre $2s^2$. **Queda probado (c).**
:::usa covarianza ficha
Solo la parte común aporta covarianza.
:::
:::cuenta Si cada brecha tiene varianza 1
Cada punto tiene varianza 2 y dos puntos comparten 1: $\tfrac12$. Una referencia muy alta baja a todos los demás a la vez.
:::
:::nota Lectura del gráfico
Todos los puntos previos arriba, planos, es lo que hace una referencia que salió baja. Lo preocupante es una **pendiente**: puntos previos que van subiendo y siguen subiendo después.
:::

## Un ejemplo resuelto
Notas promedio de dos grupos de colegios.

| $k$ | −3 | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|---|
| Con programa | 50 | 52 | 53 | 57 | 60 | 62 |
| Sin programa | 54 | 55 | 57 | 58 | 60 | 61 |
| Brecha $D_k$ | −4 | −3 | −4 | −1 | 0 | 1 |
| $\theta_k$ | 0 | 1 | 0 | 3 | 4 | 5 |

El último punto sale así:
:::anota
$$\theta_2=\n{1}{(62-61)}-\n{2}{(53-57)}=5$$
1 arriba | la brecha en $k=2$
2 abajo | la que ya había, −4
:::

**Antes:** 0, 1 y 0. No se ve pendiente.
**Después:** 3, 4 y 5. El efecto aparece enseguida y crece.

Un solo número, "después menos antes", daría $\tfrac{-1+0+1}3-\tfrac{-4-3-4}3=3.67$. Es correcto, pero no muestra que el efecto crece.

**Al revés,** si los previos fueran −2, −1, 0 y los de después 1, 2, 3, no hay programa que explicar: es una recta que venía de antes.

## Problemas
### Valor de un punto
En $k=2$, el grupo con programa promedia 71 y el otro 66. En $k=-1$ promediaban 60 y 59. ¿Cuánto vale $\theta_2$?
:::respuesta 4
Correcto.
:::
:::si 5
Esa es la brecha en $k=2$. Falta restar la que ya había.
:::
:::si 11
Eso es lo que subió el grupo con programa.
:::
:::pista
$D_2-D_{-1}$.
:::
:::solución
$5-1=4$.
:::
### Error estándar de un punto
Cada brecha tiene error estándar de 1.5, con encuestas independientes en cada período. ¿Cuál es el error estándar de $\hat\theta_1$?
:::respuesta 2.121 0.01
Correcto.
:::
:::si 1.5 resta
La referencia también tiene error.
:::
:::pista
El valor de cada año se mide contra el período de referencia. ¿Cuántas brechas entran en la cuenta?
:::
:::pista
$\sqrt{2\cdot1.5^2}$.
:::
:::solución
$1.5\sqrt2=2.12$.
:::
### Error estándar del promedio posterior
Con los mismos números, promedias $\hat\theta_0,\hat\theta_1$ y $\hat\theta_2$. ¿Cuál es el error estándar del promedio?
:::respuesta 1.732 0.01
Correcto. No baja como $1/\sqrt3$, porque los tres comparten la referencia.
:::
:::si 1.225 vecinos
Los trataste como independientes.
:::
:::pista
Es el promedio de tres $D$ menos el mismo $D_{-1}$.
:::
:::solución
:::anota
$$V=\frac{\n{1}{2.25}}{3}+\n{2}{2.25}=3$$
1 arriba | tres brechas: su error se reparte
2 abajo | una sola referencia: no se reparte
:::

La raíz es 1.73.
:::
### Tendencia previa en tres estudios
Tres estudios. ¿Cuál tiene el peor pasado?
:::opciones
- Previos −3, −1.5, 0 y después 1.5, 3 :: Correcto. Es la misma recta antes y después.
- Previos 1, 1, 0 y después 5, 5 :: Se parece a una referencia que salió baja. El salto es claro.
- Previos −0.5, 0.4, 0 y después 2, 4 :: Sin pendiente antes y con efecto que crece después.
:::
:::pista
Busca una pendiente que no cambia con el programa.
:::
:::solución
La primera.
:::
### Cambio del período de referencia
Un colega usa $-2$ como referencia en vez de $-1$. ¿Cómo cambian los puntos? ¿Cambia la forma del dibujo?
:::pista
Resta $\theta_k-\theta_{-2}$.
:::
:::solución
Cada punto nuevo es $D_k-D_{-2}=\theta_k-\theta_{-2}$. Todo el dibujo sube o baja en bloque y la forma es idéntica. Cambian los intervalos y qué punto queda fijo en cero. Si las conclusiones dependen de eso, son poco sólidas.
:::

## Cuándo no vale
- **Con fechas de entrada distintas,** la regresión de (b) mezcla efectos de un período con los de otro. Usa los métodos de [[prohibidas|la ficha que sigue]].
- **Los paquetes nuevos no dibujan lo mismo antes y después.** Algunos miden cada punto previo contra el período inmediatamente anterior. Un cambio brusco en cero puede venir del cálculo. Revisa la ayuda del paquete.
- **Los extremos** se estiman con pocos grupos y varían más.

## En R
```r
con <- c(50, 52, 53, 57, 60, 62); sin <- c(54, 55, 57, 58, 60, 61)
(con - sin) - (53 - 57)                         # 0 1 0 3 4 5

library(fixest)
m <- feols(y ~ i(k, g, ref = -1) | grupo + anio, base, cluster = ~grupo)
iplot(m)
```

## Para el informe
:::anota
"La figura muestra la diferencia entre grupos {1:respecto del año previo} al programa, con intervalos de 95 %. Antes no se observa una tendencia. El efecto llega a {2:5 puntos en el tercer año}."
1 arriba | la referencia, $k=-1$
2 abajo | el punto de $k=2$
:::

## Dónde leerlo
- Roth explica <a href="https://arxiv.org/abs/2401.12309v2" target="_blank" rel="noreferrer">cómo leer los gráficos de los métodos nuevos</a>, en inglés.
- Un caso peruano con todo lo de este capítulo: <a href="https://bettercarenetwork.org/sites/default/files/2026-01/peru_cash_transfer_punishment.pdf" target="_blank" rel="noreferrer">Juntos y el castigo físico</a>.

## Explícalo sin mirar
1. Qué es cada punto, cada intervalo y el punto sin intervalo.
1. Por qué los puntos previos suben o bajan en bloque.
1. Un gráfico que apoya las tendencias paralelas y otro que las pone en duda.
1. Qué se pierde al reportar un solo número.
