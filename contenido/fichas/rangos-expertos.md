---
en: expert elicitation, IDEA protocol, calibration
simbolos: []
alias: [juicio de expertos, estimación de expertos, elicitación, exceso de confianza, Delphi, expert elicitation, overconfidence, protocolo IDEA]
preguntas: ["No hay datos. ¿Cómo pido una estimación a quien conoce el tema?", "¿Cómo junto las opiniones de varios expertos?"]
respuesta: "Se pide a cada persona, por separado, un mínimo, un máximo, su mejor estimación y qué tan segura está. Después conversan, corrigen y se promedia."
confunde:
  - [grupos-focales, "Un grupo focal recoge cómo habla y piensa la gente. Aquí se buscan números, y se cuida que nadie los dé mirando a otro."]
  - [conjugados, "Con lo que dicen los expertos se puede armar lo que se creía antes de los datos. Esa ficha explica cómo se junta con los datos."]
---
## La idea
A veces el dato no existe y alguien con experiencia puede dar uno razonable. Preguntar "¿cuánto crees que será?" trae dos problemas conocidos:
- **Exceso de confianza.** La gente da rangos demasiado angostos.
- **Arrastre.** Quien habla primero, o el jefe, mueve a los demás.

Un procedimiento probado, llamado **IDEA**, los reduce en cuatro pasos:
1. **Investigar.** Cada persona responde sola, después de aclarar la pregunta.
1. **Discutir.** Se muestran las respuestas sin nombre y se conversa sobre las razones.
1. **Estimar.** Cada una corrige la suya, otra vez en privado.
1. **Juntar.** Se promedian los mínimos, los máximos y las mejores estimaciones.

**La pregunta tiene cuatro partes y en este orden:** el valor más bajo que ves posible, el más alto, tu mejor estimación, y qué tan segura estás de que el valor real caiga entre los dos. Empezar por los extremos evita quedarse pegado al primer número.

**Cuántas personas.** En ese estudio, grupos de 5 a 9 funcionaron bien y sumar decenas no mejoró. Una de cada cuatro se retiró en el camino, así que se invita a más.

## Un ejemplo resuelto
Una supervisora estima que una entrevista durará entre 90 y 130 minutos, con 110 como mejor valor, y dice estar 60 % segura. Para comparar con otras personas, todos los rangos se llevan a 80 %. Cada lado se estira en la misma proporción:
:::anota
$$110+(130-110)\times\n{1}{\frac{80}{60}}=\n{2}{136.7}$$
1 abajo | de 60 a 80 % de seguridad
2 arriba | nuevo máximo, en minutos
:::

El mínimo queda en $110-20\times80/60=83.3$.

**¿Se le puede creer?** Se revisan estimaciones anteriores. Si dio 10 rangos de 80 %, unos 8 deberían haber acertado. Si solo acertó 5, sus rangos son angostos. A alguien bien calibrado le pasa eso, o algo peor, 3 de cada 100 veces.

## Problemas
### Rango llevado a 80 %
Una persona da un rango de 40 a 60, con 50 como mejor valor, y dice estar 50 % segura. ¿Cuál es el máximo si se lleva a 80 %?
:::respuesta 66 0.1
Correcto.
:::
:::si 60
Ese es el máximo con 50 % de seguridad. Hace falta un rango más ancho.
:::
:::si 96
Estiraste el valor completo. Se estira la distancia hasta la mejor estimación.
:::
:::pista
La distancia es 10. Se multiplica por $80/50$.
:::
:::solución
$50+10\times1.6=66$.
:::
### Rangos que acertaron
Un especialista dio 20 rangos de 80 %. El valor real cayó dentro en 11. ¿En qué porcentaje acertó?
:::respuesta 55 % 0.1
Correcto. Sus rangos son demasiado angostos.
:::
:::pista
$11/20$.
:::
:::solución
$11/20=55\,\%$. Si va a seguir opinando, conviene mostrarle este resultado: es de las pocas cosas que corrigen el exceso de confianza.
:::
### Reunión con la gerencia
En una reunión, la gerente dice "yo creo que unos 200 mil" y luego pide la opinión de los demás. Todos dicen entre 180 y 220. ¿Qué vale ese acuerdo?
:::opciones
- Poco: es en gran parte la respuesta de una sola persona :: Correcto. Se repite por escrito y por separado antes de conversar.
- Mucho, porque cinco personas coinciden :: No son cinco opiniones independientes.
- Lo mismo que el promedio de los cinco :: El promedio de copias sigue siendo la copia.
:::
:::pista
¿Qué escucharon antes de responder?
:::
:::solución
La primera. Quien tiene más autoridad opina al final, o no opina.
:::

## Cuándo no vale
- **Si el dato se puede medir,** se mide. Un piloto de 30 entrevistas vale más que diez opiniones.
- **La experiencia tiene que ser sobre esa pregunta.** Saber mucho de salud no ayuda a estimar costos de transporte.
- **Con intereses de por medio,** quien se beneficia de un número alto no es una fuente neutral.
- **Estirar en proporción** es una convención sencilla. Puede dar un mínimo imposible, como un costo negativo.
- **Si se busca un acuerdo y no un número,** se usan rondas: ve [[delphi|método Delphi]].

## En R
```r
a80 <- function(min, max, mejor, seg) mejor + (c(min, max) - mejor) * 80 / seg
a80(90, 130, 110, 60)                                                    # 83.3 y 136.7
pbinom(5, 10, .8)                                                        # 0.033
```

## Para el informe
"Seis personas con experiencia en campo estimaron la duración por separado y la revisaron después de conversar. El rango promedio, llevado a 80 % de seguridad, es de 85 a 135 minutos."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6014637" target="_blank" rel="noreferrer">El estudio que puso a prueba el protocolo IDEA</a>, en inglés: cómo se pregunta, cómo se junta y cuánto acertaron los grupos.
