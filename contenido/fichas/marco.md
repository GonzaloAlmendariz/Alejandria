---
en: sampling frame, coverage error
simbolos: [W_f]
alias: [marco muestral, marco, cobertura, error de cobertura, subcobertura, lista, padrón, directorio, duplicados, sampling frame, coverage]
preguntas: ["¿Qué pasa si mi lista está incompleta?", "¿De dónde saco la lista para sortear?", "¿Qué hago con los duplicados?"]
respuesta: "Es la lista de donde sale la muestra. Quien falta en ella no puede salir sorteado, y ese error no baja aunque hagas más entrevistas."
formula: |
  $$\text{sesgo}=\n{1}{W_f}\,(\n{2}{\bar Y_d}-\n{3}{\bar Y_f})$$
  1 abajo | qué parte de la población falta en la lista
  2 arriba | promedio de los que están dentro
  3 abajo | promedio de los que quedaron fuera
  lee | la parte que falta, por lo distintos que son quienes faltan.
figura: marco
confunde:
  - [no-responde, "**\"Mi muestra es al azar, así que representa a todos.\"** Es falso si la lista está incompleta: representa a quienes estaban en la lista. En la falta de respuesta la persona salió sorteada y no contestó. Aquí nunca pudo salir."]
---
## La idea
Un sorteo necesita una lista de viviendas, personas, colegios o clientes. Esa lista es el **marco muestral** (*sampling frame*). **La muestra representa a la lista,** y solo a la población si las dos coinciden.

Una lista falla de cuatro maneras:

| Defecto | Ejemplo | Qué produce | Qué se hace |
|:--|:--|:--|:--|
| Falta gente | Viviendas construidas después del censo | Sesgo | Actualizar en campo, sumar otra lista |
| Sobra gente | Locales comerciales, viviendas vacías | Menos entrevistas de las previstas | Filtrar y sortear de más |
| Está repetida | Un cliente con dos contratos | Sale con más probabilidad | Depurar, o dividir su peso |
| Está mal clasificada | Un barrio urbano anotado como rural | Pesos dispares | Conservar el estrato del sorteo |

**El primero es el más grave porque no se ve en los datos.** Los otros tres aparecen al llegar al campo.

De dónde sale la fórmula: el promedio real mezcla a los de dentro y a los de fuera, y la encuesta solo ve a los primeros.
:::anota
$$\bar Y_d-\bigl[\n{1}{(1-W_f)\,\bar Y_d}+\n{2}{W_f\,\bar Y_f}\bigr]=W_f(\bar Y_d-\bar Y_f)$$
1 arriba | los que están en la lista
2 abajo | los que faltan
:::

**El sesgo es chico en dos casos:** si falta poca gente, o si quienes faltan se parecen a los demás en lo que mides. Lo segundo se supone muchas veces y casi nunca se comprueba.

## Un ejemplo resuelto
Quieres saber cuántos hogares de una ciudad tienen internet. Usas la lista de clientes de la empresa de electricidad, que cubre al 85 %. De ellos, el 60 % tiene internet. Un conteo en barrios sin medidor da 20 %.
:::anota
$$\n{1}{0.15}\cdot(60-\n{2}{20})=\n{3}{6}\text{ puntos}$$
1 abajo | hogares sin medidor
2 arriba | internet entre quienes no están
3 abajo | la encuesta diría 60 y lo real es 54
:::

Con 400 entrevistas el margen es ±4.8. Con 4000, ±1.5. **El sesgo sigue en 6 puntos.** Con más entrevistas, el intervalo se angosta alrededor de un número equivocado.

## Problemas
### Sesgo de una lista incompleta
Una lista cubre al 90 % de los hogares. En la lista, el 40 % aprueba el programa. Entre los que faltan lo aprueba el 70 %. ¿Cuál es el sesgo, en puntos y con su signo?
:::respuesta -3 puntos
Correcto. La encuesta diría 40 % y lo real es 43 %.
:::
:::si 3
El tamaño está bien. El sesgo es lo que dice la encuesta menos lo real, y aquí dice menos.
:::
:::si -27
Usaste la parte que sí está en la lista. Cuenta la que falta.
:::
:::si -30
Esa es la diferencia entre los dos grupos. Falta multiplicarla por la parte que falta.
:::
:::pista
Falta el 10 %. ¿Qué diferencia hay entre los dos grupos?
:::
:::solución
$$0.10\cdot(40-70)=-3$$
Comprobación: $0.9\cdot40+0.1\cdot70=43$.
:::
### Peso de alguien repetido
Una lista tiene 1000 renglones y sorteas 100. Una persona aparece en dos renglones. Si sale y la entrevistas una vez, ¿cuál es su peso?
:::respuesta 5
Correcto. Tenía el doble de oportunidades de salir, así que representa a la mitad.
:::
:::si 10
Ese es el peso de quien aparece una vez.
:::
:::si 20
Multiplicaste por dos. Quien sale con más facilidad pesa menos.
:::
:::pista
Un renglón pesa 10. ¿Cuántos renglones llevan a esta persona?
:::
:::solución
$$\frac{1000/100}{2}=5$$
Para poder hacer esta cuenta hay que anotar en cuántos renglones aparece cada entrevistado.
:::
### Lista que se va a usar
Vas a medir la satisfacción con un programa. ¿Cuál lista conviene?
:::opciones
- El padrón de inscritos, con quienes ya no asisten :: Correcto. Incluye a quienes se fueron, que suelen ser los menos conformes.
- La lista de asistencia de la última semana :: Solo tiene a quienes siguen yendo. Los que dejaron el programa no podrían salir.
- Los que dejaron su correo :: Es una parte elegida por ellos mismos, y suele ser la más interesada.
:::
:::pista
¿Quién falta en cada lista? ¿Opinará distinto?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La fórmula necesita un dato de los que faltan.** Casi nunca lo hay. Sirve para preguntarse qué tan grande podría ser el sesgo.
- **Ponderar corrige solo en parte.** Ajustar por edad o zona ayuda si, dentro de cada grupo, los que faltan se parecen a los que están.
- **Cambiar la población también es una salida honesta:** "hogares con medidor de electricidad" en vez de "hogares".
- **Una lista vieja se degrada.** Un marco censal pierde cobertura cada año, sobre todo donde la ciudad crece.

## Para el informe
:::anota
"El marco fue {1:la lista de manzanas del censo de 2017, actualizada en campo}. No incluye {2:viviendas colectivas ni localidades de menos de 20 viviendas, el 3 % de la población}."
1 arriba | de dónde salió y de cuándo es
2 abajo | quién no podía salir y cuántos son
:::

## Dónde leerlo
- @lohr(16.1) trata los problemas de cobertura y cómo medirlos. @lohr(1.3) da ejemplos de listas que dejaron gente fuera.
- <a href="https://unstats.un.org/wiki/download/attachments/101354131/12-587-x2003001-eng.pdf?api=v2" target="_blank" rel="noreferrer">Statistics Canada, Survey Methods and Practices</a>, abierto y en inglés, ordena los defectos de un marco.
