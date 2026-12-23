---
en: validity
simbolos: [V]
alias: [validez de constructo, validez de contenido, validez de criterio, validez convergente, construct validity, índice, medir un concepto, operacionalizar, indicador]
preguntas: ["¿Cómo sé si mi índice mide lo que digo?", "¿Un alfa alto valida mi escala?"]
respuesta: "Una medida es válida si se mueve con aquello que dice medir, y no con otra cosa. Repetir bien el mismo número no basta."
formula: '|\operatorname{Corr}(X,\text{concepto})|\le\sqrt r'
figura: validez
confunde:
  - [fiabilidad, "Una balanza que siempre marca dos kilos de más es fiable. No es válida."]
---
## La idea
Quieres medir la **confianza en las instituciones** y preguntas si la persona votó en la última elección. Todos recuerdan bien si votaron, así que la respuesta es fiable. Pero en el Perú votar es obligatorio: la pregunta mide sobre todo quién puede pagar la multa o vive lejos.

La validez no es un número que sale en la tabla. Es un argumento, y se arma con varias pruebas:

1. **De contenido.** ¿Las preguntas cubren todo el concepto? Un índice de pobreza sin vivienda deja algo afuera.
1. **De criterio.** ¿Coincide con una medida mejor? Por ejemplo, gasto declarado contra gasto anotado cada día.
1. **Convergente.** ¿Va con lo que debería ir? Quien confía en las cortes debería denunciar más.
1. **Divergente.** ¿No va con lo que no debería? Si tu índice de confianza se confunde con "contesta que sí a todo", hay un problema.

**Lo que une fiabilidad y validez.** Por la ficha anterior, la correlación entre lo que mides y un concepto medido sin ruido es la correlación entre los dos verdaderos por $\sqrt r$. Como una correlación no pasa de 1, la validez no pasa de $\sqrt r$. **El ruido pone un techo.** Y nada pone un piso: se puede medir muy bien lo que no era.

## Un ejemplo resuelto
Un índice de tres preguntas tiene fiabilidad de 0.81. Un registro independiente y casi sin error mide lo mismo, y la correlación entre los dos es 0.45.

El techo es $\sqrt{0.81}=0.90$. Quedó en la mitad, así que el ruido no explica esa distancia: $0.45/0.90=0.50$ es la correlación entre lo que mide tu índice y el concepto. Buena parte del índice mide otra cosa.

## Problemas
### El techo
Una pregunta tiene fiabilidad de 0.49. ¿Cuál es la mayor correlación que puede tener con el concepto?
:::respuesta 0.7
Correcto.
:::
:::si 0.49
Falta la raíz.
:::
:::pista
$\sqrt{0.49}$.
:::
:::solución
0.70. Con cuatro preguntas así, la fiabilidad sube a 0.79 y el techo, a 0.89.
:::
### ¿Fiable, válida o las dos?
Para medir el ingreso mensual preguntas el monto de la última boleta. La gente la tiene a la mano y contesta lo mismo si vuelves a preguntar. La mitad trabaja sin boleta y contesta cero. ¿Qué falla?
:::opciones
- La validez :: Correcto. La respuesta es estable, y mide el ingreso formal.
- La fiabilidad :: Al repetir sale lo mismo.
- Nada, es un dato verificable :: Verificable no quiere decir que responda a tu pregunta.
:::
:::pista
¿Qué pasa si la repites? ¿Y qué queda fuera?
:::
:::solución
La validez.
:::

## Cuándo no vale
- **Una medida puede servir en un grupo y no en otro.** "¿Tiene computadora?" separaba hogares mejor hace veinte años.
- **Validar con otra pregunta de la misma encuesta** infla la correlación: comparten el encuestador, el día y el ánimo.
- **Traducir no es validar.** Una escala hecha en otro país se vuelve a probar.

## En R
```r
techo <- function(r) sqrt(r)
techo(c(.49, .81))            # 0.70 0.90

# correlaciones del índice con lo que debería ir y lo que no
cor(base[c("indice", "denuncia", "aquiescencia")],
    use = "pairwise.complete.obs")
```

## Para el informe
"El índice de confianza se asocia con haber denunciado un delito (r = 0.31) y casi no con la tendencia a estar de acuerdo con todo (r = 0.06)."

## Dónde leerlo
@lohr(16.3) discute qué puede fallar entre el concepto y la respuesta.
