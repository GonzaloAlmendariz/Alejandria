---
orden: 7
titulo: Reparto según una prueba piloto
capitulo: 5
fichas: [reparto]
linea: "Cien entrevistas para cuatro distritos. Una prueba piloto indica dónde varía más el gasto, y hay que decidir si seguirla."
apuesta:
  p: "De cada 100 veces, ¿en cuántas seguir la prueba piloto dará más error que repartir por igual?"
  unidad: de cada 100
  max: 100
  rangos:
    - [0, 50, "Una prueba piloto parece mejor que no saber nada. Con 5 hogares por distrito, casi todo lo que muestra es azar."]
---
Hay cien entrevistas para cuatro distritos inventados de 225 hogares. En la prueba piloto se visitan 5 hogares de cada distrito. El resto se reparte según lo que varió el gasto en ella: más entrevistas donde varió más.

Los distritos son casi iguales entre sí, pero en campo eso no se sabe.

## Después
Con 5 hogares por distrito, la prueba piloto casi nunca acierta cuál varía más. Las diferencias que muestra son azar, y al seguirlas unos distritos reciben entrevistas que hacían falta en otros. Por eso empeora el reparto unas 9 de cada 10 veces. El daño es chico: el error sube cerca de 6 %.

Cuando los distritos son muy distintos ocurre lo contrario. La prueba piloto identifica al que más varía y el error baja cerca de 15 %. Antes de seguirla conviene tener una razón para esperar diferencias grandes, como un censo o una encuesta anterior. Sin esa razón, repartir por igual es más seguro. El cálculo está en [[reparto|repartir la muestra]].

## Señal de aprendizaje
Antes de repartir según una prueba piloto, preguntas cuántos hogares tuvo y si hay otra razón para esperar diferencias.

## Gemelo
### Entrevistas para el distrito que más varía
Dos distritos tienen la misma cantidad de hogares. En una encuesta anterior, con muchos casos, la desviación fue de 6 soles en el primero y de 2 en el segundo. Hay 80 entrevistas. ¿Cuántas van al primero?
:::respuesta 60
Sí. El primero varía tres veces más y recibe tres veces más entrevistas.
:::
:::si 40
Ese es el reparto por igual. Aquí hay una razón para esperar diferencias: una encuesta anterior con muchos casos.
:::
:::si 72
Usaste las varianzas, 36 y 4. El reparto va con las desviaciones, 6 y 2.
:::
:::pista
Cada distrito recibe entrevistas en proporción a su desviación.
:::
:::solución
$80\times6/(6+2)=60$.
:::
