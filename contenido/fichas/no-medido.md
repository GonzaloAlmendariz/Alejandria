---
en: sensitivity to unmeasured confounding, E-value, robustness value
simbolos: [E, RR, RV, f]
alias: [valor E, e-value, evalue, robustness value, sensemakr, confusión no medida, factor de confusión no medido, unmeasured confounding, sesgo por variable omitida]
preguntas: ["¿Qué tan fuerte tendría que ser algo que no medí para anular mi resultado?", "No hubo sorteo, ¿cómo defiendo el resultado?"]
respuesta: "Calcula qué tan fuerte tendría que ser un factor que no mediste para explicar por sí solo la diferencia encontrada."
formula: |
  $$E=\n{1}{\text{RR}}+\sqrt{\text{RR}\,(\n{2}{\text{RR}-1})}$$
  1 arriba | cuántas veces más frecuente es el resultado con programa
  2 abajo | lo que pasa de "igual de frecuente"
  lee | el riesgo relativo, más la raíz del riesgo relativo por él mismo menos uno.
figura: no-medido
confunde:
  - [omitida, "**\"Si controlé por diez variables, ya no falta ninguna importante.\"** Es falso. El número de controles no dice nada de lo que no se midió. En la otra ficha se ve hacia dónde empuja una variable omitida; aquí, cuánto tendría que empujar."]
  - [aguanta, "También mide cuánto puede fallar un supuesto. Ahí el supuesto son las tendencias paralelas, y la unidad es un salto de los años previos."]
---
## La idea
Entre quienes tomaron un curso, el 30 % consiguió empleo. Entre personas parecidas que no lo tomaron, el 15 %. Se controló por edad, sexo y estudios. Alguien pregunta: "¿Y si los del curso ya eran más motivados?".

No se puede medir la motivación después de terminado el estudio. Sí se puede calcular **qué tan fuerte tendría que ser** para explicar toda la diferencia. Si haría falta algo enorme, el resultado es sólido. Si basta algo común, no.

**Con porcentajes: el valor E.** El riesgo relativo es $\text{RR}=30/15=2$. El valor E (*E-value*) es:
:::anota
$$2+\sqrt{\n{1}{2\cdot(2-1)}}=\n{2}{3.41}$$
1 arriba | dos por uno
2 abajo | la fuerza mínima, en los dos lados a la vez
:::
Quiere decir que la motivación tendría que ser 3.4 veces más frecuente en un grupo que en el otro **y también** multiplicar por 3.4 la probabilidad de emplearse, además de lo que ya explican la edad, el sexo y los estudios. Si uno de los dos lados es menor, el otro tiene que ser mayor.

**Con una regresión: el valor de robustez.** Aquí la fuerza se mide como la parte de la variación que explica el factor, de 0 a 1. Se parte del estadístico $t$ del programa y de los grados de libertad $gl$:
:::anota
$$\text{RV}=\tfrac12\Bigl(\sqrt{\n{1}{f}^4+4f^2}-f^2\Bigr),\quad f=\frac{\n{2}{|t|}}{\n{3}{\sqrt{gl}}}$$
1 arriba | el tamaño del efecto, sin que dependa de la muestra
2 abajo | la estimación entre su error estándar
3 abajo | casi la raíz del número de casos
:::
Un factor que explique esa parte de lo que queda por explicar en participar, y la misma parte en el resultado, dejaría el efecto en cero.

### Comparación con algo que sí se midió
El número solo dice poco. Se vuelve útil al compararlo con una variable conocida. Si el nivel educativo, que se sabe importante, explica el 3 % de lo que queda en los dos lados y el valor de robustez es 14 %, el factor no medido tendría que ser varias veces más fuerte que la educación. Quien lee puede juzgar si eso es posible.

## Un ejemplo resuelto
Un programa sin sorteo sale con $t=3$ y 400 grados de libertad.

- $f=3/\sqrt{400}=0.15$, y $f^2=0.0225$.
- $\text{RV}=\tfrac12\bigl(\sqrt{0.0225^2+4\cdot0.0225}-0.0225\bigr)=0.139$.

Un factor que explicara el 13.9 % de lo que queda en participar y en el resultado anularía el efecto. En el informe se agrega que la variable medida más fuerte explica solo 2 %.

