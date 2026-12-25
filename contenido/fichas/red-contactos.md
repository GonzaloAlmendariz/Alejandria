---
en: network scale-up method
simbolos: ["N_H", "δ", "τ"]
alias: [tamaño de un grupo por sus conocidos, network scale-up, NSUM, método de ampliación de redes, a cuántos conoce, grupo escondido, cuántas personas hay en un grupo]
preguntas: ["¿Cómo cuento a un grupo que no quiere ser contado?", "¿Sirve preguntar a cuántos conoces?"]
respuesta: "Se pregunta a gente cualquiera a cuántas personas del grupo conoce. La parte que ocupan entre todos sus conocidos se parece a la parte que ocupan en la población."
formula: |
  $$\hat N_H=\n{1}{N}\cdot\frac{\n{2}{\sum y_i}}{\n{3}{\sum d_i}}$$
  1 abajo | toda la población
  2 arriba | conocidos que son del grupo
  3 abajo | todos los conocidos
  lee | la población, por los conocidos que son del grupo, dividido entre todos los conocidos.
figura: red-contactos
apuesta:
  p: "Los de un grupo viven aislados y conocen a la mitad de gente que los demás. ¿Qué pasa con la estimación?"
  o: ["Sale la mitad del total real", "Sale el doble", "No cambia"]
  x: "Si conocen a poca gente, poca gente los conoce a ellos, y se los menciona menos."
confunde:
  - [referidos, "**\"Hay que encontrar a alguien del grupo para saber cuántos son.\"** Es falso. Aquí se pregunta a gente cualquiera, y nadie tiene que decir que es del grupo. En la otra ficha se entra al grupo de contacto en contacto, para saber cómo son."]
---
## Notación
Un pueblo tiene 8 personas, de la A a la H. Dos son del grupo: G y H. "Conocerse" es mutuo. Las amistades son: A con B, E y G. B con A, C y F. C con B, D y H. D con C, E y G. E con A, D y H. F con B, G y H.

- $d_i$ | **A cuánta gente conoce la persona $i$.** | $3$ cada una
- $y_i$ | **A cuántos del grupo conoce.** | $1,\;0,\;1,\;1,\;1,\;2,\;0,\;0$
- $N_H$ | **Tamaño del grupo.** | $2$
- $\delta$ | **Conocidos de alguien del grupo, comparados con los de cualquiera.** | $3/3=1$
- $\tau$ | **Parte de los conocidos que sabe que la persona es del grupo.** | $1$, si todos saben

### Símbolos de fichas anteriores
- $N$ | **Tamaño de la población.** | $8$
- $\sum$ | **Suma** sobre las personas. |
- $\hat{}$ | **Estimado** con una muestra. |

## Definición y supuestos
1. Conocerse es mutuo: si A conoce a G, G conoce a A.
1. La muestra es al azar entre toda la población.
1. Cada persona sabe a cuánta gente conoce. En la práctica se estima: ve [[conocidos-nombres|cuántas personas conoce alguien]].
1. Para usar la fórmula simple, $\delta=1$ y $\tau=1$.

## Teorema
### a. Se cuenta lo mismo desde los dos lados
:::anota
$$\n{1}{\sum_{\text{todos}}y_i}=\n{2}{\sum_{\text{grupo}}d_h}$$
1 arriba | menciones del grupo
2 abajo | conocidos de los del grupo
:::
### b. La parte de los conocidos
$$\frac{\sum y_i}{\sum d_i}=\delta\,\frac{N_H}N$$
Si $\delta=1$, la parte de los conocidos es la parte de la población.
### c. La corrección
:::anota
$$N_H=N\cdot\frac{\sum y_i}{\sum d_i}\cdot\frac1{\n{1}{\tau}\,\n{2}{\delta}}$$
1 abajo | no todos saben
2 arriba | conocen a más o a menos gente
:::

## Demostración
**El plan.** Cada amistad entre alguien y un miembro del grupo se puede contar desde cualquiera de los dos lados. Se cuenta desde el lado del grupo, y ahí aparece su tamaño.

