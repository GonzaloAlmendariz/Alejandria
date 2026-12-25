---
en: log-rank test
simbolos: []
alias: [log-rank, logrank, prueba log-rank, prueba de Mantel-Cox, comparar curvas de Kaplan-Meier, comparar dos curvas de supervivencia]
preguntas: ["¿Un grupo dura más que el otro, o es azar?", "¿Cómo comparo dos curvas si algunas personas siguen adentro?"]
respuesta: "En cada momento con una salida se calcula cuántas tocarían a cada grupo si diera igual. Al final se compara lo esperado con lo ocurrido."
formula: |
  $$\text{esperadas}=\n{1}{1}\cdot\frac{\n{2}{5}}{\n{3}{9}}=0.56$$
  1 arriba | salidas de ese mes, en total
  2 arriba | los del grupo que seguían
  3 abajo | todos los que seguían
  lee | una salida, por cinco entre nueve, es cero punto cincuenta y seis salidas esperadas.
figura: comparar-curvas
confunde:
  - [cox, "Cox dice cuánto cambia el ritmo de salida. Esta prueba solo dice si la diferencia puede ser azar."]
  - [mann-whitney, "Compara dos grupos con todos los tiempos completos. Aquí algunos siguen en observación."]
---
## La idea
Dos grupos entran a un programa. Uno tiene tutor y el otro no. Con [[supervivencia|una curva para cada grupo]] se ve que una queda más arriba. Falta saber si la distancia puede ser azar.

La prueba **log-rank** repasa los meses en que alguien salió. En cada uno pregunta: si el tutor no sirviera, ¿a qué grupo le tocaría esa salida? A cada grupo le toca según cuántos quedaban en él.
:::anota
$$\text{esperadas}=\n{1}{d}\cdot\frac{\n{2}{n_A}}{n}$$
1 arriba | las salidas de ese momento
2 arriba | los del grupo A que seguían
:::

Se suman las salidas esperadas de todos los momentos. Si un grupo tuvo muchas menos de las que le tocaban, el tutor importa.

**Quien dejó de ser observado cuenta mientras estuvo.** Entra en "los que seguían" hasta su último mes, y después no.

## Un ejemplo resuelto
Meses en el programa, con un signo más si la persona seguía adentro. Son datos inventados.
- Con tutor: 4, 8, 9+, 12+, 12+.
- Sin tutor: 2, 3, 5, 6, 12+.

| Mes con salida | Seguían con tutor | Seguían sin tutor | Esperadas con tutor |
|--:|--:|--:|--:|
| 2 | 5 | 5 | 0.50 |
| 3 | 5 | 4 | 0.56 |
| 4 | 5 | 3 | 0.63 |
| 5 | 4 | 3 | 0.57 |
| 6 | 4 | 2 | 0.67 |
| 8 | 4 | 1 | 0.80 |

Con tutor se esperaban 3.72 salidas y hubo 2. Sin tutor se esperaban 2.28 y hubo 4.
:::anota
$$\frac{\n{1}{(2-3.72)^2}}{3.72}+\frac{(4-2.28)^2}{2.28}=\n{2}{2.1}$$
1 arriba | ocurrido menos esperado
2 abajo | se compara con 3.84
:::

No llega a 3.84, el límite de la [[ji]] para dos grupos. **Con diez personas, una diferencia así todavía puede ser azar.** Los programas usan una versión con otra varianza, que aquí da 2.2.

## Problemas
### Salidas que le tocan a un grupo
En el mes 6 siguen 30 personas, 12 de ellas en el grupo A. Ese mes salen 5. ¿Cuántas salidas se esperan en A?
:::respuesta 2 0.01
Correcto.
:::
:::si 2.5
Repartiste por mitades. A cada grupo le toca según cuántos quedan en él.
:::
:::pista
$5\cdot12/30$.
:::
:::solución
$5\cdot12/30=2$. Al otro grupo le tocan 3.
:::
### Cuenta final
En todo el estudio, el grupo A tuvo 14 salidas y se esperaban 20. El grupo B tuvo 26 y también se esperaban 20. ¿Cuánto vale la suma que se compara con 3.84?
:::respuesta 3.6 0.01
Correcto. No pasa el límite, por poco.
:::
:::si 1.8
Esa es la parte de un solo grupo.
:::
:::pista
$(14-20)^2/20+(26-20)^2/20$.
:::
:::solución
$36/20+36/20=3.6$. La diferencia no alcanza para descartar el azar al 5 %.
:::
### Curvas que se cruzan
Un grupo pierde gente al comienzo y el otro al final. Las curvas se cruzan y la prueba da 0.1. ¿Qué se concluye?
:::opciones
- Que la prueba no vio la diferencia, porque los tramos se cancelan :: Correcto. La prueba suma: lo que sobra al comienzo compensa lo que falta después.
- Que los dos programas son iguales :: Las curvas muestran que no. Uno pierde gente pronto y el otro tarde.
- Que faltan personas en el estudio :: Con más personas las diferencias se seguirían compensando.
:::
:::pista
¿Qué pasa al sumar una diferencia a favor y otra en contra?
:::
:::solución
La prueba sirve cuando un grupo va mejor casi todo el tiempo. Si las curvas se cruzan, se informa la parte que sigue en meses elegidos de antemano o el [[tiempo-restringido]].
:::

## Cuándo no vale
- **No dice cuánto.** Solo si puede ser azar. Junto a ella va una diferencia: puntos a los 12 meses, meses ganados o una [[cox|razón de ritmos]].
- **Si las curvas se cruzan,** puede no ver una diferencia grande.
- **Si se deja de observar por un motivo ligado al resultado,** y más en un grupo que en el otro.
- **Si las personas vienen por aulas o por comunidades,** el error sale demasiado chico.

## En R
```r
library(survival)
mes <- c(4, 8, 9, 12, 12,  2, 3, 5, 6, 12)
sale <- c(1, 1, 0, 0, 0,  1, 1, 1, 1, 0)
tutor <- rep(c("si", "no"), each = 5)
survdiff(Surv(mes, sale) ~ tutor)      # esperadas 2.28 y 3.72, valor p 0.1
# con el diseno de una encuesta: survey::svylogrank
```

## Para el informe
"Al año seguían 3 de 5 personas con tutor y 1 de 5 sin tutor. Con tan pocos casos la diferencia puede deberse al azar (log-rank, p = 0.14)."

## Dónde leerlo
Bland y Altman explican <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC403858" target="_blank" rel="noreferrer">la prueba paso a paso en una página</a>, con sus supuestos. En inglés.
