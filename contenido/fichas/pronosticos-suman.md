---
en: hierarchical forecasting, forecast reconciliation
simbolos: []
alias: [pronósticos jerárquicos, hierarchical forecasting, reconciliación de pronósticos, forecast reconciliation, bottom-up, top-down, de abajo hacia arriba, cuadrar pronósticos]
preguntas: ["La suma de los distritos no da el total. ¿A quién le creo?", "¿Pronostico por distrito y sumo, o reparto el total?"]
respuesta: "Cada nivel se pronostica por su cuenta y no cuadra. Se reparte la diferencia según cuán incierto es cada uno, y al final todos suman."
formula: |
  $$\n{1}{15}\cdot\frac{\n{2}{12}}{\n{3}{50}}=3.6$$
  1 abajo | lo que no cuadra
  2 arriba | varianza de ese distrito
  3 abajo | varianzas de todos, con la del total
  lee | quince, por doce entre cincuenta, son tres punto seis.
figura: pronosticos-suman
confunde:
  - [calibracion, "Allí se ajustan pesos a totales que se conocen. Aquí el total también es un pronóstico y puede ceder."]
  - [combinar-pronosticos, "Allí varios métodos pronostican lo mismo. Aquí se pronostican cosas distintas que deben sumar."]
---
## La idea
El ministerio pide la matrícula del próximo año por distrito y en total. Cada serie se pronostica aparte y los números no cuadran: los distritos suman 105 y el total dice 120.

Hay tres caminos:
- **De abajo hacia arriba.** Se suman los distritos. Guarda lo propio de cada uno, con mucho ruido si son chicos.
- **De arriba hacia abajo.** Se pronostica el total y se reparte. El total sale estable. El reparto supone que las proporciones no cambian.
- **Acordar.** Todos ceden, y cede más quien es más incierto.

:::anota
$$\text{cede}=\n{1}{\text{diferencia}}\cdot\frac{\n{2}{\text{su varianza}}}{\text{suma de varianzas}}$$
1 arriba | lo que falta para cuadrar
2 arriba | mientras más duda, más se mueve
:::

## Un ejemplo resuelto
Tres distritos y un total, en cientos de alumnos. Son datos inventados.

| | Pronóstico | Varianza | Ajuste | Acordado |
|:--|--:|--:|--:|--:|
| Distrito A | 40 | 4 | +1.2 | 41.2 |
| Distrito B | 35 | 9 | +2.7 | 37.7 |
| Distrito C | 30 | 12 | +3.6 | 33.6 |
| Total | 120 | 25 | -7.5 | 112.5 |

Faltan $120-105=15$. Las varianzas suman 50.
:::anota
$$15\cdot\frac{\n{1}{25}}{50}=7.5$$
1 arriba | el total es el más incierto, y cede la mitad
:::

Ahora $41.2+37.7+33.6=112.5$. **Repartir el total en proporción** habría dado 45.7, 40 y 34.3: mueve a A en 5.7, que era el distrito mejor pronosticado.

## Problemas
### Reparto en proporción
Dos distritos tienen pronósticos de 20 y 30. El total pronosticado es 60 y se decide respetarlo. ¿Cuánto le toca al segundo, en proporción?
:::respuesta 36 0
Correcto.
:::
:::si 35
Repartiste la diferencia por mitades. En proporción, al más grande le toca más.
:::
:::pista
$60\cdot30/50$.
:::
:::solución
$60\cdot0.6=36$. Al primero le tocan 24.
:::
### Reparto según la duda
Los distritos suman 10 menos que el total. Sus varianzas son 2 y 6, y la del total es 2. ¿Cuánto sube el segundo distrito?
:::respuesta 6 0
Correcto.
:::
:::si 5
Repartiste por mitades entre los dos distritos.
:::
:::si 7.5
Dejaste fijo el total. Él también es un pronóstico y cede una parte.
:::
:::pista
$10\cdot6/10$.
:::
:::solución
Las varianzas suman 10. El segundo sube 6, el primero 2, y el total baja 2. Todo cuadra.
:::
### Sesenta distritos chicos
Hay sesenta distritos con 20 a 50 nacimientos por año, que saltan mucho. El total provincial es estable. Se necesita el total. ¿Qué conviene?
:::opciones
- Pronosticar el total directamente, y repartir solo si hace falta :: Correcto. Con series tan ruidosas, cada modelo distrital persigue el azar.
- Pronosticar cada distrito y sumar, porque tiene más detalle :: El detalle de una serie de 30 casos es casi todo ruido.
- Usar el distrito más grande y multiplicar :: Un distrito no representa a los otros 59.
:::
:::pista
¿Dónde se ve mejor la tendencia?
:::
:::solución
De abajo hacia arriba conviene cuando los grupos tienen patrones propios y suficientes casos, como la costa y la selva.
:::

## Cuándo no vale
- **La fórmula simple** supone que los errores de los distritos y del total no tienen relación. Con relación hay versiones más completas.
- **Si el total es una meta oficial,** no es un pronóstico: no cede. Se dice que es una meta.
- **Cuadrar no es acertar.** Si todos olvidaron que abrirá un colegio, suman bien y están mal.
- **Las varianzas** salen de errores pasados fuera de los datos usados, no del ajuste del modelo.

## En R
```r
d <- c(40, 35, 30); vd <- c(4, 9, 12); total <- 120; vt <- 25
falta <- total - sum(d); v <- sum(vd) + vt
d + falta * vd / v                         # 41.2 37.7 33.6
total - falta * vt / v                     # 112.5
round(total * d / sum(d), 1)               # 45.7 40.0 34.3, en proporcion
```

## Para el informe
"Los pronósticos por distrito y el provincial se hicieron por separado y se ajustaron para que sumen. El ajuste movió más a los que tenían mayor margen de error."

## Dónde leerlo
Un <a href="https://arxiv.org/pdf/2106.05653" target="_blank" rel="noreferrer">artículo sobre combinación y ajuste de pronósticos</a> compara los tres caminos con datos reales. En inglés.
