---
en: standard scores, percentile rank, norms, scale scores
simbolos: ["z", "500+100z"]
alias: [puntaje z, puntaje T, percentil, baremo, normas, escala 500 100, puntaje de escala, rango percentil]
preguntas: ["¿Qué quiere decir un puntaje de 540 en una prueba?", "¿Cómo se comparan dos pruebas con distinta cantidad de preguntas?"]
respuesta: "Un puntaje suelto no dice nada. Se lo compara con un grupo: a cuántas desviaciones estándar está de su promedio, o a qué parte de ese grupo supera."
formula: |
  $$z=\frac{\n{1}{x-\bar x}}{\n{2}{s}}\qquad\n{3}{x^*=500+100z}$$
  1 arriba | la distancia al promedio del grupo
  2 abajo | medida en desviaciones estándar
  3 abajo | los mismos datos, en otra escala
  lee | zeta es el puntaje menos el promedio, entre la desviación. El puntaje de escala es 500 más 100 por zeta.
figura: puntajes
confunde:
  - [tamano-efecto, "**\"Subió 40 puntos, un 8 % más.\"** Es falso. El 500 se eligió por comodidad y no hay un cero real. Subió 0.4 desviaciones estándar."]
  - [normal, "Pasar a $z$ no vuelve normal a una variable. Cambia los números del eje, y la forma queda igual."]
---
## La idea
Una alumna acertó 24 de 40 preguntas. ¿Es bueno? Depende de lo difícil que era la prueba. Hay dos formas de dar una respuesta.

**Comparar con un grupo.** Se dice a cuántas desviaciones estándar está del promedio, o a qué parte del grupo supera. El grupo se llama **población de referencia**, y hay que nombrarlo siempre: todo el país, su región o quienes postularon.

**Comparar con un criterio.** Se dice qué sabe hacer: "resuelve problemas de dos pasos". Para eso hace falta un corte decidido por especialistas. No sale de una fórmula.

| Escala | Centro | Una desviación | Dónde se usa |
|:--|--:|--:|:--|
| $z$ | 0 | 1 | cálculos |
| T | 50 | 10 | pruebas psicológicas |
| 500 y 100 | 500 | 100 | evaluaciones de estudiantes |
| Percentil | 50 | no es fija | informes para familias |

Las tres primeras son la misma regla con otros números. El percentil, no: en el centro hay mucha gente, y pocos puntos cambian mucho el percentil. En los extremos hay que subir mucho para moverlo.

## Un ejemplo resuelto
En la población de referencia, el promedio es 20 aciertos y la desviación, 10. La alumna tiene 24:
:::anota
$$z=\frac{\n{1}{24-20}}{10}=0.4\qquad x^*=500+100\cdot0.4=\n{2}{540}$$
1 arriba | cuatro aciertos sobre el promedio
2 abajo | el mismo resultado, en otra escala
:::

Si los puntajes siguen una curva normal, supera al 66 % de la población de referencia.

**El error de medición también se pasa a la escala.** Con una fiabilidad de 0.84, el error de un puntaje es $100\sqrt{1-0.84}=40$. Su puntaje real está más o menos entre 460 y 620. Una diferencia de 20 puntos entre dos alumnos no dice nada.

## Problemas
### Puntaje de escala
Con un promedio de 30 y una desviación de 5, un alumno saca 25. ¿Cuál es su puntaje en la escala de 500 y 100?
:::respuesta 400
Correcto.
:::
:::si 600
Está debajo del promedio, no arriba.
:::
:::si 495
Restaste los 5 puntos directamente. Primero se pasan a desviaciones.
:::
:::pista
$z=-1$.
:::
:::solución
$z=(25-30)/5=-1$ y $500-100=400$.
:::
### Dos pruebas distintas
En matemática, una alumna saca 70, con promedio 60 y desviación 20. En lectura saca 65, con promedio 60 y desviación 5. ¿En cuál le fue mejor frente a los demás?
:::opciones
- En lectura :: Correcto. Está una desviación arriba. En matemática, media.
- En matemática, porque 70 es más que 65 :: Las dos pruebas no usan la misma regla.
- Igual, porque las dos tienen promedio 60 :: Falta mirar cuánto varían los demás.
:::
:::pista
$10/20$ y $5/5$.
:::
:::solución
$z$ es 0.5 en matemática y 1 en lectura.
:::
### Cambio de percentil
Un programa sube a todos 5 puntos de percentil, según un informe. ¿Qué problema hay?
:::opciones
- Los mismos 5 puntos son poco en el centro y mucho en los extremos :: Correcto. No se deben promediar ni restar percentiles. Se calcula con $z$ y al final se traduce.
- Que falta la desviación estándar de los percentiles :: No arregla que la escala sea desigual.
- Ninguno, el percentil es la escala más clara :: Es clara para una persona. Para calcular, no sirve.
:::
:::pista
¿Cuántos aciertos hacen falta para pasar del 50 al 55? ¿Y del 94 al 99?
:::
:::solución
Con una curva normal, del 50 al 55 hay 0.13 desviaciones. Del 94 al 99, 0.77: seis veces más.
:::

## Cuándo no vale
- **Con una población de referencia vieja o ajena.** Un baremo de otro país ubica mal a los alumnos.
- **Para decir si un grupo aprendió.** Todos pueden aprender y el promedio seguir en 500 si la escala se vuelve a calcular cada año. Hace falta fijarla en el primero.
- **Para comparar dos pruebas** que no miden lo mismo o que tomaron alumnos distintos.
- **Para clasificar a alguien** cerca de un corte: el error de medición puede cambiarlo de grupo.
- **Dos pruebas distintas no quedan en la misma escala** solo por usar 500 y 100. Hace falta equipararlas: [[equiparar]].

## En R
```r
x <- c(12, 18, 20, 24, 26); z <- (x - 20) / 10
500 + 100 * z                       # 420 480 500 540 560
round(pnorm(0.4), 2)                # 0.66
round(diff(qnorm(c(.50, .55, .94, .99)))[c(1, 3)], 2)   # 0.13 0.77
# scale(x) usa el promedio y la desviacion de tu propia muestra
```

## Para el informe
"El puntaje promedio fue 540, en una escala en que el promedio nacional de 2022 es 500 y la desviación, 100. El alumno promedio de esta región supera al 66 % de los alumnos del país en ese año."

## Dónde leerlo
La relación entre puntaje, dificultad y error está en la <a href="https://www.washington.edu/assessment/scanning-scoring/scoring/item-analysis/" target="_blank" rel="noreferrer">guía de la Universidad de Washington</a>, en inglés. El error de medición, en [[fiabilidad]].
