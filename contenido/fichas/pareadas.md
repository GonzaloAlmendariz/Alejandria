---
en: paired data, paired t test, McNemar test
simbolos: ["d_i", "s_d"]
alias: [muestras pareadas, muestras relacionadas, datos pareados, prueba t pareada, prueba t para muestras relacionadas, antes y después, McNemar, prueba de McNemar]
preguntas: ["Medí a las mismas personas dos veces. ¿Qué prueba uso?", "¿Cómo comparo el antes y el después en porcentajes?"]
respuesta: "Si cada persona se mide dos veces, se resta en cada una y se trabaja con los cambios. Así desaparece lo que diferencia a una persona de otra."
formula: |
  $$t=\frac{\n{1}{\bar d}}{\n{2}{s_d}/\sqrt{\n{3}{n}}}$$
  1 arriba | el cambio promedio
  2 abajo | cuánto difieren los cambios entre personas
  3 abajo | cuántas personas, no cuántas mediciones
  lee | t es el cambio promedio, entre la desviación de los cambios repartida en la raíz de n.
figura: pareadas
confunde:
  - [dos-medias, "**\"Tengo 50 antes y 50 después: son dos grupos de 50.\"** Es falso si son las mismas personas. Tratarlas como dos grupos ignora que cada una se parece a sí misma, y suele agrandar el error varias veces."]
  - [did, "El cambio de un solo grupo incluye todo lo que pasó entre las dos mediciones. Para atribuirlo al programa hace falta un grupo de comparación."]
---
## La idea
Las personas son muy distintas entre sí. Un alumno saca 45 y otro 70, antes y después de cualquier programa. Esa diferencia no interesa y estorba. Al restar dentro de cada persona, se va:
:::anota
$$d_i=\n{1}{y_{i,\text{después}}}-\n{2}{y_{i,\text{antes}}}$$
1 arriba | la segunda medición de la persona $i$
2 abajo | la primera, de la misma persona
:::

Quedan $n$ cambios. Su promedio, su error y su intervalo se calculan como los de cualquier [[error-estandar|promedio]].

Cuánto se gana depende de la correlación $\rho$ entre las dos mediciones. Si las dos tienen la misma desviación $\sigma$:
:::anota
$$V(\bar d)=\frac{2\sigma^2\,\n{1}{(1-\rho)}}n$$
1 arriba | con $\rho=0.8$, la varianza baja a la quinta parte
:::

Con dos grupos distintos, la varianza sería $2\sigma^2/n$. Si $\rho$ fuera cero, no se ganaría nada.

**Con respuestas de sí o no** se usa la prueba de McNemar. Solo informan quienes cambiaron. Si $b$ pasaron de no a sí y $c$ de sí a no, sin cambio real los dos números serían parecidos:
:::anota
$$\chi^2=\frac{(\n{1}{b}-\n{2}{c})^2}{b+c}$$
1 arriba | empezaron a hacerlo
2 abajo | dejaron de hacerlo
:::

Se compara con una chi cuadrado de 1 grado de libertad: es raro que pase de 3.84.

## Un ejemplo resuelto
Ocho docentes rinden una prueba antes y después de un taller:

| Docente | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|
| Antes | 50 | 62 | 45 | 70 | 58 | 66 | 49 | 60 |
| Después | 54 | 65 | 50 | 71 | 63 | 70 | 50 | 65 |
| Cambio | 4 | 3 | 5 | 1 | 5 | 4 | 1 | 5 |

El cambio promedio es 3.5 y la desviación de los cambios, 1.69:
:::anota
$$\text{EE}=\frac{\n{1}{1.69}}{\sqrt8}=0.60$$
1 arriba | los cambios se parecen entre sí
:::

El intervalo es $3.5\pm2.36\cdot0.60$: de 2.1 a 4.9 puntos.

Como si fueran dos grupos, el error sería 4.3 y el intervalo iría de −5.8 a 12.8. Son los mismos números, mal usados.

## Problemas
### Ganancia por medir dos veces
Se mide a 50 personas antes y después. Las dos mediciones tienen desviación 10 y su correlación es 0.7. ¿Cuál es el error estándar del cambio promedio?
:::respuesta 1.1 0.01
Correcto.
:::
:::si 2
Ese es el de dos grupos distintos de 50. Falta el factor $1-\rho$.
:::
:::si 1.2
Esa es la varianza. Falta la raíz.
:::
:::pista
$2\sigma^2(1-\rho)/n$ y después la raíz.
:::
:::solución
$\sqrt{2\cdot100\cdot0.3/50}=\sqrt{1.2}=1.10$. Con grupos distintos sería 2.0.
:::
### Cambio en una práctica
En 200 hogares se pregunta dos veces si hierven el agua. 30 pasaron de no a sí y 12, de sí a no. ¿Cuánto vale la prueba de McNemar?
:::respuesta 7.71
Correcto. Pasa de 3.84: el cambio no parece azar.
:::
:::si 1.62
Dividiste entre los 200. Se divide solo entre quienes cambiaron.
:::
:::pista
$(b-c)^2/(b+c)$.
:::
:::solución
$(30-12)^2/(30+12)=324/42=7.71$. Los 158 que respondieron igual las dos veces no dicen hacia dónde fue el cambio.
:::
### Dos rondas de una encuesta
Una encuesta nacional entrevista a 1200 personas en marzo y a otras 1200 en junio, sorteadas de nuevo. ¿Son datos pareados?
:::opciones
- No: son personas distintas, y se comparan como dos muestras :: Correcto. No hay una resta posible por persona.
- Sí, porque es la misma pregunta en dos momentos :: Lo que hace pareado a un dato es la persona, no la pregunta.
- Sí, si las dos rondas tienen el mismo tamaño :: Tener 1200 y 1200 no junta a nadie con nadie.
:::
:::pista
¿Con quién restarías la respuesta de la primera persona de junio?
:::
:::solución
Son dos muestras independientes, y el error de la diferencia suma las dos varianzas. Si la encuesta fuera un panel, con las mismas personas, la comparación sería mucho más precisa.
:::

## Cuándo no vale
- **No demuestra que el programa sirvió.** Los docentes también pudieron mejorar por rendir la prueba dos veces. Eso pide un grupo de comparación.
- **Si se midió a quienes empezaron muy mal,** parte de la mejora aparece sola en la segunda medición. Es la [[regresion-media|regresión a la media]].
- **Si faltan segundas mediciones,** los cambios son solo de quienes siguieron. Pueden ser distintos de los que se fueron.
- **Si no se guardó un código por persona,** no se puede restar, aunque sean las mismas. Hay que preverlo en el cuestionario.
- **Con respuestas de sí o no,** la cuenta completa está en [[mcnemar]]. Con tres o más mediciones, en [[medidas-repetidas]].
- **Con tres versiones o más** por persona o por lugar, la misma idea se llama diseño en [[bloques]].

## En R
```r
antes <- c(50, 62, 45, 70, 58, 66, 49, 60)
despues <- c(54, 65, 50, 71, 63, 70, 50, 65)
t.test(despues, antes, paired = TRUE)$conf.int   # 2.09 4.91
t.test(despues, antes)$conf.int                  # -5.8 12.8
mcnemar.test(matrix(c(100, 12, 30, 58), 2), correct = FALSE)$statistic   # 7.71
```

## Para el informe
"Los ocho docentes mejoraron, 3.5 puntos en promedio (IC 95 %: 2.1 a 4.9). Como no hubo grupo de comparación, el cambio no se atribuye solo al taller."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inference-paired-means" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 21, en inglés: comparación de medias pareadas.
