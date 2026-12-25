---
en: classical multidimensional scaling
simbolos: ["d_ij", "b_ij"]
alias: [escalamiento multidimensional, multidimensional scaling, MDS, coordenadas principales, principal coordinates, mapa perceptual, perceptual map, estrés de un mapa]
preguntas: ["Solo tengo qué tan parecidas son las marcas. ¿Puedo dibujar un mapa?", "¿Qué significan los ejes de un mapa de similitudes?"]
respuesta: "Con solo las distancias entre cada par se puede reconstruir un mapa. Los ejes no significan nada por sí mismos: el mapa se puede girar o dar vuelta."
formula: |
  $$b_{ij}=-\tfrac12\bigl(\n{1}{d_{ij}^2}-\n{2}{\bar d_{i}^2-\bar d_{j}^2}+\bar d^2\bigr)$$
  1 arriba | la distancia entre los dos, al cuadrado
  2 abajo | lo que cada uno se aleja en promedio
  lee | menos un medio de la distancia al cuadrado, menos el promedio de su fila y el de su columna, más el de toda la tabla.
figura: mapa-distancias
apuesta:
  p: "Se tienen las distancias entre todos los pares de diez ciudades, sin ninguna coordenada. ¿Qué se puede saber del mapa?"
  o: ["Todo, menos hacia dónde queda el norte", "Solo qué ciudades están cerca", "Nada sin al menos una coordenada"]
  x: "Girar o reflejar el mapa entero no cambia ninguna distancia."
confunde:
  - [componentes, "Los componentes parten de las variables de cada caso. Aquí solo se tienen distancias. Si son las distancias comunes entre esos casos, los dos mapas coinciden."]
  - [mapa-enganoso, "**\"Todos los mapas de puntos se leen igual.\"** En este, las distancias entre puntos lejanos valen. En los de t-SNE y UMAP, no."]
---
## Notación
Tres pueblos A, B y C. Se conocen sus distancias por el aire: 3, 4 y 5 kilómetros. Son datos inventados.
- $d_{ij}$ | **La distancia entre $i$ y $j$.** | $d_{AB}=3$
- $\bar d_i^2$ | **El promedio de las distancias al cuadrado de $i$ a todos,** él incluido. | $8.33$ en A
- $\bar d^2$ | **El promedio de toda la tabla.** | $11.11$
- $x_i$ | **La posición de $i$,** medida desde el centro de todos los puntos. |
- $b_{ij}$ | **El producto de dos posiciones,** $x_i'x_j$. | $b_{AA}=2.78$

### Símbolos de fichas anteriores
- $n$ | **Los puntos.** | $3$
- $Q,\;\Lambda$ | **Los vectores propios y los valores propios** de la tabla de los $b_{ij}$. |
- $'$ | **Girar una matriz,** cambiar filas por columnas. |
- $|x|^2$ | **La longitud al cuadrado:** la distancia de un punto al centro. |

## Definición y supuestos
El **escalamiento clásico** busca posiciones en un plano que respeten las distancias dadas.

Se supone que:
1. Las distancias son simétricas y de un punto a sí mismo hay 0.
1. Son distancias de verdad, o se parecen. "Qué tan parecidas son estas dos marcas, de 0 a 10" es un orden, y necesita otra versión.
1. Con dos ejes alcanza. Si no, el mapa deforma algo.

Se elige poner el centro de todos los puntos en el origen: $\sum x_i=0$.

