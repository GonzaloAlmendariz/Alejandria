---
en: exceedance days
simbolos: []
alias: [calidad del aire, PM2.5, días sobre el límite, estándar de calidad ambiental, excedencias, partículas finas, contaminación del aire, ECA, exceedances, monitoreo del aire]
preguntas: ["¿Cómo sé si una ciudad cumple la norma del aire?", "¿Qué hago con los días que no se midieron?"]
respuesta: "Es la cantidad de días del año en que la contaminación pasó el límite. Si no se midieron todos, se lleva a 365, porque medir menos no limpia el aire."
formula: |
  $$\hat E=\n{1}{x}\cdot\frac{\n{2}{365}}{\n{3}{d}}$$
  1 abajo | días sobre el límite, entre los medidos
  2 arriba | todo el año
  3 abajo | días que sí se midieron
  lee | los días malos que se vieron, por lo que falta para completar el año.
figura: dias-excedidos
confunde:
  - [periodo-retorno, "**\"Solo vimos dos días malos, y la norma permite siete.\"** Es falso si se midió un día de cada seis. En la otra ficha se calcula cada cuántos años pasa algo extremo. Aquí se cuentan días de un año contra un límite."]
---
## La idea
La norma peruana del aire pone dos límites para las partículas más finas, PM2.5: **25 microgramos por metro cúbico en el promedio del año, y 50 en un día, que no se debe pasar más de 7 veces al año.**

**Las dos reglas miran cosas distintas.** Una ciudad puede tener un promedio aceptable y veinte días de humo.

**El segundo se comprueba fácil:** se ordenan los días de peor a mejor. Si el octavo ya está por debajo de 50, cumple.

**El problema son los días sin dato.** Se va la luz, se tapa el filtro, o el aparato solo se usa un día de cada seis. **Medir menos días baja la cuenta sin limpiar el aire.** Se corrige con una regla de tres.

**Y con pocos días, el azar pesa mucho.** Una ciudad con 8 días malos al año no cumple. Si se mide un día de cada seis, casi una de cada cuatro veces no se ve ninguno.

## Un ejemplo resuelto
Son datos inventados. Una estación midió 61 días del año, uno de cada seis. Dos pasaron el límite.
:::anota
$$\n{1}{2}\cdot\frac{365}{\n{2}{61}}=12$$
1 abajo | los que se vieron
2 abajo | los que se midieron
:::
**Se estiman 12 días sobre el límite, y se permiten 7.** El margen es grande: con dos días vistos, el número real puede ser 2 o puede ser 40. Lo que hace falta es medir más, y no discutir si son 12.

## Problemas
### Días malos del año
Una estación midió 120 días y 3 pasaron el límite. ¿Cuántos días del año se estiman?
:::respuesta 9.1 0.1
Correcto. Pasa de los 7 que permite la norma.
:::
:::si 3
Esos son los vistos, en la tercera parte del año.
:::
:::si 1
Dividiste al revés: 3 por 120 entre 365.
:::
:::pista
$3\cdot365/120$.
:::
:::solución
$$3\cdot\frac{365}{120}=9.1$$
:::
### El octavo peor día
Los nueve peores días de un año completo fueron 82, 71, 66, 63, 58, 55, 53, 49 y 47. El límite es 50 y se puede pasar 7 veces. ¿Qué valor decide si cumple?
:::respuesta 49
Correcto. Está bajo 50: cumple por poco.
:::
:::si 53
Ese es el séptimo, y siete están permitidos.
:::
:::si 82
El peor día no decide. La norma acepta siete.
:::
:::pista
Los siete primeros están permitidos.
:::
:::solución
Se descuentan los siete peores: 82, 71, 66, 63, 58, 55 y 53. El octavo es 49.
:::
### Días que faltan en invierno
A una estación le faltan 60 días, casi todos de junio a agosto, cuando el aire suele estar peor. ¿Sirve la regla de tres?
:::opciones
- No: los días que faltan no son como los medidos, y el número saldría bajo :: Correcto. Se calcula por estación del año, si hay datos en cada una.
- Sí, porque faltan pocos :: Son la sexta parte, y justo los peores.
- Sí, si se usa el promedio del año :: El promedio también saldría bajo.
:::
:::pista
¿Los días que faltan se parecen a los otros?
:::
:::solución
La primera. Es [[no-responde|falta de respuesta]], con días en vez de personas.
:::

## Cuándo no vale
- **Los días que faltan son especiales.** Ver el último problema.
- **La estación no representa a la ciudad.** Junto a una avenida mide el humo de la avenida.
- **Con muy pocos días.** Con 20 días medidos y ninguno malo, la ciudad puede tener 15 días malos y no verse: [[ningun-caso|ningún caso encontrado]].
- **La norma puede cambiar.** Los valores de esta ficha son los del decreto de 2017.

## En R
```r
c(ejemplo = 2 * 365 / 61, problema = 3 * 365 / 120)            # 11.97 9.12
round(dhyper(0, 8, 357, 61), 2)                                # 0.23: ocho días malos y no se ve ninguno
x <- c(82, 71, 66, 63, 58, 55, 53, 49, 47); sort(x, decreasing = TRUE)[8]     # 49
```

## Para el informe
:::anota
"En {1:300 días con datos}, {2:6 pasaron el límite diario de PM2.5}. {3:Llevado al año son unos 7, el máximo que permite la norma}."
1 arriba | cuánto se midió
2 abajo | lo que se vio
3 abajo | lo que se compara
:::

## Dónde leerlo
- <a href="https://faolex.fao.org/docs/pdf/per171711.pdf" target="_blank" rel="noreferrer">Decreto 003-2017-MINAM</a>, abierto. Los límites para el aire. No se pudo leer el protocolo que dice cuántos días hacen falta.
