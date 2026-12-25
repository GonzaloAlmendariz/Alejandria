---
en: interrupted time series, segmented regression
simbolos: ["β_2", "β_3", k, ITS]
alias: [series de tiempo interrumpidas, serie interrumpida, regresión segmentada, interrupted time series, segmented regression, ITS]
preguntas: ["La medida se aplicó en todo el país a la vez, ¿cómo mido su efecto?", "Tengo datos mensuales de muchos años, ¿puedo evaluar un cambio de norma?"]
respuesta: "Compara lo que pasó después de una medida con la continuación de la tendencia que había antes. Necesita muchas mediciones previas."
formula: |
  $$\text{efecto a los }k\text{ meses}=\n{1}{\beta_2}+\n{2}{\beta_3}\,\n{3}{k}$$
  1 arriba | el salto apenas empieza la medida
  2 abajo | lo que cambia la pendiente cada mes
  3 arriba | los meses desde que empezó
  lee | el salto inicial, más el cambio de pendiente multiplicado por los meses que pasaron.
figura: series-interrumpidas
confunde:
  - [did, "**\"Basta comparar el promedio de antes con el de después.\"** Es falso si ya había una tendencia. Aquí se compara con su continuación. Con otro grupo sin la medida se puede usar diferencias en diferencias, que además descuenta lo que cambió para todos."]
  - [rd, "También hay un salto en un corte. Ahí el corte es un puntaje y se comparan personas; aquí es una fecha y se compara el mismo lugar consigo mismo."]
---
## La idea
En enero entra en vigencia una ley en todo el país. No hay departamentos sin ley para comparar. Sí hay datos mensuales de varios años atrás.

La **serie de tiempo interrumpida** (*interrupted time series*) toma la tendencia previa y la extiende. Esa extensión es el contrafactual: lo que se supone que habría seguido pasando. El modelo más usado tiene cuatro números:
:::anota
$$Y_t=\n{1}{\beta_0+\beta_1t}+\n{2}{\beta_2D_t}+\n{3}{\beta_3(t-t_0)D_t}$$
1 arriba | la recta de antes, extendida
2 abajo | un salto cuando empieza la medida
3 arriba | un cambio de pendiente desde entonces
:::

- $Y_t$ | **El resultado del mes $t$.** |
- $t_0$ | **El mes en que empieza la medida.** |
- $D_t$ | **Vale 0 antes de $t_0$ y 1 desde ese mes.** |
- $\beta_2,\;\beta_3$ | **El salto y el cambio de pendiente.** |
- $k=t-t_0$ | **Los meses que pasaron** desde que empezó. |

**La forma del efecto se elige antes de mirar los datos.** Una multa puede actuar de golpe; una campaña, de a pocos. Si se prueban varias formas y se informa la que mejor sale, el resultado ya no se puede leer igual.

## Un ejemplo resuelto
Accidentes graves al mes en una ciudad. Antes de la norma la serie bajaba 0.5 al mes y en el mes anterior al cambio iba en 80. Con los datos posteriores se estima un salto de $-6$ y un cambio de pendiente de $-0.4$ por mes.

A los 10 meses:
:::anota
$$\n{1}{-6}+(\n{2}{-0.4})\cdot10=\n{3}{-10}$$
1 arriba | la bajada inmediata
2 abajo | lo que se agregó cada mes
3 arriba | 10 accidentes menos que con la tendencia previa
:::

El promedio simple de antes y después habría sumado a la norma la bajada que ya venía, y habría exagerado el efecto.

### Revisiones antes de informar
| Problema | Por qué importa | Qué se hace |
|---|---|---|
| Estaciones del año | Diciembre se parece a otro diciembre, no a noviembre | Agregar el mes al modelo, y tener varios años |
| Meses vecinos parecidos | El error estándar común sale demasiado chico | Usar errores que admitan autocorrelación |
| Otro cambio en la misma fecha | Su efecto se suma al de la medida | Comparar con una serie que solo recibió ese otro cambio |
| Cambio en la forma de medir | Un registro nuevo produce un salto | Preguntar a quien lleva el registro |

