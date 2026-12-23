---
en: interaction, effect heterogeneity, moderation
simbolos: ["β₃"]
alias: [efecto diferenciado, efectos heterogéneos, heterogeneidad, moderación, moderador, x por z, término de interacción, subgrupos en regresión, centrar variables, efecto por grupo]
preguntas: ["¿El efecto es distinto para mujeres y hombres?", "¿Cómo leo un coeficiente con interacción?"]
respuesta: "Dice cuánto cambia el efecto de x cuando z sube en uno. Con ella en el modelo, el coeficiente de x vale solo para z igual a cero."
formula: '\text{efecto de }x=\beta_1+\beta_3z'
figura: interaccion
confunde:
  - [subgrupos, "Que un grupo salga significativo y el otro no, no prueba que sean distintos. La interacción es la prueba."]
  - [did, "Diferencias en diferencias es una interacción entre grupo y momento."]
---
## La idea
$$y=\beta_0+\beta_1x+\beta_2z+\beta_3\,xz$$

Junta lo que acompaña a $x$: $(\beta_1+\beta_3z)$. El efecto de $x$ ya no es un número, sino una recta en $z$.

**Con dos variables de sí o no,** son cuatro promedios y cuatro coeficientes. Calzan exactos:

| | $z=0$ | $z=1$ |
|---|---|---|
| $x=0$ | $\beta_0$ | $\beta_0+\beta_2$ |
| $x=1$ | $\beta_0+\beta_1$ | $\beta_0+\beta_1+\beta_2+\beta_3$ |

La diferencia de la segunda columna menos la de la primera es $(\beta_1+\beta_3)-\beta_1=\beta_3$. **La interacción es una diferencia de diferencias.**

**El error más común** es leer $\beta_1$ como "el efecto de $x$". Es el efecto cuando $z=0$. Si $z$ es la edad, habla de recién nacidos. Resta antes la edad promedio, y $\beta_1$ será el efecto a la edad promedio. $\beta_3$ no cambia.

## Un ejemplo resuelto
Un taller y la nota, por turno.

| | Mañana | Tarde |
|---|---|---|
| Sin taller | 60 | 50 |
| Con taller | 64 | 62 |

$\beta_0=60$, $\beta_1=4$, $\beta_2=-10$ y $\beta_3=(62-50)-(64-60)=8$. En la mañana el taller suma 4. En la tarde, $4+8=12$.

**El precio.** Con $n$ personas repartidas por igual en las cuatro casillas, el error de $\beta_3$ es el doble que el del efecto promedio: suma cuatro promedios de $n/4$, con varianza $16\sigma^2/n$, y el efecto promedio compara dos mitades, con $4\sigma^2/n$. Para ver una interacción **del mismo tamaño** que el efecto promedio hace falta cuatro veces la muestra.

## Problemas
### A cierta edad
$y=20+3x+0.5\,\text{edad}-0.1\,x\cdot\text{edad}$. ¿Cuál es el efecto de $x$ a los 40 años?
:::respuesta -1
Correcto. Ayuda a los menores de 30 y daña a los mayores.
:::
:::si 3
Ese es a los 0 años.
:::
:::si -0.1
Eso es lo que cambia el efecto con cada año.
:::
:::pista
$3-0.1\cdot40$.
:::
:::solución
$3-4=-1$.
:::
### Cuánta gente
Para detectar un efecto promedio de 5 puntos necesitas 800 personas. ¿Cuántas para detectar una interacción de 2.5 puntos entre dos grupos iguales?
:::respuesta 12800
Correcto. Dieciséis veces más.
:::
:::si 3200
Eso sería para una interacción de 5 puntos.
:::
:::pista
Cuatro por la interacción. Y la mitad del tamaño pide otras cuatro.
:::
:::solución
$800\cdot4\cdot4=12\,800$.
:::

## Cuándo no vale
- **Deja siempre $x$ y $z$ sueltas** en el modelo, además del producto.
- **La recta en $z$ es un supuesto.** Con edad, prueba también por tramos.
- **Depende de la escala.** Puede haber interacción en puntos y no en porcentajes, o al revés.

## En R
```r
d <- data.frame(x = c(0, 1, 0, 1), z = c(0, 0, 1, 1), y = c(60, 64, 50, 62))
coef(lm(y ~ x * z, d))            # 60 4 -10 8

base$edad_c <- base$edad - mean(base$edad)
lm(y ~ x * edad_c, base)          # el de x es a la edad promedio
```

## Para el informe
"El taller sumó 4 puntos en la mañana y 12 en la tarde. La diferencia entre turnos es de 8 puntos (IC 95 %: 1 a 15)."

## Dónde leerlo
@lohr(11.3) compara medias de grupos con una regresión, que es el caso de sí o no.
