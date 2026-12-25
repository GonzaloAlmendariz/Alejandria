---
en: reference period anchoring, frequency question
simbolos: []
alias: [periodo de referencia, veces por semana o por mes, pregunta de frecuencia, anclaje, cuántas veces al año, reference period]
preguntas: ["¿Pregunto cuántas veces al mes o al año?", "¿Puedo multiplicar por 12 lo que hizo en el mes?"]
respuesta: "El periodo que se nombra cambia la respuesta. Quien contesta por año recuerda pocos hechos importantes, y quien contesta por semana cuenta también los chicos."
formula: |
  $$A=\n{1}{x}\cdot\n{2}{k}$$
  1 abajo | veces que contestó en su periodo
  2 arriba | periodos que entran en un año
  lee | las veces al año son las del periodo por el número de periodos.
figura: periodo-frecuencia
confunde:
  - [rangos-respuesta, "**\"Pregunto por semana y multiplico por 52: es lo mismo que por año.\"** Es falso: puede dar quince veces más. En la otra ficha las opciones empujan la respuesta. Aquí la empuja el periodo."]
---
## La idea
"¿Cuántas veces sintió miedo de ser víctima de un delito?" Se puede preguntar por semana, por mes o por año. En papel da igual: se multiplica y listo.

**Un experimento de 2023 lo probó** con 561 personas en Estados Unidos. A cada una se le sorteó el periodo. Llevado todo a un año, el promedio fue:

| Se preguntó por | Veces al año |
|---|--:|
| El último año | 10 |
| Un mes típico | 57 |
| Una semana típica | 167 |

**Quienes dijeron que sí sentían miedo eran casi los mismos:** 40, 42 y 44 %. Cambió cuántas veces.

**Por qué pasa.** El periodo le dice a la persona qué se busca. "En el último año" suena a algo serio: aquella vez que la siguieron. "En una semana" suena a cosas de todos los días: cruzar la calle al ver a alguien.

**También pesa que la semana "típica" no existe.** La gente elige una en la que pasó algo.

**Cómo elegirlo.** Que el periodo se parezca a la frecuencia real:
- **Muy frecuente** (lavarse las manos, tomar gaseosa): ayer.
- **De vez en cuando** (ir al mercado): última semana, y no una "típica".
- **Raro y notable** (un robo, un parto): último año o más.

## Un ejemplo resuelto
Son datos inventados. Una encuesta pregunta cuántas veces se comió fuera de casa. A la mitad, "en la última semana". A la otra, "en el último mes":

:::anota
$$\n{1}{1.8}\cdot\n{2}{52}=94\qquad5.5\cdot12=66$$
1 arriba | promedio de la semana
2 abajo | semanas del año
:::
**Hay 28 comidas de diferencia,** 42 % más. En el mes se olvidan las compras chicas de hace veinte días. En la semana entran algunas de hace diez.

Para el informe se elige **una sola pregunta**, y no se compara con otro estudio que usó la otra.

## Problemas
### Veces al año
En una encuesta se preguntó por el último mes y el promedio fue 4 veces. ¿Cuántas veces al año sería, si todos los meses fueran iguales?
:::respuesta 48
Correcto. El "si" es grande: hay meses distintos.
:::
:::si 208
Multiplicaste por 52 semanas. La pregunta era por mes.
:::
:::si 4
Ese es el del mes.
:::
:::pista
$4\cdot12$.
:::
:::solución
$$4\cdot12=48$$
:::
### Diferencia por el periodo
Preguntando por año salió un promedio de 10 veces, y preguntando por semana, 3.2 veces. Llevando la semana a un año, ¿cuántas veces más grande es?
:::respuesta 16.6 0.1
Correcto.
:::
:::si 0.32
Dividiste sin llevar la semana a un año.
:::
:::si 3.84
Multiplicaste por 12. Hay 52 semanas.
:::
:::pista
$3.2\cdot52/10$.
:::
:::solución
$$\frac{166.4}{10}=16.6$$
:::
### Serie con cambio de pregunta
Hasta el año pasado se preguntaba por "los últimos doce meses". Este año se pregunta por "un mes típico" y el promedio anual se quintuplicó. ¿Qué se informa?
:::opciones
- Que no se puede comparar, y se repite la pregunta vieja a la mitad de la muestra :: Correcto. Con las dos en el mismo año se mide cuánto mueve el cambio.
- Que el problema creció cinco veces :: En el experimento, cambiar de año a mes producía justo ese salto.
- Que la pregunta vieja estaba equivocada :: Puede contar menos y servir para comparar años.
:::
:::pista
¿Qué cambió además del año?
:::
:::solución
La primera. Si no se hizo, se corta la serie y se dice.
:::

## Cuándo no vale
- **Hechos contados por un registro.** Consultas médicas o llamadas: se busca el registro.
- **Hechos que dependen de la temporada.** Un mes por doce falla con los útiles escolares o el turrón.
- **Buscar el número exacto.** Para lo que nadie cuenta, a veces basta "nunca, a veces, seguido", o preguntar qué tan fuerte fue la última vez.

## En R
```r
c(semana = 1.8 * 52, mes = 5.5 * 12)            # 93.6 66.0
round(100 * (1.8 * 52 / (5.5 * 12) - 1))        # 42
round(3.2 * 52 / 10, 1)                         # 16.6
```

## Para el informe
:::anota
"En promedio, la gente comió fuera de casa {1:5.5 veces en el último mes}. {2:No se llevó a un año}. {3:No se compara con el estudio de 2023, que preguntó por semana}."
1 arriba | la cifra como se preguntó
2 abajo | sin multiplicar
3 abajo | por qué
:::

## Dónde leerlo
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/download/8259/7294?inline=1" target="_blank" rel="noreferrer">Experimento sobre la frecuencia del miedo al delito, 2024</a>, abierto, en inglés. Cuatro versiones de la misma pregunta.
