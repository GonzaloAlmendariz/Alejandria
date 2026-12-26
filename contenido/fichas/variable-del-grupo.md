---
en: level-2 predictor
simbolos: []
alias: [predictor de nivel 2, variable contextual, level-2 predictor, variable de la escuela, muestra efectiva de grupos, pseudorreplicación]
preguntas: ["Tengo 1000 alumnos de 40 escuelas. ¿Cuántos datos tengo para comparar públicas y privadas?", "¿Conviene más alumnos o más escuelas?"]
respuesta: "Si la variable es de la escuela, cuentan las escuelas. Mil alumnos de 40 escuelas dan 40 datos para comparar tipos de escuela."
figura: variable-del-grupo
confunde:
  - [deff, "El efecto de diseño mide cuánto pierde un promedio. Aquí se ve que una variable del grupo pierde mucho más que una de la persona."]
  - [unidad-experimento, "Es la misma regla para experimentos: se cuenta lo que se sorteó. Aquí no hubo sorteo, solo observación."]
---
## La idea
Ser pública o privada es un dato de la escuela. Todos sus alumnos lo comparten. Encuestar a más alumnos **no agrega escuelas de ningún tipo.**

Con $J$ escuelas de cada tipo y $n$ alumnos en cada una:
:::anota
$$\text{EE}=\sqrt{\frac{2}{\n{1}{J}}\left(\n{2}{\tau^2}+\frac{\n{3}{\sigma^2}}{n}\right)}$$
1 abajo | escuelas de cada tipo
2 abajo | varianza entre escuelas
3 arriba | varianza entre alumnos
:::
Los alumnos solo achican el segundo término. El primero baja únicamente con más escuelas.

**El error que se ve en muchos informes** es hacer una regresión con todos los alumnos como si fueran independientes. El margen sale varias veces más chico de lo que es.

## Un ejemplo resuelto
Se comparan 20 escuelas públicas y 20 privadas, con 25 alumnos en cada una. La varianza entre escuelas es 16 y entre alumnos, 100. Datos inventados.
:::anota
$$\sqrt{\frac{2}{20}\left(\n{1}{16}+\n{2}{\frac{100}{25}}\right)}=1.41$$
1 abajo | escuelas
2 abajo | alumnos: ya es poco
:::

| Plan | Alumnos | Error |
|:--|--:|--:|
| 20 y 20 escuelas, 25 alumnos | 1000 | 1.41 |
| 20 y 20 escuelas, 100 alumnos | 4000 | 1.30 |
| 40 y 40 escuelas, 25 alumnos | 2000 | 1.00 |
| Mil alumnos sueltos, si se ignora la escuela | 1000 | 0.68 |

Cuadruplicar los alumnos casi no ayuda. Duplicar las escuelas, sí. La última fila es el margen equivocado: menos de la mitad del correcto.

## Problemas
### Error con pocas escuelas
Hay 10 escuelas de cada tipo con 16 alumnos. La varianza entre escuelas es 9 y entre alumnos, 64. ¿Cuál es el error de la diferencia?
:::respuesta 1.61 0.005
Correcto.
:::
:::si 0.96
Es lo que sale si se trata a los 320 alumnos como independientes.
:::
:::pista
$\sqrt{(2/10)(9+4)}$.
:::
:::solución
$\sqrt{0.2\cdot13}=1.61$.
:::
### Límite con infinitos alumnos
Se comparan dos tipos de escuela, con 10 escuelas de cada uno. La varianza entre escuelas es 9. ¿A cuánto baja el error de la diferencia si se evalúa a muchísimos alumnos por escuela?
:::respuesta 1.34 0.005
Correcto. De ahí no pasa.
:::
:::si 0.95
Es el error de un solo tipo de escuela. La diferencia suma los dos.
:::
:::pista
Desaparece solo el segundo término.
:::
:::solución
$\sqrt{0.2\cdot9}=1.34$.
:::
### Municipios de un estudio
Una encuesta a 4000 personas en 8 municipios quiere saber si el presupuesto municipal va con la confianza en el alcalde. ¿Cuántos datos hay para eso?
:::opciones
- Ocho :: Correcto. Hay ocho presupuestos distintos.
- Cuatro mil :: Son respuestas sobre confianza. El presupuesto solo cambia entre municipios.
- Quinientos, los de cada municipio :: Dentro de un municipio, el presupuesto es el mismo para todos.
:::
:::pista
¿Cuántos valores distintos de presupuesto hay?
:::
:::solución
Con ocho puntos, cualquier municipio raro cambia el resultado. Se muestra el gráfico de los ocho.
:::

## Cuándo no vale
- **La variable cambia dentro del grupo,** como el sexo o las horas de estudio. Ahí los alumnos sí cuentan.
- **Las escuelas casi no se diferencian.** Si la varianza entre ellas es cero, todos los alumnos cuentan como independientes.

## En R
```r
ee <- function(J, n, t2, s2) sqrt(2 / J * (t2 + s2 / n))
round(c(ee(20, 25, 16, 100), ee(20, 100, 16, 100), ee(40, 25, 16, 100)), 2)   # 1.41, 1.30 y 1
round(sqrt(2 * 116 / 500), 2)                  # 0.68, si se ignoran las escuelas
round(c(ee(10, 16, 9, 64), ee(10, Inf, 9, 64)), 2)   # 1.61 y 1.34
```

## Para el informe
"La comparación entre escuelas públicas y privadas se apoya en 40 escuelas. La diferencia es de 3 puntos (error estándar de 1.4), calculada con un modelo que considera la escuela."

## Dónde leerlo
Los <a href="https://web.pdx.edu/~newsomj/mlrclass/ho_sample%20size.pdf" target="_blank" rel="noreferrer">apuntes de Jason Newsom sobre tamaño de muestra</a> reúnen estudios que muestran por qué importa más el número de grupos. En inglés.
