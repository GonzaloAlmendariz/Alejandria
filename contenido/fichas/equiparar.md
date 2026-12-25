---
en: test equating
simbolos: ["e(x)", "μ_X", "μ_Y", "σ_X", "σ_Y"]
alias: [equiparación, equiparación de puntajes, equiparar pruebas, equating, linear equating, comparar dos versiones de una prueba, formas paralelas, comparar resultados de dos años]
preguntas: ["Este año la prueba fue más difícil. ¿Cómo comparo con el año pasado?", "Hay dos versiones del examen. ¿Es justo?"]
respuesta: "Se busca qué puntaje de una versión equivale a cada puntaje de la otra: el que está a las mismas desviaciones del promedio, en un mismo grupo de personas."
formula: |
  $$e(x)=\n{1}{\mu_Y}+\frac{\n{2}{\sigma_Y}}{\sigma_X}\,(\n{3}{x-\mu_X})$$
  1 arriba | el promedio en la versión antigua
  2 arriba | estira o encoge la escala
  3 abajo | distancia al promedio en la nueva
  lee | el puntaje equivalente es el promedio de la antigua más la razón de desviaciones por la distancia de x a su promedio.
figura: equiparar
apuesta:
  p: "En el mismo grupo, la versión antigua tuvo promedio 26 y la nueva, 22. ¿Alcanza con sumarle 4 puntos a todos los de la nueva?"
  o: ["Solo si los puntajes varían igual en las dos", "Sí, siempre", "No, nunca se puede sumar"]
  x: "Sumar corrige el promedio. Si una versión separa más a las personas que la otra, los puntajes altos y los bajos necesitan un ajuste distinto."
confunde:
  - [recta, "**\"Se predice un puntaje con el otro por regresión.\"** No sirve: la regresión acerca a todos al promedio, y da resultados distintos según cuál versión se predice."]
  - [puntajes, "Allí se cambia de escala una misma prueba. Aquí se unen dos pruebas distintas."]
---
## Notación
Dos versiones de un examen de 40 preguntas. Se repartieron alternadas en las aulas, así que los dos grupos se parecen. Son datos inventados.

| | Promedio | Desviación |
|:--|--:|--:|
| Versión antigua | 26 | 8 |
| Versión nueva | 22 | 6 |

- $x$ | **Un puntaje en la versión nueva.** | $31$
- $e(x)$ | **Su equivalente en la antigua.** | $38$
- $\mu_X,\,\sigma_X$ | **Promedio y desviación de la nueva,** en la población de referencia. | $22$ y $6$
- $\mu_Y,\,\sigma_Y$ | **Los de la antigua,** en la misma población. | $26$ y $8$

### Símbolos de fichas anteriores
- $z$ | **Las desviaciones hasta el promedio.** | $1.5$
- $r$ | **La correlación** entre los puntajes de las dos versiones. | $0.8$

## Definición y supuestos
Dos puntajes son **equivalentes** si están a las mismas desviaciones del promedio en un mismo grupo.

1. **Las dos versiones miden lo mismo** y con la misma precisión.
1. **Los dos grupos se parecen,** porque las versiones se repartieron al azar o alternadas. Si no, hacen falta [[preguntas-ancla]].
1. **La forma de las dos distribuciones es parecida.** Si no lo es, se igualan percentiles en vez de desviaciones.

## Teorema
### a. Conserva la posición
El puntaje $e(x)$ tiene en la antigua el mismo $z$ que $x$ en la nueva.
### b. Va y vuelve
Si se equipara de la nueva a la antigua y de regreso, se llega al mismo $x$.
### c. La regresión no lo hace
Con una correlación $r<1$, predecir la antigua a partir de la nueva y volver da un puntaje más cerca del promedio.

## Demostración
**El plan.** Se escribe la equiparación como "restar el promedio, dividir entre la desviación y armar de nuevo". Con eso, ir y volver se cancela. En la regresión queda una $r$ que no se va.

