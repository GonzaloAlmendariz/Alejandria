---
en: flow-weighted mean concentration, load
simbolos: []
alias: [calidad del agua de un río, carga contaminante, caudal, concentración media, sedimentos, monitoreo de ríos, flow-weighted concentration, pollutant load]
preguntas: ["¿Cuánta contaminación lleva un río?", "¿Por qué una muestra al mes no alcanza?"]
respuesta: "Es la concentración que tendría toda el agua que pasó, mezclada en un tanque. Cada muestra pesa según el agua que llevaba el río en ese momento."
formula: |
  $$\bar C=\frac{\n{1}{\sum_iq_i\,c_i}}{\n{2}{\sum_iq_i}}$$
  1 arriba | lo que llevaba el río en cada momento
  2 abajo | toda el agua que pasó
  lee | el contaminante que pasó, dividido entre el agua que pasó.
figura: concentracion-caudal
confunde:
  - [promedio-grupo, "**\"Tomé doce muestras, una por mes, y las promedié.\"** Es falso que eso dé lo que lleva el río: en una crecida pasa en un día el agua de un mes. La otra ficha explica cualquier promedio con pesos. Aquí el peso es el caudal."]
---
## La idea
Un río se ve claro once meses. En febrero llueve, baja marrón y arrastra en una semana casi toda la tierra del año. **Si la muestra del mes cayó en un día de sol, no se entera.**

**Hay dos preguntas distintas:**
- **¿Qué agua toma la gente un día cualquiera?** Promedio simple en el tiempo.
- **¿Cuánto contaminante llega a la represa?** Promedio con caudal. Se llama **carga** a la cantidad que pasa por día.

**Las muestras a fecha fija se quedan cortas.** Un documento técnico de Estados Unidos lo resume así: entre 80 y 90 % de la carga puede pasar en 10 o 20 % del tiempo. En una simulación con ríos de los Grandes Lagos, medir una vez al mes dio al menos 35 % de menos la mitad de las veces. En el río Maumee, en 1991, medir cada viernes dio 64 % de menos.

**Qué se hace:**
1. Medir el caudal todos los días. Es barato.
1. Tomar pocas muestras en días tranquilos y muchas en las crecidas. Cada una pesa según su caudal.
1. O usar un aparato que toma un vaso cada tantos metros cúbicos, y mezclarlos.

## Un ejemplo resuelto
Son datos inventados, en tres momentos igual de largos:

| Momento | Caudal, m³/s | Concentración, mg/L |
|:--|--:|--:|
| Seco | 10 | 2 |
| Seco | 10 | 2 |
| Crecida | 80 | 12 |

:::anota
$$\frac{\n{1}{20+20+960}}{\n{2}{100}}=10\qquad\frac{2+2+12}3=5.3$$
1 arriba | caudal por concentración
2 abajo | suma de los caudales
:::
**El promedio simple dice la mitad.** Y casi todo lo que pasó, 960 de 1000, pasó en la crecida.

## Problemas
### Dos momentos
Un río lleva 5 m³/s con 8 mg/L y, después, 20 m³/s con 3 mg/L, el mismo tiempo. ¿Cuál es la concentración con caudal?
:::respuesta 4
Correcto. Aquí la crecida diluye: pasa cuando el contaminante sale siempre del mismo tubo.
:::
:::si 5.5
Ese es el promedio simple.
:::
:::si 7
Los caudales están cruzados.
:::
:::pista
$(40+60)/25$.
:::
:::solución
$$\frac{5\cdot8+20\cdot3}{5+20}=4$$
:::
### Carga de un día
Un río lleva 2 m³/s con 4 mg/L. Un miligramo por litro es un gramo por metro cúbico, y un día tiene 86 400 segundos. ¿Cuántos kilos pasan al día?
:::respuesta 691 1
Correcto.
:::
:::si 8
Esos son los gramos por segundo.
:::
:::si 346
Falta multiplicar por el caudal, que es 2.
:::
:::pista
8 gramos por segundo, por 86.4 miles de segundos.
:::
:::solución
$$2\cdot4\cdot86.4=691$$
:::
### Antes y después de una planta
Se midió el río una vez al mes durante el año anterior y el siguiente a una planta de tratamiento. El promedio bajó 30 %. El segundo año fue muy seco. ¿Qué se concluye?
:::opciones
- Que no se puede saber sin tomar en cuenta el caudal :: Correcto. Con menos lluvia baja lo que arrastra el río, haya planta o no.
- Que la planta funcionó :: Puede ser, pero un año seco solo también da esa baja.
- Que la planta no sirve :: Tampoco se puede decir.
:::
:::pista
¿Qué más cambió entre los dos años?
:::
:::solución
La primera. Se comparan días de caudal parecido, y se mide también río arriba de la planta: [[did|diferencia en diferencias]].
:::

## Cuándo no vale
- **La norma habla de cada muestra.** Para saber si el agua se puede tomar, se mira cada valor contra el límite.
- **Para los peces.** Les importa el peor momento, no el promedio.
- **Sin caudal.** Sin ese dato no hay carga. Se busca la estación más cercana del Senamhi.
- **Todas las muestras son de días de sol.** Ningún peso arregla que no haya ninguna crecida.

## En R
```r
q <- c(10, 10, 80); conc <- c(2, 2, 12)
round(c(caudal = weighted.mean(conc, q), simple = mean(conc)), 1)      # 10.0 5.3
c(weighted.mean(c(8, 3), c(5, 20)), 2 * 4 * 86.4)                      # 4.0 691.2
```

## Para el informe
:::anota
"El río llevó {1:una concentración media de 10 mg/L, ponderada por caudal}. {2:El 96 % del contaminante pasó durante las crecidas}. {3:Se tomaron 24 muestras, 15 en días de lluvia}."
1 arriba | qué promedio es
2 abajo | cuándo pasó
3 abajo | cómo se repartieron las muestras
:::

## Dónde leerlo
- <a href="https://319monitoring.wordpress.ncsu.edu/files/2016/05/technote8_load_estimation.pdf" target="_blank" rel="noreferrer">Nota técnica sobre carga de contaminantes, 2013</a>, abierta. Por qué las fechas fijas se quedan cortas, con el río Maumee.
