---
en: null space, kernel, cube method
simbolos: [ker A, "Au = 0"]
alias: [núcleo, espacio nulo, null space, kernel, nullity, teorema del rango, método del cubo, sistema homogéneo, muestreo balanceado]
preguntas: ["¿Qué es el núcleo de una matriz?", "¿Qué puedo cambiar sin alterar las cuotas?"]
respuesta: "Son todos los cambios que la matriz convierte en cero. En el método del cubo, son los que no alteran los totales."
formula: |
  $$\n{1}{A}\n{2}{\mathbf u}=\n{3}{\mathbf 0}$$
  1 arriba | lo que quieres respetar
  2 abajo | el cambio que haces
  3 arriba | ningún total cambió
  lee | un cambio que, medido con $A$, deja todos los totales en cero.
figura: nucleo
calculadora: nucleo
apuesta:
  p: "Hay 20 hogares y pides dos condiciones: el tamaño de la muestra y el total de personas. ¿Queda libertad para sortear?"
  o: ["Sí, al menos 18 direcciones", "No, dos condiciones lo fijan todo", "Solo si los hogares son iguales"]
  x: "Cada condición quita, como máximo, una dirección. Quedan 20 menos 2."
confunde:
  - [cubo, "**\"Un cambio que la matriz convierte en cero no sirve para nada.\"** Es falso. En el método del cubo son justo los que se usan: cambian quién entra y dejan iguales los totales. Allá está el método completo. Aquí, por qué siempre hay una dirección por donde seguir."]
---
## Notación
:::anota
$$\n{1}{(1\ \ 1\ \ 1)}\cdot(\n{2}{1},\n{3}{-1},0)=0$$
1 arriba | la condición: que la suma no cambie
2 abajo | un hogar sube
3 arriba | otro baja lo mismo
:::

- $A$ | **Las condiciones.** Una fila por cada una. | $(1\ \ 1\ \ 1)$
- $K$ | **Cuántas condiciones** hay. | 1
- $m$ | **Cuántas incógnitas.** | 3
- $\mathbf u$ | **Una dirección** que no mueve las condiciones. | $(1,-1,0)$
- $\ker A$ | **El núcleo:** todas esas direcciones. |
- $\mathbf p,\;\mathbf b$ | **Una solución** y lo que debe dar cada condición. |
- $\mathbf v,\;\mathbf q$ | **Otra dirección del núcleo** y otra solución. |
- $a_1,\;a_2$ | **Los coeficientes de una condición.** |

## Definición y supuestos
:::anota
$$\n{1}{\ker A}=\{\mathbf u\n{2}{:}\ \n{3}{A\mathbf u=\mathbf 0}\}$$
1 arriba | el núcleo de $A$
2 abajo | se lee "tales que"
3 arriba | no mueven ningún total
:::
Son los movimientos que $A$ convierte en cero. El cero siempre está, y falta saber si hay algo más.

**En una encuesta,** las filas de $A$ son los totales que quieres respetar, y $\mathbf u$ es un cambio en las probabilidades de los hogares.

## Teorema
### a. Combinaciones dentro del núcleo
Si $\mathbf u$ y $\mathbf v$ están en el núcleo, $a\mathbf u+b\mathbf v$ también.
### b. Conjunto de soluciones
Si $\mathbf p$ cumple $A\mathbf p=\mathbf b$, las demás soluciones son exactamente $\mathbf p+\mathbf u$, con $\mathbf u$ en el núcleo.
### c. Más incógnitas que condiciones
Si hay **más incógnitas que condiciones,** $m>K$, el núcleo tiene algo más que el cero.
### d. Número de direcciones
:::anota
$$\text{direcciones}=\n{1}{m}-\n{2}{\text{rango}(A)}$$
1 arriba | las incógnitas
2 abajo | las condiciones que dicen algo nuevo
:::

## Demostración
**El plan.** (a) y (b) salen de multiplicar por $A$. Lo difícil es probar que con más incógnitas que condiciones siempre queda libertad. Con una condición se ve directamente. Con más, una se usa para despejar una incógnita, y queda el mismo problema con una condición menos. (d) cuenta cuántas incógnitas quedan libres.