### 1. Una amistad, dos maneras de contarla
Se toma una pareja formada por cualquier persona $i$ y una del grupo $h$ que se conocen. Al sumar $y_i$ sobre todos se cuentan esas parejas. Al sumar $d_h$ sobre los del grupo se cuentan las mismas. **Queda probado (a).**
:::usa sumatorias ficha
Una tabla suma lo mismo por filas que por columnas.
:::
:::cuenta En el pueblo
Menciones: $1+0+1+1+1+2+0+0=6$. Conocidos de G y H: $3+3=6$.
:::
### 2. De la suma al tamaño
Los $N_H$ del grupo conocen en promedio a $\bar d_H$ personas, y todos juntos, a $\bar d$. Entonces
:::anota
$$\frac{\sum y_i}{\sum d_i}=\frac{N_H\,\bar d_H}{N\,\bar d}=\n{1}{\delta}\,\frac{N_H}N$$
1 abajo | es $\bar d_H/\bar d$
:::
**Queda probado (b).**
:::usa centro ficha
Una suma es el promedio por el número de personas.
:::
:::cuenta En el pueblo
$\frac{6}{24}=0.25$, y $\frac28=0.25$.
:::
### 3. Lo que no se sabe
Si solo una parte $\tau$ de las amistades sabe que la persona es del grupo, se menciona esa parte. La suma de $y_i$ se multiplica por $\tau$. Al despejar $N_H$ sale (c). **Queda probado (c).**
:::usa condicional ficha
De todas las parejas, se ve la parte en la que se sabe.
:::
:::cuenta Si solo se entera la mitad
Habría 3 menciones. $8\cdot\frac3{24}\cdot\frac1{0.5}=2$.
:::
### 4. Con una muestra
En una muestra al azar, $\sum y_i/\sum d_i$ es un cociente de dos sumas. Se acerca al de toda la población a medida que la muestra crece.
:::usa razon ficha
Un cociente de dos totales de la muestra estima el cociente de la población.
:::
:::cuenta Con A, C, F y H
Conocen a 12 y mencionan a $1+1+2+0=4$. Sale $8\cdot\frac4{12}=2.7$. Con otras cuatro saldría distinto.
:::

## Un ejemplo resuelto
Son datos inventados. Una región tiene 500 000 habitantes. Se entrevista a 1000, que conocen a 300 personas cada uno en promedio. Entre todos mencionan a 600 recicladores:
:::anota
$$\hat N_H=500\,000\cdot\frac{\n{1}{600}}{\n{2}{300\,000}}=1000$$
1 arriba | menciones
2 abajo | $1000\cdot300$ conocidos
:::
**La corrección.** Otro estudio encontró que el 80 % de los conocidos sabe a qué se dedican ($\tau=0.8$), y que un reciclador conoce a dos tercios de la gente que conoce otra persona ($\delta=0.67$):
$$\frac{1000}{0.8\cdot0.667}=1875$$
**Casi el doble.** La cifra simple es un mínimo. En un estudio citado por especialistas, las personas con VIH y las que estaban en diálisis conocían a cerca de dos tercios de lo usual.

