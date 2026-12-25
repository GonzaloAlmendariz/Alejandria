---
en: outliers
simbolos: ["MAD", "M_i"]
alias: [valor atípico, valores extremos, dato extremo, outlier, outliers, dato raro, puntuación z modificada, regla de 1.5, desviación absoluta mediana, winsorizar]
preguntas: ["¿Elimino los valores extremos?", "¿Cómo detecto errores de digitación?"]
respuesta: "Un valor atípico está muy lejos de los demás. Puede ser un error o el dato más importante de la base, y se averigua antes de decidir."
formula: |
  $$\n{1}{M_i}=\frac{0.6745\,(y_i-\n{2}{\text{Me}})}{\n{3}{\text{MAD}}}$$
  1 arriba | se revisa si pasa de 3.5, hacia cualquier lado
  2 arriba | la mediana, que el extremo no mueve
  3 abajo | la mediana de las distancias a la mediana
  lee | la distancia a la mediana, dividida entre la distancia mediana, por 0.6745 para que se lea como una z.
figura: atipicos
confunde:
  - [recorte, "**\"Lo que está a más de 3 desviaciones se elimina.\"** Es falso, y con pocos datos la regla ni siquiera detecta algo. Primero se averigua de dónde salió el valor. La otra ficha limita pesos de encuesta, que es una decisión distinta: el dato queda y se reduce cuánto cuenta."]
  - [cuantiles, "La regla de la caja usa los cuartiles que explica esa ficha."]
---
## La idea
La forma más usada de buscar valores atípicos es contar cuántas desviaciones estándar los separan de la media. Tiene un defecto: el valor extremo entra en la media y en la desviación, y se esconde a sí mismo. Con $n$ datos, ninguno puede estar a más de
:::anota
$$\frac{\n{1}{n-1}}{\n{2}{\sqrt n}}$$
1 arriba | por lejos que esté el dato
2 abajo | con 10 datos da 2.85: nunca llega a 3
:::
desviaciones de la media. Con 10 datos o menos, la regla de "3 desviaciones" no marca nada, ni siquiera un cero de más.

Dos reglas no tienen ese problema, porque se apoyan en medidas que el extremo casi no mueve:

- **La regla de la caja.** Marca lo que queda por debajo de $Q_1-1.5\,\text{RIC}$ o por encima de $Q_3+1.5\,\text{RIC}$. Es la que usa el [[cuantiles|diagrama de caja]].
- **La z modificada.** Reemplaza la media por la mediana y la desviación por la **desviación absoluta mediana**: la mediana de las distancias a la mediana. Se marca lo que pasa de 3.5.

Marcar no es eliminar. Después viene la pregunta que importa: ¿qué pasó con ese dato?

| Qué se encuentra | Qué se hace |
|:--|:--|
| Error de digitación o de unidad (soles por céntimos) | se corrige con el cuestionario o la grabación |
| Error que no se puede corregir | se declara faltante y se informa cuántos hubo |
| Persona que no pertenece a la población | se excluye, con la razón escrita |
| Valor real | se queda, y se usa un método que lo resista |

## Demostración
**El plan.** Un dato muy lejano también empuja la media hacia él. Las distancias a la media suman cero, así que los otros datos quedan todos del lado contrario. Eso obliga a la varianza a ser grande, y pone un techo a la z.

Llama $d$ a la distancia del dato extremo a la media. Las otras $n-1$ distancias suman $-d$. La suma de sus cuadrados es la menor posible cuando son todas iguales, $-d/(n-1)$ cada una:
:::anota
$$(n-1)s^2\ \ge\ \n{1}{d^2}+\n{2}{\frac{d^2}{n-1}}=\frac{n\,d^2}{n-1}$$
1 arriba | lo que aporta el extremo
2 abajo | lo mínimo que aportan los demás
:::

Al despejar queda $d^2/s^2\le(n-1)^2/n$, y la raíz da la cota. **Queda probado.**
:::usa varianzas a
Entre números con la misma suma, los cuadrados suman menos cuando todos son iguales.
:::

## Un ejemplo resuelto
Diez entrevistas duraron 18, 20, 21, 22, 23, 24, 25, 26, 27 y 95 minutos.

