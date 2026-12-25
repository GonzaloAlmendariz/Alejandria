---
en: linear probability model
simbolos: []
alias: [modelo lineal de probabilidad, linear probability model, LPM, MLP econometría, regresión lineal con resultado binario, regresión lineal con sí o no]
preguntas: ["¿Puedo usar una regresión común si el resultado es sí o no?", "¿Por qué los economistas no usan logística?"]
respuesta: "Una recta también sirve para un resultado de sí o no. Su coeficiente se lee en puntos porcentuales. Cerca de 0 y de 100 % puede predecir porcentajes imposibles."
formula: |
  $$\n{1}{30\,\%}+\n{2}{15}\cdot1=45\,\%$$
  1 arriba | terminan sin tutoría
  2 abajo | puntos que agrega la tutoría
  lee | treinta por ciento más quince puntos, cuarenta y cinco.
figura: recta-si-no
confunde:
  - [si-no, "La logística nunca sale de 0 a 100 %, y su coeficiente hay que traducirlo. La recta se lee sola y se puede salir."]
  - [efecto-promedio, "**\"Con logística no se pueden informar puntos porcentuales.\"** Sí se puede. El efecto promedio los calcula, y suele dar casi lo mismo que la recta."]
---
## La idea
El resultado vale 1 si el alumno terminó y 0 si no. El promedio de unos y ceros es un porcentaje. **Una regresión sobre unos y ceros describe cómo cambia ese porcentaje.** Se llama modelo lineal de probabilidad.

**Con dos grupos es exacta.** El coeficiente es la diferencia entre los dos porcentajes, igual a la que saldría restando a mano. En un experimento es lo más claro que se puede informar.

**Con una variable de muchos valores es una aproximación.** Una recta sube siempre lo mismo, y un porcentaje no puede: de 95 % no se sube 10 puntos. Entre 20 y 80 % la recta y la logística casi coinciden. Fuera de esa zona se separan.

**El error estándar común está mal.** Un resultado de sí o no varía más cerca de 50 % que cerca de 0 o de 100 %. Se piden siempre errores robustos.

| Para | Conviene |
|:--|:--|
| Informar un efecto en puntos, con sorteo | La recta |
| Muchos controles por grupo, en un panel | La recta |
| Predecir la probabilidad de una persona | La logística |
| Resultados raros, de menos de 10 % | La logística |

## Un ejemplo resuelto
De 200 alumnos sin tutoría terminaron 60. De 200 con tutoría terminaron 90. Son datos inventados.

:::anota
$$\n{1}{\frac{60}{200}}=30\,\%\qquad\n{2}{\frac{90}{200}-\frac{60}{200}}=15\;\text{puntos}$$
1 arriba | el punto de partida de la recta
2 abajo | su coeficiente
:::

**Con las horas de tutoría en lugar del grupo,** la recta sale $20\,\%+15$ puntos por hora. Con 4 horas da 80 %. Con 6 horas da 110 %, que no existe.

El coeficiente de 15 puntos todavía describe bien lo que pasa entre 0 y 4 horas, que es donde están casi todos. **Lo que no se puede usar es la predicción para 6 horas.**

## Problemas
### Fuera de rango
Una recta para la probabilidad de asistir da 25 % más 12 puntos por cada visita. ¿Qué predice para 7 visitas?
:::respuesta 109 0.5 %
Correcto.
:::
:::si 84
Falta el punto de partida, 25 %.
:::
:::si 100
Ese es el máximo posible. La recta no lo sabe.
:::
:::pista
$25+12\cdot7$.
:::
:::solución
$25+84=109\,\%$. Para esa pregunta se usa una logística.
:::
### Coeficiente de un grupo
Sin recordatorio asistieron 80 de 400 citados. Con recordatorio, 112 de 400. ¿Cuánto vale el coeficiente de la recta, en puntos porcentuales?
:::respuesta 8 0.05 puntos
Correcto.
:::
:::si 32
Son 32 personas más. Falta pasarlas a porcentaje.
:::
:::si 40
Ese es el aumento relativo: 8 sobre 20.
:::
:::pista
$112/400-80/400$.
:::
:::solución
$28-20=8$ puntos.
:::
### Una interacción sospechosa
La probabilidad de tener diabetes es 2 % a los 20 años y 25 % a los 70. La recta encuentra que la diferencia entre dos grupos crece mucho con la edad. La logística no encuentra nada. ¿Qué se informa?
:::opciones
- Las dos escalas: en puntos la diferencia crece, en veces es la misma :: Correcto. Con 2 % casi no hay lugar para una diferencia de puntos.
- Solo la recta, porque salió significativa :: La significancia no dice cuál escala responde la pregunta.
- Que un modelo está mal calculado :: Los dos están bien. Miden la diferencia de dos maneras.
:::
:::pista
Si un grupo tiene siempre 1.5 veces los momios del otro, ¿cuántos puntos son a los 20 y a los 70?
:::
:::solución
Es el tema de [[interaccion-escala]]. Se dice qué escala se usó y por qué.
:::

## Cuándo no vale
- **Con probabilidades cerca de 0 o de 100 %** la recta describe mal y predice fuera de rango.
- **Si lo que se quiere es la probabilidad de cada persona,** por ejemplo para ordenar una lista de visitas.
- **Recortar las predicciones a 100 %** esconde el problema. No lo arregla.
- **Si toda la gente está entre 20 y 80 %,** discutir cuál usar no cambia nada.

## En R
```r
tutoria <- rep(0:1, each = 200); termino <- c(rep(1:0, c(60, 140)), rep(1:0, c(90, 110)))
recta <- lm(termino ~ tutoria)
round(100 * coef(recta), 1)                              # 30 y 15
# sandwich y lmtest: coeftest(recta, vcov = vcovHC(recta))
curva <- glm(termino ~ tutoria, family = binomial)
round(100 * diff(predict(curva, data.frame(tutoria = 0:1), type = "response")), 1)   # 15
```

## Para el informe
"Terminó el 45 % de quienes recibieron tutoría y el 30 % del resto, 15 puntos más. Se usó una regresión lineal con errores robustos."

## Dónde leerlo
<a href="https://statisticalhorizons.com/in-defense-of-logit-part-1/" target="_blank" rel="noreferrer">Paul Allison</a> resume los argumentos a favor de la recta y explica por qué él prefiere la logística. En inglés.
