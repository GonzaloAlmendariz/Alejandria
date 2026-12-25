---
en: speeding, straightlining, careless responding
simbolos: [u, k]
alias: [respuestas apuradas, contestar al azar, tiempo de respuesta, straightlining, speeders, misma respuesta en toda la tabla, respuesta descuidada, limpieza de encuestas web, paradatos]
preguntas: ["¿Borro a quien contestó en dos minutos?", "¿Qué hago con quien marcó lo mismo en todo?"]
respuesta: "Son respuestas dadas sin leer. Se detectan por el tiempo y por marcar siempre lo mismo. Borrarlas es una decisión, y se muestra el resultado con ellas y sin ellas."
formula: |
  $$\n{1}{u}=\n{2}{k}\cdot\n{3}{t_{\text{med}}}$$
  1 abajo | menos que esto es sospechoso
  2 arriba | por ejemplo 0.5, la mitad
  3 abajo | tiempo del medio de todos
  lee | el límite es una fracción del tiempo mediano.
figura: respuestas-apuradas
confunde:
  - [inventadas, "**\"Contestó muy rápido, así que mintió.\"** Es falso. Hay gente que lee rápido o que ya conoce el tema. El tiempo es una señal para revisar. En la otra ficha quien falla es el encuestador; aquí, quien contesta solo frente a una pantalla."]
---
## La idea
En una encuesta sin encuestador nadie nota que la persona dejó de leer. Quedan tres huellas:

- **El tiempo.** Terminó mucho antes que los demás.
- **La línea recta.** Marcó la misma opción en toda una tabla de preguntas.
- **La contradicción.** Dice que no tiene hijos y luego da su edad.

**El límite de tiempo es una fracción de la mediana.** Se usa la mediana porque alguien que dejó la pantalla abierta tres horas movería el promedio.

**Mover el límite cambia mucho a cuántos se marca.** Un estudio lo midió en dos encuestas grandes por internet, una de Alemania y otra de Estados Unidos:

| Marcados si tardan | Alemania | Estados Unidos |
|:--|--:|--:|
| 30 % menos que la mediana | 21.7 % | 20.8 % |
| 40 % menos | 14.7 % | 11.6 % |
| 50 % menos | 8.0 % | 4.1 % |

**Y al quitarlos, los resultados casi no cambiaron.** Contestar al azar agrega ruido y suele repartirse. Eso pasó en esas dos encuestas, y no es una ley: en un panel pagado puede haber muchos más.

## Un ejemplo resuelto
Son datos inventados. Nueve personas tardaron 2.5, 4, 7, 8, 9, 10, 11, 13 y 30 minutos.
:::anota
$$\n{1}{0.5}\cdot\n{2}{9}=4.5\text{ minutos}$$
1 abajo | la mitad
2 arriba | la mediana, el quinto de nueve
:::
**Quedan marcadas dos personas,** la de 2.5 y la de 4. Con el promedio, que es 10.5, el límite sería 5.25. Aquí daría lo mismo. Si la de 30 hubiera tardado 300, el promedio sería 40.5 y el límite, 20.25: quedarían marcadas ocho de nueve.

**Qué se hace después.** No se borra a nadie todavía. Se mira si esas dos también marcaron en línea recta, y se calcula el resultado con y sin ellas.

## Problemas
### Límite de tiempo
La mediana es 12 minutos. Decides marcar a quien tardó más de 40 % menos. ¿Desde cuántos minutos hacia abajo marcas?
:::respuesta 7.2 minutos
Correcto.
:::
:::si 4.8
Ese es el 40 % del tiempo. "40 % menos" deja el 60 %.
:::
:::si 11.6
Restaste 0.4 minutos. El 40 % es del tiempo mediano.
:::
:::pista
Le quitas el 40 % a 12.
:::
:::solución
$$0.60\cdot12=7.2$$
:::
### Tabla con la misma respuesta
Una persona marcó "de acuerdo" en las ocho frases de una tabla. Todas las frases hablan bien del servicio. ¿La borras?
:::opciones
- No solo por eso: puede estar de acuerdo con todas :: Correcto. Si ninguna frase va en sentido contrario, la línea recta es una respuesta posible.
- Sí, nadie contesta igual ocho veces :: Alguien contento con el servicio lo haría.
- Sí, si tardó menos que la mediana :: La mitad de la gente tarda menos que la mediana.
:::
:::pista
¿Qué contestaría un cliente muy contento?
:::
:::solución
La primera. La próxima vez, incluye frases que no puedan ser ciertas a la vez.
:::

## Cuándo no vale
- **Borrar por la respuesta es sesgo.** Decides la regla antes de ver los resultados y la escribes.
- **Los que contestan rápido no son cualquiera.** En muchos estudios son más jóvenes. Quitarlos cambia la muestra, y hay que volver a [[calibracion|calibrar]].
- **Si el cuestionario tiene saltos,** quien pasa por menos preguntas tarda menos. El tiempo se compara entre personas con el mismo recorrido, o por pantalla.
- **Las preguntas trampa** ("marque la opción 3") molestan a quien sí leía. Con una basta.
- **Si son muchos, el problema es el cuestionario.** Es largo o aburrido.

## En R
```r
t <- c(2.5, 4, 7, 8, 9, 10, 11, 13, 30)
limite <- .5 * median(t)
c(limite = limite, marcados = sum(t < limite))             # 4.5 y 2
t[9] <- 300; sum(t < .5 * mean(t))                         # 8: por eso no se usa el promedio
tabla <- rbind(a = c(4, 4, 4, 4), b = c(4, 2, 5, 3))
apply(tabla, 1, function(x) length(unique(x)) == 1)        # a: línea recta
```

## Para el informe
:::anota
"Se marcaron {1:64 casos (6 %) que tardaron menos de la mitad del tiempo mediano}. {2:Sin ellos, los resultados principales cambian menos de un punto}, y se mantuvieron en la base."
1 arriba | la regla y cuántos son
2 abajo | si importó o no
:::

## Dónde leerlo
- <a href="https://www.sowi.uni-mannheim.de/media/Lehrstuehle/sowi/Schoen/PDFs/Greszki_Meyer_Schoen_2014_Impact_of_Speeding.pdf" target="_blank" rel="noreferrer">Greszki, Meyer y Schoen (2014)</a>, abierto y en inglés. De ahí sale la tabla, y qué pasa al quitar los casos.
