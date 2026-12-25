---
en: k-means clustering, segmentation, silhouette
simbolos: ["W", "s_i"]
alias: [k medias, k-means, k means, conglomerados de casos, análisis de conglomerados, cluster, clustering, segmentación, perfiles, silueta, método del codo, agrupar personas]
preguntas: ["¿Cómo se forman perfiles de hogares?", "¿Cuántos grupos hay en mis datos?"]
respuesta: "Reparte los casos en k grupos, de modo que cada uno quede cerca del promedio del suyo. Siempre devuelve k grupos, aunque en los datos no haya ninguno."
formula: |
  $$W=\sum_{g=1}^{\n{1}{k}}\ \sum_{i\in g}\n{2}{(x_i-\bar x_g)^2}$$
  1 arriba | cuántos grupos, que elige quien analiza
  2 abajo | la distancia de cada caso al promedio de su grupo
  lee | la variación dentro es la suma, en cada grupo, de las distancias al cuadrado de cada caso al promedio de su grupo.
figura: k-medias
apuesta:
  p: "Unos datos se reparten parejo entre 0 y 1, sin ningún grupo. Se piden dos grupos. ¿Qué parte de la variación \"explican\"?"
  o: ["75 %", "Casi 0 %", "50 %"]
  x: "Cortar por la mitad deja dos tramos de la mitad de largo, y la varianza va con el cuadrado: queda la cuarta parte."
confunde:
  - [conglomerados, "En muestreo, un conglomerado es un grupo que ya existía, como una manzana. Estos grupos los inventa el método."]
  - [efectos-grupo, "Los grupos sirven para describir. Decir que un programa funcionó en el grupo 3 exige haber definido los grupos antes."]
---
## Notación
En las cuatro casas viven 1, 3, 2 y 6 personas. Se quieren dos grupos.
- $k$ | **Cuántos grupos** se piden. | $2$
- $\bar x_g$ | **El promedio del grupo $g$,** su centro. | $2$ y $6$
- $T$ | **La variación total:** distancias al promedio de todos, al cuadrado. | $14$
- $W$ | **La variación dentro** de los grupos. | $2$
- $B$ | **La variación entre** los centros. | $12$
- $s_i$ | **La silueta** del caso $i$: cuánto más cerca está de su grupo que del vecino. | $0.70$ en A

### Símbolos de fichas anteriores
- $x_i$ | **El valor del caso $i$,** sus personas. | $1,3,2,6$
- $c$ | **Un centro cualquiera,** para compararlo con el promedio. |
- $n_g$ | **Cuántos casos** tiene el grupo $g$. | $3$ y $1$
- $\bar x$ | **El promedio de todos.** | $3$

## Definición y supuestos
El método repite dos pasos:
1. **Asignar** cada caso al centro más cercano.
1. **Mover** cada centro al promedio de sus casos.

Termina cuando nadie cambia de grupo. Con varias variables, la distancia al cuadrado es la suma de las diferencias al cuadrado en cada una.

Hay que decidir antes:
- **Qué variables entran.** Es la decisión más importante. Los grupos salen de lo que se pone.
- **La escala.** Sin estandarizar, el ingreso en soles decide solo y la edad no cuenta.
- **Cuántos grupos.** $W$ siempre baja al agregar uno más.

Para juzgar $k$ se usa la **silueta** de cada caso:
:::anota
$$s_i=\frac{\n{1}{b_i}-\n{2}{a_i}}{\max(a_i,b_i)}$$
1 arriba | distancia promedio al grupo vecino más cercano
2 abajo | distancia promedio a los de su grupo
:::

Cerca de 1, el caso está bien ubicado. Cerca de 0, está en la frontera.

## Teorema
### a. El promedio es el mejor centro
:::anota
$$\sum(x_i-c)^2\ \text{es menor en}\ c=\n{1}{\bar x_g}$$
1 abajo | por eso se llama k medias
:::
### b. La variación se reparte
:::anota
$$\n{1}{T}=W+\n{2}{\sum_gn_g(\bar x_g-\bar x)^2}$$
1 arriba | no depende de los grupos
2 abajo | es $B$: bajar $W$ separa los centros
:::
### c. Siempre termina
:::anota
$$W_{\text{antes}}\ \n{1}{\ge}\ W_{\text{después}}$$
1 abajo | ningún paso la aumenta
:::

