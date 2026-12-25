---
en: response styles, extreme response style
simbolos: []
alias: [estilos de respuesta, respuesta extrema, tendencia al centro, sesgo de respuesta, uso de la escala, comparar países, extreme response style, midpoint responding]
preguntas: ["¿Una región está más satisfecha o usa más los extremos?", "¿Cómo distingo opinión de costumbre al contestar?"]
respuesta: "Es la costumbre de contestar de cierta manera sin importar la pregunta: irse a los extremos, quedarse en el medio o decir que sí. Puede crear diferencias que no existen."
formula: |
  $$x=\frac{\n{1}{e}}{\n{2}{t}}$$
  1 arriba | respuestas en un extremo
  2 abajo | preguntas contestadas, de temas distintos
  lee | el índice de extremos son las respuestas en los extremos entre las contestadas.
figura: estilos-respuesta
confunde:
  - [aquiescencia, "**\"En el norte el 31 % está muy satisfecho y en el sur el 12 %: el norte está mejor.\"** Es falso si en el norte se usan los extremos para todo. La otra ficha trata una de estas costumbres, la de decir que sí."]
---
## La idea
Dos personas piensan lo mismo de un servicio. Una marca 5 porque ella es así: ama u odia. La otra marca 4 porque nunca marca 5. **La escala mide la opinión y también la costumbre.**

Las costumbres más estudiadas:
- **Extremos:** muchos 1 y 5.
- **Medio:** muchos 3.
- **Decir que sí:** de acuerdo con una frase y con la contraria. Es la [[aquiescencia|aquiescencia]].

**No se reparten al azar.** Una revisión encontró que varían con la educación, el ingreso, la lengua en que se contesta y el modo: por teléfono hay más extremos y más "sí". Y sobre todo varían entre países.

**Por eso son peligrosas al comparar.** Dentro de un grupo parecido hacen poco daño. Entre regiones, lenguas o países pueden fabricar una diferencia entera.

**Cómo se notan.** Se cuentan los extremos en muchas preguntas **que no tengan relación entre sí.** Si alguien marca 5 en transporte, en comida y en fútbol, es costumbre. Si solo lo marca en salud, es opinión.

## Un ejemplo resuelto
Son datos inventados. Satisfacción con el agua, y extremos en 20 preguntas de otros temas:

| Región | "Muy satisfecho" con el agua | Satisfecho o muy satisfecho | Extremos en otros temas |
|---|--:|--:|--:|
| Norte | 31 % | 65 % | 48 % |
| Sur | 12 % | 65 % | 19 % |

:::anota
$$\frac{\n{1}{9.6}}{\n{2}{20}}=48\,\%$$
1 arriba | extremos por persona en el norte
2 abajo | preguntas de otros temas
:::
**En "muy satisfecho" el norte gana por 19 puntos. Sumando las dos respuestas positivas, empatan.** El norte usa más del doble de extremos en todo. La diferencia viene de ahí.

**Tres defensas baratas:** sumar las dos respuestas de cada lado, mostrar la distribución completa y equilibrar frases a favor y en contra.

## Problemas
### Índice de extremos
Una persona contesta 20 preguntas de temas distintos y marca el 1 o el 5 en 14. ¿Cuál es su índice, en porcentaje?
:::respuesta 70
Correcto.
:::
:::si 14
Esas son las respuestas. Falta dividir entre 20.
:::
:::si 30
Esas son las respuestas del medio.
:::
:::pista
$14/20$.
:::
:::solución
$$\frac{14}{20}=70\,\%$$
:::
### Frase y contraria
El 70 % está de acuerdo con "el servicio es bueno". En otro grupo parecido, el 50 % está de acuerdo con "el servicio es malo". Suponiendo que la costumbre de decir que sí suma lo mismo en los dos, ¿qué porcentaje cree que es bueno?
:::respuesta 60
Correcto: la costumbre agrega 10 puntos a cada frase.
:::
:::si 70
Ese incluye a quienes dicen que sí a todo.
:::
:::si 50
De la segunda frase sale 50 % que no cree que sea malo. La costumbre también la afectó.
:::
:::pista
Promedia 70 con $100-50$.
:::
:::solución
$$\frac{70+50}2=60$$
:::
### Dos países
Un estudio con la misma encuesta en dos países halla que en uno "la gente es más feliz": 38 % marca 10 contra 14 %. Las medianas son 8 y 8. ¿Qué se revisa?
:::opciones
- Cuánto usa cada país los extremos en preguntas de otros temas :: Correcto. La mediana igual ya es una pista.
- El tamaño de las muestras :: Con muestras enormes la diferencia seguiría, y podría ser costumbre.
- Si la gente dijo la verdad :: Pueden decir la verdad los dos y usar distinto la escala.
:::
:::pista
¿Qué dice la mediana?
:::
:::solución
La primera. También se puede calibrar con [[vinetas|viñetas de anclaje]].
:::

## Cuándo no vale
- **Preguntas del mismo tema.** Si todas son de salud, marcar extremos puede ser opinión.
- **Corregir a cada persona.** Restarle su costumbre también le quita opinión. Se corrige al comparar grupos, y se muestra con y sin corrección.
- **Echarle la culpa sin medirla.** Que una región salga distinta no prueba que sea costumbre.

## En R
```r
respuestas <- c(5, 1, 5, 5, 3, 1, 5, 5, 2, 5, 1, 5, 5, 4, 5, 1, 3, 5, 4, 3)
mean(respuestas %in% c(1, 5))            # 0.7
(70 + (100 - 50)) / 2                    # 60
```

## Para el informe
:::anota
"En el norte, {1:el 31 % se declara muy satisfecho; en el sur, el 12 %}. {2:Al sumar satisfechos y muy satisfechos, son 65 % en las dos}. {3:En el norte se usan más los extremos también en otros temas, así que no se interpreta como una diferencia}."
1 arriba | el dato que llama la atención
2 abajo | el que no depende de los extremos
3 abajo | la explicación, con su prueba
:::

## Dónde leerlo
- <a href="https://purdue.edu/idata/documents/Van-Vaerenberg-Thomas-responsese-styles.pdf" target="_blank" rel="noreferrer">Van Vaerenbergh y Thomas, revisión de estilos de respuesta</a>, abierto, en inglés. Ocho costumbres, de dónde vienen y cómo corregirlas.
