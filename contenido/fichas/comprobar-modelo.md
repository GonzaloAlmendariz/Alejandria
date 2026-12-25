---
en: posterior predictive check
simbolos: ["ỹ"]
alias: [comprobación predictiva, chequeo posterior predictivo, datos simulados del modelo, posterior predictive check, ppc, pp_check]
preguntas: ["¿Mi modelo se parece a mis datos?", "¿Cómo reviso un modelo sin una prueba de hipótesis?"]
respuesta: "Se simulan muchas bases con el modelo ya estimado. Si la base real se distingue de ellas en algo que importa, el modelo no sirve para eso."
formula: |
  $$P\big(\n{1}{T(\tilde y)}\ge\n{2}{T(y)}\big)$$
  1 arriba | una medida en las bases simuladas
  2 abajo | la misma medida en la base real
  lee | la probabilidad de que la medida en una base simulada sea por lo menos la observada.
figura: comprobar-modelo
confunde:
  - [diagnostico, "El diagnóstico de una regresión mira sus residuos. Esto sirve para cualquier modelo que pueda simular datos."]
  - [valor-p, "**\"Salió 0.40, así que el modelo es correcto.\"** Es falso: el modelo reproduce esa medida, y puede fallar en otra. Tampoco sirve para rechazar en 0.05: dice en qué se equivoca y cuánto."]
---
## La idea
Un modelo es una máquina de producir datos. Ya estimado, se le pide que produzca bases del mismo tamaño que la tuya, y se comparan.

**La pregunta importante es en qué se comparan.** Un modelo casi siempre reproduce el promedio, porque se ajustó a él. Hay que elegir algo que le importe al estudio y que el modelo no haya usado:
- cuántos ceros hay;
- el valor más alto;
- la varianza;
- la diferencia entre la costa y la sierra.

Si la base real queda en un extremo de las simuladas, el modelo no entiende esa parte de los datos.

## Un ejemplo resuelto
100 hogares visitaron la posta 200 veces en un año, 2 en promedio. 33 hogares no fueron nunca.

Un modelo de [[poisson|Poisson]] con media 2 da
:::anota
$$P(0)=e^{-2}=0.135\ \Rightarrow\ \n{1}{13.5}\text{ hogares},\quad\text{desviación }\n{2}{3.4}$$
1 abajo | con cero visitas, de 100
2 abajo | $\sqrt{100\cdot0.135\cdot0.865}$
:::

Los 33 observados están a casi 6 desviaciones. En miles de bases simuladas no sale ninguna así. Si el informe necesita saber **cuántos hogares no usan la posta**, este modelo no sirve. Para el promedio sí.

Una [[binomial-negativa|binomial negativa]] con la misma media y dispersión 1 da $P(0)=1/3$: 33 hogares. Se vuelve a simular, y esta vez los ceros coinciden. Después se mira otra cosa, como el hogar con más visitas.

## Problemas
### Ceros esperados
Un modelo de Poisson tiene media 1. En 200 casos, ¿cuántos ceros espera?
:::respuesta 73.6 0.5
Correcto.
:::
:::si 0.37
Esa es la proporción. Se pide la cantidad.
:::
:::pista
$e^{-1}=0.368$.
:::
:::solución
$200\cdot0.368=73.6$.
:::
### Distancia a lo simulado
Las bases simuladas tienen un máximo de 9 en promedio, con desviación de 1.5. En la real el máximo es 15. ¿A cuántas desviaciones está?
:::respuesta 4
Correcto.
:::
:::si 6
Falta dividir entre la desviación.
:::
:::pista
$(15-9)/1.5$.
:::
:::solución
$4$. El modelo no espera casos tan extremos. Antes de cambiarlo se revisa si ese 15 está bien digitado.
:::
### Elección de la medida
Un modelo de ingresos con curva normal reproduce bien el promedio y la desviación. El estudio quiere saber cuántos viven con menos de 400 soles. ¿Qué se compara?
:::opciones
- La parte de casos bajo 400 soles, en las bases simuladas y en la real :: Correcto. Es lo que el informe va a decir. Una curva normal incluso puede dar ingresos negativos.
- El promedio, que ya coincide :: Coincide porque el modelo se ajustó para eso.
- Nada, el modelo ya fue aprobado :: Fue aprobado para el promedio. Otra pregunta pide otra revisión.
:::
:::pista
¿Qué cifra va a ir en el informe?
:::
:::solución
Un modelo se revisa para un uso. Este puede servir para comparar promedios y fallar en la parte baja.
:::

## Cuándo no vale
- **No dice si el modelo predice bien datos nuevos.** Usa los mismos con los que se estimó. Para eso está la [[validacion-cruzada|validación cruzada]].
- **Con muchas medidas,** alguna saldrá en un extremo por azar. Se eligen pocas y se dice cuáles.
- **No prueba causas.** Un modelo puede imitar los datos y tener las flechas al revés.
- **Con pocos casos,** casi cualquier modelo pasa.

## En R
```r
set.seed(1); y0 <- 33
pois <- replicate(20000, sum(rpois(100, 2) == 0))
nb <- replicate(20000, sum(rnbinom(100, size = 1, mu = 2) == 0))
c(mean(pois), mean(pois >= y0))                        # 13.5 y 0
c(mean(nb), mean(nb >= y0))                            # 33.3 y 0.56
# con un modelo de brms o rstanarm: pp_check(fit, type = "stat", stat = function(y) mean(y == 0))
```

## Para el informe
"Se simularon 20 000 bases con cada modelo. Con el de Poisson se esperan 13 hogares sin visitas y se observaron 33, así que se usó una binomial negativa, que espera 33."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-10" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 10</a>, de Johnson, Ott y Dogucu, en inglés: tres preguntas para revisar un modelo (si es justo, qué tan equivocado está y qué tan bien predice) y qué hacer si falla.
