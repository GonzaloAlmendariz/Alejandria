---
en: Table 2 fallacy
simbolos: []
alias: [falacia de la tabla 2, table 2 fallacy, interpretar coeficientes, leer coeficientes, factores asociados, determinantes, regresión con muchas variables, coeficientes de los controles]
preguntas: ["¿Puedo interpretar todos los coeficientes de la regresión?", "¿Cómo leo los coeficientes de los controles?"]
respuesta: "En una regresión se interpreta el coeficiente de la pregunta para la que elegiste los controles. Los demás responden otras preguntas, casi siempre a medias."
figura: tabla-dos
confunde:
  - [malos, "**\"Cada fila de la tabla es el efecto de esa variable.\"** Es falso. Los controles se eligieron para una sola fila, y las demás responden otras preguntas. Un mal control daña la fila que importa. Aquí esa fila está bien."]
---
## La idea
Quieres saber si ver noticias cambia la confianza. Eliges los controles para eso: edad, estudios, interés en la política. La tabla sale con cuatro coeficientes, y es fácil querer escribir una frase causal por cada uno.

Los controles se eligieron para **uno** solo. Para los demás, la lista puede estar mal:
- **Estudios** mueve el interés y las noticias. Su coeficiente deja fuera lo que pasa por esas dos vías. Es un efecto parcial, no el total.
- **Edad** puede tener sus propias causas comunes con la confianza, que no buscaste porque no eran tu pregunta.

Esos números están bien calculados. Responden "entre personas iguales en todo lo demás de esta tabla", que casi nunca es lo que se quiere saber.

**Presentación.** Muestra el coeficiente de tu pregunta. Los controles, en una nota: "ajustado por edad, estudios e interés". Si te importa el efecto de estudiar, haz otra regresión, con los controles que esa pregunta necesita.

## Un ejemplo resuelto
Estudiar un año más sube el ingreso en 100 soles por mejores empleos y en 50 por todo lo demás. Tener un empleo formal sube el ingreso en 1000, y cada año de estudios sube la probabilidad de tenerlo en 0.10.

| Regresión | Estudios | Empleo formal |
|---|---|---|
| Solo estudios | 150 | |
| Los dos | 50 | 1000 |

:::anota
$$\n{1}{150}=\n{2}{50}+\n{3}{1000\cdot0.10}$$
1 arriba | un año más de estudios, por cualquier vía
2 abajo | lo que no pasa por el empleo formal
3 arriba | lo que sí pasa: mejor empleo, más seguido
:::

La regresión con los dos está bien para preguntar por el empleo formal, porque estudiar es causa común de empleo e ingreso. Leer ahí el 50 como "lo que rinde estudiar" deja fuera dos tercios del efecto.

## Problemas
### Coeficiente sin controlar el empleo
Con esos números, el empleo formal ahora sube el ingreso en 1200 y todo lo demás sigue igual. ¿Qué coeficiente tendrá estudios sin controlar el empleo?
:::respuesta 170
Correcto.
:::
:::si 50
Ese es el que sale controlando.
:::
:::si 1250
Un año de estudios no da el empleo seguro: sube la probabilidad en 0.10.
:::
:::pista
Sin controlar el empleo, el coeficiente junta dos caminos: el directo y el que pasa por el empleo.
:::
:::pista
$50+1200\cdot0.10$.
:::
:::solución
:::anota
$$50+\n{1}{1200}\cdot\n{2}{0.10}=170$$
1 arriba | lo que paga el empleo formal
2 abajo | cuánto lo acerca un año de estudios
:::
:::
### Frases para el informe
Tu estudio se diseñó para medir el efecto de un taller sorteado sobre la nota. Pusiste sexo y edad como controles.
:::opciones
- "El taller subió la nota en 4 puntos" :: Correcto. Se sorteó, y el modelo se armó para eso.
- "Ser mujer sube la nota en 2 puntos" :: Hay una diferencia de 2 entre mujeres y hombres comparables en edad y taller. No es el efecto de nada que hayas estudiado.
- "La edad, el sexo y el taller son determinantes de la nota" :: Trata igual un efecto sorteado y dos diferencias.
:::
:::pista
¿Qué se sorteó?
:::
:::solución
La primera.
:::
### Coeficiente de un control
Se estudia el efecto de los años de estudio en el ingreso y se controla la educación de los padres. El coeficiente de esa educación es 40 soles. ¿Qué mide?
:::opciones
- La parte de su relación con el ingreso que no pasa por los estudios del hijo :: Correcto. Al fijar los estudios del hijo, ese camino queda fuera del coeficiente.
- El efecto total de la educación de los padres :: Falta la parte que pasa por los estudios del hijo, que quedaron fijos.
- El error que tendría el estudio sin ese control :: El error depende además de cuánto se relacionan los estudios con la educación de los padres.
:::
:::pista
Los estudios del hijo están en el modelo. ¿Qué queda fijo al comparar?
:::
:::solución
El modelo se eligió para interpretar los años de estudio. La educación de los padres influye también a través de ellos, y ese camino queda fijo.
:::

## Cuándo no vale
- **Si solo quieres describir o predecir,** puedes mostrar todos. Di "se asocia con", y para todos igual.
- **Si cada variable se sorteó por separado,** como en un experimento con varios factores, todas tienen lectura causal.
- **Cómo se muestra** en el texto y en el anexo está en [[tabla-regresion]].

## En R
```r
# las mismas personas en las dos regresiones
base <- na.omit(base[c("ingreso", "estudios", "formal")])

# una pregunta, una regresión
total <- lm(ingreso ~ estudios, base)             # estudiar, por cualquier vía
formal <- lm(ingreso ~ formal + estudios, base)   # empleo formal, limpio de estudios
```

## Para el informe
:::anota
"La tabla muestra {1:el efecto estimado del taller}. El modelo ajusta por {2:sexo y edad}, cuyos coeficientes no se interpretan."
1 arriba | la única fila que se interpreta
2 abajo | están para ajustar la otra
:::

## Dónde leerlo
- Westreich y Greenland (2013) le pusieron nombre: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3626058" target="_blank" rel="noreferrer">la falacia de la tabla 2</a>, en inglés.
- @lohr(11.4) sobre qué conclusiones permite una regresión con encuestas.
