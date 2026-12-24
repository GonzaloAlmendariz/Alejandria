---
en: quota sampling
simbolos: []
alias: [muestreo por cuotas, cuota, quota sampling, cuotas de sexo y edad, muestreo por conveniencia, muestreo no probabilístico, juicio, bola de nieve, representativa por cuotas]
preguntas: ["¿Las cuotas hacen representativa a una muestra?", "¿Puedo publicar margen de error si usé cuotas?"]
respuesta: "Las cuotas hacen que coincidan los totales que fijaste. Dentro de cada cuota elige el encuestador, y esa elección puede producir sesgo."
figura: cuotas
confunde:
  - [estratos, "**\"Si la muestra coincide con el censo, representa a la población.\"** Es falso. Coincide en lo que se fijó, como sexo y edad. Dentro de cada cuota elige el encuestador, y en un estrato, el sorteo."]
  - [calibracion, "Calibrar también hace coincidir los totales. Parte de una muestra sorteada."]
---
## La idea
"25 mujeres jóvenes, 25 hombres jóvenes, 25 mujeres mayores, 25 hombres mayores." El encuestador sale y llena los casilleros con quien encuentra. Es rápido y barato, y la muestra coincide con el censo en sexo y edad.

El problema está en quién llena cada casillero: quien está a la mano, acepta y parece amable. Si eso se relaciona con lo que preguntas, hay sesgo, y no se nota, porque los totales coinciden. Es la misma fórmula de la [[no-responde|no respuesta ajustada por celdas]]. Una cuota equivale a suponer que, en cada casillero, no importa a quién encuentres.

**Lo que se pierde es la probabilidad.** No sabes qué posibilidad tenía cada persona, así que el [[peso|peso]] no se puede calcular desde el diseño y el margen de error no tiene sustento.

**Las cuotas en la última etapa son un caso intermedio.** Muchas encuestas sortean manzanas y usan cuotas solo para elegir a la persona dentro de la vivienda. El sorteo de lugares protege de una parte del sesgo. Se debe decir que la última etapa no fue aleatoria.

## Un ejemplo resuelto
En cada casillero, el 60 % de la gente está en casa de día y el 30 % de ellos trabaja. El 40 % está fuera y de ellos trabaja el 80 %.

**El valor real:**
:::anota
$$\n{1}{0.6}\cdot\n{2}{30}+\n{3}{0.4}\cdot\n{4}{80}=50\,\%$$
1 arriba | los que están en casa
2 abajo | de ellos, cuántos trabajan
3 arriba | los que están fuera
4 abajo | de ellos, cuántos trabajan
:::

**Con visitas de día:**
:::anota
$$\n{1}{0.9}\cdot30+\n{2}{0.1}\cdot80=35\,\%$$
1 arriba | 9 de cada 10 entrevistas
2 abajo | los de afuera, casi ausentes
:::

La muestra tiene exactamente las mujeres, los hombres, los jóvenes y los mayores que debía tener. Se equivoca en 15 puntos.

## Problemas
### Visitas también de noche
Con visitas también de noche, 7 de cada 10 entrevistas son a quienes pasan el día en casa. ¿Qué porcentaje de trabajadores sale?
:::respuesta 45 %
Correcto. Cambiar el horario ayudó más que cualquier cuota.
:::
:::si 50
Ese es el real. Todavía hay de más de quienes están en casa.
:::
:::pista
Son dos grupos con distinta parte de trabajadores. Cada uno pesa según las entrevistas que tiene.
:::
:::pista
$0.7\cdot30+0.3\cdot80$.
:::
:::solución
:::anota
$$\n{1}{0.7}\cdot30+\n{2}{0.3}\cdot80=45$$
1 arriba | más cerca del 0.6 real
2 abajo | más cerca del 0.4 real
:::

Si en el casillero agregas una cuota por situación laboral, llegas a 50, pero necesitas saber cuántos trabajan, que es lo que querías averiguar.
:::
### Descripción de la muestra
Tu encuesta sorteó 120 manzanas y eligió a las personas con cuotas de sexo y edad.
:::opciones
- "Muestra de manzanas sorteadas con selección final por cuotas" :: Correcto. Dice exactamente qué hubo.
- "Muestra probabilística en dos etapas" :: La segunda etapa no fue un sorteo.
- "Muestra representativa por sexo y edad, con ±2.8 puntos" :: Coincide en sexo y edad. Ese margen supone un sorteo simple de personas.
:::
:::pista
¿Quién eligió a la persona dentro de la vivienda?
:::
:::solución
La primera.
:::
### Trabajadores en una encuesta diurna
En una ciudad trabaja la mitad de los adultos. De día se encuentra en casa al 20 % de quienes trabajan y al 60 % de quienes no. La encuesta fija cuotas de sexo y no toma en cuenta el trabajo. Si se entrevista a quienes están en casa, ¿qué porcentaje de trabajadores tendrá la muestra?
:::respuesta 25 %
Correcto. La mitad del porcentaje real, aunque el sexo coincida.
:::
:::si 50
Ese es el porcentaje real. En casa hay menos trabajadores.
:::
:::si 20
Ese es el porcentaje de trabajadores que está en casa. Falta compararlo con quienes no trabajan.
:::
:::pista
De cada 100 adultos, ¿cuántos trabajadores y cuántos no trabajadores están en casa?
:::
:::solución
De 100 adultos están en casa 10 que trabajan y 30 que no. $10/40=0.25$.
:::

## Cuándo no vale
- **Funciona razonablemente** cuando las variables de la cuota explican casi todo lo que preguntas. Es un supuesto, y conviene escribirlo.
- **Agregar cuotas no siempre ayuda.** Con muchos casilleros, el encuestador fuerza los últimos.
- **Para comparar en el tiempo** puede servir si el método no cambia nada, porque el sesgo se parece de un año a otro. Tampoco está garantizado.

## En R
```r
casa <- c(dia = 0.9, noche = 0.7)
casa * 30 + (1 - casa) * 80       # 35 45; el real es 50

# si igual ponderas, declara el supuesto: no es un peso de diseño
library(survey)
d <- svydesign(ids = ~manzana, weights = ~1, data = base)
d <- calibrate(d, ~sexo + edad, totales)
```

## Para el informe
:::anota
"La persona entrevistada en cada vivienda {1:se eligió por cuotas} de sexo y edad. El margen de error es referencial y {2:supone selección aleatoria en esa etapa}."
1 arriba | dice que la última etapa no fue un sorteo
2 abajo | y no la hubo: por eso es solo referencial
:::

## Dónde leerlo
@lohr(15.1) describe las cuotas junto a otras muestras sin sorteo.
