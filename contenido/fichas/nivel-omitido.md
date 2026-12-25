---
en: three-level models, ignoring a level of nesting
simbolos: []
alias: [modelo de tres niveles, three-level model, nivel intermedio omitido, aula y escuela, anidado, nested]
preguntas: ["Tengo alumnos en aulas y aulas en escuelas. ¿Pongo los dos?", "¿Qué pasa si no guardé el aula?"]
respuesta: "La variación del nivel que falta se reparte entre los otros. Si falta el de más arriba, el margen sale demasiado chico."
confunde:
  - [dos-etapas, "Allí los niveles vienen de cómo se eligió la muestra. Aquí, de cómo se parece la gente, haya sido elegida así o no."]
  - [niveles-cruzados, "Un aula pertenece a una sola escuela. Un barrio puede enviar alumnos a varias."]
---
## La idea
Los alumnos se parecen por compartir aula, y las aulas por compartir escuela. **Cada nivel pone su parte en la varianza y en el margen:**
:::anota
$$V(\bar y)=\frac{\n{1}{\nu^2}}{E}+\frac{\n{2}{\tau^2}}{A}+\frac{\n{3}{\sigma^2}}{N}$$
1 arriba | entre escuelas, por cantidad de escuelas
2 arriba | entre aulas, por cantidad de aulas
3 arriba | entre alumnos, por cantidad de alumnos
:::
Aquí $E$, $A$ y $N$ son los totales de escuelas, aulas y alumnos.

**Si falta el nivel de arriba,** el modelo trata a las aulas de una escuela como si no tuvieran relación. El margen queda corto.

**Si falta el del medio,** su varianza se reparte entre la escuela y el alumno. El margen de un promedio general queda casi bien. Lo que se pierde es saber dónde está la variación, y quizá la parte más útil.

Dos correlaciones resumen los parecidos: alumnos de la misma aula comparten las dos primeras partes. Alumnos de la misma escuela y distinta aula, solo la primera.

## Un ejemplo resuelto
Un estudio inventado: 30 escuelas, 2 aulas por escuela y 20 alumnos por aula. Las varianzas son 4 entre escuelas, 12 entre aulas y 64 entre alumnos.
:::anota
$$\n{1}{\tfrac{4}{30}}+\n{2}{\tfrac{12}{60}}+\n{3}{\tfrac{64}{1200}}=0.387$$
1 abajo | 0.133
2 abajo | 0.200: la mayor
3 abajo | 0.053
:::

| Niveles en el modelo | Error del promedio |
|:--|--:|
| Escuela, aula y alumno | 0.62 |
| Aula y alumno | 0.57 |
| Solo alumno | 0.26 |

Alumnos de la misma aula tienen correlación de $16/80=0.20$. De la misma escuela en otra aula, $4/80=0.05$. **Lo que más diferencia es el aula,** es decir, quién enseña. Con un modelo de escuelas y alumnos no se habría visto.

## Problemas
### Parecido dentro del aula
La varianza entre escuelas es 6, entre aulas 10 y entre alumnos 84. ¿Cuál es la correlación entre dos alumnos de la misma aula?
:::respuesta 0.16 0.001
Correcto. Comparten el aula y también la escuela.
:::
:::si 0.1
Es la parte del aula. Dos compañeros de aula también comparten la escuela.
:::
:::si 0.06
Es la correlación entre alumnos de la misma escuela y distinta aula.
:::
:::pista
$(6+10)/100$.
:::
:::solución
$16/100=0.16$.
:::
### Error con tres niveles
Hay 20 escuelas, 3 aulas por escuela y 10 alumnos por aula. Las varianzas son 5, 15 y 60. ¿Cuál es el error del promedio?
:::respuesta 0.77 0.006
Correcto.
:::
:::si 0.37
Trataste a los 600 alumnos como independientes.
:::
:::pista
$5/20+15/60+60/600$.
:::
:::solución
$0.25+0.25+0.10=0.60$ y $\sqrt{0.60}=0.77$.
:::
### Códigos repetidos
En la base, las aulas están numeradas 1, 2 y 3 en cada escuela. El modelo usa la variable "aula" sin más. ¿Qué pasa?
:::opciones
- El programa cree que el aula 1 de todas las escuelas es la misma :: Correcto. Hay que unir el código de escuela con el de aula.
- Nada, el programa sabe a qué escuela pertenece cada una :: Solo lo sabe si se le dice.
- El modelo da error y no corre :: Corre, y ese es el peligro.
:::
:::pista
¿Cuántas aulas distintas ve el programa?
:::
:::solución
Ve tres aulas en lugar de tres por escuela. La varianza del aula puede salir cero.
:::

## Cuándo no vale
- **Un aula por escuela en la muestra.** El aula y la escuela no se pueden separar. Se informa la suma de las dos.
- **Muy pocas unidades arriba.** Con cinco regiones, la región entra como categoría.
- **La muestra tiene pesos.** El margen de la encuesta sale del diseño, como en [[ultimo]].

## En R
```r
v <- c(4, 12, 64); n <- c(30, 60, 1200)
round(sqrt(sum(v / n)), 2)                                 # 0.62
round(sqrt((v[1] + v[2]) / 60 + v[3] / 1200), 2)           # 0.57, sin la escuela
round(sqrt(sum(v) / 1200), 2)                              # 0.26, sin ningún grupo
c((v[1] + v[2]) / sum(v), v[1] / sum(v))                   # 0.20 y 0.05
# lmer(nota ~ 1 + (1 | escuela/aula)) une los códigos y estima los dos niveles
```

## Para el informe
"De la variación en las notas, 5 % está entre escuelas, 15 % entre aulas de una misma escuela y 80 % entre alumnos de una misma aula."

## Dónde leerlo
El capítulo de extensiones de <a href="https://m-clark.github.io/mixed-models-with-R/extensions.html" target="_blank" rel="noreferrer">Mixed Models with R</a> muestra con enfermeras y hospitales qué pasa si los códigos se repiten. En inglés.
