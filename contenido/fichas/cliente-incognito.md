---
en: mystery shopping, simulated client, standardized patient
simbolos: ["σ_L", "σ_v", L, v]
alias: [cliente incógnito, comprador misterioso, cliente simulado, paciente simulado, evaluación de atención, visitas encubiertas, mystery shopper, standardized patient]
preguntas: ["¿Cómo mido la atención real en una oficina?", "¿Cuántas visitas por local?", "¿Puedo sancionar a alguien por una visita?"]
respuesta: "Es una visita de alguien entrenado que se hace pasar por usuario y anota qué ocurrió. Mide lo que se hace, y una sola visita dice poco de un local."
formula: |
  $$V(\bar y)=\n{1}{\frac{\sigma_L^2}{L}}+\n{2}{\frac{\sigma_v^2}{L\,v}}$$
  1 abajo | cuánto difieren los locales entre sí
  2 arriba | cuánto cambia un mismo local de una visita a otra
  lee | la varianza entre locales dividida entre los locales, más la varianza entre visitas dividida entre todas las visitas.
figura: cliente-incognito
confunde:
  - [nps, "**\"El puntaje de las visitas dice qué tan satisfecha está la gente.\"** Es falso. Dice si se cumplió lo que pide el protocolo. Un trato puede cumplir todo y dejar a la gente descontenta. La satisfacción se pregunta a usuarios de verdad."]
---
## La idea
Si preguntas a los usuarios si les ofrecieron el recibo, no se acuerdan. Si pones a un observador con libreta, todos lo ofrecen. **Un visitante que nadie reconoce ve un día normal.** En salud el mismo método se llama paciente simulado.

**Lo que se prepara:**

- **La situación:** qué va a pedir y qué contesta si le preguntan. Igual en todas las visitas.
- **La ficha:** hechos de sí o no. "Saludó antes de un minuto", no "fue amable".
- **Quién visita:** gente parecida a los usuarios. Conviene sortear a quién le toca cada local, porque el trato cambia según el sexo o la apariencia.
- **El registro:** se llena al salir, en los minutos siguientes.

**Cuántas visitas.** Con un número fijo de visitas, para la nota de toda la red conviene ir a **más locales y no más veces al mismo**. Para la nota de un local en particular hacen falta varias.

**Lo que se debe avisar.** Es un engaño, y tiene reglas. Al personal se le informa antes de que habrá visitas en un período amplio, sin la fecha ni la situación. No se pide nada que haga daño ni que quite tiempo a una urgencia. Los nombres no van en el informe.

## Un ejemplo resuelto
Son datos inventados. Se evalúa una red de oficinas con una ficha de 0 a 100. Las oficinas difieren entre sí en 12 puntos y una misma oficina cambia 16 de una visita a otra. Alcanza para 80 visitas.

| Reparto | Error estándar de la red |
|:--|--:|
| 40 oficinas, 2 visitas | 2.6 |
| 80 oficinas, 1 visita | 2.2 |

:::anota
$$\n{1}{\frac{12^2}{40}}+\n{2}{\frac{16^2}{80}}=3.6+3.2=6.8$$
1 abajo | por no ir a todas las oficinas
2 abajo | por lo que cambia cada visita
:::
La raíz de 6.8 es 2.6.

**Para una sola oficina** cuenta solo la segunda parte. Con una visita el margen es $1.96\cdot16=\pm31$ puntos. Con cuatro, $\pm16$. **Una nota de 60 con una visita no distingue a una oficina buena de una mala.**

## Problemas
### Error de una red
Visitas 50 locales, dos veces cada uno. Los locales difieren en 10 puntos y un mismo local, en 20 de una visita a otra. ¿Cuál es el error estándar de la nota de la red?
:::respuesta 2.45 0.03 puntos
Correcto.
:::
:::si 6
Esa es la varianza. Falta la raíz.
:::
:::si 3.16
Contaste 50 visitas. Son dos por local: 100.
:::
:::pista
$100/50+400/100$.
:::
:::solución
$$\sqrt{2+4}=2.45$$
:::
### Sanción por una visita
Una gerente quiere amonestar a un vendedor que sacó 45 de 100 en su única visita. ¿Qué le dices?
:::opciones
- Que una visita no alcanza para juzgar a una persona :: Correcto. Pudo ser un mal momento, o la visita. Se usa para ver qué falla en toda la red y qué capacitar.
- Que está bien, porque la ficha es objetiva :: Los hechos pueden estar bien anotados. Falta saber si ocurre siempre o fue ese día.
- Que se compare con la encuesta de satisfacción :: Mide otra cosa, y tampoco habla de ese vendedor.
:::
:::pista
¿Cuánto cambia la nota de un mismo local de una visita a otra?
:::
:::solución
La primera. Además, si la gente siente que es una trampa, empieza a buscar al visitante en lugar de atender.
:::

## Cuándo no vale
- **Si el personal sospecha,** la visita ya no mide un día normal. Al terminar se pregunta si notaron algo. En estudios de salud lo notaron entre 0 y 5 % de las veces.
- **Lo que pide la ficha puede cambiar todo.** Con unas mismas visitas por síntomas de tuberculosis, la atención correcta fue 17 % con una definición amplia y 0.9 % con una estricta. Se define antes de salir.
- **Pocos visitantes hacen muchas visitas.** Si uno es más severo, eso pesa en decenas de notas. Se reparten y se comparan entre sí, como en [[kappa|acuerdo entre codificadores]].
- **Solo cubre situaciones que se pueden actuar.** Un reclamo largo o un trámite con documentos propios no se puede simular.
- **No mide cuánto se demora un trámite completo.** Para eso se sigue a usuarios reales: ve [[camino-usuario|recorrido de un usuario]].

## En R
```r
ee <- function(sL, sv, L, v) sqrt(sL^2 / L + sv^2 / (L * v))
round(c(ee(12, 16, 40, 2), ee(12, 16, 80, 1)), 1)      # 2.6 y 2.2
round(1.96 * 16 / sqrt(c(1, 4)))                        # 31 y 16, un solo local
```

## Para el informe
:::anota
"En 80 visitas a 40 oficinas, {1:el recibo se ofreció en 52 (65 %)}. {2:Los resultados son de la red y no de cada oficina}, porque cada una tuvo dos visitas."
1 arriba | un hecho, con su cuenta
2 abajo | para qué no alcanza
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6904318" target="_blank" rel="noreferrer">Cómo usar pacientes simulados (2019)</a>, abierto y en inglés. Casos, entrenamiento, permisos y las cifras de tuberculosis.
- <a href="https://www.ipsos.com/sites/default/files/ct/publication/documents/2025-03/DemystifyingMysteryShopping_IpsosViews.pdf" target="_blank" rel="noreferrer">Ipsos (2025)</a>, abierto y en inglés. En qué se diferencia de una encuesta a clientes. Lo escribe una empresa que vende el servicio.
- @lohr(5.3) trata la varianza de dos etapas, que es la fórmula de aquí.
