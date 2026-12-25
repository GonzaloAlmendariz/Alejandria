---
en: computerized adaptive testing
simbolos: []
alias: [prueba adaptativa, test adaptativo, computerized adaptive testing, CAT, examen que se adapta, banco de preguntas, item bank, banco de ítems]
preguntas: ["¿Cómo puede una prueba más corta medir mejor?", "¿Es justo que cada persona conteste preguntas distintas?"]
respuesta: "La computadora elige cada pregunta según lo que la persona ya contestó. Evita las muy fáciles y las muy difíciles, que casi no informan, y termina antes."
figura: prueba-adaptativa
confunde:
  - [respuesta-item, "Allí está el modelo que lo hace posible: personas y preguntas en una misma escala."]
  - [clasificacion, "Una prueba adaptativa también puede servir solo para decidir si alguien pasa un corte. Ahí se detiene cuando la decisión es segura."]
---
## La idea
A una alumna que resuelve ecuaciones, preguntarle cuánto es 3 + 4 no dice nada nuevo. Tampoco una pregunta que nadie de su nivel acertaría. **Lo que más informa es la pregunta que tiene mitad de probabilidad de acertar.**

Una prueba adaptativa busca esas:
1. Empieza con una pregunta de dificultad media.
1. Si la acierta, la siguiente es más difícil. Si la falla, más fácil.
1. Después de cada respuesta recalcula el nivel y el error.
1. Se detiene cuando el error baja de lo pedido, o al llegar a un máximo.

**Dos personas contestan preguntas distintas y se pueden comparar,** porque la dificultad de cada pregunta está medida en la misma escala. El puntaje no es el número de aciertos: casi todos aciertan cerca de la mitad.

**Lo que cuesta.** Hace falta un banco grande de preguntas, probado antes con muchas personas. Solo se justifica si la prueba se va a tomar muchas veces.

## Un ejemplo resuelto
En el modelo de Rasch, una pregunta aporta $p(1-p)$ de información, y el error es uno entre la raíz del total. Se busca un error de 0.4, así que hace falta una información de $1/0.4^2=6.25$.

| Preguntas | $p$ | Información de cada una | Hacen falta |
|:--|--:|--:|--:|
| Del nivel justo | 0.50 | 0.25 | 25 |
| A un punto de su nivel | 0.27 | 0.20 | 32 |
| A dos puntos de su nivel | 0.12 | 0.105 | 60 |

:::anota
$$\frac{\n{1}{6.25}}{\n{2}{0.25}}=25$$
1 arriba | lo que se necesita juntar
2 abajo | lo que da una pregunta justa
:::

Una prueba igual para todos tiene preguntas de todas las dificultades, y para cada persona solo algunas son del nivel justo. Por eso una adaptativa suele necesitar cerca de la mitad de preguntas.

## Problemas
### Preguntas para un error dado
Se quiere un error de 0.5 y todas las preguntas serán del nivel justo, con información de 0.25 cada una. ¿Cuántas hacen falta?
:::respuesta 16 0 preguntas
Correcto.
:::
:::si 4
Esa es la información que hay que juntar. Cada pregunta aporta 0.25.
:::
:::pista
La información necesaria es $1/0.5^2$.
:::
:::solución
$4/0.25=16$. Bajar el error a la mitad pide cuatro veces más preguntas: 64.
:::
### Preguntas lejos de su nivel
Una alumna contesta 30 preguntas que están a un punto de su nivel. Cada una aporta 0.197. ¿Cuál es el error de su medición?
:::respuesta 0.41 0.005
Correcto. Con 30 del nivel justo sería 0.37.
:::
:::si 5.91
Esa es la información total. El error es uno entre su raíz.
:::
:::pista
$1/\sqrt{30\cdot0.197}$.
:::
:::solución
$30\cdot0.197=5.91$ y $1/\sqrt{5.91}=0.41$.
:::
### Queja de una familia
"Mi hijo acertó 14 de 28 y su compañera, 14 de 28. ¿Por qué ella tiene más puntaje?" ¿Qué se responde?
:::opciones
- Que ella acertó preguntas más difíciles, y el puntaje toma en cuenta cuáles fueron :: Correcto. En estas pruebas casi todos aciertan cerca de la mitad.
- Que hubo un error y deben tener el mismo puntaje :: Tendrían el mismo si hubieran contestado las mismas preguntas.
- Que a ella le tocaron más preguntas :: Contestaron la misma cantidad.
:::
:::pista
¿Eran las mismas preguntas?
:::
:::solución
Conviene explicarlo antes de la prueba. También que no se puede volver atrás a corregir, porque la respuesta ya decidió la pregunta siguiente.
:::

## Cuándo no vale
- **Las preguntas de nivel medio salen a casi todos,** sobre todo al inicio, y se terminan filtrando. Se elige al azar entre las cinco o diez mejores.
- **Si el modelo no encaja** con las preguntas, los puntajes de dos personas dejan de ser comparables.
- **Si se eligen solo por dificultad,** a alguien le pueden tocar puras fracciones. Se exige una cuota por tema.
- **Sin computadora o con mala conexión** no se puede aplicar así. Una opción intermedia es una primera parte igual para todos y después un cuadernillo según el resultado.
- **Un error al inicio se recupera,** pero cuesta preguntas. En una prueba corta puede no alcanzar.

## En R
```r
p <- plogis(c(0, -1, -2)); info <- p * (1 - p)
round(info, 3)                        # 0.25, 0.197 y 0.105
ceiling(round(1 / .4^2 / info, 6))    # 25, 32 y 60
1 / sqrt(30 * info[2])                # 0.41
```

## Para el informe
"La prueba se adaptó al nivel de cada persona: contestaron entre 14 y 30 preguntas. El puntaje está en una escala común y su error es menor que 0.4 en el 95 % de los casos."

## Dónde leerlo
La <a href="https://en.wikipedia.org/wiki/Computerized_adaptive_testing" target="_blank" rel="noreferrer">Wikipedia</a> describe las cinco partes de una prueba adaptativa y sus problemas prácticos. En inglés.
