---
en: classification and regression trees, CART, random forest
simbolos: ["2p(1-p)"]
alias: [árbol de decisión, árboles de clasificación, CART, árbol de regresión, bosque aleatorio, random forest, impureza de Gini, CHAID, segmentar con un árbol]
preguntas: ["¿Quiénes tienen más riesgo de dejar el programa?", "¿Cómo se lee un árbol de decisión?"]
respuesta: "Divide a los casos con preguntas de sí o no, una tras otra, hasta formar grupos parecidos por dentro. Es fácil de leer y puede cambiar mucho con otra muestra."
formula: |
  $$\text{impureza}=\n{1}{2p(1-p)}$$
  1 abajo | cero si todos son iguales, 0.5 si son mitad y mitad
  lee | la impureza de un grupo es dos por p por uno menos p.
figura: arboles
confunde:
  - [k-medias, "K medias agrupa sin un resultado que predecir. Un árbol forma los grupos para que se distingan en un resultado."]
  - [gini, "El Gini de los ingresos mide desigualdad. Esta impureza también lleva el nombre de Gini y mide otra cosa: qué tan mezclado está un grupo."]
---
## La idea
Se quiere saber quiénes dejan un programa. El árbol prueba todas las preguntas posibles ("¿trabaja?", "¿tiene más de 17 años?", "¿vive a más de 5 km?") y se queda con la que mejor separa a quienes lo dejan de quienes no. Después repite lo mismo dentro de cada grupo.

"Mejor" quiere decir que baja más la impureza promedio:
:::anota
$$\text{ganancia}=\n{1}{I_0}-\n{2}{\Bigl(\frac{n_1}nI_1+\frac{n_2}nI_2\Bigr)}$$
1 arriba | la impureza antes de dividir
2 abajo | menos el promedio de los dos grupos, según su tamaño
:::

Si el resultado es un número, se usa la variación dentro de los grupos en lugar de la impureza.

**Cuándo parar.** Si sigue hasta el final, cada caso queda solo y el árbol memorizó los datos. Se lo deja crecer y después se lo **poda**, con el tamaño que menos se equivoca en [[validacion-cruzada|validación cruzada]].

**Lo que gana.** Encuentra solo las combinaciones: la distancia puede importar únicamente para quienes trabajan. Y se explica sin fórmulas.

**Lo que pierde.** Es inestable. La primera pregunta puede cambiar con unos pocos casos distintos, y todo lo de abajo cambia con ella. Un **bosque aleatorio** promedia cientos de árboles hechos con muestras repetidas. Predice mejor y ya no se puede leer.

## Un ejemplo resuelto
De 1000 jóvenes, 300 dejan el programa. Datos inventados:

| Grupo | Jóvenes | Lo dejan | Parte | Impureza |
|:--|--:|--:|--:|--:|
| Todos | 1000 | 300 | 30 % | 0.42 |
| Trabaja | 400 | 200 | 50 % | 0.50 |
| No trabaja | 600 | 100 | 17 % | 0.28 |

:::anota
$$\n{1}{0.42}-(\n{2}{0.4\cdot0.50}+\n{3}{0.6\cdot0.278})=0.053$$
1 arriba | antes de dividir
2 abajo | los que trabajan
3 arriba | los que no
:::

Se hace la misma cuenta con las otras preguntas, y si ninguna gana más, "trabaja" queda arriba. El árbol diría: "a quienes trabajan, ofrecerles primero el horario de noche".

## Problemas
### Impureza de un grupo
En un grupo, el 20 % deja el programa. ¿Cuál es su impureza?
:::respuesta 0.32
Correcto.
:::
:::si 0.16
Falta el 2.
:::
:::si 0.2
Esa es la proporción.
:::
:::pista
$2\cdot0.2\cdot0.8$.
:::
:::solución
$0.32$. Es la probabilidad de que dos personas del grupo, elegidas al azar con reemplazo, tengan resultados distintos.
:::
### Ganancia de una pregunta
Un grupo tiene una impureza de 0.50. Una pregunta lo divide en dos mitades, con impurezas de 0.32 y 0.42. ¿Cuánto se gana?
:::respuesta 0.13
Correcto.
:::
:::si 0.18
Usaste solo el mejor de los dos grupos.
:::
:::si 0.37
Ese es el promedio después de dividir.
:::
:::pista
$0.50-(0.32+0.42)/2$.
:::
:::solución
$0.50-0.37=0.13$.
:::
### El árbol y las causas
El árbol pone arriba "tiene celular con internet" para predecir quién termina el curso. ¿Conviene regalar celulares?
:::opciones
- No se puede saber con el árbol: puede estar en lugar del ingreso o de la edad :: Correcto. Elige lo que mejor separa, no lo que causa.
- Sí, es la variable más importante :: Es la más útil para predecir en estos datos.
- No, porque el árbol no la eligió por azar :: Que no sea azar no dice que sea una causa.
:::
:::pista
¿Qué otras cosas tienen en común quienes tienen celular con internet?
:::
:::solución
Sirve para otra cosa: saber a quién llamar primero. Para decidir si dar celulares hace falta una [[contrafactual|comparación]] pensada para eso.
:::

## Cuándo no vale
- **Para medir un efecto.** Los grupos se eligieron mirando el resultado, y los valores p dentro de ellos no valen.
- **Con pocos casos.** Cada división parte la muestra. Con 200 casos, en dos o tres pasos quedan grupos de 20.
- **Si la relación es una recta,** el árbol la imita con escalones y necesita muchos.
- **Una variable con muchas categorías,** como el distrito, tiene más formas de dividir y sale elegida por azar.
- **Si importa predecir y no leer,** muchos árboles juntos aciertan más: [[bosque]] e [[impulso]].

## En R
```r
imp <- function(p) 2 * p * (1 - p)
imp(0.3) - (0.4 * imp(0.5) + 0.6 * imp(1/6))                       # 0.053
library(rpart)
a <- rpart(Kyphosis ~ Age + Start, data = kyphosis, method = "class")
as.character(a$frame$var[1])                                       # "Start": la primera pregunta
# podar: prune(a, cp = ...), con el cp de menor xerror en a$cptable
```

## Para el informe
"El grupo con más riesgo de dejar el programa son los jóvenes que trabajan y viven a más de 5 km: lo deja el 64 %. La regla se formó con 700 casos y se probó en otros 300, donde fue 58 %."

## Dónde leerlo
<a href="https://www.stat.cmu.edu/~ryantibs/datamining/lectures/23-tree.pdf" target="_blank" rel="noreferrer">Notas de Ryan Tibshirani sobre árboles</a>, de la Universidad Carnegie Mellon, en inglés: cómo se divide, cómo se poda y por qué son inestables.
