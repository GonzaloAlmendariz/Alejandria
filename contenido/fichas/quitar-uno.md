---
en: jackknife
simbolos: []
alias: [jackknife, navaja, dejar uno fuera, error por exclusión, sesgo por jackknife]
preguntas: ["¿Cómo saco un margen si no hay fórmula?", "¿Qué pasa con mi resultado si quito a una persona?"]
respuesta: "Se recalcula el resultado quitando un caso cada vez. Lo que cambia entre esas cuentas da el error estándar y una estimación del sesgo."
confunde:
  - [replicas, "En una encuesta se quita un conglomerado entero y se corrigen los pesos. Aquí se quita una persona de una muestra simple."]
  - [validacion-cruzada, "También deja casos fuera, para medir qué tan bien predice. Aquí se mide cuánto varía un resultado."]
---
## La idea
Con $n$ casos se hacen $n$ cuentas, cada una sin uno de ellos. Si el resultado casi no cambia, es estable. Con $\hat\theta_{(i)}$ para la cuenta sin el caso $i$, y su promedio $\hat\theta_{(\cdot)}$:
:::anota
$$\text{EE}=\sqrt{\n{1}{\frac{n-1}{n}}\n{2}{\sum(\hat\theta_{(i)}-\hat\theta_{(\cdot)})^2}}$$
1 abajo | agranda la variación
2 arriba | cuánto cambian las cuentas
:::
**Por qué se agranda.** Dos de esas cuentas comparten casi todos los casos y se parecen mucho más que dos muestras distintas. El factor lo compensa. Con la media da exactamente $s/\sqrt n$.

**También estima el sesgo:** $(n-1)(\hat\theta_{(\cdot)}-\hat\theta)$. Sirve para cocientes y otras cuentas que se tuercen un poco con pocos datos.

## Un ejemplo resuelto
Cinco hogares inventados gastan 30, 45, 25, 60 y 40 soles en 3, 5, 2, 8 y 2 almuerzos. El gasto por almuerzo es $200/20=10$ soles.

| Hogar que se quita | Gasto por almuerzo |
|--:|--:|
| 1 | $170/17=10$ |
| 2 | $155/15=10.33$ |
| 3 | $175/18=9.72$ |
| 4 | $140/12=11.67$ |
| 5 | $160/18=8.89$ |

El promedio de las cinco es 10.12. Las distancias al cuadrado suman 4.13:
:::anota
$$\sqrt{\n{1}{\tfrac45}\cdot\n{2}{4.13}}=1.82$$
1 abajo | $(5-1)/5$
2 arriba | suma de cuadrados
:::
El sesgo estimado es $4\cdot0.122=0.49$ soles, y la cuenta corregida, 9.51. Es poco al lado del error de 1.82, y se puede dejar en 10.

**De paso se ve quién manda.** Sin el hogar 4 sube a 11.67. Es el que más mueve el resultado.

## Problemas
### Error con cuatro cuentas
Con cuatro casos, las cuentas sin cada uno dan 9, 10, 11 y 10. ¿Cuál es el error estándar?
:::respuesta 1.22 0.01
Correcto.
:::
:::si 0.82
Es la desviación común de las cuatro cuentas. Se parecen demasiado entre sí y hay que agrandar.
:::
:::pista
El promedio es 10 y los cuadrados suman 2.
:::
:::solución
$\sqrt{(3/4)\cdot2}=1.22$.
:::
### Sesgo de un cociente
Con 20 casos, el cociente es 3.00 y el promedio de las 20 cuentas es 3.01. ¿Cuánto es el sesgo estimado?
:::respuesta 0.19 0.001
Correcto. El valor corregido sería 2.81.
:::
:::si 0.01
Falta multiplicar por $n-1$.
:::
:::pista
$19\cdot0.01$.
:::
:::solución
$19\cdot0.01=0.19$.
:::
### Error de una mediana
Alguien usa este método para la mediana de 10 datos y ve que las diez cuentas solo dan dos valores distintos. ¿Es un problema?
:::opciones
- Sí, para la mediana este método no da un buen error estándar :: Correcto. Quitar un caso la hace saltar entre dos vecinos y no muestra cuánto varía de verdad.
- No, quiere decir que la mediana es muy estable :: Los dos valores salen siempre, sea estable o no.
- Sí, hay que repetirlo con otros datos :: Pasaría lo mismo con cualquier lista.
:::
:::pista
¿Qué mediana queda al quitar un dato de abajo? ¿Y uno de arriba?
:::
:::solución
Para la mediana se usa [[intervalo-mediana]], o un remuestreo con reposición.
:::

## Cuándo no vale
- **Medianas y percentiles.** Cambian a saltos.
- **Conglomerados y estratos.** Se quita la unidad de la primera etapa, no la persona: [[replicas]].
- **Casos relacionados en el tiempo.** Quitar un mes no equivale a tener otra muestra.

## En R
```r
gasto <- c(30, 45, 25, 60, 40); alm <- c(3, 5, 2, 8, 2); n <- 5
r <- sum(gasto) / sum(alm)
ri <- sapply(1:n, function(i) sum(gasto[-i]) / sum(alm[-i])); round(ri, 2)
round(sqrt((n - 1) / n * sum((ri - mean(ri))^2)), 2)   # 1.82
round((n - 1) * (mean(ri) - r), 2)                     # 0.49
```

## Para el informe
"El gasto por almuerzo es de 10 soles (error estándar de 1.8, por jackknife). El hogar con más almuerzos es el que más influye: sin él, el resultado sería 11.7."

## Dónde leerlo
Los <a href="https://math.montana.edu/jobo/thainp/jack.pdf" target="_blank" rel="noreferrer">apuntes de la Universidad Estatal de Montana</a> dan las fórmulas del sesgo y del error, y el caso de la mediana donde falla. En inglés.
