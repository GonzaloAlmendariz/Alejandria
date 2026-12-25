---
en: repeated measures design in survey experiments
simbolos: ["ρ", "a"]
alias: [medir antes y después en la misma encuesta, repeated measures, pretest posttest, repetir la pregunta, diseño con medición previa, experimento de encuesta con menos muestra]
preguntas: ["¿Sirve preguntar lo mismo antes y después del mensaje?", "¿Cómo hago un experimento con pocas entrevistas?"]
respuesta: "Consiste en preguntar lo mismo antes y después del mensaje. Pide menos entrevistas para el mismo error, aunque a veces la gente repite su primera respuesta."
formula: |
  $$\frac{n_{\text{dos veces}}}{n_{\text{una vez}}}=\frac{\n{1}{1-\rho^2}}{\n{2}{(1-a)^2}}$$
  1 arriba | azar que queda al conocer la primera respuesta
  2 abajo | parte del efecto que sobrevive
  lee | uno menos la correlación al cuadrado, dividido entre el cuadrado de la parte del efecto que no se pierde.
figura: medir-dos-veces
confunde:
  - [ancova, "**\"Preguntar dos veces arruina el experimento.\"** Es falso en general. Puede achicar algo el efecto, y suele compensar con mucha más precisión. En la otra ficha está la cuenta del ajuste por la medición inicial. Aquí, cuándo conviene dentro de una misma entrevista."]
---
## La idea
Quieres saber si un mensaje cambia la opinión sobre las vacunas. Lo habitual es sortear el mensaje y preguntar una vez, al final. Así, casi toda la variación viene de que la gente ya pensaba distinto desde antes.

**Si se pregunta también al comienzo,** esa variación se puede descontar. Mientras más se parecen la primera y la segunda respuesta, más se gana.

**El temor es que la gente se repita.** Quien dijo "4" hace diez minutos quizá dice "4" otra vez para no contradecirse. Eso achica el efecto.

**¿Cuánto pasa en la práctica?** Un trabajo de 2025 hizo seis experimentos en tres muestras cada uno, y en cada caso usó las dos maneras. Con la medición previa, el error estándar bajó cerca de la mitad (49 % en el caso del medio). El efecto salió algo más pequeño, un 20 %. Los autores recomiendan medir dos veces en la mayoría de los casos.

## Un ejemplo resuelto
La correlación entre las dos respuestas es 0.8. Si no se pierde nada del efecto:
:::anota
$$\frac{\n{1}{1-0.8^2}}{\n{2}{1^2}}=0.36$$
1 arriba | queda la tercera parte del azar
2 abajo | el efecto llega entero
:::
En lugar de 1000 entrevistas bastan 360. Si se pierde el 20 % del efecto:
:::anota
$$\frac{0.36}{\n{1}{0.8^2}}=0.56$$
1 abajo | un efecto más chico pide más gente
:::
**Hacen falta 563 en lugar de 1000. Todavía conviene.**

**Cuándo deja de convenir.** Con esa pérdida, los dos diseños empatan si la correlación es 0.6, porque $1-0.6^2=0.8^2$. Con menos, es mejor preguntar una sola vez.

## Problemas
### Muestra con dos mediciones
Un experimento pide 1000 entrevistas si se pregunta una vez. La correlación entre las dos respuestas es 0.6 y no se pierde nada del efecto. ¿Cuántas hacen falta si se pregunta dos veces?
:::respuesta 640
Correcto.
:::
:::si 400
Restaste la correlación sin elevarla al cuadrado.
:::
:::si 360
Esa es la parte que se ahorra. Se pide la que queda.
:::
:::pista
$0.6^2=0.36$.
:::
:::solución
$$1000\cdot(1-0.36)=640$$
:::
### Efecto que se achica
Con una medición hacen falta 1000 entrevistas. La correlación es 0.5 y se pierde el 20 % del efecto. ¿Cuántas hacen falta con dos mediciones?
:::respuesta 1172 1
Correcto. Aquí conviene preguntar una sola vez.
:::
:::si 750
Eso sería si el efecto llegara entero.
:::
:::si 937.5
Dividiste entre 0.8. Va al cuadrado.
:::
:::pista
$1-0.25=0.75$, y $0.8^2=0.64$.
:::
:::solución
$$1000\cdot\frac{0.75}{0.64}=1172$$
:::
### Tema de la encuesta
¿En cuál de estos estudios es más riesgoso preguntar antes y después?
:::opciones
- Un mensaje contra la discriminación, con preguntas sobre prejuicios :: Correcto. La primera pregunta delata de qué trata el estudio, y la gente cuida la segunda respuesta.
- Un cambio en el horario del bus :: Es un tema en el que nadie tiene mucho que cuidar.
- El precio que pagaría por un cuaderno :: Puede repetir su número, pero el tema no la pone en guardia.
:::
:::pista
¿Dónde le importa más a la persona quedar bien?
:::
:::solución
La primera. Una salida es que la primera pregunta sea parecida y no idéntica.
:::

## Cuándo no vale
- **La primera respuesta revela el propósito.** La gente contesta lo que cree que se espera: ve [[complacencia|respuestas para agradar]].
- **Las dos preguntas van pegadas.** Se separan con otros temas.
- **La muestra ya es enorme.** Si sobra precisión, una sola medición evita la duda.
- **Se compara solo antes y después, sin sorteo.** El cambio puede deberse a repetir la pregunta. El grupo que no recibe el mensaje hace falta igual.
- **La correlación viene de otro estudio.** Con los mismos minutos entre una y otra pregunta suele ser alta. Con meses, baja.

## En R
```r
parte <- function(r, a = 0) (1 - r^2) / (1 - a)^2
round(1000 * c(parte(.8), parte(.8, .2), parte(.6), parte(.5, .2)))     # 360 562 640 1172
parte(.6, .2)                                                           # 1
# Con la base: lm(despues ~ mensaje + antes, data = base)
```
El segundo es 562.5. En la práctica se redondea hacia arriba: 563.

## Para el informe
:::anota
"La opinión se midió {1:antes y después del mensaje, con diez preguntas en medio}. El efecto se estimó {2:con la primera respuesta como control}. Estudios parecidos encuentran que este diseño {3:puede reducir algo el efecto}."
1 arriba | el diseño y la separación
2 abajo | de dónde sale la precisión
3 abajo | hacia dónde puede fallar
:::

## Dónde leerlo
- <a href="https://uh.edu/hobby/cpp/events/texmeth/papers/repeated_measure_designs_in_survey_experiments.pdf" target="_blank" rel="noreferrer">Jordan, Ollerenshaw y Trexler (2025)</a>, abierto y en inglés. Los seis experimentos, hechos de las dos maneras en tres muestras.
- <a href="https://ideas.repec.org/a/cup/apsrev/v115y2021i3p1048-1065_22.html" target="_blank" rel="noreferrer">Clifford, Sheagley y Piston (2021)</a>, resumen en inglés. Seis estudios en los que el efecto casi no cambió.
