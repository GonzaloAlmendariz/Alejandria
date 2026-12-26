---
en: Table 2 fallacy
simbolos: []
alias: [falacia de la tabla 2, table 2 fallacy, interpretar controles, coeficiente de un control, factores asociados en una sola regresión]
preguntas: ["¿Puedo interpretar todos los coeficientes de la tabla?", "La regresión se hizo para un programa. ¿Qué dice el coeficiente de la educación?"]
respuesta: "Una regresión se arma para un efecto. El coeficiente de cada control contesta otra pregunta, casi siempre su efecto sin contar lo que pasa por las demás."
confunde:
  - [tabla, "Allí se aprende a leer cada columna. Aquí, qué coeficientes tienen derecho a leerse como un efecto."]
  - [coeficiente, "\"A igualdad de lo demás\" es correcto para todos. Lo que cambia es si \"lo demás\" incluye parte del propio efecto."]
---
## La idea
Se quiere el efecto de una capacitación en el sueldo. Se controla la educación, porque influye en las dos cosas. Bien hecho para la capacitación.

La tabla muestra también el coeficiente de la educación, y es tentador leerlo igual. **Pero la educación actúa en parte haciendo que la gente se capacite.** Esa parte quedó fuera, porque la capacitación está en la regresión:
:::anota
$$\text{total}=\n{1}{\text{directo}}+\n{2}{(\text{educación}\to\text{capacitación})}\cdot\n{3}{(\text{capacitación}\to\text{sueldo})}$$
1 abajo | el coeficiente de la tabla
2 arriba | cuánto más se capacita
3 abajo | cuánto suma capacitarse
:::

Hay algo peor. Las causas comunes que se controlaron son las de la capacitación. **Las de la educación, quizá no.** El coeficiente de la capacitación puede ser confiable y el de la educación, no, en la misma tabla.

## Un ejemplo resuelto
La regresión inventada del sueldo mensual, en soles:

| Variable | Coeficiente | Cómo se lee |
|:--|--:|:--|
| Capacitación | 300 | Efecto de capacitarse |
| Un año más de educación | 200 | Efecto directo, sin contar que lleva a capacitarse |

Cada año de educación sube en 20 puntos la probabilidad de capacitarse. El efecto total de un año es
:::anota
$$\n{1}{200}+\n{2}{0.20}\cdot\n{3}{300}=260$$
1 abajo | directo
2 arriba | más gente capacitada
3 abajo | efecto de capacitarse
:::
Quien lea 200 como "lo que vale un año de educación" se queda corto en 60 soles.

**Qué poner en el informe:** el coeficiente de la capacitación en la tabla y los controles en una nota. Si también interesa la educación, otra regresión, con su propia lista.

## Problemas
### Efecto total de un control
El coeficiente directo de la educación es 120. Cada año sube en 5 puntos la probabilidad de participar, y participar suma 400. ¿Cuál es el efecto total de un año?
:::respuesta 140 0.01 soles
Correcto.
:::
:::si 120
Falta lo que pasa por la participación.
:::
:::pista
$120+0.05\cdot400$.
:::
:::solución
$120+20=140$.
:::
### Parte que no se ve
El efecto total de una variable es 140 y su coeficiente directo, 120. ¿Qué porcentaje del total queda fuera de la tabla?
:::respuesta 14.3 0.05 %
Correcto.
:::
:::si 16.7
Dividiste entre 120. La base es el total.
:::
:::pista
$20/140$.
:::
:::solución
$20/140=0.143$.
:::
### Lista de factores
Un estudio pone diez variables en una regresión de la anemia y titula "Factores que causan la anemia", con los diez coeficientes. ¿Qué se le observa?
:::opciones
- Cada variable necesita su propia lista de controles :: Correcto. Una sola regresión no sirve para diez preguntas causales.
- Nada, todas están ajustadas por las demás :: Ajustar por una consecuencia borra parte del efecto.
- Que faltan los valores p :: Con ellos seguiría sin saberse qué mide cada coeficiente.
:::
:::pista
¿Alguna de las diez es consecuencia de otra?
:::
:::solución
El ingreso lleva a comer mejor. Con la dieta en el modelo, el coeficiente del ingreso ya no cuenta esa parte. Se puede titular "variables asociadas" y explicar qué significa.
:::

## Cuándo no vale
- **Se quiere predecir.** Si nadie va a leer los coeficientes como efectos, no hay problema.
- **Hubo un diseño para varias causas a la vez,** como un [[diseno-factorial]] con sorteo de cada una.
- **La variable no influye en ninguna otra del modelo** y sus causas comunes también se controlaron. Su coeficiente sí es su efecto.

## En R
```r
set.seed(5); n <- 1e5; edu <- rnorm(n, 11, 2)
cap <- rbinom(n, 1, pmin(pmax(0.4 + 0.1 * (edu - 11), 0), 1))
sueldo <- 1000 + 200 * edu + 300 * cap + rnorm(n, 0, 400)
round(coef(lm(sueldo ~ cap + edu))[-1], -1)     # 300 y 200: el segundo es solo el directo
round(coef(lm(sueldo ~ edu))[2], -1)            # 230, el total: aquí un año sube la capacitación en casi 10 puntos
200 + 0.20 * 300                                # 260, el del ejemplo
```

## Para el informe
"El modelo se diseñó para estimar el efecto de la capacitación. Los coeficientes de educación, edad y zona figuran en el anexo y no deben leerse como efectos de esas variables."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/3626058" target="_blank" rel="noreferrer">artículo de Westreich y Greenland</a> puso nombre a este error, con un ejemplo de salud, y recomienda qué mostrar en la tabla. En inglés.
