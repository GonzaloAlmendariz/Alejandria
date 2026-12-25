---
en: record-check validation study
simbolos: []
alias: [validar una encuesta con registros, comparar respuestas con un registro, record check, validation study, gente que recibe un bono y dice que no, omisión de beneficiarios, false negative rate]
preguntas: ["¿Dice la verdad la gente cuando le pregunto si recibe un bono?", "¿Puedo comprobar lo que contestan?"]
respuesta: "Se une la encuesta con el registro del programa, persona por persona. Así se ve qué parte de los que reciben lo dice, y se corrige el total."
formula: |
  $$\text{omisión}=\frac{\n{1}{\text{reciben y dicen que no}}}{\n{2}{\text{reciben, según el registro}}}$$
  1 arriba | casos que la encuesta pierde
  2 abajo | se divide entre los que sí reciben
  lee | los que reciben y dicen que no, divididos entre todos los que reciben según el registro.
figura: respuesta-registro
confunde:
  - [verificar-registros, "**\"Si la encuesta da menos beneficiarios que el programa, el programa infla sus cifras.\"** Es falso hasta comprobarlo: mucha gente que recibe no lo dice. En la otra ficha se revisa si el registro es correcto. Aquí se lo usa para revisar la encuesta."]
---
## La idea
Un programa dice que paga a 700 000 hogares. La encuesta nacional estima 520 000. ¿Quién se equivoca?

**Se unen las dos fuentes.** Con el documento de cada persona encuestada, se mira si está en la planilla del programa. Quedan cuatro grupos:

| | Dice que sí | Dice que no |
|:--|:--|:--|
| **Está en la planilla** | correcto | **omisión** |
| **No está** | de más | correcto |

**Casi siempre gana la omisión.** Al comparar tres encuestas de Estados Unidos con los registros de un programa de alimentos, no lo dijo el **37 %, el 25 % y el 18 %** de los que lo recibían. De los que no lo recibían, dijo que sí cerca del 1 %.

**Por qué se omite.** El recuerdo se borra: por cada mes desde el último pago, la omisión subía más de 3 puntos en dos de las encuestas. También influyen la vergüenza y las ganas de terminar.

**Qué consecuencias tiene.** Si se omite el bono, el ingreso del hogar sale más bajo y la pobreza, más alta. Y el programa parece llegar a menos gente.

## Un ejemplo resuelto
Son datos inventados. De 1000 hogares encuestados y buscados en la planilla:

| | Dice que sí | Dice que no | Total |
|:--|--:|--:|--:|
| Está | 210 | 90 | 300 |
| No está | 14 | 686 | 700 |

:::anota
$$\text{omisión}=\frac{\n{1}{90}}{\n{2}{300}}=30\,\%$$
1 arriba | reciben y no lo dicen
2 abajo | los que reciben
:::
La encuesta da $\frac{224}{1000}=22.4$ %, y lo reciben 30 %. **Los 14 de más tapan una parte de los 90 que faltan.**

**¿Y si la planilla está mal?** De los 14, algunos pueden estar inscritos con otro documento. Antes de decir que mienten, se revisa el [[enlazar-registros|enlace]].

## Problemas
### Parte que no lo dice
De 400 hogares que reciben un bono según el registro, 300 lo dicen en la encuesta. ¿Qué porcentaje lo omite?
:::respuesta 25 %
Correcto.
:::
:::si 75
Ese es el porcentaje que sí lo dice.
:::
:::si 33
Dividiste entre los que lo dicen. Va entre todos los que reciben.
:::
:::pista
Lo omiten 100.
:::
:::solución
$$\frac{100}{400}=25\,\%$$
:::
### Cobertura corregida
En una encuesta, el 18 % dice recibir el bono. Se sabe que el 25 % de los que reciben lo omite, y que nadie dice recibirlo sin que sea cierto. ¿Qué porcentaje lo recibe?
:::respuesta 24 %
Correcto.
:::
:::si 22.5
Le agregaste la cuarta parte de 18. El 18 % ya es tres cuartas partes del total.
:::
:::si 43
Sumaste dos porcentajes que tienen bases distintas.
:::
:::pista
18 es el 75 % de lo real.
:::
:::solución
$$\frac{18}{0.75}=24$$
Si también hubiera quien dice que sí sin recibir, ve [[corregir-clasificacion|porcentaje corregido]].
:::
### Dos grupos con distinta omisión
En la ciudad se omite el 35 % y en el campo, el 10 %. El programa llega igual a los dos. ¿Qué muestra la encuesta?
:::opciones
- Que llega más al campo :: Correcto. La diferencia viene de quién lo dice, y no de quién recibe. Por eso la omisión se mide en cada grupo.
- Que llega más a la ciudad :: En la ciudad se omite más, así que parece llegar menos.
- Que llega igual :: Llega igual, pero la encuesta ve al 65 % de unos y al 90 % de otros.
:::
:::pista
¿Qué parte de los que reciben se ve en cada lugar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El registro tiene errores.** Puede incluir a quien nunca cobró. Se lo compara con los pagos, y no con las inscripciones.
- **Solo se unió a quienes dieron permiso.** Pueden ser los que menos omiten. Ve [[permiso-enlace|permiso para unir con registros]].
- **No es el mismo período.** La encuesta pregunta por el último mes y la planilla es del año.
- **Recibe otro miembro del hogar.** Quien contesta dice que no, y es cierto para él.

## En R
```r
t <- matrix(c(210, 90, 14, 686), 2, byrow = TRUE, dimnames = list(c("esta", "no"), c("si", "no")))
round(100 * c(omision = t[1, 2] / sum(t[1, ]), encuesta = sum(t[, 1]) / sum(t), real = sum(t[1, ]) / sum(t)), 1)    # 30.0 22.4 30.0
c(100 * 100 / 400, 18 / .75)              # 25 24
```

## Para el informe
:::anota
"El 22.4 % de los hogares {1:declara} recibir el bono. {2:Al unir la encuesta con la planilla de pagos, lo recibe el 30 %}. {3:Tres de cada diez beneficiarios no lo mencionaron}."
1 arriba | se dice declara
2 abajo | la comprobación
3 abajo | el tamaño de la omisión
:::

## Dónde leerlo
- <a href="https://knowledge.uchicago.edu/record/10042/files/What-leads-to-measurement-errors-Evidence-from-reports-of-program-participation-in-three-surveys.pdf" target="_blank" rel="noreferrer">Un estudio sobre tres encuestas de Estados Unidos</a>, abierto y en inglés. Cuánto se omite y por qué.
