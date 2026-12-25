---
en: posterior predictive distribution
simbolos: ["ỹ"]
alias: [distribución predictiva, predicción a posteriori, predictiva posterior, beta-binomial predictiva, posterior predictive]
preguntas: ["¿Qué resultado puede dar la próxima encuesta?", "¿Cuántos vendrán al taller?"]
respuesta: "Para predecir se suman dos dudas: no saber el valor real y el azar de la nueva muestra. Usar solo la segunda da un rango angosto."
formula: |
  $$V(\tilde y)=\n{1}{n\,m(1-m)}\cdot\n{2}{\frac{A+n}{A+1}}$$
  1 abajo | el azar de la nueva muestra
  2 arriba | más grande que 1: no se conoce $m$ con certeza
  lee | la varianza de la predicción es la de una binomial, por A más n, entre A más uno.
figura: predecir-bayes
confunde:
  - [prediccion, "Es la misma idea que el intervalo de predicción de una regresión: a la duda sobre el promedio se le suma lo que varía cada caso."]
  - [conjugados, "**\"El intervalo creíble va de 31 a 44 %, así que la próxima encuesta dará eso.\"** Es falso. Ese intervalo es para el valor real. Una encuesta nueva de 100 personas puede salir más lejos, por su propio azar."]
---
## La idea
Ya tienes una distribución para la proporción $p$. Ahora quieres saber **cuántos síes saldrán en una muestra nueva** de $n$ personas. Se le dice $\tilde y$, "y con virgulilla", para distinguirlo de lo ya visto.

Se hace en dos pasos, muchas veces:
1. Se sortea un valor de $p$ de su distribución.
1. Con ese $p$ se simula la muestra nueva.

El paso 1 lleva la duda sobre $p$. El paso 2, el azar de entrevistar a unas personas y no a otras. Quien usa solo su mejor estimación y simula el paso 2 olvida la primera duda.

Para una Beta$(a,b)$, con $A=a+b$ entrevistas y promedio $m$, la varianza tiene la fórmula de arriba. El segundo factor dice cuánto se agranda. Con $A$ enorme vale 1. **Con $n$ igual a $A$ es casi 2.**

## Un ejemplo resuelto
Después de una encuesta quedaste con Beta(75, 125): promedio de 37.5 % y 200 entrevistas. ¿Qué saldrá en una de 100 personas?
:::anota
$$V=\n{1}{100\cdot0.375\cdot0.625}\cdot\n{2}{\frac{300}{201}}=23.4\cdot1.49=35.0$$
1 abajo | binomial con 37.5 %
2 arriba | por no conocer el valor real
:::

La desviación es 5.9 personas, contra 4.8 si el 37.5 % fuera exacto. El rango de 95 % va de 26 a 49 síes.

**Sirve para no alarmarse.** Si la encuesta nueva da 45, la probabilidad de 45 o más es 0.12. No hay razón para decir que algo cambió. Con el 37.5 % como exacto habría salido 0.075.

## Problemas
### Factor de aumento
Tu información vale 50 entrevistas y vas a predecir una muestra de 101. ¿Por cuánto se multiplica la varianza de la binomial?
:::respuesta 2.96 0.006
Correcto.
:::
:::si 2.02
Dividiste $n$ entre $A$. Falta sumar $A$ arriba y 1 abajo.
:::
:::pista
$(50+101)/51$.
:::
:::solución
$151/51=2.96$. La muestra nueva es el doble de lo que sabías: casi toda la duda viene de no conocer el valor real.
:::
### Desviación de la predicción
Con Beta(8, 12) se predice una muestra de 30. ¿Cuál es la desviación, en personas?
:::respuesta 4.14 0.006
Correcto.
:::
:::si 2.68
Esa es la de la binomial, como si 40 % fuera el valor exacto.
:::
:::pista
$30\cdot0.4\cdot0.6\cdot50/21$.
:::
:::solución
$\sqrt{7.2\cdot2.38}=4.14$. Se esperan 12 síes, y entre 4 y 20 no sorprendería a nadie.
:::
### Sillas para un taller
La estimación es que asistirá el 40 % de 30 inscritos. Se compran 12 refrigerios. ¿Cuál es el problema?
:::opciones
- Es el promedio: cerca de la mitad de las veces vendrá más gente :: Correcto. La cantidad se elige con la distribución de la predicción y con lo que cuesta que falte o sobre.
- Hay que comprar 30 para estar seguros :: Es una opción cara. La distribución dice cuánto baja el riesgo con cada refrigerio más.
- Ninguno, es la mejor estimación :: Es la mejor para acertar en promedio, no para que alcance.
:::
:::pista
¿Con qué frecuencia vienen más de 12?
:::
:::solución
Con Beta(8, 12), comprar 18 alcanza en cerca del 94 % de los casos. Si faltar es mucho peor que sobrar, se compra hasta ahí.
:::

## Cuándo no vale
- **Si la muestra nueva se hace de otra forma:** otro lugar, otra pregunta u otra tasa de respuesta. La predicción supone que todo sigue igual.
- **Con conglomerados** varía más. Se simula también la elección de los conglomerados.
- **Para una sola persona** el rango es sí o no. La predicción es la probabilidad $m$.

## En R
```r
set.seed(1); s <- 1e6
y <- rbinom(s, 100, rbeta(s, 75, 125))
c(sd(y), quantile(y, c(.025, .975)), mean(y >= 45))          # 5.9, 26, 49 y 0.12
mean(rbinom(s, 30, rbeta(s, 8, 12)) <= 18)                   # 0.94
```

## Para el informe
"Si nada cambia, una nueva encuesta de 100 personas daría entre 26 y 49 síes en 95 de cada 100 casos. Un resultado de 45 está dentro de lo esperado."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-8" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 8</a>, de Johnson, Ott y Dogucu, en inglés: las dos fuentes de variación de una predicción y cómo simularla.