## Problemas
### Valor E de una vacuna
Con un programa, el riesgo relativo de completar las vacunas es 1.5. ¿Cuál es el valor E? Usa dos decimales.
:::respuesta 2.37
Correcto.
:::
:::si 0.87
Esa es solo la raíz. Falta sumarle el riesgo relativo.
:::
:::si 2.25
Elevaste 1.5 al cuadrado. Dentro de la raíz va $1.5\cdot0.5$.
:::
:::pista
$1.5+\sqrt{1.5\cdot0.5}$.
:::
:::solución
$\sqrt{0.75}=0.87$, y $1.5+0.87=2.37$.
:::
### Resultado que reduce un riesgo
Un programa baja la anemia: el riesgo relativo es 0.5. ¿Cuál es el valor E?
:::respuesta 3.41
Correcto. Reducir a la mitad y duplicar tienen el mismo valor E.
:::
:::si 0.5
Con un riesgo menor que 1 primero se invierte: $1/0.5$.
:::
:::pista
Si $\text{RR}<1$, se usa $1/\text{RR}$.
:::
:::solución
$1/0.5=2$, y $2+\sqrt{2\cdot1}=3.41$.
:::
### Sesgo de un factor concreto
Un factor es 2 veces más frecuente entre participantes y multiplica por 3 la probabilidad del resultado. Lo máximo que puede inflar el riesgo relativo es $\dfrac{2\cdot3}{2+3-1}$. Con un $\text{RR}$ observado de 2, ¿hasta cuánto podría bajar el verdadero?
:::respuesta 1.33
Correcto. Ese factor no alcanza para explicar toda la diferencia.
:::
:::si 1.5
Ese es el máximo que puede inflar. Falta dividir el riesgo observado entre ese número.
:::
:::si 0.33
Dividiste entre 6. Las dos fuerzas no se multiplican completas.
:::
:::pista
El máximo es $6/4$.
:::
:::solución
$6/4=1.5$ y $2/1.5=1.33$. Para llegar a 1 el factor tendría que inflar por 2. Con las dos fuerzas iguales, eso ocurre en 3.41.
:::
### Qué se puede afirmar
El valor E de un estudio es 4. ¿Qué se puede escribir?
:::opciones
- Solo un factor muy asociado a participar y al resultado explicaría toda la diferencia :: Correcto. Falta decir qué factores conocidos tienen esa fuerza, si alguno la tiene.
- No hay factores sin medir :: El cálculo no detecta factores. Dice qué fuerza necesitarían.
- El efecto es causal con 4 veces más probabilidad :: El valor E no es una probabilidad.
:::
:::pista
El cálculo empieza con "si existiera un factor...".
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No prueba que el efecto sea causal.** Dice cuánto haría falta para negarlo.
- **Un valor alto no se interpreta igual en todos los temas.** Con pocos controles, algo fuerte puede haberse quedado fuera. Con muchos, es menos probable.
- **Varios factores pequeños** pueden sumar la fuerza de uno grande.
- **Se calcula también para el extremo del intervalo** más cercano a "sin efecto". Si el intervalo ya incluye el 1, ese valor E es 1: no hace falta ningún factor.
- **No cubre otros errores,** como medir mal el resultado o perder gente.
- **El cálculo es un indicio entre otros.** Los demás que conviene mirar están en [[senales-causa]].

## En R
```r
valor_e <- function(rr) { rr <- ifelse(rr < 1, 1 / rr, rr); rr + sqrt(rr * (rr - 1)) }
round(valor_e(c(2, 1.5, 0.5)), 2)            # 3.41 2.37 3.41
robustez <- function(t, gl) { f2 <- t^2 / gl; (sqrt(f2^2 + 4 * f2) - f2) / 2 }
round(robustez(3, 400), 3)                   # 0.139
# library(sensemakr); sensemakr(modelo, treatment = "programa", benchmark_covariates = "educacion")
```

## Para el informe
:::anota
"No hubo sorteo. {1:Para explicar todo el resultado}, un factor no medido tendría que explicar el 14 % de lo que falta en participar y en el empleo. {2:El nivel educativo explica el 2 %}."
1 arriba | la pregunta que hará cualquier lector
2 abajo | una referencia conocida para juzgar el número
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6066405" target="_blank" rel="noreferrer">Artículo sobre el valor E</a> en PubMed Central, en inglés, con la fórmula y ejemplos.
- <a href="https://search.r-project.org/CRAN/packages/sensemakr/sensemakr.pdf" target="_blank" rel="noreferrer">Manual del paquete sensemakr</a>, en inglés. Calcula el valor de robustez y lo compara con las variables medidas.
