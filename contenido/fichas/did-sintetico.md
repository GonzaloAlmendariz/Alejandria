---
en: synthetic difference-in-differences
simbolos: [SDID, "w_j", "v_t"]
alias: [diferencias en diferencias sintéticas, DiD sintético, SDID, synthetic difference-in-differences, pesos de tiempo, time weights, unit weights, arkhangelsky]
preguntas: ["Las tendencias no eran paralelas, ¿puedo ponderar a los de control?", "¿Qué uso si solo unas pocas regiones recibieron el programa?"]
respuesta: "Es una doble resta con pesos: más peso a los lugares que se movían como el tuyo y a los años previos que más se parecen a los de después."
formula: |
  $$\hat\tau=\n{1}{\Delta_1}-\sum_j\n{2}{w_j}\,\n{3}{\Delta_j}$$
  1 arriba | cambio en tu región
  2 abajo | cuánto pesa cada donante
  3 arriba | cambio en ese donante
  lee | el efecto es el cambio en tu región menos el cambio promedio de los donantes, cada uno con su peso.
figura: did-sintetico
apuesta:
  p: "Los pesos de los lugares están mal elegidos y los de los años están bien. ¿Qué pasa con el resultado?"
  o: [Sigue sin sesgo, Tiene la mitad del sesgo, Tiene el mismo sesgo que la doble resta común]
  x: "El sesgo es un producto. Si uno de los dos factores es cero, todo es cero."
confunde:
  - [did, "**\"Con pesos ya no hace falta ningún supuesto sobre las tendencias.\"** Es falso. Hace falta que alguna mezcla de lugares se hubiera movido como el tuyo, o que alguna mezcla de años previos se parezca a los de después. La doble resta común da el mismo peso a todos."]
  - [sintetico, "El control sintético copia el nivel y no usa pesos de años. Aquí basta copiar el movimiento, porque el nivel se resta."]
---
## Notación
Una región adoptó una política. Hay otras dos que no, los **donantes**, y dos años previos.
:::anota
$$\Delta_j=\n{1}{Y_{jT}}-\sum_t\n{2}{v_t}\,\n{3}{Y_{jt}}$$
1 arriba | el valor después de la política
2 abajo | cuánto pesa cada año previo
3 arriba | el valor en ese año
:::

- $Y_{jt}$ | **El resultado de la región $j$ en el año $t$.** La región 1 es la de la política. |
- $T$ | **El año después de la política.** |
- $w_j$ | **El peso del donante $j$.** No son negativos y suman 1. |
- $v_t$ | **El peso del año previo $t$.** No son negativos y suman 1. |
- $\Delta_j$ | **El cambio de la región $j$:** el valor final menos su promedio ponderado de antes. |
- $\alpha_j$ | **El nivel propio de cada región.** |
- $\tau$ | **El efecto de la política** en la región 1. |

### Símbolos de fichas anteriores
- $\delta_t$ | **Lo que afecta a todas por igual** en el año $t$. |
- $\lambda_t,\;\mu_j$ | **Un factor que cambia en el tiempo** y cuánto afecta a cada región. |

## Definición y supuestos
Sin la política, cada región seguiría este modelo:
:::anota
$$Y_{jt}(0)=\n{1}{\alpha_j}+\n{2}{\delta_t}+\n{3}{\lambda_t}\,\n{4}{\mu_j}$$
1 arriba | su nivel de siempre
2 abajo | lo que les pasa a todas
3 arriba | un cambio externo
4 abajo | cuánto le afecta a esta
:::

1. La política se aplicó solo en la región 1 y no afectó a los donantes.
1. $\sum_jw_j=1$ y $\sum_tv_t=1$.
1. Se deja fuera la variación al azar para ver el sesgo. Con ella, el resultado vale en promedio si los pesos no dependen de ese azar.

Si $\lambda_t$ no cambiara, las tendencias serían paralelas y bastaría la doble resta.

## Teorema
### a. El sesgo es un producto
:::anota
$$\hat\tau-\tau=\Bigl(\n{1}{\lambda_T-\sum_tv_t\lambda_t}\Bigr)\Bigl(\n{2}{\mu_1-\sum_jw_j\mu_j}\Bigr)$$
1 arriba | los años previos no se parecen al final
2 abajo | los donantes no reaccionan como tu región
:::
### b. Dos oportunidades
Si cualquiera de los dos paréntesis es cero, no hay sesgo.
### c. La doble resta común
Es el caso con pesos iguales en los lugares y en los años.

## Demostración
**El plan.** Se calcula el cambio de una región con pesos en los años: su nivel se va, porque los pesos suman 1. Después se restan los donantes con sus pesos, y se va lo que les pasa a todas. Solo queda el factor que afecta distinto a cada una.

