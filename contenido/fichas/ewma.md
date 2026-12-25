---
en: EWMA chart
simbolos: []
alias: [EWMA, promedio con olvido, gráfico EWMA, media móvil exponencial, exponentially weighted moving average, promedio móvil ponderado]
preguntas: ["¿Hay algo intermedio entre mirar un mes y mirar todo el año?", "¿Cómo pongo límites a un promedio móvil?"]
respuesta: "Es un promedio en el que cada dato nuevo entra con un peso fijo y los viejos se olvidan. Varía menos que los datos y sus límites son más angostos."
confunde:
  - [suavizamiento, "Es la misma cuenta, usada para pronosticar. Aquí se le ponen límites para detectar un cambio."]
  - [suma-acumulada, "Guarda todo lo que se apartó desde que empezó a subir. Aquí se olvida poco a poco."]
---
## La idea
Cada semana se mezcla el dato nuevo con el promedio que ya se tenía:
:::anota
$$E_t=\n{1}{\lambda}\,x_t+(1-\lambda)\,\n{2}{E_{t-1}}$$
1 abajo | peso del dato nuevo
2 arriba | lo que se traía
:::

Con $\lambda=0.2$, el dato de hoy pesa 20 %, el anterior 16 %, el de antes 12.8 %. **Con $\lambda=1$ no hay memoria** y queda el gráfico de control de siempre.

**Al promediar, varía menos.** Los límites son
:::anota
$$\bar x\pm3\,\sigma\sqrt{\n{1}{\frac{\lambda}{2-\lambda}}}$$
1 abajo | con $\lambda=0.2$, la raíz es $1/3$
:::
Con $\lambda=0.2$ los límites quedan a **una** desviación en vez de tres.

**Qué peso usar.** Entre 0.2 y 0.3 es lo habitual. Más chico detecta cambios más pequeños y reacciona más lento.

**Una ventaja:** como promedia, le importa poco que los datos no sean normales.

## Un ejemplo resuelto
Espera semanal, con centro en 30 minutos, desviación de 4 y $\lambda=0.2$. Son datos inventados. Los límites son 26 y 34.

| Semana | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Minutos | 31 | 28 | 33 | 29 | 34 | 33 | 35 | 30 | 36 | 34 | 35 | 36 |
| $E_t$ | 30.2 | 29.8 | 30.4 | 30.1 | 30.9 | 31.3 | 32.1 | 31.6 | 32.5 | 32.8 | 33.3 | 33.8 |

:::anota
$$\n{1}{0.2\cdot36}+\n{2}{0.8\cdot33.3}=33.8$$
1 arriba | la semana 12
2 abajo | lo que venía
:::

**Está a punto de pasar el límite de 34.** Otra semana de 36 lo llevaría a 34.2. Con los datos sueltos, el límite es 42 y no hay ningún aviso cerca.

## Problemas
### Paso siguiente
El promedio va en 50, el dato nuevo es 60 y $\lambda=0.3$. ¿Cuánto vale el nuevo promedio?
:::respuesta 53 0.01
Correcto.
:::
:::si 57
El peso de 0.3 es del dato nuevo, no del promedio que se traía.
:::
:::pista
$0.3\cdot60+0.7\cdot50$.
:::
:::solución
$18+35=53$. Avanzó tres décimas del camino hacia 60.
:::
### Ancho de los límites
Los datos tienen desviación de 10 y se usa $\lambda=0.4$. ¿A cuánto del centro quedan los límites?
:::respuesta 15 0.05
Correcto.
:::
:::si 30
Esos son los límites de los datos sueltos. El promedio varía menos.
:::
:::pista
$0.4/1.6=0.25$.
:::
:::solución
$3\cdot10\cdot\sqrt{0.25}=15$.
:::
### Peso del dato nuevo
Se quiere detectar un empeoramiento pequeño y sostenido, y no importa tardar un poco en ver uno brusco. ¿Qué $\lambda$ conviene?
:::opciones
- 0.1 :: Correcto. Con más memoria, lo pequeño se acumula.
- 0.9 :: Casi no tiene memoria. Se comporta como el gráfico de datos sueltos.
- 1 :: Es el gráfico de datos sueltos.
:::
:::pista
¿Cuál recuerda más semanas?
:::
:::solución
A cambio, un salto brusco tarda más en verse. Se puede llevar además el gráfico de datos sueltos.
:::

## Cuándo no vale
- **Las primeras semanas** el promedio varía menos que eso, y los límites exactos son más angostos. Los programas lo ajustan.
- **Los puntos se parecen a los anteriores,** así que no se les aplican reglas de rachas.
- **No dice cuándo empezó el cambio** tan claramente como la [[suma-acumulada]].

## En R
```r
x <- c(31, 28, 33, 29, 34, 33, 35, 30, 36, 34, 35, 36); l <- .2
E <- Reduce(function(a, b) l * b + (1 - l) * a, x, 30, accumulate = TRUE)[-1]
round(E, 1)                                          # termina en 33.8
30 + c(-1, 1) * 3 * 4 * sqrt(l / (2 - l))            # 26 y 34
```

## Para el informe
"El promedio con olvido de la espera subió de 30 a 33.8 minutos en ocho semanas y está cerca de su límite de 34."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm" target="_blank" rel="noreferrer">manual del NIST</a> da los límites y un ejemplo paso a paso. En inglés.
