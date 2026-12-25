---
en: name generator, roster, network boundary
simbolos: []
alias: [generador de nombres, name generator, encuesta de redes, lista de nombres, roster, cómo medir una red, sociometría, test sociométrico, red personal, ego network, red egocéntrica]
preguntas: ["¿Cómo pregunto por los contactos de alguien?", "¿Cuántos nombres pido?"]
respuesta: "Se decide quién está en la red. Luego se pregunta por un vínculo concreto y un plazo, con una lista o de memoria, sin tope de nombres."
formula: |
  $$\frac{\n{1}{30}\cdot\n{2}{29}}{2}=\n{3}{435}$$
  1 arriba | personas en la institución
  2 abajo | nombres en la lista de cada una
  3 arriba | parejas por las que se pregunta
  lee | treinta por veintinueve entre dos, cuatrocientas treinta y cinco parejas.
figura: preguntar-red
confunde:
  - [conocidos-nombres, "Estima cuánta gente conoce alguien. Aquí se quiere saber a quién."]
  - [redaccion, "Vale para toda pregunta. Aquí se agregan las decisiones propias de una red."]
---
## La idea
**Se decide quién está en la red.** Puede ser una lista que ya existe, como el personal de un colegio, o una regla: "instituciones que asistieron a la mesa este año". Quien queda fuera no aparece, por central que sea.

**Se elige cómo se pregunta:**

| Forma | Cuándo conviene | Qué problema trae |
|:--|:--|:--|
| **Lista con todos los nombres** | Hasta unas decenas de personas | Se cansan, y marcan de más |
| **Nombres de memoria** | Redes grandes o sin lista | Se olvidan de muchos, sobre todo de los menos cercanos |
| **Red personal:** contactos de una muestra de personas | Una población entera | No se puede dibujar la red ni medir la intermediación |

**Se pregunta por un vínculo concreto.** "¿Con quién se lleva bien?" significa algo distinto para cada uno. "En el último mes, ¿a quién le pidió ayuda para resolver un caso?" se puede responder.

**Se evita el tope de nombres.** "Mencione hasta 5" deja a quien tiene 12 contactos con 5, igual que a quien tiene 5. La red parece más pareja de lo que es.

**La red no es anónima.** Hay que saber quién respondió para unir las respuestas. Se dice antes, se explica quién verá los nombres y el informe no los publica sin permiso.

## Un ejemplo resuelto
Ocho promotoras de salud tienen 2, 3, 3, 4, 5, 7, 10 y 14 contactos de trabajo. Son datos inventados.

| | Sin tope | Con tope de 5 |
|:--|--:|--:|
| Contactos en total | 48 | 32 |
| Promedio | **6** | **4** |
| La que tiene más | 14 | 5 |
| Cuántas empatan en el primer lugar | 1 | 4 |

:::anota
$$\frac{2+3+3+4+5+\n{1}{5+5+5}}{8}=4$$
1 arriba | tenían 7, 10 y 14
:::

**El tope borra lo que se buscaba.** El estudio quería encontrar a la promotora más conectada, y ahora hay cuatro.

**Cuando solo una de las dos nombra a la otra,** hay que decidir. Para "trabajan juntas" se suele aceptar que lo diga una. Para "son amigas" se pide que lo digan las dos. Se escribe la regla y se informa cuántos vínculos fueron mutuos.

## Problemas
### Tamaño de la lista
Una red tiene 40 instituciones y cada una responde por todas las demás. ¿Por cuántas parejas distintas se pregunta?
:::respuesta 780
Correcto.
:::
:::si 1560
Contaste cada pareja dos veces, una por institución.
:::
:::si 800
Incluiste a cada institución consigo misma.
:::
:::pista
Cada una de las 40 ve 39 nombres.
:::
:::solución
$40\cdot39/2=780$. Cada institución marca 39 filas. Con cuatro preguntas por fila serían 156 respuestas: hay que recortar.
:::
### Vínculos mutuos
En una red hay 50 parejas en que al menos una persona nombró a la otra. En 20 se nombraron las dos. ¿Qué porcentaje de los vínculos es mutuo?
:::respuesta 40 %
Correcto.
:::
:::si 57.1
Dividiste los nombres repetidos entre los 70 nombres que se dieron, 40 de 70. Se piden parejas.
:::
:::si 60
Esas son las parejas en que solo una nombró a la otra.
:::
:::pista
20 parejas entre 50.
:::
:::solución
$20/50=40\,\%$. Si se exige que lo digan las dos, la red tiene 20 vínculos; si basta una, 50.
:::
### La pregunta
¿Cuál sirve para saber si una mesa entre instituciones coordina de verdad?
:::opciones
- "En los últimos 3 meses, ¿con cuáles de estas instituciones atendió un caso en común?" :: Correcto. Tiene plazo, un hecho concreto y una lista.
- "¿Con qué instituciones tiene buena relación?" :: Cada quien entiende otra cosa, y nadie quiere quedar mal.
- "Mencione a sus 3 principales aliados" :: Todas tendrían 3 aliados, aunque unas tengan 1 y otras, 15.
:::
:::pista
¿Dos personas entenderían lo mismo?
:::
:::solución
Un hecho con fecha se recuerda y se puede comprobar con la otra parte. Las instituciones de fuera de la lista se dejan agregar al final.
:::

## Cuándo no vale
- **Si ya hay registros,** como correos, derivaciones o convenios firmados, preguntan menos y no olvidan. Dicen quién se escribió, no quién confía.
- **Con temas delicados,** nombrar a otra persona puede ponerla en riesgo. Se piden iniciales o solo cuántos son.
- **Cansancio:** quien nota que cada nombre trae más preguntas deja de dar nombres. Se piden todos primero y las preguntas van después.
- **Si responden pocos,** hay que leer [[red-incompleta]] antes de dibujar nada.

## En R
```r
d <- c(2, 3, 3, 4, 5, 7, 10, 14)
mean(d); mean(pmin(d, 5))                            # 6 y 4
choose(40, 2)                                        # 780
```

## Para el informe
"Se mostró a cada institución la lista de las otras 39 y se preguntó con cuáles atendió un caso en común en los últimos tres meses. Se cuenta un vínculo si lo dice al menos una. El 40 % lo dijeron las dos."

## Dónde leerlo
<a href="https://faculty.ucr.edu/~hanneman/nettext/C1_Social_Network_Data.html" target="_blank" rel="noreferrer">Hanneman y Riddle</a> comparan la red completa, la bola de nieve y las redes personales. Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4184035" target="_blank" rel="noreferrer">estudio abierto</a> encontró en entrevistas muchos contactos que la encuesta en línea no recogió. En inglés.