| Regla | Cuenta | ¿Marca el 95? |
|:--|:--|:--|
| 3 desviaciones | $(95-30.1)/22.97=2.83$ | no |
| De la caja | límite $25.75+1.5\cdot4.5=32.5$ | sí |
| z modificada | $0.6745\cdot(95-23.5)/2.5=19.3$ | sí |

El supervisor revisó el audio: la encuestadora olvidó cerrar el cuestionario y la entrevista duró 25. Se corrige el dato y se anota. Sin ese paso, borrar el 95 habría sido adivinar.

## Problemas
### Límite superior de la caja
En una base de gastos, $Q_1=20$ y $Q_3=50$ soles. ¿Desde qué valor se marca un gasto alto?
:::respuesta 95
Correcto.
:::
:::si 80
Sumaste un rango intercuartílico. Van 1.5.
:::
:::si 125
Multiplicaste $Q_3$ por 1.5 y le sumaste 50. El 1.5 va con el rango intercuartílico.
:::
:::pista
El rango intercuartílico es 30.
:::
:::solución
$50+1.5\cdot30=95$ soles.
:::
### Techo de la z
Una base tiene 9 casos. ¿A cuántas desviaciones estándar de la media puede estar un dato, como máximo?
:::respuesta 2.67
Correcto. Por eso la regla de 3 no sirve con tan pocos casos.
:::
:::si 3
Esa es la raíz de $n$. Falta el $n-1$ de arriba.
:::
:::pista
$(n-1)/\sqrt n$.
:::
:::solución
$(9-1)/\sqrt9=8/3=2.67$.
:::
### Hogar con un gasto muy alto
En una encuesta de 400 hogares, uno gasta 9000 soles al mes en salud. Se llamó y el dato es correcto: hubo una operación. ¿Qué se hace?
:::opciones
- Se conserva, se informan la media y la mediana, y se dice cuánto pesa ese hogar :: Correcto. Es parte de la población, y el gasto en salud de verdad se reparte así.
- Se elimina, porque distorsiona el promedio :: El promedio de la población también incluye hogares así. Sin ellos se subestima.
- Se reemplaza por la media de los otros hogares :: Sería inventar un dato que se sabe falso.
:::
:::pista
¿Hay hogares como ese en la población?
:::
:::solución
Es un valor real. Se conserva. Un modo de mostrar su efecto es dar la media con él y sin él: si la conclusión cambia, el lector tiene que saberlo.
:::

## Cuándo no vale
- **Con datos muy asimétricos, las reglas marcan de más.** En ingresos pueden señalar el 5 % o el 10 % de casos correctos. Aplícalas al logaritmo.
- **Varios extremos juntos se tapan entre sí** cuando la regla usa la media y la desviación. Es otra razón para usar la mediana.
- **Un dato puede ser normal en cada columna y raro en el conjunto:** una persona de 14 años con tres hijos. Las reglas de una sola variable no lo ven. En una regresión se revisa [[influencia|cuánto cambia la recta al quitarlo]].
- **Si se decide excluir después de ver el resultado,** la exclusión deja de ser neutral. La regla se escribe antes.
- **Un valor imposible no es atípico.** Una edad de 200 años se encuentra con una regla: [[reglas-base]].
- **Para medir qué tan rara es una combinación** está la distancia de [[mahalanobis]].
- **No se sabe si el dato raro es un error.** En vez de decidir, se puede usar una medida que lo resista: [[media-recortada]] o [[peso-huber]].

## En R
```r
y <- c(18, 20, 21, 22, 23, 24, 25, 26, 27, 95)
max(abs(y - mean(y)) / sd(y))            # 2.83
quantile(y, 0.75) + 1.5 * IQR(y)         # 32.5
0.6745 * (95 - median(y)) / mad(y, constant = 1)   # 19.3
boxplot.stats(y)$out                     # 95
```

## Para el informe
"Se revisaron 12 valores que superaban 3.5 en la z modificada. Se corrigieron 7 con la grabación, 2 se declararon faltantes y 3 eran correctos y se conservaron."

## Dónde leerlo
<a href="https://itl.nist.gov/div898/handbook/eda/section3/eda35h.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.5.17, en inglés: reglas, pruebas formales y qué hacer con lo que se marca.
