---
en: terms of reference
simbolos: []
alias: [términos de referencia, TdR, TDR, terms of reference, ToR, bases, matriz de evaluación, propuesta técnica]
preguntas: ["¿Qué deben decir los términos de referencia de una evaluación?", "¿Qué reviso antes de presentar una propuesta?"]
respuesta: "Es el documento con el que se contrata una evaluación. Dice qué se quiere saber, para decidir qué, con qué alcance, en qué plazo y con cuánto dinero."
figura: terminos-referencia
confunde:
  - [criterios-evaluacion, "**\"Los términos ya dicen el método, así que solo hay que cotizar.\"** Es falso. Si el método pedido no responde la pregunta, el informe tampoco lo hará. Los criterios ayudan a escribir las preguntas. Aquí se revisa si preguntas, método, plazo y presupuesto concuerdan."]
---
## La idea
Los **términos de referencia** (*terms of reference*) los escribe quien contrata. Quien propone los lee buscando si lo pedido se puede hacer. Las partes que no pueden faltar son estas:

| Parte | Qué debe quedar claro | Señal de problema |
|---|---|---|
| Contexto | Qué es el programa y a cuántos llega | No dice cuándo empezó |
| Uso | Quién decidirá qué, y cuándo | "Para conocer los avances" |
| Preguntas | Cuáles, en orden de importancia | Más de siete, todas prioritarias |
| Alcance | Zonas, periodo y población | "A nivel nacional", sin decir para qué grupos |
| Método | Qué se espera y qué se deja abierto | Pide impacto y no hay con quién comparar |
| Datos | Qué bases se entregarán y en qué estado | "Se facilitará la información disponible" |
| Productos | Informes, base de datos, plazos de revisión | No pide la base ni el código |
| Presupuesto | Monto o rango | Solo el número de encuestas |

**Una tabla ordena la propuesta.** Se llama matriz de evaluación y lleva una fila por pregunta: qué indicador la responde, de dónde sale el dato, con qué método se analiza y qué se supone. Si una pregunta se queda sin fila, no se va a responder. Si un dato no sirve a ninguna pregunta, no se recoge.

**Revisión de coherencia.** Las inconsistencias más costosas son tres: preguntar por impacto sin grupo de comparación, pedir resultados por región con una muestra que solo alcanza para el total, y un plazo menor que el tiempo que el programa necesita para producir un cambio.

## Problemas
### Muestra para cada región
Los términos piden un margen de ±5 puntos con 95 % de confianza **en cada una** de 6 regiones, y ofrecen presupuesto para 1200 encuestas. Con muestra aleatoria simple y $P=0.5$, ¿cuántas encuestas hacen falta en total?
:::respuesta 2305 6 encuestas
Correcto: 385 por región, casi el doble de lo que hay.
:::
:::si 385
Ese es el tamaño para una región. Hacen falta seis.
:::
:::si 1200
Con 1200 toca a 200 por región, y el margen de cada una es de ±6.9.
:::
:::pista
Calcula primero la muestra de una región: $1.96^2\cdot0.25/0.05^2$.
:::
:::solución
Cada región necesita $1.96^2\cdot0.25/0.05^2=384.2$ encuestas. En seis son 2305, y 2310 si se redondea cada región hacia arriba. Con 200 por región, el margen es $98/\sqrt{200}=6.9$ puntos. Si la muestra va por conglomerados, se multiplica además por el [[deff|efecto de diseño]].
:::
### Pregunta que no concuerda con los datos
Los términos preguntan "¿cuál fue el impacto en la anemia?". El programa atendió a todos los distritos de la región desde el primer día y no hay registros anteriores. ¿Qué se propone?
:::opciones
- Decirlo en la propuesta y ofrecer una pregunta que sí se pueda responder :: Correcto. Por ejemplo, si el servicio llegó a quienes más lo necesitan y si se cumplen los pasos previos a la mejora.
- Un antes y después con lo que la gente recuerde :: Nadie recuerda su hemoglobina de hace dos años, y tampoco habría con quién comparar.
- Aceptar y aclararlo en las limitaciones del informe final :: El cliente se entera cuando ya pagó por una respuesta que no tendrá.
:::
:::pista
¿Con quién se compararía?
:::
:::solución
La primera. Si se puede, se busca también otra región parecida con datos propios, como los de una encuesta nacional.
:::
### Preguntas de más
Los términos traen 22 preguntas para una evaluación de tres meses. ¿Qué se hace primero?
:::opciones
- Pedir la decisión que se tomará y ordenar las preguntas según ella :: Correcto. Muchas se agrupan, y otras se responden con datos que ya existen.
- Cotizar las 22 y dejar que el cliente recorte :: Recortaría por precio, sin saber cuáles se necesitan para decidir.
- Responderlas todas con menos detalle :: Quedarían 22 respuestas que no sostienen ninguna decisión.
:::
:::pista
¿Para qué se quieren las respuestas?
:::
:::solución
La primera. La guía del gobierno británico sugiere quedarse con unas seis o siete preguntas principales.
:::

## Cuándo no vale
- **Un modelo de términos no reemplaza la conversación.** El documento suele escribirlo alguien distinto de quien usará el resultado.
- **Fijar todo el método en los términos** impide que quien propone sugiera algo mejor. Se fija la pregunta y lo que no se negocia.
- **Una buena propuesta técnica puede perder por precio.** Las bases dicen cuánto pesa cada parte: conviene calcular el [[puntaje-propuesta|puntaje]] y el [[costo-encargo|costo real]] antes de presentarse.
- **Quien diseñó el programa no debería evaluarlo solo.** Si no hay alternativa, se declara.

## Para el informe
:::anota
"La pregunta 3, sobre impacto, {1:no se puede responder con los datos disponibles}. Se propone {2:reemplazarla por la cobertura en los distritos más pobres}."
1 arriba | qué no se puede, antes de firmar
2 abajo | qué se ofrece en su lugar
:::

## Dónde leerlo
- Banco Mundial, <a href="https://documents1.worldbank.org/curated/en/209341599772583527/pdf/Writing-Terms-of-Reference-for-an-Evaluation-A-How-to-Guide.pdf" target="_blank" rel="noreferrer">Writing Terms of Reference for an Evaluation</a>, con una lista de revisión. En inglés.
- Gobierno del Reino Unido, <a href="https://www.gov.uk/government/publications/the-magenta-book" target="_blank" rel="noreferrer">Magenta Book</a>, sobre el número de preguntas. En inglés.
