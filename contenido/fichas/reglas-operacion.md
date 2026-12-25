---
en: program assignment rules, operational rules
alias: [reglas de operación, reglas de asignación, criterio de selección de beneficiarios, elección del método, assignment rules, operational rules]
preguntas: ["¿Qué método me permite el diseño del programa?", "¿Con quién comparo si el programa ya tiene sus reglas?"]
respuesta: "Son las reglas con que un programa reparte sus cupos: a quién admite, si alcanza para todos y cuándo llega. De ellas sale el grupo de comparación."
figura: reglas-operacion
confunde:
  - [metodos, "**\"Primero se elige el mejor método y después se adapta el programa.\"** Es falso. Las reglas del programa dicen qué comparaciones existen. Esta ficha lleva de la regla al método; la otra dice qué supone cada método."]
  - [evaluabilidad, "Pregunta si conviene evaluar ya. Aquí se supone que sí y se busca con quién comparar."]
---
## La idea
Una municipalidad dará 1000 becas y se inscriben 3400 jóvenes. Antes de hablar de métodos, la consultora pide el reglamento. Dice que 400 becas van a jóvenes con discapacidad y que las demás se asignan entre los que cumplen los requisitos.

Sobran inscritos y no hay un orden entre ellos. Se pueden sortear 600 becas entre 3000 personas. Quienes no ganen serán el grupo de comparación, y repartir así también es una forma justa de asignar lo que no alcanza.

Esas son las **reglas de operación** (*operational rules*) del programa. Tres preguntas bastan para leerlas:

1. **¿Alcanza para todos?** Si no alcanza, alguien queda fuera y puede servir de comparación.
1. **¿Con qué criterio se elige?** Un puntaje, un orden de llegada, una decisión de alguien o ninguno.
1. **¿Entran todos a la vez?** Si entran por etapas, los últimos sirven de comparación para los primeros.

| Lo que dice la regla | Con quién se compara | Método |
|---|---|---|
| Faltan cupos y nadie tiene prioridad | Quienes no salieron sorteados | [[sorteo|asignación por sorteo]] |
| Un puntaje con un corte | Quienes quedaron apenas al otro lado | [[rd|regresión discontinua]] |
| Llega por etapas y el orden se puede sortear | Quienes todavía esperan | [[por-fases|entrada por fases]] |
| Llega por etapas en un orden ya decidido | El cambio de quienes todavía esperan | [[did|diferencias en diferencias]] |
| Cualquiera puede entrar cuando quiera | Quienes no recibieron una invitación sorteada | [[invitacion|sorteo de una invitación]] |
| Llega a todos el mismo día | La tendencia anterior | [[series-interrumpidas|series de tiempo interrumpidas]] |

## Un ejemplo resuelto
En el caso de las becas, primero se apartan las que ya tienen dueño:
:::anota
$$\frac{\n{1}{1000-400}}{\n{2}{3400-400}}=\frac{600}{3000}=\n{3}{0.2}$$
1 arriba | becas que quedan por asignar
2 abajo | inscritos sin prioridad
3 arriba | probabilidad de ganar una beca
:::
Los 400 jóvenes con prioridad reciben la beca y quedan fuera de la comparación, porque ninguno pudo perder. El efecto que se estima es el de los otros 3000.

## Problemas
### Probabilidad de entrar
Un programa tiene 500 cupos y 900 inscritos. Cien inscritos tienen prioridad y entran seguro. Si los demás cupos se sortean, ¿qué probabilidad tiene de entrar un inscrito sin prioridad?
:::respuesta 0.5
Correcto.
:::
:::si 0.56
Ahí entran los cien que no participan del sorteo, arriba y abajo de la división.
:::
:::si 0.44
Restaste los cien cupos pero no a los cien inscritos.
:::
:::pista
Quita a los que entran seguro de los cupos y de los inscritos.
:::
:::solución
$(500-100)/(900-100)=400/800=0.5$.
:::
### Programa con puntaje de pobreza
Un bono se entrega a todos los hogares con un puntaje de pobreza de 40 o menos. El puntaje se calcula igual para todos y nadie elige. ¿Qué comparación permite?
:::opciones
- Hogares con 39 y 40 puntos frente a hogares con 41 y 42 :: Correcto. Son casi iguales y unos recibieron el bono y otros no.
- Todos los que recibieron frente a todos los que no :: Los de 10 puntos son mucho más pobres que los de 90. Ya eran distintos.
- Ninguna, porque no hubo sorteo :: El corte da una comparación creíble, aunque solo cerca de los 40 puntos.
:::
:::pista
¿Quiénes se parecen y tuvieron distinta suerte?
:::
:::solución
La primera. Es [[rd|regresión discontinua]]. Antes de usarla hay que comprobar que nadie haya podido mover su puntaje.
:::
### Servicio abierto
Una línea gratuita de orientación atiende a quien llame. No se puede negar el servicio a nadie. ¿Cómo se consigue un grupo de comparación?
:::opciones
- Se sortea a quién se le envía un mensaje que la recomienda :: Correcto. Nadie queda excluido, y el mensaje hace que unos la usen más que otros.
- Se compara a quienes llamaron con quienes no llamaron :: Llama quien tiene el problema o más iniciativa. Ya eran distintos.
- Se sortea a quién se le contesta :: Eso negaría un servicio que está abierto a todos.
:::
:::pista
No se puede sortear el servicio. ¿Qué otra cosa sí?
:::
:::solución
La primera. Es el [[invitacion|sorteo de una invitación]].
:::

## Cuándo no vale
- **La regla escrita puede no ser la que se aplicó.** Conviene pedir la lista real de quienes entraron y revisar cuántos no la cumplen.
- **Una lista por orden de llegada no es un sorteo.** Quien se inscribe primero suele tener más información o más interés.
- **Cambiar una regla para evaluar tiene un costo.** Si el puntaje existe para atender primero a los más pobres, no se reemplaza por un sorteo. Se puede sortear solo entre quienes tienen puntajes parecidos.

## Para el informe
:::anota
"Hubo {1:3000 inscritos sin prioridad para 600 becas}, que se asignaron por sorteo público. {2:Los 400 jóvenes con prioridad no forman parte de la comparación}."
1 arriba | la regla que hace posible comparar
2 abajo | para quiénes no vale el resultado
:::

## Dónde leerlo
- Gertler y otros, <a href="https://documents1.worldbank.org/curated/en/823791468325239704/pdf/Impact-evaluation-in-practice.pdf" target="_blank" rel="noreferrer">Impact evaluation in practice</a>, Banco Mundial, en inglés. Desarrolla cómo pasar de las reglas del programa al método. Aquí se leyeron sus primeros capítulos, no el libro completo.
- J-PAL, <a href="https://www.povertyactionlab.org/sites/default/files/Resource%20Hub_Read_%20HT%20Randomize%20Methods%20w_%20Examples.pdf" target="_blank" rel="noreferrer">formas de sortear, con ejemplos</a>, en inglés. Dice en qué situación sirve cada una.
