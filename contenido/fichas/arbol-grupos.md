---
en: hierarchical clustering, Ward's method
simbolos: ["n_a", "d_ab", "Δ"]
alias: [agrupamiento jerárquico, clustering jerárquico, hierarchical clustering, dendrograma, dendrogram, método de Ward, Ward's method, enlace simple, enlace completo, conglomerados jerárquicos]
preguntas: ["¿Cómo leo un dendrograma?", "¿Puedo ver los grupos sin decidir antes cuántos son?"]
respuesta: "Empieza con cada caso solo y une los dos más parecidos, una y otra vez. El árbol muestra en qué orden se unieron y cuánto costó cada unión."
formula: |
  $$\Delta=\frac{\n{1}{3\cdot1}}{\n{2}{3+1}}\cdot\n{3}{6.67^2}=33.3$$
  1 arriba | casos de un grupo por casos del otro
  2 abajo | casos en total
  3 arriba | distancia entre los promedios
  lee | tres por uno entre cuatro, por seis punto seis siete al cuadrado.
figura: arbol-grupos
calculadora: arbol-grupos
apuesta:
  p: "Dos grupos tienen sus promedios a la misma distancia que otros dos, pero el primer par son grupos de 50 y el segundo, de 2. ¿Qué par une primero el método de Ward?"
  o: ["El de los grupos chicos", "El de los grupos grandes", "Cualquiera, están a la misma distancia"]
  x: "Unir dos grupos grandes mueve a muchos casos lejos de su promedio."
confunde:
  - [k-medias, "K medias pide el número de grupos al empezar y puede mover un caso de grupo. El árbol da todas las divisiones a la vez, y lo que unió ya no lo separa."]
  - [cuantos-grupos, "**\"El árbol dice cuántos grupos hay.\"** Dice cuánto cuesta cada unión. Si ningún salto es claro, no hay un número natural."]
---
## Notación
Cuatro distritos con 1, 2, 4 y 9 obras por año. Son datos inventados.
- $n_a,\;n_b$ | **Los casos de cada grupo** que se va a unir. | $3$ y $1$
- $\bar x_a,\;\bar x_b$ | **Sus promedios.** | $2.33$ y $9$
- $d_{ab}$ | **La distancia entre los promedios.** | $6.67$
- $\Delta$ | **El costo de unirlos:** cuánto sube la variación dentro. | $33.3$

### Símbolos de fichas anteriores
- $W$ | **La variación dentro de los grupos:** distancias al propio promedio, al cuadrado. |
- $T$ | **La variación total,** con todos en un solo grupo. | $38$
- $\bar x$ | **El promedio de los casos ya unidos.** |
- $n$ | **Los casos en total.** | $4$

## Definición y supuestos
El método:
1. Cada caso empieza solo, y $W=0$.
1. Se une el par de grupos con menor costo.
1. Se repite hasta que quede uno.

**El costo depende del método.** El de Ward usa lo que sube $W$. Otros miran solo la distancia entre dos casos:

| Método | Distancia entre dos grupos | Grupos que forma |
|:--|:--|:--|
| Ward | cuánto sube la variación dentro | compactos y de tamaño parecido |
| Completo | la pareja más lejana | compactos |
| Promedio | el promedio de todas las parejas | intermedios |
| Simple | la pareja más cercana | cadenas largas |

Se supone que la distancia tiene sentido: variables en la misma escala y elegidas a propósito.

## Teorema
### a. El costo de Ward
:::anota
$$\Delta=\frac{\n{1}{n_an_b}}{n_a+n_b}\,\n{2}{d_{ab}^2}$$
1 arriba | más grande si los dos grupos son grandes
2 abajo | la distancia entre sus promedios
:::
### b. Los costos suman la variación total
La suma de los $n-1$ costos es $T$.

## Demostración
**El plan.** Al unir dos grupos, cada uno pasa a medirse contra un promedio nuevo. Lo que sube la variación es lo que se movieron los promedios.

### 1. Cuánto se mueve cada promedio
El promedio nuevo es $\bar x=(n_a\bar x_a+n_b\bar x_b)/(n_a+n_b)$. El grupo $a$ queda a distancia
$$|\bar x_a-\bar x|=\frac{n_b}{n_a+n_b}\,d_{ab}$$
y el $b$, a $\frac{n_a}{n_a+n_b}d_{ab}$. El más grande se mueve menos.
:::cuenta La última unión
El promedio de los cuatro es 4. El grupo de tres estaba en 2.33 y se mueve 1.67, que es la cuarta parte de 6.67. El otro se mueve 5.
:::
### 2. Lo que sube la variación
La suma de cuadrados de un grupo contra un punto cualquiera es la que tenía contra su promedio, más $n$ por la distancia al cuadrado. Entonces lo que se agrega es
$$n_a\frac{n_b^2d_{ab}^2}{(n_a+n_b)^2}+n_b\frac{n_a^2d_{ab}^2}{(n_a+n_b)^2}=\frac{n_an_b(n_b+n_a)}{(n_a+n_b)^2}d_{ab}^2$$
y se simplifica a (a). **Queda probado (a).**
:::usa entre-dentro
La variación contra otro punto es la de adentro más la distancia entre los dos puntos.
:::
:::cuenta La última unión
$3\cdot1.67^2+1\cdot5^2=8.33+25=33.33$. Con la fórmula, $\frac34\cdot44.44=33.33$.
:::
### 3. Sumar los costos
Al empezar $W=0$, porque cada caso está solo. Al terminar hay un solo grupo y $W=T$. Cada unión sube $W$ en su costo, así que la suma de todos es $T$. **Queda probado (b).**
:::cuenta Los cuatro distritos
$0.5+4.17+33.33=38$. Directo: $3^2+2^2+0^2+5^2=38$.
:::

## Un ejemplo resuelto
Las uniones, en orden:

| Paso | Se unen | Costo |
|--:|:--|--:|
| 1 | 1 con 2 | 0.5 |
| 2 | {1, 2} con 4 | 4.2 |
| 3 | {1, 2, 4} con 9 | 33.3 |

:::anota
$$\n{1}{0.5}\;\to\;\n{2}{4.2}\;\to\;\n{3}{33.3}$$
1 arriba | casi gratis
2 abajo | todavía barato
3 arriba | aquí conviene parar
:::

**Cómo se lee el árbol.** Cada unión se dibuja más alto si costó más. En R, la altura es la raíz del doble del costo. Se corta con una línea horizontal, y cada rama cortada es un grupo. El salto más grande está entre 4.2 y 33.3, así que se corta ahí: quedan dos grupos, los tres distritos con pocas obras y el de 9.

**Lo que no se lee.** El orden de izquierda a derecha no dice nada: las dos ramas de cualquier unión se pueden intercambiar. Dos casos vecinos en el dibujo pueden ser muy distintos. **Solo cuenta la altura a la que se juntan.**

## Problemas
### Costo de una unión
Un grupo de 6 casos tiene promedio 10. Otro de 3 tiene promedio 16. ¿Cuánto cuesta unirlos con el método de Ward?
:::respuesta 72 0.1
Correcto.
:::
:::si 36
Esa es la distancia al cuadrado. Falta el factor de los tamaños.
:::
:::si 12
Usaste la distancia sin elevar al cuadrado.
:::
:::pista
$\frac{6\cdot3}{9}\cdot6^2$.
:::
:::solución
$2\cdot36=72$.
:::
### Costo que falta
Con cinco casos, la variación total es 100. Las tres primeras uniones costaron 2, 5 y 13. ¿Cuánto cuesta la última?
:::respuesta 80 0.2
Correcto. Es un salto enorme: conviene dejar dos grupos.
:::
:::si 20
Esa es la suma de las tres primeras.
:::
:::si 100
Ese es el total de las cuatro uniones.
:::
:::pista
Los cuatro costos suman 100.
:::
:::solución
$100-2-5-13=80$.
:::
### Grupos en cadena
Un árbol con enlace simple une a casi todos los casos, uno por uno, en un solo grupo gigante. ¿Qué conviene?
:::opciones
- Probar con Ward o con el enlace completo :: Correcto. El enlace simple une por la pareja más cercana y arma cadenas.
- Concluir que no hay grupos :: Puede no haberlos, pero esta forma es típica del método.
- Cortar más abajo hasta que salgan varios :: Saldrían un grupo enorme y muchos casos sueltos.
:::
:::pista
¿Cuántas parejas mira el enlace simple para unir dos grupos?
:::
:::solución
El enlace simple sirve para formas alargadas de verdad, como un río en un mapa. En encuestas casi nunca es lo que se busca.
:::
### Dos casos sueltos
Demuestra que unir dos casos que estaban solos cuesta la mitad de su distancia al cuadrado.
:::pista
Pon $n_a=n_b=1$.
:::
:::solución
$\Delta=\frac{1\cdot1}{1+1}d^2=\frac{d^2}{2}$. Para 1 y 2 da 0.5. Dos grupos de 50 a la misma distancia costarían $25\,d^2$, cincuenta veces más: por eso Ward une primero lo chico.
:::

## Cuándo no vale
- **Con más de unos pocos miles de casos** el árbol es lento y no se puede leer. Se usa [[k-medias]], o un árbol sobre los centros de muchos grupos chicos.
- **Una unión mala al principio se arrastra** hasta el final. Conviene refinar el corte elegido con k medias.
- **Con variables en distinta escala** manda la de números más grandes. Se estandariza antes.
- **Siempre sale un árbol,** aunque no haya grupos: [[cuantos-grupos]].

## En R
```r
x <- c(1, 2, 4, 9)
arbol <- hclust(dist(x), method = "ward.D2")
arbol$height^2 / 2              # 0.5, 4.17 y 33.33
cutree(arbol, k = 2)            # 1 1 1 2
# plot(arbol); rect.hclust(arbol, k = 2)
```

## Para el informe
"Los distritos se agruparon con el método de Ward sobre las variables estandarizadas. Se eligieron cuatro grupos porque la unión siguiente triplicaba el costo."

## Dónde leerlo
<a href="https://master-statistics.com/machine-learning/hierarchical-clustering/" target="_blank" rel="noreferrer">Esta guía</a> compara los métodos de unión y muestra cómo cortar el árbol en R. En inglés.

## Explícalo sin mirar
1. Qué significa la altura de una unión.
1. Por qué Ward evita unir dos grupos grandes.
1. Qué parte del dibujo no dice nada.
:::modelo Qué parte del dibujo no dice nada.
El orden de los casos de izquierda a derecha. En cada unión, las dos ramas se pueden intercambiar sin cambiar el árbol, y otro programa puede dibujarlas al revés. Que dos casos queden uno al lado del otro no quiere decir que se parezcan. Lo que dice cuánto se parecen es la altura a la que sus ramas se juntan.
- Las ramas se pueden intercambiar.
- Vecinos en el dibujo no es parecidos.
- Cuenta la altura de la unión.
falta | Decir que los casos del centro son los más típicos.
:::
