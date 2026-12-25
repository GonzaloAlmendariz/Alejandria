---
en: random rounding
simbolos: []
alias: [redondeo aleatorio, random rounding, redondeo a base 3, redondeo sin sesgo, proteger conteos, tablas redondeadas]
preguntas: ["¿Cómo publico conteos sin mostrar los de una sola persona?", "¿Redondear al azar cambia los resultados?"]
respuesta: "Cada conteo sube o baja a un múltiplo de 3, con más probabilidad hacia el más cercano. En promedio no cambia nada, y un 1 deja de verse."
formula: |
  $$P(\text{sube})=\frac{\n{1}{r}}{\n{2}{3}}$$
  1 arriba | lo que sobra al dividir entre 3
  2 abajo | la base del redondeo
  lee | cuanto más cerca está del múltiplo de arriba, más probable es que suba.
figura: redondeo-azar
apuesta:
  p: "En una tabla todos los conteos se redondearon a múltiplos de 3. Lees un 3. ¿Cuántos casos hay?"
  o: ["Entre 1 y 5", "Exactamente 3", "Entre 2 y 4"]
  x: "Un 1 puede subir a 3 y un 5 puede bajar a 3. Esa duda es la que protege."
confunde:
  - [reparto-restos, "Allí se redondea para que el total cuadre. Aquí, para que no se sepa el valor exacto."]
  - [celda-pequena, "Allí el dato se oculta. Aquí se muestra uno cercano."]
---
## Notación
Una tabla inventada cuenta casos de violencia por distrito. Algunos conteos son muy chicos.

- $x$ | **Conteo verdadero.** | $10$
- $b$ | **Base del redondeo.** | $3$
- $r$ | **Lo que sobra al dividir $x$ entre $b$.** | $1$
- $E$ | **Error:** lo publicado menos lo verdadero. | $-1$ o $2$

### Símbolos de fichas anteriores
- $E(\cdot),\;V(\cdot)$ | **Promedio a la larga y varianza.** |

## Definición y supuestos
Si $r=0$, el conteo no cambia. Si no, se sortea:
:::anota
$$E=\begin{cases}\n{1}{b-r}&\text{con probabilidad }r/b\\ \n{2}{-r}&\text{con probabilidad }1-r/b\end{cases}$$
1 arriba | sube al múltiplo siguiente
2 abajo | baja al anterior
:::

1. El sorteo se hace una sola vez por celda y se guarda.
1. Cada celda se sortea por separado, también los totales.

## Teorema
### a. En promedio no cambia nada
$E(E)=0$.
### b. Error de una celda
$V(E)=r(b-r)$. Con base 3, vale 2 siempre que $r$ no sea cero.
### c. Error de una suma
Si se suman $m$ celdas redondeadas, el error tiene desviación de hasta $\sqrt{2m}$.

## Demostración
**El plan.** Se hacen dos cuentas cortas con los dos resultados posibles y después se suman celdas independientes.

### 1. Promedio del error
:::anota
$$\n{1}{\frac rb(b-r)}-\n{2}{\left(1-\frac rb\right)r}$$
1 abajo | cuando sube
2 arriba | cuando baja
:::
La primera parte es $r(b-r)/b$. La segunda es $(b-r)r/b$. Son iguales y la resta da cero. **Queda probado (a).**
:::cuenta El conteo 10
Sobra 1. Sube a 12 una de cada tres veces y baja a 9 las otras dos. El promedio es $12/3+9\cdot2/3=10$.
:::
### 2. Varianza del error
Como el promedio es cero, la varianza es el promedio del cuadrado:
:::anota
$$\frac rb(b-r)^2+\frac{b-r}{b}r^2=\frac{r(b-r)}{b}\,\n{1}{\left[(b-r)+r\right]}$$
1 abajo | suma $b$
:::
Queda $r(b-r)$. Con $b=3$, tanto $r=1$ como $r=2$ dan 2. **Queda probado (b).**
:::cuenta Desviación de una celda
$\sqrt2=1.41$ casos.
:::
### 3. Suma de celdas
Los sorteos son independientes, así que las varianzas se suman. Las celdas con $r=0$ aportan cero y las demás, 2. La varianza es a lo más $2m$. **Queda probado (c).**
:::usa var-combinacion
La varianza de una suma de variables independientes es la suma de sus varianzas.
:::
:::cuenta Ocho distritos
$\sqrt{16}=4$ casos. En cambio, el total de los ocho redondeado aparte tiene error de 1.41. **Conviene usar el total publicado y no sumar las celdas.**
:::

## Un ejemplo resuelto
| Distrito | Casos | Puede salir | Se publicó |
|:--|--:|:--|--:|
| A | 1 | 0 o 3 | 3 |
| B | 10 | 9 o 12 | 9 |
| C | 33 | 33 | 33 |
| D | 47 | 45 o 48 | 48 |
| **Total** | 91 | 90 o 93 | 90 |

Las celdas publicadas suman 93 y el total dice 90. **No es un error:** cada una se redondeó por su lado, y la nota de la tabla tiene que avisarlo.

