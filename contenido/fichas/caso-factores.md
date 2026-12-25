---
en: worked case, key driver analysis
simbolos: []
alias: [caso resuelto de factores de satisfacción, análisis de factores clave, key driver analysis, drivers de satisfacción, qué mejorar primero]
preguntas: ["¿Qué debo mejorar primero para subir la satisfacción?", "¿Me muestras un análisis de factores clave completo?"]
respuesta: "Trato, espera y local se relacionan con la satisfacción. Se separa lo que aporta cada uno, se mira qué nota tiene hoy y sale primero la espera."
confunde:
  - [importancia-variables, "Explica las formas de repartir la importancia. Aquí se usa una y se llega a una decisión."]
  - [causas, "**\"Si la espera pesa más, bajarla subirá la satisfacción.\"** Es una hipótesis razonable. Una encuesta no lo prueba."]
---
## La idea
**El pedido.** Una clínica encuestó a 400 pacientes y pregunta qué mejorar con el dinero de este año. Hay tres candidatos: trato, espera y local.

Preguntar "¿qué es lo más importante para usted?" sirve poco: casi todo resulta importante. Se mira qué notas van junto con la satisfacción general.

| Paso | Ficha |
|:--|:--|
| Correlación de cada factor con la satisfacción | [[correlacion]] |
| Los factores entre sí: se parecen | [[colinealidad]] |
| Aporte de cada uno con los demás iguales | [[coeficiente-estandarizado]] |
| Nota que tiene hoy cada factor | [[importancia-desempeno]] |
| Prueba del cambio antes de llevarlo a todas las sedes | [[sorteo]] |

## Un ejemplo resuelto
Notas de 1 a 5, con datos inventados:

| Factor | Nota hoy | Correlación con la satisfacción | Aporte con los otros iguales |
|:--|--:|--:|--:|
| Trato | 4.4 | 0.60 | 0.34 |
| Espera | 2.9 | 0.55 | 0.31 |
| Local | 3.2 | 0.50 | 0.17 |

**1. La correlación sola engaña.** El local parece casi tan importante como los otros. Pero las sedes con buen local también tienen buen trato: esas dos notas tienen una correlación de 0.60. Al dejar iguales trato y espera, el aporte del local baja a la tercera parte de su correlación.

**2. El aporte.** Dice cuántas desviaciones sube la satisfacción cuando el factor sube una y los otros no cambian. Los tres juntos explican el 46 % de la variación.
:::anota
$$\n{1}{0.34}\cdot0.60+\n{2}{0.31}\cdot0.55+\n{3}{0.17}\cdot0.50=0.46$$
1 arriba | trato
2 abajo | espera
3 arriba | local
:::

**3. Se cruza con la nota de hoy.** El trato pesa mucho y ya está en 4.4: hay que cuidarlo. **La espera pesa casi igual y está en 2.9:** ahí hay más por ganar. El local está bajo, y pesa menos.

**4. La diferencia entre 0.34 y 0.31 no significa nada.** Cada aporte tiene un error de entre 0.04 y 0.05. No se dice que el trato pesa más que la espera.

**5. La recomendación.** Empezar por la espera, y probarla en algunas sedes sorteadas antes de cambiar todas.

## Problemas
### Parte explicada
Dos factores tienen aportes de 0.5 y 0.2, y correlaciones con el resultado de 0.6 y 0.4. ¿Qué parte de la variación explican juntos?
:::respuesta 0.38 0.001
Correcto.
:::
:::si 1
Sumaste las correlaciones. Cada una se multiplica por su aporte.
:::
:::si 0.7
Sumaste los aportes.
:::
:::pista
Cada aporte por su correlación, y se suman.
:::
:::solución
$0.5\cdot0.6+0.2\cdot0.4=0.38$.
:::
### Mejora esperada
El aporte de la espera es 0.30. Una mejora subiría esa nota media desviación. ¿Cuántas desviaciones subiría la satisfacción, si la relación fuera causal?
:::respuesta 0.15 0.001
Correcto.
:::
:::si 0.3
Eso sería con una desviación completa.
:::
:::si 0.6
Dividiste en lugar de multiplicar.
:::
:::pista
$0.30\cdot0.5$.
:::
:::solución
$0.15$ desviaciones. El "si fuera causal" se escribe en el informe.
:::
### Un factor muy importante y con buena nota
La limpieza tiene el mayor aporte y una nota de 4.8 sobre 5. ¿Qué se recomienda?
:::opciones
- Mantenerla y vigilarla :: Correcto. Casi no puede subir. Si baja, el daño sería grande.
- Invertir ahí, porque es lo que más pesa :: Con 4.8 queda muy poco por ganar.
- Quitarla de la encuesta :: Dejaría de verse si empeora.
:::
:::pista
¿Cuánto puede subir una nota de 4.8?
:::
:::solución
Importancia y espacio para mejorar se miran juntos.
:::

## Cuándo no vale
- **La satisfacción puede influir en las notas.** Quien salió contento califica mejor todo, también el local. Eso infla los aportes.
- **Si un factor casi no varía,** su aporte sale bajo aunque sea esencial. Si todas las sedes son seguras, la seguridad no se nota.
- **Lo que no se preguntó no aparece.** Puede faltar el precio.
- **Con factores casi iguales entre sí,** el reparto entre ellos es inestable. Se juntan o se usa otra forma: [[importancia-variables]].
- **Los aportes valen para el conjunto.** Un grupo puede tener otras prioridades.

## En R
```r
R <- matrix(c(1, .5, .6, .5, 1, .4, .6, .4, 1), 3); r <- c(trato = .60, espera = .55, local = .50)
b <- solve(R, r); round(b, 2)                    # 0.34 0.31 0.17
R2 <- sum(b * r); R2                             # 0.46
sqrt((1 - R2) * diag(solve(R)) / 396)            # errores: 0.05 0.04 0.05
```

## Para el informe
"La espera es la primera oportunidad de mejora: se relaciona con la satisfacción casi tanto como el trato, y tiene la nota más baja, 2.9 de 5. Es una relación observada. Se propone probar el cambio en algunas sedes antes de extenderlo."

## Dónde leerlo
Las formas de repartir la importancia y su fuente están en [[importancia-variables]]. Los datos de este caso son inventados.
