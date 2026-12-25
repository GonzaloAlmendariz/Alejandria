---
en: joins, merge, one-to-many, many-to-many
simbolos: ["a_k", "b_k"]
alias: [unir bases, cruce de bases, pegar dos tablas, join, left join, inner join, merge, unión de tablas, muchos a muchos, uno a muchos, cruzar bases, anti join, buscarv]
preguntas: ["¿Por qué tengo más filas después de unir dos bases?", "¿Cómo pego los datos del distrito a cada encuesta?"]
respuesta: "Se pega cada fila con las que tienen la misma clave en la otra tabla. Si ahí la clave se repite, las filas de la primera se multiplican."
formula: |
  $$\text{filas}=\sum_k\n{1}{a_k}\,\n{2}{\max(b_k,1)}$$
  1 arriba | veces que está la clave en la primera tabla
  2 abajo | veces que está en la segunda, mínimo una
  lee | las filas de la unión son la suma, clave por clave, de las veces que está en la primera por las veces que está en la segunda, contando una si no está.
figura: unir-bases
apuesta:
  p: "Una base tiene 1000 encuestas y le pegas una tabla con los datos de cada distrito. ¿Cuántas filas debería tener el resultado?"
  o: ["1000", "Más de 1000", "Tantas como distritos"]
  x: "Se agregan columnas, no personas. Si salen más filas, algún distrito está repetido en la segunda tabla."
confunde:
  - [juntar-rondas, "Ahí se ponen unas personas debajo de otras: crecen las filas. Aquí se agregan datos a las mismas personas: crecen las columnas."]
---
## Notación
La primera tabla tiene las cuatro casas. La segunda tiene a sus 16 personas. La clave es la casa.
- $k$ | **Una clave:** un valor que puede estar en una tabla, en las dos o repetido. | casa 1, 2, 3 y 4
- $a_k$ | **Cuántas filas de la primera** tabla tienen la clave $k$. | $1,1,1,1$
- $b_k$ | **Cuántas filas de la segunda** tienen la clave $k$. | $1,3,4,8$
- $N_a=\sum_k a_k$ | **Las filas de la primera** tabla. | $4$
- $\max(b_k,1)$ | **El mayor** entre $b_k$ y 1: vale 1 si la clave no está en la segunda. | $1,3,4,8$

## Definición y supuestos
Unir es poner lado a lado las filas que tienen la misma clave. Hay tres maneras que se usan todo el tiempo:

| Unión | Con qué se queda | Nombre en los programas |
|:--|:--|:--|
| Conservando la primera | Todas las filas de la primera. Lo que no se encontró queda vacío | `left_join` |
| Solo las que coinciden | Las claves que están en las dos | `inner_join` |
| Las que no coinciden | Filas de la primera sin pareja. No agrega columnas | `anti_join` |

Se supone que:
1. La clave significa lo mismo en las dos tablas y está escrita igual.
1. Ninguna clave está vacía. Dos vacíos no son la misma persona.
1. **Se sabe de antemano qué tabla debe tener la clave sin repetir.** Casi siempre es la segunda.

## Teorema
### a. Solo las que coinciden
:::anota
$$\text{filas}=\sum_k\n{1}{a_k\,b_k}$$
1 abajo | cada una de aquí con cada una de allá
:::
### b. Conservando la primera
:::anota
$$\text{filas}=\sum_k a_k\,\n{1}{\max(b_k,1)}$$
1 abajo | si no está, queda una fila con vacíos
:::
### c. Cuándo no se multiplica nada
La unión que conserva la primera tiene exactamente $N_a$ filas si, y solo si, ninguna clave de la primera se repite en la segunda. En ese caso, los totales y promedios de la primera tabla no cambian.

## Demostración
**El plan.** Se mira una sola clave y se cuentan las parejas. Para (b) se agregan las filas que se quedaron sin pareja. Para (c) se resta $N_a$ y se ve que la diferencia es una suma de números que nunca son negativos.

### 1. Una sola clave
Con la clave $k$ hay $a_k$ filas en la primera y $b_k$ en la segunda. Cada una de las $a_k$ se pega con cada una de las $b_k$. Son $a_kb_k$ filas:
:::anota
$$\underbrace{b_k+b_k+\dots+b_k}_{\n{1}{a_k\text{ veces}}}=a_kb_k$$
1 abajo | una vez por fila de la primera
:::

