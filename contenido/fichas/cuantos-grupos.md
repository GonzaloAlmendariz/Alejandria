---
en: choosing the number of clusters
simbolos: []
alias: [número de grupos, número de clusters, number of clusters, método del codo, elbow method, silueta promedio, average silhouette, estadístico gap, gap statistic, cuántos segmentos]
preguntas: ["¿Cuántos grupos pido?", "El programa me dio cuatro segmentos. ¿Existen de verdad?"]
respuesta: "Ningún método lo decide solo, y todos devuelven grupos aunque no los haya. Se comparan varios números con datos al azar y se elige el que sirve."
formula: |
  $$\n{1}{0.64}\;\text{contra}\;\n{2}{0.44}$$
  1 arriba | silueta con tres grupos reales
  2 abajo | con puntos regados al azar
  lee | cero punto seis cuatro contra cero punto cuatro cuatro.
figura: cuantos-grupos
confunde:
  - [k-medias, "Esa ficha explica cómo se arman los grupos una vez elegido el número. Aquí se elige."]
  - [grupos-estables, "**\"La silueta es buena, así que los grupos son reales.\"** La silueta mide si están separados en estos datos. Falta ver si vuelven a salir con otra muestra."]
---
## La idea
A un programa se le piden cuatro grupos y entrega cuatro grupos. Siempre. También si los datos son puntos regados al azar. **La primera pregunta no es cuántos, sino si hay alguno.**

**Tres ayudas, y lo que mira cada una:**

| Ayuda | Qué mira | Qué se busca |
|:--|:--|:--|
| Codo | cuánto baja la variación dentro al agregar un grupo | dónde deja de bajar mucho |
| Silueta promedio | si cada caso está más cerca de su grupo que del vecino | el número con la más alta |
| Brecha (gap) | cuánto mejora respecto de datos al azar | el menor número cerca del máximo |

**Muchas veces no coinciden,** porque miran cosas distintas. Eso también es información: no hay un número natural.

**En encuestas, casi nunca hay grupos separados con espacio entre ellos.** La gente cambia de a poco. Los segmentos son una manera útil de cortar esa variedad, y no especies distintas. Entonces decide otra cosa: que cada grupo sea grande, se pueda describir y permita hacer algo diferente con él.

## Un ejemplo resuelto
Dos bases inventadas de 200 personas y dos variables. En la primera hay tres grupos de verdad. En la segunda, los puntos están regados sin ningún orden:

| Grupos pedidos | Silueta, tres grupos reales | Silueta, al azar |
|--:|--:|--:|
| 2 | 0.45 | 0.39 |
| 3 | **0.64** | **0.44** |
| 4 | 0.51 | 0.41 |
| 5 | 0.45 | 0.39 |
| 6 | 0.34 | 0.40 |

:::anota
$$\n{1}{0.64-0.44}=0.20$$
1 arriba | lo que agregan los grupos de verdad
:::

**La trampa está en la segunda columna.** También tiene un máximo en 3. Quien mira solo eso anuncia tres segmentos que no existen. Lo que delata a la base al azar es que las cinco siluetas son casi iguales, y que 0.44 es lo que sale sin ningún orden.

## Problemas
### Silueta de un caso
Una persona está a 2 puntos, en promedio, de las de su grupo, y a 5 de las del grupo vecino. ¿Cuánto vale su silueta?
:::respuesta 0.6 0.005
Correcto.
:::
:::si 3
Esa es la diferencia. Falta dividir entre la mayor de las dos distancias.
:::
:::si 0.4
Eso es 2 entre 5. La silueta es lo que falta para 1.
:::
:::pista
$(5-2)/5$.
:::
:::solución
$3/5=0.6$.
:::
### Codo
La variación dentro es 400 con un grupo, 220 con dos, 90 con tres, 80 con cuatro y 74 con cinco. ¿En qué número está el codo?
:::respuesta 3 0
Correcto. Después de tres baja muy poco.
:::
:::si 2
De dos a tres todavía baja 130.
:::
:::si 5
Con más grupos siempre baja. Lo que se busca es dónde deja de valer la pena.
:::
:::pista
Las bajadas son 180, 130, 10 y 6.
:::
:::solución
El cuarto grupo solo quita 10. Con datos reales el codo suele ser menos claro.
:::
### Las tres ayudas no coinciden
El codo sugiere 4 grupos, la silueta 2 y la brecha 3. El cliente quiere mensajes distintos para cada segmento. ¿Qué se hace?
:::opciones
- Se miran las soluciones de 2, 3 y 4, y se elige la que se describe y se usa mejor :: Correcto. Se informa que los datos no señalan un número único.
- Se toma el promedio, 3 :: El promedio de tres criterios distintos no es un criterio.
- Se elige la silueta, que es la más seria :: Cada una mira otra cosa. La silueta suele preferir pocos grupos.
:::
:::pista
¿Qué hará el cliente con los grupos?
:::
:::solución
Antes de decidir se revisa si cada solución vuelve a salir con otra muestra: [[grupos-estables]].
:::

## Cuándo no vale
- **Si los grupos tienen formas alargadas o tamaños muy distintos,** la silueta se equivoca.
- **Con muchas variables,** todas las distancias se parecen y la silueta sale baja aunque haya grupos.
- **Si la teoría o el programa ya fijan los grupos,** se usan esos y no se buscan otros.
- **La brecha depende del azar.** Con otra semilla puede dar otro número. Se repite varias veces.

## En R
```r
library(cluster); set.seed(1)
azar <- matrix(runif(400), 200)
for (k in 2:6) {
  g <- kmeans(azar, k, nstart = 20)$cluster
  cat(k, round(mean(silhouette(g, dist(azar))[, "sil_width"]), 2), "\n")   # 0.39 0.44 0.41 0.39 0.40
}
# clusGap(base, kmeans, K.max = 6, nstart = 20) calcula la brecha
```

## Para el informe
"Se compararon soluciones de 2 a 6 grupos. La separación entre grupos es moderada, así que los segmentos describen tendencias y no tipos cerrados de personas."

## Dónde leerlo
<a href="https://www.datanovia.com/learn/machine-learning/clustering/optimal-clusters" target="_blank" rel="noreferrer">Datanovia</a> aplica las tres ayudas a los mismos datos y obtiene tres respuestas: 4, 2 y 3. En inglés.