### 1. El mismo z
Se despeja de la fórmula:
:::anota
$$\frac{e(x)-\mu_Y}{\sigma_Y}=\n{1}{\frac{x-\mu_X}{\sigma_X}}$$
1 arriba | las desviaciones en la nueva
:::
Los dos lados son el $z$ en cada versión. **Queda probado (a).**
:::cuenta Un 31 en la nueva
$z=(31-22)/6=1.5$. En la antigua, $26+1.5\cdot8=38$.
:::
### 2. Ida y vuelta
Para volver se usa la misma regla con los papeles cambiados: $\mu_X+\sigma_X\,(y-\mu_Y)/\sigma_Y$. Con $y=e(x)$, la división es el $z$ de $x$ por (a), y queda $\mu_X+\sigma_X z=x$. **Queda probado (b).**
:::cuenta De regreso
$22+6\cdot(38-26)/8=22+9=31$.
:::
### 3. Con la regresión
La recta que predice la antigua es $\mu_Y+r\,\sigma_Y\,z$. La que predice la nueva a partir de ese valor multiplica otra vez por $r$:
:::anota
$$\mu_X+\n{1}{r^2}\,\sigma_X\,z$$
1 arriba | menor que 1: acerca al promedio
:::
Solo devuelve $x$ si $r^2=1$ o si $x$ es el promedio. **Queda probado (c).**
:::usa recta
La pendiente de la recta es la correlación por la razón de desviaciones.
:::
:::cuenta Con r = 0.8
Predice $26+0.8\cdot12=35.6$. De vuelta, $22+0.64\cdot9=27.8$, y no 31.
:::

## Un ejemplo resuelto
Tres personas dieron la versión nueva:

| Puntaje en la nueva | Sumar 4 | Equiparar |
|--:|--:|--:|
| 13 | 17 | 14 |
| 22 | 26 | 26 |
| 31 | 35 | 38 |

:::anota
$$e(31)=26+\frac{\n{1}{8}}{\n{2}{6}}\cdot9=38$$
1 arriba | desviación de la antigua
2 abajo | de la nueva
:::

En el promedio da lo mismo. En los extremos, sumar 4 le quita 3 puntos a quien sacó 31 y le regala 3 a quien sacó 13.

**El margen.** Los promedios vienen de muestras. Con 500 personas en cada versión, solo por ellos el ajuste tiene un error de $\sqrt{64/500+36/500}=0.45$ puntos.

