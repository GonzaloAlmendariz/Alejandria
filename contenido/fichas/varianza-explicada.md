---
en: explained variance in multilevel models
simbolos: []
alias: [R cuadrado multinivel, pseudo R2, varianza explicada por nivel, R2 marginal, R2 condicional, Nakagawa, marginal R2, conditional R2]
preguntas: ["¿Cuál es el R² de un modelo multinivel?", "Agregué una variable y la varianza entre escuelas subió. ¿Está mal?"]
respuesta: "Hay uno por nivel: cuánto baja cada varianza al agregar variables. El de los grupos puede salir negativo, y no es un error."
confunde:
  - [r-cuadrado, "En una regresión común hay una sola varianza que explicar. Aquí hay una por nivel."]
  - [reparto-niveles, "Ese dice cuánto hay en cada nivel. Este dice cuánto de eso explican las variables."]
---
## La idea
Se ajusta un modelo sin variables y otro con ellas. **Se compara cada varianza por separado:**
:::anota
$$R^2_{\text{nivel}}=1-\frac{\n{1}{\text{varianza con variables}}}{\n{2}{\text{varianza sin variables}}}$$
1 arriba | del mismo nivel
2 abajo | modelo vacío
:::

**Por qué puede subir la varianza entre grupos.** El modelo la calcula como lo que varían los promedios menos lo que pone el azar, $\sigma^2/n$. Una variable que solo cambia dentro del grupo baja $\sigma^2$. Se resta menos y lo que queda para los grupos sube.

Hay otra forma, con todo junto. El $R^2$ **marginal** cuenta lo que explican las variables. El **condicional** cuenta las variables y el grupo.

## Un ejemplo resuelto
Un estudio inventado de notas:

| Varianza | Sin variables | Con nivel económico |
|:--|--:|--:|
| Entre escuelas | 20 | 8 |
| Entre alumnos | 80 | 60 |
| Total | 100 | 68 |

El nivel económico explica 60 % de las diferencias entre escuelas y 25 % de las diferencias entre alumnos:
:::anota
$$\n{1}{1-\tfrac{8}{20}}=60\,\%\qquad\n{2}{1-\tfrac{60}{80}}=25\,\%$$
1 abajo | escuelas
2 abajo | alumnos
:::
En total, la varianza baja 32 %.

**El marginal se calcula de otra forma:** lo que varían las predicciones, entre eso más las varianzas que quedaron. Aquí las predicciones varían 32, así que da $32/(32+8+60)=32\,\%$. El condicional suma arriba los 8 de la escuela: 40 %. En datos reales, la baja total y el marginal suelen parecerse sin ser iguales.

**Un número por nivel cuenta mejor la historia.** Buena parte de lo que parecía mérito de las escuelas era el origen de sus alumnos.

## Problemas
### Parte explicada entre distritos
La varianza entre distritos pasa de 12 a 9 al agregar la altitud. ¿Qué porcentaje explica?
:::respuesta 25 0.01 %
Correcto.
:::
:::si 75
Es lo que queda sin explicar.
:::
:::si 33.33
Dividiste entre la varianza final. Se compara con la del modelo vacío.
:::
:::pista
$1-9/12$.
:::
:::solución
$3/12=0.25$.
:::
### Varianza que sube
Los promedios de los grupos tienen varianza 15, con 5 personas por grupo. Una variable baja la varianza dentro de 50 a 40 y no cambia los promedios. ¿Cuánto es ahora la varianza entre grupos?
:::respuesta 7 0.001
Correcto. Antes era 5. Subió sin que los grupos cambiaran.
:::
:::si 5
Es la de antes: $15-50/5$.
:::
:::pista
$15-40/5$.
:::
:::solución
$15-8=7$. El $R^2$ de ese nivel sería $1-7/5=-40\,\%$.
:::
### Informe de un R² negativo
En un modelo, el $R^2$ entre escuelas sale $-6\,\%$. ¿Qué se escribe?
:::opciones
- Que la variable no explica diferencias entre escuelas :: Correcto. Se puede informar cero y explicar por qué en una nota.
- Que la variable aumenta las diferencias entre escuelas :: Las escuelas no cambiaron. Cambió lo que se resta por azar.
- Que hay un error y se quita la variable :: El modelo puede estar bien.
:::
:::pista
¿Qué se resta para calcular la varianza entre grupos?
:::
:::solución
Pasa con variables que cambian solo dentro del grupo.
:::

## Cuándo no vale
- **Pendientes propias de cada grupo.** La varianza entre grupos ya no es un solo número.
- **Regresión logística.** La varianza de las personas está fija y las demás se mueven con cada variable. No se comparan entre modelos.
- **Pocos grupos.** La varianza entre ellos es muy incierta, y su $R^2$ también.

## En R
```r
sin <- c(escuela = 20, alumno = 80); con <- c(escuela = 8, alumno = 60)
round(1 - con / sin, 2)                                 # 0.60 y 0.25
fijo <- 32  # varianza de las predicciones
round(c(fijo, fijo + 8) / (fijo + 68), 2)   # 0.32 marginal y 0.40 condicional
15 - c(50, 40) / 5                                      # 5 y 7
# performance::r2_nakagawa(m) da el marginal y el condicional de un modelo ajustado
```

## Para el informe
"El nivel económico explica 60 % de la variación entre escuelas y 25 % de la variación entre alumnos de una misma escuela."

## Dónde leerlo
Los <a href="https://web.pdx.edu/~newsomj/mlrclass/ho_r2.pdf" target="_blank" rel="noreferrer">apuntes de Jason Newsom sobre el R² multinivel</a> comparan cinco versiones con los mismos datos. En inglés.
