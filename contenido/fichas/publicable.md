---
en: publication standards, relative standard error
simbolos: [CV, RSE]
alias: [coeficiente de variación, CV, cve, error relativo, dato referencial, referencial, publicable, fiable, relative standard error, tamaño mínimo para publicar, supresión, mínimo de casos]
preguntas: ["¿Con cuántos casos puedo publicar un porcentaje?", "¿Qué quiere decir que un dato es referencial?", "¿Qué coeficiente de variación es aceptable?"]
respuesta: "Un dato se publica cuando su error es chico comparado con el propio dato, y viene de suficientes casos y suficientes lugares."
formula: |
  $$\n{1}{\text{CV}}=\frac{\n{2}{\widehat{\operatorname{SE}}(\hat\theta)}}{\n{3}{\hat\theta}}$$
  1 abajo | el error, medido contra el propio dato
  2 arriba | cuánto puede variar
  3 abajo | el dato que quieres publicar
  lee | qué tan grande es el error comparado con el dato.
figura: publicable
confunde:
  - [varianzas, "**\"Con 100 casos, el dato ya se puede publicar.\"** Es falso si vienen de pocos lugares o si el error es grande frente al dato. La desviación entre el promedio también se llama coeficiente de variación, y compara a las personas. Aquí se usa el error estándar."]
---
## La idea
Un error de 2 puntos es poco para un 50 % y enorme para un 3 %:
:::anota
$$\frac{\n{1}{2}}{50}=\n{2}{4\,\%}\qquad\frac{2}{3}=\n{3}{67\,\%}$$
1 arriba | el mismo error en los dos
2 abajo | casi no se nota
3 arriba | el error es dos tercios del dato
:::

Ese cociente es el **coeficiente de variación**.

Las oficinas de estadística ponen un corte. Es una convención, y cada una tiene la suya.

| Quién | Regla |
|---|---|
| INEI, ENDES 2022 | Menos de 5 %, muy buena. Hasta 10, buena. Hasta 15, aceptable. De 15 en adelante, referencial |
| INE de Chile | Sobre 15 y hasta 30 %, poco fiable. No fiable si pasa de 30, si hay menos de 60 casos o menos de 9 grados de libertad |

**Coeficiente de variación de un porcentaje.** Para una proporción $p$ con muestra simple,
:::anota
$$\text{CV}=\sqrt{\frac{\n{1}{1-p}}{\n{2}{n}\,\n{3}{p}}}$$
1 arriba | los que no
2 abajo | cuántos entrevistaste
3 abajo | los que sí: si son pocos, el CV es muy grande
:::
Con el mismo $n$, la misma encuesta es "mala" para el 5 % que usa un servicio y "buena" para el 95 % que no lo usa. El error es idéntico. Por eso, para proporciones, conviene mirar el intervalo. El INE de Chile usa para ellas un criterio basado en el error estándar.

## Un ejemplo resuelto
Con 400 casos y muestra simple, un 5 % usa un servicio y un 95 % no:
:::anota
$$\sqrt{\frac{0.05\cdot0.95}{400}}=\n{1}{0.0109}\qquad\frac{1.09}{\n{2}{5}}=\n{3}{21.8\,\%}\qquad\frac{1.09}{\n{4}{95}}=1.1\,\%$$
1 arriba | 1.09 puntos, igual para los dos
2 abajo | los que sí
3 arriba | "referencial", para el INEI
4 abajo | los que no: "muy buena"
:::

El intervalo del primero va de 2.9 a 7.1 %. Eso informa más que la palabra "referencial".

