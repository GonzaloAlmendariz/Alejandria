---
en: duplicate records, deduplication
simbolos: ["D"]
alias: [casos duplicados, registros duplicados, filas repetidas, deduplicar, depurar duplicados, encuestado dos veces, coincidencia de fecha de nacimiento, paradoja del cumpleaños]
preguntas: ["¿Qué hago con dos filas iguales?", "¿Dos personas con la misma fecha de nacimiento son la misma?"]
respuesta: "Son filas que repiten a una persona o un código. Antes de borrar se averigua cuál de las dos cosas es, porque el arreglo es distinto."
formula: |
  $$\n{1}{\frac{n(n-1)}{2}}\cdot\n{2}{\frac1D}$$
  1 arriba | todas las parejas de la base
  2 abajo | probabilidad de coincidir por azar
  lee | las coincidencias esperadas por azar son el número de parejas dividido entre las combinaciones posibles.
figura: duplicados
calculadora: duplicados
confunde:
  - [inventadas, "Ahí dos cuestionarios casi iguales hacen sospechar que alguien los inventó. Aquí se busca si una misma persona o un mismo código quedó dos veces."]
---
## La idea
"Duplicado" son varias situaciones distintas:

| Lo que se ve | Qué suele ser | Qué se hace |
|:--|:--|:--|
| Dos filas iguales en todo, con el mismo envío | El archivo se cargó dos veces | Se quita una |
| El mismo código, respuestas distintas | Dos personas con un código mal puesto | Se corrige el código con la hoja de campo |
| El mismo código, casi todo igual | Una entrevista corregida y vuelta a enviar | Se queda la versión final |
| Código distinto, misma persona | Se le entrevistó dos veces | Se queda la primera completa |

**La regla se escribe antes de mirar las respuestas,** y vale para todos. "Se conserva la primera completa" es una regla. "Se conserva la que parece mejor" abre la puerta a elegir el resultado.

**No todo lo que coincide es la misma persona.** Con muchas personas, coincidir por casualidad es común, porque hay muchísimas parejas. Si hay $D$ combinaciones posibles e igual de probables, se esperan $\tfrac{n(n-1)}{2}\cdot\tfrac1D$ parejas iguales por azar.

## Un ejemplo resuelto
Una base tiene 2000 personas. Alguien busca duplicados por sexo y fecha de nacimiento. En 60 años hay $365\cdot60\cdot2=43\,800$ combinaciones.
:::anota
$$\frac{2000\cdot1999}{2}\cdot\frac{1}{\n{1}{43\,800}}=\frac{\n{2}{1\,999\,000}}{43\,800}=\n{3}{45.6}$$
1 abajo | sexo por fecha de nacimiento
2 arriba | parejas posibles
3 abajo | parejas iguales, sin ningún duplicado
:::

Unas 46 parejas coinciden sin ser la misma persona. Borrarlas quitaría 46 entrevistas buenas. Se agregan datos: con el apellido y el distrito casi ninguna coincide por azar.

## Problemas
### Coincidencias por azar
Una clave tiene 10 000 valores igual de probables. En una base de 1000 personas distintas, ¿cuántas parejas se espera que coincidan?
:::respuesta 49.95 0.2
Correcto. Son casi 50.
:::
:::si 0.1
Dividiste las personas. Lo que coincide son parejas, y hay 499 500.
:::
:::si 100
Contaste cada pareja dos veces.
:::
:::pista
Parejas: $1000\cdot999/2$.
:::
:::solución
$499\,500/10\,000=49.95$.
:::
### Mismo código, distinta gente
Dos filas tienen el código 0417. Una es una mujer de 34 años de Piura y la otra, un hombre de 61 de Cusco. ¿Qué se hace?
:::opciones
- Buscar en el registro de campo cuál es el 0417 y dar a la otra su código :: Correcto. Son dos entrevistas buenas y un error al escribir el código.
- Borrar la segunda :: Se pierde una persona real.
- Promediar las dos :: Crea a alguien que no existe.
:::
:::pista
¿Está repetida la persona o el código?
:::
:::solución
Se anota la corrección: qué fila, qué código tenía, cuál tiene ahora y de dónde salió el dato.
:::
### Dos entrevistas a la misma persona
Una persona contestó dos veces, con una semana de diferencia, y cambió algunas respuestas. ¿Con cuál se queda la base?
:::opciones
- Con la que diga la regla escrita antes, por ejemplo la primera completa :: Correcto. La segunda ya está influida por la primera, y una regla fija evita elegir.
- Con la que se parezca más a las demás :: Eso empuja los resultados hacia lo que ya había.
- Con las dos, a mitad de peso :: Se usa a veces, pero mezcla dos momentos y complica el margen. La regla fija es más limpia.
:::
:::pista
¿Quién decide, y cuándo?
:::
:::solución
Las dos entrevistas juntas sirven además para otra cosa: ver qué preguntas se contestan distinto en una semana.
:::

## Cuándo no vale
- **Las fechas no son todas igual de probables.** Mucha gente que no sabe su fecha dice 1 de enero, y las coincidencias suben.
- **En un hogar** es normal que se repitan apellido, dirección y teléfono. No son duplicados.
- **Si los nombres están escritos de varias formas,** buscar iguales no alcanza: [[enlazar-registros|enlace de registros sin clave]].
- **En una encuesta por internet con premio,** una persona puede contestar muchas veces con datos distintos. Ahí se mira el tiempo, el equipo y la conexión.
- **Para montos inventados** ayuda mirar cómo empiezan los números: [[benford]].

## En R
```r
n <- 2000; D <- 365 * 60 * 2; choose(n, 2) / D                           # 45.6
set.seed(1); mean(replicate(500, {k <- table(sample(D, n, TRUE)); sum(choose(k, 2))}))   # cerca de 45.6
```
Para ver juntas las filas que comparten código: `d[d$id %in% d$id[duplicated(d$id)], ]`.

## Para el informe
"Se encontraron 14 códigos repetidos. En 9 había dos personas con un código mal escrito, que se corrigió con el registro de campo. En 5 la persona contestó dos veces y se conservó la primera entrevista completa."

## Dónde leerlo
<a href="https://worldbank.github.io/dime-data-handbook/processing.html" target="_blank" rel="noreferrer">Development Research in Practice, capítulo 5</a>, del Banco Mundial, en inglés: cómo encontrar, corregir y dejar escrito cada duplicado.
