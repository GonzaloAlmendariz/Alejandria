---
en: Wald, score and likelihood ratio tests
simbolos: ["2[ℓ(θ̂) − ℓ(θ₀)]"]
alias: [prueba de wald, wald test, prueba de razón de verosimilitud, likelihood ratio test, lrt, prueba del puntaje, score test, multiplicador de lagrange prueba, intervalo de wilson y wald]
preguntas: ["¿Por qué tres pruebas dan números distintos con los mismos datos?", "¿Qué es una prueba de razón de verosimilitud?"]
respuesta: "Son tres formas de medir qué tan lejos queda la hipótesis de la cumbre: por la distancia horizontal, por la pendiente o por la altura."
formula: |
  $$\n{1}{2}\bigl[\n{2}{\ell(\hat\theta)}-\n{3}{\ell(\theta_0)}\bigr]$$
  1 abajo | para poder usar la tabla de chi cuadrado
  2 arriba | la altura de la cumbre
  3 abajo | la altura donde está la hipótesis
  lee | dos veces la diferencia de altura entre la cumbre y la hipótesis.
figura: tres-pruebas
confunde:
  - [curvatura, "**\"Si Wald y la razón de verosimilitud dan distinto, una está mal calculada.\"** Es falso. Solo coinciden cuando el cerro es una parábola, y con pocos datos se separan. La curvatura da el error estándar. Aquí se usa para decidir si un valor se sostiene."]
---
## La idea
Tienes un cerro y una hipótesis $\theta_0$. ¿Está demasiado lejos de la cumbre?

| Prueba | Qué mide | Fórmula |
|---|---|---|
| **Wald** | La distancia horizontal | $\dfrac{(\hat\theta-\theta_0)^2}{1/I(\hat\theta)}$ |
| **Puntaje** | La pendiente en $\theta_0$ | $\dfrac{U(\theta_0)^2}{I(\theta_0)}$ |
| **Razón de verosimilitud** | Cuánto baja la altura | $2\bigl[\ell(\hat\theta)-\ell(\theta_0)\bigr]$ |

Las letras son las mismas en las tres:
:::anota
$$\frac{(\n{1}{\hat\theta}-\n{2}{\theta_0})^2}{\n{3}{1/I(\hat\theta)}}$$
1 arriba | lo que salió en tu encuesta
2 arriba | lo que dice la hipótesis
3 abajo | el error estándar, al cuadrado
lee | cuántos errores estándar te separan de la hipótesis, al cuadrado.
:::

Con muestras grandes y si la hipótesis es cierta, las tres siguen una $\chi^2$ con 1 grado de libertad. El corte de 5 % es 3.84.

- `summary(glm)` muestra la de Wald.
- `prop.test` usa la de puntaje. Dada vuelta, es el intervalo de Wilson.
- `anova(m1, m2, test = "Chisq")` usa la razón de verosimilitud.

## Demostración
**El plan.** Las tres miden cosas distintas, y hay que ver por qué llevan al mismo número. Se supone que el cerro es una parábola exacta, se calculan las tres y dan lo mismo. Con muestras grandes, el cerro real se parece a esa parábola cerca de la cumbre.

### Igualdad en una parábola
Supón que el cerro es exactamente esto, con $I$ fija:
:::anota
$$\ell(\theta)=\n{1}{\ell(\hat\theta)}-\n{2}{\tfrac I2}\n{3}{(\theta-\hat\theta)^2}$$
1 arriba | la cumbre
2 abajo | qué tan rápido baja
3 arriba | cuánto te alejas de ella, al cuadrado
:::
- **Wald:** $I(\hat\theta-\theta_0)^2$.
- **Puntaje:** la pendiente en $\theta_0$ es $I(\hat\theta-\theta_0)$. Al cuadrado y entre $I$, da $I(\hat\theta-\theta_0)^2$.
- **Razón:** $2\cdot\tfrac I2(\hat\theta-\theta_0)^2$, lo mismo.

