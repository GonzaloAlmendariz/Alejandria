---
en: composite index, normalisation, geometric mean aggregation
simbolos: []
alias: [índice compuesto, indicador compuesto, construir un índice, normalización, mínimo máximo, min-max, media geométrica de indicadores, compensación entre dimensiones, composite indicator, ranking]
preguntas: ["¿Cómo junto varios indicadores en un solo número?", "¿Promedio normal o media geométrica?"]
respuesta: "Cada indicador se lleva a la misma escala, de 0 a 1, y después se combinan. Con un promedio, lo bueno de uno tapa lo malo de otro."
formula: |
  $$\frac{\n{1}{94-40}}{\n{2}{100-40}}=\n{3}{0.9}$$
  1 arriba | lo que tiene menos el mínimo
  2 abajo | todo el recorrido posible
  3 arriba | el valor entre 0 y 1
  lee | noventa y cuatro menos cuarenta, dividido entre cien menos cuarenta, da cero punto nueve.
figura: indice-compuesto
confunde:
  - [factorial, "El análisis factorial busca en las correlaciones algo que explique varias respuestas. Aquí nadie busca nada: se decide qué entra y cuánto pesa."]
---
## La idea
Un gobierno pide un solo número por distrito para decidir dónde invertir. Armarlo lleva una cadena de decisiones, y cada una puede cambiar el resultado:

1. **Qué se quiere medir** y con qué indicadores. Si no se puede explicar por qué entra uno, sobra.
1. **La dirección.** En todos, más tiene que ser mejor. La mortalidad se da vuelta.
1. **La escala.** El agua se mide en porcentaje y los docentes, por cada cien alumnos. Se llevan a una escala común.
1. **Los pesos.** Se ven en [[pesos-indice]].
1. **Cómo se combinan.** Con un promedio o con una media geométrica.
1. **Cuánto cambia el resultado** si se decide otra cosa: [[orden-indice]].

**La escala más usada** resta un mínimo y divide entre el recorrido. El mínimo y el máximo conviene fijarlos antes, y no tomarlos de los datos. Si se toman de los datos, un distrito puede bajar sin haber cambiado, solo porque otro mejoró.

**El promedio permite compensar.** Un distrito sin docentes y con mucha agua puede quedar igual que uno mediano en todo. La **media geométrica** lo impide en parte: multiplica en vez de sumar, y un valor muy bajo arrastra a todo el índice.

## Un ejemplo resuelto
Dos distritos, con datos inventados. El agua va de 40 a 100 % y los docentes, de 2 a 6 por cada cien alumnos.

| | Agua | Docentes | Agua, 0 a 1 | Docentes, 0 a 1 |
|:--|--:|--:|--:|--:|
| A | 94 % | 2.4 | 0.9 | 0.1 |
| B | 70 % | 4 | 0.5 | 0.5 |

:::anota
$$\n{1}{\frac{0.9+0.1}2}=0.5\qquad\n{2}{\sqrt{0.9\cdot0.1}}=0.3$$
1 abajo | el promedio de A
2 arriba | la media geométrica de A
:::

Con el promedio, A y B empatan en 0.5. Con la media geométrica, A tiene 0.3 y B, 0.5. **La pregunta de fondo no es de estadística:** ¿tener agua compensa no tener docentes?

## Problemas
### Valor en la escala común
Un indicador va de 40 a 100. Un distrito tiene 55. ¿Cuánto vale en la escala de 0 a 1?
:::respuesta 0.25
Correcto.
:::
:::si 0.55
Dividiste entre 100. Aquí el peor valor posible es 40, no 0.
:::
:::si 0.15
Restaste bien el mínimo. Se divide entre el recorrido, 60, y no entre 100.
:::
:::pista
Cuánto pasa del mínimo, dividido entre todo el recorrido.
:::
:::solución
$(55-40)/(100-40)=15/60=0.25$.
:::
### Media geométrica de dos indicadores
Un distrito tiene 0.4 en salud y 0.9 en educación. ¿Cuánto vale su índice con la media geométrica?
:::respuesta 0.6
Correcto. Es menor que el promedio, 0.65.
:::
:::si 0.65
Ese es el promedio. La media geométrica es la raíz del producto.
:::
:::si 0.36
Ese es el producto. Falta la raíz.
:::
:::pista
$\sqrt{0.4\cdot0.9}$.
:::
:::solución
$\sqrt{0.36}=0.6$. Mientras más distintos los dos valores, más se aleja del promedio.
:::
### Un distrito que baja sin cambiar
Entre dos años, un distrito mantuvo su cobertura de agua en 70 %. Su puntaje de agua bajó de 0.75 a 0.60. ¿Qué pasó?
:::opciones
- El máximo se tomó de los datos, y el mejor distrito mejoró :: Correcto. Con el mínimo en 40, el máximo pasó de 80 a 90. Con límites fijos no habría cambiado.
- La cobertura bajó en realidad :: Sigue en 70 %.
- Cambió el peso del agua :: El peso se usa después, al combinar. Aquí cambió el puntaje del indicador.
:::
:::pista
$30/40$ y $30/50$.
:::
:::solución
$(70-40)/(80-40)=0.75$ y $(70-40)/(90-40)=0.60$. Para comparar años, los límites se fijan una sola vez.
:::

## Cuándo no vale
- **Un cero anula la media geométrica.** Se pone un mínimo un poco por debajo del peor caso que se espera.
- **Un índice esconde de qué está hecho.** Se publica con sus indicadores al lado. Quien decide necesita saber si falta agua o faltan docentes.
- **Un valor extremo** aplasta a los demás en la escala. Se fija un tope razonable.
- **No agregues indicadores porque hay datos.** Dos que miden casi lo mismo cuentan doble.

## En R
```r
d <- data.frame(agua = c(94, 70), docentes = c(2.4, 4), row.names = c("A", "B"))
escala <- function(x, a, b) (x - a) / (b - a)
z <- data.frame(agua = escala(d$agua, 40, 100), docentes = escala(d$docentes, 2, 6), row.names = c("A", "B"))
rowMeans(z)                                          # 0.5 y 0.5
exp(rowMeans(log(z)))                                # 0.3 y 0.5
```

## Para el informe
"El índice combina agua y docentes con una media geométrica y pesos iguales, para que un valor muy bajo no quede tapado. Los límites de cada indicador se fijaron antes de calcular. El cuadro 2 muestra los dos por separado."

## Dónde leerlo
La guía de referencia es de la OCDE y la Comisión Europea: <a href="https://knowledge-for-policy.ec.europa.eu/sites/default/files/jrc47008_handbook_final.pdf" target="_blank" rel="noreferrer">Handbook on Constructing Composite Indicators</a>, gratis y en inglés. Sigue diez pasos con un mismo ejemplo.