### 1. El cambio de una región sin política
Se reemplaza el modelo en $\Delta_j$. El nivel $\alpha_j$ aparece una vez al final y $\sum_tv_t=1$ veces antes:
:::anota
$$\Delta_j=\n{1}{(\alpha_j-\alpha_j)}+\n{2}{D}+\n{3}{\Lambda}\,\mu_j$$
1 arriba | el nivel se cancela
2 abajo | $D=\delta_T-\sum_tv_t\delta_t$, igual para todas
3 arriba | $\Lambda=\lambda_T-\sum_tv_t\lambda_t$
:::
:::cuenta Un donante
Con $\lambda=0,4,3$ y $\delta=0,1,2$, y la mitad de peso a cada año previo, $D=2-0.5=1.5$ y $\Lambda=3-2=1$. Si $\mu_j=5$, su cambio es $1.5+1\cdot5=6.5$.
:::
### 2. La región con política
Es lo mismo, más el efecto, que está solo en el año final:
:::anota
$$\Delta_1=\n{1}{\tau}+D+\Lambda\,\mu_1$$
1 arriba | aparece solo después de la política
:::
:::cuenta La región 1
Con $\tau=5$ y $\mu_1=4$, su cambio es $5+1.5+4=10.5$.
:::
### 3. Los donantes juntos
Se multiplica cada $\Delta_j$ por su peso y se suma. $D$ es igual para todos y los pesos suman 1:
:::anota
$$\sum_jw_j\Delta_j=\n{1}{D}+\Lambda\n{2}{\sum_jw_j\mu_j}$$
1 arriba | queda igual
2 abajo | la reacción promedio de la mezcla
:::
:::cuenta Dos donantes con el mismo peso
Con $\mu=1$ y $\mu=5$, la mezcla reacciona 3. Su cambio es $1.5+3=4.5$.
:::
### 4. La resta
Al restar, $D$ se cancela y $\Lambda$ queda como factor común:
:::anota
$$\hat\tau=\tau+\n{1}{\Lambda}\Bigl(\n{2}{\mu_1-\sum_jw_j\mu_j}\Bigr)$$
1 arriba | el error de los años
2 abajo | el error de los lugares
:::
**Queda probado (a).** Un producto es cero si uno de sus factores lo es. **Queda probado (b).** No se usó cuánto vale cada peso, así que vale también con pesos iguales. **Queda probado (c).**
:::cuenta La doble resta común
$10.5-4.5=6$. El efecto era 5, y el sesgo es $1\cdot(4-3)=1$.
:::

## Un ejemplo resuelto
Datos inventados, con un efecto real de 5. No tienen variación al azar.

| Región | Año 1 | Año 2 | Después |
|---|---|---|---|
| Con política | 10 | 27 | 29 |
| Donante A | 20 | 25 | 25 |
| Donante B | 6 | 27 | 23 |

- **Doble resta común:** $10.5-\frac{2.5+6.5}2=6$. Se pasa por 1.
- **Pesos en los lugares,** un cuarto a A y tres cuartos a B: $10.5-(0.625+4.875)=5$.
- **Pesos en los años,** un cuarto al año 1 y tres cuartos al año 2: $6.25-\frac{1.25+1.25}2=5$.

:::anota
$$\n{1}{10.5}-\bigl(\n{2}{\tfrac14}\cdot2.5+\n{3}{\tfrac34}\cdot6.5\bigr)=5$$
1 arriba | cambio de la región con política
2 abajo | peso de A
3 abajo | peso de B
:::
Los pesos de B son mayores porque antes de la política se movía de forma más parecida a la región: subió 21 puntos y la región 17, mientras A subió 5. La mezcla sube $\frac14\cdot5+\frac34\cdot21=17$.

En el artículo que propuso el método, una ley contra el tabaco en California baja el consumo 27.3 cajetillas por persona con la doble resta común, 19.6 con control sintético y 15.6 con esta. El margen es amplio en las tres.

