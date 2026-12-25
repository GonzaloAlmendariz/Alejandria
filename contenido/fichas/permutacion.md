---
en: permutation test
simbolos: ["(b + 1)/(B + 1)"]
alias: [prueba de permutación, prueba de aleatorización, permutaciones, prueba por simulación, barajar los grupos]
preguntas: ["¿Puedo sacar un valor p sin fórmulas?", "¿Qué se baraja si hay aulas completas?"]
respuesta: "Una prueba de permutación baraja quién está en cada grupo muchas veces. Así se ve qué diferencias produce el azar solo, sin suponer una forma para los datos."
formula: |
  $$p=\frac{\n{1}{b}+1}{\n{2}{B}+1}$$
  1 arriba | barajadas tan extremas como lo observado
  2 abajo | barajadas hechas
  lee | el valor p es el número de barajadas tan extremas como lo observado, más una, entre el total de barajadas, más una.
figura: permutacion
confunde:
  - [boot-no, "**\"Permutar y remuestrear es lo mismo.\"** Es falso. Al permutar se reparten las etiquetas de grupo entre los mismos datos, para ver qué hace el azar si no hay diferencia. El bootstrap repite casos con reposición, para saber cuánto varía una estimación."]
  - [valor-p, "Es el mismo valor p, calculado al contar en lugar de usar una curva."]
---
## La idea
Si el grupo no influye en el resultado, las etiquetas "con programa" y "sin programa" podrían haber caído de otro modo y los datos serían los mismos. Se toman esos datos, se reparten las etiquetas al azar y se vuelve a calcular la diferencia. Después de miles de repartos se ve cuánto se separan los grupos por azar.

Tiene tres ventajas:

- **No supone una forma.** Vale con pocos casos y datos asimétricos.
- **Sirve para cualquier medida.** La diferencia de medianas, de percentiles o de desigualdad se prueban igual.
- **Se explica sin fórmulas,** lo que ayuda frente a un cliente.

La decisión importante es **qué se baraja.** Se baraja lo mismo que pudo asignarse al azar:

| Diseño | Se baraja |
|:--|:--|
| Dos grupos de personas | las etiquetas entre las personas |
| Antes y después | el signo del cambio de cada persona |
| Aulas completas con programa | las etiquetas entre las aulas |
| Sorteo dentro de cada distrito | las etiquetas dentro de cada distrito |

El 1 que se suma arriba y abajo cuenta el reparto que ocurrió de verdad. Con él, el valor p nunca es cero.

## Un ejemplo resuelto
Tres parcelas con semilla nueva rinden 9, 12 y 15. Tres con la usual, 5, 7 y 10. La diferencia de promedios es 4.67.

Hay $\binom63=20$ maneras de elegir cuáles tres llevan la semilla nueva. La diferencia es así de grande o mayor en dos: la observada y la que toma 10, 12 y 15.
:::anota
$$\frac{\n{1}{2}}{\n{2}{20}}=0.10$$
1 arriba | repartos tan favorables como el observado
2 abajo | todos los repartos
:::

Hacia los dos lados es $4/20=0.20$. Con seis parcelas se pueden contar todos los repartos. Con cien se toman unos miles al azar.

## Problemas
### Menor valor posible
Se asigna un programa a 4 de 8 comunidades. ¿Cuál es el menor valor p que puede dar una prueba de permutación hacia un solo lado?
:::respuesta 0.014
Correcto.
:::
:::si 0.05
Ese es el corte usual, no el mínimo.
:::
:::si 0.125
Contaste comunidades. Se cuentan repartos.
:::
:::pista
¿Cuántos repartos de 4 entre 8 hay?
:::
:::solución
$1/\binom84=1/70=0.014$. Con 3 de 6 comunidades sería 0.05: ningún resultado podría ser convincente. Conviene calcularlo antes de hacer el estudio.
:::
### Valor p de una simulación
En 9999 barajadas, 179 dieron una diferencia tan grande como la observada. ¿Cuál es el valor p?
:::respuesta 0.018
Correcto.
:::
:::si 0.98
Esa es la parte que no llegó. El valor p cuenta las que sí.
:::
:::pista
Suma uno arriba y uno abajo.
:::
:::solución
$(179+1)/(9999+1)=0.018$.
:::
### Aulas completas
Un programa se asignó a 10 de 20 aulas, con 30 alumnos cada una. ¿Qué se baraja?
:::opciones
- Las 20 aulas :: Correcto. El azar repartió aulas, y los alumnos de una misma aula siempre van juntos.
- Los 600 alumnos :: Rompe las aulas y trata a los alumnos como independientes. El valor p sale demasiado chico.
- Los alumnos dentro de cada aula :: Dentro de un aula todos tienen la misma etiqueta. Barajarlos no cambia nada.
:::
:::pista
¿Qué unidad entró en el sorteo?
:::
:::solución
Se barajan las etiquetas entre las 20 aulas. Hay 184 756 repartos posibles. Es la versión por permutación de los [[agrupados|errores por conglomerado]].
:::

## Cuándo no vale
- **Prueba que los grupos sean iguales en todo,** no solo en el promedio. Si varían distinto, puede rechazar por eso. Usar la $t$ de Welch como medida, en lugar de la diferencia sola, lo corrige en buena parte.
- **No da el intervalo directamente.** Se puede obtener al probar muchos valores, con más trabajo.
- **Con muy pocas unidades** hay pocos repartos, y ningún resultado puede ser concluyente.
- **En una encuesta con pesos,** las etiquetas no se pueden intercambiar sin más.
- **Con vínculos entre personas** se barajan las personas y no los vínculos: [[prueba-red]].

## En R
```r
y <- c(9, 12, 15, 5, 7, 10)
r <- combn(6, 3, function(i) mean(y[i]) - mean(y[-i]))
mean(r >= 4.66); mean(abs(r) >= 4.66)          # 0.10 y 0.20
set.seed(1)                                     # con muchos casos, al azar
s <- replicate(9999, { i <- sample(6, 3); mean(y[i]) - mean(y[-i]) })
(sum(s >= 4.66) + 1) / 10000                    # cerca de 0.10
```

## Para el informe
"La diferencia entre las aulas con programa y sin él se comparó con 9999 repartos al azar de las 20 aulas. Solo 179 dieron una diferencia igual o mayor ($p=0.018$)."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inference-two-means" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 20, en inglés: la comparación de dos promedios empieza con una prueba que baraja los grupos.
