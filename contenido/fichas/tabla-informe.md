---
en: table design
simbolos: []
alias: [diseño de tablas, cuadro de resultados, tabla de un informe, cómo hacer una tabla, orden de las filas, alinear números, table design]
preguntas: ["¿Cómo hago una tabla que se entienda?", "¿Tabla o gráfico?"]
respuesta: "Los números que se comparan van en la misma columna, a la derecha y con los mismos decimales. Las filas se ordenan por el resultado."
confunde:
  - [tabla-cruzada, "Ahí se decide sobre qué total se calcula el porcentaje. Aquí, cómo presentar la tabla ya calculada."]
---
## La idea
Una tabla sirve para **buscar un valor exacto**. Un gráfico, para **ver una forma**. Si nadie va a buscar un número, sobra la tabla.

| Regla | Por qué |
|:--|:--|
| Lo que se compara va hacia abajo | Restar dos números es más fácil si uno está encima del otro |
| Números a la derecha, texto a la izquierda | Las unidades caen debajo de las unidades |
| Los mismos decimales en toda la columna | 7.4 y 12 no se alinean. 7.4 y 12.0, sí |
| Filas ordenadas por el resultado | El orden ya responde quién está primero |
| El total, abajo y separado | Se lee como resumen |
| La base, en su columna o en la nota | Un 80 % de 10 personas no es un 80 % de 800 |
| Sin rayas entre todas las celdas | La vista sigue la fila sola. Alcanza con espacio y una línea arriba y otra abajo |

**Dos cifras significativas alcanzan casi siempre.** Nadie recuerda 12 847. Trece mil, sí. El detalle va al anexo.

**La unidad se dice una vez,** en el título de la columna: "Gasto (miles de soles)". Repetir "S/" en cada celda tapa los números.

## Un ejemplo resuelto
Así llega una tabla del análisis:

| Distrito | Gasto promedio por hogar | Pobreza |
|:--|:--|:--|
| Ate | S/ 1843.2718 | 21.4 % |
| Barranco | S/ 3120.5 | 4 % |
| Comas | S/ 1512.33 | 27.85 % |

Así va al informe, ordenada por pobreza:

| Distrito | Pobreza (%) | Gasto por hogar (soles al mes) | Hogares |
|:--|--:|--:|--:|
| Comas | 28 | 1500 | 210 |
| Ate | 21 | 1800 | 240 |
| Barranco | 4 | 3100 | 150 |

Son los mismos datos. En la segunda se ve sin leer dos veces que a más pobreza, menos gasto, y cuántos hogares hay detrás de cada número.

## Problemas
### Orden de las filas
Una tabla muestra el tiempo de espera de 14 hospitales. ¿En qué orden van?
:::opciones
- Del que más demora al que menos :: Correcto. Se ve al instante dónde está el problema.
- Alfabético :: Sirve si el lector busca su hospital. Para eso está el anexo.
- Por número de código :: Solo lo usa quien hizo la base.
:::
:::pista
¿Qué va a preguntar primero quien lea la tabla?
:::
:::solución
Si las diferencias entre vecinos son menores que su margen, se avisa: el puesto 4 y el 7 pueden ser iguales.
:::
### Tres años por columna
Se quiere mostrar cómo cambió la cobertura de 5 programas en 3 años. ¿Cómo se arma?
:::opciones
- Un programa por fila, un año por columna y una última columna con el cambio :: Correcto. El cambio, que es la pregunta, está calculado.
- Una fila por programa y año, 15 en total :: Es el formato para calcular. Para leer, obliga a saltar.
- Tres tablas, una por año :: Hay que recordar un número mientras se busca el otro.
:::
:::pista
¿Qué dos números va a restar el lector?
:::
:::solución
La base se guarda en [[formato-largo|formato largo]] y la tabla se presenta ancha.
:::
### Tabla de cuarenta filas
El resultado principal está en una tabla de 40 filas en medio del informe. ¿Qué se hace?
:::opciones
- Dejar en el texto las que cambian la decisión y pasar la completa al anexo :: Correcto. Quien lee ve lo importante y quien busca encuentra todo.
- Reducir la letra para que entre en una página :: Entra y no se lee.
- Quitar las filas con menos casos :: Esconde datos sin decirlo.
:::
:::pista
¿Cuántas filas va a mirar de verdad el lector?
:::
:::solución
A veces las 40 filas son un gráfico de puntos ordenados. Ahí sí se ve la forma del conjunto.
:::

## Cuándo no vale
- **En una base de datos** las reglas son otras: ahí van todos los decimales, un código y nada de formato.
- **Si hay un orden propio,** como la edad o el nivel educativo, se respeta aunque el resultado quede desordenado.
- **Para una sola cifra** no hace falta ni tabla ni gráfico. Va en la frase.
- **Una celda tiene uno o dos casos.** Antes de darle formato, revisa si señala a alguien: [[celda-pequena]].

## En R
```r
d <- data.frame(distrito = c("Ate", "Barranco", "Comas"), pobreza = c(21.4, 4, 27.85), gasto = c(1843.2718, 3120.5, 1512.33))
d <- d[order(-d$pobreza), ]; d$pobreza <- round(d$pobreza); d$gasto <- signif(d$gasto, 2); print(d, row.names = FALSE)
```
Los paquetes `gt` y `flextable` arman la tabla con títulos, notas y formato para Word.

## Para el informe
Título: "Pobreza y gasto por hogar, según distrito, 2026". Nota: "Base: 600 hogares. Los distritos van de mayor a menor pobreza. Fuente: encuesta propia, datos inventados".

## Dónde leerlo
<a href="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-tables" target="_blank" rel="noreferrer">La guía de tablas del gobierno británico</a>, en inglés: orden, redondeo, alineación y totales, con la razón de cada regla.
