---
orden: 6
titulo: Decir si dos grupos son distintos
preguntas: ["¿La diferencia entre hombres y mujeres es significativa?", "¿Cómo comparo dos porcentajes?", "Los intervalos se cruzan, ¿son iguales?"]
---
Lo que se compara es la diferencia, con su propio error. Mirar si dos intervalos se tocan engaña: pueden cruzarse un poco y aun así haber diferencia.

## Calcula la diferencia y su error
Con dos muestras separadas, se suman los cuadrados de los dos errores y se saca la raíz. Un 48 % y un 41 %, cada uno con error de 2 puntos, difieren en 7, y el error de esa diferencia es 2.8. Si los dos grupos salen de las mismas manzanas o aulas, falta restar la covarianza: [[var-combinacion|varianza de una combinación]].

## Mira el intervalo antes que el valor p
El intervalo de la diferencia va de 1.5 a 12.5 puntos. Dice que hay diferencia, y también que puede ser chica o grande. El [[valor-p|valor p]] solo contesta lo primero.
:::calculadora intervalo m=7 e=2.83 c=95
:::

## Pregunta si importa
Una diferencia de medio punto puede ser clara con 40 000 casos y no servir para nada. Decide desde cuánto cambiarías algo.

## Si no salió, no digas que son iguales
Revisa si tenías gente suficiente para ver una diferencia que importe. Si no, la respuesta es que no se sabe. Está en [[no-es-no|no significativo no es "no hay"]].
:::calculadora poder
:::

## Cuenta cuántas comparaciones hiciste
Con veinte cruces, uno sale "significativo" por suerte aunque no haya nada. Lee [[muchas|muchas comparaciones]] antes de elegir cuál contar.
