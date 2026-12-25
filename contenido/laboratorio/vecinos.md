---
orden: 16
titulo: Beneficio para los vecinos
capitulo: 3
fichas: [derrames, conglomerados]
linea: "Un programa aumenta el ingreso de quien lo recibe y también algo el de sus vecinos. El sorteo decide qué se ve."
apuesta:
  p: "¿Qué diferencia medirá el estudio entre las familias con programa y las demás?"
  unidad: soles
  min: -20
  max: 40
  rangos:
    - [10, 10, "Es el efecto real en quien lo recibe. El grupo de comparación también ganó algo, y la resta lo descuenta.", familia]
    - [16, 16, "Sumaste los dos beneficios. El estudio resta los dos grupos.", familia]
    - [6, 6, "Eso es lo que ganaron los vecinos. Falta restarlo de lo que ganó quien recibió el programa.", familia]
segunda:
  - [[1, null], "Ahora el sorteo elige pueblos enteros: en unos lo reciben todas las familias y en otros, ninguna."]
---
Hay 40 pueblos con 50 familias cada uno. Un programa aumenta en 10 soles el ingreso diario de cada familia que lo recibe. Una parte de ese dinero se gasta en el mismo pueblo, y las familias que no lo reciben ganan 6 soles más.

En cada pueblo se sortea la mitad de las familias. Al final se comparan las que recibieron el programa con las que no.

## Después
Quien recibió ganó 10 y su vecino, 6. La resta da 4. El programa parece menos de la mitad de lo que es, aunque el sorteo estuvo bien hecho. El problema es que el grupo de comparación también recibió algo: es un [[derrames|derrame]].

Al sortear pueblos enteros, el grupo de comparación vive en pueblos sin programa y la diferencia promedio es 10. A cambio, el resultado varía más: 95 % de los estudios queda a unos 4.6 soles del promedio, y al sortear familias, a unos 2.6. Los vecinos se parecen, y 40 pueblos informan menos que 2000 familias sueltas. Es el costo de los [[conglomerados|conglomerados]].

Si no hay derrame, sortear familias es mejor: acierta en promedio y varía menos.

## Señal de aprendizaje
Antes de sortear, preguntas si el programa puede llegar de algún modo a quienes no lo reciben.

## Gemelo
### Vecinos perjudicados
Un curso sube en 30 soles el sueldo de quien lo toma, pero le quita puestos a sus vecinos, que ganan 10 soles menos. Se sortean personas dentro del mismo pueblo. ¿Qué diferencia medirá el estudio?
:::respuesta 40
Sí. El estudio exagera: suma lo que ganó uno y lo que perdió el otro.
:::
:::si 20
Restaste una pérdida como si fuera una ganancia. Quitar menos 10 es sumar 10.
:::
:::si 30
Ese es el efecto en quien toma el curso. El grupo de comparación también cambió.
:::
:::pista
El vecino terminó en −10.
:::
:::solución
$30-(-10)=40$.
:::
