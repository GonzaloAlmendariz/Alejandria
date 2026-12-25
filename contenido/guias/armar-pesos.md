---
orden: 14
titulo: Construcción de los pesos
preguntas: ["¿Cómo armo los factores de expansión de mi encuesta?", "¿Qué pesos lleva mi base?", "¿Cómo compruebo mis ponderadores?"]
---
Los pesos se arman cuando el campo termina, con lo que se anotó en el camino. Lo que no se anotó ya no se puede recuperar.

## Datos que hacen falta
- Con qué probabilidad se eligió cada manzana y cada vivienda: [[inclusion|probabilidad de inclusión]].
- El código final de todas las viviendas sorteadas, también las que no contestaron.
- Cuántas personas podían salir en cada hogar.
- Totales confiables de la población, por sexo, edad y zona.

## Pasos
Se multiplican en orden: peso del sorteo, ajuste por falta de respuesta, sorteo dentro del hogar y [[calibracion|calibración]] a los totales. El detalle, con un ejemplo, está en [[factor-expansion|factor de expansión paso a paso]].

## Comprobaciones
- Después de cada paso, la suma se parece a algo conocido: viviendas primero, personas después.
- Ningún peso falta, ni es cero o negativo.
- El mayor entre el menor no es un número enorme. Si lo es, se decide un [[recorte|recorte]] y se anota.
- El costo de tener pesos distintos se calcula con el [[desiguales|efecto de los pesos desiguales]].

## Entrega
La base lleva el peso final, el estrato y el conglomerado, con su explicación. Sin esos tres, nadie puede calcular el error. Antes de compartirla se revisa que no se reconozca a nadie: [[anonimizar|anonimización]].