Dos filas con claves distintas nunca se pegan, así que las claves se suman. **Queda probado (a).**
:::usa sumatorias
Las filas del resultado se separan por clave, y se suman los grupos.
:::
:::casas
$1\cdot1+1\cdot3+1\cdot4+1\cdot8=16$ filas. Cada casa aparece una vez por persona.
:::
### 2. Las que no encuentran pareja
Si $b_k=0$, en (a) la clave aporta cero filas. Al conservar la primera, sus $a_k$ filas se quedan, con vacíos:
:::anota
$$a_k\cdot\max(b_k,1)=\begin{cases}\n{1}{a_k}&\text{si }b_k=0\\a_kb_k&\text{si }b_k\ge1\end{cases}$$
1 arriba | una fila por cada una, con vacíos
:::

**Queda probado (b).**
:::casas
Si nadie de la casa 1 estuviera en la segunda tabla, habría $1+3+4+8=16$ filas, y la de la casa 1 tendría vacía la edad.
:::
### 3. Lo que sobra
A las filas de (b) se les restan las $N_a=\sum_ka_k$ que había:
:::anota
$$\text{filas}-N_a=\sum_k a_k\,\n{1}{\big(\max(b_k,1)-1\big)}$$
1 abajo | cero si $b_k$ es 0 o 1, y positivo si es más
:::

Ningún sumando es negativo. La suma es cero solo si todos lo son, y eso ocurre cuando toda clave de la primera tiene $b_k\le1$. Entonces cada fila aparece una vez, igual que antes, y cualquier suma sobre ellas da lo mismo. **Queda probado (c).**
:::casas
$0+2+3+7=12$ filas de más: de 4 pasan a 16.
:::

## Un ejemplo resuelto
Las cuatro casas ganan 900, 2100, 1600 y 4000 soles al mes: 8600 en total. Se unen con sus 16 personas y se vuelve a sumar el ingreso.
:::anota
$$900\cdot1+2100\cdot3+1600\cdot4+\n{1}{4000\cdot8}=\n{2}{45\,600}$$
1 abajo | la casa de ocho suma ocho veces
2 arriba | más de cinco veces el total real
:::

Nada dio error. El remedio depende de lo que se busca:
- **Si una fila es una casa,** primero se resume a las personas por casa y después se une. La clave ya no se repite.
- **Si una fila es una persona,** la unión está bien, y el ingreso de la casa no se suma en esa tabla.

**La revisión de cada unión** son tres números: filas antes, filas después y claves sin pareja. Se escribe en el código cuántas se esperan, para que se detenga si no se cumple.

## Problemas
### Distrito repetido
Tienes 200 encuestas y una tabla de 10 distritos en la que uno está dos veces. En ese distrito hay 30 encuestas. Se une conservando las encuestas. ¿Cuántas filas salen?
:::respuesta 230 0.1
Correcto.
:::
:::si 200
Eso pasa si ningún distrito se repite. Las 30 de ese distrito salen dos veces.
:::
:::si 2000
Multiplicaste todo por todo. Solo se pegan las que tienen el mismo distrito.
:::
:::pista
$b_k$ vale 2 en un distrito y 1 en los demás.
:::
:::solución
$170\cdot1+30\cdot2=230$.
:::
### Clave repetida en las dos
La clave "Lima" está 3 veces en la primera tabla y 4 en la segunda. "Ica", 2 y 1. Se unen solo las que coinciden. ¿Cuántas filas salen?
:::respuesta 14 0.1
Correcto.
:::
:::si 10
Las sumaste. Cada fila de una se pega con cada fila de la otra.
:::
:::si 25
Multiplicaste los totales, 5 por 5. Lima no se pega con Ica.
:::
:::pista
$a_kb_k$ para cada clave, y después la suma.
:::
:::solución
$3\cdot4+2\cdot1=14$. Los programas suelen avisar de una unión de muchos a muchos. Casi siempre es un error de la clave.
:::
### Encuestas sin distrito
Al unir 1200 encuestas con la tabla de distritos, 40 quedan con los datos del distrito vacíos. ¿Qué se hace?
:::opciones
- Listar esas 40 y mirar cómo está escrita la clave :: Correcto. Suelen ser todas del mismo tipo: un cero perdido, una tilde, un distrito nuevo.
- Quitarlas uniendo solo las que coinciden :: Se pierden 40 personas, quizá todas de la misma zona, sin saber por qué.
- Dejarlas vacías: son pocas :: Puede ser, después de mirar cuáles son.
:::
:::pista
¿Qué tienen en común las que no encontraron pareja?
:::
:::solución
`anti_join` da esa lista. Si son nueve departamentos completos, ya sabes qué fue: [[fechas-textos|un cero a la izquierda]].
:::
### Igual número de filas
Se unen solo las que coinciden. Antes había 500 filas y después también hay 500. ¿Está bien la unión?
:::opciones
- No se sabe: pudieron perderse unas y repetirse otras :: Correcto. Si 20 no tienen pareja y otras 20 se duplican, el total es el mismo.
- Sí, porque no cambió el número :: El número puede ser igual y las personas, distintas.
- No, siempre cambia :: Si cada clave está una vez en la segunda, queda igual y está bien.
:::
:::pista
¿Puede compensarse una pérdida con una repetición?
:::
:::solución
Por eso se revisan dos cosas por separado: que la clave no se repita en la segunda tabla y que ninguna quede sin pareja.
:::
### Promedio que no cambia
Una unión conserva la primera tabla y multiplica por 2 todas sus filas, porque cada clave está dos veces en la segunda. Demuestra que el promedio de una variable de la primera no cambia y su error estándar, calculado como si fueran personas distintas, sí.
:::pista
Escribe el promedio con cada valor dos veces. Después piensa qué pasa con $n$.
:::
:::solución
El promedio es $2\sum y_i/(2n)=\bar y$. La varianza queda casi igual, pero se divide entre $2n$ y no entre $n$: el error estándar sale $\sqrt2$ veces más chico. Por eso este daño no se nota en los porcentajes y sí hace parecer significativo lo que no lo es.
:::

