---
en: average marginal effect, average comparison
simbolos: []
alias: [efecto marginal promedio, efecto marginal en la media, marginaleffects, comparación promedio, predicción ajustada, probabilidades predichas, AME, MEM, g-computation]
preguntas: ["¿Cómo cuento una regresión logística en puntos porcentuales?", "¿Qué efecto reporto si no es igual para todos?"]
respuesta: "Se predice dos veces a cada persona, con y sin el programa, y se promedian las restas. El resultado se lee en puntos, sin saber de momios."
formula: |
  $$\frac{\n{1}{13}+\n{2}{23}+6}{3}=\n{3}{14}$$
  1 arriba | puntos que sube la primera persona
  2 abajo | puntos que sube la segunda
  3 arriba | lo que sube el promedio, en puntos
  lee | trece más veintitrés más seis, entre tres, da catorce puntos.
figura: efecto-promedio
confunde:
  - [si-no, "Ahí está el modelo y su coeficiente. Aquí, cómo pasar de ese coeficiente a un número que se pueda contar."]
  - [emd, "El efecto mínimo detectable se calcula antes del estudio. Este sale de un modelo ya estimado."]
---
## La idea
En una logística, el mismo coeficiente mueve distinto a cada persona. A quien ya iba a votar casi seguro no se le puede subir mucho. A quien estaba en duda, sí.

**La receta** sirve con cualquier modelo, no solo la logística:
1. A cada persona de la base se le calcula la probabilidad **con** la visita, dejando lo demás como está.
1. Se calcula otra vez, **sin** la visita.
1. Se restan las dos.
1. Se promedian las restas de todas las personas.

**No es lo mismo que la persona promedio.** Hay quien calcula el efecto para alguien con todas las variables en su promedio. Esa persona puede no existir: nadie es 52 % mujer. Y su efecto puede estar lejos del promedio de los efectos.

**Tres cosas que se pueden pedir a un modelo:**
| Qué se pide | Qué contesta |
|:--|:--|
| Una predicción | ¿Qué probabilidad tiene alguien así? |
| Una comparación | ¿Cuánto cambia si pasa de no a sí? |
| Una pendiente | ¿Cuánto cambia si la edad sube un poco? |

Las tres se calculan persona por persona y después se promedian, para todos o para un grupo.

## Un ejemplo resuelto
Una visita a la casa para animar a votar. El modelo dice que la visita suma 1 al logaritmo de los momios. Son tres vecinos con distinta probabilidad de votar, datos inventados.

| Vecino | Sin visita | Con visita | Efecto en puntos |
|:--|--:|--:|--:|
| Rosa | 10 % | 23.2 % | 13.2 |
| Luis | 50 % | 73.1 % | 23.1 |
| Elena | 90 % | 96.1 % | 6.1 |
| Promedio | 50 % | 64.1 % | **14.1** |

:::anota
$$\n{1}{64.1}-\n{2}{50}=\n{3}{14.1}$$
1 arriba | promedio si todos reciben la visita
2 abajo | promedio si nadie la recibe
3 arriba | efecto promedio, en puntos
:::

El vecino "promedio" tiene 50 %, como Luis. Su efecto es 23.1 puntos, mucho más que el promedio de los tres. **Con esa cifra se prometería casi el doble de votos.**

## Problemas
### Promedio de cuatro personas
El efecto de un taller en la probabilidad de conseguir trabajo es de 2, 8, 12 y 6 puntos en cuatro personas. ¿Cuál es el efecto promedio, en puntos?
:::respuesta 7 0.05
Correcto.
:::
:::si 12
Ese es el mayor de los cuatro.
:::
:::si 28
Falta dividir entre las cuatro personas.
:::
:::pista
Suma los cuatro y divide entre cuatro.
:::
:::solución
$(2+8+12+6)/4=28/4=7$ puntos.
:::
### Efecto en un grupo
Un modelo da estas probabilidades de terminar el colegio. Con beca: 0.90 y 0.70. Sin beca: 0.80 y 0.40. Son dos estudiantes rurales. ¿Cuál es el efecto promedio de la beca entre ellos, en puntos?
:::respuesta 20 0.1
Correcto.
:::
:::si 30
Ese es el efecto en el segundo. Falta promediarlo con el primero.
:::
:::si 80
Ese es el promedio con beca. Falta restar el promedio sin beca.
:::
:::pista
Los efectos son 10 y 30 puntos.
:::
:::solución
$(10+30)/2=20$. Da lo mismo restar los promedios: $80-60=20$.
:::
### Qué se promedia
Un modelo tiene edad, sexo y región. Un informe dice: "el efecto se calculó en la media de todas las variables". ¿Qué problema puede tener?
:::opciones
- Describe a una persona que quizá no existe :: Correcto. Nadie tiene medio sexo ni un quinto de cada región, y su efecto puede ser distinto del promedio.
- Ninguno, es el efecto promedio :: Es el efecto en el promedio. El promedio de los efectos es otro número.
- Falta el valor p :: Puede faltar, pero el problema está en a quién describe el número.
:::
:::pista
¿Quién es 52 % mujer?
:::
:::solución
Conviene calcular el efecto en cada persona de la base y promediar. Si interesa alguien en particular, se describe: "una mujer de 40 años de zona rural".
:::

## Cuándo no vale
- **Un efecto promedio puede tapar dos contrarios.** Si a la mitad le sube y a la otra le baja, el promedio es cero. Mira también los grupos.
- **La base tiene que parecerse a la población.** Si no, se promedia con los pesos de la encuesta.
- **Restar dos predicciones no lo vuelve causal.** Es causal solo si el modelo lo era: [[causas]].
- **El error estándar no es el del coeficiente.** Lo calculan los programas con el [[delta|método delta]] o repitiendo la muestra.
- **Si interesa la forma completa y no un número,** se dibuja: [[efecto-en-modelo]].

## En R
```r
p0 <- c(0.1, 0.5, 0.9); p1 <- plogis(qlogis(p0) + 1)
round(100 * (p1 - p0), 1)                            # 13.2, 23.1 y 6.1
100 * mean(p1 - p0)                                  # 14.1
# con un modelo ya estimado, m, y la variable visita:
# library(marginaleffects); avg_comparisons(m, variables = "visita")
```

## Para el informe
"La visita aumenta la probabilidad de votar en 14 puntos en promedio. El aumento es mayor entre quienes estaban en duda y menor entre quienes ya votaban casi siempre."

## Dónde leerlo
<a href="https://marginaleffects.com/chapters/framework.html" target="_blank" rel="noreferrer">Model to Meaning</a>, de Vincent Arel-Bundock, está abierto y es la mejor guía para sacar respuestas de un modelo. Trae código en R y Python. En inglés.