### 1. Combinación y traslado
:::anota
$$A(a\mathbf u+b\mathbf v)=a\,\n{1}{A\mathbf u}+b\,\n{2}{A\mathbf v}=\mathbf 0$$
1 arriba | cero
2 abajo | también cero
:::
**Queda probado (a).** Si $\mathbf q$ es otra solución, $A(\mathbf q-\mathbf p)=\mathbf b-\mathbf b=\mathbf 0$, así que $\mathbf q-\mathbf p$ está en el núcleo. Y sumarle a $\mathbf p$ algo del núcleo no cambia $\mathbf b$. **Queda probado (b).**
:::cuenta Dos cambios que suman cero
$(1,-1,0)+(0,1,-1)=(1,0,-1)$. También suma cero.
:::
### 2. Caso de una condición
Si $a_1=0$, sirve $(1,0,0,\dots)$. Si no, pon $u_2=1$ y los demás en cero:
:::anota
$$a_1\n{1}{\left(-\frac{a_2}{a_1}\right)}+a_2\cdot\n{2}{1}=0$$
1 arriba | $u_1$ se ajusta para compensar
2 abajo | $u_2$, el que elegiste
:::
 En los dos casos hay una solución que no es toda ceros.
:::cuenta Con 2 y 6
Si $a_1=2$ y $a_2=6$, pon $u_2=1$ y $u_1=-3$: $-6+6=0$.
:::
### 3. Paso de K − 1 a K condiciones
Supón que ya lo sabes para $K-1$ condiciones. Toma $K$ condiciones y $m>K$ incógnitas.
- Si $u_1$ no aparece en ninguna, sirve $(1,0,0,\dots)$.
- Si aparece, úsala para despejar $u_1$ en una condición y reemplazarla en las otras. Quedan $K-1$ condiciones con $m-1$ incógnitas, y $m-1>K-1$. Por lo que ya sabes, tienen una solución que no es toda ceros. Con ella se calcula $u_1$.

Empieza en una condición y sube de una en una hasta $K$. **Queda probado (c).** Es lo que usa el método del cubo.
:::usa sistemas a
Eliminar no cambia las soluciones.
:::
:::cuenta Dos condiciones, tres hogares
$u_1+u_2+u_3=0$ y $u_1+2u_2+4u_3=0$. Resta: $u_2+3u_3=0$. Con $u_3=1$: $u_2=-3$ y $u_1=2$. Dirección: $(2,-3,1)$.
:::
### 4. Conteo de las direcciones
Al eliminar, cada condición que dice algo nuevo deja un pivote, y hay $\text{rango}(A)$ de ellos. Cada pivote fija una incógnita. Las otras $m-\text{rango}(A)$ quedan libres. Pon una libre en 1 y las demás libres en 0, y resuelve: sale una dirección. Hay una por cada libre. Son independientes, porque cada una es la única que tiene un 1 en su lugar. Y toda solución es la combinación que usa sus propios valores libres. **Queda probado (d).**
:::cuenta Una condición, tres hogares
Si los cambios suman cero, hay $3-1=2$ direcciones: $(-1,1,0)$ y $(-1,0,1)$.
:::
:::nota Rango por filas y por columnas
Aquí el rango cuenta condiciones con algo nuevo. Es el mismo número que cuenta columnas independientes: las que tienen pivote son independientes, y las demás se arman con ellas.
:::

## Un ejemplo resuelto
Tres hogares, y quieres elegir dos. Cada muestra es una lista de unos y ceros: una esquina de un cubo. De las ocho esquinas, solo tres tienen dos elegidos.

1. **Partes** de $(\tfrac23,\tfrac23,\tfrac23)$. Suma 2.
1. **Condición:** la suma no cambia, $u_1+u_2+u_3=0$. Una condición y tres incógnitas: quedan dos direcciones. Por ejemplo, $(1,-1,0)$ y $(0,1,-1)$.
1. **Avanzas** por $(1,-1,0)$. Hacia un lado chocas a $\tfrac13$, en $(1,\tfrac13,\tfrac23)$. Hacia el otro, también a $\tfrac13$. Un hogar quedó decidido.
1. **Queda** la dirección $(0,1,-1)$. Avanzas otra vez, y llegas a una esquina: $(1,1,0)$ o $(1,0,1)$.

El primer paso, con números:
:::anota
$$\left(\tfrac23,\tfrac23,\tfrac23\right)+\n{1}{\tfrac13}\,(1,-1,0)=\left(\n{2}{1},\n{3}{\tfrac13},\tfrac23\right)$$
1 arriba | hasta chocar con la pared
2 abajo | ya está elegido
3 arriba | cedió lo mismo: suman 2
:::

