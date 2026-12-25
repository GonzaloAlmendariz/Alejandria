---
en: questionnaire length, respondent fatigue
simbolos: []
alias: [largo del cuestionario, duración de una encuesta, cansancio del encuestado, respondent fatigue, questionnaire length, breakoff, cuántos minutos, encuesta muy larga]
preguntas: ["¿Cuánto puede durar una encuesta?", "¿Contestan peor al final?"]
respuesta: "La duración se calcula sumando el tiempo de cada pregunta por la parte que la contesta. Lo que va al final se contesta peor, así que lo importante va antes."
formula: |
  $$\text{minutos}=\frac{\sum\n{1}{t_j}\cdot\n{2}{q_j}}{60}$$
  1 abajo | segundos que toma la pregunta
  2 arriba | parte de la gente a la que le toca
  lee | la suma de los segundos de cada pregunta por la parte que la contesta, dividida entre sesenta.
figura: duracion-cuestionario
confunde:
  - [cuestionario-dividido, "**\"Una pregunta más no cambia nada.\"** Es falso cuando ya van cincuenta. En la otra ficha se reparten las preguntas para que nadie las conteste todas. Aquí se calcula cuánto dura y qué se pierde al final."]
---
## La idea
Todos piden una pregunta más. Son "solo diez segundos". Con cuarenta pedidos son siete minutos.

**Se calcula antes de imprimir.** El piloto da los segundos de cada pregunta. Si a una pregunta solo llega el 20 % de la gente, en promedio cuesta la quinta parte.

**Qué le pasa a una pregunta cuando va tarde.** En encuestas de hogares de 2 a 3 horas se cambió por sorteo el orden de las partes. Cada hora más:
- subía entre **10 y 64 %** la probabilidad de saltarse una pregunta;
- bajaba cerca de **25 %** el gasto en comida que la gente decía.

**La gente aprende.** Si dice que compró pan, le preguntan cuánto, dónde y a qué precio. A la segunda hora ya no compró nada.

**Pero corta no es siempre mejor.** En Austria se probó una encuesta de unos 50 minutos y otra de 35, para llenar en casa. Contestó el 33.6 % y el 37.8 %. En las demás medidas de calidad casi no hubo diferencia. **Lo que se ganó fue poco, y se perdió un tercio de las preguntas.**

## Un ejemplo resuelto
Son datos inventados, del piloto de un cuestionario:

| | Preguntas | Segundos | Les toca |
|:--|--:|--:|--:|
| Cerradas | 60 | 10 | todos |
| Abiertas | 4 | 45 | todos |
| Sobre el negocio | 20 | 15 | 30 % |

:::anota
$$\frac{600+180+20\cdot15\cdot\n{1}{0.3}}{60}=14.5$$
1 arriba | solo quien tiene negocio
:::
**Son 14.5 minutos en promedio.** Quien tiene negocio tarda $\frac{600+180+300}{60}=18$. En la presentación se dice "entre quince y veinte minutos".

**Las abiertas son 4 de 84 preguntas y se llevan 3 minutos.** Ahí se recorta primero.

## Problemas
### Minutos en promedio
Hay 40 preguntas de 12 segundos para todos, y 10 preguntas de 24 segundos que contesta la mitad. ¿Cuántos minutos dura en promedio?
:::respuesta 10
Correcto.
:::
:::si 12
Contaste las diez últimas para todos.
:::
:::si 600
Son los segundos. Falta dividir entre 60.
:::
:::pista
$480+120$ segundos.
:::
:::solución
$$\frac{40\cdot12+10\cdot24\cdot0.5}{60}=10$$
:::
### Lugar de la pregunta principal
El estudio es sobre gasto en alimentos. El borrador empieza con 25 preguntas de datos del hogar y vivienda. ¿Qué se cambia?
:::opciones
- El gasto va antes, después de unas pocas preguntas fáciles :: Correcto. Los datos de la vivienda se contestan bien aunque la persona esté cansada.
- Nada, primero van siempre los datos del hogar :: Es costumbre. Se necesitan solo los que hacen falta para seguir.
- El gasto va al final, porque es difícil :: Ahí es donde se contesta peor.
:::
:::pista
¿Qué preguntas aguantan el cansancio?
:::
:::solución
La primera.
:::
### Comparación entre partes
En la parte 1 se declaran 9 alimentos en promedio y en la parte 5, 4. ¿Se concluye que se consume menos de los de la parte 5?
:::opciones
- No, hasta ver qué pasa si se cambia el orden :: Correcto. En el piloto, a la mitad se le hace la parte 5 al inicio. Si sube, era cansancio.
- Sí, la gente contestó eso :: Contestó eso a los noventa minutos.
- Sí, si la muestra es grande :: Más entrevistas repiten el mismo cansancio.
:::
:::pista
¿Qué otra cosa cambia entre la parte 1 y la 5?
:::
:::solución
La primera. Repartir varios órdenes por sorteo evita que una sola parte cargue con el cansancio.
:::

## Cuándo no vale
- **Se usa un tiempo de otra encuesta.** Leer una tarjeta en un pueblo toma más que en una oficina. Se mide en el piloto, con gente como la del estudio.
- **El promedio esconde a los que tardan más.** Una persona mayor puede tardar el doble. Se mira también el más lento de cada diez.
- **Se acorta quitando lo que da contexto.** Sin saber si trabaja, el ingreso no se entiende.
- **La gente disfruta la conversación.** Una entrevista larga con quien quiere hablar no es un problema. Se nota en el piloto.

## En R
```r
minutos <- function(n, seg, parte) sum(n * seg * parte) / 60
c(promedio = minutos(c(60, 4, 20), c(10, 45, 15), c(1, 1, .3)), con_negocio = minutos(c(60, 4, 20), c(10, 45, 15), 1))    # 14.5 18.0
minutos(c(40, 10), c(12, 24), c(1, .5))      # 10
```

## Para el informe
:::anota
"La entrevista duró {1:15 minutos en promedio, y nueve de cada diez terminaron antes de 24}. {2:Las preguntas principales van en los primeros ocho minutos}. {3:La abandonó el 3 %}."
1 arriba | el promedio y los lentos
2 abajo | lo importante, primero
3 abajo | cuántos no terminaron
:::

## Dónde leerlo
- <a href="https://nber.org/papers/w30439" target="_blank" rel="noreferrer">Un experimento con encuestas de hogares de 2 a 3 horas</a>, resumen abierto y en inglés.
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/8348/7667" target="_blank" rel="noreferrer">La prueba de Austria (2025)</a>, abierta y en inglés. La encuesta de 50 minutos frente a la de 35.
