---
en: publication standards, relative standard error
simbolos: [CV, RSE]
alias: [coeficiente de variación, CV, cve, error relativo, dato referencial, referencial, publicable, fiable, relative standard error, tamaño mínimo para publicar, supresión]
preguntas: ["¿Con cuántos casos puedo publicar un porcentaje?", "¿Qué quiere decir que un dato es referencial?", "¿Qué coeficiente de variación es aceptable?"]
respuesta: "Cuando su error es chico comparado con el propio dato, y viene de suficientes casos y suficientes lugares."
formula: '\text{CV}=\frac{\widehat{\operatorname{SE}}(\hat\theta)}{\hat\theta}'
figura: publicable
confunde:
  - [varianzas, "La desviación entre el promedio también se llama coeficiente de variación. Ahí compara a las personas. Aquí se usa el error estándar, y habla de tu estimación."]
---
## La idea
Un error de 2 puntos es poco para un 50 % y enorme para un 3 %. El **coeficiente de variación** divide el error estándar entre el dato y lo expresa en porcentaje.

Las oficinas de estadística ponen un corte. No sale de un teorema: es un acuerdo, y cada una tiene el suyo.

| Quién | Regla |
|---|---|
| INEI, ENDES 2022 | Menos de 5 %, muy buena. Hasta 10, buena. Hasta 15, aceptable. De 15 en adelante, referencial |
| INE de Chile | Sobre 15 y hasta 30 %, poco fiable. No fiable si pasa de 30, si hay menos de 60 casos o menos de 9 grados de libertad |

**El problema con los porcentajes.** Para una proporción $p$ con muestra simple, $\text{CV}=\sqrt{(1-p)/(np)}$. Con el mismo $n$, la misma encuesta es "mala" para el 5 % que usa un servicio y "buena" para el 95 % que no lo usa. El error es idéntico. Por eso, para proporciones, conviene mirar el intervalo. El INE de Chile usa para ellas un criterio basado en el error estándar.

## Un ejemplo resuelto
Con 400 casos y muestra simple, un 5 % tiene error de $\sqrt{0.05\cdot0.95/400}=1.09$ puntos y CV de 21.8 %. El 95 % restante tiene el mismo error de 1.09 y un CV de 1.1 %.

El intervalo del primero va de 2.9 a 7.1 %. Eso dice más que la palabra "referencial".

## Problemas
### ¿Pasa el corte?
Un porcentaje de 8 % tiene error estándar de 1.4 puntos. ¿Cuál es su coeficiente de variación, en porcentaje?
:::respuesta 17.5
Correcto. Con la regla del INEI es referencial.
:::
:::si 5.71
Dividiste al revés.
:::
:::pista
El error entre el dato.
:::
:::solución
$1.4/8=0.175$.
:::
### Cuántos casos hacen falta
Quieres que un 10 % tenga un CV de 15 %, y tu efecto de diseño es 2. ¿Cuántas entrevistas necesitas?
:::respuesta 800
Correcto.
:::
:::si 400
Eso es con muestra simple. Falta el efecto de diseño.
:::
:::si 1600
El efecto de diseño multiplica la varianza una vez. No lo eleves al cuadrado.
:::
:::pista
$\text{CV}^2=\text{deff}\cdot\dfrac{1-p}{np}$.
:::
:::solución
$n=2\cdot\dfrac{0.9}{0.1\cdot0.15^2}=2\cdot400=800$.
:::

## Cuándo no vale
- **Si el dato puede ser cero o negativo,** como una diferencia o un cambio, el CV no tiene sentido. Usa el intervalo.
- **Un CV bajo no dice que el dato sea correcto.** No ve los sesgos: [[error-total|error total]].
- **Que un dato no pase el corte no quiere decir que haya que esconderlo.** Se marca y se muestra el intervalo, salvo que ponga en riesgo la reserva de alguien.

## En R
```r
library(survey)
r <- svyby(~pobre, ~region, d, svymean, vartype = c("se", "ci", "cv"))
r$aviso <- cut(r$cv, c(0, .15, .30, Inf),
               c("", "referencial", "no fiable"), right = FALSE)
```

## Para el informe
"Las cifras con coeficiente de variación de 15 % o más se marcan como referenciales."

## Dónde leerlo
- <a href="https://proyectos.inei.gob.pe/endes/2022/DOCUMENTOS/FICHA_TECNICA_ENDES_2022.pdf" target="_blank" rel="noreferrer">Ficha técnica de la ENDES 2022</a>, sección 1.4.
- <a href="https://www.ine.gob.cl/inicio/documentos-de-trabajo/documento/fundamentos-del-est%C3%A1ndar-para-la-evaluaci%C3%B3n-de-la-calidad-de-las-estimaciones-en-encuestas-de-hogares" target="_blank" rel="noreferrer">El estándar del INE de Chile</a> y sus fundamentos.
- @lohr(2.3) usa el coeficiente de variación de un estimador.
