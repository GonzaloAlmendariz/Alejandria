---
en: inclusion indicator
simbolos: ["Zᵢ", "π"]
alias: [variable indicadora, indicadora de inclusión, muestra aleatoria simple, MAS, simple random sample, azar del diseño]
preguntas: ["¿Qué es aleatorio en una encuesta?", "¿Qué es una muestra aleatoria simple?"]
respuesta: "En una encuesta, el dato de cada persona es fijo. Lo único que decide el azar es si salió sorteada (1) o no (0)."
formula: |
  $$\n{1}{Z_i}=\n{2}{\begin{cases}1&\text{si } i\in\mathcal S\\0&\text{si no}\end{cases}}$$
  1 arriba | una etiqueta para la casa número $i$
  2 abajo | 1 si salió sorteada, 0 si no
  lee | la etiqueta de una casa vale 1 si salió en la muestra y 0 si no salió.
figura: indicadoras
confunde:
  - [peso-idea, "**\"Si todos tienen la misma probabilidad de salir, es una muestra aleatoria simple.\"** Es falso. También cada conjunto de n personas debe tener la misma. En la otra ficha, esa probabilidad se usa para calcular el peso."]
---
## La idea
Una casa gasta 8 soles al día, la sorteen o no. Ese 8 no tiene nada de aleatorio. Lo que nadie sabe antes del sorteo es si esa casa va a estar en la muestra.

Para escribirlo, cada unidad lleva una etiqueta $Z_i$ que vale 1 si salió y 0 si no. Con ella, el promedio de la muestra se puede escribir recorriendo a toda la población:
:::anota
$$\bar y=\n{1}{\frac1n}{\n{2}{\sum_{i=1}^{N}}}{\n{3}{Z_i\,}}{\n{4}{y_i}}$$
1 abajo | repartes entre las que visitaste
2 arriba | recorres todas las casas, salgan o no
3 abajo | 0 o 1: lo decide el sorteo
4 arriba | lo que gasta: no depende del sorteo
lee | suma el gasto de cada casa por su etiqueta y divide entre las que visitaste.
:::
Los ceros borran a quienes no salieron. Así todo el azar queda en $Z_i$, y casi toda la teoría del muestreo se apoya en esa idea.

En una **muestra aleatoria simple** cada conjunto de $n$ unidades tiene la misma probabilidad de salir. Entonces cada unidad sale con la misma probabilidad:
:::anota
$$P(\n{1}{Z_i=1})=\frac{\n{2}{n}}{\n{3}{N}}$$
1 arriba | la casa $i$ salió
2 arriba | los lugares que hay en la muestra
3 abajo | las casas que compiten por ellos
:::

## Problemas
### Media con las casas B y C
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
:::anota
$$\frac{\n{1}{0\cdot2}+\n{2}{1\cdot4}+1\cdot6+0\cdot8}{\n{3}{2}}=5$$
1 arriba | A no salió: su gasto se borra
2 arriba | B sí: entra completo
3 abajo | visitaste dos casas
:::
:::
### Dos filas de un aula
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
### Dos casas a la vez
De un pueblo con cuatro casas se sortean dos, sin repetir. ¿Cuál es la probabilidad de que salgan las casas A y B?
:::respuesta 0.1667 0.002
Correcto. Hay seis muestras posibles y solo una tiene a las dos.
:::
:::si 0.25
Se multiplicó $1/2$ por $1/2$. Los sorteos no son independientes: si sale A, queda un solo lugar para tres casas.
:::
:::si 0.5
Esa es la probabilidad de que salga una de ellas.
:::
:::pista
Haz la lista de las muestras de dos casas.
:::
:::solución
$\tfrac24\cdot\tfrac13=\tfrac16=0.167$.
:::

## Cuándo no vale
- Si alguien elige a quién entrevistar, no hay $Z_i$ con probabilidad conocida y la teoría de esta app no se aplica directamente. Ve [[mal-elegidos|muestras grandes sin sorteo]].
- Si la persona sorteada no contesta, su $Z_i$ vale 1 pero su dato falta. Ese es otro azar, que no controlas: [[no-responde|sesgo por falta de respuesta]].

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
