---
en: inclusion indicator
simbolos: ["Zᵢ", "π"]
alias: [variable indicadora, indicadora de inclusión, muestra aleatoria simple, MAS, simple random sample, azar del diseño]
preguntas: ["¿Qué es aleatorio en una encuesta?", "¿Qué es una muestra aleatoria simple?"]
respuesta: "En una encuesta, el dato de cada persona es fijo. Lo único que decide el azar es si salió sorteada (1) o no (0)."
formula: 'Z_i=\begin{cases}1&\text{si } i\in\mathcal S\\0&\text{si no}\end{cases}'
figura: indicadoras
confunde:
  - [peso-idea, "Que todos tengan la misma probabilidad de salir no basta para una muestra aleatoria simple. También cada conjunto de n personas debe tener la misma."]
---
## La idea
Una casa gasta 8 soles al día, la sorteen o no. Ese 8 no tiene nada de aleatorio. Lo que nadie sabe antes del sorteo es si esa casa va a estar en la muestra.

Para escribirlo, cada unidad lleva una etiqueta $Z_i$ que vale 1 si salió y 0 si no. Con ella, el promedio de la muestra se puede escribir recorriendo a toda la población:
$$\bar y=\frac1n\sum_{i=1}^{N}Z_i\,y_i$$
Los ceros borran a quienes no salieron. Parece un rodeo, pero separa lo fijo, $y_i$, de lo aleatorio, $Z_i$. Casi toda la teoría del muestreo se apoya en este truco.

En una **muestra aleatoria simple** cada conjunto de $n$ unidades tiene la misma probabilidad de salir. Entonces cada unidad sale con probabilidad $n/N$, y como $Z_i$ solo vale 0 o 1, su promedio sobre todas las muestras es esa misma probabilidad.

## Problemas
### Con otra pareja
En el pueblo de las cuatro casas salieron B y C. ¿Cuánto vale $\frac12\sum Z_iy_i$? Los gastos son 2, 4, 6 y 8.
:::respuesta 5
Correcto: (4 + 6)/2 = 5.
:::
:::si 10
Esa es la suma. Falta dividir entre n = 2.
:::
:::si 2.5
Dividiste entre 4. Se divide entre las casas de la muestra, que son 2.
:::
:::pista
Escribe los cuatro ceros y unos antes de sumar.
:::
:::solución
$\tfrac12(0\cdot2+1\cdot4+1\cdot6+0\cdot8)=5$.
:::
### Igual probabilidad no alcanza
Un aula tiene 20 filas de 5 alumnos. Sorteas dos filas y entrevistas a los 10. ¿Es una muestra aleatoria simple de 10 alumnos?
:::opciones
- No, porque la mayoría de los grupos de 10 no puede salir :: Correcto. Solo pueden salir grupos formados por dos filas completas.
- Sí, porque todos tienen la misma probabilidad :: Todos salen con probabilidad 1/10, pero eso no basta. Dos amigos de filas distintas y otros ocho sueltos no pueden salir nunca.
- No, porque 10 son pocos :: El tamaño no tiene que ver con la definición.
:::
:::pista
¿Puede salir una muestra con un alumno de cada una de 10 filas?
:::
:::solución
No. Hay solo $\binom{20}{2}=190$ muestras posibles, frente a los millones de millones de grupos de 10 que se pueden formar con 100 alumnos. Es una muestra por conglomerados.
:::

## Cuándo no vale
- Si alguien elige a quién entrevistar, no hay $Z_i$ con probabilidad conocida y la teoría de esta app no se aplica tal cual. Ve [[mal-elegidos|muchos datos mal elegidos]].
- Si la persona sorteada no contesta, su $Z_i$ vale 1 pero su dato falta. Ese es otro azar, que no controlas: [[no-responde|cuándo sesga no contestar]].

## En R
```r
set.seed(1)
y <- c(A = 2, B = 4, C = 6, D = 8)
salen <- sample(names(y), 2)
Z <- as.numeric(names(y) %in% salen)
sum(Z * y) / 2 == mean(y[salen])   # TRUE
```

## Dónde leerlo
@lohr(2.3) define la muestra aleatoria simple y @lohr(2.9) usa las indicadoras para demostrar sus propiedades.