Y $\sqrt I(\hat\theta-\theta_0)$ es casi normal estándar si la hipótesis es cierta, así que su cuadrado es una $\chi^2$ con 1 grado. **Queda probado** para la parábola. Con muestras grandes, el cerro se parece a una cerca de la cumbre, y las diferencias entre las tres se van a cero.
:::usa curvatura b
$\hat\theta$ es casi normal con varianza $1/I$.
:::

## Un ejemplo resuelto
60 de 100 dicen que sí. La hipótesis es 50 %.
Wald y puntaje solo cambian en el error que usan:
:::anota
$$\frac{\n{1}{0.1^2}}{\n{2}{0.6\cdot0.4}/100}=4.17\qquad\frac{0.1^2}{\n{3}{0.5\cdot0.5}/100}=4.00$$
1 arriba | de 60 % a 50 %, al cuadrado
2 abajo | con lo que salió
3 abajo | con lo que dice la hipótesis
:::

1. **Wald:** $0.1^2/(0.6\cdot0.4/100)=4.17$.
1. **Puntaje:** $0.1^2/(0.5\cdot0.5/100)=4.00$.
1. **Razón:** $2\,[60\ln1.2+40\ln0.8]=4.03$.

Aquí coinciden: las tres pasan de 3.84. Los valores p son 0.041, 0.046 y 0.045.

**Donde no coinciden.** 0 de 20 contra una hipótesis de 5 %. Wald divide entre cero, porque su error estándar es cero. El puntaje da 1.05 y la razón, 2.05. Ninguna de las dos descarta el 5 %, y es razonable: con 20 casos, no ver ninguno pasa 36 veces de cada 100.

## Problemas
### Prueba de Wald
45 de 100 dicen que sí. ¿Cuánto vale la prueba de Wald contra 50 %?
:::respuesta 1.01
Correcto.
:::
:::si 1
Esa es la de puntaje, con el error de la hipótesis.
:::
:::pista
La prueba de Wald usa la varianza calculada con lo que viste, no con 50 %.
:::
:::pista
$0.0025/(0.45\cdot0.55/100)$.
:::
:::solución
$0.0025/0.002475=1.01$.
:::
### Comparación de dos modelos
El logaritmo de la verosimilitud es $-520$ sin una variable y $-516$ con ella. ¿Cuánto vale la razón?
:::respuesta 8
Correcto. Pasa de 3.84: la variable aporta.
:::
:::si 4
Falta multiplicar por 2.
:::
:::pista
El doble de lo que sube la altura.
:::
:::solución
:::anota
$$2\,\bigl[\n{1}{-516}-(\n{2}{-520})\bigr]=8$$
1 arriba | la altura con la variable
2 abajo | la altura sin ella
:::
:::
### Separación completa
En tu logística, todos los de un grupo votaron. El coeficiente es 18 con error de 1200, y Wald da p = 0.99. ¿Qué concluyes?
:::opciones
- Wald no sirve aquí, uso la razón de verosimilitud :: Correcto. El cerro no tiene cumbre y su curvatura es casi cero. La altura sí se puede comparar.
- La variable no tiene ninguna relación :: Es al revés: separa perfecto.
- Hace falta quitar a ese grupo :: Estarías borrando lo que encontraste.
:::
:::pista
¿Cómo es el cerro cuando hay separación?
:::
:::solución
La razón de verosimilitud.
:::

## Cuándo no vale
- **La razón de verosimilitud no sirve tal cual con pesos.** `regTermTest` hace la versión de Rao y Scott.
- **Wald cambia si cambias de escala.** Da distinto en $p$ y en el logit. Las otras dos, no.
- **Los dos modelos tienen que estar uno dentro del otro,** con los mismos casos.

## En R
```r
pchisq(c(4.17, 4.00, 4.03), 1, lower.tail = FALSE)   # 0.041 0.046 0.045
prop.test(60, 100, correct = FALSE)                  # puntaje: 4

m1 <- glm(voto ~ edad, binomial, base)
m2 <- update(m1, . ~ . + estudios)
anova(m1, m2, test = "Chisq")                        # razón
```

## Dónde leerlo
@lohr(11.6), para las pruebas de una logística con datos de encuestas.
