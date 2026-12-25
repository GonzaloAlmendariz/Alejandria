---
en: additive versus multiplicative interaction, effect modification scale
simbolos: []
alias: [interacción aditiva, interacción multiplicativa, interacción en logística, escala de la interacción, efecto distinto por grupo en un logit, segunda diferencia]
preguntas: ["¿El programa funcionó mejor en la ciudad o en el campo?", "La interacción salió cero en el logit. ¿Los efectos son iguales?"]
respuesta: "Un programa puede sumar más puntos en un grupo y multiplicar más en otro. Antes de decir dónde funcionó mejor hay que decir en qué escala."
formula: |
  $$(\n{1}{60-40})-(\n{2}{20-10})=\n{3}{10}$$
  1 arriba | puntos que sube en la ciudad
  2 abajo | puntos que sube en el campo
  3 arriba | la interacción, en puntos
  lee | veinte menos diez da diez puntos.
figura: interaccion-escala
confunde:
  - [interaccion, "Ahí el resultado es un número y hay una sola escala. Con un sí o no hay tres, y pueden decir cosas opuestas."]
  - [heterogeneidad, "Ahí se pregunta si varios estudios encuentran lo mismo. Aquí, si dos grupos de un estudio."]
---
## La idea
Una interacción dice que el efecto cambia de un grupo a otro. Con un resultado de sí o no, **cambia según cómo se mida el efecto**:

- **En puntos:** se resta. De 40 % a 60 % son 20 puntos.
- **En veces:** se divide. De 40 % a 60 % es 1.5 veces.
- **En momios:** lo que da la logística.

El mismo programa puede ganar en la ciudad con una medida y en el campo con otra. Ninguna está mal. **Para decidir dónde gastar sirve la de puntos,** porque dice cuánta gente más se beneficia por cada cien.

**La trampa de la logística.** El coeficiente de la multiplicación $x\cdot z$ mide la interacción en momios. Que salga cero no quiere decir que el programa haya beneficiado a la misma cantidad de gente en los dos lugares. Que salga positivo tampoco dice que la interacción en puntos lo sea.

## Un ejemplo resuelto
Una campaña para que los hogares se afilien a un seguro. Datos inventados.

| | Sin campaña | Con campaña | En puntos | En veces | En momios |
|:--|--:|--:|--:|--:|--:|
| Ciudad | 40 % | 60 % | **20** | 1.5 | 2.25 |
| Campo | 10 % | 20 % | 10 | **2** | 2.25 |

- **En puntos** ganó la ciudad: 20 contra 10.
- **En veces** ganó el campo: se duplicó.
- **En momios** hubo empate. La logística daría una interacción de cero.

:::anota
$$\n{1}{\frac{0.6/0.4}{0.4/0.6}}=2.25\qquad\n{2}{\frac{0.2/0.8}{0.1/0.9}}=2.25$$
1 arriba | razón de momios en la ciudad
2 abajo | razón de momios en el campo
:::

**¿Qué se le dice al ministerio?** Que por cada 100 hogares visitados se afilian 20 más en la ciudad y 10 en el campo. Y que el campo partía de mucho menos, así que ahí se duplicó.

## Problemas
### Interacción en puntos
Entre mujeres, la participación sube de 30 % a 45 %. Entre hombres, de 50 % a 60 %. ¿Cuántos puntos más sube entre mujeres?
:::respuesta 5 0.05
Correcto.
:::
:::si 15
Ese es el efecto en las mujeres. Falta restar el de los hombres.
:::
:::si 25
Sumaste los dos efectos.
:::
:::pista
$(45-30)-(60-50)$.
:::
:::solución
$15-10=5$ puntos. En veces, 1.5 contra 1.2: aquí las dos medidas favorecen a las mujeres.
:::
### Interacción en veces
Un mensaje sube los pagos de 20 % a 30 % entre clientes nuevos, y de 60 % a 75 % entre antiguos. ¿Por cuánto se multiplica el pago entre los nuevos?
:::respuesta 1.5 0.01
Correcto.
:::
:::si 1.25
Ese es el de los antiguos: $75/60$.
:::
:::si 10
Esos son los puntos que sube.
:::
:::pista
$30/20$.
:::
:::solución
$30/20=1.5$, contra 1.25 en los antiguos. En puntos es al revés: 10 contra 15.
:::
### Un cero en la tabla
En una regresión logística, el término programa por zona rural da 0.02, con error 0.30. El informe concluye: "el programa benefició igual a los dos". ¿Qué falta?
:::opciones
- Calcular el efecto en puntos en cada zona :: Correcto. Con distinto punto de partida, los mismos momios dan distintos puntos.
- Nada, la interacción es cero :: Es cero en momios. En puntos puede ser grande, como en el ejemplo.
- Usar una recta en lugar de una logística :: Puede servir, porque la recta mide en puntos. Lo que falta es el resultado en esa escala.
:::
:::pista
¿Qué pasó con la campaña del seguro?
:::
:::solución
Se predice la probabilidad con y sin programa en cada zona, se restan y se comparan las dos restas. Además, un error de 0.30 es muy grande: tampoco se puede asegurar que sea cero en momios.
:::

## Cuándo no vale
- **Si los grupos parten de lo mismo,** las tres medidas casi siempre coinciden en quién gana.
- **Las interacciones necesitan mucha muestra:** cerca de cuatro veces la del efecto promedio. Está en [[interaccion]].
- **No se elige la escala después de ver cuál da el resultado deseado.** Se escribe antes, en el [[plan-analisis]].

## En R
```r
p <- rbind(ciudad = c(0.4, 0.6), campo = c(0.1, 0.2)); m <- p / (1 - p)
cbind(puntos = 100 * (p[, 2] - p[, 1]), veces = p[, 2] / p[, 1], momios = m[, 2] / m[, 1])
# 20 1.5 2.25 en la ciudad y 10 2 2.25 en el campo
# con un modelo m1 estimado con programa * zona:
# marginaleffects::avg_comparisons(m1, variables = "programa", by = "zona", hypothesis = ~pairwise)
```

## Para el informe
"La campaña sumó 20 afiliados por cada 100 hogares en la ciudad y 10 en el campo. En proporción, el avance fue mayor en el campo, donde la afiliación se duplicó."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8325704" target="_blank" rel="noreferrer">artículo abierto</a> revisa 42 estudios publicados y no encuentra ninguno que lea bien la interacción en la escala original. Muestra cómo hacerlo. En inglés.
