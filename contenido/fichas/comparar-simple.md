---
en: baseline model, skill score, predictability
simbolos: []
alias: [aprendizaje automático, machine learning, modelo de referencia, línea de base de un modelo, baseline, modelo simple, vale la pena un modelo complejo, inteligencia artificial para predecir, predictibilidad]
preguntas: ["¿Vale la pena un modelo complicado?", "¿Mi modelo predice bien o parece que predice bien?"]
respuesta: "Un modelo se juzga contra otro muy simple, con datos que ninguno vio. Si gana por poco, casi siempre conviene el simple."
formula: |
  $$1-\frac{\n{1}{80}}{\n{2}{100}}=\n{3}{20\,\%}$$
  1 arriba | error del modelo, al cuadrado
  2 abajo | error de decir siempre el promedio
  3 arriba | parte del error que el modelo quita
  lee | uno menos ochenta entre cien da veinte por ciento.
figura: comparar-simple
confunde:
  - [r-cuadrado, "Es la misma cuenta, pero hecha con los datos que el modelo usó. Aquí se hace con datos que no vio."]
  - [linea-base, "Esa línea de base es la medición antes de un programa. Aquí es un modelo contra el que se compara."]
---
## La idea
Un proveedor ofrece un modelo que "acierta el 90 %". Falta saber cuánto acertaría alguien sin ningún modelo. Si el 90 % de los clientes paga, decir siempre "va a pagar" también acierta el 90 %.

**Tres rivales, del más simple al más exigente:**
1. **Decir siempre lo mismo:** el promedio, o lo más frecuente.
1. **Repetir el pasado:** la nota del año anterior, las ventas del mismo mes.
1. **Una regresión con cuatro o cinco variables** que cualquiera del oficio elegiría.

Todos se prueban con los mismos datos, que ninguno vio al ajustarse.

**Lo que se encuentra a menudo es que la ventaja es chica.** En un concurso, 160 equipos trataron de predecir cómo les iría a miles de adolescentes con casi 13\,000 variables por familia. El mejor quitó cerca del 20 % del error en las notas del colegio, y cerca de 5 % en otras cosas, como un desalojo. Una regresión con cuatro variables elegidas por una persona experta quedó casi igual.

Una revisión de 71 estudios médicos encontró lo mismo: en las comparaciones hechas con cuidado, los métodos de aprendizaje automático no superaron a la regresión logística.

**Dónde sí suelen ganar:** con imágenes, sonido y texto, o con cientos de miles de casos y relaciones llenas de excepciones.

## Un ejemplo resuelto
Se predice la nota de 500 alumnos nuevos. El error es el promedio de las diferencias al cuadrado, datos inventados.

| Modelo | Error | Quita |
|:--|--:|--:|
| Decir siempre el promedio | 100 | 0 % |
| La nota del año pasado | 72 | 28 % |
| Regresión con cinco variables | 64 | 36 % |
| Mil árboles con 200 variables | 61 | **39 %** |

:::anota
$$1-\frac{\n{1}{61}}{100}=39\,\%\qquad1-\frac{61}{\n{2}{64}}=5\,\%$$
1 arriba | contra decir el promedio: parece mucho
2 abajo | contra la regresión: casi nada
:::

Los mil árboles ganan 3 puntos a la regresión. A cambio piden 195 variables más, que alguien tendrá que recoger cada año, y nadie puede explicar una predicción. **Aquí convendría la regresión.**

## Problemas
### Parte del error que quita
Decir siempre el promedio tiene un error al cuadrado de 50. Un modelo tiene 40, con los mismos datos nuevos. ¿Qué porcentaje del error quita?
:::respuesta 20 %
Correcto.
:::
:::si 25
Dividiste entre 40. Se compara contra el error del rival, 50.
:::
:::si 80
Eso es lo que queda. Falta restarlo de 100.
:::
:::pista
$1-40/50$.
:::
:::solución
$1-0.8=0.2$, o sea 20 %.
:::
### El acierto sin modelo
En una cartera, el 94 % de los créditos se paga. Un modelo acierta el 95 %. ¿Cuántos puntos gana frente a decir siempre "paga"?
:::respuesta 1 punto
Correcto.
:::
:::si 95
Ese es el acierto total. Falta restar lo que se acierta sin modelo.
:::
:::si 45
Comparaste con una moneda. El rival es quien dice siempre "paga".
:::
:::pista
¿Cuánto acierta quien dice siempre "paga"?
:::
:::solución
$95-94=1$ punto. Además, el que dice siempre "paga" no encuentra ni un solo mal crédito, así que el porcentaje de aciertos no sirve para comparar: [[clasificacion]].
:::
### La propuesta del proveedor
Un proveedor muestra un modelo de redes con error 20 % menor que "el método tradicional". ¿Qué pides primero?
:::opciones
- Cuál es ese método y con qué datos se probaron los dos :: Correcto. La mejora depende del rival, y los dos tienen que probarse con datos que no vieron.
- Cuántas capas tiene la red :: Eso no dice si predice mejor que algo simple.
- El código :: Puede servir después. Primero hay que saber contra qué ganó.
:::
:::pista
¿Contra quién se midió ese 20 %?
:::
:::solución
Si el método tradicional era decir el promedio, una regresión simple podría lograr lo mismo.
:::

## Cuándo no vale
- **Una mejora chica puede valer mucho** si se decide millones de veces, como en un aviso o en un fraude. Se multiplica por lo que vale cada acierto.
- **Si no hay datos apartados,** la comparación favorece al modelo más complicado, que memoriza: [[sobreajuste]].
- **Predecir bien no dice qué hacer.** Saber quién dejará el colegio no dice qué lo evitaría.
- **Que nadie prediga bien también es un resultado.** Conviene decirlo antes de repartir ayuda según un puntaje.

## En R
```r
err <- c(promedio = 100, ano_pasado = 72, regresion = 64, bosque = 61)
100 * (1 - err / err["promedio"])                    # 0, 28, 36 y 39
100 * (1 - err["bosque"] / err["regresion"])         # 4.7
# con datos apartados, nuevos:
# mean((nuevos$y - mean(entrena$y))^2)
# mean((nuevos$y - predict(modelo, nuevos))^2)
```

## Para el informe
"El modelo elegido es una regresión con cinco variables. Quita el 36 % del error frente a decir el promedio. Un modelo más complejo llegó a 39 %, y no compensa el costo de recoger 195 variables más."

## Dónde leerlo
- El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7165437" target="_blank" rel="noreferrer">artículo del concurso</a>, con 160 equipos y más de 4000 familias, está abierto. En inglés.
- El <a href="https://ora.ox.ac.uk/objects/uuid:4167c905-5171-4fc7-b157-ff36d56a73db" target="_blank" rel="noreferrer">resumen de la revisión de 71 estudios</a> médicos está en el repositorio de Oxford.
