---
en: women's empowerment index, pro-WEAI
simbolos: ["H", "A"]
alias: [empoderamiento de las mujeres, índice de empoderamiento, autonomía de las mujeres, decisiones en el hogar, brecha de género en el hogar, WEAI, pro-WEAI, women empowerment]
preguntas: ["¿Cómo se mide el empoderamiento?", "¿Por qué se entrevista también al hombre?", "¿Qué subió si el índice subió?"]
respuesta: "Es un índice que cuenta en cuántos aspectos de su vida una mujer decide y puede actuar. Considera también la distancia con el hombre de su hogar."
formula: |
  $$I=\n{1}{0.9}\,[\,H+(1-H)\,\n{2}{A}\,]+0.1\,\n{3}{G}$$
  1 abajo | lo de las mujeres pesa casi todo
  2 abajo | logros de las que aún no llegan
  3 arriba | paridad con el hombre del hogar
  lee | las empoderadas cuentan entero, las demás cuentan por lo que ya tienen, y se agrega un poco de paridad.
figura: empoderamiento
confunde:
  - [pobreza-multidimensional, "**\"El índice es la parte de mujeres empoderadas.\"** Es falso. Puede subir sin que ninguna pase el corte. Se construye igual que el índice de la otra ficha, al revés: allá se cuentan carencias y aquí, logros."]
---
## La idea
Preguntar "¿se siente empoderada?" no sirve. Cada quien entiende otra cosa. Se pregunta por hechos: quién decide qué se siembra, quién puede vender un animal, si puede ir sola a la posta.

Un índice hecho para proyectos rurales, pro-WEAI, mira **doce aspectos** en tres grupos:
- **Lo que piensa de sí misma:** autonomía sobre el ingreso, confianza en lo que puede hacer, rechazo de la violencia en la pareja, respeto en el hogar.
- **Lo que puede hacer:** decidir sobre la producción, tener bienes, usar crédito, controlar el ingreso, repartir su tiempo, ir a lugares importantes.
- **Lo que hace con otras:** participar en grupos, y en grupos con influencia.

**El corte:** está empoderada quien logra 9 de los 12, es decir 75 %.

**De las que no llegan también se cuenta algo.** Una mujer con 8 logros está más cerca que otra con 2.

**También se entrevista al hombre,** con las mismas preguntas y por separado. Así se sabe si los dos están mal o solo ella.

## Un ejemplo resuelto
Son datos inventados. De 100 mujeres, 40 están empoderadas. Las otras 60 tienen, en promedio, la mitad de los logros. La paridad es 0.80.
:::anota
$$H+(1-H)A=\n{1}{0.40+0.60\cdot0.50}=0.70$$
1 abajo | 40 enteras y 60 a la mitad
:::
$$I=0.9\cdot0.70+0.1\cdot0.80=0.71$$

**Con datos reales.** Al inicio de cinco proyectos, el 16 % de las mujeres estaba empoderado y el 43 % de los hombres. El índice fue 0.59.

**Qué mirar en un proyecto.** El índice dice si algo cambió. La tabla con los doce aspectos dice qué. En una evaluación se muestran las dos.

## Problemas
### Logros de todas
El 25 % de las mujeres está empoderado. Las demás tienen, en promedio, el 60 % de los logros. ¿Cuánto vale $H+(1-H)A$?
:::respuesta 0.7
Correcto.
:::
:::si 0.45
Esa es la parte de las que no llegan. Falta sumar a las empoderadas.
:::
:::si 0.85
Sumaste 0.25 y 0.60. El 0.60 es solo de las que no llegan, que son tres de cada cuatro.
:::
:::pista
$0.75\cdot0.60=0.45$.
:::
:::solución
$$0.25+0.75\cdot0.60=0.70$$
:::
### Índice que sube con el mismo porcentaje
En dos años el índice pasó de 0.60 a 0.68, y la parte de empoderadas quedó en 20 %. ¿Qué pasó?
:::opciones
- Las que no llegan al corte lograron más cosas, o mejoró la paridad :: Correcto. Se mira la tabla de los doce aspectos para saber cuál de las dos.
- Hay un error, porque los dos deben moverse juntos :: El índice cuenta también lo que logran quienes no pasan el corte.
- El proyecto funcionó :: Hace falta un grupo de comparación. Pudo subir en toda la zona.
:::
:::pista
¿Qué partes de la fórmula no son $H$?
:::
:::solución
La primera. Por eso se publican $H$ y $A$ por separado.
:::

## Cuándo no vale
- **La entrevista no fue a solas.** Con el esposo cerca, las respuestas sobre decisiones y violencia cambian.
- **Se usa fuera del campo.** Varias preguntas son de producción agropecuaria. En la ciudad hace falta otro instrumento.
- **"Deciden juntos" se lee sin más.** Puede ser un acuerdo o puede ser que él decide y le avisa. Se pregunta cuánto pesó la opinión de ella.
- **Se busca un cambio en un año.** Los bienes y las normas se mueven despacio. Se eligen pocos aspectos que el proyecto sí toca.
- **Se quitan preguntas.** Con otra lista el número ya no se compara con el de otros proyectos.

## En R
```r
I <- function(H, A, G) .9 * (H + (1 - H) * A) + .1 * G
c(ejemplo = I(.40, .50, .80), logros = .25 + .75 * .60)     # 0.71 0.70
round(.9 * .57 + .1 * .77, 2)                               # 0.59: los cinco proyectos
```

## Para el informe
:::anota
"El índice de empoderamiento es 0.71. {1:El 40 % de las mujeres alcanza al menos 9 de 12 logros}. Las demás tienen en promedio la mitad. Los logros menos frecuentes son {2:el acceso a crédito y la participación en grupos}."
1 arriba | qué significa estar empoderada aquí
2 abajo | por dónde puede actuar el proyecto
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6694750" target="_blank" rel="noreferrer">Malapit y otros (2019)</a>, abierto y en inglés. Los doce aspectos, sus cortes y los resultados de los primeros proyectos.
