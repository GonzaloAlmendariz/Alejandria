---
en: adaptive experiment, multi-armed bandit
simbolos: ["p_d", "q_d"]
alias: [asignación adaptativa, experimento adaptativo, bandidos, multi-armed bandit, muestreo de Thompson, Thompson sampling, exploration sampling, elegir la mejor versión]
preguntas: ["¿Cómo encuentro la mejor de seis versiones sin gastar gente en las malas?", "¿Puedo ir dando más gente a la versión que va ganando?"]
respuesta: "Es un sorteo por rondas. Después de cada una, las versiones que van mejor reciben más gente. Sirve para elegir una versión, no para medir bien todas."
formula: |
  $$\n{1}{q_d}=\frac{\n{2}{p_d}\,\n{3}{(1-p_d)}}{\sum_j p_j(1-p_j)}$$
  1 arriba | parte de la gente para la versión $d$
  2 arriba | probabilidad de que sea la mejor
  3 arriba | cuánta duda queda sobre ella
  lee | la parte de cada versión es su probabilidad de ser la mejor, por la de no serlo, entre la suma de todas.
figura: asignacion-adaptativa
confunde:
  - [varias-versiones, "Allí el reparto se fija al inicio y no cambia. Sirve para saber cuánto logra cada versión."]
  - [mirar-antes, "**\"Mirar los resultados y cambiar el reparto es hacer trampa.\"** Es falso si la regla estaba escrita desde el inicio y se sigue. Lo que infla las falsas alarmas es mirar sin plan y parar cuando conviene."]
---
## La idea
Un servicio de llamadas para agricultores quiere saber a qué hora llamar y si conviene avisar antes. Son seis combinaciones. Con un sorteo parejo, cinco de cada seis personas prueban una versión que se va a descartar.

Un **experimento adaptativo** (*adaptive experiment*) reparte por rondas:

1. La primera ronda es pareja.
1. Con los resultados se calcula, para cada versión, la **probabilidad de que sea la mejor**. Es una cuenta [[conjugados|bayesiana]].
1. La siguiente ronda da más gente a las que tienen más posibilidades.
1. Se repite hasta agotar la muestra y se elige la mejor.

**Dos reglas de reparto.** La más conocida, de Thompson, le da a cada versión una parte igual a su probabilidad de ser la mejor. Muy pronto casi toda la gente va a la que va ganando, y se deja de aprender sobre la segunda. Para **elegir bien** conviene la regla de la fórmula. Da menos a la que ya casi seguro ganó y más a sus rivales cercanas.

**El caso real.** En India se probaron las seis combinaciones con 10 000 números de teléfono, en 17 rondas. Llamar a las 10 de la mañana con un aviso una hora antes recibió 3931 llamadas, y el 19.3 % se completó. La que menos logró recibió 366, y se completó el 14.5 %.

## Un ejemplo resuelto
Quedan 600 personas en la siguiente ronda. Las probabilidades de ser la mejor son 0.6, 0.3 y 0.1.
:::anota
$$q_1=\frac{\n{1}{0.6\cdot0.4}}{\n{2}{0.24+0.21+0.09}}=\frac{0.24}{0.54}=0.44$$
1 arriba | la primera versión
2 abajo | la suma de las tres
:::
Reciben 267, 233 y 100 personas. Con la regla de Thompson serían 360, 180 y 60. La segunda versión recibe más gente porque todavía podría ganar.

## Problemas
### Dos versiones
Hay dos versiones. La probabilidad de que la primera sea la mejor es de 0.8 y la de la segunda, 0.2. Con la regla de la fórmula, ¿qué parte de la siguiente ronda recibe la primera?
:::respuesta 0.5
Correcto. Con dos versiones siempre sale la mitad, porque la duda sobre una es la misma que sobre la otra.
:::
:::si 0.8
Esa es la regla de Thompson.
:::
:::si 0.16
Falta dividir entre la suma.
:::
:::pista
$0.8\cdot0.2$ y $0.2\cdot0.8$.
:::
:::solución
$0.16/(0.16+0.16)=0.5$.
:::
### Lo que se gana durante la prueba
Tres mensajes logran que conteste el 10, el 20 y el 30 %. Hay 900 llamadas. Un reparto adaptativo termina dando 150, 150 y 600. ¿Cuántas personas más contestan que con un reparto parejo?
:::respuesta 45 personas
Correcto: 225 contra 180.
:::
:::si 90
Eso sería dando las 900 llamadas al mejor mensaje, que al inicio no se conoce.
:::
:::si 225
Es el total que contesta. Falta restar lo que logra el reparto parejo.
:::
:::pista
Parejo: $300\cdot(0.1+0.2+0.3)$.
:::
:::solución
$150\cdot0.1+150\cdot0.2+600\cdot0.3=225$, y $225-180=45$.
:::
### Cuándo no sirve
¿En cuál de estos casos un reparto adaptativo **no** ayuda?
:::opciones
- Tres modalidades de un curso, con el empleo medido al año :: Correcto. Cuando llegue el primer resultado, ya se habrá asignado a todos.
- Cinco asuntos para un correo que se envía cada semana :: Es el caso ideal: muchas versiones y respuesta en días.
- Cuatro guiones para que la gente acepte una encuesta telefónica :: Se sabe en el momento si aceptó.
:::
:::pista
¿Cuándo se conoce el resultado de una ronda?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los promedios salen torcidos.** Una versión que empezó con mala suerte recibe poca gente y no tiene ocasión de recuperarse. Su promedio queda, en general, por debajo del verdadero.
- **Si algo cambia con el tiempo,** la versión que recibió más gente al final se compara mal. Se compara dentro de cada ronda, o se reserva una parte de la gente para un sorteo parejo.
- **No responde si el programa sirve.** Para eso hace falta un grupo sin programa con bastante gente.
- **Complica el trabajo.** Hay que tener los resultados de una ronda antes de asignar la siguiente.

## Para el informe
:::anota
"Se probaron seis versiones en 17 rondas, {1:con más gente para las que iban mejor}, según una regla escrita antes de empezar. {2:La probabilidad de que la versión elegida sea la mejor es de 75 %}. {3:Los porcentajes de las versiones descartadas se basan en poca gente}."
1 arriba | cómo se repartió
2 abajo | qué tan segura es la elección
3 abajo | lo que no se debe comparar
:::

## Dónde leerlo
- Kasy y Sautmann, 2021, <a href="https://maxkasy.github.io/home/files/papers/adaptiveexperimentspolicy.pdf" target="_blank" rel="noreferrer">Adaptive Treatment Assignment in Experiments for Policy Choice</a>, en inglés. De ahí salen la regla y las cifras de India.
- VoxDev, <a href="https://voxdev.org/topic/methods-measurement/adaptive-experiments-policy-research" target="_blank" rel="noreferrer">Adaptive experiments for policy research</a>, en inglés. Lo mismo, sin fórmulas.
- Nie y otros, <a href="https://proceedings.mlr.press/v84/nie18a.html" target="_blank" rel="noreferrer">Why Adaptively Collected Data Have Negative Bias</a>, en inglés. Solo se leyó el resumen.
