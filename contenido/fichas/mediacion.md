---
en: mediation analysis
simbolos: ["a×b", "c", M, NDE, NIE]
alias: [mediación, análisis de mediación, efecto directo, efecto indirecto, mecanismo, mediation, direct effect, indirect effect]
preguntas: ["El programa funcionó, ¿por qué camino?", "¿Qué parte del efecto pasa por la asistencia?"]
respuesta: "Divide el efecto de un programa en dos partes: la que pasa por un paso intermedio y la que llega por otros caminos."
formula: |
  $$\text{efecto total}=\n{1}{c}+\n{2}{a}\times\n{3}{b}$$
  1 arriba | lo que llega por otros caminos
  2 abajo | cuánto mueve el programa el paso intermedio
  3 arriba | cuánto mueve ese paso el resultado
  lee | el efecto directo, más lo que el programa mueve el paso intermedio multiplicado por lo que ese paso mueve el resultado.
figura: mediacion
confunde:
  - [malos, "**\"Si el programa se sorteó, los dos caminos quedan bien estimados.\"** Es falso. Se sorteó el programa, no el paso intermedio. Controlar por algo que ocurrió después del sorteo puede introducir un sesgo nuevo."]
  - [efectos-grupo, "Ahí se compara a quiénes ayudó más. Aquí se pregunta por qué camino ayudó."]
---
## La idea
Un programa de tutorías sube las notas 8 puntos. Los alumnos con tutoría también faltan menos a clases. El cliente pregunta: "¿Subieron porque asisten más, o por la tutoría en sí?".

El **análisis de mediación** (*mediation analysis*) reparte el efecto en dos caminos. La asistencia es el **mediador**: cambia por el programa y cambia el resultado.

:::anota
$$\n{1}{8}=\n{2}{5}+\n{3}{6\times0.5}$$
1 arriba | el efecto total
2 abajo | directo: por la tutoría en sí
3 arriba | indirecto: 6 días más de clase, medio punto por día
:::

- $a$ | **El efecto del programa en el mediador.** Con sorteo, se estima bien. | $6$ días
- $b$ | **El efecto del mediador en el resultado,** con el programa fijo. | $0.5$ puntos por día
- $c$ | **El efecto directo.** | $5$ puntos

**La parte difícil es $b$.** Nadie sorteó cuántos días asiste cada alumno. Los que asisten más pueden ser también los más motivados, y la motivación sube la nota por su cuenta. Entonces $b$ sale demasiado grande, el camino indirecto se exagera y el directo se achica.

El supuesto se llama **ignorabilidad secuencial** (*sequential ignorability*) y tiene dos partes. Que el programa sea como sorteado. Y que, entre alumnos con el mismo programa y las mismas características medidas, la asistencia también sea como sorteada. La segunda parte no se cumple solo porque hubo un sorteo.

## Un ejemplo resuelto
Con los datos de arriba, supón que la motivación, que no se midió, infla $b$ en 0.4. La regresión da $b=0.9$:

| | Verdadero | Lo que sale |
|---|---|---|
| Efecto total | 8 | 8 |
| Indirecto | $6\cdot0.5=3$ | $6\cdot0.9=5.4$ |
| Directo | 5 | $8-5.4=2.6$ |

El efecto total está bien, porque el programa se sorteó. Con el reparto equivocado, el cliente podría cambiar las tutorías por un premio a la asistencia y obtener mucho menos de lo prometido.

### Formas de responder mejor a la pregunta
1. **Informar el efecto en el paso intermedio** como un resultado más: "la asistencia subió 6 días". Es una comparación sorteada.
1. **Sortear también el camino.** Un grupo con tutoría, otro con premio a la asistencia y otro sin nada. Ve [[varias-versiones|varias versiones de un programa]].
1. **Calcular la sensibilidad.** Se repite el reparto suponiendo factores no medidos de distinta fuerza, y se informa con cuál el camino indirecto llega a cero.

