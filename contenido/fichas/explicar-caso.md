---
en: Shapley values, SHAP, local explanation
simbolos: []
alias: [SHAP, valores de shapley de un caso, explicar una predicción, explicación local, por qué el modelo dijo eso, razones de un puntaje, waterfall, LIME]
preguntas: ["¿Por qué el modelo rechazó a esta persona?", "¿Qué dice un gráfico SHAP?"]
respuesta: "Reparte la distancia entre la predicción de una persona y la predicción promedio. Cada dato recibe lo que agrega, en promedio, según el orden en que se conoce."
formula: |
  $$\n{1}{300}+\n{2}{125}+\n{3}{75}=500$$
  1 arriba | predicción promedio, sin saber nada
  2 abajo | lo que agrega saber la zona
  3 arriba | lo que agrega saber el tamaño
  lee | trescientos más ciento veinticinco más setenta y cinco da quinientos.
figura: explicar-caso
confunde:
  - [importancia-variables, "Es el mismo reparto, aplicado a lo que explica un modelo para todos. Aquí se aplica a una sola persona."]
  - [efecto-en-modelo, "**\"La edad le sumó 5, así que si fuera mayor le sumaría más.\"** Es falso. El reparto explica esta predicción y no dice qué pasaría con otra edad."]
---
## La idea
Una persona pregunta por qué el modelo le puso 500 soles de alquiler si el promedio es 300. Hay 200 soles que explicar, y el modelo usó la zona y el tamaño.

**Se van revelando los datos uno por uno.** Si primero se sabe la zona, la predicción sube a 400: la zona agregó 100. Al saber después el tamaño llega a 500: el tamaño agregó 100. En el otro orden, el tamaño agrega 50 y la zona 150.

El orden no debería importar, así que **se promedian todos los órdenes**.

:::anota
$$\text{zona}=\frac{\n{1}{100}+\n{2}{150}}{2}=125$$
1 arriba | si se conoce primero
2 abajo | si se conoce después
:::

**Lo que cumple:** las partes suman exactamente la distancia al promedio, dos datos que aportan lo mismo reciben lo mismo, y un dato que el modelo no usa recibe cero.

**Lo que no dice:**
- **Qué cambiar para obtener otro resultado.** Eso se prueba cambiando el dato y volviendo a predecir.
- **Que el dato sea una causa.**
- **Cuánto vale "en general".** Depende de con qué grupo se compara. Frente a otro promedio, el reparto es otro.

## Un ejemplo resuelto
Un modelo de alquileres, datos inventados. Se le pregunta con lo que se sabe en cada momento:

| Lo que se sabe | Predicción |
|:--|--:|
| Nada | 300 |
| Solo la zona | 400 |
| Solo el tamaño | 350 |
| Las dos cosas | 500 |

| | Primero | Después | Promedio |
|:--|--:|--:|--:|
| Zona | $400-300=100$ | $500-350=150$ | **125** |
| Tamaño | $350-300=50$ | $500-400=100$ | **75** |
| Suma | | | 200 |

La suma es 200, la distancia entre 500 y 300. **Se le puede decir a la persona:** "Su departamento está 200 soles sobre el promedio. De eso, 125 se deben a la zona y 75 al tamaño."

## Problemas
### Una parte
Un puntaje de crédito promedio es 600. Con el ingreso sube a 640. Solo con el historial, a 620. Con los dos, 700. ¿Cuánto le toca al ingreso?
:::respuesta 60 0.5
Correcto.
:::
:::si 40
Eso es si el ingreso se conoce primero. Falta promediar con el otro orden.
:::
:::si 80
Eso es si se conoce después: $700-620$. Falta promediar.
:::
:::pista
Los dos aportes son 40 y 80.
:::
:::solución
$(40+80)/2=60$. Al historial le toca $(20+60)/2=40$, y juntos dan 100.
:::
### Lo que falta
La predicción promedio es 0.20 y la de una estudiante, 0.55. La distancia recibe 0.10, las notas 0.22 y la edad $-0.02$. ¿Cuánto le toca a la única variable que falta?
:::respuesta 0.05 0.002
Correcto.
:::
:::si 0.25
Restaste de 0.55. Se reparte la distancia al promedio, 0.35.
:::
:::si 0.35
Ese es el total por repartir.
:::
:::pista
Las cuatro partes suman $0.55-0.20$.
:::
:::solución
$0.35-(0.10+0.22-0.02)=0.05$.
:::
### El consejo equivocado
A una persona le niegan un crédito. En el reparto, "tres mudanzas en cinco años" resta 40 puntos. El asesor le dice: "si no se muda más, le darán el crédito". ¿Qué falla?
:::opciones
- El reparto no dice qué puntaje tendría con otros datos :: Correcto. Habría que cambiar el dato y volver a predecir. Y las mudanzas pasadas no se pueden cambiar.
- Nada, es lo que dice el gráfico :: El gráfico reparte una distancia. No es una promesa.
- Que 40 puntos es poco :: Puede ser mucho o poco. El problema es usarlo como consejo.
:::
:::pista
¿Qué se calculó y qué se está prometiendo?
:::
:::solución
Para dar un consejo se busca el menor cambio posible que haría pasar a la persona, entre las cosas que puede cambiar.
:::

## Cuándo no vale
- **Si el modelo se puede leer,** no hace falta. En una regresión, cada parte es el coeficiente por la distancia al promedio.
- **Con datos que van juntos,** reparte entre los dos lo que quizá viene de uno solo. A veces pregunta por personas que no existen.
- **Con muchas variables se calcula por aproximación,** y dos corridas pueden dar algo distinto.
- **Explicar no es justificar.** Un modelo injusto también tiene su reparto, y suma perfecto.

## En R
```r
v <- c(nada = 300, zona = 400, tamano = 350, ambas = 500)
zona <- mean(c(v["zona"] - v["nada"], v["ambas"] - v["tamano"]))
tam <- mean(c(v["tamano"] - v["nada"], v["ambas"] - v["zona"]))
c(zona, tam, zona + tam)                             # 125, 75 y 200
# con cualquier modelo: fastshap::explain() o shapviz para dibujarlo
```

## Para el informe
"Este hogar tiene un puntaje 35 puntos mayor que el promedio. Lo explican sobre todo las notas y la distancia al colegio. Es una descripción de cómo llegó el modelo a ese número."

## Dónde leerlo
El <a href="https://christophm.github.io/interpretable-ml-book/shapley.html" target="_blank" rel="noreferrer">capítulo sobre valores de Shapley</a> del libro abierto de Christoph Molnar explica el reparto con un departamento y dedica una sección a cómo se lee mal. En inglés.