## Demostración
**El plan.** (a) y (b) son la misma cuenta: cambiar de centro cuesta el cuadrado de lo que se movió, por cada caso. (c) mira los dos pasos y ve que ninguno puede empeorar.

### 1. Costo de otro centro
:::anota
$$\sum(x_i-c)^2=\sum(x_i-\bar x_g)^2+\n{1}{n_g(\bar x_g-c)^2}$$
1 abajo | es cero solo si $c$ es el promedio
:::

El doble producto se anula, porque las distancias al promedio suman cero. **Queda probado (a).**
:::usa perpendicular
Las distancias al promedio suman cero.
:::
:::casas
Con centro en 2, las casas de 1, 3 y 2 suman 2. Con centro en 3, suman 5: tres más, uno por casa.
:::
### 2. Un solo centro para todos
En la misma cuenta se pone $c=\bar x$, el promedio general, y se suman los grupos. A la izquierda queda $T$. **Queda probado (b).**
:::usa entre-dentro
Es la misma división de la varianza entre y dentro.
:::
:::casas
$T=4+0+1+9=14$, $W=2+0$ y $B=3\cdot1+1\cdot9=12$.
:::
### 3. Ningún paso empeora
Al asignar, cada caso va al centro más cercano: su término baja o queda igual. Al mover los centros al promedio, por (a), la suma de cada grupo baja o queda igual. Hay una cantidad finita de repartos y $W$ no puede bajar para siempre. **Queda probado (c).**

Termina en un reparto que no mejora con un paso más. **Puede no ser el mejor de todos.**
:::casas
Con centros en 3 y 6, las distancias suman 5. Al mover el primero a 2, suman 2, y nadie cambia de grupo.
:::

## Un ejemplo resuelto
Ingreso promedio de ocho barrios, en cientos de soles: 8, 9, 10, 20, 21, 22, 40 y 42.

| Grupos | $W$ | Parte entre grupos |
|--:|--:|--:|
| 1 | 1236 | 0 % |
| 2 | 222 | 82 % |
| 3 | 6 | 99.5 % |
| 4 | 4 | 99.7 % |

De dos a tres grupos la caída es grande. Del tercero al cuarto ya no se gana nada. Se eligen tres: 8 a 10, 20 a 22, 40 y 42.

**El comienzo importa.** Con los centros en 8, 9 y 10, el método termina en {8}, {9, 10} y el resto junto, con $W=484.5$ en lugar de 6. Ningún paso lo mejora. Por eso se empieza muchas veces, 25 por ejemplo, y se guarda el mejor.

Con datos reales no se ve tan claro. Se prueba con varios $k$, se mira la silueta y, sobre todo, se pregunta si los grupos **se pueden nombrar y usar**.

