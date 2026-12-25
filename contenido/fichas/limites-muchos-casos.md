---
en: Laney p-prime chart, overdispersion
simbolos: []
alias: [límites con miles de casos, gráfico p prima, p prime chart, gráfico de Laney, sobredispersión en gráficos de control, todos los puntos fuera de los límites]
preguntas: ["Tengo 90 mil atenciones por mes y casi todos los puntos salen de los límites. ¿Está mal?"]
respuesta: "Con miles de casos, el azar del sorteo casi desaparece y queda la variación normal entre meses. Los límites deben incluirla, o todo parece una alarma."
confunde:
  - [grafico-porcentaje, "Esos límites solo cuentan el azar entre casos. Aquí se agrega el que hay entre meses."]
  - [binomial-negativa, "Es la misma idea para conteos: la tasa también cambia de un lugar o mes a otro."]
---
## La idea
Los límites de un porcentaje suponen que cada caso es una moneda con la misma probabilidad todos los meses. Pero siempre hay pequeñas diferencias: el clima, quién estaba de turno, qué casos llegaron.

Con 50 casos esas diferencias no se notan. Con 50 mil, el error calculado es una fracción de punto y **cualquier diferencia real, por trivial que sea, queda fuera.** El gráfico se llena de alarmas.

**La salida, en tres pasos:**
1. Se expresa cada mes en errores estándar: cuánto se aparta del centro, dividido entre su error.
1. Se mide cuánto cambian esos números de un mes a otro, como en el gráfico de control.
1. Los límites se ensanchan por ese factor:
:::anota
$$\bar p\pm3\cdot\text{EE}_t\cdot\n{1}{\hat\sigma_z}$$
1 abajo | 1 si solo hay azar entre casos
:::

**Si el factor sale cerca de 1,** los límites de siempre estaban bien.

## Un ejemplo resuelto
Una red atiende 10 000 consultas al mes, y el 20 % vuelve antes de una semana. El error estándar es 0.4 puntos. Son datos inventados.

| Mes | Regresan | En errores estándar |
|:--|--:|--:|
| Enero | 19.0 % | −2.5 |
| Febrero | 21.2 % | 3.0 |
| Marzo | 20.4 % | 1.0 |
| Abril | 18.8 % | −3.0 |
| Mayo | 20.6 % | 1.5 |
| Junio | 20.0 % | 0.0 |

Con los límites de siempre, de 18.8 a 21.2, dos de seis meses están en el borde.

Los cambios de un mes a otro son 5.5, 2, 4, 4.5 y 1.5, con promedio de 3.5:
:::anota
$$\hat\sigma_z=\frac{3.5}{\n{1}{1.128}}=3.1$$
1 abajo | del cambio medio a la desviación
:::

Los límites pasan a $20\pm3\cdot0.4\cdot3.1$, **de 16.3 a 23.7 %.** Ningún mes es especial.

## Problemas
### Error con muchos casos
Se registran 10 000 casos por mes y la mitad tiene el problema. ¿Cuál es el error estándar, en puntos porcentuales?
:::respuesta 0.5 0.001 puntos
Correcto.
:::
:::si 5
Ese es el de 100 casos.
:::
:::pista
$\sqrt{0.25/10\,000}$.
:::
:::solución
$0.005$, medio punto. Los límites serían de 48.5 a 51.5 %, y cualquier feriado los pasa.
:::
### Límites ensanchados
El error estándar es 0.3 puntos y el cambio promedio entre meses, en errores estándar, es 2.256. ¿Cuántos puntos hay del centro al límite?
:::respuesta 1.8 0.01 puntos
Correcto.
:::
:::si 0.9
Ese es el límite sin contar la variación entre meses.
:::
:::pista
El factor es $2.256/1.128=2$.
:::
:::solución
$3\cdot0.3\cdot2=1.8$.
:::
### Factor muy grande
El factor de un gráfico sale 12. ¿Qué conviene hacer?
:::opciones
- Buscar qué está mezclado: quizá varias regiones, o una definición que cambió :: Correcto. Una variación así entre meses pide una explicación antes que unos límites anchos.
- Usar los límites ensanchados y seguir :: Serían tan anchos que no avisarían de nada.
- Volver a los límites de siempre :: Casi todos los meses quedarían fuera.
:::
:::pista
¿Los meses se parecen entre sí?
:::
:::solución
El factor es un síntoma. Muchas veces se arregla con un gráfico por región o por tipo de caso.
:::

## Cuándo no vale
- **No es un permiso para apagar alarmas.** Si hay una causa conocida, se separa y se corrige.
- **Con seis meses,** como en el ejemplo, el factor se estima mal. Conviene tener al menos doce.
- **Si hay una tendencia,** los cambios de un mes a otro no la incluyen y seguirá saliendo. Está bien que salga.

## En R
```r
x <- c(19.0, 21.2, 20.4, 18.8, 20.6, 20.0); ee <- 100 * sqrt(.2 * .8 / 10000)
z <- (x - 20) / ee; f <- mean(abs(diff(z))) / 1.128
round(c(ee, f, 20 - 3 * ee * f, 20 + 3 * ee * f), 1)       # 0.4, 3.1, 16.3 y 23.7
```

## Para el informe
"Con 10 000 consultas por mes, diferencias de un punto son habituales. Los límites incluyen esa variación, y ningún mes del semestre se aparta de lo normal."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1744077" target="_blank" rel="noreferrer">artículo sobre indicadores de hospitales</a> muestra qué pasa si se ignora esta variación: casi todos parecen anormales. En inglés, solo el resumen está en la página. La <a href="https://anhoej.github.io/qicharts2/articles/qicharts2.html" target="_blank" rel="noreferrer">guía de qicharts2</a> hace el gráfico corregido.