:::anota
$$\frac{\n{1}{3-1}}{1}=200\,\%\qquad\frac{\n{2}{48-47}}{47}=2\,\%$$
1 arriba | cambio en A
2 arriba | cambio en D
:::
El cambio es enorme en las celdas chicas y no se nota en las grandes. Un porcentaje calculado sobre 3 casos no sirve.

## Problemas
### Probabilidad de subir
Un conteo de 14 se redondea al azar a base 3. ¿Con qué probabilidad se publica 15?
:::respuesta 0.667 0.001
Correcto. Está más cerca de 15 que de 12.
:::
:::si 0.333
Es la probabilidad de bajar a 12.
:::
:::pista
$14=12+2$.
:::
:::solución
Sobra 2, así que sube con probabilidad $2/3$.
:::
### Error al sumar celdas
Se suman 18 celdas redondeadas a base 3, y ninguna era múltiplo de 3. ¿Cuál es la desviación del error de la suma?
:::respuesta 6 0.001 casos
Correcto.
:::
:::si 36
Es la varianza. Falta la raíz.
:::
:::si 25.46
Sumaste las desviaciones. Con sorteos independientes se suman las varianzas.
:::
:::pista
Cada celda aporta 2 a la varianza.
:::
:::solución
$\sqrt{18\cdot2}=6$.
:::
### Valores detrás de un 12
Una tabla redondeada al azar a base 3 muestra 12. ¿Cuántos valores verdaderos distintos pueden dar ese número?
:::respuesta 5 0.001 valores
Correcto: 10, 11, 12, 13 y 14.
:::
:::si 3
Esos son los que quedan más cerca de 12. También 10 y 14 pueden llegar, con menos probabilidad.
:::
:::pista
¿Desde dónde se puede subir a 12 y desde dónde bajar?
:::
:::solución
Suben a 12 el 10 y el 11. Bajan el 13 y el 14. Se queda el 12.
:::
### Sorteo que se repite
Un tablero en línea vuelve a sortear el redondeo cada vez que alguien abre la página. ¿Qué problema tiene?
:::opciones
- Quien la abra muchas veces puede promediar y hallar el valor exacto :: Correcto. En promedio el error es cero, así que se borra solo.
- Las cifras serán más grandes :: Unas veces suben y otras bajan.
- Ninguno, porque es más azar :: Más sorteos de la misma celda dan más información sobre ella.
:::
:::pista
¿Cuánto vale el promedio de muchos sorteos?
:::
:::solución
El sorteo se hace una vez y se guarda, para que la misma celda muestre siempre el mismo número.
:::
### Redondeo a base 5
Con base 5, un conteo que sobra $r$ sube con probabilidad $r/5$. Demuestra que la varianza del error es la mayor cuando $r$ vale 2 o 3.
:::pista
Usa la parte (b) con $b=5$.
:::
:::solución
La varianza es $r(5-r)$. Con $r=1$ y $r=4$ da 4. Con $r=2$ y $r=3$ da 6. Con $r=0$ da 0. La mayor es 6, con desviación de 2.45 casos.
:::

## Cuándo no vale
- **Se publican muchas tablas cruzadas** de los mismos datos. Al combinarlas se puede acotar el valor.
- **Se calculan tasas de lugares chicos.** Un caso más o menos cambia todo. Mejor junta años o distritos.
- **Se redondea siempre al más cercano.** Eso no usa azar: un 3 publicado solo puede ser 2, 3 o 4.

## En R
```r
redondea <- function(x, b = 3) { r <- x %% b; x - r + b * (runif(length(x)) < r / b) }
set.seed(2); sorteos <- redondea(rep(10, 1e5))
round(c(mean(sorteos), var(sorteos)), 1)       # cerca de 10 y 2
round(c(sd_suma = sqrt(8 * 2), sd_total = sqrt(2)), 2)   # 4 y 1.41
```

## Para el informe
"Para proteger a las personas, los conteos se redondearon al azar a múltiplos de 3. Por eso las partes pueden no sumar el total. Los porcentajes se calcularon antes de redondear y solo se muestran con 30 casos o más."

## Dónde leerlo
Una <a href="https://www.data.govt.nz/assets/Uploads/data-confidentiality-random-rounding.pdf" target="_blank" rel="noreferrer">hoja del gobierno de Nueva Zelanda</a> explica el método para quien lee sus tablas y advierte sobre los conteos chicos. En inglés.

## Explícalo sin mirar
1. Cómo se decide si un conteo sube o baja.
1. Por qué en promedio no cambia nada.
1. Por qué las partes no suman el total.
:::modelo Por qué en promedio no cambia nada.
Un conteo que está cerca del múltiplo de arriba sube casi siempre, y uno que está cerca del de abajo baja casi siempre. Cuando va al lado lejano, el cambio es mayor, pero ocurre pocas veces. Las dos cosas se compensan justo, y el error promedio es cero.
- La probabilidad depende de la cercanía.
- El cambio grande es el menos frecuente.
- Los dos efectos se anulan.
falta | Que en una sola tabla sí hay error, y pesa en los conteos chicos.
:::
