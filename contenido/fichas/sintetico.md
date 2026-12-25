---
en: synthetic control method
simbolos: [w]
alias: [control sintético, una política en una sola región, synthetic control, abadie, donantes, donor pool, placebo en el espacio, un solo caso tratado, estudio de caso comparado, perú sintético, velasco]
preguntas: ["¿Cómo evalúo una política que se aplicó en un solo lugar?", "¿Qué es un control sintético?"]
respuesta: "Es un promedio ponderado de otros lugares, con los pesos que mejor reproducen la historia del tuyo antes del cambio."
formula: |
  $$\hat\tau_t=\n{1}{Y_{1t}}-\n{2}{\sum_j}\n{3}{w_j}\n{4}{Y_{jt}}$$
  1 arriba | tu región, en el año $t$
  2 abajo | suma sobre las otras regiones
  3 arriba | cuánto pesa cada una
  4 abajo | lo que le pasó a esa
  lee | el efecto es tu región menos una mezcla de las otras, cada una con su peso.
figura: sintetico
apuesta:
  p: "Una política se aplicó en una sola región. Hay 14 regiones para comparar. ¿Cuál es el valor p más chico que puedes obtener repitiendo el cálculo con cada una?"
  o: ["0.067", "0.05", "Tan chico como quieras, si el efecto es enorme"]
  x: "Son 15 regiones contando la tuya. El valor más chico sale si la tuya es la más extrema: 1 de 15."
confunde:
  - [did, "**\"El control sintético es la región que más se parece a la tuya.\"** Es falso. Es una mezcla de varias, y puede que ninguna se parezca por separado. En la doble resta el grupo de comparación se elige y todos pesan igual. Aquí los pesos se buscan para copiar el pasado."]
  - [emparejar, "Emparejar busca personas parecidas en variables. Aquí se busca copiar una trayectoria."]
---
## Notación
:::anota
$$\n{1}{\hat Y}^{\,\n{2}{0}}_{\n{3}{1t}}$$
1 arriba | el sombrero: calculado, nadie lo vio
2 arriba | el cero: sin la política
3 abajo | tu región, en el año $t$
:::

- $Y_{1t}$ | **La región con la política,** en el año $t$. | $20,22,25$
- $Y_{jt}$ | **Los donantes,** las que no la tuvieron. | A: $10,14,20$. B: $30,30,30$
- $w_j$ | **El peso del donante $j$.** Ninguno es negativo y suman 1. | $\tfrac12$ y $\tfrac12$
- $\hat Y^0_{1t}=\sum_jw_jY_{jt}$ | **La región sintética.** |
- $\hat\tau_t$ | **La brecha:** el efecto estimado en $t$. |
- $\delta_t,\;\lambda_t,\;\mu_j$ | **Lo que afecta a todas, un factor que cambia en el tiempo y cuánto afecta a cada una.** |
- $\tau_t$ | **El efecto real de la política** en el año $t$. |
- $\varepsilon_{jt},\;\sigma^2$ | **La variación al azar** de la región $j$ en el año $t$, y su varianza. |

## Definición y supuestos
Los pesos se eligen para que la sintética copie a la real **antes** de la política. Después se comparan.

Para entender cuándo funciona, se supone que sin política
:::anota
$$Y_{jt}(0)=\n{1}{\delta_t}+\n{2}{\lambda_t}\,\n{3}{\mu_j}+\n{4}{\varepsilon_{jt}}$$
1 arriba | lo que les pasa a todas ese año
2 abajo | un cambio externo, como el precio del cobre
3 arriba | cuánto afecta a esta región
4 abajo | variación al azar, cero en promedio
:::
Los $\varepsilon$ son independientes y tienen varianza $\sigma^2$. Si $\lambda_t$ no cambiara, serían tendencias paralelas. Aquí un mismo cambio externo puede afectar más a unas que a otras.

Se supone además que la política no tocó a los donantes.

## Teorema
### a. Composición de la brecha
Si los pesos suman 1,
:::anota
$$\begin{aligned}\hat\tau_t&=\n{1}{\tau_t}+\lambda_t\Bigl(\n{2}{\mu_1-\sum_jw_j\mu_j}\Bigr)\\&\quad+\n{3}{\varepsilon_{1t}-\sum_jw_j\varepsilon_{jt}}\end{aligned}$$
1 arriba | el efecto
2 arriba | cero, si la mezcla reacciona como tu región
3 abajo | variación al azar, que no desaparece
:::
### b. Ajuste del pasado
Si no hubiera variación al azar, igualar **un** año con $\lambda_t\ne0$ bastaría para que el paréntesis sea cero, y la brecha sería exactamente el efecto.
### c. Varianza de la brecha
Con pesos fijos y el paréntesis en cero,
:::anota
$$V(\hat\tau_t)=\sigma^2\Bigl(\n{1}{1}+\n{2}{\sum_jw_j^2}\Bigr)$$
1 arriba | tu región, que es una sola
2 abajo | los donantes: si son varios, se achica
:::