Siempre terminan elegidos dos. Al repetirlo muchas veces, cada una de las tres muestras sale un tercio de las veces.

## Problemas
### Dirección con dos incógnitas
$2u_1+5u_2=0$. Si $u_1=10$, ¿cuánto vale $u_2$?
:::respuesta -4
Correcto. Cualquier múltiplo de $(10,-4)$ sirve.
:::
:::si 4
Con 4 la suma da 40, no cero.
:::
:::pista
$20+5u_2=0$.
:::
:::solución
$u_2=-4$.
:::
### Direcciones libres con 30 manzanas
Vas a elegir 6 de 30 manzanas. Quieres respetar el número de manzanas, el total de hogares y el total de tres regiones cuyas manzanas, juntas, son las 30. ¿Cuántas direcciones quedan?
:::respuesta 26
Correcto. Las tres regiones suman el total de manzanas, así que una de las cinco condiciones sobra.
:::
:::si 25
Una de las cinco condiciones se deduce de otras.
:::
:::pista
El rango es 4, no 5.
:::
:::solución
:::anota
$$\n{1}{30}-\n{2}{4}=26$$
1 arriba | manzanas
2 abajo | condiciones que dicen algo nuevo
:::
:::
### Núcleo de una regresión
Tu regresión tiene la constante y una columna por cada uno de 25 departamentos. ¿Cuántas direcciones tiene el núcleo de $X$?
:::respuesta 1
Correcto. Subir la constante y bajar todos los departamentos lo mismo no cambia nada.
:::
:::si 25
Eso es el rango.
:::
:::pista
Suma las 25 columnas de departamentos. ¿A qué columna se parece?
:::
:::pista
$26-25$.
:::
:::solución
Las 25 columnas suman la constante, así que una sobra. Hay 26 columnas y 25 aportan algo nuevo: $26-25=1$. La dirección es subir la constante y bajar lo mismo todos los departamentos.
:::
### Dirección que respeta dos totales
Tres hogares de 2, 3 y 5 personas. Quieres que no cambie ni el número de hogares ni el de personas esperadas.
:::opciones
- (2, −3, 1) :: Correcto. Suma cero, y contra las personas: 4 − 9 + 5 = 0.
- (1, −1, 0) :: Respeta el número de hogares. Contra las personas da −1.
- (3, −2, 0) :: Respeta las personas, pero suma 1.
:::
:::pista
Prueba las dos condiciones con cada una.
:::
:::solución
:::anota
$$2\cdot\n{1}{2}-3\cdot\n{1}{3}+1\cdot\n{1}{5}=\n{2}{0}$$
1 arriba | personas de cada hogar
2 abajo | el total no cambia
:::

Es $(2,-3,1)$. Con dos condiciones y tres hogares, no hay otra dirección.
:::
### Hogares sin decidir al final del vuelo
En el método del cubo con dos condiciones, el vuelo suele parar con dos hogares sin decidir. ¿Por qué no con tres?
:::pista
Compara incógnitas y condiciones.
:::
:::solución
Con tres sin decidir y dos condiciones, hay más incógnitas que condiciones. Por (c), todavía queda una dirección, y se puede seguir. Con dos, puede que ya no.
:::

## Cuándo no vale
- **Aunque haya una dirección, el avance puede ser corto.** En el cubo, el paso termina al llegar a una cara.
- **Si $\mathbf b$ no es cero, puede no haber ninguna solución.** El núcleo dice cómo son las demás una vez que tienes una.
- **Condiciones que casi se repiten** dejan direcciones que casi no cambian los totales. No están en el núcleo.

## En R
```r
A <- rbind(c(1, 1, 1), c(1, 2, 4))
MASS::Null(t(A))                   # la dirección (2, -3, 1), con largo 1

set.seed(1)
library(sampling)                  # el método del cubo
X <- cbind(rep(2/3, 3))            # respetar el tamaño
samplecube(X, pik = rep(2/3, 3))   # dos unos y un cero
```

## Dónde leerlo
- El <a href="https://insee.fr/en/statistiques/fichier/5398341/6-balanced-sampling.pdf" target="_blank" rel="noreferrer">manual del INSEE sobre muestreo balanceado</a>, en inglés, usa el núcleo por su nombre.
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.

## Explícalo sin mirar
1. Qué tienen en común todos los movimientos del núcleo.
1. Por qué con más incógnitas que condiciones siempre queda uno.
1. Qué dirección hace que R devuelva un NA.
