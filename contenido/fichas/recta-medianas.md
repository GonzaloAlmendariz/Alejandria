---
en: Theil-Sen estimator
simbolos: []
alias: [estimador de Theil-Sen, Theil-Sen, pendiente de Sen, recta robusta, tendencia con valores extremos]
preguntas: ["¿Cómo trazo una tendencia si un año salió raro?", "¿Hay una recta que no se deje llevar por un punto?"]
respuesta: "Se calcula la pendiente entre cada pareja de puntos y se toma la mediana. Un punto raro cambia pocas parejas y casi no mueve la recta."
figura: recta-medianas
confunde:
  - [cuantilica, "La regresión de la mediana resiste valores raros en el resultado. No resiste los que están lejos en la explicación."]
  - [peso-huber, "Huber baja el peso de los puntos con residuo grande. Aquí nadie recibe pesos: se vota entre parejas."]
---
## La idea
Dos puntos definen una pendiente. Con siete puntos hay 21 parejas, y cada una propone la suya. **Se toma la del medio.**
:::anota
$$\hat b=\text{mediana}\;\frac{\n{1}{y_j-y_i}}{\n{2}{x_j-x_i}}$$
1 arriba | lo que sube entre dos puntos
2 abajo | lo que avanza
:::
La altura de la recta es la mediana de $y_i-\hat b\,x_i$.

**Cuánto resiste.** Un punto malo arruina todas las parejas donde está. Si una parte $m$ de los puntos está mal, las parejas buenas son cerca de $(1-m)^2$. Tienen que ser más de la mitad:
:::anota
$$\n{1}{(1-m)^2}>\tfrac12\;\Rightarrow\;m<1-\sqrt{\n{2}{\tfrac12}}=29.3\,\%$$
1 abajo | los dos puntos son buenos
2 abajo | la mayoría de las parejas
:::

## Un ejemplo resuelto
Un programa inventado anotó las visitas de siete semanas: 12, 14, 15, 18, 19, 22 y 60. En la séptima se contó dos veces a un grupo grande.

| Recta | Pendiente | Altura en cero |
|:--|--:|--:|
| Mínimos cuadrados | 5.86 | $-0.57$ |
| Mínimos cuadrados, sin la semana 7 | 1.94 | 9.87 |
| Theil-Sen, con las siete | 2 | 10 |

De las 21 pendientes, seis usan la semana 7 y todas ellas salen altas, de 8 a 38. Las otras 15 están entre 1 y 3. La mediana es 2.

Con la recta común se diría que las visitas crecen casi 6 por semana. Con la de medianas, 2, sin que nadie tuviera que decidir si se borraba la semana 7.

**Igual hay que mirar la semana 7.** La recta la dejó pasar. Explicarla es tarea de quien analiza.

## Problemas
### Tres puntos
Los puntos son (1, 4), (2, 6) y (4, 19). ¿Cuál es la pendiente de Theil-Sen?
:::respuesta 5 0.001
Correcto.
:::
:::si 4.5
Es el promedio de las tres pendientes. Se toma la mediana.
:::
:::si 5.21
Es la de mínimos cuadrados.
:::
:::pista
Las pendientes son 2, 5 y 6.5.
:::
:::solución
$(6-4)/1=2$, $(19-4)/3=5$ y $(19-6)/2=6.5$. La del medio es 5.
:::
### Parejas de una serie
Una serie tiene 12 meses. ¿Cuántas pendientes se calculan?
:::respuesta 66 0.001
Correcto.
:::
:::si 132
Contaste cada pareja dos veces.
:::
:::pista
$12\cdot11/2$.
:::
:::solución
$\binom{12}{2}=66$.
:::
### Cuatro puntos malos de diez
En una base de diez puntos, cuatro están mal digitados. ¿Se puede confiar en Theil-Sen?
:::opciones
- No, solo 15 de las 45 parejas tienen sus dos puntos buenos :: Correcto. Es la tercera parte. La mediana puede caer en una pareja mala.
- Sí, porque los malos son menos de la mitad :: Ese límite es de una mediana de datos. Aquí se toma la de parejas.
- Sí, si los puntos malos están juntos :: Juntos y del mismo lado es el peor caso.
:::
:::pista
¿Cuántas parejas se arman con seis puntos buenos?
:::
:::solución
$\binom62=15$ y $\binom{10}2=45$. Con 40 % de datos malos hay que volver a la fuente.
:::

## Cuándo no vale
- **Hay varias variables de explicación.** La versión simple es para una sola. Con varias se usa [[peso-huber]] en la regresión, u otros métodos robustos.
- **La relación es curva.** La mediana de las pendientes da un número, y ese número no describe a nadie.
- **Meses con estación.** Se comparan solo los mismos meses de años distintos.

## En R
```r
x <- 1:7; y <- c(12, 14, 15, 18, 19, 22, 60)
p <- outer(y, y, "-") / outer(x, x, "-"); p <- p[lower.tri(p)]
b <- median(p); c(length(p), b, median(y - b * x))   # 21, 2 y 10
round(coef(lm(y ~ x)), 2)                            # -0.57 y 5.86
round(1 - sqrt(1 / 2), 3)                            # 0.293
```

## Para el informe
"Las visitas crecieron 2 por semana (pendiente de Theil-Sen). La séptima semana tuvo un registro duplicado que esta medida resiste. Se corrigió en la base final."

## Dónde leerlo
La <a href="https://library.virginia.edu/data/articles/theil-sen-regression-programming-and-understanding-an-outlier-resistant-alternative-to-least-squares" target="_blank" rel="noreferrer">biblioteca de la Universidad de Virginia</a> programa el método desde cero y lo compara con mínimos cuadrados. En inglés.
