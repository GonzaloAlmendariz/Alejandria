---
en: data utility, information loss
simbolos: []
alias: [utilidad de los datos, pérdida de información, information loss, data utility, superposición de intervalos, base anonimizada que sirve]
preguntas: ["¿La base anonimizada todavía sirve?", "¿Cómo sé si anonimicé de más?"]
respuesta: "Se repiten con la base protegida las cuentas que importan y se comparan con las originales. Si llevan a otra conclusión, hay que proteger de otra forma."
confunde:
  - [aguanta, "Allí se cambia el método para ver si el resultado resiste. Aquí cambió la base."]
  - [riesgo-base, "Es la otra cara: allí se mide cuánto protege y aquí, cuánto cuesta."]
---
## La idea
Una base en blanco protege a todos y no sirve para nada. Cada arreglo baja el riesgo y quita algo. **Las dos cosas se miden y se muestran juntas.**

**Se empieza por la lista de usos.** Qué tablas, qué comparaciones y qué modelos va a hacer quien la recibe. Se calculan antes y después.

Tres medidas simples:

1. **Datos borrados:** qué parte de cada variable quedó vacía.
1. **Diferencia** entre la cifra original y la nueva, comparada con el margen de error.
1. **Superposición de los intervalos:** qué parte de cada uno está dentro del otro.
:::anota
$$\frac12\left(\frac{\n{1}{\text{parte común}}}{\text{largo original}}+\frac{\text{parte común}}{\n{2}{\text{largo nuevo}}}\right)$$
1 arriba | donde se pisan los dos
2 abajo | puede ser más ancho
:::
Cerca de 100 %, da lo mismo usar una u otra. Cerca de cero, contestan cosas distintas.

## Un ejemplo resuelto
Una base inventada se protegió de dos formas. La cifra que importa es el porcentaje de hogares con deuda en el sur.

| | Mayor riesgo | Estimación | Intervalo | Superposición |
|:--|--:|--:|:--|--:|
| Original | 100 % | 40 | 37 a 43 | |
| Edad en grupos | 12 % | 40 | 37 a 43 | 100 % |
| Datos intercambiados | 5 % | 41.5 | 38.3 a 44.7 | 76 % |

En la última, la parte común va de 38.3 a 43 y mide 4.7:
:::anota
$$\frac12\left(\frac{4.7}{\n{1}{6}}+\frac{4.7}{\n{2}{6.4}}\right)=0.76$$
1 abajo | largo del original
2 abajo | largo del nuevo
:::
La diferencia de 1.5 puntos cabe en el margen y la conclusión no cambia. **La elección depende del límite de riesgo.** Si es 10 %, se usa la segunda y se avisa que la cifra se mueve.

## Problemas
### Superposición de dos intervalos
Con la base original, el intervalo va de 20 a 30. Con la protegida, de 25 a 35. ¿Cuál es la superposición?
:::respuesta 50 0.01 %
Correcto.
:::
:::si 33.33
Dividiste entre el largo de los dos juntos. Se compara con cada uno y se promedia.
:::
:::pista
La parte común va de 25 a 30.
:::
:::solución
Mide 5, y cada intervalo mide 10: $(0.5+0.5)/2=0.5$.
:::
### Datos borrados
En una base de 1200 personas se borró la ocupación de 90. ¿Qué porcentaje quedó vacío?
:::respuesta 7.5 0.001 %
Correcto.
:::
:::si 8.11
Dividiste entre las que quedaron con dato. Se compara con todas.
:::
:::pista
$90/1200$.
:::
:::solución
$0.075$. Hay que mirar quiénes son: casi siempre son las ocupaciones menos comunes.
:::
### Ocupaciones raras
Los datos borrados son todos de personas con ocupaciones poco comunes. ¿Qué le pasa a la tabla de ocupaciones?
:::opciones
- Muestra menos variedad de la que hay :: Correcto. Faltan justo las raras. No son datos perdidos al azar.
- Queda igual, porque es solo 7.5 % :: Ese 7.5 % no se parece al resto.
- Tiene más error, pero sin dirección :: El error tiene dirección: siempre faltan las mismas.
:::
:::pista
¿A quién se le borró el dato?
:::
:::solución
Se avisa en la ficha de la base y se entrega aparte el total por ocupación, si no revela a nadie.
:::

## Cuándo no vale
- **No se sabe para qué se usará.** Con datos abiertos no hay una lista de usos. Se prueban los más comunes y se cuenta qué se probó.
- **Se comparan solo promedios.** Los promedios casi siempre se conservan. Lo que se daña son las relaciones y los grupos chicos.
- **Se publica la comparación exacta.** Decir cuánto cambió cada cifra puede ayudar a deshacer la protección.

## En R
```r
pisa <- function(a, b) { comun <- max(0, min(a[2], b[2]) - max(a[1], b[1]))
  mean(comun / c(diff(a), diff(b))) }
round(pisa(c(37, 43), c(38.3, 44.7)), 2)       # 0.76
pisa(c(20, 30), c(25, 35))                     # 0.5
```

## Para el informe
"Se repitieron las 12 tablas del informe con la base protegida. En 11, el intervalo coincide con el original en más de 90 %. En la de ocupación, que cambia más, se recomienda usar la cifra publicada."

## Dónde leerlo
El capítulo sobre utilidad de la <a href="https://sdcpractice.readthedocs.io/en/latest/utility.html" target="_blank" rel="noreferrer">guía de Benschop y Welch</a> propone empezar por los indicadores que más se usan, como el Gini. En inglés.
