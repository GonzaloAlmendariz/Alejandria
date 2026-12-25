---
en: synthetic data
simbolos: []
alias: [datos sintéticos, synthetic data, base sintética, datos artificiales, base de práctica, generar datos con un modelo]
preguntas: ["¿Puedo entregar datos inventados que se parezcan a los reales?", "¿Los datos sintéticos son anónimos?"]
respuesta: "Son filas inventadas por un modelo que aprendió de la base real. Sirven para practicar y preparar el código. No son anónimos solo por ser inventados."
confunde:
  - [comprobar-modelo, "También simula datos con un modelo, para ver si se parece a la realidad y no para entregarlos."]
  - [sintetico, "El control sintético combina lugares reales para comparar. No inventa personas."]
---
## La idea
Se ajusta un modelo a la base real y se le pide que genere filas nuevas. Ninguna corresponde a alguien. La base nueva tiene las mismas columnas y se parece en lo que el modelo aprendió.

**Dos cosas que se suelen creer y no son ciertas:**

1. **"Contiene todo lo de la original."** Contiene lo que el modelo miró. Si nadie le pidió relacionar ingreso con salud, en la base nueva no habrá relación.
1. **"Es anónima porque es inventada."** Un modelo que aprende demasiado repite a las personas raras. La única alcaldesa de 34 años puede aparecer casi igual.

**Más filas no son más información.** Con 500 personas reales se pueden generar cien mil, pero lo que se sabe sigue siendo lo de 500:
:::anota
$$1.96\sqrt{\frac{0.25}{\n{1}{500}}}=4.4\text{ puntos}$$
1 abajo | personas reales, no filas generadas
:::

**Usos que funcionan:** enseñar, escribir y probar el código mientras llega el permiso, y mostrar cómo es la base. El resultado final se calcula con los datos reales.

## Un ejemplo resuelto
Una base inventada de 500 personas tiene ingreso, edad y si están enfermas. Se generaron dos bases sintéticas:

| | Real | Sintética sin relaciones | Sintética con modelo |
|:--|--:|--:|--:|
| Enfermos | 20 % | 20 % | 21 % |
| Enfermos con ingreso bajo | 32 % | 20 % | 30 % |
| Enfermos con ingreso alto | 8 % | 20 % | 11 % |

La segunda columna acierta en el total y borra la desigualdad, que era lo que se quería estudiar. **Se generó cada variable por su lado.**

Antes de entregar la tercera se revisa cuántas filas coinciden con una persona real que es única:
:::anota
$$\frac{\n{1}{6}}{\n{2}{500}}=1.2\,\%$$
1 arriba | filas iguales a alguien único
2 abajo | filas generadas
:::
Esas seis se quitan, y se revisa por qué el modelo las copió.

## Problemas
### Margen con filas de sobra
Con 400 personas reales se generaron 50 000 filas sintéticas. ¿Cuál es el margen de error de un porcentaje cercano a 50 %, en puntos?
:::respuesta 4.9 0.01 puntos
Correcto. Manda la cantidad de personas reales.
:::
:::si 0.44
Usaste las 50 000 filas. Vienen de solo 400 personas.
:::
:::pista
$1.96\sqrt{0.25/400}$.
:::
:::solución
$1.96\cdot0.025=0.049$.
:::
### Filas copiadas
En una base sintética de 2000 filas, 30 son idénticas a una persona real que era única. ¿Qué porcentaje es?
:::respuesta 1.5 0.001 %
Correcto. Parece poco, y para esas 30 personas es todo.
:::
:::si 15
Son 15 por mil.
:::
:::pista
$30/2000$.
:::
:::solución
$0.015$.
:::
### Un hallazgo en la base sintética
Un consultor halla en la base sintética que las mujeres del norte ahorran más. ¿Qué hace antes de publicarlo?
:::opciones
- Pedir que se repita la cuenta con los datos reales :: Correcto. El patrón puede ser del modelo que generó las filas.
- Publicarlo con el tamaño de la base sintética :: Ese tamaño no dice cuántas personas hay detrás.
- Generar otra base sintética y comprobar que sale igual :: Saldría igual aunque fuera un invento del modelo.
:::
:::pista
¿Quién puso ese patrón ahí?
:::
:::solución
Muchas oficinas ofrecen ese servicio: se envía el código ya probado y devuelven el resultado real, revisado.
:::

## Cuándo no vale
- **La decisión depende de un grupo chico.** El modelo aprendió poco de él, o lo copió.
- **Se necesita una garantía.** Los datos sintéticos por sí solos no la dan. Hay versiones con [[privacidad-diferencial]], que borran más detalle.
- **No se dice que son sintéticos.** Alguien los citará como una encuesta.

## En R
```r
set.seed(4); n <- 5000
bajo <- rbinom(n, 1, 0.5); enf <- rbinom(n, 1, ifelse(bajo == 1, 0.32, 0.08))
suelta <- sample(enf)                          # cada columna por su lado
round(tapply(enf, bajo, mean), 2)              # cerca de 0.08 y 0.32
round(tapply(suelta, bajo, mean), 2)           # cerca de 0.20 y 0.20: se borró
```

## Para el informe
"Se adjunta una base sintética para revisar el código. Conserva los totales y las relaciones que se listan en el anexo. Las cifras del informe salen de la base real y no se pueden reproducir exactamente con la adjunta."

## Dónde leerlo
Stadler, Oprisanu y Troncoso, <a href="https://arxiv.org/pdf/2011.07018v4" target="_blank" rel="noreferrer">Synthetic Data: Anonymisation Groundhog Day</a>, prueban varios generadores y hallan que las personas poco comunes siguen expuestas. En inglés.
