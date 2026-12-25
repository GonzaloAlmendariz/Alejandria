---
en: Washington Group short set
simbolos: [d]
alias: [discapacidad, Grupo de Washington, dificultades funcionales, lista corta, limitación permanente, Washington Group, disability]
preguntas: ["¿Cómo pregunto por discapacidad?", "¿Por qué una encuesta da 10 % y otra 37 %?", "¿Qué corte uso con el Grupo de Washington?"]
respuesta: "Son seis preguntas sobre cuánta dificultad tiene la persona para ver, oír, caminar, recordar, cuidarse y comunicarse. El porcentaje depende de qué grado de dificultad se cuenta."
formula: |
  $$D=1\ \text{ si }\ \n{1}{\max(d_1,\dots,d_6)}\ge\n{2}{3}$$
  1 abajo | la dificultad mayor de las seis
  2 arriba | desde "mucha dificultad"
  lee | se cuenta a la persona si en alguna de las seis tiene mucha dificultad o no puede hacerlo.
figura: discapacidad
confunde:
  - [redaccion, "**\"Pregunto si tiene alguna discapacidad y listo.\"** Es falso. Mucha gente mayor que no ve bien contesta que no: para ella es la edad. Las seis preguntas no usan esa palabra, y por eso encuentran a más personas."]
---
## La idea
Las preguntas empiezan igual: "¿Tiene dificultad para...?". Son seis: **ver**, aunque use lentes; **oír**, aunque use audífono; **caminar o subir gradas**; **recordar o concentrarse**; **cuidarse**, como bañarse o vestirse; y **comunicarse** en su lengua.

Las respuestas tienen cuatro grados:

| Grado | Respuesta |
|--:|:--|
| 1 | No, ninguna dificultad |
| 2 | Sí, alguna dificultad |
| 3 | Sí, mucha dificultad |
| 4 | No puede hacerlo |

**El corte recomendado es el 3 en al menos una.** Lo propone el Grupo de Washington, que armó las preguntas para que los países se puedan comparar.

**Mover el corte lo cambia todo.** Un estudio en Estados Unidos, con unas 18 000 personas adultas y cinco de las seis preguntas, encontró:

| Quiénes se cuentan | De la muestra |
|:--|--:|
| Mucha dificultad o no puede | 9.7 % |
| Alguna dificultad o más | 36.7 % |

Por eso conviene mostrar **tres grupos**: sin dificultad, con alguna, y con mucha o que no pueden.

## Un ejemplo resuelto
Son datos inventados. Se entrevista a 1200 personas. En 756 la respuesta mayor es "ninguna"; en 324, "alguna"; en 96, "mucha", y en 24, "no puede".
:::anota
$$\frac{\n{1}{96+24}}{\n{2}{1200}}=10\,\%$$
1 arriba | grados 3 y 4
2 abajo | todas las personas entrevistadas
:::
**Son 120 personas.** Alcanza para decir el porcentaje, con un margen cercano a ±1.7 puntos en un sorteo simple. No alcanza para comparar su empleo por región: serían cinco por región. Si ese es el objetivo, se planea desde el inicio una muestra mayor, por ejemplo con [[dos-fases|dos fases]].

## Problemas
### Porcentaje con el corte recomendado
En 200 personas, la dificultad mayor es "ninguna" en 120, "alguna" en 60, "mucha" en 15 y "no puede" en 5. ¿Qué porcentaje se cuenta con el corte recomendado?
:::respuesta 10 %
Correcto.
:::
:::si 40
Incluiste "alguna dificultad". Es otro corte, y da cuatro veces más.
:::
:::si 7.5
Contaste solo "mucha". Falta quien no puede hacerlo.
:::
:::pista
El corte es 3 o más.
:::
:::solución
$$\frac{15+5}{200}=10\,\%$$
:::
### Comparación de dos encuestas
La encuesta de una provincia da 9 % y la de la vecina, 34 %. Las dos usaron las seis preguntas. ¿Qué revisas primero?
:::opciones
- Desde qué grado contó cada una :: Correcto. Esa diferencia es la que se espera entre contar desde "mucha" y contar desde "alguna".
- El tamaño de las muestras :: El azar no explica 25 puntos en encuestas de tamaño normal.
- Si la segunda provincia tiene un hospital de rehabilitación :: Podría pesar un poco. Antes se descarta lo que explica casi todo.
:::
:::pista
Mira la tabla con 9.7 y 36.7 %.
:::
:::solución
La primera. Con las bases se recalculan las dos con el mismo corte.
:::

## Cuándo no vale
- **No cubre todo.** No pregunta por ansiedad, depresión ni dolor. Hay una lista más larga para eso.
- **No cuenta diagnósticos.** Identifica a quienes tienen más riesgo de quedar excluidos por una dificultad para lo básico.
- **No es para niños pequeños.** Para ellos hay otro módulo, que contesta la madre o quien los cuida.
- **No decide quién recibe una pensión.** Eso pide una evaluación de cada persona.
- **Que conteste otro por ella** cambia la respuesta. Se entrevista a la propia persona, con apoyo si lo necesita.
- **Agregar la palabra "discapacidad"** en la introducción baja las respuestas. Se dice "las siguientes preguntas son sobre dificultades para hacer algunas actividades".
- **La encuesta de hogares deja fuera** a quien vive en una institución.

## En R
```r
set.seed(50)
d <- matrix(sample(1:4, 1200 * 6, TRUE, c(.93, .055, .012, .003)), 1200)
peor <- apply(d, 1, max)                          # la dificultad mayor de cada persona
round(100 * prop.table(table(factor(peor, 1:4))), 1)
round(100 * c(recomendado = mean(peor >= 3), alguna = mean(peor >= 2)), 1)
```

## Para el informe
:::anota
"El {1:10 % de las personas tiene mucha dificultad o no puede realizar al menos una de seis actividades}, según las preguntas del Grupo de Washington. {2:Otro 27 % tiene alguna dificultad}."
1 arriba | la definición, dentro de la frase
2 abajo | el grupo que otro corte incluiría
:::

## Dónde leerlo
- <a href="https://stacks.cdc.gov/view/cdc/107202/cdc_107202_DS1.pdf" target="_blank" rel="noreferrer">Informe 161 de estadísticas de salud de Estados Unidos (2021)</a>, abierto y en inglés. De ahí salen los porcentajes por corte.
- <a href="https://www.whaikaha.govt.nz/resources/disability-data-and-insights/an-explanation-of-the-washington-group-short-set-of-questions-on-disability" target="_blank" rel="noreferrer">Ministerio de Personas con Discapacidad de Nueva Zelanda</a>, en inglés. Explica qué miden las preguntas y qué no.
- <a href="https://researchonline.lshtm.ac.uk/id/eprint/4673799" target="_blank" rel="noreferrer">Un estudio sobre qué corte usar</a>, en inglés. Recomienda los tres grupos.
