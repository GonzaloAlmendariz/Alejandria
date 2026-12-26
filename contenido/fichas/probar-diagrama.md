---
en: testable implications, equivalent models
simbolos: []
alias: [implicancias comprobables, testable implications, diagramas equivalentes, equivalencia de Markov, probar un DAG, independencia condicional]
preguntas: ["¿Los datos pueden decir si mi diagrama está bien?", "¿Se puede descubrir la dirección de una flecha con datos?"]
respuesta: "Un diagrama anuncia qué variables no se relacionan al fijar otras. Si los datos dicen lo contrario, falta algo. Si coinciden, otros diagramas también pueden ser correctos."
confunde:
  - [modelo-estructural, "Esos modelos comprueban lo mismo con todo el diagrama a la vez. Aquí se mira una consecuencia por vez."]
  - [comprobar-modelo, "Allí se comparan datos simulados con los reales. Aquí se busca una relación que debería ser cero."]
---
## La idea
**Lo que se puede comprobar son las flechas que faltan.** Si el diagrama es
$$\text{campaña}\to\text{conocer}\to\text{usar}$$
y no hay flecha directa, entre personas que conocen lo mismo la campaña no debería relacionarse con el uso.

En desviaciones, la relación total debería ser el producto de las dos flechas. La que sobra se mide con la correlación parcial:
:::anota
$$r=\frac{\n{1}{r_{XY}}-\n{2}{r_{XM}\,r_{MY}}}{\sqrt{(1-r_{XM}^2)(1-r_{MY}^2)}}$$
1 arriba | lo que se ve
2 arriba | lo que el diagrama anuncia
:::
Si no se distingue de cero, los datos no contradicen el diagrama.

**Eso no lo prueba.** Estos tres anuncian exactamente lo mismo:
$$X\to M\to Y\qquad X\leftarrow M\to Y\qquad X\leftarrow M\leftarrow Y$$
La dirección sale del orden en el tiempo, de un experimento o de conocer el tema.

## Un ejemplo resuelto
En una encuesta inventada a 400 personas, la campaña y conocer el servicio tienen correlación de 0.6. Conocer y usar, de 0.5. El diagrama anuncia $0.6\cdot0.5=0.30$ entre campaña y uso. Se observa **0.45.**
:::anota
$$\frac{\n{1}{0.45}-\n{2}{0.30}}{\sqrt{0.64\cdot0.75}}=0.22$$
1 arriba | observada
2 arriba | anunciada
:::
Con 400 casos, el error de una correlación cercana a cero es cerca de $1/\sqrt{400}=0.05$. La parcial está a más de cuatro errores de cero.

**El diagrama no alcanza.** O la campaña actúa también sin pasar por conocer, o hay una causa común de ver la campaña y usar el servicio. Los datos dicen que falta algo. No dicen qué.

## Problemas
### Correlación anunciada
En un diagrama $X\to M\to Y$, sin otras flechas, las correlaciones son 0.7 y 0.4. ¿Cuál debería ser la de $X$ con $Y$?
:::respuesta 0.28 0.001
Correcto.
:::
:::si 1.1
A lo largo de un camino se multiplica.
:::
:::pista
$0.7\cdot0.4$.
:::
:::solución
$0.28$.
:::
### Correlación que sobra
Se observan 0.6 entre $X$ y $M$, 0.5 entre $M$ e $Y$, y 0.5 entre $X$ e $Y$. ¿Cuál es la correlación parcial de $X$ con $Y$?
:::respuesta 0.289 0.002
Correcto.
:::
:::si 0.2
Falta dividir entre la raíz.
:::
:::pista
$0.20/\sqrt{0.64\cdot0.75}$.
:::
:::solución
$0.20/0.693=0.289$.
:::
### Diagrama que coincide
Los datos cumplen todo lo que anuncia un diagrama. Un colega dice: "queda demostrado que la campaña causa el uso". ¿Es correcto?
:::opciones
- No, otros diagramas con las flechas al revés anuncian lo mismo :: Correcto. Los datos no lo contradicen, y eso es todo.
- Sí, si la muestra es grande :: Más casos no distinguen diagramas equivalentes.
- Sí, si la correlación es alta :: Una causa común también da correlaciones altas.
:::
:::pista
Da vuelta todas las flechas de una cadena. ¿Qué cambia en los datos?
:::
:::solución
Para la dirección hace falta saber qué ocurrió primero, o sortear la campaña.
:::

## Cuándo no vale
- **Diagramas con todas las flechas posibles.** No anuncian ninguna relación nula, y ningún dato puede contradecirlos.
- **Variables mal medidas.** Si "conocer" se midió con ruido, queda relación aunque el diagrama sea correcto.
- **Muchas pruebas a la vez.** Con veinte relaciones por revisar, una sale por azar.

## En R
```r
parcial <- function(xy, xm, my) (xy - xm * my) / sqrt((1 - xm^2) * (1 - my^2))
round(parcial(c(0.45, 0.50), 0.6, 0.5), 3)    # 0.217 y 0.289
round(parcial(0.45, 0.6, 0.5) * sqrt(400), 1) # 4.3 errores
# dagitty::impliedConditionalIndependencies(d) da la lista completa
```

## Para el informe
"El diagrama anuncia que la campaña no se relaciona con el uso entre personas con igual conocimiento. Los datos no lo cumplen (correlación parcial de 0.22), así que se agregó un efecto directo."

## Dónde leerlo
El <a href="https://arxiv.org/pdf/1508.04633" target="_blank" rel="noreferrer">manual de DAGitty</a> explica qué relaciones se pueden comprobar y por qué un diagrama con menos flechas es más fácil de contradecir. En inglés.