## Problemas
### Doble resta con pesos en los años
Una región tenía 36 y 44 antes, y 55 después. La mezcla de donantes tenía 28 y 32 antes, y 38 después. El primer año pesa 0.25 y el segundo 0.75. ¿Cuál es el efecto estimado?
:::respuesta 6
Correcto.
:::
:::si 7
Usaste el promedio simple de los años previos.
:::
:::si 13
Ese es el cambio de la región. Falta restar el de los donantes.
:::
:::si 17
Restaste solo los valores finales. Las regiones tenían niveles distintos desde antes.
:::
:::pista
Antes, la región vale $0.25\cdot36+0.75\cdot44=42$.
:::
:::solución
La región cambia $55-42=13$. La mezcla vale antes $0.25\cdot28+0.75\cdot32=31$ y cambia $38-31=7$. El efecto es $13-7=6$.
:::
### Tamaño del sesgo
El error de los años es 2 y el de los lugares es 0.5. ¿Cuánto vale el sesgo?
:::respuesta 1
Correcto.
:::
:::si 2.5
Los dos errores se multiplican, no se suman.
:::
:::pista
Es un producto.
:::
:::solución
$2\cdot0.5=1$. Si el error de los lugares bajara a 0.1, el sesgo sería 0.2.
:::
### Peso para copiar la región
Los donantes reaccionan 2 y 6 al cambio externo, y tu región, 5. ¿Qué peso va en el segundo donante para que la mezcla reaccione igual?
:::respuesta 0.75
Correcto. El primero lleva 0.25.
:::
:::si 0.25
Ese es el peso del primero. Tu región se parece más al segundo.
:::
:::si 0.5
Con pesos iguales la mezcla reacciona 4.
:::
:::pista
$2(1-w)+6w=5$.
:::
:::solución
$2+4w=5$, y $w=0.75$. En la práctica la reacción no se ve: los pesos se buscan copiando el movimiento de los años previos.
:::
### Elección del método
¿En qué caso conviene esta versión?
:::opciones
- Dos regiones adoptaron una ley el mismo año, hay 20 sin ella, 12 años previos y tendencias distintas :: Correcto. Pocas tratadas, muchas donantes y una historia larga para elegir los pesos.
- Treinta distritos entraron en cinco años distintos :: Las fechas distintas piden primero otro arreglo: ve [[prohibidas]].
- Hay una sola medición antes y una después :: Sin historia no se pueden elegir los pesos.
:::
:::pista
¿De dónde salen los pesos?
:::
:::solución
La primera. Si las tendencias ya fueran paralelas, la doble resta común daría lo mismo y sería más simple de explicar.
:::
### Dos oportunidades
Explica por qué dos pesos regulares pueden dar un sesgo menor que uno solo muy bueno para los lugares.
:::pista
Multiplica dos números menores que 1.
:::
:::solución
El sesgo es el producto de los dos errores. Con errores de 0.6 y 0.6 queda 0.36. Con un error de 0.4 en los lugares y sin tocar los años, donde el error es 1, queda 0.4. En la práctica no se conocen los errores, y por eso se mejoran los dos.
:::

## Cuándo no vale
- **Copiar el pasado no garantiza el futuro.** Si algo afectó solo a tu región después de la política, ningún peso lo corrige.
- **Con pocos años previos** los pesos copian el azar y no el movimiento.
- **Con una sola región** el error se calcula repitiendo la cuenta con cada donante, y se supone que todas varían por igual.
- **Los pesos se muestran.** Si dos donantes llevan casi todo el peso, el resultado depende de lo que les pasó a esos dos.

## En R
```r
Y <- rbind(politica = c(10, 27, 29), A = c(20, 25, 25), B = c(6, 27, 23))
sdid <- function(w, v) { D <- Y[, 3] - Y[, 1:2] %*% v; D[1] - sum(w * D[2:3]) }
c(comun = sdid(c(.5, .5), c(.5, .5)), lugares = sdid(c(.25, .75), c(.5, .5)), anios = sdid(c(.5, .5), c(.25, .75)))   # 6 5 5
# Con datos reales, el paquete synthdid calcula los pesos y el error.
```

## Para el informe
:::anota
"El efecto se estimó con una doble resta que {1:da más peso a las regiones que se movían como esta}. {2:Con pesos iguales el resultado es 6 y no 5}. El anexo muestra cuánto pesa cada región."
1 arriba | por qué esa comparación
2 abajo | cuánto depende de los pesos
:::

## Dónde leerlo
- Arkhangelsky y otros, 2019, <a href="https://www.nber.org/papers/w25532.pdf" target="_blank" rel="noreferrer">Synthetic difference in differences</a>, en inglés. Propone el método y lo compara con los otros dos. Los datos de California salen de ahí.
- <a href="https://diff-diff.readthedocs.io/en/stable/tutorials/03_synthetic_did.html" target="_blank" rel="noreferrer">Guía práctica del método</a>, en inglés. Explica cuándo usarlo y qué revisar en los pesos.

## Explícalo sin mirar
1. Qué se cancela porque los pesos de los años suman 1, y qué porque suman 1 los de los lugares.
1. Por qué el sesgo es un producto y qué se gana con eso.
1. En qué se diferencia del control sintético.
1. Qué mirarías en los pesos antes de creer el resultado.
