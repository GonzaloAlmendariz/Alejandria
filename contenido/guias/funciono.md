---
orden: 8
titulo: Evaluación de un programa
preguntas: ["¿Cómo sé si el programa tuvo efecto?", "¿Qué método de evaluación uso?", "¿Puedo comparar beneficiarios con no beneficiarios?"]
---
El método depende de cómo entraron las personas al programa, porque eso define con quién se las puede comparar.

## Entrada al programa
Cada respuesta abre la siguiente y se puede cambiar en cualquier momento.
:::campos entrada serie sorteado cumplio corte orden previos datos lugares impulso
:::

## Efecto con regresión discontinua
Cuando hubo un corte, se compara a quienes quedaron apenas a cada lado. Es [[rd|regresión discontinua]].
:::calculadora rd
:::

## Efecto con diferencias en diferencias
Al cambio de quienes participaron se le resta el cambio de quienes no. [[paralelas|Tendencias paralelas]] explica cómo justificar el supuesto. Si son las mismas personas antes y después, el intervalo es aproximado y conviene calcularlo con la base.
:::calculadora did
:::

## Límites del resultado
El informe indica para quiénes vale el resultado, qué supuestos necesita y qué ocurre si no se cumplen. La tabla completa está en [[metodos|supuestos de cada método]].

Antes de contratar o empezar, [[evaluabilidad|evaluabilidad]] ayuda a decidir si conviene evaluar ya. Para escribir el resultado, [[presentar-efecto|presentación de un efecto]]. Para compararlo con lo que costó, [[costo-efectividad|costo-efectividad]]. Si el informe lo hizo otra persona, [[revisar-evaluacion|revisión de una evaluación ajena]]. Si cualquiera puede entrar cuando quiera, se puede sortear [[invitacion|una invitación]].

## En R
Diferencias en diferencias con la base. La columna `con` vale 1 si el distrito tuvo el programa y `despues` vale 1 en la segunda medición. El conglomerado es la unidad donde se aplicó el programa.
```r
library(survey)
d <- svydesign(ids = ~distrito, weights = ~peso, data = base)
m <- svyglm(nota ~ con * despues, design = d)
coef(m)["con:despues"]            # el efecto
confint(m)["con:despues", ]       # su intervalo de 95 %
length(unique(base$distrito))     # con menos de 30, el intervalo es poco confiable
```