## Problemas
### Efecto a los seis meses
El salto es de $+3$ atenciones y la pendiente aumenta en 0.5 por mes. ¿Cuál es el efecto a los 6 meses?
:::respuesta 6
Correcto.
:::
:::si 3
Ese es solo el salto. En 6 meses la pendiente agregó otros 3.
:::
:::si 3.5
Sumaste la pendiente de un mes. Pasaron seis.
:::
:::pista
$3+0.5\cdot6$.
:::
:::solución
$3+0.5\cdot6=6$ atenciones más que si hubiera seguido la tendencia previa.
:::
### Promedio de antes y después
Una serie sube 2 por mes desde hace dos años. En el mes 13 empieza un programa que **no hace nada**. Promedias los meses 1 a 12 y los meses 13 a 24. ¿De cuánto sale la diferencia?
:::respuesta 24
Correcto. Toda es la tendencia que ya había.
:::
:::si 0
El programa no hace nada, pero la serie seguía subiendo 2 por mes.
:::
:::si 2
Eso sube en un mes. Entre el centro de los dos años hay 12.
:::
:::pista
¿Cuántos meses hay entre el centro de un año y el del siguiente?
:::
:::solución
El centro del primer año es el mes 6.5 y el del segundo, 18.5. Hay 12 meses de diferencia: $12\cdot2=24$. Con la tendencia extendida el efecto sale cero.
:::
### Una crisis en la misma fecha
Una norma sobre casinos entró en vigencia el mismo mes en que empezó una crisis económica. ¿Qué ayuda más a separar los dos cambios?
:::opciones
- La serie de otro gasto en diversión que la norma no tocó :: Correcto. Si la crisis baja los dos, lo que baje de más en casinos se puede atribuir a la norma.
- Más años de datos antes de la norma :: Mejoran la tendencia previa. No dicen nada de lo que ocurrió ese mes.
- Una curva en vez de una recta :: Cambia la forma de la proyección. Los dos hechos siguen juntos.
:::
:::pista
¿Qué serie sufrió la crisis y no la norma?
:::
:::solución
La primera. A esa segunda serie se le llama **control**. Con ella el diseño se acerca a [[did|diferencias en diferencias]].
:::

## Cuándo no vale
- **Para el seguimiento de cada mes** alcanza con algo más simple, el [[grafico-control|gráfico de control]].
- **Con pocos meses previos** la tendencia no se distingue del azar. No hay un número fijo que baste: depende de cuánto varía la serie y de si tiene estaciones.
- **Si la medida se anunció antes,** la gente pudo adelantarse y la tendencia previa ya está contaminada.
- **Si se aplicó de a pocos,** no hay una fecha clara. Se puede dejar fuera el periodo de transición, siempre que se diga.
- **Muy lejos de la fecha** la recta extendida deja de ser creíble. El efecto a 5 años con 2 años previos depende casi solo de la recta.
- **Si la serie sube y baja con la época del año,** primero se separa esa parte: [[descomposicion-serie|tendencia y estación del año]].
- **Si el efecto tarda en llegar** o no se sabe la fecha del cambio, están [[efecto-repartido]] y [[quiebre-serie]].

## En R
```r
set.seed(5)
d <- data.frame(t = 1:48); d$despues <- as.integer(d$t >= 25); d$k <- pmax(0, d$t - 25)
d$y <- 90 - 0.5 * d$t - 6 * d$despues - 0.4 * d$k + rnorm(48, 0, 2)
m <- lm(y ~ t + despues + k, data = d)
round(coef(m), 2)
sum(coef(m)[c("despues", "k")] * c(1, 10))      # efecto a los 10 meses, cerca de -10
# errores que admiten meses vecinos parecidos
# library(sandwich); library(lmtest); coeftest(m, vcov = NeweyWest(m))
```

## Para el informe
:::anota
"A los diez meses hubo 10 accidentes graves menos al mes {1:de los que se esperaban según la tendencia de los cuatro años previos}. {2:No hubo una ciudad sin la norma para comparar}."
1 arriba | contra qué se comparó
2 abajo | la principal limitación, dicha en el mismo párrafo
:::

## Dónde leerlo
- Bernal, Cummins y Gasparrini, 2017, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5407170" target="_blank" rel="noreferrer">Interrupted time series regression for the evaluation of public health interventions: a tutorial</a>, en inglés y de acceso libre. Va paso por paso, con datos y código.