## Problemas
### Equivalente de un puntaje alto
La versión antigua tiene promedio 50 y desviación 10. La nueva, 46 y 8, en grupos parecidos. ¿A qué puntaje de la antigua equivale un 62 en la nueva?
:::respuesta 70 0.05 puntos
Correcto.
:::
:::si 66
Eso solo corrige el promedio. La nueva también separa menos a las personas.
:::
:::pista
¿A cuántas desviaciones está 62?
:::
:::solución
$z=(62-46)/8=2$. En la antigua, $50+2\cdot10=70$.
:::
### Corte en la versión nueva
Con la versión antigua se aprobaba con 52, con promedio 40 y desviación 12. La nueva tiene promedio 45 y desviación 9. ¿Con cuánto se aprueba ahora?
:::respuesta 54 0.05 puntos
Correcto.
:::
:::si 57
Eso suma los 5 puntos de diferencia. Falta ajustar por la desviación.
:::
:::pista
Hay que ir de la antigua a la nueva.
:::
:::solución
$z=(52-40)/12=1$. En la nueva, $45+9=54$.
:::
### Error del ajuste
Dos grupos de 400 personas dan una versión cada uno. En las dos la desviación es 10. ¿Cuál es el error estándar de la diferencia entre promedios, que es lo que se suma?
:::respuesta 0.71 0.01 puntos
Correcto.
:::
:::si 0.5
Ese es el error de un solo promedio. Hay dos.
:::
:::pista
$\sqrt{100/400+100/400}$.
:::
:::solución
$\sqrt{0.5}=0.71$. Ese error se suma a todos los puntajes por igual, y no se ve en ninguno.
:::
### Lo que no se puede equiparar
¿Cuál de estos pares de pruebas **no** se puede equiparar, aunque los mismos alumnos den las dos?
:::opciones
- Una de 60 preguntas y otra de 10 sobre el mismo tema :: Correcto. La corta es mucho menos precisa. A un buen alumno le conviene la larga y a uno malo, la corta, y ningún ajuste lo quita.
- Dos de 40 preguntas del mismo tema, una más difícil :: Para eso se inventó la equiparación.
- La misma prueba con las preguntas en otro orden :: Se puede, y casi siempre el ajuste sale cercano a cero.
:::
:::pista
¿A alguien le convendría elegir una de las dos?
:::
:::solución
Dos pruebas quedan equiparadas si a nadie le importa cuál le toca. Con precisiones muy distintas, sí importa.
:::
### Tres versiones en cadena
En una misma población, se equipara la versión 3 a la 2 y la 2 a la 1. Demuestra que da lo mismo que equiparar la 3 directamente a la 1.
:::pista
Sigue el $z$ en cada paso.
:::
:::solución
Por (a), el equivalente en la versión 2 tiene el mismo $z$ que el puntaje de la 3. Al pasarlo a la 1, el $z$ se conserva otra vez. El resultado es $\mu_1+\sigma_1z$, con el $z$ del puntaje original, que es justo la equiparación directa. En la práctica cada paso usa muestras distintas y suma su propio error, así que las cadenas largas se alejan.
:::

## Cuándo no vale
- **Si las versiones miden cosas distintas,** se puede hacer una tabla que las relacione, y no una equiparación.
- **Si los grupos son distintos,** la diferencia de promedios mezcla la dificultad con lo que saben: [[preguntas-ancla]].
- **Con pocas personas** el ajuste puede meter más error del que quita. Con menos de unas decenas se deja sin ajustar y se dice.
- **Si una distribución está cargada a un lado,** igualar desviaciones falla en los extremos. Se igualan percentiles.
- **Un equivalente puede pasar del máximo.** Un 40 en la nueva daría 50 de 40. Hay que decidir qué se hace y anotarlo.

## En R
```r
e <- function(x, mx, sx, my, sy) my + sy / sx * (x - mx)
e(c(13, 22, 31), 22, 6, 26, 8)            # 14, 26 y 38
e(38, 26, 8, 22, 6)                       # 31, de regreso
26 + .8 * 8 * 1.5                         # 35.6 con la regresión
```

## Para el informe
"La versión de este año resultó más difícil: en grupos comparables, el promedio fue 22 y no 26. Los puntajes se presentan en la escala de la versión del año pasado."

## Dónde leerlo
<a href="https://files.eric.ed.gov/fulltext/ED523737.pdf" target="_blank" rel="noreferrer">Dorans, Moses y Eignor, 2010</a>, del ETS, explican los métodos, cómo se juntan los datos y lo que la equiparación no puede arreglar. En inglés.

## Explícalo sin mirar
1. Por qué no basta con sumar la diferencia de promedios.
1. Por qué la regresión no sirve para equiparar.
1. Qué hace falta sobre los grupos para que el ajuste sea justo.
:::modelo Por qué no basta con sumar la diferencia de promedios.
Sumar la misma cantidad a todos corrige que una versión sea más difícil en promedio. Pero una versión puede separar más a las personas que la otra. En ese caso, estar muy por encima del promedio vale distintos puntos en cada una. La equiparación estira la escala para que cada persona quede a las mismas desviaciones del promedio.
- La suma solo arregla el promedio.
- Las versiones pueden tener distinta desviación.
- Se conserva la posición de cada persona.
falta | Que los dos promedios se midan en grupos comparables.
:::
