---
en: service multiplier method
simbolos: [M, P]
alias: [método del multiplicador, multiplier method, registro y encuesta, tamaño de un grupo con un registro, objeto repartido, unique object multiplier, cuántas personas hay según un servicio]
preguntas: ["¿Cómo uso un registro para saber cuántos son?", "¿Qué error tiene un total calculado con dos fuentes?"]
respuesta: "Un servicio sabe a cuántos del grupo atendió. Una encuesta al grupo dice qué parte fue atendida. Al dividir, sale cuántos son en total."
formula: |
  $$\hat N=\frac{\n{1}{M}}{\n{2}{P}}$$
  1 arriba | personas distintas en el registro
  2 abajo | parte del grupo que dice estar ahí
  lee | las personas del registro, divididas entre la parte del grupo que pasó por el servicio.
figura: multiplicador
confunde:
  - [captura, "**\"Con un registro completo no hace falta ningún margen.\"** Es falso. El error viene de la encuesta, y suele ser grande. En la otra ficha hay dos conteos y se cruzan los nombres. Aquí no se cruza a nadie: basta preguntar."]
---
## La idea
Una posta atendió a 450 trabajadoras sexuales en los últimos seis meses. En una encuesta a ese grupo, el 25 % dice haber ido a esa posta en ese tiempo. Entonces 450 es la cuarta parte: **son unas 1800.**

**Las dos fuentes tienen que hablar de lo mismo:**
- **Las mismas personas.** Si el registro incluye a menores y la encuesta no, no cuadra.
- **El mismo período y lugar.** Seis meses en las dos.
- **Personas, y no atenciones.** Quien fue tres veces cuenta una.

**También sirve un objeto.** Se reparten 500 llaveros distintos de todo lo que hay, uno por persona. Una semana después se pregunta en la encuesta quién recibió uno.

**El error suele ser grande.** El porcentaje está en el denominador. Si es chico, un cambio de pocos puntos mueve mucho el total.

## Un ejemplo resuelto
Son datos inventados. $M=450$, y en una encuesta de 300 personas $P=0.25$:
$$\hat N=\frac{450}{0.25}=1800$$

El error se calcula en proporción al total. Se supone que el diseño de la encuesta duplica la varianza, algo común cuando se llega a la gente por referidos:
:::anota
$$\sqrt{\n{1}{\frac{2\cdot0.75}{300\cdot0.25}}+\n{2}{\frac1{450}}}=0.149$$
1 abajo | la encuesta
2 arriba | el registro, casi nada
:::
El error estándar es el 15 % de 1800, unos 270. **El intervalo va de 1270 a 2330.**

**Casi todo viene de la encuesta.** Para achicarlo sirve más un servicio que use mucha gente. Con un $P$ de 0.50, el error bajaría a 9 %.

## Problemas
### Total con un registro
Un comedor registró a 600 personas distintas del grupo. En la encuesta, el 15 % dice haber ido. ¿Cuántas son en total?
:::respuesta 4000
Correcto.
:::
:::si 90
Multiplicaste. El registro es una parte del total, así que el total es mayor.
:::
:::si 706
Dividiste entre los que no fueron.
:::
:::pista
600 es el 15 %.
:::
:::solución
$$\frac{600}{0.15}=4000$$
:::
### Registro de atenciones
Una posta anotó 900 atenciones. Cada persona fue 1.5 veces en promedio. El 30 % del grupo dice haber ido. ¿Cuántas personas son?
:::respuesta 2000
Correcto.
:::
:::si 3000
Usaste atenciones. La encuesta pregunta por personas.
:::
:::si 4500
Multiplicaste por las visitas. Hay menos personas que atenciones.
:::
:::pista
¿Cuántas personas distintas hay detrás de 900 atenciones?
:::
:::solución
$$\frac{900}{1.5}=600\qquad\frac{600}{0.30}=2000$$
:::
### Períodos distintos
El registro es de todo el año. La encuesta preguntó: "¿Fue a la posta en los últimos tres meses?" ¿Qué pasa con el total?
:::opciones
- Sale demasiado alto :: Correcto. En tres meses va menos gente que en un año, así que el porcentaje es menor del que corresponde.
- Sale demasiado bajo :: Pasaría al revés: registro de tres meses y pregunta por el año.
- No cambia, porque las dos son de la misma posta :: Tienen que coincidir también en las fechas.
:::
:::pista
¿Está más alto o más bajo el número de abajo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La encuesta se hizo en el servicio.** Ahí todos dirán que sí. Se busca al grupo por otro camino.
- **La gente no recuerda o no quiere decirlo.** Si calla haber ido, $P$ baja y el total sube.
- **El registro repite personas.** Se cruzan por código. Una persona con tres códigos cuenta tres veces.
- **Se usa un solo servicio.** Con dos o tres distintos se ve cuánto cambia el total. Si dan 1800 y 4000, algún supuesto falla.

## En R
```r
mult <- function(M, P, n, deff = 2) { N <- M / P; ee <- sqrt(deff * (1 - P) / (n * P) + 1 / M); round(c(N = N, ee = ee * 100, li = N * (1 - 1.96 * ee), ls = N * (1 + 1.96 * ee))) }
mult(450, .25, 300)                        # 1800 15 1274 2326
mult(450, .50, 300)[["ee"]]                # 9
c(600 / .15, 900 / 1.5 / .30)              # 4000 2000
```

## Para el informe
:::anota
"Se estiman {1:unas 1800 personas (IC 95 %: 1270 a 2330)}, a partir de {2:450 atendidas en la posta y de una encuesta en la que el 25 % dijo haber ido}. {3:El intervalo no incluye errores del registro ni de la memoria}."
1 arriba | siempre con su margen, que es ancho
2 abajo | las dos fuentes
3 abajo | lo que queda fuera
:::

## Dónde leerlo
- <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5620454/" target="_blank" rel="noreferrer">Fearon y otros (2017)</a>, abierto y en inglés. El tamaño de muestra que pide este método.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8858560" target="_blank" rel="noreferrer">Una revisión de métodos para contar poblaciones clave</a>, abierta y en inglés. Ventajas y problemas de cada uno.