## Problemas
### Efecto indirecto
Un programa aumenta las horas de estudio en 4 por semana. Cada hora sube la nota 1.5 puntos. El efecto total es 10. ¿Cuánto es el efecto **directo**?
:::respuesta 4
Correcto. Seis puntos pasan por las horas de estudio.
:::
:::si 6
Ese es el indirecto, $4\cdot1.5$.
:::
:::si 8.5
Restaste una hora. El programa agregó cuatro.
:::
:::pista
Total menos $a\times b$.
:::
:::solución
$10-4\cdot1.5=4$ puntos.
:::
### Parte que pasa por el mediador
El efecto total es 8 y el indirecto, 3. ¿Qué porcentaje del efecto pasa por el mediador?
:::respuesta 37.5 %
Correcto.
:::
:::si 60
Dividiste entre el efecto directo. La base es el total.
:::
:::pista
$3/8$.
:::
:::solución
$3/8=0.375$. Este porcentaje se interpreta mal cuando los dos caminos van en sentidos contrarios: con un directo de $-2$ y un indirecto de 3, saldría 300 %.
:::
### Sentido del sesgo
Los alumnos más motivados asisten más y sacan mejores notas. No se midió la motivación. ¿Qué le pasa al efecto directo estimado?
:::opciones
- Sale menor que el verdadero :: Correcto. El camino indirecto se lleva parte de lo que hizo la motivación, y el directo es lo que sobra.
- Sale mayor que el verdadero :: El indirecto sale mayor. Como el total está fijo, el directo baja.
- No cambia, porque el programa se sorteó :: El sorteo protege el efecto total, no el reparto.
:::
:::pista
El total está bien. Si una parte crece, la otra...
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el programa cambia cuánto rinde el mediador,** no hay una sola división. Un día de clase puede valer más con tutoría que sin ella, y entonces hay que decir con cuál de los dos valores se calcula.
- **Con varios mediadores que se influyen entre sí** no se pueden analizar de uno en uno como si fueran independientes.
- **Si el mediador se midió después del resultado,** el orden de la flecha no se sostiene.
- **Un indirecto que no se distingue de cero** no prueba que el camino no exista. Suele necesitar mucha más muestra que el efecto total.
- **Con varias cosas en medio** se usan las [[modelo-estructural|ecuaciones estructurales]], con los mismos supuestos.
- **No se conoce el efecto total.** A veces el paso intermedio sirve para calcularlo: [[puerta-delantera]].

## En R
```r
set.seed(4)
n <- 5000; prog <- rbinom(n, 1, 0.5); motiv <- rnorm(n)
dias <- 150 + 6 * prog + 4 * motiv + rnorm(n, 0, 6)
nota <- 5 * prog + 0.5 * dias + 5 * motiv + rnorm(n, 0, 8)
coef(lm(nota ~ prog))["prog"]                       # total: cerca de 8
coef(lm(nota ~ prog + dias))[c("prog", "dias")]     # sin motivación: b sale cerca de 0.9
coef(lm(nota ~ prog + dias + motiv))[c("prog", "dias")]   # con ella: 5 y 0.5
# library(mediation) calcula los dos efectos, sus intervalos y la sensibilidad
```

## Para el informe
:::anota
"Las tutorías subieron la nota 8 puntos y la asistencia, 6 días. {1:Parte del efecto pudo llegar por la asistencia}. {2:El estudio no permite decir cuánta con la misma confianza}, porque la asistencia no se sorteó."
1 arriba | lo que los datos sugieren
2 abajo | la diferencia entre lo sorteado y lo supuesto
:::

## Dónde leerlo
- La presentación de Kosuke Imai sobre mecanismos causales explica los dos supuestos y la sensibilidad, en inglés. Se puede buscar como "Imai causal mechanisms". El artículo central es Imai, Keele y Tingley, 2010, "A general approach to causal mediation analysis", que no se leyó completo.
