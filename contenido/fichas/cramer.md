---
en: Cramér-Rao lower bound
simbolos: ["1/I(θ)"]
alias: [cota de cramér-rao, cramer rao, cota inferior, varianza mínima, estimador de varianza mínima, umvue, lower bound]
preguntas: ["¿Existe un estimador que no se pueda mejorar?"]
respuesta: "La varianza tiene un mínimo posible. Ningún estimador insesgado baja de uno entre la información que traen los datos."
formula: |
  $$\n{1}{V(\hat\theta)}\ \n{2}{\ge}\ \frac1{\n{3}{I(\theta)}}$$
  1 arriba | lo que varía tu estimación
  2 abajo | nunca baja de aquí
  3 abajo | todo lo que los datos informan sobre $\theta$
  lee | la varianza de un estimador sin sesgo nunca baja de uno dividido entre la información.
figura: cramer
confunde:
  - [curvatura, "**\"Con un método mejor, la varianza se puede bajar cuanto se quiera.\"** Es falso para un estimador insesgado: la información de los datos pone un piso. En la otra ficha ese valor aproxima el error del máximo verosímil. Aquí es un límite exacto."]
---
## La idea
Los datos traen una cantidad limitada de información. Un mal estimador aprovecha solo una parte, y ninguno puede usar más de la que hay.

**Cota de Cramér-Rao.** Vale si $\hat\theta$ es insesgado y se cumplen los supuestos de la ficha de [[curvatura]]. Con síes y noes, el piso es:
:::anota
$$V(\hat p)\ge\frac{\n{1}{p(1-p)}}{\n{2}{n}}$$
1 arriba | qué tan dividida está la gente
2 abajo | cuántos entrevistaste
:::
El que llega al piso es **eficiente**. El promedio llega con datos normales, y $k/n$ llega con síes y noes. El máximo verosímil se acerca al piso cuando la muestra crece.

## Demostración
**El plan.** Hay que probar algo de todos los estimadores insesgados a la vez. Lo que comparten es que su promedio es $\theta$. Al derivar esa igualdad sale que su covarianza con el puntaje es 1. Como una correlación no pasa de 1, su varianza no puede bajar de cierto valor.

### Covarianza entre el estimador y el puntaje
Que sea insesgado quiere decir $\sum\hat\theta(\mathbf y)\,f(\mathbf y\mid\theta)=\theta$ para todo $\theta$, sumando sobre todas las muestras posibles. Deriva los dos lados. $\hat\theta(\mathbf y)$ no depende de $\theta$, y $f'=U\,f$:
:::anota
$$\sum\n{1}{\hat\theta(\mathbf y)}\,\n{2}{U(\mathbf y)}\,\n{3}{f(\mathbf y\mid\theta)}=\n{4}{1}$$
1 arriba | lo que estimas con esa muestra
2 abajo | la pendiente del cerro con esa muestra
3 arriba | cada cuánto sale esa muestra
4 abajo | la derivada de $\theta$
:::
Valor por probabilidad, sumado, es una esperanza: $E(\hat\theta\,U)=1$.

Como $E(U)=0$, eso es $\operatorname{Cov}(\hat\theta,U)=1$.
### Cota de la correlación
:::anota
$$\n{1}{1}=\operatorname{Cov}(\hat\theta,U)^2\le V(\hat\theta)\,\n{2}{V(U)}=V(\hat\theta)\,\n{2}{I(\theta)}$$
1 arriba | lo que acabas de probar, al cuadrado
2 abajo | la varianza de la pendiente es la información
:::
Divide entre $I(\theta)$. **Queda probado.**
:::usa covarianza c
El cuadrado de una covarianza no pasa del producto de las varianzas.
:::
:::usa curvatura a
La varianza del puntaje es la información.
:::

Si las densidades son continuas, las sumas son integrales y nada más cambia.

## Un ejemplo resuelto
**Síes y noes.** $I(p)=\dfrac n{p(1-p)}$. El piso es $\dfrac{p(1-p)}n$, que es justo la varianza de $k/n$. No hay insesgado mejor.

**Un caso donde no se aplica.** Los folios de una encuesta van de 0 a $\theta$, todos igual de probables. Si estimas $\theta$ con el mayor que viste, multiplicado por $\tfrac{n+1}n$, no hay sesgo y la varianza es $\dfrac{\theta^2}{n(n+2)}$. Baja como $1/n^2$, mucho más rápido que cualquier piso de la forma $1/(n\,i)$. El teorema no vale porque el tramo posible depende de $\theta$.

## Problemas
### Varianza mínima
Datos normales con desviación de 6 y 144 casos. ¿Cuál es la menor varianza de un estimador insesgado del promedio?
:::respuesta 0.25
Correcto.
:::
:::si 0.5 sin-raiz
Ese es el error estándar.
:::
:::pista
$I=144/36=4$.
:::
:::solución
:::anota
$$\frac1{\n{1}{144}/\n{2}{36}}=\frac14$$
1 abajo | las personas
2 abajo | la varianza de cada una: $6^2$
:::
:::
### Información aprovechada
El piso es 2 y tu estimador insesgado tiene varianza de 2.5. ¿Qué porcentaje de la información aprovecha?
:::respuesta 80 %
Correcto.
:::
:::si 125
Es el piso entre la varianza.
:::
:::pista
Compara la varianza más chica posible con la que tienes. La parte aprovechada no puede pasar de 100 %.
:::
:::pista
$2/2.5$.
:::
:::solución
Se divide el piso entre la varianza que tienes: $2/2.5=0.80$, el 80 %.
:::
### Varianza menor que la cota
Un estimador tiene varianza menor que $1/I$. ¿Qué pudo pasar?
:::opciones
- Tiene sesgo :: Correcto. Encoger hacia un valor baja la varianza a cambio de sesgo. Es lo que hace un modelo multinivel.
- La muestra es muy grande :: La cota baja junto con la varianza.
- Es un estimador mejor que todos :: Entre los insesgados no puede.
:::
:::pista
¿Qué supone el teorema sobre el estimador?
:::
:::solución
Tiene sesgo.
:::

## Cuándo no vale
- **Solo habla de insesgados.** Con un poco de sesgo se puede fallar menos en total.
- **El piso puede no alcanzarse** con una muestra finita.
- **Cambia con el diseño.** En una encuesta con conglomerados, la información no es la suma de la de cada persona.

## En R
```r
p <- 0.3; n <- 200
p * (1 - p) / n                                   # el piso: 0.00105
var(rbinom(1e5, n, p) / n)                        # casi lo mismo
```

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 10, para la verosimilitud en que se apoya. La demostración está completa aquí.
