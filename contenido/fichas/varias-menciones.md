---
en: multiple response, net percentage
simbolos: []
alias: [respuesta múltiple, varias respuestas, menciones, porcentaje de casos, porcentaje de menciones, suma más de 100, multiple response, net]
preguntas: ["¿Por qué los porcentajes suman 130?", "¿Divido entre personas o entre menciones?", "¿Cómo junto dos códigos en uno?"]
respuesta: "Si una persona puede dar varias respuestas, se divide entre personas y la suma pasa de 100. Al juntar códigos, cada persona cuenta una sola vez."
formula: |
  $$\frac{\n{1}{90}}{\n{2}{200}}=45\,\%\qquad\frac{90}{\n{3}{260}}=35\,\%$$
  1 arriba | personas que dijeron "agua"
  2 abajo | todas las personas
  3 abajo | todas las menciones
  lee | noventa entre doscientas personas es cuarenta y cinco por ciento. Entre doscientas sesenta menciones es treinta y cinco por ciento.
figura: varias-menciones
confunde:
  - [redondeo-total, "Una tabla de respuesta única que suma 101 es por el redondeo. Una que suma 130 es porque cada persona pudo decir varias cosas."]
  - [formato-largo, "Ahí se explica cómo guardar las menciones en la base, una por fila. Aquí, cómo calcular el porcentaje."]
---
## La idea
A 200 personas se les pregunta qué le falta a su barrio y pueden decir más de una cosa. Dan 260 menciones, 1.3 por persona. Los datos son inventados.

| | Personas | Entre 200 personas | Entre 260 menciones |
|:--|--:|--:|--:|
| Agua | 90 | 45.0 % | 34.6 % |
| Seguridad | 70 | 35.0 % | 26.9 % |
| Pistas | 60 | 30.0 % | 23.1 % |
| Limpieza | 40 | 20.0 % | 15.4 % |
| Suma | 260 | 130.0 % | 100.0 % |

**Casi siempre se usa la primera.** "El 45 % pidió agua" se entiende sin explicar nada. La segunda, "el 35 % de las menciones fue agua", obliga a pensar qué es una mención, y baja si la gente habla más.

**Juntar códigos** es donde más se falla. Agua y limpieza son servicios básicos. No se suma 45 + 20: quien dijo las dos cosas se contaría dos veces. Se cuenta cuántas personas dijeron **al menos una**.

## Un ejemplo resuelto
De las 90 que pidieron agua y las 40 que pidieron limpieza, 15 pidieron las dos.
:::anota
$$\n{1}{90+40}-\n{2}{15}=115\qquad\frac{115}{200}=\n{3}{57.5\,\%}$$
1 abajo | aquí quince personas van dos veces
2 arriba | se quitan una vez
3 abajo | y no 65 %
:::

Con la base no hace falta esa resta. Se crea una columna que vale 1 si la persona dijo agua o limpieza, y se promedia.

**El margen** se calcula como el de cualquier porcentaje, con las 200 personas. Con las 260 menciones saldría más angosto de lo que es, porque las menciones de una misma persona no son independientes.

## Problemas
### Porcentaje de personas
En una encuesta, 150 personas dieron 210 menciones sobre por qué no compran. "Precio" lo dijeron 60 personas. ¿Qué porcentaje de las personas lo dijo?
:::respuesta 40 % 0.1
Correcto.
:::
:::si 28.6
Dividiste entre las menciones.
:::
:::pista
¿Cuántas personas hay?
:::
:::solución
$60/150=40\,\%$. Los porcentajes de todas las razones van a sumar 140.
:::
### Dos códigos en uno
De 200 personas, 80 se quejaron de la espera, 50 del trato y 30 de las dos cosas. ¿Qué porcentaje se quejó de al menos una?
:::respuesta 50 % 0.1
Correcto.
:::
:::si 65
Contaste dos veces a quienes se quejaron de las dos cosas.
:::
:::si 35
Quitaste dos veces a quienes se quejaron de las dos. Ese es el porcentaje que se quejó de una sola.
:::
:::pista
$80+50-30$.
:::
:::solución
$100/200=50\,\%$.
:::
### Todo subió
En 2024 cada persona dio 1.2 menciones en promedio. En 2025 se insistió con "¿algo más?" y dio 1.8. Todos los problemas subieron. ¿Qué se concluye?
:::opciones
- Que se preguntó distinto: se comparan las primeras menciones o el orden de los problemas :: Correcto. La primera mención no depende de cuánto se insistió después.
- Que la gente tiene más problemas :: Dijo más cosas porque se le pidió más.
- Que hay que dividir entre las menciones :: Quita la subida general, pero sigue mezclando respuestas espontáneas con las que salieron por insistir.
:::
:::pista
¿Qué cambió en la entrevista?
:::
:::solución
Por eso conviene guardar el orden en que se dijo cada cosa: primera, segunda y tercera mención.
:::

## Cuándo no vale
- **Si la persona solo pudo elegir una,** no hay diferencia: hay tantas menciones como personas.
- **Si se pidió "las tres más importantes",** el total de menciones lo fijó la pregunta. Se informa cuántas se permitían.
- **Para comparar dos códigos** hace falta otra cuenta, porque son las mismas personas: [[diferencia-opciones]].

## En R
```r
agua <- rep(c(1, 1, 0, 0), c(15, 75, 25, 85)); limp <- rep(c(1, 0, 1, 0), c(15, 75, 25, 85))
100 * c(mean(agua), mean(limp), mean(agua | limp))                       # 45, 20 y 57.5
100 * 90 / 260                                                           # 34.6
```

## Para el informe
"Base: 200 personas. Podían dar más de una respuesta, por eso los porcentajes suman más de 100."

## Dónde leerlo
<a href="https://en.wikiversity.org/wiki/Multiple_response_analysis" target="_blank" rel="noreferrer">Wikiversity</a>, en inglés, distingue en una página el porcentaje de menciones y el de personas, con otro ejemplo.
