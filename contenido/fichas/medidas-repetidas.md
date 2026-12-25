---
en: repeated measures ANOVA, sphericity
simbolos: []
alias: [anova de medidas repetidas, medidas repetidas, repeated measures ANOVA, esfericidad, sphericity, Greenhouse-Geisser, Mauchly, diseño intrasujeto]
preguntas: ["Medí tres veces a las mismas personas. ¿Qué prueba uso?", "¿Qué es la esfericidad?"]
respuesta: "Si se mide varias veces a las mismas personas, se quita primero lo que cada una tiene de propio. El cambio entre momentos se ve con muchos menos casos."
formula: |
  $$F=\n{1}{3.6}\;\to\;\n{2}{9.6}$$
  1 arriba | como si fueran 12 personas distintas
  2 abajo | al quitar lo propio de cada una
  lee | la F pasa de tres punto seis a nueve punto seis.
figura: medidas-repetidas
confunde:
  - [anova, "Ese supone personas distintas en cada grupo. Con las mismas, las diferencias entre personas quedan en el ruido y tapan el cambio."]
  - [multinivel, "Es la versión general. Admite que falten mediciones, momentos distintos para cada persona y controles. Si hay dudas, se usa ese."]
---
## La idea
Con dos mediciones se restan y listo: [[pareadas]]. Con tres o más, la idea es la misma. **Unas personas puntúan siempre alto y otras siempre bajo.** Esa diferencia no tiene que ver con el tiempo, y se puede sacar de la cuenta.

La variación total se parte en tres:
:::anota
$$\n{1}{72}=\n{2}{32}+\n{3}{30}+10$$
1 arriba | toda la variación
2 abajo | entre los momentos: lo que interesa
3 arriba | entre las personas: se aparta
:::
Los 10 que quedan son el ruido. Contra él se compara el cambio.

**La esfericidad** es el supuesto propio de esta prueba: que el cambio de un momento a otro varíe lo mismo entre cualquier par de momentos. Suele fallar, porque dos mediciones cercanas en el tiempo se parecen más que dos lejanas. Si falla, da demasiadas falsas alarmas. La corrección de Greenhouse-Geisser baja los grados de libertad para compensarlo.

**Hoy se prefiere un modelo con un punto de partida por persona.** Da lo mismo cuando los datos están completos, y no bota a quien faltó una vez.

## Un ejemplo resuelto
Cuatro alumnos rinden una prueba en tres momentos. Son datos inventados:

| Alumno | Marzo | Julio | Noviembre | Promedio |
|:--|--:|--:|--:|--:|
| Ana | 4 | 6 | 8 | 6 |
| Beto | 6 | 7 | 11 | 8 |
| Carla | 2 | 5 | 8 | 5 |
| Dante | 8 | 10 | 9 | 9 |
| Promedio | 5 | 7 | 9 | 7 |

- **Momentos:** $4\,(2^2+0^2+2^2)=32$, con 2 grados de libertad.
- **Personas:** $3\,(1^2+1^2+2^2+2^2)=30$.
- **Ruido:** $72-32-30=10$, con 6 grados de libertad.

:::anota
$$F=\frac{\n{1}{32/2}}{\n{2}{10/6}}=9.6$$
1 arriba | lo que cambia entre momentos
2 abajo | el ruido que queda
:::
Da $p=0.01$. **Con la cuenta común,** las diferencias entre alumnos se quedan en el ruido: $F=16/(40/9)=3.6$ y $p=0.07$.

## Problemas
### Ruido que queda
La variación total es 200. Entre momentos hay 60 y entre personas, 110. ¿Cuánto queda como ruido?
:::respuesta 30 0.2
Correcto.
:::
:::si 140
Falta quitar lo que separa a las personas.
:::
:::si 90
Quitaste a las personas y dejaste el cambio que interesa.
:::
:::pista
Total menos momentos menos personas.
:::
:::solución
$200-60-110=30$.
:::
### Grados de libertad del ruido
Se mide a 15 personas en 4 momentos. ¿Cuántos grados de libertad tiene el ruido?
:::respuesta 42 0
Correcto.
:::
:::si 56
Ese es el de la cuenta común, $60-4$. Aquí se restan también las personas.
:::
:::si 60
Esas son todas las mediciones.
:::
:::pista
$(15-1)(4-1)$.
:::
:::solución
$14\cdot3=42$.
:::
### Alguien faltó una vez
De 80 personas, 25 faltaron a alguna de las cuatro mediciones. ¿Qué conviene?
:::opciones
- Un modelo multinivel con todas las mediciones :: Correcto. Usa lo que dio cada persona, aunque no esté completa.
- El análisis de medidas repetidas con las 55 completas :: Pierde datos, y las completas pueden ser distintas.
- Repetir el último valor de quien faltó :: Inventa que no cambió.
:::
:::pista
¿Qué hace la prueba clásica con una fila incompleta?
:::
:::solución
La prueba clásica elimina a quien le falte un solo dato. El modelo supone algo más suave: que faltar se explica por lo que sí se observó. Ver [[perdidos]].
:::

## Cuándo no vale
- **Con datos incompletos** o momentos distintos por persona, se usa [[multinivel]].
- **Sin grupo de comparación,** un cambio en el tiempo no dice qué lo causó: pudo ser la edad, el año o la costumbre de rendir la prueba.
- **Si las personas además están en aulas,** faltan dos niveles.
- **Una F significativa no dice entre qué momentos.** Se comparan de a dos con corrección: [[comparar-grupos]].
- **Con respuestas en orden** está [[friedman]].

## En R
```r
d <- data.frame(alumno = factor(rep(1:4, 3)), momento = factor(rep(1:3, each = 4)),
                nota = c(4, 6, 2, 8, 6, 7, 5, 10, 8, 11, 8, 9))
summary(aov(nota ~ momento + Error(alumno), d))     # F = 9.6, p = 0.013
summary(aov(nota ~ momento, d))                     # F = 3.6, p = 0.071
# lme4::lmer(nota ~ momento + (1 | alumno), d) admite datos incompletos
```

## Para el informe
"La nota subió de 5 a 9 puntos entre marzo y noviembre (medidas repetidas, F = 9.6, p = 0.01). No hubo grupo de comparación."

## Dónde leerlo
Howell compara la prueba clásica con <a href="https://uvm.edu/~statdhtx/StatPages/Mixed-Models-Repeated/Mixed-Models-for-Repeated-Measures1.html" target="_blank" rel="noreferrer">los modelos mixtos</a>: con datos incompletos, la primera se queda con 17 de 24 personas y el segundo las usa todas. En inglés.
