---
en: leave-one-out substitution model
simbolos: []
alias: [sustitución isotemporal, isotemporal substitution, modelo de sustitución, partes como variables explicativas, dejar una parte fuera]
preguntas: ["¿Puedo poner todas las horas del día en la regresión?", "¿Qué significa una hora más de estudio si el día tiene 24?"]
respuesta: "No entran todas las partes: siempre falta una. Cada coeficiente dice qué pasa al pasar una unidad de la parte que falta a esa."
confunde:
  - [colinealidad, "Allí dos variables se parecen mucho. Aquí la última es exactamente lo que falta para el total."]
  - [mover-tiempo, "Aquí cada hora vale lo mismo. Allí, la primera hora de ejercicio cambia más que la quinta."]
---
## La idea
Se quiere saber cómo se relacionan las horas del día con la nota. El día tiene 24 horas en todos los alumnos. **Nadie puede estudiar una hora más con lo demás igual.** Sale de algún lado.

Por eso el programa no puede calcular la regresión con todas las partes, y quita una. Lo que cambia es la lectura:
:::anota
$$\n{1}{3}\cdot\text{estudio}+\n{2}{1.5}\cdot\text{sueño}$$
1 abajo | una hora de pantalla que pasa a estudio
2 arriba | una hora de pantalla que pasa a sueño
:::
La pantalla no aparece, y es **de donde sale la hora.**

Para pasar una hora de una parte a otra, se resta:
:::anota
$$\text{de sueño a estudio}=\n{1}{3}-\n{2}{1.5}=1.5$$
1 abajo | lo que gana estudio
2 arriba | lo que pierde sueño
:::

## Un ejemplo resuelto
Regresión inventada de la nota, con horas de estudio, sueño, pantalla y resto. Se dejó fuera la pantalla.

| De una hora de | a estudio | a sueño | a resto |
|:--|--:|--:|--:|
| Pantalla | 3 | 1.5 | 0.5 |
| Sueño | 1.5 | | $-1$ |
| Resto | 2.5 | 1 | |

**La tabla de cambios se entiende mejor que la de coeficientes.** Quien lea "sueño: 1.5" pensaría que dormir más ayuda siempre. Si la hora sale del estudio, la nota baja 1.5.

El margen de cada cambio no sale de los dos márgenes por separado. Se vuelve a correr la regresión dejando fuera la parte de donde sale la hora.

## Problemas
### Cambio entre dos partes
Con el sueño fuera de la regresión, el coeficiente de ejercicio es 4 y el de trabajo, $-1$. ¿Cuánto cambia el resultado al pasar una hora de trabajo a ejercicio?
:::respuesta 5 0.001
Correcto.
:::
:::si 3
Es la suma. Quitar una hora de trabajo resta su coeficiente.
:::
:::pista
$4-(-1)$.
:::
:::solución
$4+1=5$.
:::
### Otra parte fuera
Con la pantalla fuera, los coeficientes son 3 en estudio y 1.5 en sueño. Se vuelve a calcular dejando fuera el estudio. ¿Cuánto es ahora el de sueño?
:::respuesta -1.5 0.001
Correcto. La hora sale del estudio.
:::
:::si 1.5
El coeficiente cambia con la parte que falta.
:::
:::pista
De estudio a sueño.
:::
:::solución
$1.5-3=-1.5$.
:::
### Lectura de un coeficiente
En una tabla de 24 horas divididas en cinco partes, "viaje: $-2$". La nota al pie dice que se omitió "trabajo". ¿Qué significa?
:::opciones
- Una hora que pasa de trabajo a viaje va con 2 puntos menos :: Correcto.
- Una hora más de viaje, con lo demás igual, resta 2 :: Lo demás no puede quedar igual: el día no crece.
- El viaje daña y el trabajo no influye :: El trabajo es la comparación, no un cero.
:::
:::pista
¿De dónde sale la hora?
:::
:::solución
Si la tabla no dice qué parte falta, no se puede leer.
:::

## Cuándo no vale
- **El total no es fijo.** Con soles, el hogar puede gastar más en todo. Se agrega el gasto total como otra variable, y la lectura es "con el mismo total".
- **Se cree que la persona puede hacer el cambio.** Se comparan personas distintas. Quizá quien duerme más es distinto en otras cosas: [[puerta-trasera]].
- **El efecto cambia según de cuánto se parta.** Está en [[mover-tiempo]].

## En R
```r
set.seed(8); n <- 5000
est <- runif(n, 0, 4); sue <- runif(n, 6, 9); res <- runif(n, 5, 9); pan <- 24 - est - sue - res
nota <- 40 + 3 * est + 1.5 * sue + 0.5 * res + rnorm(n, 0, 5)
round(coef(lm(nota ~ est + sue + res)), 1)     # cerca de 3, 1.5 y 0.5: la hora sale de la pantalla
round(coef(lm(nota ~ pan + sue + res)), 1)     # cerca de -3, -1.5 y -2.5: sale del estudio
```

## Para el informe
"Una hora diaria que pasa de pantalla a estudio va con 3 puntos más de nota. Si la hora sale del sueño, con 1.5 puntos más."

## Dónde leerlo
El <a href="https://d-nb.info/1158657374/34" target="_blank" rel="noreferrer">estudio de Dorothea Dumuid y otros con niños de cuatro países</a> compara este modelo con el de razones, y publica la tabla de cambios de cada uno. En inglés.
