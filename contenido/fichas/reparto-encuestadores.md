---
en: interpenetrated design, interviewer variance
simbolos: []
alias: [muestra interpenetrada, asignación cruzada, reparto al azar de encuestadores, interpenetrated sampling, medir el efecto del encuestador]
preguntas: ["¿Cómo sé si la diferencia es de la zona o del encuestador?", "¿Cómo mido la huella de cada encuestador?"]
respuesta: "Se sortea qué encuestador va a qué casas dentro de la misma zona. Así todos reciben gente parecida, y lo que difieren sus resultados se debe a ellos."
formula: |
  $$\hat\rho_e=\frac{\n{1}{E}-\n{2}{D}}{E+(m-1)D}$$
  1 arriba | variación entre los promedios de cada encuestador
  2 arriba | variación entre las personas de un mismo encuestador
  lee | lo que varía entre encuestadores menos lo que varía dentro, entre la primera más las demás entrevistas por la segunda.
figura: reparto-encuestadores
confunde:
  - [icc, "**\"Los promedios de los encuestadores difieren, así que influyen en la respuesta.\"** Es falso si cada uno trabajó en su barrio: puede ser el barrio. La cuenta es la de la otra ficha. Aquí se arregla el reparto para que se pueda leer."]
---
## La idea
Ana encuesta en el norte y Beto en el sur. A Ana le sale 60 % y a Beto, 45 %. ¿Es el lugar o es cómo preguntan? Con ese reparto no hay manera de saberlo.

**La solución se decide antes de salir.** En cada zona trabajan dos o más personas, y se sortea a quién le toca cada casa. El azar les da gente parecida. Lo que quede de diferencia es de ellos.

**No hace falta cruzar todo.** Basta con hacerlo en una parte de las zonas. Cuesta más viajes, porque dos personas van al mismo sitio.

**$E$ y $D$ salen de la tabla del análisis de varianza.** $E$ es el cuadrado medio entre encuestadores y $D$, el de adentro. Si $E$ sale menor que $D$, el resultado es negativo y se lee como cero.

**Cambia mucho según la pregunta.** En un experimento de Uganda se emparejó al azar a encuestadores con encuestados. En muchas preguntas el efecto fue mínimo. En las de preferencias políticas llegó a más de 30 % de la variación.

## Un ejemplo resuelto
Son datos inventados. Doce encuestadores hicieron 20 entrevistas cada uno, sorteadas dentro de las mismas zonas. La tabla da $E=0.35$ y $D=0.21$.
:::anota
$$\frac{\n{1}{0.35}-0.21}{0.35+\n{2}{19}\cdot0.21}=0.032$$
1 arriba | si nadie influyera, sería parecido a 0.21
2 abajo | 20 entrevistas menos una
:::
**La huella es de 0.03.** Parece poco. Con 60 entrevistas por persona casi triplica la varianza: $1+59\cdot0.032=2.9$.

## Problemas
### Huella de un equipo
Con 10 entrevistas por persona, el cuadrado medio entre encuestadores es 6 y el de adentro, 4. ¿Cuánto vale la correlación? Usa dos decimales.
:::respuesta 0.05 0.003
Correcto.
:::
:::si 1.5
Es la división de uno entre otro. Dice si hay efecto, y no cuánto pesa.
:::
:::si 0.33
Falta multiplicar el de adentro por las otras 9 entrevistas.
:::
:::pista
$6-4$ arriba y $6+9\cdot4$ abajo.
:::
:::solución
$$\frac{6-4}{6+9\cdot4}=\frac{2}{42}\approx0.05$$
:::
### Margen entre dos encuestadores
En la misma zona, por sorteo, dos personas hicieron 100 entrevistas cada una, con resultados cercanos a 50 %. ¿Desde cuántos puntos de diferencia se sospecha que no es casualidad? Redondea al entero.
:::respuesta 14 0.2
Correcto. Con 100 cada uno solo se ven huellas grandes.
:::
:::si 10
Es el margen de uno solo. Aquí varían los dos.
:::
:::si 7
Es el error estándar de la diferencia. Falta multiplicar por 1.96.
:::
:::pista
$1.96\sqrt{0.25/100+0.25/100}$.
:::
:::solución
$$196\sqrt{\frac{0.25}{100}+\frac{0.25}{100}}\approx14$$
:::
### Quién va a las casas difíciles
La supervisora reasigna: las casas que rechazaron a los nuevos pasan a la encuestadora con más experiencia. Al final, ella tiene resultados distintos. ¿Se debe a su manera de preguntar?
:::opciones
- No se sabe, porque ya no recibió gente al azar :: Correcto. Quien rechaza primero suele ser distinto. Para medir la huella se usan solo las casas del sorteo original.
- Sí, porque el reparto inicial fue al azar :: El cambio de casas deshizo el sorteo.
- No, porque tiene experiencia :: La experiencia también puede cambiar las respuestas.
:::
:::pista
¿Siguen siendo parecidas las personas que le tocaron?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Cada quien trabaja en una zona distinta.** El número sale, y mezcla dos cosas. Hay métodos que intentan separarlas con más supuestos.
- **Son pocos encuestadores.** Con cinco personas, la huella se mide muy mal.
- **Se quiere saber quién lo hace bien.** Aquí se ve quién difiere. Para saber quién acierta hay que comparar con algo verdadero, como una [[supervision|revisita]].
- **El idioma obliga.** Si solo dos personas hablan la lengua de la zona, el sorteo se hace entre ellas.

## En R
```r
rho <- function(E, D, m) (E - D) / (E + (m - 1) * D)
round(c(rho(.35, .21, 20), rho(6, 4, 10)), 3)                      # 0.032 0.048
round(c(1 + 59 * rho(.35, .21, 20), 196 * sqrt(.25 / 100 * 2)), 1)  # 2.9 13.9
```

## Para el informe
:::anota
"En {1:seis de los veinte distritos, las viviendas se sortearon entre los encuestadores}. {2:La correlación por encuestador fue 0.03 en promedio} y {3:llegó a 0.12 en las preguntas de opinión política}."
1 arriba | dónde se pudo medir
2 abajo | el promedio
3 abajo | la pregunta que hay que leer con cuidado
:::

## Dónde leerlo
- <a href="https://research.uniroma1.it/node/38336" target="_blank" rel="noreferrer">Di Maio y Fiala (2020)</a>, resumen abierto y en inglés. El experimento de Uganda. El artículo completo no se leyó.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9983757" target="_blank" rel="noreferrer">Artículo sobre efectos del encuestador</a>, abierto y en inglés. Qué se puede hacer cuando no hubo sorteo.
