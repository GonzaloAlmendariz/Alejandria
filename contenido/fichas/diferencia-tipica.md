---
en: Hodges-Lehmann estimator
simbolos: []
alias: [estimador de Hodges-Lehmann, Hodges-Lehmann, diferencia mediana entre pares, desplazamiento entre grupos, tamaño del efecto de Mann-Whitney]
preguntas: ["La prueba de Mann-Whitney salió significativa, ¿de cuánto es la diferencia?", "¿Cómo comparo dos grupos si hay valores extremos?"]
respuesta: "Se resta cada dato de un grupo con cada dato del otro y se toma la mediana. Da la diferencia que acompaña a Mann-Whitney."
confunde:
  - [mann-whitney, "La prueba dice si un grupo tiende a tener valores más altos. Aquí se estima cuánto más altos."]
  - [dos-medias, "Allí se restan los promedios. Un solo valor extremo cambia el resultado."]
---
## La idea
Mann-Whitney da un valor p y no dice de cuánto es la diferencia. Para eso se comparan **todas las parejas posibles,** una persona de cada grupo:
:::anota
$$\hat\Delta=\n{1}{\text{mediana}}\n{2}{(b_j-a_i)}$$
1 abajo | la del medio
2 arriba | cada resta posible entre los grupos
:::
Con 30 y 40 personas hay 1200 restas. La mediana de ellas es la diferencia típica entre una persona de un grupo y una del otro.

**No siempre es la resta de las dos medianas.** Coinciden si las dos distribuciones tienen la misma forma y una está corrida. Si las formas son distintas, cada número contesta otra pregunta.

La parte de restas mayores que cero también se informa: es la **probabilidad de que una persona del segundo grupo supere a una del primero.**

## Un ejemplo resuelto
Minutos que tardan cuatro personas con el formulario actual: 10, 12, 15 y 18. Con el nuevo: 14, 16, 21 y 40. Datos inventados.

Las 16 restas, ordenadas:

$-4$, $-2$, $-1$, 1, 2, 3, 4, **4, 6,** 6, 9, 11, 22, 25, 28 y 30.

:::anota
$$\hat\Delta=\frac{\n{1}{4}+\n{2}{6}}{2}=5$$
1 arriba | la octava
2 arriba | la novena
:::

| Comparación | Minutos más |
|:--|--:|
| Resta de promedios | 9 |
| Hodges-Lehmann | 5 |

La persona de 40 minutos casi duplica la resta de promedios. En 13 de las 16 parejas, el formulario nuevo tardó más: 81 %.

**Con cuatro y cuatro personas no se puede concluir.** El intervalo del 95 % ocupa casi todas las restas: de $-4$ a 30.

## Problemas
### Tres contra dos
Grupo A: 5, 8 y 9. Grupo B: 10 y 14. ¿Cuál es la diferencia de Hodges-Lehmann?
:::respuesta 5 0.001
Correcto.
:::
:::si 4
Restaste las medianas: $12-8$. Aquí las formas son distintas y no coincide.
:::
:::si 4.67
Es la resta de los promedios.
:::
:::pista
Las seis restas son 5, 2, 1, 9, 6 y 5.
:::
:::solución
Ordenadas: 1, 2, 5, 5, 6 y 9. La mediana es 5.
:::
### Cantidad de restas
Un grupo tiene 25 personas y el otro, 32. ¿Cuántas restas se calculan?
:::respuesta 800 0.001
Correcto.
:::
:::si 57
Sumaste las personas. Cada una se compara con todas las del otro grupo.
:::
:::pista
Multiplica.
:::
:::solución
$25\cdot32=800$.
:::
### Escala de 1 a 5
Con una pregunta de satisfacción de 1 a 5, la diferencia da 0 y el valor p, 0.01. ¿Cómo puede ser?
:::opciones
- Hay muchos empates, y más de la mitad de las restas puede quedar repartida alrededor de cero :: Correcto. Con pocas respuestas posibles, esta medida casi no se mueve.
- La prueba está equivocada :: Puede haber una diferencia que la mediana de las restas no muestra.
- No hay ninguna diferencia :: El valor p señala una. Hay que verla con otro resumen.
:::
:::pista
¿Cuántos valores distintos pueden tener las restas?
:::
:::solución
Se informa el porcentaje de cada respuesta por grupo, o la probabilidad de que una persona supere a la otra.
:::

## Cuándo no vale
- **Pocas respuestas posibles.** Con escalas cortas salta de entero en entero.
- **Las formas son muy distintas.** Un grupo puede tener más valores altos y también más valores bajos. Un solo número lo esconde.
- **Se necesita el costo o el tiempo total.** Ahí hace falta la resta de promedios.

## En R
```r
a <- c(10, 12, 15, 18); b <- c(14, 16, 21, 40)
d <- outer(b, a, "-")
median(d); mean(d > 0)                       # 5 y 0.8125
mean(b) - mean(a)                            # 9
wilcox.test(b, a, conf.int = TRUE)$conf.int  # de -4 a 30
```

## Para el informe
"El formulario nuevo tardó 5 minutos más (diferencia mediana entre parejas, intervalo de 95 %: $-4$ a 30). La muestra es muy chica para concluir."

## Dónde leerlo
La <a href="https://support.sas.com/documentation/cdl/en/statug/63962/HTML/default/statug_npar1way_a0000000201.htm" target="_blank" rel="noreferrer">documentación de SAS</a> da la fórmula y el intervalo. Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6377068" target="_blank" rel="noreferrer">artículo en PubMed Central</a> muestra sus límites con escalas cortas. En inglés.