## Cuándo no vale
- **Si la clave no coincide exactamente,** como nombres escritos de varias formas, se necesita [[enlazar-registros|enlace de registros sin clave]].
- **Si se une por fecha cercana,** por ejemplo cada entrevista con el precio vigente ese día, se usa una unión por intervalo. La fórmula de filas ya no es esta.
- **Unir por nombre y no por código** entre fuentes oficiales falla con los distritos que se llaman igual en dos provincias.
- **En una hoja de cálculo,** la función de búsqueda toma la primera coincidencia y calla las demás. No agrega filas, y tampoco avisa que había dos.

## En R
```r
casas <- data.frame(casa = 1:4, ingreso = c(900, 2100, 1600, 4000)); personas <- data.frame(casa = rep(1:4, c(1, 3, 4, 8)))
u <- merge(casas, personas, all.x = TRUE); c(nrow(u), sum(casas$ingreso), sum(u$ingreso))    # 16, 8600 y 45600
a <- c(3, 2); b <- c(4, 1); sum(a * b)                                   # 14
nrow(merge(data.frame(k = rep(c("Lima", "Ica"), a)), data.frame(k = rep(c("Lima", "Ica"), b))))    # 14
```
Con `dplyr`: `left_join(encuestas, distritos, by = "ubigeo", relationship = "many-to-one")` se detiene si un distrito está repetido.

## Para el informe
"Los datos del distrito se unieron por ubigeo. Las 1200 encuestas encontraron el suyo y ninguna se repitió."

## Dónde leerlo
<a href="https://www.stephaniehicks.com/jhustatcomputing2022/posts/2022-09-08-joining-data-in-r/" target="_blank" rel="noreferrer">Joining data in R</a>, de Stephanie Hicks, en inglés: cada clase de unión con un ejemplo corto. Sobre guardar las tablas separadas hasta el final, el capítulo 5 de <a href="https://web.stanford.edu/~gentzkow/research/CodeAndData.xhtml" target="_blank" rel="noreferrer">Code and Data for the Social Sciences</a>.

## Explícalo sin mirar
1. Cuántas filas salen de una unión y de qué depende.
1. Qué hacen las filas que no encuentran pareja en cada clase de unión.
1. Por qué contar filas antes y después no basta.
1. Qué pasa con un total si la clave se repite.
:::modelo Por qué contar filas antes y después no basta.
Porque dos errores pueden compensarse. Si veinte personas no encuentran pareja y se pierden, y otras veinte aparecen dos veces, el total queda igual. La base tiene el mismo número de filas y no son las mismas personas. Por eso reviso aparte que la clave no se repita en la segunda tabla y que nadie se quede sin pareja.
- Unas filas pueden perderse y otras repetirse.
- El total queda igual y las personas no.
- Se revisa por separado la repetición y la falta de pareja.
falta | Decir que un número igual de filas prueba que la unión está bien.
:::
