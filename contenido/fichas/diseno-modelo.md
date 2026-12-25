---
en: design-based and model-based inference
simbolos: ["yᵢ", "ŷᵢ"]
alias: [inferencia por diseño, inferencia por modelo, inferencia basada en el diseño, estimación por predicción, superpoblación, asistido por modelo, elefantes de Basu, design-based, model-based, model-assisted]
preguntas: ["¿De dónde sale el margen de error?", "¿Puedo generalizar sin un sorteo?", "¿Qué es una estimación asistida por un modelo?"]
respuesta: "Son dos maneras de pasar de la muestra a la población. Una se apoya en el sorteo. La otra, en una regla que predice a los que no se vieron."
formula: |
  $$\widehat Y=\n{1}{\sum_{\text{vistos}}y_i}+\n{2}{\sum_{\text{no vistos}}}\n{3}{\hat y_i}$$
  1 arriba | lo que ya se midió
  2 abajo | todos los demás
  3 arriba | lo que la regla predice para cada uno
  lee | se suma lo que se vio y se predice lo que falta.
figura: diseno-modelo
confunde:
  - [estimador-regresion, "**\"Usar un modelo es hacer trampa: solo vale el sorteo.\"** Es falso. Al ajustar por falta de respuesta ya se usa un modelo. La otra ficha es el punto medio: usa la regla para ganar precisión y el sorteo para no depender de ella."]
---
## La idea
Pesaste 2 de 4 almacenes y quieres el total. Hay dos caminos:

**Por diseño.** Los almacenes se sortearon y cada uno representa a dos. El margen dice qué pasaría si se repitiera el sorteo. **No hay que creer nada sobre los almacenes.** A cambio, con una muestra chica y mala suerte, el resultado puede quedar lejos.

**Por modelo.** Sabes el área de los cuatro, y el peso crece con el área. Con los dos vistos aprendes cuántos kilos hay por metro y predices los otros. **Mira la muestra que te tocó.** A cambio, si la regla falla, el error no aparece en ningún margen.

| Situación | Manda |
|:--|:--|
| Muestra sorteada y grande | El diseño |
| Distritos con diez entrevistas | El modelo. Ve [[areas|áreas pequeñas]] |
| Mucha gente no contestó | Los dos: el sorteo ya no alcanza |
| Panel de internet sin sorteo | El modelo, porque no hay otra cosa |

**El camino de en medio** es el que más se usa: estimar por diseño y mejorar con un modelo, como en la [[calibracion|calibración]]. El estadístico Roderick Little propone además que un modelo para encuestas incluya siempre los estratos, los conglomerados y los pesos.

## Un ejemplo resuelto
Son datos inventados. Cuatro almacenes miden 10, 20, 30 y 40 metros. Guardan 22, 38, 61 y 79 toneladas: 200 en total. El sorteo dio los dos más chicos.
:::anota
$$\n{1}{2}\,(22+38)=120\qquad60+\n{2}{\frac{60}{30}}\cdot\n{3}{70}=200$$
1 abajo | cada uno representa a dos
2 abajo | toneladas por metro, en los vistos
3 arriba | metros de los no vistos
:::
**Por diseño salen 120, y por modelo, 200.** El diseño no está mal: en el promedio de los seis sorteos posibles da 200 exacto. Solo que este salió corto.

**Ahora cambia un dato.** El almacén de 40 metros está casi vacío, con 5 toneladas, y el total es 126. El modelo sigue diciendo 200. **No vio ese almacén y no tiene cómo avisar.**

## Problemas
### Total con un modelo
Hay cuatro chacras. Se visitaron dos, de 5 y 10 hectáreas, que dieron 15 y 30 toneladas. Las otras dos suman 35 hectáreas. ¿Cuántas toneladas hay en total, si el rendimiento es parejo?
:::respuesta 150
Correcto.
:::
:::si 90
Esa es la estimación por diseño. No usa que las otras son más grandes.
:::
:::si 105
Eso es solo lo que falta. Hay que sumar lo que ya se midió.
:::
:::pista
Rinden $45/15=3$ toneladas por hectárea.
:::
:::solución
$$45+3\cdot35=150$$
:::
### Margen de un panel sin sorteo
Un panel de internet donde la gente se inscribe sola informa "±3 puntos, con 95 % de confianza". ¿En qué se apoya ese margen?
:::opciones
- En un modelo, aunque no lo diga :: Correcto. Supone que, después de ponderar, los inscritos se parecen al resto. Si no es así, el margen no lo muestra.
- En el sorteo :: No lo hubo.
- En que son muchas personas :: El tamaño no reemplaza al sorteo. Ve [[mal-elegidos|muestras grandes sin sorteo]].
:::
:::pista
¿Quién decidió quién entraba al panel?
:::
:::solución
La primera. Lo correcto es decir qué se supuso y con qué se comparó.
:::

## Cuándo no vale
- **Creer que uno es más objetivo.** Elegir el estimador también es suponer algo. La cuestión es decirlo.
- **El modelo se revisa solo con los datos vistos.** Que calce con ellos no dice que calce con los que faltan.
- **Sin sorteo no hay margen por diseño.** Se puede dar uno por modelo, y se dice cuál.
- **Con sorteo y poca respuesta.** El diseño puro supone que contestaron todos.
- **Si los dos caminos dan muy distinto,** hay algo que averiguar. Es una buena comprobación antes de publicar.

## En R
```r
x <- c(10, 20, 30, 40); y <- c(22, 38, 61, 79); s <- 1:2
dis <- function(s) 2 * sum(y[s])
mod <- function(s) sum(y[s]) + sum(y[s]) / sum(x[s]) * sum(x[-s])
c(diseno = dis(s), modelo = mod(s), real = sum(y))             # 120 200 200
mean(combn(4, 2, dis))                                         # 200: acierta en promedio
y[4] <- 5; c(diseno = dis(s), modelo = mod(s), real = sum(y))   # 120 200 126
```

## Para el informe
:::anota
"Los márgenes nacionales {1:se basan en el diseño de la muestra}. Las cifras por distrito {2:se estimaron con un modelo} que usa el censo, y {3:dependen de que ese modelo sea adecuado}."
1 arriba | el sorteo
2 abajo | la predicción
3 abajo | el supuesto, a la vista
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2022002/article/00001-eng.pdf" target="_blank" rel="noreferrer">Little (2022), instituto de estadística de Canadá</a>, abierto y en inglés. Defiende los modelos que respetan el diseño, con ejemplos donde cada camino falla.
- @lohr(2.10) trata la inferencia con un modelo.
