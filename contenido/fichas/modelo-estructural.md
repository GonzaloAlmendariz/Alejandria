---
en: structural equation model, path analysis, equivalent models
simbolos: []
alias: [ecuaciones estructurales, análisis de senderos, SEM, path analysis, modelo de caminos, modelos equivalentes, efecto total, efecto indirecto, diagrama de flechas]
preguntas: ["¿Qué es un modelo de ecuaciones estructurales?", "El modelo ajusta bien. ¿Prueba que A causa B?"]
respuesta: "Es un dibujo de flechas convertido en regresiones que se estiman juntas. Las flechas las pone quien investiga: el ajuste no puede decir hacia dónde van."
formula: |
  $$\n{1}{0.1}+\n{2}{0.5\cdot0.4}=\n{3}{0.3}$$
  1 abajo | camino directo
  2 arriba | camino por la confianza
  3 abajo | efecto total
  lee | cero punto uno más cero punto cinco por cero punto cuatro da cero punto tres.
figura: modelo-estructural
confunde:
  - [mediacion, "La mediación es un modelo con una sola cosa en medio. Lo que hace falta para creerle a sus flechas es lo mismo."]
  - [confirmatorio, "El confirmatorio es la parte que dice qué pregunta mide qué cosa. Un modelo estructural le agrega flechas entre esas cosas."]
---
## La idea
Se cree que capacitar a los funcionarios mejora el trato, que el mejor trato sube la confianza y que la confianza hace que la gente pague sus impuestos. Un **modelo estructural** escribe eso como flechas y estima todas a la vez. Puede incluir factores, como "confianza", medidos con varias preguntas.

**Dos reglas para leer los caminos:**
- A lo largo de un camino, los números se **multiplican**.
- Entre caminos distintos, se **suman**.

**Qué comprueba el ajuste.** Si no hay una flecha entre dos cosas, el modelo espera cierta correlación entre ellas. Los datos pueden desmentirla. Un mal ajuste es una buena razón para dudar.

**Qué no comprueba.** Hacia dónde va cada flecha. Muchas veces hay varios dibujos que esperan las mismas correlaciones, y ningún dato los separa. Se llaman **modelos equivalentes**.

## Un ejemplo resuelto
Con variables estandarizadas e inventadas, capacitación → confianza vale 0.5; confianza → pago, 0.4; y capacitación → pago, 0.1.
:::anota
$$\n{1}{0.1}+\n{2}{0.5\cdot0.4}=\n{3}{0.3}$$
1 abajo | directo
2 arriba | por la confianza
3 abajo | total
:::
Dos tercios del efecto total pasan por la confianza, **si las flechas son esas**.

**El problema.** Supón que las correlaciones son 0.5 entre capacitación y confianza, 0.4 entre confianza y pago, y 0.2 entre capacitación y pago. Estos tres dibujos esperan exactamente eso:

| Dibujo | Lo que dice |
|:--|:--|
| capacitación → confianza → pago | capacitar sube la confianza, y esta sube el pago |
| capacitación ← confianza → pago | donde hay confianza se capacita más y se paga más |
| capacitación ← confianza ← pago | donde se paga más hay más confianza, y se capacita más |

En los tres, $0.5\cdot0.4=0.2$. El ajuste es perfecto y idéntico. Lo que los separa es saber qué ocurrió primero, un sorteo o conocer cómo funciona la municipalidad.

## Problemas
### Efecto total de una visita
Una visita sube la información en 0.6 y la información sube el uso de un servicio en 0.3. La visita tiene además un efecto directo de 0.1. ¿Cuánto vale el efecto total?
:::respuesta 0.28
Correcto.
:::
:::si 0.18
Ese es el camino por la información. Falta el directo.
:::
:::si 1.0
Sumaste los tres números. A lo largo de un camino se multiplica.
:::
:::pista
$0.6\cdot0.3$, más el directo.
:::
:::solución
$0.18+0.1=0.28$.
:::
### Cadena de tres flechas
En una cadena A → B → C → D, las flechas valen 0.5, 0.6 y 0.4, con variables estandarizadas y sin otros caminos. ¿Qué correlación espera el modelo entre A y D?
:::respuesta 0.12
Correcto.
:::
:::si 1.5
Es la suma. Además, una correlación no puede pasar de 1.
:::
:::si 0.5
Ese es el promedio, o la primera flecha. Se multiplican las tres.
:::
:::pista
Se multiplica a lo largo del camino.
:::
:::solución
$0.5\cdot0.6\cdot0.4=0.12$. Si en los datos fuera 0.45, la cadena no alcanza: falta un camino.
:::
### Conclusión de un modelo que ajusta
Un estudio con una sola encuesta estima un modelo con seis flechas, ajusta muy bien y concluye que "se confirma que la satisfacción causa la lealtad". ¿Qué objetas?
:::opciones
- Con la flecha al revés podría ajustar igual :: Correcto. El ajuste compara correlaciones, y una correlación no tiene dirección.
- Faltan más flechas :: Con más flechas ajusta mejor y prueba menos.
- Que use más encuestados :: El problema no es de tamaño.
:::
:::pista
¿Qué cambia en las correlaciones si das vuelta una flecha?
:::
:::solución
La dirección se supuso al dibujar. El estudio puede decir que los datos son compatibles con esa idea, y contar qué otras ideas también lo son.
:::

## Cuándo no vale
- **Si falta una causa común,** los números de los caminos salen mal aunque el ajuste sea bueno. Es el problema de [[omitida]].
- **Con todas las flechas posibles** el ajuste siempre es perfecto, porque no queda nada por comprobar.
- **Con muestras chicas** un modelo con muchos factores no se puede estimar bien.
- **No sirve para descubrir** qué causa qué en una encuesta de un solo momento.

## En R
```r
library(lavaan)
modelo <- "confianza ~ a * capacitacion
           pago ~ b * confianza + c * capacitacion
           total := c + a * b"
# summary(sem(modelo, data = d), fit.measures = TRUE)
R <- matrix(c(1, .5, .2, .5, 1, .4, .2, .4, 1), 3)
R[1, 2] * R[2, 3] - R[1, 3]                          # 0: los tres dibujos esperan lo mismo
```

## Para el informe
"Los datos son compatibles con la idea de que la capacitación mejora el pago a través de la confianza. Con una sola encuesta no se puede descartar que ocurra al revés. El sorteo previsto para 2027 lo permitirá."

## Dónde leerlo
Bollen y Pearl, <a href="https://www.hse.ru/data/2012/02/27/1265978757/r393.pdf" target="_blank" rel="noreferrer">Eight Myths About Causality and Structural Equation Models</a>, en inglés. Dos de quienes más saben del tema explican qué supone un modelo y qué comprueba.
