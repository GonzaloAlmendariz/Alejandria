---
en: validity
simbolos: [V]
alias: [validez de constructo, validez de contenido, validez de criterio, validez convergente, construct validity, índice, medir un concepto, operacionalizar, indicador]
preguntas: ["¿Cómo sé si mi índice mide lo que digo?", "¿Un alfa alto valida mi escala?"]
respuesta: "Una medida es válida si se mueve con aquello que dice medir, y no con otra cosa. Que dé siempre el mismo número no basta."
formula: |
  $$|\n{1}{\operatorname{Corr}(X,\text{concepto})}|\le\n{2}{\sqrt r}$$
  1 arriba | cuánto va tu medida con lo que quieres medir
  2 abajo | el máximo que permite el ruido
  lee | con ruido, ninguna medida sigue del todo a lo que mide.
figura: validez
confunde:
  - [fiabilidad, "**\"Si siempre da lo mismo, mide bien.\"** Es falso. Una balanza que siempre marca dos kilos de más es fiable y no es válida."]
---
## La idea
Quieres medir la **confianza en las instituciones** y preguntas si la persona votó en la última elección. Todos recuerdan bien si votaron, así que la respuesta es fiable. Pero en el Perú votar es obligatorio: la pregunta mide sobre todo quién puede pagar la multa o vive lejos.

La validez se sustenta con un argumento hecho de varias pruebas. Ningún número de la tabla la demuestra por sí solo:

1. **De contenido.** ¿Las preguntas cubren todo el concepto? Un índice de pobreza sin vivienda está incompleto.
1. **De criterio.** ¿Coincide con una medida mejor? Por ejemplo, gasto declarado contra gasto anotado cada día.
1. **Convergente.** ¿Va con lo que debería ir? Quien confía en las cortes debería denunciar más.
1. **Divergente.** ¿No va con lo que no debería? Si tu índice de confianza se confunde con "contesta que sí a todo", hay un problema.

**Lo que une fiabilidad y validez.** Llama $C$ al concepto, medido sin ruido. La [[fiabilidad|fiabilidad]] dice cuánto va tu medida con él:
:::anota
$$\n{1}{\operatorname{Corr}(X,C)}=\,\n{2}{\operatorname{Corr}(T,C)}\cdot\n{3}{\sqrt r}$$
1 arriba | lo que alcanzas a ver
2 abajo | si mides ese concepto: como mucho, 1
3 arriba | lo que se pierde por el ruido
:::

**El ruido pone un máximo,** $\sqrt r$. No hay un mínimo: se puede medir con mucha fiabilidad otro concepto.

## Un ejemplo resuelto
Un índice de tres preguntas tiene fiabilidad de 0.81. Un registro independiente y casi sin error mide lo mismo, y la correlación entre los dos es 0.45.

:::anota
$$\frac{\n{1}{0.45}}{\n{2}{\sqrt{0.81}}}=\frac{0.45}{0.90}=\n{3}{0.50}$$
1 arriba | la correlación que viste
2 abajo | el máximo, por el ruido
3 arriba | lo que quedaría sin ruido
:::

El ruido no explica que quede en la mitad del máximo. Buena parte del índice mide otra cosa.

## Problemas
### Correlación máxima
Una pregunta tiene fiabilidad de 0.49. ¿Cuál es la mayor correlación que puede tener con el concepto?
:::respuesta 0.7
Correcto.
:::
:::si 0.49
Falta la raíz.
:::
:::pista
El límite es la raíz de la fiabilidad.
:::
:::pista
$\sqrt{0.49}$.
:::
:::solución
:::anota
$$\n{1}{\sqrt{0.49}}=0.70\qquad\n{2}{\sqrt{0.79}}=0.89$$
1 arriba | con una pregunta
2 abajo | con cuatro así, promediadas
:::
:::
### Ingreso según la última boleta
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
- **Una pregunta puede perjudicar a un grupo** aunque la prueba sea válida en general: [[item-sesgado|funcionamiento diferencial]].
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
:::anota
"El índice de confianza se asocia con haber denunciado un delito ({1:r = 0.31}) y casi no con la tendencia a estar de acuerdo con todo ({2:r = 0.06})."
1 arriba | va con lo que debería ir
2 abajo | no va con lo que no debería
:::

## Dónde leerlo
@lohr(16.3) discute qué puede fallar entre el concepto y la respuesta.
