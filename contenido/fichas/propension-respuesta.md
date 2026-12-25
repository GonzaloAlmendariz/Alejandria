---
en: response propensity weighting, weighting classes
simbolos: ["φ"]
alias: [propensión a responder, pesos por falta de respuesta, clases de ajuste, response propensity, weighting class adjustment, quintiles de propensión, modelo de no respuesta]
preguntas: ["¿Con qué variables corrijo la falta de respuesta?", "¿Cómo se usa un modelo para los que no contestaron?"]
respuesta: "Con lo que se sabe de todos los sorteados se estima quién contesta menos. Se forman grupos, y en cada uno el peso se divide entre su tasa de respuesta."
formula: |
  $$w'_i=\frac{\n{1}{w_i}}{\n{2}{\hat\varphi_g}}$$
  1 arriba | peso del sorteo
  2 abajo | parte del grupo que contestó
  lee | el peso del sorteo, dividido entre la tasa de respuesta de su grupo.
figura: propension-respuesta
confunde:
  - [pesos-participacion, "**\"Mientras mejor prediga quién contesta, mejor el ajuste.\"** Es falso. La variable tiene que relacionarse también con lo que se pregunta. En la otra ficha no hubo sorteo. Aquí sí, y se sabe a quién se invitó y no contestó."]
---
## La idea
Se sortearon 1000 casas y contestaron 600. De las 400 que faltan se sabe algo: la zona, el tipo de casa, si hay reja.

**Se junta a casas con la misma tendencia a contestar.** En las casas contesta el 80 %. En edificios con portero, el 40 %. Cada edificio que contestó representa también a los que no.

**Con muchas variables, un modelo las resume.** Una regresión logística da a cada casa una probabilidad de contestar. Se ordenan y se parten en cinco grupos. Dentro de cada grupo se usa la tasa real.

**Qué variables entran.** Hay cuatro casos:

| La variable se relaciona con | Contestar | El tema | Qué hace |
|:--|:--|:--|:--|
| Las dos cosas | sí | sí | **Quita sesgo** |
| Solo contestar | sí | no | Agranda el error |
| Solo el tema | no | sí | Puede bajar el error |
| Ninguna | no | no | Nada |

**Un caso real.** En una encuesta de mayores en Estados Unidos, el número de visitas predecía muy bien quién contestaba, y casi nada del ingreso. Al incluirlo, los pesos se volvieron más desiguales y no hubo señal de que quitara sesgo. Lo dejaron fuera.

## Un ejemplo resuelto
Son datos inventados. Todas las viviendas tienen un peso de 50:

| | Sorteadas | Contestan | Tasa | Peso nuevo | Tiene internet |
|:--|--:|--:|--:|--:|--:|
| Casas | 500 | 400 | 0.80 | 62.5 | 40 % |
| Edificios | 500 | 200 | 0.40 | 125 | 80 % |

:::anota
$$\frac{50}{\n{1}{0.40}}=\n{2}{125}$$
1 abajo | contestó el 40 %
2 arriba | cada edificio vale por dos y medio
:::
**Sin corregir:** $\frac{160+160}{600}=53$ %. **Corregido:** $0.5\cdot40+0.5\cdot80=60$ %.

## Problemas
### Peso corregido
Una vivienda tiene un peso de 30. En su grupo contestó el 75 %. ¿Cuál es su peso corregido?
:::respuesta 40
Correcto.
:::
:::si 22.5
Multiplicaste. Las que contestaron tienen que representar también a las que faltan, así que pesan más.
:::
:::si 37.5
Sumaste la cuarta parte de 30. El peso se divide entre 0.75.
:::
:::pista
$30/0.75$.
:::
:::solución
$$\frac{30}{0.75}=40$$
:::
### Porcentaje corregido
Se sortearon 300 viviendas urbanas y 100 rurales. Contestó el 50 % de las urbanas y el 90 % de las rurales. Tiene el servicio el 80 % de las urbanas y el 20 % de las rurales que contestaron. ¿Qué porcentaje lo tiene, ya corregido?
:::respuesta 65 %
Correcto.
:::
:::si 57.5
Usaste solo a las que contestaron, sin corregir: 150 urbanas y 90 rurales.
:::
:::si 50
Promediaste las dos zonas como si fueran iguales de grandes.
:::
:::pista
Entre las sorteadas, tres de cada cuatro son urbanas.
:::
:::solución
$$0.75\cdot80+0.25\cdot20=65$$
:::
### Elección de variables
El tema es el uso de la posta. ¿Qué variable conviene más para formar los grupos?
:::opciones
- La distancia a la posta, si los lejanos contestan menos :: Correcto. Se relaciona con las dos cosas.
- El color de la fachada, si los de fachada clara contestan más :: Predice quién contesta y no dice nada de la posta.
- El número de visitas que hizo el encuestador :: Suele predecir muy bien quién contesta. Si no se relaciona con la posta, solo desiguala los pesos.
:::
:::pista
¿Cuál se relaciona con contestar y también con la posta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No se sabe nada de los que faltan.** Se pide al encuestador que anote el tipo de casa y la zona en todas, también donde nadie abre.
- **Un grupo casi no contestó.** Con 5 % de respuesta, cada uno pesaría 20 veces más. Se une con otro.
- **La razón de no contestar es el tema.** Si las familias con un enfermo no abren, ninguna fachada lo dice.
- **Ya se ajusta después al censo.** Se hacen los dos: primero este, con los sorteados. Después la [[calibracion|calibración]].

## En R
```r
g <- data.frame(tipo = c("casa", "edificio"), n = c(500, 500), resp = c(400, 200), si = c(40, 80))
g$tasa <- g$resp / g$n; g$peso <- 50 / g$tasa
with(g, round(c(peso, sin = sum(resp * si) / sum(resp), con = sum(resp * peso * si) / sum(resp * peso)), 1))    # 62.5 125.0 53.3 60.0
c(30 / .75, .75 * 80 + .25 * 20)         # 40 65
# Con muchas variables: glm(contesta ~ zona + tipo + reja, family = binomial, data = sorteadas)
```

## Para el informe
:::anota
"Los pesos se corrigieron por falta de respuesta en {1:cinco grupos, formados con un modelo de zona, tipo de vivienda y nivel del barrio}. Las tasas van de {2:41 % a 83 %}. {3:El ajuste subió el acceso a internet de 53 % a 60 %}."
1 arriba | con qué se formaron
2 abajo | cuánto difieren
3 abajo | qué cambió
:::

## Dónde leerlo
- @lohr(8.4), sobre modelos para la falta de respuesta.
- <a href="https://hrs.isr.umich.edu/sites/default/files/biblio/HRS_Weights_Wagner_etal_0.pdf" target="_blank" rel="noreferrer">Un estudio con la encuesta de mayores de Estados Unidos</a>, abierto y en inglés. Por qué dejaron fuera el número de visitas.