## Demostración
**El plan.** Nadie vio tu región sin la política. Se usa un modelo donde cada región tiene una parte común a todas y otra propia. Al restar la región sintética, la parte común se cancela porque los pesos suman 1. Quedan el efecto, un paréntesis que se anula si los pesos copian bien el pasado y la variación al azar, de la que sale la varianza.

### 1. Resta de la región sintética
:::anota
$$\begin{aligned}Y_{1t}-\sum_jw_jY_{jt}&=\tau_t+\n{1}{\delta_t\Bigl(1-\sum_jw_j\Bigr)}\\&\quad+\lambda_t\Bigl(\mu_1-\sum_jw_j\mu_j\Bigr)\\&\quad+\varepsilon_{1t}-\sum_jw_j\varepsilon_{jt}\end{aligned}$$
1 arriba | los pesos suman 1: esto es cero
:::
**Queda probado (a).**
:::usa did ficha
Con un solo donante y $\lambda_t$ fija es la doble resta.
:::
:::cuenta Pesos que no suman 1
Si $\delta_t=20$ y los pesos suman 1, lo común se cancela. Si suman $0.9$, quedan $20\cdot0.1=2$ puntos que no son de la política.
:::
### 2. Un año sin variación al azar
Antes de la política $\tau_t=0$. Si la brecha es cero y no hay variación al azar:
:::anota
$$\n{1}{\lambda_t}\,\Bigl(\n{2}{\mu_1-\sum_jw_j\mu_j}\Bigr)=0$$
1 arriba | no es cero
2 abajo | entonces lo es esto, y en todos los años
:::
El paréntesis no depende de $t$. **Queda probado (b).**
:::cuenta Con un factor de 2
Si $\lambda_t=2$, una brecha de 6 querría decir que el paréntesis vale 3. Con brecha 0, vale 0.
:::
:::nota Número de años previos
En pocos años los pesos pueden ajustarse a la variación al azar. Por eso el método pide un pasado largo y bien reproducido.
:::
### 3. Varianza
Los $\varepsilon$ son independientes y sus varianzas se suman:
:::anota
$$V(\hat\tau_t)=\n{1}{\sigma^2}+\sum_j\n{2}{w_j^2\,\sigma^2}$$
1 arriba | la de tu región
2 abajo | la de un donante, con su peso al cuadrado
:::
**Queda probado (c).** Repartir entre varios donantes baja la varianza, pero nunca a menos de $\sigma^2$: hay una sola región con política.
:::usa varianzas b
Constantes al cuadrado y suma de varianzas.
:::
:::cuenta Uno, dos o diez donantes
Con uno, $2\sigma^2$. Con dos de peso $\tfrac12$, $1.5\sigma^2$. Con diez de peso $\tfrac1{10}$, $1.1\sigma^2$.
:::

## Un ejemplo resuelto
Una región cambia su política de impuestos después del año 3.

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| La región | 20 | 22 | 25 | 24 | 23 |
| Donante A | 10 | 14 | 20 | 22 | 26 |
| Donante B | 30 | 30 | 30 | 32 | 32 |
| Donante C | 12 | 13 | 13 | 14 | 14 |

**Pesos.** Con mitad de A y mitad de B: 20, 22 y 25. Copia el pasado sin error. C no entra.

**Después,** la sintética vale 27 y 29. Las brechas son −3 y −6. La del último año:
:::anota
$$\n{1}{23}-\bigl(\n{2}{\tfrac12\cdot26+\tfrac12\cdot32}\bigr)=\n{3}{-6}$$
1 arriba | tu región
2 abajo | mitad de A y mitad de B: 29
3 arriba | lo que se le atribuye a la política
:::

**Comparación con el promedio simple de los tres.** Daba 17.3, 19 y 21 antes: ni el nivel ni la subida.

**Significancia.** Repite todo como si la política hubiera sido en A, luego en B, luego en C. Si las otras brechas son mucho más chicas, la tuya es difícil de atribuir al azar. Con 3 donantes, el valor p más chico posible es:
:::anota
$$\frac{\n{1}{1}}{\n{2}{4}}$$
1 arriba | la tuya, si es la más extrema
2 abajo | tu región y los tres donantes
:::

