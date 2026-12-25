---
en: community detection, modularity
simbolos: ["Q"]
alias: [detección de comunidades, community detection, modularidad, modularity, louvain, leiden, clusters de una red, subgrupos en una red, comunidades de una red]
preguntas: ["¿Qué grupos hay en esta red?", "¿El programa encontró grupos de verdad?"]
respuesta: "Un programa separa la red en grupos con muchos vínculos adentro y pocos afuera. Encuentra grupos hasta en una red al azar, así que hay que compararlo con una."
formula: |
  $$\n{1}{\tfrac78}-\n{2}{0.51}=\n{3}{0.37}$$
  1 arriba | vínculos que quedan dentro de los grupos
  2 abajo | los que quedarían al azar
  3 arriba | la modularidad
  lee | siete octavos menos cero punto cincuenta y uno da cero punto treinta y siete.
figura: grupos-red
confunde:
  - [k-medias, "Agrupa personas con respuestas parecidas. Aquí se agrupa a quienes tienen vínculos entre sí."]
  - [parecido-red, "Los grupos ya se conocen, como ciudad y campo. Aquí se descubren."]
---
## La idea
Se busca partir la red en grupos con muchos vínculos adentro y pocos entre uno y otro. Los programas prueban muchas particiones y se quedan con la de mayor **modularidad**, $Q$:

- la parte de los vínculos que queda dentro de los grupos,
- menos la parte que quedaría dentro si cada persona conservara sus contactos y los repartiera al azar.

Con todos en un solo grupo, $Q=0$: todo queda adentro, y al azar también.

**Un número alto no prueba nada por sí solo.** En una red al azar de 100 personas, donde no hay ningún grupo, el programa encuentra una partición con $Q$ cercano a 0.46. Prueba miles de particiones y se queda con la mejor coincidencia.

**Por eso se hacen tres preguntas:**
1. ¿$Q$ es bastante mayor que en redes al azar del mismo tamaño y con los mismos contactos?
1. ¿Salen los mismos grupos si se corre otra vez, o con otro programa?
1. ¿Los grupos significan algo para quien conoce la institución?

## Un ejemplo resuelto
Ana, Beto y Carla se tratan entre ellos. Edu, Fina y Gus, también. Dina trata con Carla y con Edu. Son 8 vínculos y se prueba esta partición:

| Grupo | Vínculos adentro | Suma de contactos |
|:--|--:|--:|
| Ana, Beto, Carla y Dina | 4 | $2+2+3+2=9$ |
| Edu, Fina y Gus | 3 | $3+2+2=7$ |

Los contactos suman 16. Al azar, un extremo de un vínculo cae en el primer grupo con probabilidad $9/16$, y el otro extremo, también:
:::anota
$$Q=\frac{\n{1}{4+3}}{8}-\n{2}{\left(\tfrac9{16}\right)^2-\left(\tfrac7{16}\right)^2}=0.37$$
1 arriba | vínculos adentro
2 abajo | los dos extremos caen en el mismo grupo
:::

**Dina puede ir a cualquiera de los dos grupos** y $Q$ es el mismo. El programa elige uno y no avisa. Quien lea "Dina pertenece al grupo 1" entenderá algo que los datos no dicen.

## Problemas
### Una modularidad
Una red tiene 20 vínculos y se parte en dos grupos. Quedan adentro 16. Los dos grupos suman la misma cantidad de contactos. ¿Cuánto es $Q$?
:::respuesta 0.30 0.005
Correcto.
:::
:::si 0.8
Esa es la parte que queda adentro. Falta restar lo que quedaría al azar.
:::
:::si 0.55
Restaste solo un grupo, $0.5^2$. Son dos.
:::
:::pista
Al azar: $0.5^2+0.5^2$.
:::
:::solución
$16/20-0.5=0.30$.
:::
### El hallazgo
Un programa encuentra 7 grupos en la red de una mesa de 100 instituciones, con $Q=0.45$. En redes al azar del mismo tamaño y con los mismos contactos, $Q$ va de 0.43 a 0.50. ¿Qué se informa?
:::opciones
- Que no hay indicios de grupos :: Correcto. Una red sin grupos da lo mismo.
- Que la mesa está dividida en 7 grupos :: El programa siempre entrega grupos, los haya o no.
- Que hace falta otro programa :: Otro programa también buscaría la mejor coincidencia.
:::
:::pista
Compara 0.45 con el rango del azar.
:::
:::solución
La cifra está dentro de lo que da el azar. El gráfico con siete colores se vería convincente, y no se incluye.
:::
### Un grupo chico
En una red de 10 000 personas, un equipo de 6 que trabaja muy unido aparece mezclado dentro de un grupo de 300. ¿Qué pasó?
:::opciones
- El método no ve grupos chicos en redes grandes :: Correcto. Al crecer la red, juntarlos con otros sube la modularidad.
- El equipo no está tan unido :: Lo está. El problema es del método.
- Faltan datos del equipo :: Con datos completos pasa lo mismo.
:::
:::pista
¿Con qué se compara un vínculo entre dos grupos chicos en una red enorme?
:::
:::solución
En una red enorme, un solo vínculo entre dos equipos ya es más de lo esperado al azar, y el programa los une. Para verlos se analiza aparte esa zona de la red.
:::

## Cuándo no vale
- **Si las personas están en varios grupos a la vez,** partir la red obliga a elegir uno.
- **No hay un mejor programa** para todas las redes. Se informa cuál se usó y con qué semilla.
- **Que los grupos no coincidan con las áreas del organigrama** no es un error. Puede ser lo interesante.
- **Con menos de unas 30 personas,** se ve en el dibujo y se conversa. No hace falta el programa.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
modularity(g, c(1, 1, 1, 1, 2, 2, 2))                # 0.37
set.seed(1)
al_azar <- replicate(200, modularity(cluster_louvain(sample_gnm(100, 200))))
round(range(al_azar), 2)                             # 0.43 y 0.50
```

## Para el informe
"Se identificaron dos grupos, que se repiten con dos métodos. Su separación, 0.61, es mayor que la de cualquiera de 200 redes al azar del mismo tamaño, que llegó a 0.50."

## Dónde leerlo
La <a href="https://arxiv.org/pdf/1608.00163" target="_blank" rel="noreferrer">guía de Fortunato y Hric</a> explica qué es un grupo, qué límites tiene la modularidad y cómo comprobar un método. En inglés.
