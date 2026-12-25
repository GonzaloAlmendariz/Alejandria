---
en: growth curve model, random slopes, longitudinal data
simbolos: []
alias: [curva de crecimiento, modelo de crecimiento, growth curve, pendiente aleatoria, random slope, datos longitudinales, medidas repetidas, seguimiento de personas en el tiempo, trayectoria]
preguntas: ["Seguí a los mismos alumnos tres años. ¿Cómo analizo su avance?", "¿Se está cerrando la brecha entre los alumnos?"]
respuesta: "A cada persona se le ajusta su propia recta en el tiempo. El modelo dice dónde empieza el promedio, cuánto avanza y cuánto se separan unas de otras."
formula: |
  $$\n{1}{40}+\n{2}{6}\cdot\n{3}{5}=70$$
  1 arriba | dónde empezó esta alumna
  2 abajo | puntos que avanza por año
  3 arriba | años que pasaron
  lee | cuarenta más seis por cinco da setenta.
figura: trayectorias
confunde:
  - [panel, "**\"Cada persona tiene su propio punto de partida, así que son efectos fijos.\"** Esos borran el punto de partida. Aquí se quiere describir, junto con el avance."]
  - [edad-cohorte, "Ahí se comparan personas de distinta edad en un momento. Aquí, las mismas personas a lo largo del tiempo."]
---
## La idea
Con varias mediciones de la misma persona se puede dibujar su recta. Tiene dos números: **dónde empieza** y **cuánto avanza por año**. El modelo estima a la vez:

- **La recta promedio:** punto de partida y avance de todo el grupo.
- **Cuánto varían los puntos de partida** entre personas.
- **Cuánto varían los avances.**
- **Si van juntos:** si los que empiezan arriba avanzan más o menos que los demás.

:::anota
$$\text{puntaje}=\n{1}{(a+a_i)}+\n{2}{(b+b_i)}\cdot\text{año}+\n{3}{\text{ruido}}$$
1 abajo | partida: la del grupo más lo propio
2 arriba | avance: el del grupo más lo propio
3 abajo | lo que cambia de una prueba a otra
:::

**La relación entre partida y avance dice qué pasa con la brecha.** Si quienes empiezan abajo avanzan más, las rectas se juntan. Si avanzan menos, se abren.

**El año cero se elige.** Conviene que sea la primera medición: así el punto de partida es un puntaje que existió. Si se deja el año calendario, el punto de partida es el del año 0 de nuestra era.

## Un ejemplo resuelto
Tres alumnas y su puntaje de lectura. Son datos inventados y sin ruido, para ver la cuenta.

| Alumna | Al empezar | Avance por año | Después de 5 años |
|:--|--:|--:|--:|
| Ana | 40 | 6 | 70 |
| Beatriz | 50 | 5 | 75 |
| Carla | 60 | 4 | 80 |
| Promedio | 50 | 5 | 75 |

La brecha entre Carla y Ana era de 20 puntos y ahora es de 10. **La que empezó más abajo avanzó más, y las rectas se están juntando.**

:::anota
$$\n{1}{20}-\n{2}{(6-4)}\cdot5=\n{3}{10}$$
1 arriba | brecha al empezar
2 abajo | lo que Ana avanza de más cada año
3 arriba | brecha a los cinco años
:::

Con el promedio solo, 5 puntos por año, eso no se vería.

## Problemas
### Puntaje esperado
Una alumna empezó 8 puntos sobre el promedio, que era 50. El grupo avanza 5 por año y ella, 1 menos. ¿Qué puntaje se espera a los 3 años?
:::respuesta 70 0.1
Correcto.
:::
:::si 73
Usaste el avance del grupo. Ella avanza 4 por año.
:::
:::si 62
Falta sumar los 8 puntos con los que empezó arriba.
:::
:::pista
$(50+8)+(5-1)\cdot3$.
:::
:::solución
$58+12=70$.
:::
### Cuándo se juntan
Dos barrios empiezan con 30 y 48 puntos. El primero avanza 7 por año y el segundo, 4. ¿En cuántos años tendrían el mismo puntaje?
:::respuesta 6 0.05
Correcto.
:::
:::si 18
Esa es la brecha del comienzo. Falta dividirla entre lo que se acorta cada año.
:::
:::si 1.6
Sumaste los dos avances. La brecha se acorta por su diferencia.
:::
:::pista
La brecha es 18 y se acorta 3 por año.
:::
:::solución
$18/3=6$ años, si las dos rectas siguieran igual. Con solo tres años de datos, eso es una suposición.
:::
### Dos mediciones
Se midió a los alumnos solo dos veces, al empezar y al terminar el año. ¿Qué no se puede separar?
:::opciones
- El avance de cada alumno y el ruido de cada prueba :: Correcto. Con dos puntos, la recta pasa exactamente por ellos, y el ruido se confunde con avance.
- El avance promedio del grupo :: Ese sí se puede: es la resta de los dos promedios.
- El punto de partida :: Es la primera medición, con su ruido.
:::
:::pista
¿Por cuántos puntos pasa siempre una recta sin error?
:::
:::solución
Hacen falta tres mediciones o más para ver cuánto se aparta cada alumno de su recta. Con dos, además, quien sacó una nota muy baja por mala suerte parecerá avanzar mucho: [[regresion-media]].
:::

## Cuándo no vale
- **El avance no siempre es una recta.** Se dibujan primero las líneas de cada persona. Si se curvan, se agrega una curva o un quiebre.
- **Que los de abajo avancen más puede ser puro ruido.** Es la [[regresion-media|regresión a la media]]. El modelo la separa solo si hay tres mediciones o más.
- **Los que se van no son cualquiera.** El modelo usa a quienes tienen mediciones incompletas y acierta si irse depende de lo ya medido. Si se fueron por algo no medido, no: [[perdidas-panel]].
- **No extiendas la recta** más allá de los años medidos.

## En R
```r
d <- expand.grid(ano = 0:5, id = 1:3); a <- c(40, 50, 60); b <- c(6, 5, 4)
d$y <- a[d$id] + b[d$id] * d$ano
coef(lm(y ~ ano, d))                                 # 50 y 5
sapply(split(d, d$id), function(s) coef(lm(y ~ ano, s)))
# con muchas personas y ruido:
# m <- lme4::lmer(y ~ ano * programa + (ano | id), data = base)
```

## Para el informe
"Los alumnos avanzaron en promedio 5 puntos por año. Los que empezaron más abajo avanzaron más, y la brecha entre extremos se redujo de 20 a 10 puntos en cinco años."

## Dónde leerlo
<a href="https://bookdown.org/roback/bookdown-BeyondMLR/ch-lon.html" target="_blank" rel="noreferrer">Beyond Multiple Linear Regression</a>, de Roback y Legler, es un libro abierto. Su capítulo 9 sigue a cientos de colegios durante tres años, con el código en R. En inglés.
