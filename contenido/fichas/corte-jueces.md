---
en: Angoff method
simbolos: []
alias: [método de Angoff, Angoff, nota aprobatoria, puntaje de aprobación, nivel satisfactorio, establecer un corte, cut score, standard setting, puntos de corte con especialistas, método bookmark, niveles de logro]
preguntas: ["¿Quién decide con cuánto se aprueba?", "¿Por qué la nota mínima no es siempre 11?"]
respuesta: "Un grupo de especialistas imagina a quien apenas aprueba y estima, pregunta por pregunta, si la acertaría. La suma de esas probabilidades es el corte."
confunde:
  - [punto-corte, "Allí el corte se elige con datos de quién tiene el problema. Aquí no hay una respuesta conocida: es un juicio."]
  - [corte-grupos, "Allí los especialistas juzgan a los alumnos. Aquí, las preguntas."]
---
## La idea
No hay fórmula que diga cuánto hay que saber para aprobar. Es una decisión, y lo que se puede pedir es que se tome con orden.

**El método de Angoff:**
1. Se reúne a personas que conocen el tema y a los alumnos.
1. Se describe a **quien está justo en el límite:** qué sabe y qué todavía no.
1. Cada especialista mira cada pregunta y responde: de cien alumnos así, ¿cuántos la acertarían?
1. Se suman las probabilidades de cada especialista. Es el puntaje que tendría ese alumno.
1. Se promedia entre especialistas, se comentan las diferencias y se repite.

**Otro método ordena las preguntas** de la más fácil a la más difícil, y cada especialista pone una marca donde el alumno del límite ya no llegaría. Se llama Bookmark, "marcapáginas".

**Antes de cerrar se mira qué pasaría.** Si con ese corte aprueba el 4 %, el grupo puede haber imaginado a un alumno que no existe. Ver los datos no reemplaza el juicio, y lo pone a prueba.

## Un ejemplo resuelto
Cinco preguntas y tres especialistas. Son datos inventados.

| Pregunta | Rosa | Iván | Celia |
|:--|--:|--:|--:|
| 1 | 0.95 | 0.90 | 0.95 |
| 2 | 0.80 | 0.70 | 0.85 |
| 3 | 0.60 | 0.50 | 0.70 |
| 4 | 0.50 | 0.40 | 0.60 |
| 5 | 0.35 | 0.30 | 0.50 |
| **Suma** | **3.2** | **2.8** | **3.6** |

:::anota
$$\frac{\n{1}{3.2+2.8+3.6}}{\n{2}{3}}=3.2$$
1 arriba | el puntaje del límite, según cada uno
2 abajo | especialistas
:::

El corte es 3.2 de 5. Como nadie saca 3.2, aprueba quien tiene 4 o más.

**Cuánto depende del grupo.** Las tres sumas tienen una desviación de 0.4. El error estándar del promedio es $0.4/\sqrt3=0.23$. Con otro grupo parecido el corte sería otro, y conviene decirlo.

## Problemas
### Puntaje de un especialista
Una especialista estima estas probabilidades para el alumno del límite en seis preguntas: 0.9, 0.8, 0.6, 0.6, 0.4 y 0.3. ¿Qué corte propone?
:::respuesta 3.6 0.01 puntos
Correcto. Es 60 % de la prueba.
:::
:::si 0.6
Ese es el promedio por pregunta. El corte está en puntos.
:::
:::pista
Se suman.
:::
:::solución
$0.9+0.8+0.6+0.6+0.4+0.3=3.6$. Es la cantidad de aciertos que se espera de ese alumno.
:::
### Error del corte
Doce especialistas proponen cortes con una desviación de 3 puntos entre ellos. ¿Cuál es el error estándar del corte promedio?
:::respuesta 0.87 0.01 puntos
Correcto.
:::
:::si 0.25
Se divide entre la raíz del número de especialistas.
:::
:::pista
$3/\sqrt{12}$.
:::
:::solución
$3/3.46=0.87$. Con 95 % de confianza, otro grupo parecido daría un corte a menos de 2 puntos, más o menos.
:::
### Alumno que se imagina
¿En quién deben pensar los especialistas al juzgar cada pregunta?
:::opciones
- En quien sabe apenas lo necesario para aprobar :: Correcto. El corte es el puntaje que se espera de esa persona.
- En el alumno promedio del país :: Daría el puntaje promedio, y con él aprobaría la mitad, sepa lo que sepa.
- En un buen alumno :: El corte saldría tan alto que reprobaría gente que sabe lo necesario.
:::
:::pista
El corte separa a dos personas casi iguales.
:::
:::solución
La parte más difícil del método es ponerse de acuerdo en cómo es ese alumno. Conviene escribirlo antes de ver las preguntas.
:::

## Cuándo no vale
- **El corte no es un hecho.** Dos grupos serios pueden dar cortes distintos. Se informa quiénes participaron y cómo.
- **Pocos especialistas, corte inestable.** Se recomiendan de 10 a 15.
- **Cambiar el corte cambia el resultado sin que nadie aprenda.** Al comparar años se usa el mismo corte en la misma escala: [[equiparar]].
- **Cerca del corte hay errores en los dos sentidos:** [[error-corte]].

## En R
```r
j <- cbind(Rosa = c(.95, .80, .60, .50, .35), Ivan = c(.90, .70, .50, .40, .30), Celia = c(.95, .85, .70, .60, .50))
s <- colSums(j); s                    # 3.2, 2.8 y 3.6
mean(s); sd(s) / sqrt(3)              # 3.2 y 0.23
```

## Para el informe
"El corte de 18 de 30 lo fijaron doce docentes con el método de Angoff, en dos rondas. El error estándar es 0.9 puntos. Con ese corte aprueba el 46 %."

## Dónde leerlo
El <a href="https://www.ets.org/Media/Research/pdf/Cut_Scores_Primer.pdf" target="_blank" rel="noreferrer">manual del ETS sobre cortes</a>, de Zieky y Perie, compara los métodos sin fórmulas y habla también de cuánto cuesta reunir a los especialistas. En inglés.
