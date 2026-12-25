---
en: permutation test for networks, QAP
simbolos: []
alias: [prueba de permutación en redes, QAP, node permutation, barajar etiquetas, significancia en una red, regresión con datos de redes, observaciones que dependen]
preguntas: ["¿Esta red tiene más vínculos dentro del grupo de lo normal?", "¿Puedo usar un valor p con datos de una red?"]
respuesta: "Los vínculos no son casos independientes. Se deja la red como está, se barajan las etiquetas de las personas y se mira en cuántas mezclas sale algo igual de extremo."
formula: |
  $$\frac{\n{1}{2}}{\n{2}{35}}=\n{3}{0.057}$$
  1 arriba | mezclas con un vínculo mixto o menos
  2 abajo | mezclas posibles
  3 arriba | valor p
  lee | dos entre treinta y cinco da cero punto cero cincuenta y siete.
figura: prueba-red
confunde:
  - [valor-p, "La lectura es la misma. Cambia de dónde sale la comparación con el azar."]
  - [parecido-red, "Da cuántos vínculos mixtos se esperan. Aquí se ve si la diferencia puede ser casualidad."]
---
## La idea
Una red de 40 personas tiene 780 parejas. Un programa de regresión las trata como 780 casos y entrega errores estándar muy chicos. **No son 780 casos.** Cada persona está en 39 parejas: si es muy sociable, lo es en las 39.

La salida más simple es **barajar**:
1. Se deja la red como está, con todos sus vínculos.
1. Se reparten al azar las etiquetas, como "mujer" y "hombre", entre las personas.
1. Se vuelve a contar lo que interesa.
1. Se repite miles de veces. El valor $p$ es la parte de las mezclas con un resultado igual o más extremo.

Así se compara con redes de la misma forma, y no con parejas sueltas.

**Barajar no lo arregla todo.** Si la red está hecha de grupos muy cerrados y algo más distingue a los grupos, la prueba también falla. En una simulación así, una prueba al 5 % dio falsas alarmas 13 % de las veces.

## Un ejemplo resuelto
Ana, Beto y Carla se tratan entre ellas. Edu, Fina y Gus, también. Dina trata con Carla y con Edu. Ana, Beto y Carla estudiaron en la universidad pública y los otros cuatro, en una privada. **De los 8 vínculos, uno solo es mixto:** el de Carla con Dina. Son datos inventados.

Hay 35 maneras de repartir tres etiquetas de "pública" entre siete personas:

| Vínculos mixtos | 1 | 2 | 3 | 4 | 5 | 6 |
|:--|--:|--:|--:|--:|--:|--:|
| Mezclas | **2** | 0 | 4 | 7 | 14 | 8 |

:::anota
$$p=\frac{\n{1}{2}}{\n{2}{35}}=0.057$$
1 arriba | la observada, y la de Edu, Fina y Gus
2 abajo | todas las mezclas
:::

**Ocho vínculos con uno solo mixto parecía concluyente.** Con siete personas, ninguna mezcla puede dar un valor $p$ menor que $1/35$. La red es muy chica para probarlo.

## Problemas
### Valor p por mezclas
De 5000 mezclas, en 60 salieron tantos vínculos dentro del grupo como en la red real, o más. ¿Cuánto es el valor $p$?
:::respuesta 0.012 0.0005
Correcto.
:::
:::si 60
Esas son las mezclas. Falta dividir entre 5000.
:::
:::si 0.988
Esas son las mezclas con menos vínculos que la red real.
:::
:::pista
$60/5000$.
:::
:::solución
$0.012$. Muchos programas cuentan también la red real, $61/5001$, que da casi lo mismo.
:::
### El menor valor posible
En una red de 6 personas se reparten 2 etiquetas. ¿Cuántas mezclas distintas hay?
:::respuesta 15
Correcto.
:::
:::si 30
Contaste el orden. Dar la etiqueta a Ana y Beto es lo mismo que a Beto y Ana.
:::
:::si 12
Multiplicaste 6 por 2. Se eligen dos personas entre seis.
:::
:::pista
$6\cdot5/2$.
:::
:::solución
Hay 15. El menor valor $p$ posible es $1/15=0.067$: con esa red no se llega a 0.05.
:::
### Regresión con parejas
Un informe usa las 1225 parejas de 50 personas en una regresión común y encuentra $p=0.001$. ¿Qué se le pide?
:::opciones
- Repetirla con un método que sepa que cada persona está en 49 parejas :: Correcto. Con las parejas como casos sueltos, el error estándar sale muy chico.
- Nada, 1225 casos son muchos :: Son 50 personas. Las parejas repiten a la misma gente.
- Quitar a las personas más sociables :: Cambiaría la red, y las parejas seguirían dependiendo unas de otras.
:::
:::pista
¿Cuántas personas hay detrás de los 1225 casos?
:::
:::solución
Se barajan las personas, o se usa un modelo mixto con un efecto por persona. El segundo da además un intervalo para el tamaño de la diferencia.
:::

## Cuándo no vale
- **Da un valor $p$, no el tamaño de la diferencia.** Se informa también cuántos vínculos hay y cuántos se esperaban.
- **Si hay otra variable detrás,** como el área de trabajo, barajar sin cuidar esa variable la confunde con la que interesa. Se baraja dentro de cada área.
- **Un modelo mixto suele ser mejor** si hay varias variables o se quiere un intervalo.
- **Si las etiquetas cambian con la red,** no se prueba una causa: [[contagio-parecido]].

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
E <- ends(g, E(g))
mixtos <- function(publica) sum((E[, 1] %in% publica) != (E[, 2] %in% publica))
todas <- combn(V(g)$name, 3, mixtos)
table(todas)                                         # 1: 2, 3: 4, 4: 7, 5: 14, 6: 8
mean(todas <= mixtos(c("Ana", "Beto", "Carla")))     # 0.057
```

## Para el informe
"Solo 1 de 8 vínculos une a egresados de universidades distintas. Al barajar las universidades entre las siete personas, algo así aparece en 2 de 35 casos. La red es muy chica para concluir."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9617964" target="_blank" rel="noreferrer">artículo abierto</a> explica las pruebas que barajan redes, cuándo fallan y por qué propone modelos con un efecto por persona. En inglés.
