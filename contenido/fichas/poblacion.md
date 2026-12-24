---
en: population and sample
simbolos: [N, n, "𝒰", "𝒮", "ȳ"]
alias: [universo, marco muestral, unidad de observación, parámetro, estimador, muestra, estadístico muestral, statistic, sampling frame, unidad de muestreo, sampling unit]
preguntas: ["¿Qué diferencia hay entre parámetro y estimador?", "¿A quién representa mi encuesta?"]
respuesta: La población es todo el grupo sobre el que quieres hablar. La muestra es la parte que observas.
figura: poblacion-muestra
confunde:
  - [sorteado, "**\"Una muestra grande siempre se parece a la población.\"** Es falso. Depende de cómo se eligió, y una muestra grande de voluntarios puede quedar lejos. La población y sus valores están quietos. Lo que cambia de un sorteo a otro es quién entra en la muestra."]
---
## La idea
Quieres saber cuánto gastan al día los hogares de una ciudad. La **población** son todos esos hogares, y su promedio es un número que existe aunque nadie lo haya calculado. A un número así, que describe a la población entera, se le llama **parámetro**.

Entrevistar a todos casi nunca se puede. Eliges una **muestra**, calculas su promedio y lo usas para hablar del otro. La regla de cálculo, "suma y divide entre n", es un **estimador**, también llamado **estadístico muestral** (*sample statistic*). El número que te da con tus datos es una **estimación**.

Entre las dos hay una lista de la que sorteas: el **marco muestral** (*sampling frame*). Cada elemento que se puede sortear es una **unidad de muestreo** (*sampling unit*). Si el marco es un padrón viejo, los hogares nuevos no pueden salir. Tu muestra habla entonces del padrón, no de la ciudad.

## Notación
Casi todas las fórmulas de la app se escriben con estas piezas. Una letra puede llevar tres cosas pegadas:
:::anota
$$\n{1}{\bar{\phantom{y}}}\mathllap{y}\,\n{2}{{}_{\mathcal U}}=5\qquad \n{3}{\bar y}=3$$
1 arriba | la raya quiere decir promedio
2 abajo | de quiénes: $\mathcal U$ son todas las casas
3 abajo | sin nada debajo, solo las casas que visitaste
:::

- $\mathcal U,\;N$ | **La población y su tamaño.** | las 4 casas, $N=4$
- $\mathcal S,\;n$ | **La muestra y su tamaño.** | $\{A,D\}$, $n=2$
- $\bar y_{\mathcal U}$ | **La media de la población.** Es el parámetro. | $5$
- $\bar y$ | **La media de la muestra.** Es el estimador. | con $\{A,D\}$: $5$; con $\{A,B\}$: $3$

## Problemas
### Porcentaje de estudiantes que trabaja
Una universidad tiene 12 000 estudiantes. Encuestas a 300 sorteados y el 41 % dice que trabaja. ¿Qué es ese 41 %?
:::opciones
- Una estimación :: Correcto. Sale de los 300 y cambiaría con otra muestra.
- El parámetro :: El parámetro es el porcentaje entre los 12 000. No lo conoces.
- El estimador :: El estimador es la regla: contar a los que trabajan y dividir entre n. El 41 % es lo que esa regla dio esta vez.
:::
:::pista
¿Ese número cambiaría si sortearas a otras 300 personas?
:::
:::solución
Es una estimación. El parámetro es la proporción entre los 12 000, y el estimador es la regla de cálculo.
:::
### Encuesta con teléfonos fijos
Sorteas 500 números de una lista de teléfonos fijos para saber cuánta gente de la ciudad usa internet. Todos contestan. ¿Cuál es el problema principal?
:::opciones
- La lista deja fuera a parte de la población :: Correcto. Falta quien no tiene teléfono fijo. Esa gente no podía salir, por más grande que sea la muestra.
- 500 son pocos :: Con más números de la misma lista seguirías sin ver a los demás.
- Faltó sortear dos veces :: Repetir el sorteo sobre la misma lista no agrega a quienes no están en ella.
:::
:::pista
Compara dos grupos: a quién quieres describir y quién podía salir sorteado.
:::
:::solución
La población son las personas de la ciudad y el marco solo cubre hogares con teléfono fijo. A eso se le llama falta de cobertura. Aumentar la muestra no lo corrige.
:::
### Cobertura de la lista
Una universidad tiene 10 000 estudiantes. La lista de correos incluye a 8000. Se sortean 500 de la lista y responden 350. ¿Qué porcentaje de la población podía ser elegido?
:::respuesta 80 %
Correcto. Son los que están en la lista. A los otros 2000 la encuesta no podía llegar.
:::
:::si 5
Son los elegidos entre toda la población. Se pide quiénes podían serlo.
:::
:::si 70
Es la proporción que respondió entre los sorteados.
:::
:::si 6.25
Es la proporción sorteada de la lista.
:::
:::pista
Solo puede ser elegido quien está en la lista.
:::
:::solución
$8000/10\,000=0.80$. El 80 % es la cobertura, $500/8000$ es la fracción de muestreo y $350/500$, la tasa de respuesta.
:::

## Cuándo no vale
- Si no puedes decir quién forma la población, no puedes decir a quién representa la muestra. "Los jóvenes" no alcanza: di qué edades, dónde y en qué fecha.
- Si sortear depende de una lista incompleta, tus conclusiones llegan solo hasta donde llega la lista.

## Para el informe
:::anota
"La población son {1:los estudiantes matriculados en 2026 en las tres sedes}. El marco es {2:el padrón de matrícula de abril}."
1 arriba | de quiénes quieres hablar
2 abajo | la lista de la que sorteaste
:::

## Dónde leerlo
@lohr(1.3) sobre cobertura y sesgo de selección, y @lohr(2.2) sobre población, muestra y diseño.