## Problemas
### Parte entre grupos
La variación total es 500 y la de dentro de los grupos, 150. ¿Qué parte de la variación está entre los grupos?
:::respuesta 0.7
Correcto.
:::
:::si 0.3
Esa es la parte que queda dentro.
:::
:::pista
$1-150/500$.
:::
:::solución
$0.70$. Suena alto. Falta compararlo con lo que daría el mismo método en datos sin grupos.
:::
### Silueta de un caso
Un hogar está a una distancia promedio de 3 de los de su grupo y de 4 de los del grupo vecino. ¿Cuál es su silueta?
:::respuesta 0.25
Correcto.
:::
:::si 0.333
Dividiste entre 3. Se divide entre la mayor.
:::
:::si 1
Falta dividir entre la mayor distancia.
:::
:::pista
$(4-3)/4$.
:::
:::solución
$0.25$: está cerca de la frontera. Muchos casos así indican que los grupos no están separados.
:::
### Grupos sin estandarizar
Se agrupan hogares por ingreso en soles y número de hijos, sin estandarizar. Los grupos salen ordenados por ingreso, y los hijos no se diferencian. ¿Por qué?
:::opciones
- Porque una diferencia de 500 soles pesa mucho más que una de dos hijos :: Correcto. La distancia suma números, sin saber que tienen distinta unidad.
- Porque el número de hijos no importa :: No tuvo oportunidad de importar.
- Porque faltan grupos :: Con más grupos, se partiría más el ingreso.
:::
:::pista
$500^2$ y $2^2$.
:::
:::solución
Se estandariza cada variable. Si dos variables miden casi lo mismo, ese tema cuenta doble: se deja una o se arma antes un índice.
:::
### Perfiles de beneficiarios
Un informe presenta cuatro perfiles, con nombres y fotos, a partir de k medias. ¿Qué se pide antes de creerles?
:::opciones
- Que salgan parecidos con otra mitad de la muestra y otro punto de partida :: Correcto. Si cambian, son un resultado del azar o del método.
- Que las diferencias entre grupos sean significativas :: Lo son siempre: el método los hizo para que se diferencien.
- Que cada grupo tenga la misma cantidad de personas :: Los grupos reales pueden tener tamaños muy distintos.
:::
:::pista
¿Un valor p sirve si los grupos se eligieron para ser distintos?
:::
:::solución
También sirve que se distingan en algo que no se usó para formarlos. Y los nombres se ponen con cuidado: "jóvenes desmotivados" es una interpretación.
:::
### Grupos donde no hay
Con datos repartidos parejo entre 0 y 1, muestra que cortar en $k$ tramos iguales deja dentro $1/k^2$ de la varianza.
:::pista
La varianza de un tramo parejo de largo $L$ es $L^2/12$.
:::
:::solución
Todo el tramo tiene varianza $1/12$. Cada pedazo mide $1/k$ y su varianza es $1/(12k^2)$. El cociente es $1/k^2$: con 2 grupos queda el 25 % dentro, con 3, el 11 %, con 4, el 6 %.

Un informe podría decir que "tres perfiles explican el 89 % de la variación" en datos que no tienen ninguno.
:::

## Cuándo no vale
- **Si los grupos son alargados o de tamaño muy distinto,** corta por el medio. Funciona con grupos redondos y parecidos.
- **Con variables de sí o no,** el promedio no es un caso posible. Hay otros métodos, como las clases latentes.
- **Con casos muy extremos,** uno solo puede formar un grupo.
- **Para una encuesta con pesos,** los tamaños de los grupos se informan con pesos.
- **Para preguntas de categorías** se usan las [[clases-latentes]].
- **Antes de informar los grupos** se revisa cuántos conviene ([[cuantos-grupos]]), si se repiten ([[grupos-estables]]) y cómo contarlos ([[describir-grupos]]).

## En R
```r
x <- c(8, 9, 10, 20, 21, 22, 40, 42)
set.seed(1)
sapply(1:4, function(k) kmeans(x, k, nstart = 25)$tot.withinss)      # 1236 222 6 4
km <- kmeans(x, 3, nstart = 25)
round(mean(cluster::silhouette(km$cluster, dist(x))[, 3]), 2)        # 0.89
# con varias variables: kmeans(scale(datos), 3, nstart = 25)
```

## Para el informe
"Se formaron tres perfiles de hogares con k medias, a partir de cuatro variables estandarizadas. Los perfiles se repitieron en las dos mitades de la muestra. Son una forma de resumir y no tipos de hogar que existan por separado."

## Dónde leerlo
<a href="https://introml.mit.edu/_static/fall24/LectureNotes/chapter_Clustering.pdf" target="_blank" rel="noreferrer">Notas del curso de aprendizaje automático del MIT</a>, capítulo de agrupamiento, en inglés: por qué termina, el punto de partida y cómo evaluar los grupos.

## Explícalo sin mirar
1. Cuáles son los dos pasos.
1. Por qué siempre termina.
1. Por qué no basta que los grupos expliquen mucha variación.
1. Qué se revisa antes de usar unos perfiles.
:::modelo Por qué no basta que los grupos expliquen mucha variación.
El método busca justamente los grupos que más variación explican, así que siempre va a encontrar algo. Si parto por la mitad unos datos sin ningún grupo, ya explico el 75 %. Y cada grupo que agrego sube el número. Por eso hay que comparar con datos sin grupos, mirar si los casos están lejos de la frontera y ver si los mismos grupos salen con otra muestra.
- El método siempre devuelve grupos.
- Con más grupos, el porcentaje sube solo.
- Se comprueba con otra muestra o con la silueta.
falta | Decir que un porcentaje mayor que 70 % prueba que los grupos existen.
:::
