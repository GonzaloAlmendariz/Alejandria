---
en: network density, average degree
simbolos: ["L"]
alias: [densidad de una red, grado promedio, network density, average degree, análisis de redes, análisis de redes sociales, social network analysis, SNA, sociograma, nodos y aristas]
preguntas: ["¿Qué tan conectada está una red?", "¿Una densidad de 10 % es baja?"]
respuesta: "La densidad es la parte de los vínculos posibles que existe. Baja sola cuando la red es grande, así que se lee junto con los contactos por persona."
formula: |
  $$\frac{\n{1}{8}}{\n{2}{7\cdot6/2}}=\n{3}{38\,\%}$$
  1 arriba | vínculos que hay
  2 abajo | parejas que se pueden formar entre 7 personas
  3 arriba | la densidad
  lee | ocho entre veintiuno da treinta y ocho por ciento.
figura: densidad-red
confunde:
  - [referidos, "Usa la red para llegar a personas difíciles de encontrar. Aquí se describe la red misma."]
---
## La idea
Una red tiene **personas** y **vínculos** entre ellas. Un vínculo puede ser "trabajan juntas", "se piden consejo" o "se prestan dinero". Cada pregunta produce una red distinta con la misma gente.

Las dos primeras cifras de una red:

| Cifra | Qué cuenta | Cuenta |
|:--|:--|:--|
| **Contactos por persona,** o grado promedio | Con cuántos está vinculada cada una | $2L/n$ |
| **Densidad** | Qué parte de los vínculos posibles existe | $L$ entre las parejas posibles |

$L$ es el número de vínculos y $n$, el de personas. El 2 está porque cada vínculo le suma un contacto a dos personas.

**La densidad baja con el tamaño.** Una persona puede tratar con 5 o 10 colegas, sean 20 o 200 en la institución. Las parejas posibles crecen mucho más rápido que los contactos. Por eso no se comparan densidades de redes de distinto tamaño.

**Más densidad no siempre es mejor.** Cada vínculo cuesta tiempo. En una red de instituciones, que todas se reúnan con todas puede ser una señal de desorden.

## Un ejemplo resuelto
Siete personas de dos oficinas. Ana, Beto y Carla trabajan juntas; Edu, Fina y Gus, también. Dina trata con Carla y con Edu. Son 8 vínculos y los datos son inventados.

:::anota
$$\frac{2\cdot\n{1}{8}}{\n{2}{7}}=2.3$$
1 arriba | cada vínculo cuenta para dos personas
2 abajo | personas
:::

Las parejas posibles son $7\cdot6/2=21$. La densidad es $8/21=38\,\%$.

**¿Y si fueran 70 personas con los mismos 2.3 contactos?** Habría 80 vínculos y 2415 parejas posibles: una densidad de 3.3 %. La vida de cada persona es igual en las dos redes. La densidad es once veces menor.

## Problemas
### Densidad de una mesa
En una mesa de 10 instituciones hay 18 convenios entre pares. ¿Cuánto es la densidad, en porcentaje?
:::respuesta 40 %
Correcto.
:::
:::si 20
Dividiste entre $10\cdot9=90$. Ahí cada pareja está dos veces.
:::
:::si 18
Dividiste entre 100. Una institución no hace convenios consigo misma, y cada pareja se cuenta una vez.
:::
:::pista
Con 10 instituciones hay $10\cdot9/2$ parejas.
:::
:::solución
$18/45=40\,\%$.
:::
### Contactos por institución
En la misma clase de mesa, con 10 instituciones y 18 convenios entre pares, ¿cuántos convenios tiene en promedio cada institución?
:::respuesta 3.6 0.05
Correcto.
:::
:::si 1.8
Cada convenio le suma uno a dos instituciones. Falta el 2.
:::
:::pista
Suma los convenios de todas: cada uno aparece dos veces.
:::
:::solución
$2\cdot18/10=3.6$.
:::
### Dos regiones
La red de la región A tiene 20 personas y densidad de 26 %. La de B tiene 200 personas y densidad de 2.5 %. En las dos, cada persona tiene 5 contactos. ¿Qué se informa?
:::opciones
- Que la gente está igual de conectada, y que B es más grande :: Correcto. Los contactos por persona son los mismos.
- Que A está diez veces mejor conectada :: La densidad es diez veces mayor solo porque hay menos parejas posibles.
- Que B necesita talleres para conectarse :: Con 200 personas, una densidad de 26 % exigiría 52 contactos a cada una.
:::
:::pista
¿Cuántos contactos tiene cada persona en cada región?
:::
:::solución
$5/19=26\,\%$ y $5/199=2.5\,\%$. Se comparan los contactos por persona y se da la densidad con el tamaño al lado.
:::

## Cuándo no vale
- **Si los vínculos tienen dirección,** como "le pide consejo a", hay el doble de vínculos posibles y no se divide entre 2.
- **El promedio esconde a los extremos.** Con 2.3 contactos en promedio puede haber gente sin ninguno. Se muestra cuántos tienen 0, 1, 2 y más.
- **Si faltan personas por responder,** los contactos se ven de menos: [[red-incompleta]].
- **Una red de amistad y una de trabajo no se suman.** Cada pregunta va por separado.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
mean(degree(g))                                      # 2.29
edge_density(g)                                      # 0.38
2.2857 / (70 - 1)                                    # 0.033
```

## Para el informe
"Cada persona trabaja de manera habitual con 2.3 personas en promedio. Existen 8 de los 21 vínculos posibles entre las siete."

## Dónde leerlo
<a href="https://bookdown.org/omarlizardo/_main/" target="_blank" rel="noreferrer">El libro abierto de Omar Lizardo</a> presenta los grafos, los contactos y la densidad desde cero, en el capítulo 2. En inglés.
