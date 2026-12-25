---
en: reading habits survey, mean per person and per reader
simbolos: []
alias: [hábitos de lectura, libros leídos al año, encuesta de lectura, cuánto lee la gente, promedio por lector, reading habits]
preguntas: ["¿Cuántos libros lee la gente al año?", "¿Por qué una cifra dice 1.9 libros y otra 4?"]
respuesta: "Es cuántas personas leen y cuánto. El promedio de libros por persona es la parte que lee por el promedio de los que leen, y siempre se dice cuál es."
formula: |
  $$M=\n{1}{p}\cdot\n{2}{q}$$
  1 arriba | parte que leyó al menos un libro
  2 abajo | libros por lector
  lee | los libros por persona son la parte que lee por los libros de cada lector.
figura: habito-lectura
confunde:
  - [promedio-persona, "**\"Los peruanos leen cuatro libros al año.\"** Es falso: es el promedio de los que leyeron alguno. En la otra ficha el promedio cambia según se pregunte a grupos o a personas. Aquí, según se cuente o no a los ceros."]
---
## La idea
El promedio de libros leídos es una cifra que da vergüenza o da orgullo según cómo se calcule. Hay dos:

- **Por persona:** entran todos, también los que leyeron cero.
- **Por lector:** entran solo los que leyeron al menos uno.

**Están unidos por la parte que lee.** En la Encuesta Nacional de Lectura de 2022, el 47.3 % de las personas alfabetas de 18 a 64 años leyó al menos un libro en doce meses. Los lectores leyeron 4.0 en promedio. Por persona, 1.9.

**La misma cuenta sirve para mucho:** cigarrillos por persona y por fumador, visitas al médico, compras de un producto. Un programa puede subir el promedio de dos maneras: que más gente empiece, o que los que ya leen lean más. **Son políticas distintas.**

**La pregunta también mueve la cifra:**
- ¿Cuentan los libros de texto? ¿Y la Biblia, los recetarios o los libros a medio leer?
- ¿Impresos y digitales?
- ¿Doce meses? La gente recuerda mal y redondea a 5 o a 10.
- "¿Cuántos libros leyó?" suena a examen. Ayuda empezar por "¿tuvo tiempo de leer algún libro?".

## Un ejemplo resuelto
Con las cifras de 2022:
:::anota
$$\n{1}{0.473}\cdot\n{2}{4.0}=1.9$$
1 arriba | leyó al menos un libro
2 abajo | promedio de esos lectores
:::
**Dos programas, con datos inventados.** Uno lleva libros a quienes no leen: la parte que lee sube a 60 %, y los nuevos leen poco, así que el promedio por lector baja a 3.4. Por persona queda $0.60\cdot3.4=2.04$. Otro da libros a los clubes de lectura: los lectores pasan a 4.3 y la parte no cambia. Por persona, $0.473\cdot4.3=2.03$.

**El promedio por persona es casi igual, y son dos mundos.** En el primero hay más lectores, aunque "los lectores leen menos". Se dan siempre los dos números.

## Problemas
### Libros por persona
En una región, el 30 % leyó al menos un libro, y esos lectores leyeron 5 en promedio. ¿Cuántos libros por persona son?
:::respuesta 1.5
Correcto.
:::
:::si 5
Ese es por lector.
:::
:::si 16.7
Dividiste. El promedio por persona nunca pasa del promedio por lector.
:::
:::pista
$0.30\cdot5$.
:::
:::solución
$$0.30\cdot5=1.5$$
:::
### Libros por lector
En una encuesta, el promedio por persona es 1.2 y el 40 % leyó algún libro. ¿Cuántos libros leyó cada lector, en promedio?
:::respuesta 3
Correcto.
:::
:::si 0.48
Multiplicaste. Los libros los leyó solo el 40 %.
:::
:::si 2
Dividiste entre los que no leyeron, 60 %.
:::
:::pista
$1.2/0.40$.
:::
:::solución
$$\frac{1.2}{0.40}=3$$
:::
### Baja del promedio por lector
Tras una campaña, los libros por lector bajaron de 5 a 4 y la parte que lee subió de 30 a 45 %. ¿Fracasó?
:::opciones
- No: por persona pasó de 1.5 a 1.8, y hay más lectores :: Correcto. Los nuevos empiezan leyendo poco, y bajan el promedio de su grupo.
- Sí, la gente lee menos :: Los que ya leían pudieron no cambiar nada.
- No se puede saber :: Con los dos números, sí.
:::
:::pista
Calcula libros por persona antes y después.
:::
:::solución
La primera. Pasa con cualquier promedio calculado solo entre los que participan.
:::

## Cuándo no vale
- **Comparar países.** Cambian las edades, qué cuenta como libro y si se incluye a quien no sabe leer.
- **Medir comprensión.** Leer cuatro libros no dice qué se entendió.
- **Promedios sin mediana.** Si más de la mitad leyó cero, la mediana es 0. Eso también se dice.

## En R
```r
round(c(ENL = 0.473 * 4.0, nuevos = 0.60 * 3.4, clubes = 0.473 * 4.3), 2)     # 1.89 2.04 2.03
x <- c(0, 0, 0, 0, 0, 0, 1, 3, 4, 7)
c(mean(x), mean(x > 0), mean(x[x > 0]), median(x))                            # 1.50 0.40 3.75 0.00
```

## Para el informe
:::anota
"{1:El 47 % leyó al menos un libro en los últimos doce meses}. {2:Quienes leyeron, leyeron cuatro en promedio}. {3:Se refiere a personas de 18 a 64 años que saben leer, e incluye libros digitales}."
1 arriba | primero, cuántos leen
2 abajo | después, cuánto
3 abajo | de quiénes se habla
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1897/libro.pdf" target="_blank" rel="noreferrer">INEI, Encuesta Nacional de Lectura 2022</a>, abierto. Los resultados y el cuestionario. Se leyó solo una parte: es un informe largo.
