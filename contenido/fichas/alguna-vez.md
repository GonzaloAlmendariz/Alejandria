---
en: lifetime prevalence, past-year prevalence
simbolos: []
alias: [alguna vez en la vida, prevalencia de vida, último año, últimos doce meses, prevalencia anual, lifetime prevalence, past-year prevalence]
preguntas: ["¿Pregunto por alguna vez en la vida o por el último año?", "¿Por qué \"alguna vez\" no baja aunque el programa funcione?"]
respuesta: "\"Alguna vez\" cuenta a cuántos les pasó en toda su vida, y solo puede subir. \"Último año\" dice cómo están las cosas ahora, y es la que cambia."
formula: |
  $$L=1-(\n{1}{1-p})^{\n{2}{m}}$$
  1 abajo | se salva en un año
  2 arriba | años en que pudo pasarle
  lee | alguna vez es uno menos la probabilidad de salvarse todos los años, si cada año fuera un sorteo nuevo.
figura: alguna-vez
confunde:
  - [incidencia, "**\"Tras cinco años de programa, el 'alguna vez' sigue en 30 %: no sirvió.\"** Es falso: a quien ya le pasó le seguirá habiendo pasado. En la otra ficha se separan casos nuevos y casos que hay. Aquí, toda la vida y el último año."]
---
## La idea
"¿Alguna vez le han pegado?" y "¿en los últimos doce meses?" se hacen seguidas, y contestan cosas distintas:

- **Alguna vez:** qué tan común es que pase en una vida. Sirve para saber cuántas personas cargan con eso.
- **Último año:** qué está pasando ahora. Sirve para saber si un programa cambia algo.

**De una cifra no sale la otra.** Si cada año le pasa a un 2 %, en treinta años pueden ser muchos o pocos:
- Si cada año les toca **al azar,** aunque ya les haya pasado, son 45 de cada 100.
- Si siempre son **las mismas,** son 2 de cada 100.

Lo usual es que caiga en el medio, porque unas personas corren más riesgo que otras. Más cerca de 45, el riesgo es de todos. Más cerca de 2, de unos pocos.

**"Alguna vez" debería subir con la edad,** porque hay más años para que pase. En una encuesta de Estados Unidos pasó al revés: el 6 % de las mayores de 55 años contó una agresión física en su vida, y el 13 % de las de 18 a 34. Puede ser olvido, vergüenza o que antes no se le llamaba así. No quiere decir que les pasó menos.

## Un ejemplo resuelto
Son datos inventados. En una provincia, el 4 % de las mujeres de 45 años sufrió violencia en el último año, y el 28 %, alguna vez. Tuvieron pareja 25 años:

:::anota
$$1-(\n{1}{0.96})^{\n{2}{25}}=64\,\%$$
1 abajo | se salva en un año
2 arriba | años con pareja
:::
**Con sorteos nuevos cada año serían 64 %, y son 28.** En buena parte les pasa a las mismas, año tras año. Eso pide atender a quienes ya lo sufren, además de prevenir.

**Después de un programa de tres años:** el último año baja de 4 a 2.5 %. "Alguna vez" pasa de 28 a 29 %. **El programa funciona,** y la segunda cifra tardará una generación en notarlo.

## Problemas
### Sorteo nuevo cada año
Cada año al 5 % de los hogares le roban, y cada año les toca al azar, aunque ya les hayan robado antes. ¿A qué porcentaje le habrá robado alguna vez en diez años?
:::respuesta 40.1 0.2
Correcto.
:::
:::si 50
Sumaste 5 % diez veces. A algunos les toca más de una vez.
:::
:::si 59.9
Esos son los que se salvaron.
:::
:::pista
$1-0.95^{10}$.
:::
:::solución
$$1-0.95^{10}=40.1\,\%$$
:::
### Casos recientes
De 1000 personas, 240 lo sufrieron alguna vez y 60 en el último año. ¿Qué porcentaje de quienes lo sufrieron alguna vez lo vivió también en el último año?
:::respuesta 25
Correcto. Son las que necesitan ayuda ahora.
:::
:::si 6
Dividiste entre las 1000.
:::
:::si 75
Esas son las que lo sufrieron antes y no en este año.
:::
:::pista
$60/240$.
:::
:::solución
$$\frac{60}{240}=25\,\%$$
:::
### Meta de un programa
Un programa de dos años contra el trabajo infantil propone la meta: "bajar de 35 a 20 % los niños que trabajaron alguna vez". ¿Qué se corrige?
:::opciones
- Se mide el último mes o año, que sí puede bajar :: Correcto. Quien ya trabajó alguna vez lo seguirá diciendo.
- La meta, a 30 %, para ser prudentes :: Tampoco bajaría: entre los mismos niños solo puede subir.
- Nada, si el programa es bueno :: Podría eliminar el trabajo infantil y la cifra no bajaría.
:::
:::pista
¿Puede bajar esa cifra?
:::
:::solución
La primera. Solo bajaría porque los niños crecen y entran otros nuevos, y eso tarda años.
:::

## Cuándo no vale
- **Hechos que se repiten seguido.** Para el dolor de cabeza, "alguna vez" es 100 %.
- **Comparar edades con "alguna vez".** Una de 20 y una de 50 no tuvieron los mismos años. Se compara a la misma edad: "antes de los 20".
- **Usar la fórmula para predecir.** Supone un sorteo nuevo cada año, y casi nunca es así. Sirve como comparación.

## En R
```r
alguna <- function(p, m) 1 - (1 - p)^m
round(100 * c(alguna(0.02, 30), alguna(0.04, 25), alguna(0.05, 10)), 1)     # 45.5 64.0 40.1
```

## Para el informe
:::anota
"{1:El 28 % sufrió violencia de pareja alguna vez} y {2:el 4 %, en los últimos doce meses}. {3:Para seguir el avance del programa se usa la segunda}."
1 arriba | la carga de toda la vida
2 abajo | lo que pasa ahora
3 abajo | la que puede moverse
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130511" target="_blank" rel="noreferrer">Revisión sobre agresiones a mujeres mayores</a>, abierto, en inglés. 58 estudios, con "alguna vez" y "último año" lado a lado.
- <a href="https://www.philippines.unfpa.org/sites/default/files/pub-pdf/kNOwVAWdata%20Methodology.pdf" target="_blank" rel="noreferrer">UNFPA, metodología de encuestas sobre violencia</a>, abierto, en inglés. Qué cifras se piden y con qué cuidados.