## Problemas
### Tamaño por menciones
Una ciudad tiene 200 000 habitantes. Se entrevista a 500, que conocen a 250 personas en promedio. Entre todos mencionan a 250 del grupo. ¿Cuántos son?
:::respuesta 400
Correcto.
:::
:::si 100000
Dividiste entre las 500 entrevistas. Va entre todos los conocidos que suman.
:::
:::si 250
Esas son las menciones en la muestra. Falta llevarlas a la ciudad.
:::
:::pista
Los 500 suman $500\cdot250=125\,000$ conocidos.
:::
:::solución
$$200\,000\cdot\frac{250}{125\,000}=400$$
:::
### Corrección de la cifra
La fórmula simple da 900. Se sabe que $\tau=0.75$ y $\delta=0.80$. ¿Cuál es la cifra corregida?
:::respuesta 1500
Correcto.
:::
:::si 540
Multiplicaste. Si faltan menciones, la cifra corregida tiene que ser mayor.
:::
:::si 1200
Corregiste solo por los que no saben. Falta que el grupo conoce a menos gente.
:::
:::pista
$0.75\cdot0.80=0.60$.
:::
:::solución
$$\frac{900}{0.60}=1500$$
:::
### Entrevistas en una sola provincia
El grupo vive casi todo en la costa. La muestra se tomó en la sierra y la cifra se quiere para el país. ¿Qué pasa?
:::opciones
- Sale por debajo, porque en la sierra casi nadie los conoce :: Correcto. La gente conoce sobre todo a quienes viven cerca. La muestra tiene que cubrir los dos lugares.
- Sale bien, porque cualquiera conoce a gente de todas partes :: Conoce a alguna, pero mucho menos que a la de su zona.
- Sale por encima :: Pasaría si la muestra fuera solo de la costa.
:::
:::pista
¿Quiénes tienen más oportunidad de conocer a alguien del grupo?
:::
:::solución
La primera.
:::
### Un oficio que se esconde
Para medir $\tau$, se pregunta a miembros del grupo cuántos de sus conocidos saben a qué se dedican. Contestan que uno de cada cinco. ¿Cómo se usa?
:::opciones
- Se divide la cifra simple entre 0.2 :: Correcto. Cuatro de cada cinco menciones faltan. Una corrección tan grande también agranda el error, y se informa.
- Se multiplica por 0.2 :: Eso achica una cifra que ya era baja.
- No se usa, porque es la opinión del grupo :: Es la única fuente que puede decirlo. Lo que hace falta es saber cuántos contestaron.
:::
:::pista
¿La cifra simple está por encima o por debajo?
:::
:::solución
La primera. Si $\tau$ fuera 0.15 en vez de 0.2, el total subiría un tercio.
:::

## Cuándo no vale
- **No todos saben.** Es lo más común con grupos que sufren rechazo. Sin $\tau$, la cifra es un mínimo.
- **La gente recuerda mal.** De los grupos chicos se mencionan de más, y de los grandes, de menos.
- **No se definió "conocer".** Se usa una regla: se conocen de cara y nombre, y hablaron en los últimos dos años.
- **Pocas menciones.** Si mil personas mencionan a 12, el resultado depende de unas cuantas.
- **Una zona junta a casi todos.** Las menciones se amontonan, y el error real es mucho mayor que el de una muestra simple.

## En R
```r
d <- rep(3, 8); y <- c(1, 0, 1, 1, 1, 2, 0, 0)
8 * sum(y) / sum(d)                                        # 2
nsum <- function(N, y, d, tau = 1, delta = 1) N * y / d / (tau * delta)
c(nsum(5e5, 600, 3e5), nsum(5e5, 600, 3e5, .8, 2/3))       # 1000 1875
c(nsum(2e5, 250, 125000), 900 / (.75 * .8))                # 400 1500
```

## Para el informe
:::anota
"A partir de {1:las personas que cada entrevistado conoce}, se estiman 1000 recicladores. Al corregir {2:porque no todos saben su oficio y conocen a menos gente}, la cifra es {3:cercana a 1900}."
1 arriba | nadie tuvo que identificarse
2 abajo | las dos correcciones
3 abajo | redondeada, porque los factores son inciertos
:::

## Dónde leerlo
- @lohr(14.1), sobre poblaciones raras y difíciles de encontrar.
- <a href="https://arxiv.org/pdf/2011.12516v2" target="_blank" rel="noreferrer">Una revisión de los métodos de red</a>, abierta y en inglés. Las fórmulas y los errores.
- <a href="https://arxiv.org/pdf/2305.04381" target="_blank" rel="noreferrer">Un trabajo sobre grupos que conocen a menos gente</a>, abierto y en inglés. Cómo corregirlo con la misma encuesta.

## Explícalo sin mirar
1. Por qué se puede contar un grupo sin entrevistar a nadie del grupo.
1. Por qué las dos sumas dan lo mismo.
1. Qué pasa si el grupo vive aislado.
1. Qué pasa si se esconde.
:::modelo Por qué se puede contar un grupo sin entrevistar a nadie del grupo.
Cada persona del grupo está en la lista de conocidos de otra gente. Si el grupo es el 1 % de la población, será cerca del 1 % de los conocidos.
- Se suma a cuántos conocen y cuántos son del grupo.
- La parte que sale se lleva a la población.
- Vale si los del grupo conocen a tanta gente como los demás y se sabe que son del grupo.
falta | Decir que se pregunta a gente que los conoce bien. La muestra es de toda la población, y la mayoría no conoce a ninguno.
:::
