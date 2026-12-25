---
en: panel data, fixed effects, two-way fixed effects
simbolos: ["αᵢ", "δₜ"]
alias: [efectos fijos, fixed effects, datos de panel, panel data, twfe, efectos fijos de dos vías, primeras diferencias, first differences, estimador intra, within estimator, feols, dummies por persona, heterogeneidad no observada]
preguntas: ["¿Qué hacen los efectos fijos?", "¿Qué gano si encuesto a las mismas personas varias veces?"]
respuesta: "Compara a cada persona consigo misma. Lo que en ella no cambia con el tiempo se borra, aunque nunca lo hayas medido."
formula: |
  $$y_{it}=\n{1}{\alpha_i}+\n{2}{\delta_t}+\n{3}{\beta}\,x_{it}+\n{4}{e_{it}}$$
  1 arriba | lo fijo de cada persona
  2 abajo | lo que le pasó a todos ese año
  3 arriba | lo que buscas
  4 abajo | lo que falta explicar
  lee | el resultado es lo fijo de la persona, más lo común del año, más el efecto de $x$, más lo que falta explicar.
figura: panel
confunde:
  - [residuos, "**\"Con efectos fijos ya está controlado todo.\"** Es falso. Se borra lo que en cada persona no cambia, y lo que cambia con el tiempo sigue ahí. Es controlar por la persona: a cada dato se le resta su propio promedio."]
  - [multinivel, "Los efectos fijos borran las diferencias entre grupos. El multinivel las estima."]
---
## La idea
Un **panel** sigue a las mismas personas, colegios o distritos en varios momentos. Eso permite poner una constante por persona, $\alpha_i$, que recoge todo lo suyo que no cambia: el barrio donde creció, su carácter, lo que nunca preguntaste.

Poner una variable por persona parece mucho. Pero [[residuos|controlar por grupos]] es restar el promedio del grupo, y aquí el grupo es la persona:
:::anota
$$\n{1}{y_{it}-\bar y_i}=\n{2}{\beta}\,(\n{3}{x_{it}-\bar x_i})+\dots$$
1 arriba | cuánto se aparta hoy de su propio promedio
2 abajo | lo que buscas
3 arriba | si nunca cambia, esto es cero
:::

**Información de quienes cambian.** Si alguien tiene siempre el mismo $x$, su resta es cero y no aporta nada. Por eso no se puede estimar el efecto de algo fijo, como el lugar de nacimiento.

**Con dos momentos,** es lo mismo que restar después menos antes y hacer una regresión con los cambios.

**Con constantes también por momento,** $\delta_t$, se quita lo que le pasó a todos a la vez, como una crisis. Con dos grupos y dos momentos, eso es la [[did|doble resta]].

## Un ejemplo resuelto
Horas de trabajo y ánimo, de 0 a 20, en dos momentos.

| Persona | $x$ | $y$ | $x-\bar x_i$ | $y-\bar y_i$ |
|---|---|---|---|---|
| Ana | 2, 4 | 14, 12 | −1, 1 | 1, −1 |
| Beto | 6, 8 | 18, 16 | −1, 1 | 1, −1 |

**Juntando los cuatro datos,** la pendiente es 0.6: quienes trabajan más tienen mejor ánimo. Eso compara a Ana con Beto.

**Con efectos fijos,** multiplica las dos últimas columnas, suma y divide:
:::anota
$$\hat\beta=\frac{\n{1}{(-1-1)}+\n{2}{(-1-1)}}{\n{3}{1+1+1+1}}=-1$$
1 arriba | Ana
2 arriba | Beto
3 abajo | las distancias de $x$, al cuadrado
:::
Cuando una misma persona trabaja una hora más, su ánimo baja 1.

Los dos números son ciertos. Beto tiene mejor ánimo y trabaja más por algo que no medimos, y al comparar a cada uno consigo mismo eso desaparece.

## Problemas
### Pendiente con tres momentos
Carla tiene $x=1,2,6$ e $y=5,8,11$. Solo con ella, ¿qué pendiente sale al restar sus promedios?
:::respuesta 1.0714
Correcto.
:::
:::si 3
Eso es del primer al segundo momento. Usa los tres.
:::
:::pista
Las distancias son $-2,-1,3$ y $-3,0,3$.
:::
:::solución
:::anota
$$\frac{\n{1}{6+0+9}}{\n{2}{4+1+9}}=\frac{15}{14}=1.07$$
1 arriba | cada distancia de $x$ por la de $y$
2 abajo | las distancias de $x$, al cuadrado
:::
:::
### Efecto que no se puede estimar
Tienes un panel de 5 años de los mismos hogares, con efectos fijos por hogar. ¿Cuál de estos efectos **no** puedes estimar?
:::opciones
- El de haber nacido en la sierra :: Correcto. No cambia nunca, y queda incluido en la constante del hogar.
- El de recibir una transferencia que algunos ganan y otros pierden :: Cambia dentro del hogar. Se puede.
- El de tener un hijo más :: Cambia en algunos hogares. Se puede, con ellos.
:::
:::pista
¿Cuál tiene $x_{it}-\bar x_i=0$ para todos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lo que cambia con el tiempo no se borra.** Si alguien trabaja más porque se enfermó un familiar, ahí sigue el sesgo.
- **El error de medida pesa más.** Al restar queda poca variación real y todo el error de medida.
- **Desgaste.** Un panel pierde gente, y no al azar.
- **Con programas que empiezan en fechas distintas,** las dos constantes juntas hacen [[prohibidas|comparaciones prohibidas]].
- **Solo da el efecto dentro de cada persona.** Para ver también el de entre personas, está [[dentro-entre]].

## En R
```r
library(fixest)
d <- data.frame(id = c("A", "A", "B", "B"), x = c(2, 4, 6, 8), y = c(14, 12, 18, 16))
coef(lm(y ~ x, d))["x"]                    # 0.6
coef(feols(y ~ x | id, d))                 # -1

feols(y ~ x | id + anio, base, cluster = ~id)
```

## Para el informe
:::anota
"El modelo incluye {1:efectos fijos por hogar} y por año: compara a cada hogar consigo mismo y descuenta {2:lo que afectó a todos cada año}."
1 arriba | una constante por hogar, que recoge lo que no cambia
2 abajo | una crisis, por ejemplo
:::

## Dónde leerlo
Cunningham, <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">Causal Inference: The Mixtape</a>, tiene un capítulo sobre panel, gratis y en inglés.
