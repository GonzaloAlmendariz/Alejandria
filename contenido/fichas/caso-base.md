---
en: worked case, data cleaning log
simbolos: []
alias: [caso resuelto de limpieza de base, bitácora de limpieza, flujo de casos, diagrama de flujo de casos, casos eliminados, data cleaning log]
preguntas: ["¿Me muestras una limpieza de base completa?", "¿Cómo cuento qué casos quité y por qué?"]
respuesta: "Una base de 1250 filas queda en 1160 entrevistas válidas. Se muestra en qué orden se quita cada cosa, cuánto cambia el resultado y qué se escribe en el informe."
confunde:
  - [reglas-base, "Esa ficha explica cómo se escribe una regla. Aquí se ve el recorrido completo, con el conteo de cada paso."]
  - [no-responde, "Quien no contestó nunca entró a la base. Aquí se trata de filas que sí llegaron."]
---
## La idea
**El pedido.** "Ya terminó el campo. ¿Cuántas encuestas tenemos y qué porcentaje usa la aplicación?"

La base tiene 1250 filas. Antes de contestar hay que saber cuántas son personas. **El orden importa:** cada paso usa lo que dejó el anterior, y cada fila se quita por una sola razón.

| Paso | Pregunta | Ficha |
|:--|:--|:--|
| 1 | ¿Hay pruebas del equipo? | [[reglas-base]] |
| 2 | ¿Hay entrevistas repetidas? | [[duplicados]] |
| 3 | ¿Todas son de la población que interesa? | [[poblacion]] |
| 4 | ¿Están completas? | [[codigos-especiales]] |
| 5 | ¿Cuánto cambió el resultado? | [[analisis-reproducible]] |

**La base original no se toca.** Los pasos se escriben en un código que parte de ella, y así cualquiera puede volver atrás.

## Un ejemplo resuelto
Son datos inventados.

| Paso | Se quitan | Quedan |
|:--|--:|--:|
| Filas recibidas | | 1250 |
| Pruebas antes de la fecha de inicio | 12 | 1238 |
| Repetidas: mismo teléfono y mismas respuestas | 18 | 1220 |
| Menores de 18 años | 20 | 1200 |
| Cortadas antes de la mitad | 40 | **1160** |

**El resultado.** En las 1250 filas, 475 dicen que usan la aplicación. En las 1160 válidas, 406.
:::anota
$$\frac{\n{1}{475}}{1250}=38\ \%\qquad\frac{\n{2}{406}}{1160}=35\ \%$$
1 arriba | con pruebas, repetidas y menores
2 arriba | entrevistas válidas
:::

Quitar el 7 % de las filas movió el resultado 3 puntos. No es casualidad: las pruebas del equipo marcaban siempre "sí", y los jóvenes de 17 usan más la aplicación.

**Lo que se revisa antes de seguir:**

1. Las 40 cortadas. Si se cortaron en la misma pregunta, el problema es la pregunta.
1. Las 18 repetidas, por encuestador. Si 15 son de la misma persona, hay que hablar con ella: [[inventadas]].
1. Que el 1160 sea el que dice la ficha técnica, el informe y cada tabla.

## Problemas
### Casos que quedan
Llegan 900 filas. Hay 10 pruebas, 25 repetidas y 65 de otra región. ¿Cuántas entrevistas válidas quedan?
:::respuesta 800 0
Correcto.
:::
:::si 865
Falta quitar las de otra región.
:::
:::si 100
Esas son las que se quitan.
:::
:::pista
Resta las tres razones.
:::
:::solución
$900-10-25-65=800$. La suma funciona porque cada fila se contó en una sola razón.
:::
### Una fila con dos problemas
De 500 filas, 30 son de menores y 20 están cortadas. De esas, 8 son de menores y además están cortadas. ¿Cuántas filas se quitan?
:::respuesta 42 0
Correcto.
:::
:::si 50
Contaste dos veces a las 8 que tienen los dos problemas.
:::
:::si 34
Restaste las 8 en los dos grupos. Hay que quitarlas una vez.
:::
:::pista
$30+20-8$.
:::
:::solución
Son 42. En la tabla de pasos aparecen 30 menores y después 12 cortadas, porque las otras 8 ya no estaban.
:::
### Una regla agregada al final
Al ver que el resultado bajó, alguien propone quitar también a quienes contestaron en menos de 5 minutos. Eso lo vuelve a subir. ¿Qué corresponde?
:::opciones
- Decidirlo por lo que se sabe de la duración, y mostrar los dos resultados :: Correcto. La regla puede ser buena. Lo que no vale es elegirla porque mueve la cifra.
- Quitarlos, porque contestaron rápido :: Falta decir por qué 5 minutos y no 4 o 6.
- No quitarlos nunca, porque la limpieza ya terminó :: Si hay evidencia de respuestas sin leer, se puede agregar la regla y declararla.
:::
:::pista
¿La regla se habría escrito igual sin ver el resultado?
:::
:::solución
Las reglas se escriben antes de calcular. Cuando aparece una después, se informa como tal: [[respuestas-apuradas]].
:::

## Cuándo no vale
- **Quitar no es la única salida.** Un código mal digitado se corrige con el cuestionario a la vista. Un dato vacío se queda como vacío.
- **Si las filas cortadas llegaron a la pregunta principal,** pueden servir para esa pregunta. Se decide antes y se informa.
- **Si se quitó a muchos de un mismo grupo,** los pesos se calculan después de limpiar, no antes: [[calibracion]].
- **Con una muestra de panel,** una persona que sale en una ronda no se borra de las demás.

## En R
```r
quedan <- 1250 - cumsum(c(pruebas = 12, repetidas = 18, menores = 20, cortadas = 40)); quedan
round(100 * c(475 / 1250, 406 / 1160), 1)       # 38.0 35.0
# base <- subset(original, fecha >= inicio); base <- base[!duplicated(base[, claves]), ]
```

## Para el informe
"Se recibieron 1250 registros. Se excluyeron 12 pruebas, 18 repetidos, 20 casos fuera de la población y 40 entrevistas incompletas. El análisis usa 1160 entrevistas."

## Dónde leerlo
Cada regla está en su ficha: [[duplicados]], [[codigos-especiales]] y [[reglas-base]]. Este caso las junta y sus datos son inventados.
