---
en: worked case, building a scale score
simbolos: []
alias: [caso resuelto de una escala, armar un puntaje con varias preguntas, ítem invertido, pregunta en sentido contrario, alfa baja, reverse-scored item]
preguntas: ["El alfa me salió 0.45. ¿Se cae la escala?", "¿Me muestras cómo se arma un puntaje con varias preguntas?"]
respuesta: "Cinco preguntas de confianza dan un alfa de 0.45. Una estaba escrita al revés. Al invertirla sube a 0.81, y recién entonces se arma el puntaje."
confunde:
  - [fiabilidad, "Explica qué es el alfa y qué supone. Aquí se usa para encontrar un error."]
  - [indice-escala, "Pregunta si las partes forman al total o lo reflejan. Hay que tenerlo claro antes de calcular un alfa."]
---
## La idea
**El pedido.** Una encuesta tiene cinco preguntas sobre confianza en la municipalidad, de 1 a 5. El cliente quiere un solo número y saber si los jóvenes confían menos.

| Paso | Ficha |
|:--|:--|
| Ver que cada pregunta varíe y qué sentido tiene | [[analisis-items]] |
| Mirar cómo se relacionan entre sí | [[correlacion]] |
| Invertir las que van al revés | [[recodificar-r]] |
| Calcular qué tan bien van juntas | [[fiabilidad]] |
| Armar el puntaje y comparar grupos | [[dos-medias]] |

**La trampa más común está en el segundo paso.** Si cuatro preguntas dicen "cumple lo que promete" y una dice "oculta información", quien confía marca alto en unas y bajo en la otra.

## Un ejemplo resuelto
Datos inventados. Cada pregunta tiene varianza 1. Las cuatro primeras tienen correlaciones de 0.5 entre sí. La quinta, de $-0.4$ con cada una.

**1. El primer alfa.** La varianza de la suma es la suma de todas las varianzas y covarianzas:
:::anota
$$5+\n{1}{12\cdot0.5}+\n{2}{8\cdot(-0.4)}=7.8\;\Rightarrow\;\alpha=\frac54\Bigl(1-\frac5{7.8}\Bigr)=\n{3}{0.45}$$
1 arriba | las cuatro primeras, en parejas
2 abajo | la quinta con cada una
3 arriba | parece un desastre
:::

**2. Se lee la quinta pregunta:** "La municipalidad oculta información". Va al revés. Se invierte: el 1 pasa a 5, el 2 a 4 y así, con $6-x$.

**3. El segundo alfa.** La correlación cambia de signo, la varianza de la suma sube a 14.2 y el alfa, a **0.81**.

**4. ¿Conviene dejarla?** Sin ella el alfa es 0.80. Casi no cambia, y la pregunta agrega un aspecto que las otras no tienen. Se queda.

**5. El puntaje** es el promedio de las cinco, para que siga en la escala de 1 a 5. Los jóvenes promedian 2.9 y los mayores, 3.2. Con una desviación de 0.75 en el puntaje, la diferencia es de 0.4 desviaciones: moderada.

## Problemas
### Invertir una respuesta
En una escala de 1 a 7, alguien marcó 6 en una pregunta escrita al revés. ¿Con qué valor queda?
:::respuesta 2 0
Correcto.
:::
:::si 1
Restaste de 7. Así, un 7 quedaría en 0, que no existe en la escala.
:::
:::si 6
Falta invertirla.
:::
:::pista
El 1 pasa a 7 y el 7, a 1.
:::
:::solución
$8-6=2$. Siempre se resta de uno más que el máximo, si la escala empieza en 1.
:::
### Alfa con cuatro preguntas
Cuatro preguntas tienen varianza 1. La varianza de su suma es 8. ¿Cuánto vale el alfa?
:::respuesta 0.667 0.004
Correcto.
:::
:::si 0.5
Falta multiplicar por $4/3$.
:::
:::si 2
Esa es la varianza de la suma entre las cuatro varianzas.
:::
:::pista
$\frac43\bigl(1-\frac48\bigr)$.
:::
:::solución
$\frac43\cdot0.5=0.667$.
:::
### Quien no contestó una pregunta
Una persona contestó cuatro de las cinco preguntas. ¿Qué puntaje se le pone?
:::opciones
- El promedio de las cuatro, con una regla escrita antes sobre cuántas pueden faltar :: Correcto. Lo usual es pedir al menos la mitad, y decirlo.
- La suma de las cuatro :: Le faltaría una parte y parecería confiar menos.
- Cero en la que falta :: El cero no está en la escala y baja el puntaje sin razón.
:::
:::pista
¿Qué pasa con una suma si falta un sumando?
:::
:::solución
Por eso conviene promediar y no sumar. Si faltan muchas, el puntaje queda vacío: [[faltantes]].
:::

## Cuándo no vale
- **Un alfa alto no dice que las preguntas midan confianza.** Dice que van juntas: [[validez]].
- **Un alfa muy alto, de 0.95,** suele indicar que se preguntó lo mismo varias veces.
- **Si las preguntas suman cosas distintas,** como servicios que tiene una casa, no se espera que vayan juntas y el alfa no corresponde: [[indice-escala]].
- **Para comparar jóvenes y mayores** hace falta que entiendan las preguntas igual: [[invarianza]].
- **Una correlación negativa también puede ser real.** Se lee la pregunta antes de invertirla.

## En R
```r
alfa <- function(S) { k <- nrow(S); k / (k - 1) * (1 - sum(diag(S)) / sum(S)) }
S <- matrix(0.5, 5, 5); S[5, ] <- S[, 5] <- -0.4; diag(S) <- 1
al_reves <- S; al_reves[5, 1:4] <- al_reves[1:4, 5] <- 0.4
round(c(alfa(S), alfa(al_reves), alfa(S[1:4, 1:4])), 2)   # 0.45 0.81 0.80
# base$p5 <- 6 - base$p5; base$confianza <- rowMeans(base[, paste0("p", 1:5)])
```

## Para el informe
"El índice de confianza es el promedio de cinco preguntas de 1 a 5 (alfa de 0.81). La pregunta sobre ocultar información se invirtió, de modo que un valor alto siempre indica más confianza."

## Dónde leerlo
El alfa y sus límites están en [[fiabilidad]]. La revisión de cada pregunta, en [[analisis-items]]. Los datos de este caso son inventados.
