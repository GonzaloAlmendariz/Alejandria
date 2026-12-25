---
en: fade-out, persistence of effects
simbolos: ["E₀", "r", "t"]
alias: [duración de un efecto, efecto que se apaga, efecto a largo plazo, persistencia, sostenibilidad de resultados, fade-out, persistence, long-run effects]
preguntas: ["¿Cuánto dura lo que logró el programa?", "¿Cuándo conviene volver a medir?"]
respuesta: "Muchos efectos se achican cuando el programa termina. Se mide otra vez después de un tiempo, y el beneficio se suma año por año."
formula: |
  $$\n{1}{E_t}=\n{2}{E_0}\cdot\n{3}{r}^{\,t}$$
  1 arriba | lo que queda después de $t$ años
  2 abajo | el efecto al terminar
  3 arriba | qué parte queda cada año
  lee | el efecto después de $t$ años es el del final por la parte que queda cada año, tantas veces como años pasaron.
figura: duracion-efecto
confunde:
  - [resultado-sustituto, "Allí se mide algo rápido para adivinar lo que tarda. Aquí ya se midió el resultado y se pregunta cuánto dura."]
  - [valor-presente, "**\"Si el efecto se apaga, el programa no valió la pena.\"** Es falso. Lo que se ganó mientras duró ya se ganó. La otra ficha dice cómo se suman pagos de años distintos."]
  - [despues-proyecto, "Esa cuenta qué sigue en pie de lo que el proyecto dejó, como comités o pozos. Esta sigue a las personas."]
---
## La idea
En Uganda se dio dinero a grupos de jóvenes para empezar un oficio. A los cuatro años ganaban 38 % más que quienes no lo recibieron. A los nueve ya no se distinguían. Un informe hecho a los cuatro años y otro hecho a los nueve contarían historias opuestas, y los dos tendrían razón.

**Un efecto es una resta entre dos grupos.** Por eso puede apagarse de dos maneras muy distintas:

| Lo que pasa | Se nota en | Qué significa |
|:--|:--|:--|
| El grupo del programa retrocede | Baja el nivel de los participantes | Se olvidó o se gastó. Haría falta un refuerzo |
| El control alcanza | Los participantes siguen igual y sube el control | El programa adelantó algo que iba a pasar |

En Uganda fue lo segundo. Los del control trabajaban 11 horas por semana al inicio y unas 45 a los nueve años. Hay que dibujar los dos grupos, no solo la diferencia.

**Cuánto se apaga.** En programas de aprendizaje, bastante. Una revisión recoge un programa preescolar de matemática que subió 0.63 desviaciones. Al terminar primer grado quedaba cerca del 40 %, y en cuarto, casi nada. Otras cosas duran más, como los oficios y los bienes en Uganda.

**La fórmula es una guía, no una ley.** Supone que cada año queda la misma parte. Sirve para proyectar con cuidado y para sumar el beneficio.

## Un ejemplo resuelto
Un curso sube el ingreso 1000 soles el primer año. Cada año queda el 60 % del anterior. Cifras inventadas.

| Año | Efecto | Acumulado |
|:--|--:|--:|
| 1 | 1000 | 1000 |
| 2 | 600 | 1600 |
| 3 | 360 | 1960 |
| 4 | 216 | 2176 |

Si se sigue sumando sin fin, se llega a
:::anota
$$\frac{\n{1}{1000}}{1-\n{2}{0.6}}=2500$$
1 arriba | lo del primer año
2 abajo | la parte que queda cada año
:::
Si el curso cuesta 2000 soles, se paga en el cuarto año. Suponer que el efecto dura diez años completos daría 10 000, cuatro veces más.

## Problemas
### Efecto después de dos años
Un programa de lectura sube 20 puntos al terminar. Cada año queda el 70 %. ¿Cuántos puntos quedan a los dos años?
:::respuesta 9.8
Correcto.
:::
:::si 8
Restaste 6 puntos cada año. El segundo año se pierde el 30 % de 14, no de 20.
:::
:::si 14
Eso queda al primer año.
:::
:::pista
$20\cdot0.7\cdot0.7$.
:::
:::solución
$20\cdot0.7^2=9.8$.
:::
### Beneficio completo
Un curso da 300 soles el primer año, y cada año queda la mitad. ¿Cuánto da en total, si se suma sin fin?
:::respuesta 600
Correcto.
:::
:::si 450
Son los dos primeros años. Todavía faltan los demás.
:::
:::si 150
Es lo del segundo año.
:::
:::pista
Se divide lo del primer año entre lo que se pierde cada año.
:::
:::solución
$300/(1-0.5)=600$.
:::
### Lectura de dos mediciones
Al terminar, los participantes ganan 1200 soles y el control, 1000. Tres años después, los dos ganan 1300. ¿Qué pasó?
:::opciones
- El control alcanzó a los participantes, que también siguieron subiendo :: Correcto. El programa adelantó la mejora. No se perdió lo ganado.
- Los participantes perdieron lo que habían ganado :: Ganan 100 más que antes. No retrocedieron.
- El programa nunca funcionó :: Al terminar había 200 soles de diferencia, y mientras duró se cobraron.
:::
:::pista
Mira el nivel de cada grupo, no la resta.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El efecto crece con el tiempo.** Terminar el colegio o sembrar árboles rinde años después. Medir solo al final del programa lo daría por fracasado.
- **El efecto se apaga y vuelve.** Pasa con programas de primera infancia: se pierde en las notas y reaparece en la vida adulta.
- **Los que se encuentran años después no son todos.** Se revisan los [[perdidos|casos perdidos]].
- **El control recibe el programa.** Si a los dos años se le da a todos, ya no hay con quién comparar. Se decide antes de empezar.

## Para el informe
:::anota
"Al terminar, los participantes ganaban 200 soles más. {1:Tres años después no hay diferencia}, {2:porque el control los alcanzó}. {3:El beneficio se calculó solo por los años en que hubo diferencia}."
1 arriba | se dice sin rodeos
2 abajo | cuál de las dos maneras de apagarse
3 abajo | lo que evita exagerar la rentabilidad
:::

## Dónde leerlo
- Bailey y coautores, 2020, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7787577/" target="_blank" rel="noreferrer">Persistence and fade-out of educational-intervention effects</a>, en inglés.
- Banco Mundial, 2019, <a href="https://documents1.worldbank.org/curated/en/455141575441341239/pdf/Uganda-How-Long-do-the-Effects-of-Cash-Grants-Last.pdf" target="_blank" rel="noreferrer">nota sobre el programa de Uganda</a>, en inglés y corta.
