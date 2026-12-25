---
en: degree centrality, closeness centrality, betweenness centrality
simbolos: []
alias: [centralidad, centrality, closeness, cercanía en una red, actor clave, mapa de actores, líder de una red, eigenvector centrality, quién es central]
preguntas: ["¿Quién es la persona más importante de una red?", "¿Qué medida de centralidad uso?"]
respuesta: "Hay varias formas de ser central: tener muchos contactos, estar cerca de todos o ser el paso entre grupos. Primero se dice para qué se busca."
formula: |
  $$\frac{\n{1}{6}}{\n{2}{1+1+2+2+2+2}}=\n{3}{0.60}$$
  1 arriba | las demás personas
  2 abajo | pasos que hacen falta para llegar a cada una
  3 arriba | la cercanía de Dina
  lee | seis entre diez da cero punto seis.
figura: centralidad
confunde:
  - [densidad-red, "Describe la red completa con una cifra. Aquí cada persona tiene la suya."]
  - [importancia-variables, "Ordena variables de un modelo. Aquí se ordenan personas o instituciones de una red."]
---
## La idea
"¿Quién es clave?" tiene tres respuestas:

| Medida | A quién encuentra | Para qué se usa |
|:--|:--|:--|
| **Grado:** cuántos contactos | Quien trata con más gente | Avisar a muchos de una vez |
| **Cercanía:** a cuántos pasos están los demás | Quien llega rápido a todos | Que una noticia no tarde |
| **[[intermediacion|Intermediación]]:** cuántas veces queda en medio | Quien une grupos | Cuidar que no se corte la red |

Hay una cuarta idea: vale más tener contactos que a su vez son importantes. Los programas la llaman centralidad de vector propio.

**A menudo las tres señalan a la misma persona.** Lo interesante es cuando no. Alguien con pocos contactos puede ser el único puente entre dos oficinas. Si se jubila, las oficinas dejan de hablarse, y ningún organigrama lo avisaba.

**Central no quiere decir poderoso ni bueno.** En una red de "¿quién te pone trabas?", el más central es otra cosa.

## Un ejemplo resuelto
Ana, Beto y Carla trabajan en una oficina. Edu, Fina y Gus, en otra. Dina trata con Carla y con Edu. Son datos inventados.

| Persona | Contactos | Pasos hasta los demás | Cercanía | Intermediación |
|:--|--:|--:|--:|--:|
| Dina | 2 | 10 | **0.60** | **9** |
| Carla y Edu | **3** | 11 | 0.55 | 8 |
| Ana, Beto, Fina y Gus | 2 | 15 | 0.40 | 0 |

La cercanía de Dina:
:::anota
$$\frac{\n{1}{7-1}}{\n{2}{10}}=0.60$$
1 arriba | personas a las que puede llegar
2 abajo | un paso a dos de ellas y dos pasos a cuatro
:::

**Por contactos, Dina empata con quienes menos tienen.** Por las otras dos medidas, es la primera. Quien solo mire el número de contactos no la invita a la reunión.

## Problemas
### Cercanía del centro
Una coordinadora trata directamente con 8 técnicos, que no se tratan entre ellos. ¿Cuánto es la cercanía de un técnico, con dos decimales?
:::respuesta 0.53 0.005
Correcto.
:::
:::si 1
Esa es la de la coordinadora, que está a un paso de todos.
:::
:::si 0.5
Contaste dos pasos hasta todos. A la coordinadora llega en uno.
:::
:::pista
A la coordinadora, 1 paso. A cada uno de los otros 7 técnicos, 2.
:::
:::solución
Hay 8 personas a las que llegar y $1+7\cdot2=15$ pasos. $8/15=0.53$.
:::
### Elegir la medida
Una municipalidad quiere saber qué funcionario, si renuncia, dejaría sin comunicación a dos gerencias. ¿Qué mira?
:::opciones
- La intermediación :: Correcto. Cuenta por cuántos caminos entre otros pasa cada persona.
- El número de contactos :: Alguien con muchos contactos dentro de su gerencia no une a nadie más.
- La densidad :: Es una cifra de toda la red. No señala a una persona.
:::
:::pista
¿Quién está en el camino entre las dos gerencias?
:::
:::solución
Se busca a quien está en medio. Después se prueba: se le quita de la red y se mira si quedan partes separadas.
:::
### El primer lugar
En una red de 25 instituciones respondieron 14. La más central tiene 9 contactos y la segunda, 8. ¿Qué se escribe?
:::opciones
- Que las dos están entre las más conectadas :: Correcto. Con 11 sin responder, el orden entre ellas puede cambiar.
- Que la primera lidera la red :: Un contacto de diferencia no alcanza, con tantas respuestas que faltan.
- Que la red no tiene líderes :: Las dos tienen muchos contactos. Solo no se sabe el orden.
:::
:::pista
¿Qué pasaría si respondiera una institución más?
:::
:::solución
Se nombran grupos y no puestos. El grado resiste mejor las respuestas que faltan que la cercanía y la intermediación.
:::

## Cuándo no vale
- **Si la red está partida,** no hay camino entre algunos y la cercanía no se puede calcular igual. Se mide dentro de cada parte.
- **Las medidas suponen que todo viaja por el camino más corto.** Un rumor da vueltas. Un expediente sigue un trámite.
- **No se comparan entre redes de distinto tamaño** sin dividir entre el máximo posible.
- **No sirve para evaluar a una persona.** Señalar con nombre al que "no colabora" cierra la puerta a la siguiente encuesta.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
degree(g)
round(closeness(g, normalized = TRUE), 2)            # Dina 0.60
betweenness(g)                                       # Dina 9
```

## Para el informe
"Dina trata solo con dos personas y es el único vínculo entre las dos oficinas. Se recomienda que otra pareja de cada oficina trabaje junta."

## Dónde leerlo
<a href="https://faculty.ucr.edu/~hanneman/nettext/C10_Centrality.html" target="_blank" rel="noreferrer">Hanneman y Riddle</a> calculan las medidas con una misma red y muestran cuándo no coinciden. <a href="https://bookdown.org/omarlizardo/_main/" target="_blank" rel="noreferrer">El libro abierto de Omar Lizardo</a> las explica en el capítulo 4. En inglés.