## Teorema
### a. Las distancias esconden los productos
:::anota
$$\n{1}{x_i'x_j}=-\tfrac12\bigl(d_{ij}^2-\bar d_i^2-\bar d_j^2+\bar d^2\bigr)$$
1 abajo | posiciones, que no se conocían
:::
### b. De los productos salen las posiciones
Si $B$ es la tabla de los $b_{ij}$ y $B=Q\Lambda Q'$, las filas de $Q\Lambda^{1/2}$ son posiciones con esas distancias.
### c. El mapa no tiene norte
Si se giran o se reflejan todas las posiciones, las distancias son las mismas.

## Demostración
**El plan.** Una distancia al cuadrado contiene dos longitudes y un producto. Al restar promedios, las longitudes desaparecen.

### 1. Abrir la distancia
$$d_{ij}^2=|x_i-x_j|^2=|x_i|^2+|x_j|^2-2x_i'x_j$$
Se promedia sobre $j$. Como las posiciones suman cero, el producto desaparece: $\bar d_i^2=|x_i|^2+m$, donde $m$ es el promedio de las longitudes al cuadrado. Al promediar otra vez, $\bar d^2=2m$.
:::cuenta El pueblo A
$(0+9+16)/3=8.33$. El promedio de toda la tabla es $100/9=11.11$, así que $m=5.56$. Entonces $|x_A|^2=8.33-5.56=2.78$.
:::
### 2. Restar los promedios
$$d_{ij}^2-\bar d_i^2-\bar d_j^2+\bar d^2=-2x_i'x_j-m-m+2m=-2x_i'x_j$$
Se divide entre $-2$. **Queda probado (a).**
:::cuenta A y B
$-\frac12(9-8.33-11.33+11.11)=-0.22$. Si A está en $(0,0)$ y B en $(3,0)$, el centro es $(1,\,1.33)$, y el producto es $(-1)(2)+(-1.33)^2=-0.22$.
:::
### 3. Recuperar las posiciones
$(Q\Lambda^{1/2})(Q\Lambda^{1/2})'=Q\Lambda Q'=B$. Sus filas tienen los mismos productos que las posiciones buscadas, y por lo tanto las mismas distancias. **Queda probado (b).** Y si $G$ es un giro o un reflejo, $(Gx_i)'(Gx_j)=x_i'G'Gx_j=x_i'x_j$, porque $G'G$ es la identidad. **Queda probado (c).**
:::usa espectral
Una matriz simétrica se escribe con sus vectores y valores propios.
:::

## Un ejemplo resuelto
Con las distancias 3, 4 y 5, la tabla de productos es:

| | A | B | C |
|:--|--:|--:|--:|
| A | 2.78 | −0.22 | −2.56 |
| B | −0.22 | 5.78 | −5.56 |
| C | −2.56 | −5.56 | 8.11 |

:::anota
$$\n{1}{2.78}=\n{2}{1^2+1.33^2}$$
1 arriba | sale de las distancias
2 abajo | la distancia del pueblo A al centro, al cuadrado
:::
Los programas devuelven, por ejemplo, A en (0.66, 1.53), B en (2.15, −1.07) y C en (−2.81, −0.46). Parecen números sin sentido. **Mide con una regla y salen 3, 4 y 5.**

**En una consultoría** se usa para mapas de marcas, de partidos o de distritos: se calcula qué tan distintos son entre sí y se dibujan. **Lo que se lee son las distancias entre puntos.** Para dar nombre a una dirección se mira qué variable crece hacia ese lado, y se dice que es una interpretación.

**Cuánto se perdió:** con dos ejes, la suma de los dos primeros valores propios entre la suma de todos los positivos.

## Problemas
### Longitud de un punto
En una tabla de distancias al cuadrado, el promedio de la fila de un distrito es 30 y el promedio de toda la tabla es 40. ¿A qué distancia al cuadrado está ese distrito del centro?
:::respuesta 10 0.05
Correcto.
:::
:::si 30
Falta restar la mitad del promedio de toda la tabla.
:::
:::si 20
Ese es $m$, la mitad del promedio de la tabla.
:::
:::pista
$|x_i|^2=\bar d_i^2-m$, con $m=40/2$.
:::
:::solución
$30-20=10$.
:::
### Cuánto muestra un mapa
Los valores propios positivos son 50, 30, 15 y 5. ¿Qué porcentaje muestra un mapa de dos ejes?
:::respuesta 80 0.3 %
Correcto.
:::
:::si 50
Ese es solo el primer eje.
:::
:::si 30
Ese es el segundo. Se suman los dos.
:::
:::pista
$(50+30)/100$.
:::
:::solución
80 %. Dos puntos que se ven juntos podrían estar separados en el 20 % que falta.
:::
### Mapas al revés
Dos analistas hacen el mapa con los mismos datos. En uno, el partido A queda a la derecha. En el otro, a la izquierda. ¿Quién se equivocó?
:::opciones
- Ninguno, un mapa es el reflejo del otro :: Correcto. Las distancias entre los puntos son las mismas.
- El segundo: A es de derecha :: El eje no sabe de política. El lado sale al azar del cálculo.
- Los dos, hay que fijar una semilla :: En la versión clásica no hay azar. El signo de un eje es arbitrario.
:::
:::pista
¿Cambió alguna distancia?
:::
:::solución
Se puede reflejar para que se lea mejor, y conviene hacerlo igual en todas las láminas de un informe.
:::
### Todos a la misma distancia
Tres marcas están a la misma distancia $d$ entre sí. Demuestra que las tres quedan a la misma distancia del centro, y calcúlala.
:::pista
¿Cuánto vale $\bar d_i^2$ en cada fila?
:::
:::solución
Cada fila tiene un 0 y dos $d^2$, así que $\bar d_i^2=2d^2/3$, y el promedio de la tabla es el mismo. Entonces $|x_i|^2=2d^2/3-d^2/3=d^2/3$ en las tres. Es un triángulo de lados iguales. Con cuatro marcas todas a la misma distancia ya no hay plano que alcance: hace falta un tercer eje.
:::

## Cuándo no vale
- **Con parecidos en escala de opinión** se usa la versión no métrica, que solo respeta el orden. `MASS::isoMDS` informa el estrés: más de 0.2 es un mapa poco confiable.
- **Si salen valores propios negativos grandes,** esas distancias no caben en ningún mapa plano ni con más ejes.
- **Distancias por carretera** no son en línea recta, y el mapa sale deformado.
- **Con miles de puntos** la tabla de pares es enorme. Con variables numéricas se usan [[componentes]].

## En R
```r
d <- matrix(c(0, 3, 4, 3, 0, 5, 4, 5, 0), 3)
J <- diag(3) - 1 / 3
round(-J %*% d^2 %*% J / 2, 2)          # la tabla de productos
mapa <- cmdscale(d, k = 2); round(mapa, 2)
dist(mapa)                              # 3, 4 y 5
```

## Para el informe
"El mapa ubica más cerca a los distritos con perfiles parecidos. Los dos ejes conservan el 80 % de las diferencias. La orientación del mapa no tiene significado."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Multidimensional_scaling" target="_blank" rel="noreferrer">Wikipedia</a> resume los pasos de la versión clásica y en qué se distingue de la no métrica. En inglés.

## Explícalo sin mirar
1. Qué se puede recuperar solo con distancias, y qué no.
1. Por qué se restan los promedios de fila y de columna.
1. Cómo se le da un nombre a una dirección del mapa.
:::modelo Qué se puede recuperar solo con distancias, y qué no.
Se recupera la forma completa: qué está cerca, qué está lejos y cuánto. No se recupera la orientación, porque girar el mapa, moverlo o verlo en un espejo no cambia ninguna distancia. Por eso los ejes no significan nada por sí mismos, y dos programas pueden dar mapas girados que dicen lo mismo.
- Se recupera la forma.
- No se recupera el giro ni el reflejo.
- Los ejes no tienen significado propio.
falta | Decir que el eje horizontal es la variable más importante.
:::
