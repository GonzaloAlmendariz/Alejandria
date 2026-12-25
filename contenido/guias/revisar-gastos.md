---
orden: 26
titulo: Revisión de gastos y servicios por muestra
preguntas: ["¿Cómo reviso facturas sin mirarlas todas?", "¿Cómo compruebo que un programa entregó lo que dice?", "¿Cuántos expedientes reviso?"]
---
Sirve cuando hay miles de facturas, expedientes o locales y no se pueden revisar todos. La muestra permite decir algo sobre los que no se vieron, siempre que se elijan al azar.

## Pregunta y unidad
Lo que se sortea depende de lo que se quiere saber.

| Pregunta | Se sortea |
|:--|:--|
| Cuánto dinero está mal gastado | Soles: [[unidad-monetaria|muestreo por unidad monetaria]] |
| Cuántos expedientes tienen errores | Expedientes, todos con la misma probabilidad |
| Si un lote se acepta o se rechaza | Unidades del lote: [[lotes|clasificación por lotes]] |
| Si el personal está en su puesto | Un local, un día y una hora: [[presencia-visitas|visitas sin aviso]] |
| Si el beneficiario recibió lo suyo | Personas de la lista: [[verificar-registros|comprobación de registros]] |

## Tamaño de la muestra
Si no se encuentra ningún error en $n$ casos, el porcentaje con error puede ser todavía de hasta $3/n$, con 95 % de confianza. Con 60 expedientes sin errores, el límite es 5 %. Para llegar a 2 % hacen falta 150.

Decide antes qué se hará si aparece un error. Ampliar la muestra hasta que el resultado guste no vale.

## Revisión de cada caso
1. Escribe qué cuenta como error, con ejemplos, antes de abrir el primer expediente.
1. Haz que dos personas revisen por separado una parte y compara: [[kappa|acuerdo entre personas]].
1. Anota también los expedientes que no aparecen. Un papel que falta es un resultado y no se cambia por otro.

## Sospechas
Los casos sospechosos se revisan todos, aparte. No se mezclan con los sorteados, porque subirían el porcentaje de error del total. En el informe van dos resultados: lo que se encontró en la muestra y lo que se encontró en los casos señalados.

:::copia
Se revisaron [número] [unidades] elegidas al azar entre [total]. Se encontraron errores en [número] ([porcentaje]). Con 95 % de confianza, el porcentaje en el total no pasa de [límite]. Además se revisaron [número] casos señalados por [motivo], que no entran en esa cifra.
:::
