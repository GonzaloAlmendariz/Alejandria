---
en: double sampling for nonresponse, callbacks
simbolos: ["n₂", k]
alias: [segunda visita, revisita, callback, submuestra de no respondientes, dos fases, double sampling, hansen hurwitz, insistir, seguimiento a quienes no contestan, regresar]
preguntas: ["¿Vale la pena volver a las casas donde nadie abrió?", "¿Cómo combino a quienes contestaron tarde?"]
respuesta: "Se sortea a una parte de quienes no contestaron, se insiste hasta entrevistarlos y se les da el peso de todos los que faltaron."
formula: |
  $$\bar y=\n{1}{\frac{n_1}n}\,\n{2}{\bar y_1}+\n{3}{\frac{n_2}n}\,\n{4}{\bar y_{2m}}$$
  1 abajo | la parte que contestó
  2 arriba | su promedio
  3 abajo | la parte que no contestó
  4 arriba | el promedio de los pocos que volviste a buscar
  lee | los que contestaron, con su parte, más los que faltaron, con la suya.
figura: segunda-visita
confunde:
  - [no-responde, "**\"Si faltan cientos, no sirve insistir con unos pocos.\"** Es falso si esos pocos se sortean, porque representan a todos los que faltaron. El ajuste por celdas supone cómo son quienes faltan. Aquí les preguntas a algunos."]
---
## La idea
Visitaste $n$ casas. Contestaron $n_1$ y faltaron $n_2$. En vez de salir a buscar casas nuevas, sortea $m$ de las $n_2$ y dedícales más esfuerzo: otro horario, otro encuestador, un incentivo.

Esas $m$ son una muestra aleatoria simple de quienes faltaron. Su promedio $\bar y_{2m}$ estima el de todos ellos sin sesgo. Al juntarlo con el de los primeros, te sale en promedio lo mismo que si hubieran contestado todos. **No hay que suponer nada sobre por qué no contestaron.**

A cambio aumenta la varianza, porque cada una de las $m$ representa a $k=n_2/m$. A la varianza de la muestra completa se le suma
:::anota
$$\frac{\n{1}{k-1}}n\,\n{2}{W_2}\,\n{3}{S_2^2}$$
1 arriba | a cuántas más representa cada casa; si vas a todas, cero
2 abajo | la parte que no contesta
3 arriba | qué tan distintos son entre ellos
:::

**Condición:** las $m$ tienen que contestar, o casi todas. Por eso conviene que sean pocas y con mucho esfuerzo.

## Un ejemplo resuelto
De 1000 casas contestan 600, y el 40 % usa el servicio. Sorteas 100 de las 400 restantes y logras entrevistarlas: lo usa el 55 %.
:::anota
$$\bar y=\n{1}{0.6}\cdot40+\n{2}{0.4}\cdot\n{3}{55}=46\,\%$$
1 arriba | 600 de 1000
2 abajo | los 400 que faltaron, no los 100
3 arriba | lo que dijeron los 100
:::
Cada una de las 100 pesa por 4. Con solo los primeros habrías dicho 40, con un margen angosto de ±3.9.

## Problemas
### Promedio con segunda visita
De 500 sorteados contestan 350, con un gasto promedio de 24 soles. De los 150 que faltan sorteas 30 y los consigues: gastan 34. ¿Cuál es tu estimación?
:::respuesta 27 soles
Correcto.
:::
:::si 24.79 sin-pesos
Juntaste a los 380 como si pesaran igual. Los 30 representan a 150.
:::
:::si 29 sin-pesos
Promediaste los dos grupos por igual.
:::
:::pista
Los 30 hablan por todos los que no contestaron al principio. ¿Qué parte de los sorteados son?
:::
:::pista
$0.7\cdot24+0.3\cdot34$.
:::
:::solución
:::anota
$$\n{1}{0.7}\cdot24+\n{2}{0.3}\cdot34=27$$
1 arriba | 350 de 500
2 abajo | 150 de 500, aunque solo hablaste con 30
:::
:::
### Entrevistas nuevas o segunda visita
Contestó la mitad. Te alcanza para 200 entrevistas fáciles en casas nuevas o para conseguir a 50 de los que faltaron. ¿Qué conviene?
:::opciones
- Los 50 que faltaron, sorteados :: Correcto, salvo que tengas buenas razones para creer que son iguales a los demás. Es lo único que informa sobre la mitad que no conoces.
- Las 200 nuevas, porque son más :: Traen más gente de la que sí contesta. El intervalo se angosta alrededor del valor equivocado.
- Repartir mitad y mitad :: Las nuevas siguen sin decir nada de quienes faltan.
:::
:::pista
¿Cuál de las dos opciones baja el sesgo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si los de la segunda vuelta tampoco contestan,** vuelves a tener que suponer.
- **Si el encuestador elige a quiénes volver a buscar,** ya no es un sorteo, y tenderá a los más fáciles.
- **Contestar tarde puede cambiar la respuesta,** si la pregunta depende de la fecha.
- **Cambiar la casa por otra no es insistir.** Mira qué ocurre con los [[reemplazos|reemplazos]].

## En R
```r
library(survey)
# peso extra solo para la segunda vuelta
base$peso2 <- base$peso * ifelse(base$vuelta == 2, 400 / 100, 1)
# o con las dos fases declaradas
d <- twophase(id = list(~1, ~1), strata = list(NULL, ~vuelta),
              weights = list(~peso, NULL), subset = ~entrevistado,
              method = "approx", data = base)
```

## Para el informe
:::anota
"De los {1:400 hogares sin respuesta} {2:se sorteó} una submuestra de 100, visitada hasta cinco veces en distintos horarios. Se obtuvo la entrevista en {3:96}."
1 arriba | todos los que faltaron
2 abajo | no los escogió el encuestador
3 abajo | quedan cuatro por los que hay que suponer
:::

## Dónde leerlo
@lohr(8.3) la presenta entre las formas de tratar la falta de respuesta.