:::nota Un caso peruano
Martinelli y Vega (2019) armaron un Perú con otros países de la región para estudiar el gobierno de Velasco. La brecha del PIB por habitante es de 10 % en 1975 y 30 % en 1980. Estiman en 0.13 la probabilidad de ver algo así por azar.
:::

## Problemas
### Brecha con dos donantes
Los pesos son 0.6 y 0.4. En el año 5 los donantes valen 50 y 40, y la región, 52. ¿Cuál es la brecha?
:::respuesta 6
Correcto.
:::
:::si 7 sin-pesos
Usaste el promedio simple de los donantes.
:::
:::pista
La sintética vale $30+16$.
:::
:::solución
$52-46=6$.
:::
### Peso del primer donante
Antes de la política la región valía 34. Los donantes valían 30 y 40. ¿Qué peso le toca al primero para igualarla?
:::respuesta 0.6
Correcto.
:::
:::si 0.4
Ese es el del segundo.
:::
:::pista
$30w+40(1-w)=34$.
:::
:::solución
:::anota
$$30\,\n{1}{w}+40\,\n{2}{(1-w)}=34$$
1 arriba | el peso del primero
2 abajo | lo que queda para el segundo
:::

$40-10w=34$, $w=0.6$.
:::
### Error estándar de la brecha
$\sigma=2$ y hay cuatro donantes con peso 0.25 cada uno. ¿Cuál es el error estándar de la brecha de un año?
:::respuesta 2.236 0.01
Correcto. Con un solo donante sería 2.83.
:::
:::si 1
Contaste solo a los donantes.
:::
:::pista
$4\,(1+4\cdot0.0625)$.
:::
:::solución
$\sqrt{4\cdot1.25}=\sqrt5=2.24$.
:::
### Región fuera del rango de los donantes
Tu región siempre fue más rica que cualquier donante. ¿Puede el control sintético copiarla?
:::opciones
- No, queda entre los donantes :: Correcto. Los pesos son positivos. Se puede intentar con los cambios, en vez de los niveles, y decirlo.
- Sí, con pesos grandes :: Los pesos suman 1.
- Sí, con más años previos :: Más años no agregan donantes más ricos.
:::
:::pista
¿Entre qué valores cae un promedio?
:::
:::solución
La primera.
:::
### Placebo con una fecha anterior
¿Cómo usarías solo los años previos para revisar si el método sirve en tu caso?
:::pista
Finge que la política ocurrió antes.
:::
:::solución
Supón que la política fue en la mitad del período previo. Busca los pesos con la primera mitad y mira la brecha en la segunda. Como no hubo política, debe quedar cerca de cero. Si no, la brecha posterior tampoco es confiable. Otra revisión: quita los donantes de uno en uno y mira si el resultado depende de alguno.
:::

## Cuándo no vale
- **Si el pasado no se copia bien,** la comparación posterior no es válida.
- **Si a un donante le pasó algo grande** en los mismos años, la brecha también lo recoge.
- **Hay un solo caso.** Si en tu región pasó otra cosa el mismo año, el método no puede separarla. Con muchos meses de datos se puede comparar con [[series-interrumpidas|series de tiempo interrumpidas]].

## En R
```r
y1 <- c(20, 22, 25, 24, 23)
Y0 <- cbind(A = c(10, 14, 20, 22, 26), B = c(30, 30, 30, 32, 32))
y1 - Y0 %*% c(0.5, 0.5)            # 0 0 0 -3 -6

library(tidysynth)                 # busca los pesos y hace los placebos
```

## Para el informe
:::anota
"La región sintética {1:combina a partes iguales dos regiones} y reproduce sin error los tres años previos. Dos años después de la política, la región está {2:6 puntos por debajo} de su versión sintética."
1 arriba | los pesos: un medio y un medio
2 abajo | 23 contra 29
:::

## Dónde leerlo
- <a href="https://revistas.pucp.edu.pe/index.php/economia/article/download/21589/21221" target="_blank" rel="noreferrer">Martinelli y Vega (2019)</a>, el Perú sintético y el gobierno de Velasco, en Economía PUCP.
- Cunningham tiene un capítulo en <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">Causal Inference: The Mixtape</a>, gratis y en inglés.

## Explícalo sin mirar
1. De dónde salen los pesos y qué deben copiar.
1. Por qué hacen falta muchos años previos.
1. Cómo se calcula un valor p con un solo caso.
1. Una reforma peruana que se podría estudiar así, y qué países pondrías.