## Problemas
### Coeficiente de variación de un 8 %
Un porcentaje de 8 % tiene error estándar de 1.4 puntos. ¿Cuál es su coeficiente de variación, en porcentaje?
:::respuesta 17.5 %
Correcto. Con la regla del INEI es referencial.
:::
:::si 5.71
Dividiste al revés.
:::
:::pista
El error entre el dato.
:::
:::solución
:::anota
$$\frac{\n{1}{1.4}}{\n{2}{8}}=0.175$$
1 arriba | el error, en puntos
2 abajo | el dato, en puntos también
:::
:::
### Entrevistas para un CV de 15 %
Quieres que un 10 % tenga un CV de 15 %, y tu efecto de diseño es 2. ¿Cuántas entrevistas necesitas?
:::respuesta 800
Correcto.
:::
:::si 400 vecinos
Eso es con muestra simple. Falta el efecto de diseño.
:::
:::si 1600
El efecto de diseño multiplica la varianza una vez. No lo eleves al cuadrado.
:::
:::pista
$\text{CV}^2=\text{deff}\cdot\dfrac{1-p}{np}$.
:::
:::solución
:::anota
$$n=\n{1}{2}\cdot\frac{\n{2}{0.9}}{\n{3}{0.1}\cdot\n{4}{0.15^2}}=2\cdot400=800$$
1 arriba | el efecto de diseño
2 arriba | los que no
3 abajo | los que sí
4 abajo | el CV que quieres, al cuadrado
:::
:::
### Precisión de dos regiones
El gasto promedio estimado es de 40 soles en la región Norte, con error estándar de 10, y de 400 soles en la región Sur, con error estándar de 40. ¿Qué dato es más preciso en relación con su tamaño?
:::opciones
- El de la región Sur :: Correcto. Su coeficiente de variación es 10 %. El de la región Norte es 25 %.
- El de la región Norte :: Su error es menor en soles, pero equivale a una cuarta parte del dato.
- Los dos por igual :: Los dos errores no guardan la misma proporción con su dato.
:::
:::pista
Divide cada error estándar entre su promedio.
:::
:::solución
Norte: $10/40=0.25$. Sur: $40/400=0.10$.
:::

## Cuándo no vale
- **Si el dato puede ser cero o negativo,** como una diferencia o un cambio, el CV no tiene sentido. Usa el intervalo.
- **Un CV bajo no dice que el dato sea correcto.** No mide los sesgos: [[error-total|error total]].
- **Un dato que no pasa el corte también se puede publicar.** Se marca y se muestra el intervalo, salvo que ponga en riesgo la reserva de alguien.
- **Si faltan casos,** a veces se pueden [[juntar-rondas|unir varias rondas]] y describir el período completo.
- **El dato es preciso y aun así señala a alguien.** Eso no lo arregla una muestra mayor: [[celda-pequena]].

:::anota
$$\text{CV}=\frac{\n{1}{1.5}}{\n{2}{0.1}}=1500\,\%$$
1 arriba | un error normal, en puntos
2 abajo | un cambio de casi cero: falla el cociente, no el dato
:::

## En R
```r
library(survey)
r <- svyby(~pobre, ~region, d, svymean, vartype = c("se", "ci", "cv"))
r$aviso <- cut(r$cv, c(0, .15, .30, Inf),
               c("", "referencial", "no fiable"), right = FALSE)
# si todos responden lo mismo, el error sale cero: se marca, y también los grupos chicos
r$casos <- c(table(base$region)[as.character(r$region)])
r$aviso <- as.character(r$aviso)
r$aviso[r$se == 0] <- "sin variación"
r$aviso[r$casos < 60] <- "no fiable"      # el mínimo de Chile
```

## Para el informe
:::anota
"Las cifras con coeficiente de variación de {1:15 % o más} se marcan como {2:referenciales}."
1 arriba | di qué corte usas: no hay uno universal
2 abajo | se muestran con su intervalo, no se borran
:::

## Dónde leerlo
- <a href="https://proyectos.inei.gob.pe/endes/2022/DOCUMENTOS/FICHA_TECNICA_ENDES_2022.pdf" target="_blank" rel="noreferrer">Ficha técnica de la ENDES 2022</a>, sección 1.4.
- <a href="https://www.ine.gob.cl/inicio/documentos-de-trabajo/documento/fundamentos-del-est%C3%A1ndar-para-la-evaluaci%C3%B3n-de-la-calidad-de-las-estimaciones-en-encuestas-de-hogares" target="_blank" rel="noreferrer">El estándar del INE de Chile</a> y sus fundamentos.
- @lohr(2.3) usa el coeficiente de variación de un estimador.
