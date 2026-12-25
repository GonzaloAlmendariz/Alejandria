---
en: primary key, unique identifier
simbolos: []
alias: [clave primaria, identificador único, llave de una base, código único, ID, primary key, clave compuesta, unidad de observación, clave de una tabla]
preguntas: ["¿Cómo sé que cada fila es una persona distinta?", "¿Qué columna identifica a cada caso?"]
respuesta: "Es la columna, o el grupo de columnas, que identifica cada fila. No se repite y nunca está vacía. Sin ella no se puede unir ni corregir una base."
formula: |
  $$\n{1}{\text{filas}}-\n{2}{\text{claves distintas}}=0$$
  1 abajo | todas las de la tabla
  2 arriba | cada código contado una vez
  lee | las filas menos las claves distintas tienen que dar cero.
confunde:
  - [marco, "El marco es la lista de donde sale la muestra. La clave es la columna que permite reconocer a cada uno, en esa lista o en cualquier otra tabla."]
---
## La idea
Lo primero que se le pregunta a una base es **qué es una fila**: ¿una persona, un hogar, una visita, un producto comprado? La clave es la respuesta escrita en columnas.

| Tabla | Una fila es | Clave |
|:--|:--|:--|
| Hogares | Un hogar | `hogar` |
| Personas | Una persona | `hogar` y `persona` |
| Panel | Una persona en una ronda | `hogar`, `persona` y `ronda` |

En la tabla de personas, `hogar` solo no alcanza: se repite por cada miembro. Las dos columnas juntas sí identifican. Eso es una **clave compuesta**.

**Una buena clave** cumple cuatro cosas:
- No se repite ni está vacía.
- **Es así por lo que significa,** y no porque en esta base resultó. El ingreso puede no repetirse en 50 hogares y no por eso identifica a nadie.
- No dice quién es. El DNI y el teléfono identifican de más: se cambian por un código propio y la equivalencia se guarda aparte.
- No cambia entre rondas ni entre archivos.

**El número que pone la plataforma** en cada envío no sirve como clave de personas. Si alguien contesta dos veces, tendrá dos números.

## Un ejemplo resuelto
Una base de personas tiene 2400 filas y 2380 códigos distintos.
:::anota
$$\n{1}{2400}-\n{2}{2380}=\n{3}{20}$$
1 abajo | filas
2 arriba | códigos distintos
3 abajo | filas de más
:::

Hay 20 filas que repiten un código. Se listan todas las que comparten código, no solo las segundas, y se miran juntas. Puede ser una persona cargada dos veces o dos personas con el mismo código: [[duplicados|casos duplicados]].

## Problemas
### Filas de más
Una base tiene 1500 filas y 1482 códigos distintos. ¿Cuántas filas sobran si cada fila debía ser una persona?
:::respuesta 18 0.1
Correcto.
:::
:::si 36
Contaste las dos filas de cada pareja. Una de las dos está bien.
:::
:::pista
¿Cuántas filas habría si ningún código se repitiera?
:::
:::solución
$1500-1482=18$.
:::
### Clave de un panel
Se entrevista a las mismas 600 personas en tres rondas y se juntan los archivos uno debajo de otro. ¿Cuál es la clave?
:::opciones
- El código de la persona y la ronda :: Correcto. Cada persona aparece tres veces, una por ronda.
- El código de la persona :: Se repite tres veces.
- El número de fila :: Identifica la fila, pero no dice nada: cambia si se ordena la base y no sirve para unirla con otra.
:::
:::pista
¿Qué es una fila en el archivo unido?
:::
:::solución
Una fila es una persona en una ronda. La clave nombra las dos cosas, y debe haber 1800 filas si nadie faltó.
:::
### Nombre como clave
Para no crear códigos, un equipo usa nombre y apellidos como clave de 5000 alumnos. ¿Qué va a pasar?
:::opciones
- Habrá alumnos con el mismo nombre, y el mismo alumno escrito de dos maneras :: Correcto. Falla por los dos lados: junta a personas distintas y separa a una misma.
- Nada, si los nombres están completos :: "José" y "Jose" son dos claves distintas para la computadora.
- Solo falla si hay más de 10 000 alumnos :: Con mucho menos ya hay nombres repetidos.
:::
:::pista
Piensa en una tilde, un segundo nombre y un apellido muy común.
:::
:::solución
Además, la base quedaría con los nombres a la vista. Un código corto sin significado resuelve las tres cosas.
:::

## Cuándo no vale
- **Una clave única no prueba que los casos sean distintos.** Una persona entrevistada dos veces con dos códigos pasa la revisión.
- **Si la base ya viene resumida,** por ejemplo un total por distrito, la clave es el distrito. Ya no se puede volver a las personas.
- **No renumeres al limpiar.** Si se borra un caso, su código no se le da a otro.

## En R
```r
d <- data.frame(hogar = c(1, 1, 2, 2, 2, 3), persona = c(1, 2, 1, 2, 2, 1))
sum(duplicated(d$hogar)); sum(duplicated(d))                             # 3 y 1
d[duplicated(d) | duplicated(d, fromLast = TRUE), ]                      # las dos filas iguales
stopifnot(!anyNA(d))
```
Con `dplyr`: `count(d, hogar, persona) |> filter(n > 1)`.

## Para el informe
"La base tiene una fila por persona, identificada por el código de hogar y el número de persona. No hay códigos repetidos ni vacíos."

## Dónde leerlo
<a href="https://worldbank.github.io/dime-data-handbook/processing.html" target="_blank" rel="noreferrer">Development Research in Practice, capítulo 5</a>, del Banco Mundial, en inglés: qué debe cumplir un código y por qué el de la plataforma no sirve. Sobre claves en varias tablas, <a href="https://web.stanford.edu/~gentzkow/research/CodeAndData.xhtml" target="_blank" rel="noreferrer">Code and Data for the Social Sciences</a>, de Gentzkow y Shapiro, capítulo 5.
